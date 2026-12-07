import type { Language } from '../types/models';

export interface Translations {
  appName: string;
  appTagline: string;
  tabs: {
    home: string;
    history: string;
    staySafe: string;
    profile: string;
  };
  onboarding: {
    step1Title: string;
    step1Body: string;
    step2Title: string;
    step2Body: string;
    step2NameLabel: string;
    step2NamePlaceholder: string;
    step3Title: string;
    step3Body: string;
    next: string;
    back: string;
    skip: string;
    startUsing: string;
    privacyNote: string;
  };
  home: {
    greetingNamed: (name: string) => string;
    greetingDefault: string;
    subtitleCalm: string;
    subtitleFriendly: string;
    subtitleTroll: string;
    progressLabel: (done: number, total: number) => string;
    readyButton: string;
    readyHint: (remaining: number) => string;
    addItem: string;
    manageScenarios: string;
    addPhoto: string;
    photoAdded: string;
    criticalBadge: string;
    peaceTitle: string;
    peaceSubtitleCalm: (time: string, count: number) => string;
    peaceSubtitleFriendly: (time: string, count: number) => string;
    peaceSubtitleTroll: (time: string, count: number) => string;
    peaceQuote: string;
    startNewDeparture: string;
    viewHistory: string;
    checkedAt: (time: string) => string;
    emptyScenario: string;
    photoChoiceTitle: string;
    photoChoiceBody: string;
    takePhoto: string;
    pickGallery: string;
    removePhoto: string;
    viewPhoto: string;
    cancel: string;
    cameraDeniedTitle: string;
    cameraDeniedBody: string;
    editItem: string;
    checkAll: string;
    missingTitle: string;
    missingBody: string;
    missingBack: string;
    missingSave: string;
    partialTitle: string;
    partialBody: (time: string, done: number, missed: string) => string;
    missedLabel: (missed: string) => string;
    photoFailedTitle: string;
    photoFailedBody: string;
    storageErrorTitle: string;
    storageRecovered: string;
    storageUnreadable: string;
    doneEditing: string;
  };
  celebration: {
    badge: string;
    title: string;
    subtitleCalm: string;
    subtitleFriendly: string;
    subtitleTroll: string;
    itemsConfirmed: (count: number) => string;
    cta: string;
    footer: string;
  };
  history: {
    title: string;
    subtitle: string;
    today: string;
    yesterday: string;
    checksCount: (count: number) => string;
    allScenarios: string;
    proofTag: string;
    emptyTitle: string;
    emptyBody: string;
    quote: string;
    completedAt: (time: string) => string;
  };
  staySafe: {
    title: string;
    subtitle: string;
    statusSafe: string;
    statusSafeBody: (time: string) => string;
    statusPending: string;
    statusPendingBody: string;
    radarTitle: string;
    radarDesc: string;
    radarActive: string;
    radarInactive: string;
    setCurrentLocation: string;
    updateLocation: string;
    locationSaved: (lat: string, lng: string) => string;
    locationNotSet: string;
    radiusLabel: (meters: number) => string;
    simulateExit: string;
    simulateEnter: string;
    simulateHint: string;
    lastRadarEvent: (kind: 'enter' | 'exit', time: string, outcome: string) => string;
    outcomeReminded: string;
    outcomeReassured: string;
    outcomeReset: string;
    locationDeniedTitle: string;
    locationFailedBody: string;
    radarOffTitle: string;
    radarOffBody: string;
    locationDeniedBody: string;
    routinesTitle: string;
    routinesDesc: string;
    addRoutine: string;
    noRoutines: string;
    everyDay: string;
    weekdaysLabel: string;
    weekendsLabel: string;
    recentProofsTitle: string;
    recentProofsDesc: string;
    noProofs: string;
    bannerDismiss: string;
    notifDeniedTitle: string;
    notifDeniedBody: string;
    segWidget: string;
    segAuto: string;
    segWeatherProof: string;
    testToolsToggle: string;
  };
  profile: {
    title: string;
    subtitle: string;
    statsTitle: string;
    statDepartures: string;
    statChecks: string;
    statStreak: string;
    statPhotos: string;
    streakUnit: string;
    appearanceSection: string;
    themeLabel: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
    languageLabel: string;
    toneSection: string;
    toneCalm: string;
    toneCalmShort: string;
    toneCalmDesc: string;
    toneFriendly: string;
    toneFriendlyShort: string;
    toneFriendlyDesc: string;
    toneTroll: string;
    toneTrollShort: string;
    toneTrollDesc: string;
    soundSection: string;
    soundSectionHint: string;
    itemCheckSoundsLabel: string;
    itemCheckSoundsDesc: string;
    privacySection: string;
    photoRetentionLabel: string;
    retention7: string;
    retention30: string;
    retentionNever: string;
    localOnlyBadge: string;
    localOnlyDesc: string;
    nameLabel: string;
    namePlaceholder: string;
    saveName: string;
    replayOnboarding: string;
    clearHistory: string;
    clearHistoryConfirmTitle: string;
    clearHistoryConfirmBody: string;
    confirmDelete: string;
    cancel: string;
    footerNote: string;
  };
  modals: {
    newItemTitle: string;
    editItemTitle: string;
    itemTitleLabel: string;
    itemTitlePlaceholder: string;
    itemSubtitleLabel: string;
    itemSubtitlePlaceholder: string;
    itemPastLabel: string;
    itemPastPlaceholder: string;
    criticalToggle: string;
    criticalToggleDesc: string;
    iconLabel: string;
    save: string;
    delete: string;
    cancel: string;
    scenariosTitle: string;
    newScenarioPlaceholder: string;
    addScenario: string;
    activeTag: string;
    builtInTag: string;
    newRoutineTitle: string;
    routineLabelInput: string;
    routineLabelPlaceholder: string;
    routineTimeLabel: string;
    routineDaysLabel: string;
    routineScenarioLabel: string;
    photoProofTitle: string;
    close: string;
  };
  weather: {
    smartTag: string;
    cardTitle: string;
    cardSubtitle: string;
    cardDesc: string;
    eveningTemp: (temp: number) => string;
    rainChance: (pct: number) => string;
    refreshBtn: string;
    refreshing: string;
    calmDayHint: string;
    simulatedBadge: string;
    liveBadge: string;
    testLabel: string;
    simRain: string;
    simCold: string;
    simWind: string;
    simSun: string;
    simFreeze: string;
    simStorm: string;
    simTempSwing: string;
    simPollen: string;
    badgeLabel: string;
    backToLive: string;
    dismissSuggestion: string;
    restoreDismissed: string;
  };
  smartAlerts: {
    cardTitle: string;
    cardSubtitle: string;
    badgeLabel: string;
    liveOnPhone: string;
    activeUnit: string;
    calmHint: string;
    previewToggle: string;
    simBattery: string;
    simSunset: string;
    simSunday: string;
    simMonthEnd: string;
    simLateNight: string;
    simStaleParking: string;
    simTomorrowRain: string;
    moreAlertsBtn: (count: number) => string;
    hideExtraBtn: string;
  };
  backup: {
    sectionTitle: string;
    desc: string;
    exportBtn: string;
    importBtn: string;
    exportModalTitle: string;
    copyBtn: string;
    copiedMsg: string;
    shareBtn: string;
    importModalTitle: string;
    importPlaceholder: string;
    restoreBtn: string;
    restoreSuccess: (scenarios: number, sessions: number) => string;
    errorEmpty: string;
    errorInvalidJson: string;
    errorInvalidSchema: string;
  };
  widget: {
    cardTitle: string;
    cardSubtitle: string;
    badgeNative: string;
    badgeLivePreview: string;
    tabLockScreen: string;
    tabHomeScreen: string;
    instantReliefTitle: string;
    instantReliefDesc: string;
    showWeatherLabel: string;
    showWeatherDesc: string;
    syncNow: string;
    lastSynced: (time: string) => string;
    setupHint: string;
    syncedBannerTitle: string;
    syncedBannerBody: string;
  };
  optionalChecks: {
    buttonLabel: string;
    modalTitle: string;
    modalSubtitle: (scenarioName: string) => string;
    activeCount: (count: number) => string;
    catAll: string;
    catDefaults: string;
    catSelfCare: string;
    catPersonalPrep: string;
    catPetsPlants: string;
    catHomeSafety: string;
    catHomeCare: string;
    catBagPrep: string;
    catTransport: string;
    catSocialEtiquette: string;
    catTravelOutdoors: string;
    catSpecialEvents: string;
    catNight: string;
    catSportFamily: string;
    catCustom: string;
    customInputPlaceholder: string;
    customAddBtn: string;
    customEmpty: string;
    customBadge: string;
    criticalOn: string;
    criticalOff: string;
    searchPlaceholder: string;
    searchResultsCount: (count: number) => string;
    searchAllCategories: string;
    searchClear: string;
    searchEmptyTitle: (query: string) => string;
    searchAddCustomBtn: (query: string) => string;
    doneBtn: string;
  };
  troll: {
    cardTitle: string;
    cardSubtitle: string;
    cardDesc: string;
    statusCheckedToday: (time: string) => string;
    statusWaitingToday: (time: string, weatherLabel: string) => string;
    statusTomorrow: (time: string) => string;
    timeLabel: string;
    testRandomBtn: string;
    ctxRain: string;
    ctxCold: string;
    ctxWind: string;
    ctxSun: string;
    ctxGeneral: string;
    weatherTagRain: string;
    weatherTagCold: string;
    weatherTagWind: string;
    weatherTagSun: string;
    weatherTagGeneral: string;
  };
  weekdaysShort: string[]; // Mon..Sun
}

