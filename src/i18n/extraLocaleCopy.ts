import type { Language } from '../types/models';

export interface ExtraLocaleCopy {
  myHomeLabel: string;
  myLocationLabel: string;
  parkedCarLabel: string;
  defaultRoutineLabel: string;
  testCityLabel: string;
  streakUnitSingular: string;
  banners: {
    timerFinishedTitle: (label: string) => string;
    timerFinishedBody: (mins: number) => string;
    timerStartedTitle: (mins: number) => string;
    timerStartedBody: (label: string) => string;
    parkingSavedTitle: string;
    parkingSavedBody: (summary: string) => string;
    parkingDeniedTitle: string;
    parkingDeniedBody: string;
    medSavedTitle: string;
    medSavedBody: (badge: string) => string;
    welcomeHomeTitle: string;
    welcomeHomeBody: string;
  };
  countdownModal: {
    eyebrow: string;
    defaultTitle: string;
    defaultLabel: string;
    runningNow: string;
    stop: string;
    durationLabel: string;
    minUnit: string;
    customMinutes: string;
    noteLabel: string;
    notePlaceholder: string;
    startBtn: (mins: number) => string;
  };
  reminderModal: {
    eyebrow: string;
    defaultTitle: string;
    activeTitle: string;
    nextPing: (hhmm: string) => string;
    pausedSub: string;
    intervalTab: string;
    dailyTab: string;
    repeatEvery: string;
    hourUnit: (h: number) => string;
    intervalHelper: (h: number) => string;
    dailyTimesLabel: string;
    customTimePlaceholder: string;
    addBtn: string;
    timeFormatError: string;
    noteLabel: string;
    notePlaceholder: string;
    testBtn: string;
    saveBtn: string;
  };
  quickCheckInModal: {
    eyebrow: string;
    title: string;
    personLabel: string;
    personPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    templatesLabel: string;
    messageLabel: string;
    copyBtn: string;
    shareBtn: string;
  };
}

