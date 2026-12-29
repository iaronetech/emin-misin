import assert from 'node:assert/strict';
import { resolve, sep } from 'node:path';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';

const dist = resolve('dist');
const origin = 'https://app.test';
const storageKey = '@emin_misin/app_state_v1';
let browser;

before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
});
after(async () => browser?.close());

async function openApp(t) {
  const context = await browser.newContext({
    viewport: { width: 320, height: 740 },
    locale: 'tr-TR',
    timezoneId: 'UTC',
    geolocation: { latitude: 40.12345, longitude: 29.34567 },
  });
  const calls = [];
  const errors = [];
  t.after(async () => {
    await context.close();
    assert.deepEqual(errors, []);
  });
  // Serve the production export in an isolated secure context, with no external traffic.
  await context.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.hostname.endsWith('.open-meteo.com')) {
      calls.push(url);
      const current = url.hostname === 'api.open-meteo.com'
        ? { temperature_2m: 9, weather_code: 95 } : { european_aqi: 5 };
      return route.fulfill({ json: { current }, headers: { 'Access-Control-Allow-Origin': '*' } });
    }
    if (url.origin !== origin) return route.abort();
    const path = resolve(dist, '.' + (route.request().isNavigationRequest()
      ? '/index.html' : decodeURIComponent(url.pathname)));
    if (!path.startsWith(dist + sep)) return route.abort();
    await route.fulfill({ path }).catch(() => route.fulfill({ status: 404 }));
  });
  const page = await context.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  // Cold Chromium startup and pasting a full JSON backup can be slow on shared CI.
  page.setDefaultTimeout(30_000);
  await page.clock.install({ time: new Date('2026-01-14T12:00:00Z') });
  await page.goto(origin);
  const text = (label) => page.getByText(label, { exact: true }).first();
  const click = (label) => text(label).click();
  const state = () => page.evaluate((key) => JSON.parse(localStorage.getItem(key)), storageKey);
  await page.getByRole('radio', { name: 'Türkçe' }).click();
  await click('Atla');
  const door = page.getByRole('checkbox', { name: /^Kapıyı kilitledin mi/ });
  await door.waitFor();
  return { page, context, calls, state, text, click, door };
}

test('narrow layout, screen reader state, calm mode and preview-only controls', async (t) => {
  const { page, text, click, door, state } = await openApp(t);
  const weather = text('Akıllı Hava Durumu Önerisi');
  assert.ok(await weather.evaluate((el) => el.scrollWidth <= el.clientWidth + 1
    && el.getBoundingClientRect().right <= innerWidth));
  assert.equal(await door.getAttribute('aria-checked'), 'false');
  await door.press('Space');
  assert.equal(await door.getAttribute('aria-checked'), 'true');
  await click('Profil');
  await text('UYGULAMA DİLİ').waitFor();
  await click('Koyu');
  await click('Sakin');
  await click('Anasayfa');
  await door.waitFor();
  assert.doesNotMatch(await page.locator('body').innerText(), /açık davetiye/);
  assert.equal((await state()).preferences.notificationTone, 'calm');
  await click('Güvende kal');
  await click('Otomasyon');
  await page.getByText(/Web önizlemesinde Ev Radarı/).first().waitFor();
  await click('Widget');
  await text('Canlı Önizleme').waitFor();
  assert.equal(await text('Widget’ı şimdi güncelle').count(), 0);
  assert.equal((await state()).widget.lastSyncedAt, null);
});

