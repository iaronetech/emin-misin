import { REWARD_PACKS } from '../domain/rewardPacks.ts';
import type { Language } from '../types/models';

const total = REWARD_PACKS.length;

const tr = {
  title: 'Tema ve sesler', sub: `${total} özel tema ve ${total} bildirim sesi`,
  standard: 'Standart', special: 'Özel', legendary: 'Efsanevi', ads: 'Reklam',
  pick: 'Temaları incele, sesleri dinle. Her paketin ilerlemesi bu cihazda ayrı kaydedilir.',
  previous: 'Önceki paket', next: 'Sonraki paket',
  locked: 'Kilitli', unlocked: 'Paket açık', preview: 'Sesi dinle', sound: 'Bildirim sesi',
  benefit: (remaining: number) =>
    `Tema ve sesin açılmasına ${remaining} reklam kaldı.`,
  watch: 'Reklam izle', demo: 'Reklam demosunu başlat', web: 'Web demosu · 3 sn · Gerçek reklam gösterilmez',
  test: 'Google test reklamı', loading: 'Reklam hazırlanıyor…', closed: 'Reklam tamamlanmadı. Paket kilitli kaldı.',
  failed: 'Reklam yüklenemedi. Daha sonra tekrar deneyebilirsin.', consent: 'Reklam izinlerini kontrol et.',
  applyTheme: 'Temayı uygula', reset: 'Klasik temaya dön', applySound: 'Sesi kullan', using: 'Ses seçili',
  privacy: 'Reklam tercihleri', noPrivacy: 'Şu anda gösterilebilecek bir tercih formu yok.',
};
type Copy = typeof tr;