export const EXTRA_LOCALE_COPY: Record<Language, ExtraLocaleCopy> = {
  tr: {
    myHomeLabel: 'Evim',
    myLocationLabel: 'Konumum',
    parkedCarLabel: 'Park Konumu',
    defaultRoutineLabel: 'Sabah Çıkışı',
    testCityLabel: 'İstanbul (Test)',
    streakUnitSingular: 'gün',
    banners: {
      timerFinishedTitle: (label) => `⏳ Süre doldu! ${label}`,
      timerFinishedBody: (mins) =>
        `${mins} dakikalık geri sayım bitti — bir göz atma zamanı!`,
      timerStartedTitle: (mins) => `⏳ ${mins} dk geri sayım başladı!`,
      timerStartedBody: (label) => `${label} • Süre bitince hemen haber vereceğim.`,
      parkingSavedTitle: '🅿️ Park konumu kaydedildi!',
      parkingSavedBody: (summary) =>
        `${summary} • Dönüşte konum etiketine dokunup tek tıkla haritada açabilirsin.`,
      parkingDeniedTitle: 'Park konumu için izin gerekli',
      parkingDeniedBody:
        'Park yerini otomatik kaydetmek için konum iznine izin verip tekrar dokun.',
      medSavedTitle: '⏰ İlaç hatırlatması kuruldu!',
      medSavedBody: (badge) =>
        `${badge} • Saat gelince seni esprili bildirimle dürteceğim.`,
      welcomeHomeTitle: 'Eve hoş geldin 🏠',
      welcomeHomeBody:
        'Kontrol listen bir sonraki çıkışın için sıfırlandı. Tüm kayıtların Geçmiş sekmesinde saklanıyor.',
    },
    countdownModal: {
      eyebrow: 'GERİ SAYIM SAYACI',
      defaultTitle: 'Sayaç kur',
      defaultLabel: 'Cihaz sayacı',
      runningNow: 'ŞU AN GERİ SAYIYOR',
      stop: 'Durdur',
      durationLabel: 'KAÇ DAKİKA SONRA HABER VEREYİM?',
      minUnit: 'dk',
      customMinutes: 'ÖZEL SÜRE (DK)',
      noteLabel: 'ETİKET (İSTEĞE BAĞLI)',
      notePlaceholder: 'Çamaşır, fırın, çay...',
      startBtn: (mins) => `${mins} dk geri sayımı başlat`,
    },
    reminderModal: {
      eyebrow: 'SAATLİK İLAÇ HATIRLATICISI',
      defaultTitle: 'İlacını içtin mi?',
      activeTitle: 'Hatırlatma aktif',
      nextPing: (hhmm) => `Sonraki dürtme: ~${hhmm}`,
      pausedSub: 'Kapalı — bildirim almak için aç',
      intervalTab: 'Saatlik aralık',
      dailyTab: 'Belirli saatler',
      repeatEvery: 'KAÇ SAATTE BİR HATIRLATILSIN?',
      hourUnit: (h) => `${h} saat`,
      intervalHelper: (h) => `Her ${h} saatte bir otomatik bildirimle seni dürter.`,
      dailyTimesLabel: 'GÜNLÜK HATIRLATMA SAATLERİ',
      customTimePlaceholder: 'Özel saat (örn. 15:30)',
      addBtn: 'Ekle',
      timeFormatError: 'Lütfen 08:30 veya 21:00 gibi 24 saat formatında yaz.',
      noteLabel: 'İLAÇ / VİTAMİN ADI (İSTEĞE BAĞLI)',
      notePlaceholder: 'Örn. Vitamin D, Antibiyotik...',
      testBtn: 'Test et',
      saveBtn: 'Hatırlatmayı kaydet',
    },
    quickCheckInModal: {
      eyebrow: 'TEK TIK "ÇIKTIM / VARDIM" MESAJI',
      title: 'Sevdiklerine haber ver 💬',
      personLabel: 'KİŞİ (İSTEĞE BAĞLI)',
      personPlaceholder: 'Anne, Eş, Kanka...',
      phoneLabel: 'TELEFON (İSTEĞE BAĞLI)',
      phonePlaceholder: '05XX XXX XX XX',
      templatesLabel: 'HAZIR MESAJLAR',
      messageLabel: 'GÖNDERİLECEK MESAJ',
      copyBtn: 'Kopyala',
      shareBtn: 'Paylaş',
    },
  },
  en: {
    myHomeLabel: 'My Home',
    myLocationLabel: 'My location',
    parkedCarLabel: 'Parked Car',
    defaultRoutineLabel: 'Morning Departure',
    testCityLabel: 'Demo City (Test)',
    streakUnitSingular: 'day',
    banners: {
      timerFinishedTitle: (label) => `⏳ Time's up! ${label}`,
      timerFinishedBody: (mins) =>
        `Your ${mins}-minute countdown finished — quick check time!`,
      timerStartedTitle: (mins) => `⏳ ${mins}-min timer started!`,
      timerStartedBody: (label) =>
        `${label} • I will alert you as soon as time is up.`,
      parkingSavedTitle: '🅿️ Parking spot saved!',
      parkingSavedBody: (summary) =>
        `${summary} • Tap the location badge anytime to open in Maps.`,
      parkingDeniedTitle: 'Location permission needed',
      parkingDeniedBody:
        'Allow location access to automatically pin your parked car.',
      medSavedTitle: '⏰ Medicine reminder set!',
      medSavedBody: (badge) => `${badge} • We will nudge you right on time.`,
      welcomeHomeTitle: 'Welcome back home 🏠',
      welcomeHomeBody:
        'Your checklist has been freshly reset for your next departure. History is safely kept.',
    },
    countdownModal: {
      eyebrow: 'APPLIANCE COUNTDOWN',
      defaultTitle: 'Set countdown',
      defaultLabel: 'Appliance timer',
      runningNow: 'RUNNING NOW',
      stop: 'Stop',
      durationLabel: 'DURATION (MINUTES)',
      minUnit: 'min',
      customMinutes: 'CUSTOM MINUTES',
      noteLabel: 'NOTE (OPTIONAL)',
      notePlaceholder: 'Washer, oven, tea...',
      startBtn: (mins) => `Start ${mins}-min countdown`,
    },
    reminderModal: {
      eyebrow: 'MEDICATION REMINDER',
      defaultTitle: 'Did you take your medicine?',
      activeTitle: 'Reminder active',
      nextPing: (hhmm) => `Next ping around ${hhmm}`,
      pausedSub: 'Paused — turn on to get dose alerts',
      intervalTab: 'Every X hours',
      dailyTab: 'Specific times',
      repeatEvery: 'REPEAT EVERY',
      hourUnit: (h) => `${h}h`,
      intervalHelper: (h) =>
        `Repeats automatically every ${h} hour${h === 1 ? '' : 's'} with a quick dose reminder.`,
      dailyTimesLabel: 'DAILY DOSE TIMES',
      customTimePlaceholder: 'Custom time (e.g. 15:30)',
      addBtn: 'Add',
      timeFormatError: 'Use 24h format like 08:30 or 21:00.',
      noteLabel: 'MEDICINE / VITAMIN NAME (OPTIONAL)',
      notePlaceholder: 'e.g. Vitamin D, Antibiotic...',
      testBtn: 'Test',
      saveBtn: 'Save reminder',
    },
    quickCheckInModal: {
      eyebrow: 'ONE-TAP CHECK-IN MESSAGE',
      title: 'Let them know you’re safe 💬',
      personLabel: 'PERSON (OPTIONAL)',
      personPlaceholder: 'Mom, Partner...',
      phoneLabel: 'PHONE (OPTIONAL)',
      phonePlaceholder: '+1 555 0199',
      templatesLabel: 'QUICK TEMPLATES',
      messageLabel: 'MESSAGE',
      copyBtn: 'Copy',
      shareBtn: 'Share',
    },
  },
  de: {
    myHomeLabel: 'Zuhause',
    myLocationLabel: 'Mein Standort',
    parkedCarLabel: 'Parkplatz',
    defaultRoutineLabel: 'Morgen-Check',
    testCityLabel: 'Berlin (Test)',
    streakUnitSingular: 'Tag',
    banners: {
      timerFinishedTitle: (label) => `⏳ Zeit um! ${label}`,
      timerFinishedBody: (mins) =>
        `Dein ${mins}-Minuten-Timer ist abgelaufen — kurz nachschauen!`,
      timerStartedTitle: (mins) => `⏳ ${mins}-Min-Timer gestartet!`,
      timerStartedBody: (label) =>
        `${label} • Ich melde mich sofort, sobald die Zeit um ist.`,
      parkingSavedTitle: '🅿️ Parkplatz gespeichert!',
      parkingSavedBody: (summary) =>
        `${summary} • Tippe auf den Pin, um ihn direkt in Karten zu öffnen.`,
      parkingDeniedTitle: 'Standortfreigabe nötig',
      parkingDeniedBody:
        'Erlaube den Standortzugriff, damit dein Parkplatz automatisch gemerkt wird.',
      medSavedTitle: '⏰ Erinnerung gespeichert!',
      medSavedBody: (badge) => `${badge} • Ich stupse dich pünktlich an.`,
      welcomeHomeTitle: 'Willkommen zurück 🏠',
      welcomeHomeBody:
        'Deine Liste ist frisch für den nächsten Start zurückgesetzt. Dein Verlauf bleibt sicher.',
    },
    countdownModal: {
      eyebrow: 'GERÄTE-COUNTDOWN',
      defaultTitle: 'Timer stellen',
      defaultLabel: 'Geräte-Timer',
      runningNow: 'LÄUFT GERADE',
      stop: 'Stopp',
      durationLabel: 'DAUER (MINUTEN)',
      minUnit: 'Min.',
      customMinutes: 'EIGENE MINUTEN',
      noteLabel: 'NOTIZ (OPTIONAL)',
      notePlaceholder: 'Waschmaschine, Ofen, Tee...',
      startBtn: (mins) => `${mins}-Min-Countdown starten`,
    },
    reminderModal: {
      eyebrow: 'MEDIKAMENTEN-ERINNERUNG',
      defaultTitle: 'Medikamente genommen?',
      activeTitle: 'Erinnerung aktiv',
      nextPing: (hhmm) => `Nächster Hinweis gegen ${hhmm}`,
      pausedSub: 'Pausiert — aktivieren für rechtzeitige Hinweise',
      intervalTab: 'Alle X Stunden',
      dailyTab: 'Feste Uhrzeiten',
      repeatEvery: 'WIEDERHOLEN ALLE',
      hourUnit: (h) => `${h} Std.`,
      intervalHelper: (h) =>
        `Erinnert dich automatisch alle ${h} Stunde${h === 1 ? '' : 'n'}.`,
      dailyTimesLabel: 'TÄGLICHE UHRZEITEN',
      customTimePlaceholder: 'Eigene Zeit (z. B. 15:30)',
      addBtn: 'Hinzufügen',
      timeFormatError: 'Bitte 24h-Format nutzen, z. B. 08:30 oder 21:00.',
      noteLabel: 'MEDIKAMENT / VITAMIN (OPTIONAL)',
      notePlaceholder: 'z. B. Vitamin D, Tabletten...',
      testBtn: 'Testen',
      saveBtn: 'Erinnerung speichern',
    },
    quickCheckInModal: {
      eyebrow: '1-TIPP-NACHRICHT',
      title: 'Kurz Bescheid geben 💬',
      personLabel: 'PERSON (OPTIONAL)',
      personPlaceholder: 'Mama, Partner...',
      phoneLabel: 'TELEFON (OPTIONAL)',
      phonePlaceholder: '+49 170 1234567',
      templatesLabel: 'SCHNELLVORLAGEN',
      messageLabel: 'NACHRICHT',
      copyBtn: 'Kopieren',
      shareBtn: 'Teilen',
    },
  },
  ja: {
    myHomeLabel: '自宅',
    myLocationLabel: '現在地',
    parkedCarLabel: '駐車場所',
    defaultRoutineLabel: '朝のお出かけ',
    testCityLabel: '東京（テスト）',
    streakUnitSingular: '日',
    banners: {
      timerFinishedTitle: (label) => `⏳ 時間です！${label}`,
      timerFinishedBody: (mins) =>
        `${mins}分タイマーが終了しました。念のためチェックしましょう！`,
      timerStartedTitle: (mins) => `⏳ ${mins}分タイマーを開始！`,
      timerStartedBody: (label) =>
        `${label} • 時間になったらすぐお知らせします。`,
      parkingSavedTitle: '🅿️ 駐車場所を記録しました！',
      parkingSavedBody: (summary) =>
        `${summary} • バッジをタップするとすぐ地図で開けます。`,
      parkingDeniedTitle: '位置情報の許可が必要です',
      parkingDeniedBody:
        '駐車場所を自動保存するため、位置情報へのアクセスを許可してください。',
      medSavedTitle: '⏰ お薬リマインダーを設定！',
      medSavedBody: (badge) => `${badge} • 時間になったらお知らせします。`,
      welcomeHomeTitle: 'おかえりなさい 🏠',
      welcomeHomeBody:
        '次のお出かけ用にリストをリセットしました。履歴はしっかり残っています。',
    },
    countdownModal: {
      eyebrow: '家電カウントダウン',
      defaultTitle: 'タイマーを設定',
      defaultLabel: 'タイマー',
      runningNow: 'カウントダウン中',
      stop: '停止',
      durationLabel: '何分後にお知らせ？',
      minUnit: '分',
      customMinutes: '自由入力（分）',
      noteLabel: 'メモ（任意）',
      notePlaceholder: '洗濯機、コンロ、やかん...',
      startBtn: (mins) => `${mins}分タイマーを開始`,
    },
    reminderModal: {
      eyebrow: 'お薬リマインダー',
      defaultTitle: 'お薬飲みましたか？',
      activeTitle: 'リマインダーON',
      nextPing: (hhmm) => `次の通知予定：${hhmm}ごろ`,
      pausedSub: '一時停止中 — オンにすると通知が届きます',
      intervalTab: '〇時間おき',
      dailyTab: '時刻を指定',
      repeatEvery: '繰り返す間隔',
      hourUnit: (h) => `${h}時間`,
      intervalHelper: (h) => `${h}時間ごとに自動でお知らせします。`,
      dailyTimesLabel: '毎日の通知時刻',
      customTimePlaceholder: '時刻を追加（例：15:30）',
      addBtn: '追加',
      timeFormatError: '08:30 や 21:00 のような24時間形式で入力してください。',
      noteLabel: 'お薬・サプリ名（任意）',
      notePlaceholder: '例：ビタミンD、花粉症の薬...',
      testBtn: 'テスト',
      saveBtn: 'リマインダーを保存',
    },
    quickCheckInModal: {
      eyebrow: 'ワンタップ連絡メッセージ',
      title: '大切な人にひとこと 💬',
      personLabel: '相手（任意）',
      personPlaceholder: '家族、パートナー...',
      phoneLabel: '電話番号（任意）',
      phonePlaceholder: '090-1234-5678',
      templatesLabel: '定型メッセージ',
      messageLabel: '送信メッセージ',
      copyBtn: 'コピー',
      shareBtn: '共有',
    },
  },
  es: {
    myHomeLabel: 'Mi casa',
    myLocationLabel: 'Mi ubicación',
    parkedCarLabel: 'Coche aparcado',
    defaultRoutineLabel: 'Salida de mañana',
    testCityLabel: 'Madrid (Prueba)',
    streakUnitSingular: 'día',
    banners: {
      timerFinishedTitle: (label) => `⏳ ¡Tiempo cumplido! ${label}`,
      timerFinishedBody: (mins) =>
        `Terminó tu cuenta atrás de ${mins} min — ¡hora de echar un vistazo!`,
      timerStartedTitle: (mins) => `⏳ ¡Temporizador de ${mins} min activado!`,
      timerStartedBody: (label) =>
        `${label} • Te avisaré en cuanto se acabe el tiempo.`,
      parkingSavedTitle: '🅿️ ¡Ubicación guardada!',
      parkingSavedBody: (summary) =>
        `${summary} • Toca la etiqueta cuando vuelvas para abrir el mapa.`,
      parkingDeniedTitle: 'Permiso de ubicación necesario',
      parkingDeniedBody:
        'Permite el acceso a la ubicación para guardar automáticamente dónde aparcas.',
      medSavedTitle: '⏰ ¡Recordatorio guardado!',
      medSavedBody: (badge) => `${badge} • Te avisaremos justo a tiempo.`,
      welcomeHomeTitle: '¡Bienvenido a casa! 🏠',
      welcomeHomeBody:
        'Tu lista se ha reiniciado para la próxima salida. Tu historial sigue guardado.',
    },
    countdownModal: {
      eyebrow: 'TEMPORIZADOR',
      defaultTitle: 'Poner cuenta atrás',
      defaultLabel: 'Temporizador',
      runningNow: 'EN MARCHA',
      stop: 'Detener',
      durationLabel: 'DURACIÓN (MINUTOS)',
      minUnit: 'min',
      customMinutes: 'MINUTOS EXACTOS',
      noteLabel: 'NOTA (OPCIONAL)',
      notePlaceholder: 'Lavadora, horno, café...',
      startBtn: (mins) => `Iniciar cuenta atrás de ${mins} min`,
    },
    reminderModal: {
      eyebrow: 'RECORDATORIO DE MEDICACIÓN',
      defaultTitle: '¿Tomaste tu medicina?',
      activeTitle: 'Recordatorio activo',
      nextPing: (hhmm) => `Próximo aviso aprox. ${hhmm}`,
      pausedSub: 'En pausa — actívalo para recibir avisos',
      intervalTab: 'Cada X horas',
      dailyTab: 'Horas fijas',
      repeatEvery: 'REPETIR CADA',
      hourUnit: (h) => `${h}h`,
      intervalHelper: (h) =>
        `Se repite automáticamente cada ${h} hora${h === 1 ? '' : 's'}.`,
      dailyTimesLabel: 'HORAS DIARIAS',
      customTimePlaceholder: 'Hora exacta (ej. 15:30)',
      addBtn: 'Añadir',
      timeFormatError: 'Usa formato 24h como 08:30 o 21:00.',
      noteLabel: 'MEDICAMENTO / VITAMINA (OPCIONAL)',
      notePlaceholder: 'Ej. Vitamina D, Antibiótico...',
      testBtn: 'Probar',
      saveBtn: 'Guardar aviso',
    },
    quickCheckInModal: {
      eyebrow: 'MENSAJE RÁPIDO',
      title: 'Avisa que estás bien 💬',
      personLabel: 'PERSONA (OPCIONAL)',
      personPlaceholder: 'Mamá, Pareja...',
      phoneLabel: 'TELÉFONO (OPCIONAL)',
      phonePlaceholder: '+34 612 345 678',
      templatesLabel: 'PLANTILLAS RÁPIDAS',
      messageLabel: 'MENSAJE',
      copyBtn: 'Copiar',
      shareBtn: 'Compartir',
    },
  },
  fr: {
    myHomeLabel: 'Chez moi',
    myLocationLabel: 'Ma position',
    parkedCarLabel: 'Voiture garée',
    defaultRoutineLabel: 'Départ du matin',
    testCityLabel: 'Paris (Test)',
    streakUnitSingular: 'jour',
    banners: {
      timerFinishedTitle: (label) => `⏳ Temps écoulé ! ${label}`,
      timerFinishedBody: (mins) =>
        `Ton minuteur de ${mins} min est fini — petit coup d’œil rapide !`,
      timerStartedTitle: (mins) => `⏳ Minuteur de ${mins} min lancé !`,
      timerStartedBody: (label) =>
        `${label} • Je te préviens dès que c’est terminé.`,
      parkingSavedTitle: '🅿️ Place enregistrée !',
      parkingSavedBody: (summary) =>
        `${summary} • Touche le badge pour ouvrir l’itinéraire sur la carte.`,
      parkingDeniedTitle: 'Autorisation GPS requise',
      parkingDeniedBody:
        'Autorise la localisation pour mémoriser automatiquement ta place de parking.',
      medSavedTitle: '⏰ Rappel enregistré !',
      medSavedBody: (badge) => `${badge} • On te prévient pile à l’heure.`,
      welcomeHomeTitle: 'Bon retour chez toi 🏠',
      welcomeHomeBody:
        'Ta liste est réinitialisée pour le prochain départ. Ton historique reste bien gardé.',
    },
    countdownModal: {
      eyebrow: 'MINUTEUR APPAREIL',
      defaultTitle: 'Lancer un minuteur',
      defaultLabel: 'Minuteur',
      runningNow: 'EN COURS',
      stop: 'Arrêter',
      durationLabel: 'DURÉE (MINUTES)',
      minUnit: 'min',
      customMinutes: 'MINUTES AU CHOIX',
      noteLabel: 'NOTE (OPTIONNEL)',
      notePlaceholder: 'Lave-linge, four, thé...',
      startBtn: (mins) => `Lancer ${mins} min`,
    },
    reminderModal: {
      eyebrow: 'RAPPEL MÉDICAMENTS',
      defaultTitle: 'Médicament pris ?',
      activeTitle: 'Rappel actif',
      nextPing: (hhmm) => `Prochain rappel vers ${hhmm}`,
      pausedSub: 'En pause — active pour recevoir tes alertes',
      intervalTab: 'Toutes les X h',
      dailyTab: 'Heures précises',
      repeatEvery: 'RÉPÉTER TOUTES LES',
      hourUnit: (h) => `${h}h`,
      intervalHelper: (h) =>
        `Se répète automatiquement toutes les ${h} heure${h === 1 ? '' : 's'}.`,
      dailyTimesLabel: 'HEURES QUOTIDIENNES',
      customTimePlaceholder: 'Heure précise (ex. 15:30)',
      addBtn: 'Ajouter',
      timeFormatError: 'Utilise le format 24h comme 08:30 ou 21:00.',
      noteLabel: 'MÉDICAMENT / VITAMINE (OPTIONNEL)',
      notePlaceholder: 'Ex. Vitamine D, Traitement...',
      testBtn: 'Tester',
      saveBtn: 'Enregistrer',
    },
    quickCheckInModal: {
      eyebrow: 'MESSAGE RAPIDE EN 1 CLIC',
      title: 'Rassure tes proches 💬',
      personLabel: 'CONTACT (OPTIONNEL)',
      personPlaceholder: 'Maman, Chéri(e)...',
      phoneLabel: 'TÉLÉPHONE (OPTIONNEL)',
      phonePlaceholder: '+33 6 12 34 56 78',
      templatesLabel: 'MODÈLES RAPIDES',
      messageLabel: 'MESSAGE',
      copyBtn: 'Copier',
      shareBtn: 'Partager',
    },
  },
  ko: {
    myHomeLabel: '우리 집',
    myLocationLabel: '내 위치',
    parkedCarLabel: '주차 위치',
    defaultRoutineLabel: '아침 외출',
    testCityLabel: '서울 (테스트)',
    streakUnitSingular: '일',
    banners: {
      timerFinishedTitle: (label) => `⏳ 시간 종료! ${label}`,
      timerFinishedBody: (mins) =>
        `${mins}분 타이머가 끝났어요 — 지금 한 번 확인해 보세요!`,
      timerStartedTitle: (mins) => `⏳ ${mins}분 타이머 시작!`,
      timerStartedBody: (label) => `${label} • 시간이 끝나면 바로 알려드릴게요.`,
      parkingSavedTitle: '🅿️ 주차 위치 저장 완료!',
      parkingSavedBody: (summary) =>
        `${summary} • 돌아올 때 위치 배지를 누르면 지도로 바로 열려요.`,
      parkingDeniedTitle: '위치 권한이 필요해요',
      parkingDeniedBody:
        '주차 위치를 자동 저장하려면 위치 권한을 허용해 주세요.',
      medSavedTitle: '⏰ 복약 알림 설정 완료!',
      medSavedBody: (badge) => `${badge} • 제시간에 톡톡 알려드릴게요.`,
      welcomeHomeTitle: '집에 잘 돌아왔어요 🏠',
      welcomeHomeBody:
        '다음 외출을 위해 체크리스트를 새로 비웠어요. 이전 기록은 안전하게 남아 있어요.',
    },
    countdownModal: {
      eyebrow: '가전 카운트다운',
      defaultTitle: '타이머 맞추기',
      defaultLabel: '타이머',
      runningNow: '진행 중',
      stop: '중지',
      durationLabel: '몇 분 뒤에 알려드릴까요?',
      minUnit: '분',
      customMinutes: '직접 입력 (분)',
      noteLabel: '메모 (선택)',
      notePlaceholder: '세탁기, 가스레인지, 오븐...',
      startBtn: (mins) => `${mins}분 타이머 시작`,
    },
    reminderModal: {
      eyebrow: '복약 · 영양제 알림',
      defaultTitle: '약 챙겨 드셨나요?',
      activeTitle: '알림 켜짐',
      nextPing: (hhmm) => `다음 알림 예정: 약 ${hhmm}`,
      pausedSub: '꺼짐 — 알림을 받으려면 켜 주세요',
      intervalTab: '시간 간격',
      dailyTab: '지정 시간',
      repeatEvery: '반복 주기',
      hourUnit: (h) => `${h}시간`,
      intervalHelper: (h) => `${h}시간마다 자동으로 알림을 보내드려요.`,
      dailyTimesLabel: '매일 알림 시간',
      customTimePlaceholder: '시간 추가 (예: 15:30)',
      addBtn: '추가',
      timeFormatError: '08:30, 21:00 같은 24시간 형식으로 입력해 주세요.',
      noteLabel: '약 / 영양제 이름 (선택)',
      notePlaceholder: '예: 비타민 D, 처방약...',
      testBtn: '테스트',
      saveBtn: '알림 저장',
    },
    quickCheckInModal: {
      eyebrow: '원탭 안부 메시지',
      title: '소중한 사람에게 연락하기 💬',
      personLabel: '받는 사람 (선택)',
      personPlaceholder: '엄마, 연인, 친구...',
      phoneLabel: '전화번호 (선택)',
      phonePlaceholder: '010-1234-5678',
      templatesLabel: '빠른 문구',
      messageLabel: '보낼 메시지',
      copyBtn: '복사',
      shareBtn: '공유',
    },
  },
  pt: {
    myHomeLabel: 'Minha casa',
    myLocationLabel: 'Minha localização',
    parkedCarLabel: 'Carro estacionado',
    defaultRoutineLabel: 'Saída da manhã',
    testCityLabel: 'São Paulo (Teste)',
    streakUnitSingular: 'dia',
    banners: {
      timerFinishedTitle: (label) => `⏳ Tempo esgotado! ${label}`,
      timerFinishedBody: (mins) =>
        `Seu timer de ${mins} min acabou — hora de dar aquela conferida!`,
      timerStartedTitle: (mins) => `⏳ Timer de ${mins} min iniciado!`,
      timerStartedBody: (label) =>
        `${label} • Vou te avisar assim que o tempo acabar.`,
      parkingSavedTitle: '🅿️ Vaga salva no GPS!',
      parkingSavedBody: (summary) =>
        `${summary} • Toque no selo quando voltar para abrir no mapa.`,
      parkingDeniedTitle: 'Permissão de localização necessária',
      parkingDeniedBody:
        'Permita o acesso à localização para salvar onde você estacionou.',
      medSavedTitle: '⏰ Lembrete salvo!',
      medSavedBody: (badge) => `${badge} • Vou te cutucar na hora certa.`,
      welcomeHomeTitle: 'Bem-vindo de volta 🏠',
      welcomeHomeBody:
        'Sua lista foi zerada para a próxima saída. O histórico continua salvo.',
    },
    countdownModal: {
      eyebrow: 'CONTAGEM REGRESSIVA',
      defaultTitle: 'Definir timer',
      defaultLabel: 'Timer',
      runningNow: 'CONTANDO AGORA',
      stop: 'Parar',
      durationLabel: 'DURAÇÃO (MINUTOS)',
      minUnit: 'min',
      customMinutes: 'MINUTOS EXATOS',
      noteLabel: 'NOTA (OPCIONAL)',
      notePlaceholder: 'Máquina, forno, café...',
      startBtn: (mins) => `Iniciar timer de ${mins} min`,
    },
    reminderModal: {
      eyebrow: 'LEMBRETE DE REMÉDIO',
      defaultTitle: 'Tomou seu remédio?',
      activeTitle: 'Lembrete ativo',
      nextPing: (hhmm) => `Próximo aviso por volta de ${hhmm}`,
      pausedSub: 'Pausado — ative para receber alertas',
      intervalTab: 'A cada X horas',
      dailyTab: 'Horários fixos',
      repeatEvery: 'REPETIR A CADA',
      hourUnit: (h) => `${h}h`,
      intervalHelper: (h) =>
        `Repete automaticamente a cada ${h} hora${h === 1 ? '' : 's'}.`,
      dailyTimesLabel: 'HORÁRIOS DIÁRIOS',
      customTimePlaceholder: 'Horário extra (ex. 15:30)',
      addBtn: 'Adicionar',
      timeFormatError: 'Use formato 24h como 08:30 ou 21:00.',
      noteLabel: 'REMÉDIO / VITAMINA (OPCIONAL)',
      notePlaceholder: 'Ex. Vitamina D, Antibiótico...',
      testBtn: 'Testar',
      saveBtn: 'Salvar lembrete',
    },
    quickCheckInModal: {
      eyebrow: 'MENSAGEM EM 1 TOQUE',
      title: 'Avise que está tudo bem 💬',
      personLabel: 'PESSOA (OPCIONAL)',
      personPlaceholder: 'Mãe, Amor, Amigo...',
      phoneLabel: 'TELEFONE (OPCIONAL)',
      phonePlaceholder: '(11) 99999-9999',
      templatesLabel: 'MENSAGENS PRONTAS',
      messageLabel: 'MENSAGEM',
      copyBtn: 'Copiar',
      shareBtn: 'Compartilhar',
    },
  },
  it: {
    myHomeLabel: 'Casa mia',
    myLocationLabel: 'La mia posizione',
    parkedCarLabel: 'Auto parcheggiata',
    defaultRoutineLabel: 'Uscita del mattino',
    testCityLabel: 'Milano (Test)',
    streakUnitSingular: 'giorno',
    banners: {
      timerFinishedTitle: (label) => `⏳ Tempo scaduto! ${label}`,
      timerFinishedBody: (mins) =>
        `Il timer da ${mins} min è finito — dai un’occhiata veloce!`,
      timerStartedTitle: (mins) => `⏳ Timer da ${mins} min avviato!`,
      timerStartedBody: (label) =>
        `${label} • Ti avviso appena scade il tempo.`,
      parkingSavedTitle: '🅿️ Parcheggio salvato!',
      parkingSavedBody: (summary) =>
        `${summary} • Tocca il pin quando torni per aprire le mappe.`,
      parkingDeniedTitle: 'Permesso posizione richiesto',
      parkingDeniedBody:
        'Consenti la posizione per salvare automaticamente dove hai parcheggiato.',
      medSavedTitle: '⏰ Promemoria salvato!',
      medSavedBody: (badge) => `${badge} • Ti avviseremo puntualmente.`,
      welcomeHomeTitle: 'Bentornato a casa 🏠',
      welcomeHomeBody:
        'La lista è stata azzerata per la prossima uscita. La cronologia resta al sicuro.',
    },
    countdownModal: {
      eyebrow: 'TIMER ELETTRODOMESTICI',
      defaultTitle: 'Imposta timer',
      defaultLabel: 'Timer',
      runningNow: 'IN CORSO',
      stop: 'Ferma',
      durationLabel: 'DURATA (MINUTI)',
      minUnit: 'min',
      customMinutes: 'MINUTI PERSONALIZZATI',
      noteLabel: 'NOTA (OPZIONALE)',
      notePlaceholder: 'Lavatrice, forno, moka...',
      startBtn: (mins) => `Avvia timer da ${mins} min`,
    },
    reminderModal: {
      eyebrow: 'PROMEMORIA FARMACI',
      defaultTitle: 'Hai preso le medicine?',
      activeTitle: 'Promemoria attivo',
      nextPing: (hhmm) => `Prossimo avviso verso le ${hhmm}`,
      pausedSub: 'In pausa — attiva per ricevere gli avvisi',
      intervalTab: 'Ogni X ore',
      dailyTab: 'Orari fissi',
      repeatEvery: 'RIPETI OGNI',
      hourUnit: (h) => `${h}h`,
      intervalHelper: (h) =>
        `Si ripete automaticamente ogni ${h} or${h === 1 ? 'a' : 'e'}.`,
      dailyTimesLabel: 'ORARI GIORNALIERI',
      customTimePlaceholder: 'Orario extra (es. 15:30)',
      addBtn: 'Aggiungi',
      timeFormatError: 'Usa il formato 24h come 08:30 o 21:00.',
      noteLabel: 'FARMACO / VITAMINA (OPZIONALE)',
      notePlaceholder: 'Es. Vitamina D, Antibiotico...',
      testBtn: 'Prova',
      saveBtn: 'Salva avviso',
    },
    quickCheckInModal: {
      eyebrow: 'MESSAGGIO RAPIDO',
      title: 'Fai sapere che sei al sicuro 💬',
      personLabel: 'PERSONA (OPZIONALE)',
      personPlaceholder: 'Mamma, Partner...',
      phoneLabel: 'TELEFONO (OPZIONALE)',
      phonePlaceholder: '+39 333 123 4567',
      templatesLabel: 'MODELLI RAPIDI',
      messageLabel: 'MESSAGGIO',
      copyBtn: 'Copia',
      shareBtn: 'Condividi',
    },
  },
};

export function getExtraLocaleCopy(lang: Language): ExtraLocaleCopy {
  return EXTRA_LOCALE_COPY[lang] ?? EXTRA_LOCALE_COPY.en;
}