test('weather uses rounded coordinates only after opt-in, saving home cannot enable it', async (t) => {
  const { page, context, state, calls, click } = await openApp(t);
  await context.grantPermissions(['geolocation']);
  assert.equal((await state()).weather.enabled, false);
  await click('Güvende kal');
  await click('Otomasyon');
  await click('Mevcut konumu evim yap');
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).homeLocation.latitude != null, storageKey);
  assert.equal((await state()).homeLocation.enabled, false);
  await click('Hava & Kanıt');
  const toggle = page.getByLabel('Akıllı Hava Durumu Önerisi', { exact: true });
  assert.equal(calls.length, 0);
  await toggle.click();
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).weather.snapshot?.weatherCode === 95, storageKey);
  assert.deepEqual(calls.map((url) => url.hostname).sort(), ['air-quality-api.open-meteo.com', 'api.open-meteo.com']);
  for (const { searchParams } of calls) {
    assert.equal(searchParams.get('latitude'), '40.12');
    assert.equal(searchParams.get('longitude'), '29.35');
  }
  await toggle.click();
  await page.waitForFunction((key) => !JSON.parse(localStorage.getItem(key)).weather.enabled, storageKey);
  assert.equal((await state()).weather.snapshot, null);
  await context.setGeolocation({ latitude: 41.22222, longitude: 29.34567 });
  await click('Otomasyon');
  await click('Ev konumunu güncelle');
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).homeLocation.latitude === 41.22222, storageKey);
  await click('Anasayfa');
  assert.equal(calls.length, 2);
});

test('denied location with no saved home cannot trigger a default-city forecast', async (t) => {
  const { page, context, calls, state, click } = await openApp(t);
  await context.grantPermissions([], { origin });
  await click('Akıllı Hava Durumu Önerisi');
  await page.getByLabel('Akıllı Hava Durumu Önerisi', { exact: true }).click();
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).weather.enabled, storageKey);
  await page.getByText(/Tahmin alınamadı/).waitFor();
  assert.equal((await state()).weather.snapshot, null);
  assert.equal(calls.length, 0);
});

test('a failed write keeps the draft and retries without losing the check', async (t) => {
  const { page, door, click, state } = await openApp(t);
  await page.evaluate((key) => {
    const write = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) throw new DOMException('QuotaExceededError', 'QuotaExceededError');
      return write.call(this, name, value);
    };
    window.resumeWriting = () => { Storage.prototype.setItem = write; };
  }, storageKey);
  await door.click();
  await page.getByText('Yeniden dene', { exact: true }).waitFor();
  assert.equal((await state()).active.entries['door-lock'], undefined);
  assert.equal(await door.getAttribute('aria-checked'), 'true');
  await page.evaluate(() => window.resumeWriting());
  await click('Yeniden dene');
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).active.entries['door-lock'], storageKey);
  await page.reload();
  await door.waitFor();
  assert.equal(await door.getAttribute('aria-checked'), 'true');
});

test('a second tab cannot replace newer checks with its older draft', async (t) => {
  const { page, context, door, state } = await openApp(t);
  const other = await context.newPage();
  await other.goto(origin);
  const second = other.getByRole('checkbox').nth(1);
  await second.waitFor();
  await door.click();
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).active.entries['door-lock'], storageKey);
  await other.getByText(/Başka bir sekme kayıtları değiştirdi/).waitFor();
  await second.click();
  await other.getByRole('checkbox', { checked: true }).waitFor();
  assert.deepEqual(Object.keys((await state()).active.entries), ['door-lock']);
});

test('proof photo survives a partial save and reload without counting a complete departure', async (t) => {
  const { page, click, state, text } = await openApp(t);
  await page.getByRole('button', { name: /^Kanıt · Kapıyı/ }).click();
  const chooser = page.waitForEvent('filechooser');
  await click('Galeriden seç');
  await (await chooser).setFiles(resolve(import.meta.dirname, '../assets/icon.png'));
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).active.entries['door-lock']?.photoUri, storageKey);
  await click('Evet, hazırım!');
  await click('Kaderime razıyım, kaydet');
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).sessions.length === 1, storageKey);
  await page.reload();
  await text('Eksikle kaydedildi.').waitFor();
  assert.equal(await text('Tema ve sesler').count(), 0);
  const { sessions: [session] } = await state();
  assert.equal(session.events.length, 1);
  assert.ok(session.missed.length > 0);
  await click('Geçmiş');
  await page.waitForFunction(() => [...document.images].some((img) =>
    img.src.startsWith('blob:') && img.complete && img.naturalWidth > 0));
  await click('Profil');
  await text('Eksik çıkışlar · 1').waitFor();
});