export const rewardCopy: Record<Language, Copy> = {
  tr,
  en: {
    title: 'Themes and sounds', sub: `${total} themes and ${total} notification sounds`,
    standard: 'Standard', special: 'Special', legendary: 'Legendary', ads: 'Ads',
    pick: 'Choose a pack to preview it. Your progress is saved separately for each pack.',
    previous: 'Previous pack', next: 'Next pack',
    locked: 'Locked', unlocked: 'Unlocked', preview: 'Play sound', sound: 'Notification sound',
    benefit: (remaining: number) =>
      `Finish ${remaining} more ${remaining === 1 ? 'ad' : 'ads'} to unlock this theme and sound on this device.`,
    watch: 'Watch an ad', demo: 'Start ad demo', web: 'Web demo · 3s · No real ad is shown',
    test: 'Google test ad', loading: 'Loading ad…', closed: 'Ad not completed. The pack is still locked.',
    failed: 'Ad failed to load. Try again later.', consent: 'Check your ad privacy settings.',
    applyTheme: 'Apply theme', reset: 'Restore classic theme', applySound: 'Use sound', using: 'Sound selected',
    privacy: 'Ad privacy options', noPrivacy: 'No privacy form is available right now.',
  },
  de: {
    title: 'Designs und Töne', sub: `${total} Designs und ${total} Benachrichtigungstöne`,
    standard: 'Standard', special: 'Spezial', legendary: 'Legendär', ads: 'Anzeigen',
    pick: 'Wähle ein Paket zum Ausprobieren. Dein Fortschritt wird für jedes Paket einzeln gespeichert.',
    previous: 'Vorheriges Paket', next: 'Nächstes Paket',
    locked: 'Gesperrt', unlocked: 'Freigeschaltet', preview: 'Ton anhören', sound: 'Benachrichtigungston',
    benefit: (remaining: number) =>
      `Sieh dir noch ${remaining} ${remaining === 1 ? 'Anzeige' : 'Anzeigen'} bis zum Ende an, um Design und Ton auf diesem Gerät freizuschalten.`,
    watch: 'Werbung ansehen', demo: 'Werbedemo starten', web: 'Webdemo · 3 Sek. · Keine echte Werbung',
    test: 'Google-Testanzeige', loading: 'Werbung wird geladen…', closed: 'Werbung abgebrochen. Das Paket bleibt gesperrt.',
    failed: 'Werbung konnte nicht geladen werden. Versuche es später erneut.', consent: 'Prüfe deine Werbeeinstellungen.',
    applyTheme: 'Design anwenden', reset: 'Klassisches Design', applySound: 'Ton verwenden', using: 'Ton ausgewählt',
    privacy: 'Werbeeinstellungen', noPrivacy: 'Derzeit ist kein Formular verfügbar.',
  },
  es: {
    title: 'Temas y sonidos', sub: `${total} temas y ${total} sonidos de notificación`,
    standard: 'Estándar', special: 'Especial', legendary: 'Legendario', ads: 'Anuncios',
    pick: 'Elige un paquete para probarlo. Tu progreso se guarda por separado en cada paquete.',
    previous: 'Paquete anterior', next: 'Paquete siguiente',
    locked: 'Bloqueado', unlocked: 'Desbloqueado', preview: 'Escuchar', sound: 'Sonido de notificación',
    benefit: (remaining: number) =>
      `Mira ${remaining} ${remaining === 1 ? 'anuncio completo' : 'anuncios completos'} más para desbloquear el tema y el sonido en este dispositivo.`,
    watch: 'Ver un anuncio', demo: 'Iniciar demo', web: 'Demo web · 3 s · Sin anuncios reales',
    test: 'Anuncio de prueba de Google', loading: 'Cargando anuncio…', closed: 'Anuncio incompleto. El paquete sigue bloqueado.',
    failed: 'No se pudo cargar el anuncio. Inténtalo más tarde.', consent: 'Revisa tus preferencias de anuncios.',
    applyTheme: 'Aplicar tema', reset: 'Volver al tema clásico', applySound: 'Usar sonido', using: 'Sonido elegido',
    privacy: 'Preferencias de anuncios', noPrivacy: 'No hay ningún formulario disponible ahora.',
  },
  fr: {
    title: 'Thèmes et sons', sub: `${total} thèmes et ${total} sons de notification`,
    standard: 'Standard', special: 'Spécial', legendary: 'Légendaire', ads: 'Pubs',
    pick: 'Choisis un pack à essayer. Ta progression est enregistrée séparément pour chaque pack.',
    previous: 'Pack précédent', next: 'Pack suivant',
    locked: 'Verrouillé', unlocked: 'Débloqué', preview: 'Écouter', sound: 'Son de notification',
    benefit: (remaining: number) =>
      `Regarde encore ${remaining} ${remaining === 1 ? 'pub' : 'pubs'} en entier pour débloquer ce thème et ce son sur cet appareil.`,
    watch: 'Voir une publicité', demo: 'Lancer la démo', web: 'Démo web · 3 s · Sans publicité réelle',
    test: 'Annonce test Google', loading: 'Chargement de la publicité…', closed: 'Publicité interrompue. Le pack reste verrouillé.',
    failed: 'Échec du chargement. Réessaie plus tard.', consent: 'Vérifie tes préférences publicitaires.',
    applyTheme: 'Appliquer le thème', reset: 'Thème classique', applySound: 'Utiliser le son', using: 'Son choisi',
    privacy: 'Préférences publicitaires', noPrivacy: 'Aucun formulaire disponible pour le moment.',
  },
  it: {
    title: 'Temi e suoni', sub: `${total} temi e ${total} suoni di notifica`,
    standard: 'Standard', special: 'Speciale', legendary: 'Leggendario', ads: 'Annunci',
    pick: 'Scegli un pacchetto da provare. I progressi si salvano separatamente per ogni pacchetto.',
    previous: 'Pacchetto precedente', next: 'Pacchetto successivo',
    locked: 'Bloccato', unlocked: 'Sbloccato', preview: 'Ascolta', sound: 'Suono di notifica',
    benefit: (remaining: number) =>
      `Guarda ancora ${remaining} ${remaining === 1 ? 'annuncio' : 'annunci'} fino alla fine per sbloccare tema e suono su questo dispositivo.`,
    watch: 'Guarda un annuncio', demo: 'Avvia demo', web: 'Demo web · 3 s · Nessun annuncio reale',
    test: 'Annuncio di prova Google', loading: 'Caricamento annuncio…', closed: 'Annuncio interrotto. Il pacchetto rimane bloccato.',
    failed: 'Caricamento fallito. Riprova più tardi.', consent: 'Verifica le preferenze degli annunci.',
    applyTheme: 'Applica tema', reset: 'Torna al tema classico', applySound: 'Usa suono', using: 'Suono scelto',
    privacy: 'Preferenze annunci', noPrivacy: 'Al momento non è disponibile alcun modulo.',
  },
  pt: {
    title: 'Temas e sons', sub: `${total} temas e ${total} sons de notificação`,
    standard: 'Padrão', special: 'Especial', legendary: 'Lendário', ads: 'Anúncios',
    pick: 'Escolha um pacote para experimentar. Seu progresso é salvo separadamente para cada pacote.',
    previous: 'Pacote anterior', next: 'Próximo pacote',
    locked: 'Bloqueado', unlocked: 'Desbloqueado', preview: 'Ouvir', sound: 'Som de notificação',
    benefit: (remaining: number) =>
      `Assista a mais ${remaining} ${remaining === 1 ? 'anúncio' : 'anúncios'} até o fim para desbloquear o tema e o som neste dispositivo.`,
    watch: 'Assistir a um anúncio', demo: 'Iniciar demonstração', web: 'Demonstração · 3 s · Sem anúncio real',
    test: 'Anúncio de teste do Google', loading: 'Carregando anúncio…', closed: 'Anúncio interrompido. O pacote continua bloqueado.',
    failed: 'Falha ao carregar o anúncio. Tente mais tarde.', consent: 'Confira suas preferências de anúncios.',
    applyTheme: 'Aplicar tema', reset: 'Usar tema clássico', applySound: 'Usar som', using: 'Som selecionado',
    privacy: 'Preferências de anúncios', noPrivacy: 'Não há formulário disponível no momento.',
  },
  ja: {
    title: 'テーマとサウンド', sub: `${total}種類のテーマと${total}種類の通知音`,
    standard: 'スタンダード', special: 'スペシャル', legendary: 'レジェンド', ads: '広告',
    pick: 'パックを選んでお試しください。進み具合はパックごとに保存されます。',
    previous: '前のパック', next: '次のパック',
    locked: 'ロック中', unlocked: '解除済み', preview: '試聴する', sound: '通知音',
    benefit: (remaining: number) =>
      `広告をあと${remaining}回最後まで見ると、この端末でテーマと通知音が使えるようになります。`,
    watch: '広告を見る', demo: '広告デモを開始', web: 'ウェブデモ · 3秒 · 実際の広告は表示されません',
    test: 'Google テスト広告', loading: '広告を読み込み中…', closed: '広告を中断したためロックは解除されていません。',
    failed: '広告を読み込めませんでした。後でもう一度お試しください。', consent: '広告の設定を確認してください。',
    applyTheme: 'テーマを適用', reset: '標準テーマに戻す', applySound: '通知音に設定', using: '選択中の音',
    privacy: '広告の設定', noPrivacy: '現在表示できるフォームはありません。',
  },
  ko: {
    title: '테마와 소리', sub: `테마 ${total}개와 알림음 ${total}개`,
    standard: '일반', special: '특별', legendary: '전설', ads: '광고',
    pick: '체험할 팩을 선택하세요. 진행 상황은 팩마다 따로 저장돼요.',
    previous: '이전 팩', next: '다음 팩',
    locked: '잠김', unlocked: '잠금 해제됨', preview: '미리 듣기', sound: '알림음',
    benefit: (remaining: number) =>
      `광고를 ${remaining}편 더 끝까지 시청하면 이 기기에서 테마와 알림음을 사용할 수 있어요.`,
    watch: '광고 보기', demo: '광고 데모 시작', web: '웹 데모 · 3초 · 실제 광고가 표시되지 않아요',
    test: 'Google 테스트 광고', loading: '광고 로딩 중…', closed: '시청을 중단하여 잠금이 유지돼요.',
    failed: '광고를 불러올 수 없어요. 나중에 다시 시도하세요.', consent: '광고 설정을 확인하세요.',
    applyTheme: '테마 적용', reset: '기본 테마로 복원', applySound: '소리 적용', using: '선택한 알림음',
    privacy: '광고 설정', noPrivacy: '현재 사용할 수 있는 양식이 없어요.',
  },
};