export const BASE_TRANSLATIONS: Record<'tr' | 'en', Translations> = {
  tr: {
    appName: 'Emin misin?',
    appTagline: 'Kaygı giderici app',
    tabs: {
      home: 'Anasayfa',
      history: 'Geçmiş',
      staySafe: 'Güvende kal',
      profile: 'Profil',
    },
    onboarding: {
      step1Title: 'Evden çıkmadan son bir kontrol her zaman iyi hissettirir.',
      step1Body:
        'Kapı, ocak, klima, anahtar, cüzdan... Çıkmadan tek dokunuşla onayla, 10 dakika sonra kafanda tekrar tekrar kontrol etme.',
      step2Title: 'Şüphe ettiğinde geri bak, için rahat etsin.',
      step2Body:
        'Her kontrol saat damgasıyla — istersen fotoğraf kanıtıyla — sadece kendi cihazında kaydedilir. Hesap yok, bulut yok.',
      step2NameLabel: 'Sana nasıl hitap edelim? (İsteğe bağlı)',
      step2NamePlaceholder: 'Örn. Ali, Deniz...',
      step3Title: 'İlk günlük listeni seç',
      step3Body:
        'Hazır kaygılardan kullanmak istediklerini açık bırak. Sonradan istediğin zaman yeni kaygı ve senaryo ekleyebilirsin.',
      next: 'Devam et',
      back: 'Geri',
      skip: 'Atla',
      startUsing: 'Başlayalım',
      privacyNote:
        'Kayıtların ve fotoğrafların cihazında saklanır. Hava durumu için yalnızca yaklaşık konum gönderilir.',
    },
    home: {
      greetingNamed: (name) => `Merhaba ${name}, çıkmadan emin olalım`,
      greetingDefault: 'Çıkmadan önce son bir kontrol',
      subtitleCalm: 'Küçük bir kontrol, daha huzurlu bir gün.',
      subtitleFriendly: 'Sonra asansörde “kapıyı kilitledim mi?” diye donup kalmayalım.',
      subtitleTroll: 'Çilingir ve itfaiyeyle tanışmamak için 10 saniyelik hızlı kontrol!',
      progressLabel: (done, total) => `${done} / ${total} tamamlandı`,
      readyButton: 'Evet, hazırım!',
      readyHint: (remaining) =>
        remaining === 1 ? '1 kaygı kaldı' : `${remaining} kaygı kaldı`,
      addItem: 'Kaygı ekle',
      manageScenarios: 'Senaryolar',
      addPhoto: 'Kanıt',
      photoAdded: 'Fotoğraf',
      criticalBadge: 'Kritik',
      peaceTitle: 'İçin rahat olsun.',
      peaceSubtitleCalm: (time, count) =>
        `Saat ${time} itibarıyla ${count} kaygının tamamını kaydettin. Güzel bir gün seni bekliyor.`,
      peaceSubtitleFriendly: (time, count) =>
        `Saat ${time}'de ${count} kaygıyı mühürledin. Asansörde geri dönme hakkın bugünlük iptal!`,
      peaceSubtitleTroll: (time, count) =>
        `Aferin şampiyon! Saat ${time}'de ${count} kaygının hepsine baktın — beynin yolda sorgulasa bile delil burada!`,
      peaceQuote: '“Güzel günler, emin çıkanlarla başlar.”',
      startNewDeparture: 'Yeni çıkış başlat',
      viewHistory: 'Geçmişe bak',
      checkedAt: (time) => `${time}`,
      emptyScenario: 'Bu senaryoda henüz aktif kaygı yok. Aşağıdan yeni bir kaygı ekle.',
      photoChoiceTitle: 'Fotoğraf kanıtı',
      photoChoiceBody: 'İçin tamamen rahat olsun diye anlık bir kanıt iliştirebilirsin.',
      takePhoto: 'Fotoğraf çek',
      pickGallery: 'Galeriden seç',
      removePhoto: 'Fotoğrafı kaldır',
      viewPhoto: 'Fotoğrafı büyüt',
      cancel: 'Vazgeç',
      cameraDeniedTitle: 'Kamera izni gerekli',
      cameraDeniedBody:
        'Fotoğraf kanıtı çekmek için cihaz ayarlarından kamera erişimine izin vermen gerekiyor.',
      editItem: 'Düzenle',
      checkAll: 'Kritik olmayanları onayla',
      missingTitle: 'Bir saniye!',
      missingBody: 'Bunlara bakmadan mı fırlıyorsun şampiyon?',
      missingBack: 'Tamam, dönüp bakıyorum',
      missingSave: 'Kaderime razıyım, kaydet',
      partialTitle: 'Eksikle kaydedildi.',
      partialBody: (time, done, missed) =>
        `Saat ${time} itibarıyla ${done} kaygı işaretlendi. İşaretlenmeyenler: ${missed}`,
      missedLabel: (missed) => `İşaretlenmedi: ${missed}`,
      photoFailedTitle: 'Fotoğraf kaydedilemedi',
      photoFailedBody: 'Fotoğraf saklanamadı. Lütfen tekrar dene.',
      storageErrorTitle: 'Kayıtların okunamadı',
      storageRecovered: 'Eski kaydın ayrıca yedeklendi; uygulama boş listeyle başladı.',
      storageUnreadable:
        'Eski kaydın korunuyor; bu oturumdaki değişiklikler kaydedilmeyecek. Uygulamayı yeniden aç.',
      doneEditing: 'Bitti',
    },
    celebration: {
      badge: 'Her şey kontrol altında',
      title: 'Harika!',
      subtitleCalm: 'Emin adımlarla harika bir güne. Şüphe edersen geçmişin her zaman burada.',
      subtitleFriendly: 'Hepsi kilitli, hepsi kapalı! Beynin 10 dakika sonra “acaba?” derse bu ekranı göster.',
      subtitleTroll: 'Mühür basıldı! Çilingir ve itfaiye bugün sensiz kalıyor — arkana bakmadan yürü.',
      itemsConfirmed: (count) => `${count} kontrol saat damgasıyla kaydedildi`,
      cta: 'Yola çık!',
      footer: 'İyi bir gün seni bekliyor ♡',
    },
    history: {
      title: 'Geçmiş',
      subtitle: 'Şüphe ettiğinde geri bak. Geçmiş, iç huzurun için burada.',
      today: 'Bugün',
      yesterday: 'Dün',
      checksCount: (count) => `${count} kontrol`,
      allScenarios: 'Tümü',
      proofTag: 'Kanıtlı',
      emptyTitle: 'Henüz delil yok',
      emptyBody:
        'İlk çıkışını kaydet; yolda “kapıyı kilitledim mi?” krizlerinde burası mahkeme kaydın olacak.',
      quote: 'Küçük kontroller, büyük özgürlükler.',
      completedAt: (time) => `Çıkış ${time}`,
    },
    staySafe: {
      title: 'Güvende kal',
      subtitle: 'Ev radarı, nazik hatırlatmalar ve son kanıtların tek yerde.',
      statusSafe: 'Son çıkışın doğrulandı',
      statusSafeBody: (time) => `Saat ${time}'de tüm kontrollerin kaydedildi. İçin rahat olsun.`,
      statusPending: 'Henüz aktif çıkış kaydı yok',
      statusPendingBody: 'Evden çıkmadan önce Anasayfa’daki listeni kontrol edebilirsin.',
      radarTitle: 'Ev Radarı (Konum Hatırlatıcısı)',
      radarDesc:
        'Evden uzaklaştığında kontrol yapmadıysan nazikçe uyarır; yakın zamanda kontrol ettiysen içini rahatlatır. Eve dönünce listeni sıfırlar.',
      radarActive: 'Aktif',
      radarInactive: 'Kapalı',
      setCurrentLocation: 'Mevcut konumu evim yap',
      updateLocation: 'Ev konumunu güncelle',
      locationSaved: (lat, lng) => `Ev konumu kayıtlı (${lat}, ${lng})`,
      locationNotSet: 'Henüz ev konumu seçilmedi',
      radiusLabel: (meters) => `Uyarı yarıçapı: ${meters} m`,
      simulateExit: 'Evden çıkışı test et',
      simulateEnter: 'Eve dönüşü test et',
      simulateHint:
        'Gerçek cihazda arka plan konum izniyle otomatik çalışır. Expo Go veya web önizlemede bu butonlarla anında test edebilirsin.',
      lastRadarEvent: (kind, time, outcome) =>
        `Son radar olayı (${time}): ${kind === 'exit' ? 'Evden çıkış' : 'Eve dönüş'} — ${outcome}`,
      outcomeReminded: 'Hatırlatma gönderildi',
      outcomeReassured: 'İç rahatlatma onayı gönderildi',
      outcomeReset: 'Liste yeni çıkışa sıfırlandı',
      locationDeniedTitle: 'Konum izni gerekli',
      locationFailedBody: 'Konum takibi başlatılamadı. Konum servislerini kontrol edip tekrar dene.',
      radarOffTitle: 'Ev Radarı kapalı',
      radarOffBody: 'Konum takibi çalışmıyor. Arka plan konum iznini verip radarı yeniden aç.',
      locationDeniedBody:
        'Ev konumunu belirlemek ve evden ayrıldığında hatırlatma göndermek için konum iznine ihtiyacımız var.',
      routinesTitle: 'Saatlik Hatırlatma Rutinleri',
      routinesDesc: 'Her gün veya belirlediğin günlerde çıkmadan önce nazik yerel bildirim al.',
      addRoutine: 'Rutin ekle',
      noRoutines: 'Henüz kurulu hatırlatma yok.',
      everyDay: 'Her gün',
      weekdaysLabel: 'Hafta içi',
      weekendsLabel: 'Hafta sonu',
      recentProofsTitle: 'Son Fotoğraf Kanıtları',
      recentProofsDesc: 'Ocak, kapı ve kritik kontrollerin en güncel kanıtları.',
      noProofs:
        'Henüz fotoğraf kanıtı eklemedin. Anasayfa’da herhangi bir kaygının kamera ikonuna dokunarak ekleyebilirsin.',
      bannerDismiss: 'Tamam',
      notifDeniedTitle: 'Bildirim izni gerekli',
      notifDeniedBody:
        'Hatırlatma gönderebilmemiz için cihaz ayarlarından bildirimlere izin vermen gerekiyor.',
      segWidget: 'Widget',
      segAuto: 'Otomasyon',
      segWeatherProof: 'Hava & Kanıt',
      testToolsToggle: 'Test araçları',
    },
    profile: {
      title: 'Profil',
      subtitle: 'Huzur istatistiklerin, görünüm ve gizlilik tercihlerin.',
      statsTitle: 'Huzur İstatistiklerin',
      statDepartures: 'Huzurlu çıkış',
      statChecks: 'Toplam kontrol',
      statStreak: 'Günlük seri',
      statPhotos: 'Fotoğraf kanıtı',
      streakUnit: 'gün',
      appearanceSection: 'Görünüm & Dil',
      themeLabel: 'Tema',
      themeLight: 'Açık',
      themeDark: 'Koyu',
      themeSystem: 'Sistem',
      languageLabel: 'Uygulama dili',
      toneSection: 'Bildirim & Mesaj Tonu',
      toneCalm: 'Sakin & Huzurlu',
      toneCalmShort: 'Sakin',
      toneCalmDesc: 'Yumuşak, minimal ve güven veren mesajlar.',
      toneFriendly: 'Samimi & Esprili',
      toneFriendlyShort: 'Esprili',
      toneFriendlyDesc: 'Her kaygının altında ve bildirimlerde taze, günlük hayattan esprili mesajlar.',
      toneTroll: 'Ekstra Esprili & Troll',
      toneTrollShort: 'Troll Mod',
      toneTrollDesc: '“Şemsiye al yoksa ıslak güvercin gibi dönersin” tarzı sivri ve komik dürtmeler.',
      soundSection: 'Bildirim Sesi (Dokun & Dinle)',
      soundSectionHint: 'Bir sese dokunduğunda anında önizler ve bildirimlerinde o sesi kullanır.',
      itemCheckSoundsLabel: 'Kontrol tiklerinde akıllı ses efekti',
      itemCheckSoundsDesc: 'Ocakta alev, soğukta rüzgar, arabada bip-bip, ilaçta şıkırtı, kapıda kilit çalar.',
      privacySection: 'Gizlilik & Fotoğraf Temizliği',
      photoRetentionLabel: 'Fotoğraf kanıtlarını saklama süresi',
      retention7: '7 gün',
      retention30: '30 gün',
      retentionNever: 'Süresiz',
      localOnlyBadge: '%100 Cihazda Saklanır',
      localOnlyDesc:
        'Kontrol geçmişin, ev konumun ve çektiğin fotoğraflar hiçbir sunucuya gönderilmez. Reklam ve üyelik yoktur.',
      nameLabel: 'İsim / Hitap',
      namePlaceholder: 'İsmini yaz (isteğe bağlı)',
      saveName: 'Kaydet',
      replayOnboarding: 'Karşılama turunu tekrar gör',
      clearHistory: 'Geçmişi ve kanıtları temizle',
      clearHistoryConfirmTitle: 'Geçmiş silinsin mi?',
      clearHistoryConfirmBody:
        'Tüm kontrol geçmişin ve fotoğraf kanıtların kalıcı olarak silinecek. Kontrol listelerin korunur.',
      confirmDelete: 'Evet, temizle',
      cancel: 'Vazgeç',
      footerNote: 'Emin misin? v1.0 • Daha az endişe, daha fazla yaşam ♡',
    },
    modals: {
      newItemTitle: 'Yeni kaygı',
      editItemTitle: 'Kaygıyı düzenle',
      itemTitleLabel: 'Kontrol sorusu',
      itemTitlePlaceholder: 'Örn. Ütünün fişini çektin mi?',
      itemSubtitleLabel: 'Kısa motivasyon notu',
      itemSubtitlePlaceholder: 'Örn. Güvenli bir ev için son bakış.',
      itemPastLabel: 'Geçmiş kaydı metni',
      itemPastPlaceholder: 'Örn. Ütü fişi çekildi',
      criticalToggle: 'Kritik kaygı (Fotoğraf kanıtı öner)',
      criticalToggleDesc: 'Listede hızlı fotoğraf kanıtı kısayolu belirgin görünür.',
      iconLabel: 'İkon seç',
      save: 'Kaydet',
      delete: 'Sil',
      cancel: 'Vazgeç',
      scenariosTitle: 'Çıkış Senaryoları',
      newScenarioPlaceholder: 'Yeni senaryo adı (örn. Spor, Yazlık)',
      addScenario: 'Senaryo ekle',
      activeTag: 'Aktif',
      builtInTag: 'Hazır',
      newRoutineTitle: 'Yeni hatırlatma rutini',
      routineLabelInput: 'Hatırlatma başlığı',
      routineLabelPlaceholder: 'Örn. Sabah işe çıkış',
      routineTimeLabel: 'Saat',
      routineDaysLabel: 'Günler',
      routineScenarioLabel: 'Bağlı senaryo',
      photoProofTitle: 'Fotoğraf kanıtı',
      close: 'Kapat',
    },
    weather: {
      smartTag: 'Senin için düşündü',
      cardTitle: 'Akıllı Hava Durumu Önerisi',
      cardSubtitle: 'Unutma, senin için düşünür (Open-Meteo)',
      cardDesc:
        'Ev konumundaki günlük yağış, akşam serinliği, rüzgar ve güneşe göre çıkış listene otomatik akıllı kaygılar ekler. API anahtarı gerekmez.',
      eveningTemp: (temp) => `Akşam ${temp}°C`,
      rainChance: (pct) => `Yağış %${pct}`,
      refreshBtn: 'Hava durumunu yenile',
      refreshing: 'Güncelleniyor...',
      calmDayHint: 'Bugün hava sakin; ekstra hava uyarısı yok.',
      simulatedBadge: 'Test Senaryosu',
      liveBadge: 'Canlı • Open-Meteo',
      testLabel: 'Hava önerilerini anında test et:',
      simRain: '🌧️ Yağmur',
      simCold: '🧥 Akşam 8°C',
      simWind: '💨 Rüzgar',
      simSun: '☀️ Güneş',
      simFreeze: '🥶 Don',
      simStorm: '⛈️ Fırtına',
      simTempSwing: '🧅 Isı Farkı',
      simPollen: '🌾 Polen / Toz',
      badgeLabel: 'Hava',
      backToLive: 'Canlıya dön',
      dismissSuggestion: 'Bugünlük gizle',
      restoreDismissed: 'Gizlenen önerileri göster',
    },
    smartAlerts: {
      cardTitle: 'Canlı Akıllı Kaygılar',
      cardSubtitle: 'Pil, gün batımı, Pazar kalkanı, ay sonu fatura ve park hafızası',
      badgeLabel: 'Akıllı',
      liveOnPhone: 'Cihazda canlı',
      activeUnit: 'aktif',
      calmHint: 'Şu an sakin — canlı bir sinyal tetiklenince akıllı kaygı otomatik belirir.',
      previewToggle: 'Canlı tetikleyicileri dene',
      simBattery: '🔋 Düşük Pil',
      simSunset: '🌆 Gün Batımı',
      simSunday: '📅 Pazar Akşamı',
      simMonthEnd: '💸 Ay Sonu Fatura',
      simLateNight: '🌙 Gece Geç',
      simStaleParking: '🅿️ Dünkü Park',
      simTomorrowRain: '🥾 Yarın Yağış',
      moreAlertsBtn: (count) => `+${count} canlı uyarı daha`,
      hideExtraBtn: 'Ek uyarıları gizle',
    },
    backup: {
      sectionTitle: 'YEREL VERİ YEDEĞİ',
      desc: 'Tüm senaryolarını, özel kaygılarını ve Kaygı Karnesi geçmişini JSON olarak yedekle veya başka cihazdan geri yükle.',
      exportBtn: 'Yedeği dışa aktar',
      importBtn: 'Yedekten geri yükle',
      exportModalTitle: 'Yedek Verisi (JSON)',
      copyBtn: 'Kopyala',
      copiedMsg: 'Yedek panoya kopyalandı ✓',
      shareBtn: 'Paylaş / Kaydet',
      importModalTitle: 'Yedekten Geri Yükle',
      importPlaceholder: 'Daha önce dışa aktardığın JSON yedeğini buraya yapıştır...',
      restoreBtn: 'Geri Yükle',
      restoreSuccess: (scenarios, sessions) =>
        `${scenarios} senaryo ve ${sessions} geçmiş kaydı başarıyla geri yüklendi ✓`,
      errorEmpty: 'Lütfen önce yedek JSON metnini yapıştır.',
      errorInvalidJson: 'Geçersiz JSON biçimi — metnin tamamını yapıştırdığından emin ol.',
      errorInvalidSchema: 'Bu veri geçerli bir “Emin misin?” yedeği değil.',
    },
    widget: {
      cardTitle: 'Kilit & Ana Ekran Widget’ı',
      cardSubtitle: 'Uygulamayı açmadan 0.5 saniyede için rahat etsin',
      badgeNative: 'Native Aktif',
      badgeLivePreview: 'Canlı Önizleme',
      tabLockScreen: 'Kilit Ekranı',
      tabHomeScreen: 'Ana Ekran',
      instantReliefTitle: 'Tek bakışta huzur',
      instantReliefDesc:
        'Evden çıkıp kontrolü tamamladığın an kilit ekranın ve ana ekran widget’ın saat damgasıyla otomatik güncellenir.',
      showWeatherLabel: 'Widget’ta hava önerisini göster',
      showWeatherDesc: 'Yağış veya soğuk akşam uyarısını tek satırda widget’a ekler.',
      syncNow: 'Widget’ı şimdi güncelle',
      lastSynced: (time) => `Son eşitleme: ${time}`,
      setupHint:
        'Gerçek cihazda Expo Development/Production build ile iOS Kilit Ekranı, iOS Ana Ekran ve Android Ana Ekran widget galerisinde "Emin misin?" olarak görünür.',
      syncedBannerTitle: 'Widget güncellendi ✓',
      syncedBannerBody: 'Kilit ekranı ve ana ekran widget verisi son kontrol durumunla eşitlendi.',
    },
    optionalChecks: {
      buttonLabel: 'Özelleştir',
      modalTitle: 'Listeyi Özelleştir',
      modalSubtitle: (scenarioName) =>
        `"${scenarioName}" için varsayılan veya opsiyonel tüm kaygıları tek dokunuşla açıp kapatabilir, kendi kaygını ekleyebilirsin.`,
      activeCount: (count) => `${count} aktif`,
      catAll: 'Tümü',
      catDefaults: '📌 Varsayılanlar',
      catSelfCare: '💧 Sağlık & Bakım',
      catPersonalPrep: '🌸 Kişisel Hazırlık',
      catPetsPlants: '🐾 Dostlar & Bitki',
      catHomeSafety: '🔒 Ev Güvenliği',
      catHomeCare: '🏠 Ev Düzeni',
      catBagPrep: '🎒 Çanta',
      catTransport: '🚗 Ulaşım',
      catSocialEtiquette: '🌍 Şehir & Görgü',
      catTravelOutdoors: '🏕️ Seyahat & Doğa',
      catSpecialEvents: '🎉 Özel Günler',
      catNight: '🌙 Gece',
      catSportFamily: '🏋️ Spor & Aile',
      catCustom: '✨ Benimkiler',
      customInputPlaceholder: 'Kendi opsiyonel kaygını yaz (örn. Lens suyu aldın mı?)',
      customAddBtn: 'Ekle & Aç',
      customEmpty: 'Henüz kendi opsiyonel kaygını eklemedin. Yukarıdan hemen ekleyip istediğin gün açıp kapatabilirsin.',
      customBadge: 'Senin kaygın',
      criticalOn: 'KRİTİK',
      criticalOff: 'Kritik yap',
      searchPlaceholder: 'Kaygı ara (kombi, araba, kargo, alarm...)',
      searchResultsCount: (count) => `${count} sonuç`,
      searchAllCategories: 'Tüm kategorilerde aranıyor',
      searchClear: 'Temizle',
      searchEmptyTitle: (query) => `"${query}" için hazır kaygı bulunamadı.`,
      searchAddCustomBtn: (query) => `"${query}" kaygısını özel olarak ekle & aç`,
      doneBtn: 'Tamam',
    },
    troll: {
      cardTitle: 'Esprili & Troll Bildirimler',
      cardSubtitle: 'Bugün girmediysen + hava durumuna göre esprili dürter',
      cardDesc:
        'O gün uygulamaya girip kontrol yapmadıysan ve dışarıda yağmur, soğuk ya da rüzgar varsa her seferinde farklı bir esprili bildirim atar. Kontrolünü yapınca yarına ertelenir.',
      statusCheckedToday: (time) => `Bugün kontrol yaptın ✓ Sonraki dürtme yarın ${time}`,
      statusWaitingToday: (time, weatherLabel) =>
        `Bugün henüz girmedin • ${time} (${weatherLabel})`,
      statusTomorrow: (time) => `Sonraki esprili dürtme: Yarın ${time}`,
      timeLabel: 'Dürtme saati',
      testRandomBtn: 'Rastgele Esprili Bildirim At',
      ctxRain: '🌧️ Yağmur',
      ctxCold: '🧥 Soğuk',
      ctxWind: '💨 Rüzgar',
      ctxSun: '☀️ Güneş',
      ctxGeneral: '🚪 Genel',
      weatherTagRain: 'Yağmur uyarılı',
      weatherTagCold: 'Akşam serinliği',
      weatherTagWind: 'Rüzgarlı',
      weatherTagSun: 'Güneşli',
      weatherTagGeneral: 'Genel kontrol',
    },
    weekdaysShort: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
  },

  en: {
    appName: 'Are You Sure?',
    appTagline: 'Everyday worry reliever',
    tabs: {
      home: 'Home',
      history: 'History',
      staySafe: 'Stay Safe',
      profile: 'Profile',
    },
    onboarding: {
      step1Title: 'One calm check before leaving always feels good.',
      step1Body:
        'Door, stove, AC, keys, wallet... Confirm everything with a tap before heading out, instead of worrying ten minutes later.',
      step2Title: 'Look back whenever doubt creeps in.',
      step2Body:
        'Every check is timestamped — with optional photo proof — stored strictly on your device. No account, no cloud.',
      step2NameLabel: 'What should we call you? (Optional)',
      step2NamePlaceholder: 'e.g. Alex, Sam...',
      step3Title: 'Pick your daily checks',
      step3Body:
        'Keep the items that matter to you enabled. You can customize items and add new scenarios anytime.',
      next: 'Continue',
      back: 'Back',
      skip: 'Skip',
      startUsing: "Let's begin",
      privacyNote:
        'Records and photos stay on this device. Only an approximate location is sent for weather.',
    },
    home: {
      greetingNamed: (name) => `Hi ${name}, ready to head out?`,
      greetingDefault: 'One last check before you leave',
      subtitleCalm: 'A small check for a much calmer day.',
      subtitleFriendly: 'So you never freeze in the elevator wondering if you locked up.',
      subtitleTroll: 'Ten seconds now keeps locksmiths and firefighters out of your day!',
      progressLabel: (done, total) => `${done} of ${total} checked`,
      readyButton: "Yes, I'm ready!",
      readyHint: (remaining) =>
        remaining === 1 ? '1 worry left' : `${remaining} worries left`,
      addItem: 'Add worry',
      manageScenarios: 'Scenarios',
      addPhoto: 'Proof',
      photoAdded: 'Photo',
      criticalBadge: 'Critical',
      peaceTitle: 'Peace of mind, confirmed.',
      peaceSubtitleCalm: (time, count) =>
        `You logged all ${count} checks at ${time}. Enjoy a calm day ahead.`,
      peaceSubtitleFriendly: (time, count) =>
        `All ${count} items sealed at ${time}. Elevator U-turns are officially cancelled today!`,
      peaceSubtitleTroll: (time, count) =>
        `Nailed it! All ${count} checks logged at ${time} — if your brain panics later, show it the receipts!`,
      peaceQuote: '“Good days start with confident departures.”',
      startNewDeparture: 'Start new departure',
      viewHistory: 'View history',
      checkedAt: (time) => `${time}`,
      emptyScenario: 'No active items in this scenario yet. Add one below.',
      photoChoiceTitle: 'Photo proof',
      photoChoiceBody: 'Attach a quick snapshot for total peace of mind.',
      takePhoto: 'Take photo',
      pickGallery: 'Choose from library',
      removePhoto: 'Remove photo',
      viewPhoto: 'View photo',
      cancel: 'Cancel',
      cameraDeniedTitle: 'Camera permission needed',
      cameraDeniedBody:
        'Please enable camera access in device settings to capture optional photo proofs.',
      editItem: 'Edit',
      checkAll: 'Check non-critical',
      missingTitle: 'Hold on!',
      missingBody: 'Bolting out without checking these?',
      missingBack: 'Fine, going back',
      missingSave: 'Accept my fate, save anyway',
      partialTitle: 'Saved with gaps.',
      partialBody: (time, done, missed) =>
        `${done} checked as of ${time}. Not checked: ${missed}`,
      missedLabel: (missed) => `Not checked: ${missed}`,
      photoFailedTitle: 'Photo was not saved',
      photoFailedBody: 'The photo could not be stored. Please try again.',
      storageErrorTitle: 'Your records could not be read',
      storageRecovered: 'The old record was backed up; the app started with an empty list.',
      storageUnreadable:
        'The old record is kept; changes in this session will not be saved. Please reopen the app.',
      doneEditing: 'Done',
    },
    celebration: {
      badge: 'Everything is under control',
      title: 'Awesome!',
      subtitleCalm: 'Step out with confidence. Your timestamped history is always right here.',
      subtitleFriendly: 'All locked, all unplugged! If your brain whispers “wait...” in 10 minutes, show it this screen.',
      subtitleTroll: 'Officially sealed! Locksmiths and drama stay home today — walk out proud.',
      itemsConfirmed: (count) => `${count} checks saved with timestamps`,
      cta: 'Head out!',
      footer: 'A great day is waiting for you ♡',
    },
    history: {
      title: 'History',
      subtitle: 'Check back whenever doubt strikes. Your calm log lives here.',
      today: 'Today',
      yesterday: 'Yesterday',
      checksCount: (count) => `${count} checks`,
      allScenarios: 'All',
      proofTag: 'Photo',
      emptyTitle: 'No receipts yet',
      emptyBody:
        'Log your first departure; next time your brain panics about the door, this screen is your court evidence.',
      quote: 'Small checks, big freedom.',
      completedAt: (time) => `Left at ${time}`,
    },
    staySafe: {
      title: 'Stay Safe',
      subtitle: 'Home radar, gentle routines, and your latest photo proofs.',
      statusSafe: 'Latest departure confirmed',
      statusSafeBody: (time) => `All checks were logged at ${time}. Rest easy.`,
      statusPending: 'No active departure logged yet',
      statusPendingBody: 'Run through your checklist on Home before heading out.',
      radarTitle: 'Home Radar (Geofencing)',
      radarDesc:
        'Gently reminds you if you leave home without checking — or reassures you if you just checked. Resets your checklist when you return.',
      radarActive: 'Active',
      radarInactive: 'Off',
      setCurrentLocation: 'Set current location as Home',
      updateLocation: 'Update home location',
      locationSaved: (lat, lng) => `Home saved (${lat}, ${lng})`,
      locationNotSet: 'No home location saved yet',
      radiusLabel: (meters) => `Trigger radius: ${meters} m`,
      simulateExit: 'Simulate leaving home',
      simulateEnter: 'Simulate returning home',
      simulateHint:
        'Runs automatically in the background on native dev builds. Use these buttons to test instant behavior in Expo Go or Web.',
      lastRadarEvent: (kind, time, outcome) =>
        `Last radar event (${time}): ${kind === 'exit' ? 'Left home' : 'Returned home'} — ${outcome}`,
      outcomeReminded: 'Reminder sent',
      outcomeReassured: 'Reassurance sent',
      outcomeReset: 'Checklist reset for next departure',
      locationDeniedTitle: 'Location permission needed',
      locationFailedBody: 'Location monitoring could not start. Check location services and try again.',
      radarOffTitle: 'Home Radar is off',
      radarOffBody: 'Location monitoring is not running. Allow background location and turn the radar on again.',
      locationDeniedBody:
        'We need location access to save your home zone and remind you when you leave.',
      routinesTitle: 'Scheduled Routines',
      routinesDesc: 'Get a gentle local reminder on your chosen departure days and times.',
      addRoutine: 'Add routine',
      noRoutines: 'No scheduled reminders yet.',
      everyDay: 'Every day',
      weekdaysLabel: 'Weekdays',
      weekendsLabel: 'Weekends',
      recentProofsTitle: 'Recent Photo Proofs',
      recentProofsDesc: 'Quick glance at your latest stove, door, and critical item snapshots.',
      noProofs:
        'No photo proofs yet. Tap the camera button on any item on Home to attach one.',
      bannerDismiss: 'Got it',
      notifDeniedTitle: 'Notification permission needed',
      notifDeniedBody:
        'Please allow notifications in your device settings to receive departure reminders.',
      segWidget: 'Widget',
      segAuto: 'Automation',
      segWeatherProof: 'Weather & Proofs',
      testToolsToggle: 'Test tools',
    },
    profile: {
      title: 'Profile',
      subtitle: 'Your peace statistics, appearance, and local privacy settings.',
      statsTitle: 'Your Peace Stats',
      statDepartures: 'Calm departures',
      statChecks: 'Total checks',
      statStreak: 'Day streak',
      statPhotos: 'Photo proofs',
      streakUnit: 'days',
      appearanceSection: 'Appearance & Language',
      themeLabel: 'Theme',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeSystem: 'System',
      languageLabel: 'App language',
      toneSection: 'Notification & Message Tone',
      toneCalm: 'Calm & Gentle',
      toneCalmShort: 'Calm',
      toneCalmDesc: 'Soft, minimal, and reassuring messages.',
      toneFriendly: 'Warm & Playful',
      toneFriendlyShort: 'Playful',
      toneFriendlyDesc: 'Fresh everyday jokes under every checklist item and in your reminders.',
      toneTroll: 'Extra Witty & Troll',
      toneTrollShort: 'Troll Mode',
      toneTrollDesc: 'Sharp, playful weather-aware nudges like “grab an umbrella or look like a soaked pigeon”.',
      soundSection: 'Notification Sound (Tap to Preview)',
      soundSectionHint: 'Tap any sound to preview it live and set it for your reminders.',
      itemCheckSoundsLabel: 'Smart item check sound effects',
      itemCheckSoundsDesc: 'Plays stove fire, cold wind, car beep, pill shake, power click & lock sounds.',
      privacySection: 'Privacy & Photo Cleanup',
      photoRetentionLabel: 'Keep photo proofs for',
      retention7: '7 days',
      retention30: '30 days',
      retentionNever: 'Forever',
      localOnlyBadge: '100% On-Device Storage',
      localOnlyDesc:
        'Your checklist history, home coordinates, and photo proofs never leave your device. No ads, no accounts.',
      nameLabel: 'Your name',
      namePlaceholder: 'Enter your name (optional)',
      saveName: 'Save',
      replayOnboarding: 'Replay welcome tour',
      clearHistory: 'Clear history & photo proofs',
      clearHistoryConfirmTitle: 'Clear all history?',
      clearHistoryConfirmBody:
        'All departure history and saved proof photos will be permanently deleted. Your checklists stay intact.',
      confirmDelete: 'Yes, clear all',
      cancel: 'Cancel',
      footerNote: 'Are You Sure? v1.0 • Less worry, more living ♡',
    },
    modals: {
      newItemTitle: 'New checklist item',
      editItemTitle: 'Edit item',
      itemTitleLabel: 'Check question',
      itemTitlePlaceholder: 'e.g. Did you unplug the iron?',
      itemSubtitleLabel: 'Short reassuring note',
      itemSubtitlePlaceholder: 'e.g. One quick glance for a safe home.',
      itemPastLabel: 'History log label',
      itemPastPlaceholder: 'e.g. Iron unplugged',
      criticalToggle: 'Critical item (highlight photo proof)',
      criticalToggleDesc: 'Highlights the quick photo proof button on this item.',
      iconLabel: 'Choose icon',
      save: 'Save',
      delete: 'Delete',
      cancel: 'Cancel',
      scenariosTitle: 'Departure Scenarios',
      newScenarioPlaceholder: 'New scenario name (e.g. Gym, Cabin)',
      addScenario: 'Add scenario',
      activeTag: 'Active',
      builtInTag: 'Preset',
      newRoutineTitle: 'New reminder routine',
      routineLabelInput: 'Reminder title',
      routineLabelPlaceholder: 'e.g. Morning commute',
      routineTimeLabel: 'Time',
      routineDaysLabel: 'Days',
      routineScenarioLabel: 'Linked scenario',
      photoProofTitle: 'Photo proof',
      close: 'Close',
    },
    weather: {
      smartTag: 'Smart weather',
      cardTitle: 'Smart Weather Suggestions',
      cardSubtitle: 'Thinking ahead for you (Open-Meteo)',
      cardDesc:
        'Checks rain chance, evening temperature drop, wind, and sun at your home location to add timely checklist cards automatically. Free & key-free.',
      eveningTemp: (temp) => `Tonight ${temp}°C`,
      rainChance: (pct) => `Rain ${pct}%`,
      refreshBtn: 'Refresh forecast',
      refreshing: 'Updating...',
      calmDayHint: 'Calm weather today — no extra weather reminders needed.',
      simulatedBadge: 'Test Scenario',
      liveBadge: 'Live • Open-Meteo',
      testLabel: 'Test smart weather cards instantly:',
      simRain: '🌧️ Rain',
      simCold: '🧥 8°C Tonight',
      simWind: '💨 Wind',
      simSun: '☀️ Sunny',
      simFreeze: '🥶 Freeze',
      simStorm: '⛈️ Storm',
      simTempSwing: '🧅 Temp Swing',
      simPollen: '🌾 Pollen / Dust',
      badgeLabel: 'Weather',
      backToLive: 'Back to live',
      dismissSuggestion: 'Dismiss today',
      restoreDismissed: 'Show dismissed suggestions',
    },
    smartAlerts: {
      cardTitle: 'Live Smart Worries',
      cardSubtitle: 'Battery, sunset, Sunday prep, month-end bills & parking memory',
      badgeLabel: 'Smart',
      liveOnPhone: 'Live on phone',
      activeUnit: 'active',
      calmHint: 'All quiet right now — smart cards appear automatically when a live trigger fires.',
      previewToggle: 'Preview live smart triggers',
      simBattery: '🔋 Low Battery',
      simSunset: '🌆 Sunset',
      simSunday: '📅 Sunday Eve',
      simMonthEnd: '💸 Month-End',
      simLateNight: '🌙 Late Night',
      simStaleParking: '🅿️ Old Park',
      simTomorrowRain: '🥾 Tomorrow Rain',
      moreAlertsBtn: (count) => `+${count} more live ${count === 1 ? 'alert' : 'alerts'}`,
      hideExtraBtn: 'Hide extra alerts',
    },
    backup: {
      sectionTitle: 'LOCAL DATA BACKUP',
      desc: 'Export all scenarios, custom worries, and Worry Report history as JSON, or restore on another device.',
      exportBtn: 'Export backup',
      importBtn: 'Restore backup',
      exportModalTitle: 'Backup Data (JSON)',
      copyBtn: 'Copy',
      copiedMsg: 'Backup copied to clipboard ✓',
      shareBtn: 'Share / Save',
      importModalTitle: 'Restore from Backup',
      importPlaceholder: 'Paste your previously exported JSON backup here...',
      restoreBtn: 'Restore',
      restoreSuccess: (scenarios, sessions) =>
        `Restored ${scenarios} scenarios and ${sessions} past check-ins ✓`,
      errorEmpty: 'Please paste your JSON backup text first.',
      errorInvalidJson: 'Invalid JSON — make sure you copied the full backup.',
      errorInvalidSchema: 'This JSON is not a valid “Are You Sure?” backup.',
    },
    widget: {
      cardTitle: 'Lock & Home Screen Widget',
      cardSubtitle: 'Instant peace of mind in 0.5 seconds without opening the app',
      badgeNative: 'Native Active',
      badgeLivePreview: 'Live Preview',
      tabLockScreen: 'Lock Screen',
      tabHomeScreen: 'Home Screen',
      instantReliefTitle: 'Reassurance at a glance',
      instantReliefDesc:
        'As soon as you complete your departure checks, your Lock Screen and Home Screen widgets update automatically with your timestamp.',
      showWeatherLabel: 'Show weather hint on widget',
      showWeatherDesc: 'Includes rain or evening chill alerts as a compact widget line.',
      syncNow: 'Sync widget now',
      lastSynced: (time) => `Last synced: ${time}`,
      setupHint:
        'On native Expo Development/Production builds, add "Are You Sure?" directly from the iOS Lock/Home Screen or Android widget gallery.',
      syncedBannerTitle: 'Widget synced ✓',
      syncedBannerBody: 'Lock Screen and Home Screen widget snapshot updated with your latest status.',
    },
    optionalChecks: {
      buttonLabel: 'Customize',
      modalTitle: 'Customize Checklist',
      modalSubtitle: (scenarioName) =>
        `Toggle default or optional checks on/off for "${scenarioName}", or add your own reusable items.`,
      activeCount: (count) => `${count} active`,
      catAll: 'All',
      catDefaults: '📌 Defaults',
      catSelfCare: '💧 Self-Care',
      catPersonalPrep: '🌸 Personal Prep',
      catPetsPlants: '🐾 Pets & Plants',
      catHomeSafety: '🔒 Home Safety',
      catHomeCare: '🏠 Home Care',
      catBagPrep: '🎒 Bag & Prep',
      catTransport: '🚗 Transit & Car',
      catSocialEtiquette: '🌍 City & Etiquette',
      catTravelOutdoors: '🏕️ Travel & Outdoors',
      catSpecialEvents: '🎉 Special Days',
      catNight: '🌙 Night',
      catSportFamily: '🏋️ Gym & Family',
      catCustom: '✨ Mine',
      customInputPlaceholder: 'Add your own toggle (e.g. Did you pack contact solution?)',
      customAddBtn: 'Add & On',
      customEmpty: 'No custom toggles yet. Add one above so you can switch it on or off anytime.',
      customBadge: 'Yours',
      criticalOn: 'CRITICAL',
      criticalOff: 'Mark critical',
      searchPlaceholder: 'Search items (heater, car, parcel, alarm...)',
      searchResultsCount: (count) => `${count} ${count === 1 ? 'result' : 'results'}`,
      searchAllCategories: 'Searching all categories',
      searchClear: 'Clear',
      searchEmptyTitle: (query) => `No ready-made item found for "${query}".`,
      searchAddCustomBtn: (query) => `Add & enable "${query}" as custom item`,
      doneBtn: 'Done',
    },
    troll: {
      cardTitle: 'Witty & Troll Alerts',
      cardSubtitle: 'Weather-aware jokes if you skip today',
      cardDesc:
        'If you have not checked in today and rain, chill, or wind hits outside, sends a fresh rotating joke nudge. Shifts to tomorrow once you check in.',
      statusCheckedToday: (time) => `Checked in today ✓ Next nudge tomorrow at ${time}`,
      statusWaitingToday: (time, weatherLabel) =>
        `Not checked in yet • Today ${time} (${weatherLabel})`,
      statusTomorrow: (time) => `Next witty nudge: Tomorrow at ${time}`,
      timeLabel: 'Nudge time',
      testRandomBtn: 'Send Random Witty Alert',
      ctxRain: '🌧️ Rain',
      ctxCold: '🧥 Cold',
      ctxWind: '💨 Wind',
      ctxSun: '☀️ Sun',
      ctxGeneral: '🚪 General',
      weatherTagRain: 'Rain alert',
      weatherTagCold: 'Chilly evening',
      weatherTagWind: 'Windy',
      weatherTagSun: 'Sunny',
      weatherTagGeneral: 'General check',
    },
    weekdaysShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
};