test('a clean browser validates a downloaded backup, previews it and can undo restore', async (t) => {
  const source = await openApp(t);
  await source.door.click();
  await source.click('Profil');
  await source.click('Yedeği dışa aktar');
  const download = source.page.waitForEvent('download');
  await source.click('Paylaş / Kaydet');
  const stream = await (await download).createReadStream();
  let raw = '';
  stream.setEncoding('utf8');
  for await (const chunk of stream) raw += chunk;
  const copy = JSON.parse(raw);
  assert.ok(copy.state.active.entries['door-lock']);
  assert.equal(copy.state.homeLocation.latitude, null);
  assert.equal(copy.state.quickContact, undefined);

  const { page, click, state } = await openApp(t);
  await click('Profil');
  await click('Yedekten geri yükle');
  const field = page.getByPlaceholder(/Daha önce dışa aktardığın/);
  await field.fill(JSON.stringify({ ...copy, state: { ...copy.state, sessions: [{}] } }));
  await click('Önizle');
  await page.getByText(/Bu veri geçerli bir/).waitFor();
  await field.fill(raw);
  await click('Önizle');
  await page.getByText(/mevcut verilerin yerini alacak/).waitFor();
  assert.deepEqual((await state()).active.entries, {});
  await click('Geri Yükle');
  await page.getByText(/başarıyla geri yüklendi/).waitFor();
  assert.ok((await state()).active.entries['door-lock']);
  await click('Önceki yerel kaydı geri al');
  await click('Geri Yükle');
  await page.getByText(/başarıyla geri yüklendi/).waitFor();
  assert.deepEqual((await state()).active.entries, {});
});

test('privacy policy is readable offline in Profile and matches the static policy page', async (t) => {
  const { page, click, calls } = await openApp(t);
  await click('Profil');
  const button = page.getByRole('button', { name: 'Gizlilik politikası' });
  await button.click();
  assert.equal(await button.getAttribute('aria-expanded'), 'true');
  const contact = page.getByText(/iletisim@iarone\.com/);
  await contact.scrollIntoViewIfNeeded();
  const box = await contact.boundingBox();
  assert.ok(box && box.height > 20 && box.x >= 0 && box.x + box.width <= 321);
  const disclosure = await page.getByText(/Ev Radarı’nı açarsan seçtiğin/).innerText();
  assert.match(disclosure, /arka planda/);
  await button.click();
  assert.equal(await contact.count(), 0);
  assert.deepEqual(calls, []);

  const { readFile } = await import('node:fs/promises');
  const html = await readFile(resolve(dist, 'gizlilik.html'), 'utf8');
  assert.ok(html.includes(disclosure));
  assert.ok(html.includes('mailto:iletisim@iarone.com'));
  assert.ok(html.includes('Home Radar and background location'));
  assert.ok(html.includes('İsteğe bağlı ödüllü reklamlar'));
  assert.ok(html.includes('Optional rewarded ads'));
  assert.doesNotMatch(html, /Uygulamada reklam gösterilmez|The app does not display ads/i);
  assert.doesNotMatch(html, /<script|<iframe|<form/i);
});

test('the home screen shows a labelled gallery button before the first departure', async (t) => {
  const { page, door, state } = await openApp(t);
  const shortcut = page.getByRole('button', { name: 'Tema ve sesler', exact: true });
  assert.equal(await shortcut.count(), 1);
  const label = shortcut.getByText('Tema ve sesler', { exact: true });
  await label.waitFor({ state: 'visible' });
  const bounds = await shortcut.boundingBox();
  assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= 321 &&
    bounds.y >= 0 && bounds.y + bounds.height <= 400 && bounds.height >= 44);
  assert.ok(await label.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
  await label.click();
  await page.getByRole('button', { name: 'Lagün', exact: true }).waitFor();
  await page.getByRole('button', { name: 'Geri', exact: true }).click();
  await door.waitFor();
  assert.equal((await state()).sessions.length, 0);
});

test('preview, cancel and finish a reward, then keep theme and sound choices separately', async (t) => {
  const { page, state, text, click } = await openApp(t);
  const original = (await state()).preferences.notificationSound;
  await click('Profil');
  // The home shortcut stays mounted during tab switches. Target the profile card.
  await click('12 özel tema ve 12 bildirim sesi');
  await page.getByRole('button', { name: 'Gün Batımı', exact: true }).click();
  const response = page.waitForResponse((r) => new URL(r.url()).pathname === '/sounds/sunset.wav');
  await page.getByRole('button', { name: 'Sesi dinle' }).click();
  assert.ok((await response).ok());
  await click('Reklam demosunu başlat');
  await click('Vazgeç');
  await text('Reklam tamamlanmadı. Paket kilitli kaldı.').waitFor();
  assert.deepEqual((await state()).preferences.unlockedPacks ?? [], []);
  await click('Reklam demosunu başlat');
  await text('Temayı uygula').waitFor();
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).preferences.unlockedPacks?.length === 1, storageKey);
  const unlocked = (await state()).preferences;
  assert.equal(unlocked.themePack, undefined);
  assert.deepEqual(unlocked.unlockedPacks, ['sunset']);
  assert.equal(unlocked.notificationSound, original);
  await click('Temayı uygula');
  await text('Klasik temaya dön').waitFor();
  assert.equal((await state()).preferences.notificationSound, original);
  await click('Sesi kullan');
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).preferences.notificationSound === 'sunset', storageKey);
  await page.reload();
  await text('Ses seçili').waitFor();
  assert.equal((await state()).preferences.themePack, 'sunset');
  await click('Klasik temaya dön');
  await text('Temayı uygula').waitFor();
  await page.waitForFunction((key) => !JSON.parse(localStorage.getItem(key)).preferences.themePack, storageKey);
  assert.equal((await state()).preferences.notificationSound, 'sunset');
  await page.getByRole('button', { name: 'Önceki paket · Lagün' }).click();
  await text('Kilitli').waitFor();
});

test('a selected theme follows the checklist into the summary and keeps dark controls legible', async (t) => {
  const { page, click, door, text } = await openApp(t);
  // The reward shortcut also contains a thumbnail on the completed screen.
  const scene = page.locator('svg[viewBox="0 0 600 200"]:visible').first();
  assert.equal(await scene.count(), 0);
  await page.evaluate((key) => {
    const app = JSON.parse(localStorage.getItem(key));
    Object.assign(app.preferences, { themeMode: 'dark', themePack: 'neon', unlockedPacks: ['neon'] });
    for (const item of app.scenarios[0].items) {
      if (item.id.startsWith('opt-')) item.enabled = false;
    }
    localStorage.setItem(key, JSON.stringify(app));
  }, storageKey);
  await page.reload();
  await door.waitFor();
  await scene.waitFor();
  const confirm = page.getByText(/^ONAYLA/);
  const assertContrast = async () => {
    const ratio = await confirm.evaluate((el) => {
      function luminance(rgb) {
        const [r, g, b] = rgb.match(/\d+/g).map((s) => Number(s) / 255)
          .map((c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      }
      const fg = luminance(getComputedStyle(el).color);
      const bg = luminance(getComputedStyle(el.parentElement).backgroundColor);
      return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
    });
    assert.ok(ratio >= 4.5, 'confirmation contrast: ' + ratio);
  };
  await text('00/06').waitFor();
  await assertContrast();
  await door.click();
  await text('01/06').waitFor();
  await assertContrast();
  for (const name of [/^Klimayı/, /^Ocağı/, /^Anahtar/, /^Cüzdan/, /^Telefon/]) {
    await page.getByRole('checkbox', { name }).click();
  }
  await text('06/06').waitFor();
  await assertContrast();
  await click('Evet, hazırım!');
  await click('Yola çık!');
  await text('Yeni çıkış başlat').waitFor();
  const panel = await scene.boundingBox();
  assert.ok(panel && panel.y >= 0 && panel.y < 150 && panel.height >= 100);
  await click('Yeni çıkış başlat');
  await text('00/06').waitFor();
  await click('Akıllı Hava Durumu Önerisi');
  await page.getByLabel('Akıllı Hava Durumu Önerisi', { exact: true }).waitFor();
});

test('a complete departure is saved before rewards, and leaving a demo preserves the record', async (t) => {
  const { page, state, text, click, door } = await openApp(t);
  await page.evaluate((key) => {
    const app = JSON.parse(localStorage.getItem(key));
    for (const item of app.scenarios[0].items) {
      if (item.id.startsWith('opt-')) item.enabled = false;
    }
    localStorage.setItem(key, JSON.stringify(app));
  }, storageKey);
  await page.reload();
  await door.waitFor();
  await text('Tema ve sesler').waitFor();
  assert.equal(await text('Reklam demosunu başlat').count(), 0);
  for (const name of [/^Kapıyı/, /^Klimayı/, /^Ocağı/, /^Anahtar/, /^Cüzdan/, /^Telefon/]) {
    await page.getByRole('checkbox', { name }).click();
  }
  await click('Evet, hazırım!');
  await click('Yola çık!');
  await text('Yeni çıkış başlat').waitFor();
  const saved = await state();
  assert.equal(saved.sessions.length, 1);
  assert.deepEqual(saved.sessions[0].missed, []);
  await click('Tema ve sesler');
  await click('Neon Şehir');
  await click('Reklam demosunu başlat');
  const back = page.getByRole('button', { name: 'Geri', exact: true });
  await back.click();
  await text('Kapadokya').waitFor();
  await back.click();
  await click('Yeni çıkış başlat');
  await door.waitFor();
  await page.clock.fastForward(4000);
  assert.deepEqual((await state()).sessions, saved.sessions);
  assert.deepEqual((await state()).preferences.unlockedPacks ?? [], []);
});

async function finishDemo({ page, click, text, state }, pack, step, total) {
  await page.waitForURL((url) => url.searchParams.get('pack') === pack);
  const progress = page.getByRole('progressbar', { name: 'Reklam' });
  assert.equal(await progress.getAttribute('aria-valuemax'), String(total));
  assert.equal(await progress.getAttribute('aria-valuenow'), String(step - 1));
  await click('Reklam demosunu başlat');
  await text('Vazgeç').waitFor();
  assert.equal(await page.getByRole('button', { name: /^Sonraki paket · / }).isEnabled(), false);
  await page.clock.fastForward(3200);
  if (step < total) {
    await text('Reklam demosunu başlat').waitFor();
    await page.waitForFunction(
      ({ key, pack, step }) => JSON.parse(localStorage.getItem(key)).preferences.rewardProgress?.[pack] === step,
      { key: storageKey, pack, step }
    );
    assert.ok(!(await state()).preferences.unlockedPacks?.includes(pack));
    assert.equal(await text('Temayı uygula').count(), 0);
    assert.equal(await text('Sesi kullan').count(), 0);
  } else {
    await text('Temayı uygula').waitFor();
    await page.waitForFunction(
      ({ key, pack }) => JSON.parse(localStorage.getItem(key)).preferences.unlockedPacks?.includes(pack),
      { key: storageKey, pack }
    );
  }
}

test('a two-step theme unlocks without borrowing or erasing another pack’s progress', async (t) => {
  const app = await openApp(t);
  const { page, state, click, text } = app;
  const button = (name) => page.getByRole('button', { name, exact: true });
  await button('Tema ve sesler').click();
  await button('Kiraz Çiçeği').click();
  await finishDemo(app, 'blossom', 1, 2);
  await button('Geri').click();
  await button('Kapadokya').click();
  await finishDemo(app, 'cappadocia', 1, 4);
  const halfway = (await state()).preferences;
  assert.equal(halfway.rewardProgress.blossom, 1);
  assert.deepEqual(halfway.unlockedPacks, []);
  await button('Geri').click();
  await button('Kiraz Çiçeği').click();
  await finishDemo(app, 'blossom', 2, 2);
  await click('Temayı uygula');
  await text('Klasik temaya dön').waitFor();
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).preferences.themePack === 'blossom', storageKey);
  const applied = (await state()).preferences;
  assert.deepEqual(applied.unlockedPacks, ['blossom']);
  assert.equal(applied.rewardProgress.cappadocia, 1);
});

test('all 12 previews play the right sound and Cappadocia needs four completed demos across reloads', async (t) => {
  const app = await openApp(t);
  const { page, state, click, text } = app;
  const packs = [
    ['Lagün', 'lagoon'], ['Gün Batımı', 'sunset'], ['Kutup Işığı', 'aurora'],
    ['Kiraz Çiçeği', 'blossom'], ['Çam Ormanı', 'forest'], ['Mavi Saat', 'harbor'],
    ['Kumullar', 'dunes'], ['Neon Şehir', 'neon'], ['Lavanta', 'lavender'],
    ['Mercan', 'reef'], ['Karlı Zirve', 'alpine'], ['Kapadokya', 'cappadocia'],
  ];
  await click('Profil');
  await page.getByRole('button', { name: 'Tema ve sesler', exact: true })
    .filter({ hasText: '12 özel tema ve 12 bildirim sesi' }).click();
  await text('0/12').waitFor();
  const button = (name) => page.getByRole('button', { name, exact: true });
  for (const [name] of packs) {
    const tile = button(name);
    const box = await tile.boundingBox();
    assert.ok(box && box.width >= 80 && box.x >= 0 && box.x + box.width <= 321, name);
    assert.ok(await tile.locator('svg').count() >= 1);
  }
  await button('Kapadokya').click();
  for (const [name, id] of packs) {
    await button('Sonraki paket · ' + name).click();
    await page.waitForURL((url) => url.searchParams.get('pack') === id);
    const response = page.waitForResponse((r) => new URL(r.url()).pathname === '/sounds/' + id + '.wav');
    await button('Sesi dinle').click();
    assert.ok((await response).ok(), name);
  }
  assert.deepEqual((await state()).preferences.unlockedPacks, []);
  await finishDemo(app, 'cappadocia', 1, 4);
  await finishDemo(app, 'cappadocia', 2, 4);
  await page.reload();
  await text('Reklam demosunu başlat').waitFor();
  assert.equal((await state()).preferences.rewardProgress?.cappadocia, 2);

  await click('Reklam demosunu başlat');
  await click('Vazgeç');
  await text('Reklam tamamlanmadı. Paket kilitli kaldı.').waitFor();
  await page.clock.fastForward(3200);
  const cancelled = (await state()).preferences;
  assert.equal(cancelled.rewardProgress?.cappadocia, 2);
  assert.deepEqual(cancelled.unlockedPacks, []);

  await finishDemo(app, 'cappadocia', 3, 4);
  await finishDemo(app, 'cappadocia', 4, 4);
  await click('Temayı uygula');
  await click('Sesi kullan');
  await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).preferences.notificationSound === 'cappadocia', storageKey);
  await button('Geri').click();
  await button('Kiraz Çiçeği').waitFor();
  await text('1/12').waitFor();
  assert.equal((await state()).preferences.themePack, 'cappadocia');
  assert.deepEqual((await state()).preferences.unlockedPacks, ['cappadocia']);
  await button('Geri').click();
  await text('UYGULAMA DİLİ').waitFor();
});

for (const fault of [null, '@emin_misin/before_restore', '@emin_misin/app_state_corrupt', storageKey]) {
  test('reload preserves checks and device rewards with ' + (fault ? 'one failed read of ' + fault : 'healthy storage'), async (t) => {
    const { page, door, state, click, text } = await openApp(t);
    await door.click();
    await page.waitForFunction(key => JSON.parse(localStorage.getItem(key)).active.entries['door-lock'], storageKey);
    const initial = await state();
    Object.assign(initial.preferences, {
      unlockedPacks: ['lagoon'], themePack: 'lagoon', rewardProgress: { cappadocia: 3 },
    });
    await page.evaluate(({ storageKey, initial }) => {
      localStorage.setItem(storageKey, JSON.stringify(initial));
    }, { storageKey, initial });
    await page.addInitScript((fault) => {
      window.faultCount = 0;
      const getItem = Storage.prototype.getItem;
      Storage.prototype.getItem = function (key) {
        if (fault && key === fault && this === localStorage && window.faultCount === 0) {
          window.faultCount++;
          throw new DOMException('Transient read failure', 'UnknownError');
        }
        return getItem.call(this, key);
      };
    }, fault);
    await page.reload();
    if (fault === storageKey) {
      await text('Kayıtların okunamadı').waitFor();
      assert.equal(await text('Atla').count(), 0);
      assert.deepEqual(await state(), initial);
      await click('Yeniden dene');
    }
    await door.waitFor();
    if (fault) await page.waitForFunction(() => window.faultCount === 1);
    const saved = await state();
    assert.equal(saved.preferences.onboardingCompleted, true);
    assert.deepEqual(saved.preferences.unlockedPacks, ['lagoon']);
    assert.equal(saved.preferences.themePack, 'lagoon');
    assert.equal(saved.preferences.rewardProgress.cappadocia, 3);
    assert.deepEqual(saved.active.entries, initial.active.entries);
    assert.equal(await door.getAttribute('aria-checked'), 'true');
    assert.equal(await page.evaluate(() => localStorage.getItem('@emin_misin/app_state_corrupt')), null);
    await door.click();
    await page.waitForFunction(key => !JSON.parse(localStorage.getItem(key)).active.entries['door-lock'], storageKey);
    assert.equal(await text('Yeniden dene').count(), 0);
  });
}

test('startup removes an expired rollback proof from both JSON and IndexedDB while preserving recent proofs', async (t) => {
  const { page, door } = await openApp(t);
  const rollbackKey = '@emin_misin/before_restore';
  await page.evaluate(async ({ storageKey, rollbackKey }) => {
    const previous = JSON.parse(localStorage.getItem(storageKey));
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open('emin-misin', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('proof-photos');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const tx = db.transaction('proof-photos', 'readwrite');
    const photos = tx.objectStore('proof-photos');
    previous.sessions = [40, 1].map((age) => {
      const time = Date.now() - age * 86_400_000;
      const checkedAt = new Date(time).toISOString();
      const name = 'proof_door-lock_' + time + '.jpg';
      photos.put(new Blob(['proof'], { type: 'image/jpeg' }), name);
      return {
        id: 'session-' + age, scenarioId: 'daily-departure', scenarioName: 'Daily', completedAt: checkedAt,
        events: [{
          id: 'event-' + age, itemId: 'door-lock', title: 'Door', pastLabel: 'Door checked',
          icon: 'lock-closed-outline', isCritical: true, checkedAt, photoUri: '#proof=' + name,
        }],
      };
    });
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
    localStorage.setItem(rollbackKey, JSON.stringify(previous));
  }, { storageKey, rollbackKey });
  await page.reload();
  await door.waitFor();
  await page.waitForFunction(async (key) => {
    const { sessions: [old, fresh] } = JSON.parse(localStorage.getItem(key));
    if (old.events[0].photoUri || !fresh.events[0].photoUri) return false;
    const names = await new Promise((resolve, reject) => {
      const db = indexedDB.open('emin-misin', 1);
      db.onerror = () => reject(db.error);
      db.onsuccess = () => {
        const read = db.result.transaction('proof-photos').objectStore('proof-photos').getAllKeys();
        read.onsuccess = () => resolve(read.result);
        read.onerror = () => reject(read.error);
        db.result.close();
      };
    });
    return names.length === 1 && fresh.events[0].photoUri === '#proof=' + names[0];
  }, rollbackKey);
});
