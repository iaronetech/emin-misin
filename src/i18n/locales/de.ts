import type { LocalePack } from '../localeCatalogTypes.ts';

export const DE_LOCALE_PACK: LocalePack = {
  ui: {
    appName: 'Alles sicher?',
    appTagline: 'Dein Check vor dem Losgehen',
    tabs: {
      home: 'Start',
      history: 'Verlauf',
      staySafe: 'Bleib sicher',
      profile: 'Profil',
    },
    onboarding: {
      step1Title: 'Ein kurzer Check vor der Tür tut einfach gut.',
      step1Body:
        'Tür, Herd, Heizung, Schlüssel, Portemonnaie … Einmal kurz abhaken vor dem Losgehen, statt zehn Minuten später im Kopf durchzudrehen.',
      step2Title: 'Wenn Zweifel kommen, schau einfach nach.',
      step2Body:
        'Jeder Check bekommt einen Zeitstempel — auf Wunsch mit Beweisfoto — und bleibt komplett auf deinem Gerät. Kein Konto, keine Cloud.',
      step2NameLabel: 'Wie dürfen wir dich nennen? (Optional)',
      step2NamePlaceholder: 'z. B. Lena, Jonas …',
      step3Title: 'Wähl deine täglichen Checks',
      step3Body:
        'Lass einfach aktiv, was dir wichtig ist. Du kannst jederzeit neue Punkte und eigene Szenarien hinzufügen.',
      next: 'Weiter',
      back: 'Zurück',
      skip: 'Überspringen',
      startUsing: 'Los geht’s',
      privacyNote:
        'Deine Einträge und Fotos bleiben auf diesem Gerät. Fürs Wetter wird nur dein ungefährer Standort genutzt.',
    },
    home: {
      greetingNamed: (name) => `Hey ${name}, kurz checken vor dem Losgehen?`,
      greetingDefault: 'Ein letzter Blick, bevor du gehst',
      subtitleCalm: 'Ein kleiner Check für einen entspannten Tag.',
      subtitleFriendly: 'Damit du im Aufzug nicht plötzlich wegen der Wohnungstür einfrierst.',
      subtitleTroll: 'Zehn Sekunden jetzt halten Schlüsseldienst und Feuerwehr heute arbeitslos!',
      progressLabel: (done, total) => `${done} von ${total} erledigt`,
      readyButton: 'Ja, alles sicher!',
      readyHint: (remaining) =>
        remaining === 1 ? 'Noch 1 Sorge offen' : `Noch ${remaining} Sorgen offen`,
      addItem: 'Sorge hinzufügen',
      manageScenarios: 'Szenarien',
      addPhoto: 'Beweis',
      photoAdded: 'Foto',
      criticalBadge: 'Wichtig',
      peaceTitle: 'Kopf frei. Alles bestätigt.',
      peaceSubtitleCalm: (time, count) =>
        `Um ${time} Uhr hast du alle ${count} Checks festgehalten. Genieß deinen Tag.`,
      peaceSubtitleFriendly: (time, count) =>
        `Um ${time} Uhr alle ${count} Punkte abgehakt. Umkehren im Treppenhaus ist heute offiziell gestrichen!`,
      peaceSubtitleTroll: (time, count) =>
        `Stark durchgezogen! Um ${time} Uhr alle ${count} Checks gesichert — falls dein Kopf später nervt, zeig ihm die Beweise!`,
      peaceQuote: '„Gute Tage starten mit einem freien Kopf.“',
      startNewDeparture: 'Neuen Check starten',
      viewHistory: 'Verlauf ansehen',
      checkedAt: (time) => `${time}`,
      emptyScenario: 'In diesem Szenario ist noch nichts aktiv. Füge unten einen Punkt hinzu.',
      photoChoiceTitle: 'Fotobeweis',
      photoChoiceBody: 'Häng kurz ein Foto an, damit später wirklich null Zweifel bleiben.',
      takePhoto: 'Foto aufnehmen',
      pickGallery: 'Aus Galerie wählen',
      removePhoto: 'Foto entfernen',
      viewPhoto: 'Foto ansehen',
      cancel: 'Abbrechen',
      cameraDeniedTitle: 'Kamerazugriff nötig',
      cameraDeniedBody:
        'Bitte erlaube den Kamerazugriff in den Geräteeinstellungen, um Fotobeweise aufzunehmen.',
      editItem: 'Bearbeiten',
      checkAll: 'Unkritische abhaken',
      missingTitle: 'Moment mal!',
      missingBody: 'Willst du wirklich losrennen, ohne das hier zu checken?',
      missingBack: 'Okay, ich schau kurz nach',
      missingSave: 'Risiko! Trotzdem speichern',
      partialTitle: 'Mit Lücken gespeichert.',
      partialBody: (time, done, missed) =>
        `Stand ${time} Uhr: ${done} abgehakt. Offen geblieben: ${missed}`,
      missedLabel: (missed) => `Nicht abgehakt: ${missed}`,
      photoFailedTitle: 'Foto nicht gespeichert',
      photoFailedBody: 'Das Foto konnte nicht gesichert werden. Bitte versuch es noch einmal.',
      storageErrorTitle: 'Daten konnten nicht gelesen werden',
      storageRecovered: 'Deine alten Daten wurden gesichert; die App startet mit einer frischen Liste.',
      storageUnreadable:
        'Deine alten Daten bleiben geschützt; Änderungen in dieser Sitzung werden nicht gespeichert. Bitte starte die App neu.',
      doneEditing: 'Fertig',
    },
    celebration: {
      badge: 'Alles im Griff',
      title: 'Läuft bei dir!',
      subtitleCalm: 'Geh entspannt los. Dein Verlauf mit Zeitstempel ist jederzeit für dich da.',
      subtitleFriendly:
        'Alles zu, alles aus! Falls dein Hirn in 10 Minuten „Moment mal …“ flüstert, zeig ihm diesen Bildschirm.',
      subtitleTroll:
        'Offiziell versiegelt! Schlüsseldienst und Drama haben heute frei — spazier ganz entspannt raus.',
      itemsConfirmed: (count) =>
        count === 1
          ? '1 Check mit Zeitstempel gesichert'
          : `${count} Checks mit Zeitstempel gesichert`,
      cta: 'Ab nach draußen!',
      footer: 'Hab einen richtig guten Tag ♡',
    },
    history: {
      title: 'Verlauf',
      subtitle: 'Wenn Zweifel anklopfen, schau hier rein. Deine Beweislage auf einen Blick.',
      today: 'Heute',
      yesterday: 'Gestern',
      checksCount: (count) => (count === 1 ? '1 Check' : `${count} Checks`),
      allScenarios: 'Alle',
      proofTag: 'Foto',
      emptyTitle: 'Noch keine Beweise',
      emptyBody:
        'Speichere deinen ersten Check — bei der nächsten „Hab ich zugeschlossen?“-Krise ist das hier dein Alibi.',
      quote: 'Kleine Checks, riesige Ruhe.',
      completedAt: (time) => `Los um ${time}`,
    },
    staySafe: {
      title: 'Bleib sicher',
      subtitle: 'Zuhause-Radar, sanfte Routinen und deine letzten Fotobeweise.',
      statusSafe: 'Letzter Aufbruch bestätigt',
      statusSafeBody: (time) => `Um ${time} Uhr alles abgehakt. Du kannst dich entspannen.`,
      statusPending: 'Heute noch kein Check abgeschlossen',
      statusPendingBody: 'Hake auf der Startseite kurz deine Liste ab, bevor du losgehst.',
      radarTitle: 'Zuhause-Radar (Geofencing)',
      radarDesc:
        'Erinnert dich sanft, wenn du ohne Check losgehst — oder beruhigt dich, wenn du gerade abgehakt hast. Setzt die Liste bei deiner Rückkehr zurück.',
      radarActive: 'Aktiv',
      radarInactive: 'Aus',
      setCurrentLocation: 'Aktuellen Ort als Zuhause setzen',
      updateLocation: 'Zuhause-Ort aktualisieren',
      locationSaved: (lat, lng) => `Zuhause gespeichert (${lat}, ${lng})`,
      locationNotSet: 'Noch kein Zuhause gespeichert',
      radiusLabel: (meters) => `Auslöseradius: ${meters} m`,
      simulateExit: 'Verlassen testen',
      simulateEnter: 'Heimkehr testen',
      simulateHint:
        'Läuft in nativen Builds automatisch im Hintergrund. In Expo Go oder im Web kannst du das Verhalten direkt hier testen.',
      lastRadarEvent: (kind, time, outcome) =>
        `Letztes Radar-Ereignis (${time}): ${kind === 'exit' ? 'Zuhause verlassen' : 'Zuhause angekommen'} — ${outcome}`,
      outcomeReminded: 'Erinnerung gesendet',
      outcomeReassured: 'Entwarnung gesendet',
      outcomeReset: 'Liste für den nächsten Aufbruch zurückgesetzt',
      locationDeniedTitle: 'Standortzugriff nötig',
      locationFailedBody:
        'Die Standortüberwachung konnte nicht gestartet werden. Prüf die Ortungsdienste und versuch es erneut.',
      radarOffTitle: 'Zuhause-Radar ist aus',
      radarOffBody:
        'Standortüberwachung läuft nicht. Erlaube den Standort im Hintergrund und schalte das Radar wieder ein.',
      locationDeniedBody:
        'Wir brauchen Standortzugriff, um dein Zuhause zu merken und dich beim Verlassen zu erinnern.',
      routinesTitle: 'Zeit-Routinen',
      routinesDesc: 'Hol dir an deinen Wunschtagen eine entspannte lokale Erinnerung vor dem Rausgehen.',
      addRoutine: 'Routine anlegen',
      noRoutines: 'Noch keine Erinnerungen eingerichtet.',
      everyDay: 'Jeden Tag',
      weekdaysLabel: 'Werktags',
      weekendsLabel: 'Wochenende',
      recentProofsTitle: 'Letzte Fotobeweise',
      recentProofsDesc: 'Schneller Blick auf deine neuesten Herd-, Tür- und Wichtig-Fotos.',
      noProofs:
        'Noch keine Fotobeweise vorhanden. Tipp auf der Startseite einfach auf das Kamera-Symbol.',
      bannerDismiss: 'Alles klar',
      notifDeniedTitle: 'Mitteilungen nötig',
      notifDeniedBody:
        'Bitte erlaube Mitteilungen in den Geräteeinstellungen, damit Erinnerungen ankommen.',
      segWidget: 'Widget',
      segAuto: 'Automatik',
      segWeatherProof: 'Wetter & Fotos',
      testToolsToggle: 'Test-Tools',
    },
    profile: {
      title: 'Profil',
      subtitle: 'Deine Ruhe-Statistik, Design und lokale Privatsphäre-Einstellungen.',
      statsTitle: 'Deine Ruhe-Statistik',
      statDepartures: 'Entspannte Starts',
      statChecks: 'Checks gesamt',
      statStreak: 'Tages-Serie',
      statPhotos: 'Fotobeweise',
      streakUnit: 'Tage',
      appearanceSection: 'Design & Sprache',
      themeLabel: 'Erscheinungsbild',
      themeLight: 'Hell',
      themeDark: 'Dunkel',
      themeSystem: 'System',
      languageLabel: 'App-Sprache',
      toneSection: 'Tonfall & Humor',
      toneCalm: 'Ruhig & sachlich',
      toneCalmShort: 'Ruhig',
      toneCalmDesc: 'Sanfte, minimalistische und beruhigende Hinweise.',
      toneFriendly: 'Locker & witzig',
      toneFriendlyShort: 'Witzig',
      toneFriendlyDesc: 'Frische Alltagssprüche unter jedem Check und in deinen Erinnerungen.',
      toneTroll: 'Frech & Troll-Modus',
      toneTrollShort: 'Troll-Modus',
      toneTrollDesc:
        'Spitze, witzige Wetter-Sticheleien à la „Nimm einen Schirm mit oder komm wie ein begossener Pudel heim“.',
      soundSection: 'Benachrichtigungston (Tippen zum Anhören)',
      soundSectionHint: 'Tipp einen Ton an für die Live-Vorschau und nutz ihn für Erinnerungen.',
      itemCheckSoundsLabel: 'Smarte Check-Soundeffekte',
      itemCheckSoundsDesc:
        'Spielt passende Sounds ab: Schlossklick, Herdflamme, Windböe, Autopieps, Tabletten & Schalter.',
      privacySection: 'Privatsphäre & Foto-Aufräumung',
      photoRetentionLabel: 'Fotobeweise aufbewahren für',
      retention7: '7 Tage',
      retention30: '30 Tage',
      retentionNever: 'Dauerhaft',
      localOnlyBadge: '100 % lokal auf deinem Gerät',
      localOnlyDesc:
        'Deine Einträge und Fotos werden auf diesem Gerät gespeichert. Du entscheidest, mit wem du die Sicherung teilst.',
      nameLabel: 'Dein Name',
      namePlaceholder: 'Namen eingeben (optional)',
      saveName: 'Speichern',
      replayOnboarding: 'Einführung nochmal ansehen',
      clearHistory: 'Verlauf & Fotobeweise löschen',
      clearHistoryConfirmTitle: 'Gesamten Verlauf löschen?',
      clearHistoryConfirmBody:
        'Alle gespeicherten Checks und Fotobeweise werden dauerhaft entfernt. Deine Checklisten bleiben erhalten.',
      confirmDelete: 'Ja, alles löschen',
      cancel: 'Abbrechen',
      footerNote: 'Alles sicher? v1.0 • Weniger grübeln, mehr leben ♡',
    },
    modals: {
      newItemTitle: 'Neuer Check',
      editItemTitle: 'Check bearbeiten',
      itemTitleLabel: 'Check-Frage',
      itemTitlePlaceholder: 'z. B. Bügeleisen ausgesteckt?',
      itemSubtitleLabel: 'Kurzer Hinweis',
      itemSubtitlePlaceholder: 'z. B. Ein Blick für ein gutes Gefühl.',
      itemPastLabel: 'Text im Verlauf',
      itemPastPlaceholder: 'z. B. Bügeleisen ausgesteckt',
      criticalToggle: 'Wichtiger Punkt (Fotobeweis hervorheben)',
      criticalToggleDesc: 'Hebt den Schnell-Button für Fotobeweise direkt bei diesem Punkt hervor.',
      iconLabel: 'Symbol wählen',
      save: 'Speichern',
      delete: 'Löschen',
      cancel: 'Abbrechen',
      scenariosTitle: 'Szenarien',
      newScenarioPlaceholder: 'Neues Szenario (z. B. Fitnessstudio, Schrebergarten)',
      addScenario: 'Szenario anlegen',
      activeTag: 'Aktiv',
      builtInTag: 'Standard',
      newRoutineTitle: 'Neue Erinnerungs-Routine',
      routineLabelInput: 'Name der Erinnerung',
      routineLabelPlaceholder: 'z. B. Morgens zur Arbeit',
      routineTimeLabel: 'Uhrzeit',
      routineDaysLabel: 'Tage',
      routineScenarioLabel: 'Verknüpftes Szenario',
      photoProofTitle: 'Fotobeweis',
      close: 'Schließen',
    },
    weather: {
      smartTag: 'Mitgedacht',
      cardTitle: 'Smarte Wetter-Hinweise',
      cardSubtitle: 'Denkt beim Wetter für dich mit (Open-Meteo)',
      cardDesc:
        'Prüft Regenwahrscheinlichkeit, Abendkälte, Wind und Sonne an deinem Standort und blendet passende Check-Karten automatisch ein. Kostenlos & ohne API-Key.',
      eveningTemp: (temp) => `Abends ${temp} °C`,
      rainChance: (pct) => `Regen ${pct} %`,
      refreshBtn: 'Wetter aktualisieren',
      refreshing: 'Lädt …',
      calmDayHint: 'Ruhiges Wetter heute — keine extra Wetter-Hinweise nötig.',
      simulatedBadge: 'Test-Szenario',
      liveBadge: 'Live • Open-Meteo',
      testLabel: 'Wetter-Karten sofort testen:',
      simRain: '🌧️ Regen',
      simCold: '🧥 Abends 8 °C',
      simWind: '💨 Wind',
      simSun: '☀️ Sonne',
      simFreeze: '🥶 Frost',
      simStorm: '⛈️ Gewitter',
      simTempSwing: '🧅 Zwiebellook',
      simPollen: '🌾 Pollen / Staub',
      badgeLabel: 'Wetter',
      backToLive: 'Zurück zu Live',
      dismissSuggestion: 'Für heute ausblenden',
      restoreDismissed: 'Ausgeblendete Hinweise zeigen',
    },
    smartAlerts: {
      cardTitle: 'Live-Smart-Checks',
      cardSubtitle: 'Akku, Sonnenuntergang, Sonntagabend, Monatsende & Park-Gedächtnis',
      badgeLabel: 'Smart',
      liveOnPhone: 'Live auf dem Handy',
      activeUnit: 'aktiv',
      calmHint: 'Gerade alles ruhig — smarte Karten tauchen automatisch auf, sobald ein Signal greift.',
      previewToggle: 'Live-Auslöser testen',
      simBattery: '🔋 Akku knapp',
      simSunset: '🌆 Dämmerung',
      simSunday: '📅 Sonntagabend',
      simMonthEnd: '💸 Monatsende',
      simLateNight: '🌙 Spät abends',
      simStaleParking: '🅿️ Alter Parkplatz',
      simTomorrowRain: '🥾 Morgen Regen',
      moreAlertsBtn: (count) =>
        count === 1 ? '+1 weiterer Live-Hinweis' : `+${count} weitere Live-Hinweise`,
      hideExtraBtn: 'Extra-Hinweise ausblenden',
    },
    backup: {
      sectionTitle: 'LOKALES DATEN-BACKUP',
      desc: 'Exportiere alle Szenarien, eigenen Checks und dein Sorgen-Zeugnis als JSON oder spiel es auf einem anderen Gerät wieder ein.',
      exportBtn: 'Backup exportieren',
      importBtn: 'Backup einspielen',
      exportModalTitle: 'Backup-Daten (JSON)',
      copyBtn: 'Kopieren',
      copiedMsg: 'Backup in die Zwischenablage kopiert ✓',
      shareBtn: 'Teilen / Sichern',
      importModalTitle: 'Aus Backup wiederherstellen',
      importPlaceholder: 'Füge hier dein zuvor exportiertes JSON-Backup ein …',
      restoreBtn: 'Wiederherstellen',
      restoreSuccess: (scenarios, sessions) =>
        `${scenarios} ${scenarios === 1 ? 'Szenario' : 'Szenarien'} und ${sessions} ${sessions === 1 ? 'Verlaufseintrag' : 'Verlaufseinträge'} wiederhergestellt ✓`,
      errorEmpty: 'Bitte füge zuerst deinen JSON-Backup-Text ein.',
      errorInvalidJson: 'Ungültiges JSON — stell sicher, dass du den kompletten Text kopiert hast.',
      errorInvalidSchema: 'Diese Daten sind kein gültiges „Alles sicher?“-Backup.',
    },
    widget: {
      cardTitle: 'Sperr- & Home-Screen-Widget',
      cardSubtitle: 'In 0,5 Sekunden Gewissheit, ohne die App überhaupt zu öffnen',
      badgeNative: 'Nativ aktiv',
      badgeLivePreview: 'Live-Vorschau',
      tabLockScreen: 'Sperrbildschirm',
      tabHomeScreen: 'Startbildschirm',
      instantReliefTitle: 'Ruhe auf einen Blick',
      instantReliefDesc:
        'Sobald du deine Liste abhakst, aktualisieren sich Sperr- und Home-Screen-Widget automatisch mit Zeitstempel.',
      showWeatherLabel: 'Wetter-Tipp im Widget zeigen',
      showWeatherDesc: 'Zeigt Regen- oder Kältehinweise als kompakte Zeile direkt im Widget.',
      syncNow: 'Widget jetzt aktualisieren',
      lastSynced: (time) => `Zuletzt synchronisiert: ${time}`,
      setupHint:
        'In nativen Expo-Development- oder Production-Builds findest du „Alles sicher?“ direkt in der iOS- oder Android-Widget-Auswahl.',
      syncedBannerTitle: 'Widget synchronisiert ✓',
      syncedBannerBody: 'Sperr- und Home-Screen-Widget zeigen jetzt deinen aktuellen Status.',
    },
    optionalChecks: {
      buttonLabel: 'Anpassen',
      modalTitle: 'Liste anpassen',
      modalSubtitle: (scenarioName) =>
        `Schalte Standard- oder Zusatz-Checks für „${scenarioName}“ per Tipp ein und aus oder ergänze eigene Punkte.`,
      activeCount: (count) => `${count} aktiv`,
      catAll: 'Alle',
      catDefaults: '📌 Standard',
      catSelfCare: '💧 Gesundheit & Pflege',
      catPersonalPrep: '🌸 Styling & Basics',
      catPetsPlants: '🐾 Tiere & Pflanzen',
      catHomeSafety: '🔒 Zuhause sicher',
      catHomeCare: '🏠 Haushalt',
      catBagPrep: '🎒 Tasche & Rucksack',
      catTransport: '🚗 Auto & ÖPNV',
      catSocialEtiquette: '🌍 Alltag & Etikette',
      catTravelOutdoors: '🏕️ Reise & Outdoor',
      catSpecialEvents: '🎉 Besondere Tage',
      catNight: '🌙 Abend & Nacht',
      catSportFamily: '🏋️ Sport & Familie',
      catCustom: '✨ Eigene',
      customInputPlaceholder: 'Eigenen Zusatz-Check schreiben (z. B. Linsenflüssigkeit dabei?)',
      customAddBtn: 'Hinzufügen',
      customEmpty:
        'Noch keine eigenen Zusatz-Checks. Leg oben einen an, um ihn jederzeit ein- und auszuschalten.',
      customBadge: 'Eigener',
      criticalOn: 'WICHTIG',
      criticalOff: 'Als wichtig markieren',
      searchPlaceholder: 'Checks suchen (Heizung, Auto, Paket, Wecker …)',
      searchResultsCount: (count) => `${count} Treffer`,
      searchAllCategories: 'Suche in allen Kategorien',
      searchClear: 'Leeren',
      searchEmptyTitle: (query) => `Kein fertiger Check für „${query}“ gefunden.`,
      searchAddCustomBtn: (query) => `„${query}“ als eigenen Check hinzufügen & aktivieren`,
      doneBtn: 'Fertig',
    },
    troll: {
      cardTitle: 'Freche & Troll-Erinnerungen',
      cardSubtitle: 'Stichelt wetterabhängig, wenn du heute noch nichts abgehakt hast',
      cardDesc:
        'Wenn du heute noch keinen Check gemacht hast und draußen Regen, Kälte oder Wind aufziehen, bekommst du einen frischen Spruch. Nach dem Abhaken ist bis morgen Ruhe.',
      statusCheckedToday: (time) => `Heute schon abgehakt ✓ Nächster Stupser morgen um ${time} Uhr`,
      statusWaitingToday: (time, weatherLabel) =>
        `Heute noch nichts abgehakt • ${time} Uhr (${weatherLabel})`,
      statusTomorrow: (time) => `Nächster Spruch: morgen um ${time} Uhr`,
      timeLabel: 'Uhrzeit für Stupser',
      testRandomBtn: 'Zufälligen Spruch testen',
      ctxRain: '🌧️ Regen',
      ctxCold: '🧥 Kälte',
      ctxWind: '💨 Wind',
      ctxSun: '☀️ Sonne',
      ctxGeneral: '🚪 Allgemein',
      weatherTagRain: 'Regen-Warnung',
      weatherTagCold: 'Abendkälte',
      weatherTagWind: 'Windig',
      weatherTagSun: 'Sonnig',
      weatherTagGeneral: 'Alltags-Check',
    },
    weekdaysShort: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
  },

  scenarios: {
    'daily-departure': 'Alltag',
    'work-school': 'Arbeit / Schule',
    'vacation-trip': 'Urlaub',
    'before-bed': 'Nacht',
    'intl-flight': 'Flug / Ausland',
    'visiting-nightout': 'Besuch / Ausgehen',
    'bike-outdoor': 'Fahrrad / Outdoor',
    'beach-summer': 'Strand / Sommer',
    'special-event': 'Besonderer Anlass',
    'exam-official': 'Prüfung / Amt',
    'hospital-doctor': 'Arzt / Klinik',
    'hosting-guests': 'Gäste empfangen',
    'road-trip': 'Roadtrip',
  },

  items: {
    // === DAILY DEPARTURE ===
    'door-lock': {
      title: 'Tür abgeschlossen?',
      subtitle: 'Ein ruhiger Start beginnt an der Wohnungstür.',
      pastLabel: 'Tür abgeschlossen',
      jokes: [
        'Vom Aufzug nochmal hochzulaufen zählt leider nicht als Cardio.',
        'Hake es ab, bevor du dreimal sinnlos an der Klinke rüttelst.',
        'Sonst grübelst du zwei U-Bahn-Stationen später wieder über das Schloss.',
      ],
    },
    'ac-off': {
      title: 'Klimaanlage ausgeschaltet?',
      subtitle: 'Dein Stromzähler und die Umwelt sagen danke.',
      pastLabel: 'Klimaanlage ausgeschaltet',
      jokes: [
        'Dein leeres Sofa braucht wirklich keine 21 °C VIP-Kühlung.',
        'Die Zimmerpflanzen kommen heute auch ohne Klimaanlage klar.',
        'Sonst siehst du die nächste Stromrechnung und denkst, du betreibst ein Rechenzentrum.',
      ],
    },
    'stove-off': {
      title: 'Herd ausgeschaltet?',
      subtitle: 'Sichere Küche, entspannter Kopf.',
      pastLabel: 'Herd kontrolliert',
      jokes: [
        'Die Feuerwehr wollen wir heute lieber nur im Fernsehen sehen.',
        'Schau bewusst auf die Regler — erst dann gibt dein Kopf wirklich Ruhe.',
        'Mach kurz ein Foto, sonst diskutierst du in 15 Minuten wieder mit dir selbst.',
      ],
    },
    'keys-taken': {
      title: 'Schlüssel eingesteckt?',
      subtitle: 'Nicht vor verschlossener Tür landen!',
      pastLabel: 'Schlüssel dabei',
      jokes: [
        'Abhaken, außer du möchtest dem Not-Schlüsseldienst heute 250 € spenden.',
        'Komisch, wie massiv eine Wohnungstür wirkt, sobald der Schlüssel drinnen liegt.',
        'Kein Klimpern in der Jackentasche? Sofort umdrehen!',
      ],
    },
    'wallet-taken': {
      title: 'Portemonnaie dabei?',
      subtitle: 'Alles Wichtige griffbereit für unterwegs.',
      pastLabel: 'Portemonnaie dabei',
      jokes: [
        'Erspar dir die peinliche Stille an der Kasse nach dem Satz „Ups, Karte liegt zu Hause“.',
        'Teller abwaschen als Zahlungsmittel ist leider aus der Mode gekommen.',
        'Ausweis, Karte oder Schein — irgendwas davon sollte schon mitkommen.',
      ],
    },
    'phone-taken': {
      title: 'Handy eingesteckt?',
      subtitle: 'Damit du erreichbar bleibst.',
      pastLabel: 'Handy dabei',
      jokes: [
        'Du liest das hier buchstäblich auf deinem Handy — aber gönn dir den gratis Haken.',
        'Für alle, die panisch ihr Handy suchen, während sie es in der Hand halten.',
        'Handy ist da — hoffentlich steht der Akku nicht bei mutigen 9 %.',
      ],
    },
    'opt-car-parked-location': {
      title: 'Gemerkt, wo du geparkt hast?',
      subtitle: 'Speichert beim Abhaken automatisch deinen genauen GPS-Parkplatz.',
      pastLabel: 'Parkplatz gespeichert',
      jokes: [
        'Schluss mit dem Parkhaus-Krimi „War das jetzt Ebene P3 gelb oder P2 blau?“.',
        'Ein Tipp jetzt spart dir später 20 Minuten planloses Herumirren mit Einkaufstüten.',
        'Dein zukünftiges Ich feiert diesen GPS-Pin schon jetzt.',
      ],
    },
    'opt-medications': {
      title: 'Medikamente genommen?',
      subtitle: 'Stell dir stündliche oder tägliche Erinnerungen ein, damit keine Dosis untergeht.',
      pastLabel: 'Medikamente genommen',
      jokes: [
        'Beende das tägliche Ratespiel „War das heute Morgen oder gestern?“.',
        'Ein Schluck Wasser, ein Haken — null Grübelei über den Tag.',
        'Tablette drin, Kopf frei — dein Körper bedankt sich.',
      ],
    },

    // === WORK / SCHOOL ===
    'work-door': {
      title: 'Wohnungstür abgeschlossen?',
      subtitle: 'Für einen konzentrierten Tag ohne Kopfkino.',
      pastLabel: 'Wohnungstür abgeschlossen',
      jokes: [
        'Nicht mitten im Meeting plötzlich erstarren und an dein Türschloss denken.',
        'Auf halbem Weg zur Bahn umdrehen ruiniert jeden pünktlichen Start.',
        'Einmal kurz abhaken und dein Stress-Konto sinkt sofort.',
      ],
    },
    'work-laptop': {
      title: 'Laptop und Ladegerät eingepackt?',
      subtitle: 'Volle Power für Büro, Uni oder Schule.',
      pastLabel: 'Laptop & Ladegerät eingepackt',
      jokes: [
        'Nichts ist bitterer als ein Laptop im Rucksack und das Netzteil einsam unter dem Schreibtisch.',
        'Mit 14 % Akku im Hörsaal sitzen ist unnötiger Nervenkitzel.',
        'Kurz fühlen, ob das schwere Teil wirklich im Rucksack steckt.',
      ],
    },
    'work-badge': {
      title: 'Ausweis / Zugangskarte dabei?',
      subtitle: 'Ohne Wartezeit direkt rein.',
      pastLabel: 'Ausweis / Zugangskarte dabei',
      jokes: [
        'Erspar dir den fünfminütigen Bittsteller-Blick am Empfang.',
        'Ohne Karte vor der Drehtür stehen fühlt sich an wie der erste Schultag.',
        'Steckt in der Tasche? Dann flutscht der Eingang heute ohne peinliche Pause.',
      ],
    },
    'work-headphones': {
      title: 'Kopfhörer eingepackt?',
      subtitle: 'Dein Arbeitsweg verdient guten Sound.',
      pastLabel: 'Kopfhörer eingepackt',
      jokes: [
        'Rette deine Ohren vor fremden Sprachnachrichten auf voller Lautstärke in der Bahn.',
        'Pendeln ohne Kopfhörer fühlt sich doppelt so lang an.',
        'Noise-Cancelling an, Alltagslärm aus — aber nur, wenn sie mitkommen.',
      ],
    },

    // === VACATION / TRIP ===
    'trip-stove-plugs': {
      title: 'Herd, Bügeleisen & Stecker raus?',
      subtitle: 'Der wichtigste Check vor einer längeren Reise.',
      pastLabel: 'Herd & Stecker kontrolliert',
      jokes: [
        'Lass dir den Strandtag nicht von einem eingebildeten heißen Bügeleisen verderben.',
        'Stecker ziehen dauert zehn Sekunden und rettet die ganze Urlaubsstimmung.',
        'Einmal rundgehen, Foto machen und am Flughafen komplett entspannt bleiben.',
      ],
    },
    'trip-water': {
      title: 'Wasserventil & Fenster zu?',
      subtitle: 'Zuhause geschützt bei jedem Wetter.',
      pastLabel: 'Wasserventil & Fenster gesichert',
      jokes: [
        'Komm aus dem Urlaub in ein Wohnzimmer zurück, nicht in ein Hallenbad.',
        'Gekippte Fenster und Sommerregen sind eine katastrophale Kombination.',
        'Ein Dreh am Ventil und dein Laminat schläft ruhig.',
      ],
    },
    'trip-passport': {
      title: 'Reisepass, Ausweis & Tickets dabei?',
      subtitle: 'Der letzte Pflicht-Check vor der Abreise.',
      pastLabel: 'Reisedokumente dabei',
      jokes: [
        'Erspar dir den Herzstillstand am Bahnhof, wenn der Pass noch auf dem Küchentisch liegt.',
        'Ohne Ausweis endet der Traumurlaub schon am Check-in-Schalter.',
        'Einmal anfassen und sicher wissen, dass alles im richtigen Fach steckt.',
      ],
    },
    'trip-door': {
      title: 'Haustür doppelt abgeschlossen?',
      subtitle: 'Damit dein Zuhause sicher wartet.',
      pastLabel: 'Haustür doppelt abgeschlossen',
      jokes: [
        'Kein imaginäres offenes Türschloss darf deinen kompletten Urlaub spuken.',
        'Zweimal rumgedreht? Dann kann der Urlaubsmodus jetzt offiziell starten.',
        'Abhaken und das schlechte Gewissen direkt an der Garderobe lassen.',
      ],
    },

    // === BEFORE BED ===
    'bed-door': {
      title: 'Wohnungstür abgeschlossen?',
      subtitle: 'Für eine rundum ruhige Nacht.',
      pastLabel: 'Wohnungstür abgeschlossen',
      jokes: [
        'Nicht erst warm unter der Decke liegen und dann doch wieder in den kalten Flur schlurfen.',
        'Einmal jetzt abhaken statt um 01:15 Uhr im Halbschlaf nachsehen.',
        'Schloss zu, Augen zu — Schlafqualität direkt verdoppelt.',
      ],
    },
    'bed-stove': {
      title: 'Herd und Backofen aus?',
      subtitle: 'Die Küche hat auch Feierabend.',
      pastLabel: 'Herd & Backofen aus',
      jokes: [
        'Nach Mitternacht sollte in der Küche wirklich nichts mehr heimlich vor sich hin köcheln.',
        'Ein kurzer Blick auf die Herdplatte spart dir nächtliche Detektivarbeit.',
        'Der Ofen hat für heute genug geleistet — alle Regler auf Null.',
      ],
    },
    'bed-lights': {
      title: 'Fenster zu & unnötige Lichter aus?',
      subtitle: 'Ruhige und sparsame Nacht.',
      pastLabel: 'Fenster & Lichter aus',
      jokes: [
        'Die Wohnzimmerlampe muss heute Nacht kein leeres Sofa bewachen.',
        'Schlafzimmer dunkel, Stromzähler entspannt, Nachbarn happy.',
        'Kurz prüfen, ob im Bad nicht wieder bis 7 Uhr Festbeleuchtung brennt.',
      ],
    },

    // === INTL FLIGHT ===
    'flt-passport-visa': {
      title: 'Reisepass, Visum & Bordkarte griffbereit?',
      subtitle: 'Null Hektik am Flughafen-Terminal.',
      pastLabel: 'Pass & Bordkarte bereit',
      jokes: [
        'Hält deinen Puls am Check-in auf normalem Urlaubsniveau.',
        'Kein wildes Rucksack-Auskippen vor zwanzig genervten Mitreisenden in der Schlange.',
        'Pass gültig, Bordkarte geladen — du fliegst heute wirklich mit.',
      ],
    },
    'flt-adapter-powerbank': {
      title: 'Reiseadapter & Powerbank im Handgepäck?',
      subtitle: 'Powerbanks gehören immer ins Handgepäck, nie in den Koffer.',
      pastLabel: 'Adapter & Powerbank eingepackt',
      jokes: [
        'Powerbank im Aufgabegepäck? Dann hörst du deinen Namen bald über die Flughafen-Durchsage.',
        'Fremde Steckdosen im Hotel sind ohne Adapter pure Dekoration.',
        'Handgepäck-Check bestanden — dein Akku überlebt auch das Gate-Warten.',
      ],
    },
    'flt-currency-cards': {
      title: 'Reisekarten & etwas Bargeld dabei?',
      subtitle: 'Lebensretter, wenn das Flughafentaxi nur Bares will.',
      pastLabel: 'Karten & Bargeld bereit',
      jokes: [
        'Erspar dir das unangenehme „Karte abgelehnt“-Piepen tausend Kilometer von zu Hause.',
        'Ein paar Scheine in der Hinterhand retten jede späte Ankunft.',
        'Karte für Ausland freigeschaltet? Dann steht dem ersten Urlaubskaffee nichts im Weg.',
      ],
    },
    'flt-headphones': {
      title: 'Kopfhörer & Reisekomfort eingepackt?',
      subtitle: 'Deine besten Freunde auf 10.000 Metern Höhe.',
      pastLabel: 'Flug-Komfort eingepackt',
      jokes: [
        'Rette deine Ohren vor vier Stunden Triebwerksbrummen und Kabinen-Durchsagen.',
        'Nackenkissen und Kopfhörer verwandeln den Mittelplatz fast in Business Class.',
        'Ohne Kopfhörer im Flieger ist wie Kino ohne Ton.',
      ],
    },
    'flt-home-lock': {
      title: 'Stecker raus, Wasser zu & doppelt abgeschlossen?',
      subtitle: 'Entspannt abheben, weil zu Hause alles passt.',
      pastLabel: 'Zuhause vor Flug gesichert',
      jokes: [
        'Über den Wolken ist der schlechteste Moment, um über den Küchenherd zu grübeln.',
        'Im Flugzeug kannst du schlecht nochmal kurz umdrehen — also jetzt abhaken.',
        'Zuhause auf Pause gestellt, Urlaub auf Play.',
      ],
    },

    // === VISITING / NIGHT OUT ===
    'visit-socks': {
      title: 'Socken sauber und ohne Loch?',
      subtitle: 'Keine bösen Überraschungen beim Schuheausziehen im Flur.',
      pastLabel: 'Socken gecheckt',
      jokes: [
        'Schluss mit dem kalten Schweiß, wenn es im Flur heißt: „Schuhe bitte ausziehen!“',
        'Ein vorwitziger großer Zeh ruiniert jeden eleganten Auftritt.',
        'Gästehausschuhe schön und gut — aber intakte Socken geben wahre Souveränität.',
      ],
    },
    'visit-perfume': {
      title: 'Parfüm drauf & kurzer Spiegelblick?',
      subtitle: 'Frisch, gepflegt und bereit für den Abend.',
      pastLabel: 'Styling gecheckt',
      jokes: [
        'Ein kurzer Check verhindert den Spinat-zwischen-den-Zähnen-Moment.',
        'Gut duften, Kragen gerade — bereit für alle Begrüßungsumarmungen.',
        'Kurz in den Flurspiegel grinsen und ab durch die Tür.',
      ],
    },
    'visit-gift-keys': {
      title: 'Mitbringsel & Haustürschlüssel dabei?',
      subtitle: 'Aufmerksam ankommen und nachts wieder reinfinden.',
      pastLabel: 'Mitbringsel & Schlüssel dabei',
      jokes: [
        'Wäre schade, wenn die Weinflasche oder der Kuchen einsam auf deiner Anrichte wartet.',
        'Nachts um eins ohne Schlüssel vor der eigenen Tür stehen killt die ganze Partylaune.',
        'Gastgeschenk in der Hand, Schlüssel in der Tasche — doppelter Punktsieg.',
      ],
    },
    'visit-message': {
      title: 'Kurz geschrieben, dass du losgehst?',
      subtitle: 'Ein Tipp, damit niemand unnötig wartet oder sich sorgt.',
      pastLabel: 'Kurz Bescheid gesagt',
      jokes: [
        'Ein „Bin unterwegs!“ verhindert vier nervöse Anrufe und zwei Sprachnachrichten.',
        'Kurz angetippt, alle entspannt — und der Kaffee steht schon bereit.',
        'Damit niemand denkt, du wärst auf dem Weg verloren gegangen.',
      ],
    },

    // === BIKE / OUTDOORS ===
    'bike-gear': {
      title: 'Helm, Fahrradschloss & Licht startklar?',
      subtitle: 'Sicher unterwegs und entspannt abschließen.',
      pastLabel: 'Fahrrad-Ausrüstung bereit',
      jokes: [
        'Ein ungesichertes Fahrrad findet in der Stadt in Rekordzeit neue Liebhaber.',
        'Akku-Licht leer bei Dämmerung lockt garantiert genau dann die Polizei an.',
        'Helm sitzt, Schloss klappert, Licht leuchtet — freie Fahrt!',
      ],
    },
    'bike-water': {
      title: 'Trinkflasche, Wechselshirt & Sonnencreme?',
      subtitle: 'Gut versorgt auf der ganzen Tour.',
      pastLabel: 'Wasser & Sonnenschutz dabei',
      jokes: [
        'Auf halbem Anstieg merken, dass die Flasche trocken ist, bremst jede Motivation.',
        'Sonnenbrand im Nacken sieht drei Tage lang nach Amateur-Radtour aus.',
        'Trinkflasche voll — dein Kreislauf applaudiert schon mal.',
      ],
    },
    'bike-firstaid': {
      title: 'Pflaster eingepackt & Handyakku voll?',
      subtitle: 'Vorbereitet für jede kleine Überraschung unterwegs.',
      pastLabel: 'Pflaster & Akku bereit',
      jokes: [
        'Zwei Pflaster wiegen null Gramm, bis der Schotterweg plötzlich kreativ wird.',
        'GPS-Navigation im Wald bei 6 % Akku ist ein Thriller, den keiner braucht.',
        'Kleines Notfall-Duo eingepackt und die Route kann länger werden.',
      ],
    },
    'bike-door': {
      title: 'Zuhause abgeschlossen & Schlüssel sicher verstaut?',
      subtitle: 'Keine verschwitzte Aussperrung nach der Tour.',
      pastLabel: 'Tür & Schlüssel gesichert',
      jokes: [
        'Verschwitzt in Radlerhose vor verschlossener Tür zu stehen ist maximale Comedy für die Nachbarn.',
        'Reißverschluss an der Trikottasche zu, damit der Schlüssel nicht im Graben landet.',
        'Schlüssel sicher verstaut — du kommst nachher auch wieder unter die Dusche.',
      ],
    },

    // === BEACH / SUMMER ===
    'beach-towel-swim': {
      title: 'Handtuch, Badesachen & Flip-Flops dabei?',
      subtitle: 'Kein klassischer „Handtuch vergessen“-Moment am See.',
      pastLabel: 'Badesachen eingepackt',
      jokes: [
        'Ohne Handtuch am Badesee aufzutauchen zwingt dich zu sehr kreativem Lufttrocknen.',
        'Barfuß über glühenden Asphalt zum Kiosk sprinten wollen wir heute vermeiden.',
        'Tasche gepackt — jetzt fehlt nur noch ein gutes Plätzchen im Schatten.',
      ],
    },
    'beach-spf-hat': {
      title: 'Sonnencreme, Sonnenbrille & Sonnenhut?',
      subtitle: 'Krebsrot steht wirklich niemandem.',
      pastLabel: 'Sonnenschutz dabei',
      jokes: [
        'Pack Sonnencreme ein, außer dein Ziel-Look für morgen ist „gekochter Hummer“.',
        'Ohne Sonnenbrille siehst du auf jedem Sommerfoto aus, als wärst du sauer.',
        'LSF drauf — deine Haut dankt es dir heute Abend beim Einschlafen.',
      ],
    },
    'beach-bug-pouch': {
      title: 'Mückenspray & wasserdichte Handyhülle?',
      subtitle: 'Handy sandfrei, Abend stichfrei.',
      pastLabel: 'Hülle & Mückenspray dabei',
      jokes: [
        'Strandsand in der Ladebuchse bleibt dir sonst bis Weihnachten treu.',
        'Ohne Mückenspray bist du ab 19 Uhr das Hauptgericht am See.',
        'Kurz eingesteckt und der Sommerabend bleibt entspannt statt juckend.',
      ],
    },
    'beach-faucet-door': {
      title: 'Gartenhahn, Klimaanlage & Haustür gecheckt?',
      subtitle: 'Entspannt planschen, weil zu Hause alles dicht ist.',
      pastLabel: 'Zuhause vor Badetag gesichert',
      jokes: [
        'Auf der Luftmatratze treiben macht weniger Spaß, wenn du an einen tropfenden Hahn denkst.',
        'Kurz abhaken, damit der Sommerausflug nicht im Kopf unterbrochen wird.',
        'Zuhause sicher, Wasser ruft — ab ins kühle Nass!',
      ],
    },

    // === SPECIAL EVENT ===
    'evt-gift-envelope': {
      title: 'Geschenkumschlag, Karte oder Schmuck eingepackt?',
      subtitle: 'Kein kalter Schweiß am Eingang der Location.',
      pastLabel: 'Geschenkumschlag dabei',
      jokes: [
        'Vor der Hochzeitslocation merken, dass der Geldumschlag daheim liegt, kostet drei Jahre Lebenszeit.',
        'Eine kleine Sicherheitsnadel rettet im Notfall ganze Abendoutfits.',
        'Einmal kurz in die Tasche spicken — Geschenk reist heute wirklich mit.',
      ],
    },
    'evt-gift-tag': {
      title: 'Preisschild ab & Glückwunschkarte unterschrieben?',
      subtitle: 'Ein vergessenes Preisschild bleibt ewig im Familiengedächtnis.',
      pastLabel: 'Preisschild & Karte gecheckt',
      jokes: [
        'Nichts sorgt beim Auspacken für stillere Sekunden als ein leuchtender Rabatt-Aufkleber.',
        'Kurz unterschreiben, sonst fragt sich das Geburtstagskind noch Wochen später, von wem es war.',
        'Letzter Blick aufs Geschenk — jetzt sieht es wirklich rund aus.',
      ],
    },
    'evt-ticket-qr': {
      title: 'Event-Ticket / QR-Code gespeichert & Akku voll?',
      subtitle: 'Screenshot jetzt machen — am Einlass ist das Netz immer weg.',
      pastLabel: 'Ticket / QR-Code bereit',
      jokes: [
        'Am Eingang jeder Konzerthalle verschwindet das Handynetz zuverlässig ins Nirgendwo.',
        'QR-Code offline speichern schlägt nervöses Neuladen vor der Security.',
        'Akku voll, Ticket griffbereit — du marschierst einfach durch.',
      ],
    },
    'evt-spare-shoes': {
      title: 'Bequeme Wechselschuhe im Auto oder in der Tasche?',
      subtitle: 'Dein Ich nach zwei Stunden Tanzfläche wird dich feiern.',
      pastLabel: 'Wechselschuhe dabei',
      jokes: [
        'Um 23 Uhr flache Schuhe aus dem Kofferraum zu zaubern fühlt sich an wie ein Hauptgewinn.',
        'Schicke Schuhe sind super — bis das Kopfsteinpflaster und Stunde drei anfangen.',
        'Einmal dran gedacht und deine Füße tanzen bis zum letzten Lied.',
      ],
    },
    'evt-stain-kit': {
      title: 'Fleckentuch / Mini-Notfallset eingepackt?',
      subtitle: 'Null Panik, falls Soße in Minute zehn dein Outfit findet.',
      pastLabel: 'Flecken-Notfallset dabei',
      jokes: [
        'Helle Hemden und Kleider ziehen Rotwein und Tomatensoße magisch an.',
        'Ein Fleckentuch in der Tasche macht dich sofort zum Geheimtipp am Tisch.',
        'Winzig in der Clutch, riesig im Ernstfall.',
      ],
    },
    'evt-outfit-ironed': {
      title: 'Outfit gebügelt, Reißverschlüsse & Accessoires sitzen?',
      subtitle: 'Letzter Check vor der Tür — bereit für alle Fotos.',
      pastLabel: 'Event-Outfit gecheckt',
      jokes: [
        'Kein zerknitterter Kragen und kein fehlender Knopf in letzter Sekunde.',
        'Alles sitzt, nichts zwickt — heute landest du garantiert auf den besten Gruppenfotos.',
        'Kurz drehen im Spiegel und mit einem guten Gefühl losziehen.',
      ],
    },

    // === EXAM / OFFICIAL ===
    'exm-entry-id': {
      title: 'Terminbestätigung / Zulassung & Ausweis dabei?',
      subtitle: 'Der wichtigste Check, damit dich am Eingang niemand abweist.',
      pastLabel: 'Zulassung & Ausweis dabei',
      jokes: [
        'Ohne Personalausweis vor dem Prüfungsraum oder Bürgeramt zu stehen ist der ultimative Albtraum.',
        'Ausdruck und Ausweis in der Mappe — an dir prallt heute keine Bürokratie ab.',
        'Einmal prüfen, statt drei Monate auf den nächsten freien Amt-Termin zu warten.',
      ],
    },
    'exm-docs-photo': {
      title: 'Passbilder, Kopien & unterschriebene Unterlagen dabei?',
      subtitle: 'Damit es am Schalter nicht an einer fehlenden Kopie scheitert.',
      pastLabel: 'Amtliche Unterlagen vollständig',
      jokes: [
        'Besiege den legendären Endgegner am Schalter: „Das brauchen wir aber nochmal in Papierform.“',
        'Alle Unterschriften drauf, Passfoto dabei — die Sachbearbeitung wird staunen.',
        'Eine saubere Klarsichtfolie wirkt auf deutschen Ämtern wie ein VIP-Pass.',
      ],
    },
    'exm-pens': {
      title: 'Stifte, Radiergummi & Kugelschreiber eingepackt?',
      subtitle: 'Nie wieder nervös fremde Leute nach einem Kuli fragen.',
      pastLabel: 'Stifte & Schreibzeug dabei',
      jokes: [
        'Zwei Kugelschreiber mitnehmen, weil genau der eine garantiert im ersten Satz leer geht.',
        'Kein peinliches Schnorren am Nachbartisch zwei Minuten vor Start.',
        'Schreibt ordentlich, radiert sauber — Werkzeug sitzt.',
      ],
    },
    'exm-no-metal': {
      title: 'Uhr, Schmuck & unerlaubte Sachen abgelegt?',
      subtitle: 'Keine hektische Schließfach-Suche vor dem Eingang.',
      pastLabel: 'Unerlaubte Gegenstände abgelegt',
      jokes: [
        'Smartwatch am Handgelenk sorgt bei Prüfungsaufsichten sofort für Adlerblick.',
        'Spar dir das hektische Kramen nach einer 1-Euro-Münze fürs Schließfach.',
        'Taschen leer von Störfaktoren — du gehst entspannt durch die Kontrolle.',
      ],
    },
    'exm-phone-silent': {
      title: 'Handy komplett lautlos & alle Wecker aus?',
      subtitle: 'Damit es im stillen Raum wirklich mucksmäuschenstill bleibt.',
      pastLabel: 'Handy lautlos gestellt',
      jokes: [
        'Ein schriller Klingelton in einem totenstillen Prüfungsraum lässt dich sofort fünf Jahre altern.',
        'Auch der 11:30-Uhr-Erinnerungswecker sollte jetzt schweigen — lieber Flugmodus oder ganz aus.',
        'Vibration aus, Wecker aus, maximale Ruhe für alle.',
      ],
    },
    'exm-slides-backup': {
      title: 'Lebenslauf gedruckt / Präsentation offline gesichert?',
      subtitle: 'Konferenzraum-WLAN verliert jedes Mal gegen ein gutes Offline-Backup.',
      pastLabel: 'Unterlagen & Backup bereit',
      jokes: [
        'Das WLAN im Besprechungsraum bricht statistisch immer genau dann ab, wenn du dran bist.',
        'USB-Stick oder Offline-PDF dabei? Dann bleibst du eiskalt, wenn die Cloud streikt.',
        'Gedruckte Unterlagen retten jedes Vorstellungsgespräch.',
      ],
    },

    // === HOSPITAL / DOCTOR ===
    'doc-fasting': {
      title: 'Nüchtern bleiben beachtet? (Blutabnahme / Medikamente)',
      subtitle: 'Ein versehentlicher Schluck Kaffee sollte den Labortag nicht sprengen.',
      pastLabel: 'Nüchtern-Vorbereitung beachtet',
      jokes: [
        'Auf Autopilot kurz am Kaffee nippen hat schon unzählige Blutabnahmen vertagt.',
        'Stilles Wasser geht meist klar — das Croissant wartet direkt danach auf dich!',
        'Kurz geprüft, damit du nicht umsonst früh aufgestanden bist.',
      ],
    },
    'doc-results-id': {
      title: 'Versichertenkarte, Überweisung & Befunde dabei?',
      subtitle: 'Alles parat, sobald an der Anmeldung danach gefragt wird.',
      pastLabel: 'Gesundheitskarte & Befunde dabei',
      jokes: [
        'Ohne Krankenkassenkarte am Tresen stehen führt immer zu einem extra Zettel-Abenteuer.',
        'Alte Laborwerte direkt aus der Mappe ziehen? Ärztinnen und Ärzte lieben das.',
        'Karte, Impfpass oder Befund griffbereit — null Zettelchaos im Wartezimmer.',
      ],
    },
    'doc-meds-allergy': {
      title: 'Medikamenten- & Allergieliste notiert?',
      subtitle: 'Kein Rätselraten im Behandlungszimmer.',
      pastLabel: 'Medikamenten- & Allergieliste parat',
      jokes: [
        'Erspar dir das Beschreiben von „so einer kleinen weißen Tablette, irgendwas mit M“.',
        'Kurz im Handy notiert heißt: keine vergessenen Fragen, sobald die Tür aufgeht.',
        'Dosierung und Allergien schwarz auf weiß — entspanntes Gespräch garantiert.',
      ],
    },
    'doc-appointment': {
      title: 'Terminzeit, Haus/Station & Parkplatz eingeplant?',
      subtitle: 'Entspannt ankommen statt durch Klinikflure zu sprinten.',
      pastLabel: 'Termin & Anfahrt geplant',
      jokes: [
        'Krankenhaus-Gebäude C, Ebene 2, Flügel West zu suchen kostet ohne Puffer echte Nerven.',
        'Lieber fünf Minuten gemütlich im Wartezimmer als außer Atem an der Anmeldung.',
        'Route und Parkhaus stehen — du kommst entspannt an.',
      ],
    },

    // === HOSTING GUESTS ===
    'hst-bathroom': {
      title: 'Frisches Handtuch, Seife, Klopapier & Mülleimer bereit?',
      subtitle: 'Der legendäre 5-Minuten-Badcheck, bevor es klingelt.',
      pastLabel: 'Gästebad vorbereitet',
      jokes: [
        'Die weltweit berühmte Fünf-Minuten-Inspektion kurz vor dem Klingeln.',
        'Eine volle Rolle Klopapier in Sichtweite verhindert stille Hilferufe aus dem Bad.',
        'Frisches Handtuch hängt — jetzt darf Besuch wirklich kommen.',
      ],
    },
    'hst-drinks-tea': {
      title: 'Getränke kaltgestellt, Eiswürfel & Kaffee/Tee bereit?',
      subtitle: 'Keine „Oh nein, die Limo ist warm!“-Panik an der Tür.',
      pastLabel: 'Getränke & Kaffee bereit',
      jokes: [
        'Lauwarme Schorle serviert niemand gern — jetzt noch schnell kaltstellen!',
        'Kaffeemaschine startklar, Gläser sauber, Gastgeber-Modus auf 100 %.',
        'Kein hektisches Suchen nach Eiswürfeln, während die Gäste schon im Flur stehen.',
      ],
    },
    'hst-entry-slippers': {
      title: 'Flur frei, Gästehausschuhe & Garderobe bereit?',
      subtitle: 'Ein herzlicher Empfang ohne Schuh-Hindernislauf.',
      pastLabel: 'Flur & Hausschuhe bereit',
      jokes: [
        'Gäste begrüßt man am besten ohne Slalom durch zwölf Paar Alltagsschuhe.',
        'Ein paar freie Kleiderbügel und Gästehausschuhe sind pure Gastgeber-Magie.',
        'Tür auf, Flur ordentlich — der erste Eindruck sitzt sofort.',
      ],
    },
    'hst-wifi-scent': {
      title: 'Gelüftet, angenehme Temperatur & WLAN-Passwort parat?',
      subtitle: 'Kein Verrenken hinter dem Router für ein 20-stelliges Passwort.',
      pastLabel: 'Wohlfühlatmosphäre & WLAN bereit',
      jokes: [
        'Erspar dir das Krabbeln unter dem Sideboard, um den Router-Aufkleber zu entziffern.',
        'Einmal kurz durchgelüftet und die Wohnung duftet direkt nach entspanntem Abend.',
        'WLAN-Zettel parat, Kerze an — fehlt nur noch das Klingeln.',
      ],
    },

    // === ROAD TRIP ===
    'rdt-hgs-tires': {
      title: 'Maut / Vignette, Reifendruck & Wischwasser gecheckt?',
      subtitle: 'Kein Maut-Ärger und klare Sicht auf der Autobahn.',
      pastLabel: 'Maut, Reifen & Wischwasser gecheckt',
      jokes: [
        'Ohne gültige Vignette in die Kontrolle rollen wird deutlich teurer als der Urlaubskaffee.',
        'Mit leerem Wischwasser gegen Insekten und Gegenlicht kämpfen ist Blindflug.',
        'Kurz Reifendruck und Maut gecheckt — rollt entspannt bis ans Ziel.',
      ],
    },
    'rdt-emergency-kit': {
      title: 'Verbandskasten, Warndreieck, Warnweste & Reserverad drin?',
      subtitle: 'Hoffentlich nie nötig, aber gut, dass es im Kofferraum liegt.',
      pastLabel: 'Auto-Notfallset gecheckt',
      jokes: [
        'Verbandskasten noch haltbar und Warnweste griffbereit — nicht erst unterm Berg Koffer?',
        'Hoffentlich bleibt alles unbenutzt, aber es fährt sich zehnmal entspannter mit.',
        'Besser im Kofferraum dabei als auf dem Standstreifen vermisst.',
      ],
    },
    'rdt-car-tech': {
      title: 'Kfz-Ladegerät, Handyhalterung & Sonnenbrille bereit?',
      subtitle: 'Navi mit Strom versorgt und keine tiefstehende Sonne im Blick.',
      pastLabel: 'Auto-Technik & Sonnenbrille bereit',
      jokes: [
        'Dem Navi bei 6 % Akku auf einer fremden Autobahn beim Sterben zuzusehen ist echter Stress.',
        'Eine Sonnenbrille im Handschuhfach rettet dich bei jeder tiefstehenden Abendsonne.',
        'Halterung sitzt, Kabel steckt — der Beifahrer darf jetzt DJ spielen.',
      ],
    },
    'rdt-offline-maps': {
      title: 'Offline-Karten & Roadtrip-Playlist geladen?',
      subtitle: 'Funklöcher dürfen weder die Route noch die Stimmung killen.',
      pastLabel: 'Offline-Karten & Playlist geladen',
      jokes: [
        'Auf deutschen Landstraßen verschwindet das Netz gerne genau vor der wichtigsten Abzweigung.',
        'Drei Stunden nur rauschendes Lokalradio sind vermeidbar — Playlist offline ziehen!',
        'Karten geladen, Lieblingssongs bereit — das Funkloch kann dir heute gar nichts.',
      ],
    },
    'rdt-road-snacks': {
      title: 'Wasser, Proviant & Feuchttücher eingepackt?',
      subtitle: 'Rettet die Stimmung in jedem unerwarteten Stau.',
      pastLabel: 'Reiseproviant eingepackt',
      jokes: [
        'Hungrige Mitfahrende im Baustellenstau sind ein lösbares Problem — Snacks retten den Frieden.',
        'Raststätten-Preise für eine Flasche Wasser fühlen sich an wie Flughafen-Luxus.',
        'Brezeln, Wasser und Feuchttücher an Bord — der perfekte Stau-Schutzschild.',
      ],
    },

    // === OPTIONAL CATALOG ===
    'opt-brush-teeth': {
      title: 'Zähne geputzt?',
      subtitle: 'Frischer Start in den Tag.',
      pastLabel: 'Zähne geputzt',
      jokes: [
        'Damit dein Gegenüber im Gespräch nicht unauffällig einen Schritt zurückweicht.',
        'Zwei Minuten für frischen Atem und ein entspanntes Lächeln.',
        'Kaffee-Atem auf dem Weg zur Arbeit? Heute nicht.',
      ],
    },
    'opt-drink-water': {
      title: 'Heute schon Wasser getrunken?',
      subtitle: 'Schon ein großes Glas macht richtig wach.',
      pastLabel: 'Wasser getrunken',
      jokes: [
        'Kaffee zählt leider nicht als Wasser — tut uns echt leid.',
        'Dein Kopf meldet sich nachmittags sonst wieder mit dem Klassiker „Warum hab ich Kopfweh?“.',
        'Ein Glas Wasser jetzt und dein Körper fährt das System direkt hoch.',
      ],
    },
    'opt-skincare-spf': {
      title: 'Sonnenschutz / Hautpflege aufgetragen?',
      subtitle: 'Dreißig Sekunden Pflege für dich selbst.',
      pastLabel: 'Hautpflege aufgetragen',
      jokes: [
        'UV-Strahlen nehmen sich bei Wolken leider keinen freien Tag.',
        'Dreißig Sekunden im Bad, den ganzen Tag ein gutes Hautgefühl.',
        'Dein Ich in zehn Jahren schickt dir dafür schon mal ein Dankeschön.',
      ],
    },
    'opt-breakfast-snack': {
      title: 'Gefrühstückt oder Snack eingepackt?',
      subtitle: 'Starte nicht mit leerem Tank in den Tag.',
      pastLabel: 'Frühstück / Snack dabei',
      jokes: [
        'Hungrige Entscheidungen um 11 Uhr enden fast immer in drei Teilchen vom Bäcker.',
        'Ein kleiner Müsliriegel in der Tasche rettet jedes überzogene Meeting.',
        'Mit leerem Magen sinkt die Geduld für die Menschheit drastisch.',
      ],
    },
    'opt-feed-pets': {
      title: 'Haustiere gefüttert & frisches Wasser hingestellt?',
      subtitle: 'Ein kurzer Blick in Futter- und Wassernapf.',
      pastLabel: 'Haustiere versorgt',
      jokes: [
        'Dein Haustier starrt den Napf gerade an und schreibt bereits eine Beschwerde.',
        'Napf voll, Wasser frisch — du darfst das Haus ohne vorwurfsvolle Blicke verlassen.',
        'Niemand urteilt härter über fünf Minuten Verspätung als eine hungrige Katze.',
      ],
    },
    'opt-water-plants': {
      title: 'Pflanzen gegossen?',
      subtitle: 'Deine grünen Mitbewohner danken es dir.',
      pastLabel: 'Pflanzen gegossen',
      jokes: [
        'Selbst der Kaktus wirft dir langsam einen verdächtig trockenen Blick zu.',
        'Ein kleiner Schluck Wasser rettet deine Monstera vor der dramatischen Hänge-Phase.',
        'Kurz die Erde gefühlt — deine Fensterbank bleibt ein Dschungel, keine Wüste.',
      ],
    },
    'opt-pet-safety': {
      title: 'Fenster & Balkon haustiersicher?',
      subtitle: 'Damit dein Vierbeiner drinnen rundum sicher ist.',
      pastLabel: 'Haustiersicherheit gecheckt',
      jokes: [
        'Keine Kippfenster-Fallen und keine neugierigen Pfoten auf ungesicherten Balkonen.',
        'Ein kurzer Check und deine Fellnase chillt heute absolut gefahrlos.',
        'Katzen finden in fünf Minuten jede noch so kleine Lücke — lieber kurz sichern.',
      ],
    },
    'opt-take-trash': {
      title: 'Müll mit rausnehmen?',
      subtitle: 'Abends in eine frisch riechende Wohnung zurückkommen.',
      pastLabel: 'Müll rausgebracht',
      jokes: [
        'Erspar dir heute Abend die geheimnisvolle Duftwolke aus Richtung Küche.',
        'Der Beutel lehnt schon seit gestern bittend an der Wohnungstür — nimm ihn mit!',
        'Einmal kurz an der Tonne vorbei, und du hast heute schon was geschafft.',
      ],
    },
    'opt-unplug-iron': {
      title: 'Bügeleisen, Kaffeemaschine & Kleingeräte ausgesteckt?',
      subtitle: 'Schaltet die bekannteste Alltagssorge sofort aus.',
      pastLabel: 'Kleingeräte ausgesteckt',
      jokes: [
        '„Hab ich das Bügeleisen ausgesteckt?“ ist der erfolgreichste Horrorfilm aller Zeiten.',
        'Stecker raus, Kopf aus — kein einziges Rest-Grübeln unterwegs.',
        'Ein kurzer Kontrollgriff und deine Kaffeemaschine hat offiziell Pause.',
      ],
    },
    'opt-windows-balcony': {
      title: 'Fenster & Balkontür geschlossen?',
      subtitle: 'Ruhe bei plötzlichem Wind oder Regenschauer.',
      pastLabel: 'Fenster & Balkon geschlossen',
      jokes: [
        'Kein spontanes Indoor-Planschbecken, falls mittags ein Wolkenbruch runterkommt.',
        'Wenn draußen Böen aufziehen, schlagen offene Fenster sonst ordentlich Krach.',
        'Griffe nach unten, Wohnung sicher — das Wetter kann machen, was es will.',
      ],
    },
    'opt-appliances-off': {
      title: 'Waschmaschine / Spülmaschine gecheckt?',
      subtitle: 'Keine Wasser- oder Stromüberraschungen, während du weg bist.',
      pastLabel: 'Wasch- & Spülmaschine gecheckt',
      jokes: [
        'Nicht dass die Waschmaschine im Schleudergang alleine durchs Bad tanzt.',
        'Kurz gecheckt, damit kein unerwarteter Wasserschaden deinen Abend ruiniert.',
        'Alles ruhig im Haushalt — die Maschinen benehmen sich.',
      ],
    },
    'opt-powerbank-cable': {
      title: 'Ladekabel / Powerbank eingepackt?',
      subtitle: 'Nie wieder Panik bei 3 % Akku unterwegs.',
      pastLabel: 'Ladekabel / Powerbank dabei',
      jokes: [
        'Schluss mit dem Überlebensmodus „Display ganz dunkel, bloß keine App öffnen“.',
        'Und kurz prüfen: Ist die Powerbank selbst auch geladen oder nur ein schicker Briefbeschwerer?',
        'Kabel eingesteckt — dein Akku überlebt heute sogar lange Bahnverspätungen.',
      ],
    },
    'opt-headphones': {
      title: 'Kopfhörer dabei?',
      subtitle: 'Macht jeden Weg direkt entspannter.',
      pastLabel: 'Kopfhörer dabei',
      jokes: [
        'Dein Schutzschild gegen fremde TikTok-Videos auf voller Lautstärke im Bus.',
        'Ohne Musik oder Podcast zieht sich der Weg wie Kaugummi.',
        'Kurz gecheckt, ob auch wirklich beide In-Ears im Case liegen.',
      ],
    },
    'opt-glasses-lens': {
      title: 'Brille / Sonnenbrille eingepackt?',
      subtitle: 'Klarer Durchblick den ganzen Tag.',
      pastLabel: 'Brille dabei',
      jokes: [
        'Ohne Brille werden Straßenschilder und Abfahrtstafeln zu moderner Kunst.',
        'Und wenn plötzlich die Sonne rauskommt, bist du mit Sonnenbrille sofort gewappnet.',
        'Scharf sehen statt raten, welche Buslinie da gerade anrollt.',
      ],
    },
    'opt-bottle-tote': {
      title: 'Trinkflasche / Stoffbeutel dabei?',
      subtitle: 'Gut fürs Klima und fürs Portemonnaie.',
      pastLabel: 'Flasche / Stoffbeutel dabei',
      jokes: [
        'Verhindert, dass deine Sammlung an Supermarkt-Tüten auf Stück Nummer 48 wächst.',
        'Spart dir 3,50 € für ein kleines Wasser am Bahnhofskiosk.',
        'Jutebeutel eingesteckt — dein innerer Öko-Profi nickt anerkennend.',
      ],
    },
    'opt-package-return': {
      title: 'Paket, Retoure oder Geliehenes mitgenommen?',
      subtitle: 'Das Retourenpaket starrt dich schon die ganze Woche an.',
      pastLabel: 'Paket / Retoure mitgenommen',
      jokes: [
        'Dieses Paket im Flur gehört fast schon zur Einrichtung — heute geht es endlich zur Post!',
        'Retourenfrist läuft? Genau heute ist der perfekte Tag für den Paketshop.',
        'Einmal mitgenommen und der Flur ist direkt wieder begehbar.',
      ],
    },
    'opt-lunchbox-thermos': {
      title: 'Brotdose / Thermosbecher eingepackt?',
      subtitle: 'Liebevoll vorbereitetes Essen auf der Anrichte vergisst man sich nicht.',
      pastLabel: 'Brotdose / Thermosbecher dabei',
      jokes: [
        'Das perfekte Mittagessen zu Hause stehen zu lassen tut mittags um zwölf richtig weh.',
        'Deckel fest zu, damit der Rucksack nicht nach Dressing oder Kaffee riecht.',
        'Vorbereitet und auch wirklich eingepackt — heute gewinnst du die Mittagspause.',
      ],
    },
    'opt-tissues-wipes': {
      title: 'Taschentücher & Feuchttücher in der Tasche?',
      subtitle: 'Fehlen immer genau in der Sekunde, in der man sie braucht.',
      pastLabel: 'Taschentücher & Feuchttücher dabei',
      jokes: [
        'Überall in der Wohnung liegen Packungen — nur nie in der Jacke, die du anhast.',
        'Ein klebriges Eis oder ein plötzlicher Nieser, und diese Packung ist Gold wert.',
        'Kurz eingesteckt und für alle kleinen Alltagspannen gerüstet.',
      ],
    },
    'opt-watch-earbuds-charge': {
      title: 'Smartwatch & In-Ears geladen?',
      subtitle: 'Eine leere Smartwatch ist nur ein teures Armband.',
      pastLabel: 'Uhr & Kopfhörer geladen',
      jokes: [
        'Nichts ist trauriger als das Piepen „Akku schwach“ fünf Minuten nach dem Losgehen.',
        'Ein schwarzes Display am Handgelenk zählt leider keine Schritte.',
        'Kurz Prozentzahl gecheckt — deine Gadgets halten heute durch.',
      ],
    },
    'opt-perfume-deo': {
      title: 'Deo / Parfüm aufgetragen?',
      subtitle: 'Alle im vollen Aufzug sagen danke.',
      pastLabel: 'Deo / Parfüm aufgetragen',
      jokes: [
        'Jede einzelne Person in der vollen U-Bahn ist dir still dankbar.',
        'Ein kurzer Sprühstoß und du fühlst dich bis abends frisch.',
        'Frisch gestartet — bereit für volle Räume und lange Tage.',
      ],
    },
    'opt-mirror-check': {
      title: 'Kurzer Blick in den Spiegel?',
      subtitle: 'Kragen gerade, Haare kooperieren — ab nach draußen.',
      pastLabel: 'Spiegelcheck erledigt',
      jokes: [
        'Zwei Sekunden vorm Spiegel retten dich vor der berühmten Schlaf-Strähne am Hinterkopf.',
        'Kein Zahnpasta-Fleck am Shirt, kein schiefer Kragen — du siehst top aus.',
        'Kurz selbst zunicken und mit guter Laune rausgehen.',
      ],
    },
    'opt-contacts-drops': {
      title: 'Kontaktlinsenlösung / Augentropfen dabei?',
      subtitle: 'Rettung, wenn die Augen abends trocken werden.',
      pastLabel: 'Augenpflege eingepackt',
      jokes: [
        'Dieses kleine Fläschchen verwandelt sich gegen 18 Uhr in flüssiges Gold.',
        'Trockene Heizungsluft oder Wind? Deine Augen bleiben heute entspannt.',
        'Kurz eingesteckt und Schluss mit dem dauernden Blinzeln.',
      ],
    },
    'opt-lights-tv': {
      title: 'Lichter und Fernseher aus?',
      subtitle: 'Das leere Wohnzimmer schaut die Serie nicht weiter.',
      pastLabel: 'Lichter & Fernseher aus',
      jokes: [
        'Dein Sofa interessiert sich wirklich nicht für das Nachmittagsprogramm.',
        'Licht aus im Flur — spart Strom und verhindert, dass du abends über dich selbst lachst.',
        'Alle Bildschirme dunkel, Stromrechnung entspannt.',
      ],
    },
    'opt-heater-combi': {
      title: 'Heizung / Thermostat runtergedreht?',
      subtitle: 'Eine leere Wohnung muss nicht auf Stufe 5 saunieren.',
      pastLabel: 'Heizung / Thermostat gecheckt',
      jokes: [
        'Deine Möbel frieren nicht — dreh das Thermostat ruhig runter.',
        'Sonst grüßt bei der nächsten Nebenkostenabrechnung die böse Nachzahlung.',
        'Kurz auf Sparstufe gestellt und schon freut sich dein Konto.',
      ],
    },
    'opt-fridge-door': {
      title: 'Kühlschranktür richtig zu?',
      subtitle: 'Damit die Milch bis heute Abend nicht freiwillig zu Joghurt wird.',
      pastLabel: 'Kühlschranktür gecheckt',
      jokes: [
        'Ein winziger Spalt reicht, und der Kühlschrank schuftet den ganzen Tag umsonst.',
        'Halte deine Milch davon ab, heute ein eigenes Joghurt-Projekt zu starten.',
        'Kurz angedrückt, leises Plopp — alles bleibt eiskalt.',
      ],
    },
    'opt-balcony-laundry': {
      title: 'Balkonwäsche & lose Sachen gesichert?',
      subtitle: 'Damit dein Lieblingsshirt nicht bei den Nachbarn unten landet.',
      pastLabel: 'Balkon gesichert',
      jokes: [
        'Erspar dir das peinliche Klingeln zwei Etagen tiefer: „Ähm, ist da meine Socke gelandet?“',
        'Ein leichter Windstoß und der Wäscheständer probt für den Abflug.',
        'Kurz reingeholt oder festgeklammert — alles bleibt an Ort und Stelle.',
      ],
    },
    'opt-gas-valve': {
      title: 'Gashahn / Warmwasserboiler gecheckt?',
      subtitle: 'Maximale Ruhe vor jeder längeren Abwesenheit.',
      pastLabel: 'Gashahn / Boiler gecheckt',
      jokes: [
        'Einmal bewusst nachgesehen, damit dein Kopf unterwegs nicht in die Küche wandert.',
        'Zwei Sekunden prüfender Blick schlagen zwei Stunden Bauchgrummeln.',
        'Alles abgedreht und im grünen Bereich — ab in den Tag.',
      ],
    },
    'opt-home-alarm': {
      title: 'Alarmanlage / Sicherheitskamera scharf?',
      subtitle: 'Übergib die Schicht an deine Haussicherheit.',
      pastLabel: 'Alarm / Kamera aktiviert',
      jokes: [
        'Du gehst raus, dein digitaler Wachhund übernimmt die Schicht.',
        'Einmal aktiviert — und bitte nicht selbst beim Reinkommen den Code vergessen.',
        'System scharf, Kopf komplett entspannt.',
      ],
    },
    'opt-transit-card': {
      title: 'Deutschlandticket / ÖPNV-Ticket dabei?',
      subtitle: 'Entspannt einsteigen, falls „Die Fahrscheine bitte!“ ertönt.',
      pastLabel: 'ÖPNV-Ticket bereit',
      jokes: [
        'Erspar dir den plötzlichen Puls bei „Guten Tag, Fahrkartenkontrolle!“ und leerem Handyakku.',
        '60 € erhöhtes Beförderungsentgelt lassen sich deutlich schöner anlegen.',
        'Chipkarte in der Tasche oder QR-Code geladen? Dann kannst du entspannt sitzen bleiben.',
      ],
    },
    'opt-car-keys-docs': {
      title: 'Autoschlüssel, Führerschein & Fahrzeugschein dabei?',
      subtitle: 'Damit du in der Tiefgarage nicht nur vor dem Auto stehst.',
      pastLabel: 'Autoschlüssel & Papiere dabei',
      jokes: [
        'Bis zum Parkplatz laufen und erst an der Fahrertür merken, dass der Schlüssel oben liegt — ein Klassiker.',
        'Führerschein und Fahrzeugschein dabei? Bei jeder Kontrolle sofort entspannt.',
        'Schlüssel in der Hand, Papiere komplett — Motor an!',
      ],
    },
    'opt-car-lights-park': {
      title: 'Autolicht aus, Fenster zu & Handbremse angezogen?',
      subtitle: 'Keine böse Überraschung mit leerer Batterie morgen früh.',
      pastLabel: 'Auto sicher abgestellt',
      jokes: [
        'Angelassenes Standlicht ist der sicherste Weg zu einem unfreiwilligen Starthilfe-Morgen.',
        'Offene Seitenscheibe bei Nachtregen verwandelt den Fahrersitz in einen Schwamm.',
        'Kurz umgedreht, Licht aus, alles verriegelt — ruhige Nacht fürs Auto.',
      ],
    },
    'opt-car-fuel-charge': {
      title: 'Genug Sprit oder Akku im Auto?',
      subtitle: 'Kein Nervenkitzel auf den letzten Tropfen bis zur Tankstelle.',
      pastLabel: 'Tank / Akkustand gecheckt',
      jokes: [
        'Spiel heute lieber kein „Schaff ich noch locker bis zur nächsten Ausfahrt“-Roulette.',
        'Mit leuchtender Reserve-Lampe in den Berufsverkehr zu starten ist unnötiger Extremsport.',
        'Reichweite reicht entspannt — kein ungeplanter Tank-Umweg nötig.',
      ],
    },
    'opt-morning-alarm': {
      title: 'Wecker für morgen gestellt (und laut genug)?',
      subtitle: 'Damit du nicht erst um 9:47 Uhr erschrocken an die Decke starrst.',
      pastLabel: 'Wecker gestellt',
      jokes: [
        'Nichts kickt den Puls schneller als um 9:47 Uhr ohne Wecker aufzuwachen.',
        'Kurz prüfen, ob der Wecker auch wirklich auf „Wochentag“ und nicht auf „stumm“ steht.',
        'Wecker scharf — dein Morgen startet pünktlich statt im Sprint.',
      ],
    },
    'opt-phone-charging': {
      title: 'Handy ans Ladegerät gesteckt?',
      subtitle: 'Mit 4 % Akku in den Tag zu starten ist unnötiger Stress.',
      pastLabel: 'Handy lädt',
      jokes: [
        'Morgens aufwachen und sehen, dass das Kabel nicht richtig in der Steckdose war, tut weh.',
        'Kurz schauen, ob das kleine Blitz-Symbol wirklich leuchtet.',
        'Über Nacht auf 100 % — morgen früh null Akku-Drama.',
      ],
    },
    'opt-gym-bag': {
      title: 'Sporttasche (Handtuch, Shirt, Schuhe) gepackt?',
      subtitle: 'Ohne Sportschuhe im Fitnessstudio stehen ist echte Tragik.',
      pastLabel: 'Sporttasche gepackt',
      jokes: [
        'In Straßenschuhen auf dem Laufband? Da macht das Studio leider nicht mit.',
        'Handtuch vergessen heißt: entweder kaufen oder sehr kreative Ausreden erfinden.',
        'Schuhe, Shirt, Schloss für den Spind — heute gibt es keine Ausrede mehr!',
      ],
    },
    'opt-pet-walk-kit': {
      title: 'Katzenklo sauber / Leine & Kotbeutel dabei?',
      subtitle: 'Niemand möchte im Park ohne Beutel dastehen.',
      pastLabel: 'Tier-Zubehör bereit',
      jokes: [
        'Ohne Kotbeutel im Park erwischt zu werden sorgt für maximale Verzweiflung unter allen Blicken.',
        'Einmal kurz in die Jackentasche greifen — Rolle noch voll, Spaziergang gerettet.',
        'Sauberes Klo oder Leine parat — dein Vierbeiner ist bestens versorgt.',
      ],
    },
    'opt-kids-baby-bag': {
      title: 'Kinder- / Wickeltasche gepackt?',
      subtitle: 'Was du vergisst, wird garantiert nach fünf Minuten gebraucht.',
      pastLabel: 'Kinder- / Wickeltasche gepackt',
      jokes: [
        'Das einzige Teil, das zu Hause bleibt, wird mit hundertprozentiger Sicherheit sofort verlangt.',
        'Windeln, Feuchttücher, Wechselshirt und ein Notfall-Snack — deine Superkräfte für unterwegs.',
        'Tasche komplett, kleine Dramen auf dem Spielplatz entspannt abgefangen.',
      ],
    },
    'opt-clean-socks': {
      title: 'Socken sauber und ohne Loch?',
      subtitle: 'Null Panik, wenn du drinnen die Schuhe ausziehst.',
      pastLabel: 'Socken gecheckt',
      jokes: [
        'In Deutschland heißt es an jeder zweiten Wohnungstür: „Komm rein, Schuhe kannst du hier abstellen!“',
        'Schluss mit dem heimlichen Zeh-Einziehen, weil genau heute die Loch-Socke dran war.',
        'Beide Socken passen zusammen und sind heil — voller Selbstbewusstsein durch jeden Flur.',
      ],
    },
    'opt-check-in-message': {
      title: 'Kurz geschrieben, dass du los oder angekommen bist?',
      subtitle: 'Ein Tipp per WhatsApp oder SMS für alle, die an dich denken.',
      pastLabel: 'Nachricht geschickt',
      jokes: [
        'Beruhige sofort alle, die zum Abschied „Schreib, wenn du da bist!“ gesagt haben.',
        'Ein kurzer Tipp spart dir fünf besorgte Anrufe in Abwesenheit.',
        'Nachricht raus, alle entspannt — Mission erfüllt.',
      ],
    },
    'opt-handkerchief-towel': {
      title: 'Stofftaschentuch / Mini-Handtuch eingepackt?',
      subtitle: 'Rettung, wenn der Händetrockner unterwegs mal wieder streikt.',
      pastLabel: 'Mini-Handtuch dabei',
      jokes: [
        'Schluss mit dem verzweifelten Hände-an-der-Jeans-Abwischen auf öffentlichen Toiletten.',
        'Nimmt kaum Platz weg und rettet im Sommer auch bei plötzlicher Hitze.',
        'Kleiner Alltags-Hack, über den du dich unterwegs jedes Mal freust.',
      ],
    },
    'opt-clothes-zipper-lint': {
      title: 'Kleidung fusselfrei, fleckenfrei & alles zu?',
      subtitle: 'Kurzer Check an der Tür — Reißverschluss zu, sauber, ordentlich.',
      pastLabel: 'Outfit gecheckt',
      jokes: [
        'Fast niemand traut sich, dich rechtzeitig auf einen offenen Hosenstall hinzuweisen.',
        'Kurz die Tierhaare vom dunklen Mantel gerollt — direkt drei Stufen gepflegter.',
        'Alles zu, kein Kaffeefleck in Sicht — du kannst dich überall blicken lassen.',
      ],
    },
    'opt-mask-sanitizer': {
      title: 'Ersatzmaske / Desinfektionsgel in der Tasche?',
      subtitle: 'Gutes Gefühl in vollen Bahnen und Wartezimmern.',
      pastLabel: 'Maske / Desinfektionsgel dabei',
      jokes: [
        'Wenn in der vollen S-Bahn neben dir das große Husten losgeht, bist du entspannt vorbereitet.',
        'Nach klebrigen Haltestangen ist ein Tropfen Gel einfach pures Wohlbefinden.',
        'Wiegt fast nichts und gibt dir unterwegs ein richtig sauberes Gefühl.',
      ],
    },
    'opt-bag-zippers-closed': {
      title: 'Alle Reißverschlüsse an Tasche & Rucksack zu?',
      subtitle: 'Damit unterwegs nichts rausfällt und niemand reingreift.',
      pastLabel: 'Taschenreißverschlüsse zu',
      jokes: [
        'Ein offener Rucksack verwandelt deinen Weg durch die Innenstadt in eine Gratis-Ausstellung.',
        'Kurz drüberstreichen, damit Portemonnaie und Schlüssel wirklich dir bleiben.',
        'Alle Fächer dicht — selbst beim Sprint zur Bahn fliegt nichts raus.',
      ],
    },
    'opt-lucky-charm-accessories': {
      title: 'Ring, Uhr oder Glücksbringer angelegt?',
      subtitle: 'Damit deine Lieblingsteile nicht einsam im Bad bleiben.',
      pastLabel: 'Accessoires gecheckt',
      jokes: [
        'Erspar dir den kleinen Schreck, wenn du unterwegs merkst, dass dein Ring noch am Waschbecken liegt.',
        'Uhr um, Glücksbringer dabei — fühlt sich direkt vollständiger an.',
        'Ein kurzer Blick an Handgelenk und Finger, und alles ist komplett.',
      ],
    },
    'opt-morning-prayer-intention': {
      title: 'Kurzer ruhiger Moment / guter Gedanke am Morgen?',
      subtitle: 'Einmal bewusst durchatmen, bevor der Trubel losgeht.',
      pastLabel: 'Morgen-Moment genommen',
      jokes: [
        'Ein tiefer Atemzug vor der Tür schlägt jeden hektischen Start.',
        'Zehn Sekunden Ruhe im Kopf bringen dich entspannter durch den ganzen Tag.',
        'Kurz innehalten, guten Fokus setzen — heute wird ein stabiler Tag.',
      ],
    },
    'opt-kettle-teapot': {
      title: 'Wasserkocher & Kaffeemaschine aus?',
      subtitle: 'Keine ungeplante Küchen-Sauna, während du unterwegs bist.',
      pastLabel: 'Wasserkocher & Kaffeemaschine aus',
      jokes: [
        'Die Warmhalteplatte deiner Kaffeemaschine muss keinen leeren Glaskrug rösten.',
        'Kurz auf den Schalter geschaut — Wasserkocher ruht, Küche bleibt kühl.',
        'Ein Blick in die Kaffeeecke und dein Kopf ist sofort beruhigt.',
      ],
    },
    'opt-airfryer-toaster': {
      title: 'Heißluftfritteuse, Toaster & Küchengeräte aus?',
      subtitle: 'Gönn deinen Küchengeräten auch mal Feierabend.',
      pastLabel: 'Küchengeräte ausgeschaltet',
      jokes: [
        'Nicht dass der Toaster still und heimlich weiterbräunt, bis die Rauchmelder singen.',
        'Heißluftfritteuse fertig, Stecker locker — null Restrisiko in der Küche.',
        'Die ganze Küchenzeile schläft friedlich, während du unterwegs bist.',
      ],
    },
    'opt-recycling-day': {
      title: 'Gelber Sack, Mülltonnen oder Pfandflaschen dran?',
      subtitle: 'Wer die Müllabfuhr verpasst, lebt noch zwei Wochen mit dem Berg.',
      pastLabel: 'Müll & Pfand gecheckt',
      jokes: [
        'Wenn morgens um sieben das Müllauto vorbeifährt und deine Tonne noch im Hof steht — purer Schmerz.',
        'Die Pfandflaschen im Flur werden nicht von alleine zu 4,25 € am Automaten.',
        'Gelber Sack raus, Papier weg, Pfandbeutel geschnappt — heute bist du der Mülltrenn-Profi!',
      ],
    },
    'opt-stosslueften-window': {
      title: 'Stoßlüften beendet & Fenster zu?',
      subtitle: 'Die klassische Stoßlüften-Falle — kurz checken, ob es wieder zu ist.',
      pastLabel: 'Fenster nach Stoßlüften zu',
      jokes: [
        '„Ich lüfte nur kurz fünf Minuten“ — berühmte letzte Worte vor sechs Stunden Frost in der Wohnung.',
        'Deutsches Kulturgut Nummer eins: ordentlich stoßlüften, aber bitte vorm Rausgehen wieder schließen!',
        'Frische Luft ist drin, Heizkosten bleiben drinnen — perfekt getimt.',
      ],
    },
    'opt-garage-garden-gate': {
      title: 'Garagentor / Gartentor geschlossen?',
      subtitle: 'Schluss mit dem Klassiker „Hab ich die Garage wirklich zugemacht?“.',
      pastLabel: 'Garage / Gartentor geschlossen',
      jokes: [
        'Verhindert das legendäre Wendemanöver zwei Straßen weiter nur wegen des Garagentors.',
        'Kurz im Rückspiegel gesehen, dass das Tor ganz unten ist — unbezahlbar.',
        'Tor zu, Hof gesichert, kein mulmiges Gefühl im Nacken.',
      ],
    },
    'opt-garden-faucet': {
      title: 'Balkon- / Gartenwasserhahn abgedreht?',
      subtitle: 'Kein ungeplanter Gartenteich bei deiner Rückkehr.',
      pastLabel: 'Außenwasserhahn abgedreht',
      jokes: [
        'Ein tropfender Gartenschlauch baut dir bis heute Abend mühelos ein Biotop.',
        'Kurz zugedreht — die Blumen sind gegossen, die Wasserrechnung bleibt brav.',
        'Kein geheimnisvolles Plätschern im Garten, während du unterwegs bist.',
      ],
    },
    'opt-courier-neighbor-code': {
      title: 'Abstellgenehmigung / Nachbarn fürs Paket geklärt?',
      subtitle: 'Verhindere den gefürchteten „Wir haben Sie leider nicht angetroffen“-Zettel.',
      pastLabel: 'Paket-Plan geklärt',
      jokes: [
        'Besiege den Ninja-Paketboten, bevor die gelbe Karte im Briefkasten liegt.',
        'Kurz Abstellort oder freundliche Nachbarn geklärt — kein Umweg zur Filiale am anderen Stadtende.',
        'Dein Paket landet heute sicher, nicht in einer geheimnisvollen Abholstation 4 km entfernt.',
      ],
    },
    'opt-spare-key-safe': {
      title: 'Ist der Ersatzschlüssel an einem sicheren Ort?',
      subtitle: 'Unter der Fußmatte ist seit 1994 kein Geheimversteck mehr.',
      pastLabel: 'Ersatzschlüssel gecheckt',
      jokes: [
        'Unter der Fußmatte oder im Blumentopf links neben der Tür guckt wirklich jeder zuerst.',
        'Bei netten Nachbarn oder Freunden liegt der Ersatzschlüssel tausendmal sicherer.',
        'Einmal kurz dran gedacht und für den Notfall entspannt abgesichert.',
      ],
    },
    'opt-cash-pocket': {
      title: 'Bargeld dabei?',
      subtitle: 'Dein Retter vor jedem „Nur Barzahlung“-Schild.',
      pastLabel: 'Bargeld eingesteckt',
      jokes: [
        'Dein persönlicher Schutzschild gegen „Kartenzahlung leider erst ab 10 €“ beim Bäcker.',
        'Im Späti, beim Döner oder auf dem Wochenmarkt regiert in Deutschland immer noch der Schein.',
        'Ein kleiner 20er im Portemonnaie hat schon mehr Brötchen-Krisen gerettet als jede App.',
      ],
    },
    'opt-mailbox-entry-card': {
      title: 'Briefkastenschlüssel / Hauschip dabei?',
      subtitle: 'Damit du abends nicht auf einen netten Nachbarn vor der Tür warten musst.',
      pastLabel: 'Hauschip / Schlüssel dabei',
      jokes: [
        'Vor der eigenen Haustür stehen und hoffen, dass bald jemand rauskommt, ist ein zähes Hobby.',
        'Chip und Briefkastenschlüssel dabei — du kommst rein und an deine Post.',
        'Ein kurzer Griff an den Schlüsselbund spart später peinliches Klingeln beim ganzen Haus.',
      ],
    },
    'opt-bike-lock-helmet': {
      title: 'Fahrradschloss, Licht & Helm bereit?',
      subtitle: 'Sicher losradeln und entspannt abstellen.',
      pastLabel: 'Fahrrad-Check erledigt',
      jokes: [
        'Ein gutes Schloss wiegt zwar ein Kilo, aber zu Fuß heimzulaufen nervt deutlich mehr.',
        'Licht gecheckt — damit dich im Feierabendverkehr niemand übersieht.',
        'Helm auf, Schloss dabei, Kette geschmiert — ab auf den Radweg!',
      ],
    },
    'opt-winter-gloves-reflector': {
      title: 'Mütze, Handschuhe & Reflektor eingepackt?',
      subtitle: 'Warm eingepackt und im Dunkeln gut sichtbar.',
      pastLabel: 'Winter-Extras eingepackt',
      jokes: [
        'Bei 2 °C ohne Handschuhe Nachrichten tippen verwandelt deine Finger in Eiszapfen.',
        'Im dunklen November macht ein kleiner Reflektor dich sofort sichtbar.',
        'Ohren warm, Hände warm — der Winter kann dir heute gar nichts.',
      ],
    },
    'opt-mosquito-fan-hat': {
      title: 'Mückenspray, Fächer & Sonnenhut dabei?',
      subtitle: 'Damit du heute Abend kein Gratis-Buffet wirst.',
      pastLabel: 'Sommer-Kit dabei',
      jokes: [
        'Mücken riechen ungeschützte Knöchel gefühlt über drei Biergärten hinweg.',
        'Ein kleiner Hut oder Fächer rettet dich in stickigen Bahnen ohne Klimaanlage.',
        'Sommer-Schutz eingepackt — jetzt darf die Sonne ruhig Vollgas geben.',
      ],
    },
    'opt-rain-boots-socks': {
      title: 'Wetterfeste Schuhe / Ersatzsocken dabei?',
      subtitle: 'Ein Tag in nassen Socken zieht sich wie acht Jahre.',
      pastLabel: 'Regenschuhe gecheckt',
      jokes: [
        'Stoff-Sneaker und deutsche Regenpfützen enden immer in nassem Bedauern.',
        'Trockene Ersatzsocken in der Tasche sind bei Schietwetter ein echtes Luxusgut.',
        'Füße trocken, Laune oben — selbst wenn der Himmel alles gibt.',
      ],
    },
    'opt-bag-swap-transfer': {
      title: 'Nach Taschenwechsel alles umgeräumt?',
      subtitle: 'Schlüssel, Karten und Kopfhörer nicht in der Tasche von gestern lassen.',
      pastLabel: 'Tascheninhalt umgeräumt',
      jokes: [
        'In der Tasche von gestern wohnen bestimmt noch deine Kopfhörer, eine Karte und drei Kassenbons.',
        'Taschenwechsel ohne Check ist die Hauptursache für mysteriös verschwundene Ausweise.',
        'Einmal komplett umgezogen — heute fehlt kein einziges Lieblingsteil.',
      ],
    },
    'opt-period-essentials': {
      title: 'Periodenprodukte in der Tasche?',
      subtitle: 'Entspannt unterwegs, wann immer du sie brauchst.',
      pastLabel: 'Periodenprodukte eingepackt',
      jokes: [
        'Wenn man sie braucht, ist garantiert kein Drogeriemarkt in Sicht — außer du checkst jetzt.',
        'Kurz im Seitenfach nachgesehen und den ganzen Tag null Stress.',
        'Vorrat aufgefüllt — auch super, um im Notfall jemand anderem auszuhelfen.',
      ],
    },
    'opt-hair-tie-comb': {
      title: 'Haargummi / kleine Bürste eingepackt?',
      subtitle: 'Ein Haargummi ist bei Wind oder Hitze plötzlich unbezahlbar.',
      pastLabel: 'Haargummi / Bürste dabei',
      jokes: [
        'Sobald Wind aufkommt oder du essen willst, ist ein Haargummi mehr wert als Gold.',
        'Haargummis verschwinden in ein geheimes Paralleluniversum — lieber kurz nachsehen.',
        'Kurz ans Handgelenk oder in die Tasche, und die Frisur bleibt entspannt.',
      ],
    },
    'opt-lipbalm-handcream': {
      title: 'Lippenbalsam, Handcreme & Mini-Necessaire dabei?',
      subtitle: 'Die kleinsten Teile, die beim Taschenwechsel als Erstes fehlen.',
      pastLabel: 'Pflege-Basics dabei',
      jokes: [
        'Trockene Heizungsluft wartet nur auf den Tag, an dem dein Lippenbalsam daheim liegt.',
        'Dieses kleine Duo macht jeden kalten Wind sofort halb so schlimm.',
        'Kurz eingesteckt — weiche Hände und entspannte Lippen den ganzen Tag.',
      ],
    },
    'opt-shoe-bandaid-tights': {
      title: 'Blasenpflaster / Ersatzstrumpfhose eingepackt?',
      subtitle: 'Rettung, wenn neue Schuhe plötzlich Krieg mit deinen Fersen führen.',
      pastLabel: 'Blasenpflaster / Ersatz dabei',
      jokes: [
        'Neue Schuhe sind die ersten 400 Meter bequem — bei Meter 401 beginnt der Schmerz.',
        'Eine Laufmasche zehn Minuten vor dem Termin? Heute grinst du nur entspannt.',
        'Zwei Blasenpflaster in der Tasche retten jeden Stadtbummel.',
      ],
    },
    'opt-hair-styler-unplugged': {
      title: 'Glätteisen / Lockenstab abgekühlt & ausgesteckt?',
      subtitle: 'Mach kurz ein Foto, damit dich kein Zweifel bis zur Arbeit verfolgt.',
      pastLabel: 'Glätteisen / Lockenstab ausgesteckt',
      jokes: [
        '„Hab ich das Glätteisen ausgemacht?“ hat schon ganze Arbeitstage im Kopf blockiert.',
        'Stecker gezogen, Platte kalt — einmal knipsen und den Kopf komplett abschalten.',
        'Dein Bad bleibt heute sicher, dein Kopf bleibt heute ruhig.',
      ],
    },
    'opt-night-safe-return': {
      title: 'Sicherer Heimweg geplant & kurz Bescheid gegeben?',
      subtitle: 'Schick mit einem Tipp einer Vertrauensperson Bescheid.',
      pastLabel: 'Heimweg-Check erledigt',
      jokes: [
        'Kurz klären, wann die letzte Bahn fährt, spart später langes Frieren an der Haltestelle.',
        'Ein kurzer Ping an eine vertraute Person, und du genießt den Abend noch entspannter.',
        'Plan für den Rückweg steht — jetzt ab ins Vergnügen.',
      ],
    },
    'opt-candle-incense': {
      title: 'Kerzen, Duftstäbchen & Diffuser aus?',
      subtitle: 'Genauso wichtig wie der Herd — keine offene Flamme zurücklassen.',
      pastLabel: 'Kerzen & Diffuser aus',
      jokes: [
        'Gemütliches Kerzenlicht soll nach deinem Aufbruch kein Actionfilm werden.',
        'Einmal pusten, kurz nachsehen — alle Dochte sind wirklich aus.',
        'Duftstäbchen verglüht, Kerze gelöscht, Wohnung in bester Ordnung.',
      ],
    },
    'opt-wet-laundry': {
      title: 'Liegt noch nasse Wäsche in der Maschine?',
      subtitle: 'Rette deine Sachen, bevor sie heute Abend muffig riechen.',
      pastLabel: 'Waschmaschine geleert',
      jokes: [
        'Nasse Wäsche nach zehn Stunden in der Trommel wiederfinden ist der traurigste Waschgang des Jahres.',
        'Aufhängen dauert drei Minuten — nochmal waschen dauert zwei Stunden.',
        'Kurz reingeschaut: Trommel leer, Shirts riechen nach Frühling statt nach Keller.',
      ],
    },
    'opt-counter-food': {
      title: 'Stehen noch verderbliche Lebensmittel draußen?',
      subtitle: 'Milch, Joghurt und Aufschnitt wieder sicher im Kühlschrank.',
      pastLabel: 'Lebensmittel verstaut',
      jokes: [
        'Offene Milch auf der Arbeitsplatte gründet bis heute Abend ein eigenes Käse-Start-up.',
        'Einmal die Küche abscannen — Butter bei 25 °C wird sonst zur Suppe.',
        'Alles Kühlpflichtige steht wieder kalt, Abendessen gerettet.',
      ],
    },
    'opt-earthquake-kit': {
      title: 'Notfall-Set (Taschenlampe, Wasser & Powerbank) griffbereit?',
      subtitle: 'Für Stromausfall oder Unwetter beruhigend zu wissen, wo alles liegt.',
      pastLabel: 'Notfall-Set gecheckt',
      jokes: [
        'Bei einem plötzlichen Stromausfall im Dunkeln die Taschenlampe zu suchen macht null Spaß.',
        'Powerbank geladen, Wasser frisch, Batterien drin — das Bundesamt für Bevölkerungsschutz wäre stolz.',
        'Hoffentlich bleibt die Box im Schrank, aber es schläft sich einfach ruhiger damit.',
      ],
    },
    'opt-bills-due': {
      title: 'Steht heute eine Rechnung, Überweisung oder Miete an?',
      subtitle: 'Erledige es rechtzeitig, bevor Mahngebühren anklopfen.',
      pastLabel: 'Fällige Zahlungen gecheckt',
      jokes: [
        'Schenk niemandem freiwillig 5 € Mahngebühr wegen eines vergessenen Tages.',
        'Kurz Banking gecheckt — Miete, Strom und offene Rechnungen sitzen.',
        'Zwei Minuten jetzt ersparen dir nächste Woche den unerfreulichen Brief im Kasten.',
      ],
    },
    'opt-parking-remote': {
      title: 'Garagenöffner / Parkchip dabei?',
      subtitle: 'Ohne Stau vor der Schranke direkt durchfahren.',
      pastLabel: 'Garagenöffner / Parkchip dabei',
      jokes: [
        'Vor der Tiefgaragen-Schranke stehen und hinter dir bildet sich eine hupende Schlange — nein danke.',
        'Handsender liegt griffbereit und die Batterie macht auch noch mit.',
        'Ein Klick, Tor geht auf, du gleitest wie ein Profi hinein.',
      ],
    },
    'opt-birthday-anniversary': {
      title: 'Hat heute jemand Geburtstag oder Jahrestag?',
      subtitle: 'Kein „Oh nein, es ist 23:52 Uhr!“-Herzrasen heute Abend.',
      pastLabel: 'Glückwünsche gecheckt',
      jokes: [
        'Verhindere heute den berüchtigten 23:52-Uhr-Adrenalinstoß.',
        'Lieber morgens entspannt gratulieren als nachts hektisch „Alles Gute nachträglich!“ tippen.',
        'Kurz in den Kalender geschaut — heute geht kein wichtiger Tag unter.',
      ],
    },
    'opt-holiday-cash-treats': {
      title: 'Kleine Scheine & Süßigkeiten für Festtagsbesuch bereit?',
      subtitle: 'Entspannt vorbereitet für Familienbesuch und Feiertage.',
      pastLabel: 'Festtags-Vorbereitungen bereit',
      jokes: [
        'Kleine Scheine und Süßes liegen bereit, bevor es zum ersten Mal klingelt.',
        'Kein hektischer Lauf zur Tankstelle, wenn der Besuch plötzlich früher ankommt.',
        'Alles vorbereitet — die Feiertagsstimmung kann ganz entspannt starten.',
      ],
    },
    'opt-event-gift-envelope': {
      title: 'Geschenk, Schmuck oder Umschlag eingepackt?',
      subtitle: 'Kurz checken, damit das Geschenk auch wirklich mitkommt.',
      pastLabel: 'Event-Geschenk eingepackt',
      jokes: [
        'Das schönste Geschenk bringt wenig, wenn es noch gemütlich auf deiner Kommode steht.',
        'Umschlag drin, Karte dabei — du kommst heute tiefenentspannt an.',
        'Einmal kurz gefühlt, und der Abend startet ohne peinliches „Ich bring’s dir morgen vorbei“.',
      ],
    },
    'opt-event-ticket-qr': {
      title: 'Konzert-, Event- oder Stadionticket als QR gespeichert?',
      subtitle: 'Offline sichern, bevor das Netz am Eingang zusammenbricht.',
      pastLabel: 'Event-Ticket gespeichert',
      jokes: [
        'Stadion- und Halleneingänge fressen Mobilfunkempfang zum Frühstück.',
        'Ticket in der Wallet oder als Screenshot? Dann winkt die Security dich direkt durch.',
        'Helligkeit hoch, QR bereit — die Show kann anfangen!',
      ],
    },
    'opt-exam-docs-id': {
      title: 'Prüfungszulassung / Amtsunterlagen & Ausweis dabei?',
      subtitle: 'Ein letzter Blick in die Mappe vor wichtigen Terminen.',
      pastLabel: 'Unterlagen & Ausweis bereit',
      jokes: [
        'Ausdruck und Ausweis stecken drin — heute schickt dich niemand wieder heim.',
        'Ordentlich abgeheftet in der Mappe — ein Anblick, bei dem jedes Amt strahlt.',
        'Alles vollständig, du kannst dich komplett auf deinen Termin konzentrieren.',
      ],
    },
    'opt-phone-silent-meeting': {
      title: 'Handy vor Meeting, Prüfung oder Kino lautlos?',
      subtitle: 'Damit kein Klingelton die ganze Ruhe sprengt.',
      pastLabel: 'Handy lautlos gestellt',
      jokes: [
        'Werde heute lieber nicht der ungeplante Hauptdarsteller wegen einer lauten WhatsApp-Gruppe.',
        'Kino-Trailer vorbei, Licht aus — dein Handy schweigt vorbildlich.',
        'Lautlos an, Vibration runter, maximale Entspannung im Raum.',
      ],
    },

    // === DYNAMIC WEATHER & SMART ALERTS (title/subtitle/pastLabel rendered via dynamic.*) ===
    'weather-rain-laundry': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Deine frisch gewaschene Wäsche braucht keinen kostenlosen zweiten Spülgang vom Himmel.',
        'Kurz reinholen spart dir nachher nasses Fluchen auf dem Balkon.',
        'Die Regenwolken haben deinen Wäscheständer schon genau im Visier.',
      ],
    },
    'weather-storm-plugs': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Erspar deinem Router und Fernseher heute das Gewitter-Roulette.',
        'Stecker ziehen und lose Balkonstühle sichern — dann darf es draußen ruhig krachen.',
        'Ein kleiner Handgriff schützt teure Elektronik vor spontanen Spannungsspitzen.',
      ],
    },
    'weather-freeze-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Ungeplantes Eiskunstlaufen auf dem Gehweg lassen wir heute lieber aus.',
        'Profilsohle an, Heizung auf Frostschutz — der Winter überrumpelt dich heute nicht.',
        'Kurz an Eiskratzer, Handschuhe und warme Schuhe denken, bevor es rausgeht.',
      ],
    },
    'weather-temp-swing': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Morgens Arktis, mittags Frühling, abends Kühlschrank — heute gewinnt nur der Zwiebellook.',
        'Eine leichte Jacke zum Drüberziehen rettet deinen kompletten Tag.',
        'Das Wetter kann sich heute nicht entscheiden — zum Glück bist du flexibel angezogen.',
      ],
    },
    'weather-heat-car': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Ein geparktes Auto wird in 20 Minuten zum Backofen — hol Powerbank, Medikamente und Parfüm raus.',
        'Kein Deo und kein Akku mag 55 °C hinter der Windschutzscheibe.',
        'Kurz den Innenraum scannen, bevor aus Schokolade im Handschuhfach Kakao wird.',
      ],
    },
    'weather-pollen-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Sag den ungeplanten Nies-Marathon heute ab — Allergietablette und Taschentücher einpacken.',
        'Birke und Gräser geben heute Vollgas, aber du bist schneller vorbereitet.',
        'Kurz Augentropfen oder Spray dabei, dann macht dir der Frühling keinen Strich durch den Tag.',
      ],
    },
    'smart-battery-low': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Unterwegs bei 4 % Akku noch das Deutschlandticket öffnen zu wollen ist purer Nervenkitzel.',
        'Schnapp dir Kabel oder Powerbank, bevor dein Bildschirm sich verabschiedet.',
        'Dein Handy ruft gerade leise nach Strom — gönn ihm ein Backup.',
      ],
    },
    'smart-sunset-approaching': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Damit du gleich nicht im Dunkeln nach dem Schlüsselloch tastest.',
        'Fahrradlicht, Schlüssel und Heimweg-Plan parat — die Dämmerung kommt schneller als gedacht.',
        'Kurz gecheckt, bevor die Sonne Feierabend macht.',
      ],
    },
    'smart-sunday-evening': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Erspar deinem verschlafenen Montags-Ich die einäugige Suche nach Socken und Schlüssel.',
        'Tasche schon gepackt, Wecker gestellt — der Montag verliert sofort die Hälfte seines Schreckens.',
        'Zwei Minuten Vorbereitung am Sonntag schenken dir morgen zehn Minuten extra Schlaf.',
      ],
    },
    'smart-month-end-bills': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Zehn Sekunden jetzt verhindern unnötige Mahngebühren-Spenden nächste Woche.',
        'Miete, Daueraufträge, offene Rechnungen — einmal kurz draufschauen und abhaken.',
        'Monatsende im Griff heißt: sauberer Start in den neuen Monat.',
      ],
    },
    'smart-late-night': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Lieg nachher nicht wach an der Decke starrend und frag dich, ob die Tür zu ist.',
        'Tür, Herd und Wecker abgehakt — jetzt gibt es grünes Licht fürs Kissen.',
        'Keine 1-Uhr-nachts-Kontrollrunde durch die Küche mehr nötig.',
      ],
    },
    'smart-stale-parking': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Wir haben uns deinen Parkplatz gemerkt — ein Tipp und die Karte führt dich hin.',
        'Sofortige Antwort auf „In welcher Seitenstraße hab ich gestern nochmal geparkt?“.',
        'Parkplatz sicher gespeichert, planlose Such-Spaziergänge sind gestrichen.',
      ],
    },
    'smart-tomorrow-rain': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Bewahre dein halb schlafendes Morgen-Ich vor der hektischen Schirm-Suche.',
        'Schuhe und Schirm jetzt an die Tür stellen — morgen früh klopfst du dir selbst auf die Schulter.',
        'Das Morgenwetter erwischt dich diesmal garantiert nicht kalt.',
      ],
    },
  },

  hiddenItemIds: ['opt-holiday-cash-treats'],

  weatherJokes: {
    rain: [
      'Nimm einen Schirm mit, sonst kommst du wie ein begossener Pudel heim.',
      'Deine Frisur überlebt diesen Regen ungefähr drei Minuten.',
      'Berühmte letzte Worte: „Sieht gar nicht nach Regen aus.“',
      'Schirm einpacken — ein Tag in nassen Socken zieht sich endlos.',
    ],
    'cold-evening': [
      'Lass dich von der Mittagssonne nicht täuschen — abends frierst du sonst an der Haltestelle.',
      'Alle aus dem „Mir wird nicht kalt“-Club betteln um 19 Uhr um eine Jacke.',
      'Heute Abend wird es richtig frisch — wirf dir eine Schicht in die Tasche.',
      'Jetzt noch mild, nachher bibbernd — dein Abend-Ich will Ärmel.',
    ],
    wind: [
      'Wenn ein Fenster offen bleibt, schmeißen deine Vorhänge heute eine Party.',
      'Draußen pfeift es ordentlich — Balkontür und Fenster fest zumachen.',
      'Der Wind heute hat große Pläne für eine komplette Neufassung deiner Frisur.',
      'Mach die Fenster dicht, bevor deine Wohnung zum Windkanal wird.',
    ],
    sun: [
      'Ohne Sonnenbrille kneifst du heute auf jedem Foto die Augen zusammen.',
      'Die Sonne meint es heute ernst — trink genug, bevor nachmittags der Kopf brummt.',
      'Sonne auf Vollgas heute — Brille und Wasser sind Pflichtprogramm.',
      'Pack Wasser und Sonnenbrille ein, sonst rennst du nur von Schatten zu Schatten.',
    ],
  },

  customFallbacks: [
    'Du hast das selbst aufgeschrieben — also ist es deinem Zukunfts-Ich wirklich wichtig.',
    'Überspring nicht deine eigene Regel, sonst ärgerst du dich nachher über dich selbst.',
    'Dein zukünftiges Ich schickt dir schon mal ein fettes Danke für diesen Haken.',
    'Drei Sekunden Check sparen drei Stunden „Moment mal …“-Grübelei.',
    'Einmal kurz hinschauen und dein Kopf bleibt den ganzen Tag entspannt.',
    'Abhaken und sofort mentalen Arbeitsspeicher freiräumen.',
  ],

  routineJokes: [
    '10-Sekunden-Check vorm Losstürmen: Tür, Herd, Schlüssel — damit du nicht zweimal läufst!',
    'Kurz scannen vor der Tür: Herd aus, Schlüssel klimpert, Portemonnaie steckt?',
    'Dein Zukunfts-Ich bittet freundlich: Jetzt abhaken, später entspannt bleiben.',
    'Letzter Aufruf vorm Treppenhaus! Tür, Herd und Tasche startklar?',
    'Fünf Sekunden jetzt halten Schlüsseldienst und Kopfkino heute komplett fern.',
  ],

  peaceQuips: (time, count) => [
    `Um ${time} Uhr hast du alle ${count} Checks festgehalten. Falls dein Kopf in 10 Minuten „Ist der Herd wirklich aus?“ flüstert, zeig ihm diesen Screen.`,
    `Alle ${count} Checks um ${time} Uhr versiegelt! Umdrehen im Treppenhaus ist heute offiziell gestrichen.`,
    `${count} Punkte um ${time} Uhr bestätigt. Spontane Gehweg-Panik hat heute Hausverbot.`,
    `Um ${time} Uhr ${count} Checks erledigt. Kein Schlüsseldienst, kein Drama — genieß deinen Tag.`,
  ],

  trollPools: {
    rain: [
      {
        title: 'Mama hätte es dir gesagt … 🌧️',
        body: 'Heute noch nichts abgehakt und draußen gießt es! „Zieh dir was Vernünftiges an und nimm den Schirm mit, sonst holst du dir was weg!“',
      },
      {
        title: 'Begossener-Pudel-Alarm ☔',
        body: 'Kein einziger Check heute, und der Himmel dreht gerade voll auf. Deine Frisur hält da draußen maximal 180 Sekunden!',
      },
      {
        title: 'Mutige Wetter-Wette 🌧️',
        body: '„Ach, das zieht bestimmt vorbei“ — sagten alle, die heute ohne Check losgerannt sind. Hoffentlich überleben deine Socken den Heimweg!',
      },
      {
        title: 'Schietwetter-Warnung 👀',
        body: 'Du bist ohne Check raus und draußen regnet es quer. Wenigstens sind die Fenster nach dem Stoßlüften zu … oder?',
      },
    ],
    'cold-evening': [
      {
        title: 'Mama ruft im Geiste an … 🧥',
        body: '„Kind, es wird heute Abend richtig frisch! Du bist doch nicht schon wieder zu dünn rausgegangen?“ — Heute noch keinen Check gemacht!',
      },
      {
        title: 'Haltestellen-Bibber-Warnung 🥶',
        body: 'Der Mittagssonne vertraut und die Jacke daheim gelassen? Um 19 Uhr verhandelst du an der Bushaltestelle mit dem Wind.',
      },
      {
        title: '„Mir ist nie kalt“-Club 🧣',
        body: 'Heute kein Check-in und heute Abend fallen die Temperaturen. Sag mir bitte, dass wenigstens ein Pulli im Rucksack liegt!',
      },
      {
        title: 'Abendkälte im Anmarsch ❄️',
        body: 'Morgens sah das Wetter noch harmlos aus — auf dem Heimweg wird es knackig. Morgen vorm Rausgehen kurz reinschauen!',
      },
    ],
    wind: [
      {
        title: 'Vorhang-Rave im Wohnzimmer 💨',
        body: 'Draußen fegen ordentliche Böen durch! Falls ein Fenster noch auf Kipp steht, fliegen daheim gerade alle Zettel vom Tisch.',
      },
      {
        title: 'Stoßlüften-Endgegner 🌪️',
        body: 'Heute nichts abgehakt und draußen herrscht Sturmfrisur-Wetter — sag bitte, dass die Balkontür wirklich eingerastet ist!',
      },
      {
        title: 'Windkanal-Check 👀💨',
        body: 'Ohne Check rausgestürmt, während draußen die Mülltonnen spazieren gehen. Hoffentlich hast du alle Fenster fest zu!',
      },
      {
        title: 'Balkon-Flugverbot 🪑💨',
        body: 'Starke Böen heute! Wenn noch Wäsche draußen hängt, lernen deine Socken gerade die Nachbarschaft kennen.',
      },
    ],
    sun: [
      {
        title: 'Kneifaugen-Foto-Alarm 🕶️',
        body: 'Draußen knallt die Sonne und du hast heute nichts gecheckt! Ohne Sonnenbrille siehst du heute überall aus, als würdest du Kleingedrucktes lesen.',
      },
      {
        title: 'Die Sonne macht Überstunden ☀️',
        body: 'Richtig warm heute! Wenn du ohne Wasserflasche los bist, meldet sich bis 16 Uhr garantiert der Durst-Brummkopf.',
      },
      {
        title: 'Schatten-Slalom aktiviert ☀️',
        body: 'Ohne Check losgezogen bei praller Sonne — gib wenigstens kurz Zeichen, dass du Sonnencreme und Wasser dabei hast!',
      },
      {
        title: 'Kopfbedeckung vergessen? 🧢',
        body: 'Die UV-Strahlung dreht heute richtig auf, und deine Checkliste wartet noch auf dich. Trink einen großen Schluck Wasser!',
      },
    ],
    inactive: [
      {
        title: 'Kein Umkehren im Treppenhaus 🚪',
        body: 'Heute noch gar keinen Haken gesetzt! Tür zu, Herd aus, Schlüssel eingesteckt — oder startet dein Kopf in zehn Minuten wieder das Quiz?',
      },
      {
        title: 'Lass den Schlüsseldienst in Ruhe 🔑',
        body: 'Du bist rausgeflitzt, ohne einen einzigen Punkt zu checken. Ein kurzer Blick jetzt schlägt den Marathon zurück zur Wohnung!',
      },
      {
        title: 'Feuerwehr lieber nur im TV 🔥',
        body: 'Sieht aus, als wärst du heute blind gestartet. Kurzer Check jetzt, bevor die „Hab ich den Herd ausgemacht?“-Spirale losgeht.',
      },
      {
        title: 'Dein Kopf fragt gleich nach 👀',
        body: 'Einmal kurz abhaken, bevor du mitten in der Bahn plötzlich über Türschloss und Bügeleisen grübelst!',
      },
    ],
  },

  sounds: {
    'door-lock': {
      label: 'Türschloss',
      shortLabel: 'Schloss',
      desc: 'Sattes Klick-Klack beim Zuschließen',
    },
    'stove-fire': {
      label: 'Herd-Zündung',
      shortLabel: 'Herd',
      desc: 'Gasherd-Funke & kurzes Flammenrauschen',
    },
    'cold-wind': {
      label: 'Kalter Wind',
      shortLabel: 'Wind',
      desc: 'Frische Winter-Windböe',
    },
    'car-beep': {
      label: 'Auto-Piep',
      shortLabel: 'Auto',
      desc: 'Knackiges Doppel-Piepen beim Abschließen',
    },
    'pill-shake': {
      label: 'Tablettendose',
      shortLabel: 'Medizin',
      desc: 'Kurzes doppeltes Rascheln der Dose',
    },
    'power-switch': {
      label: 'Lichtschalter',
      shortLabel: 'Schalter',
      desc: 'Deutliches mechanisches Schalter-Klicken',
    },
    'timer-ding': {
      label: 'Kurzzeitwecker',
      shortLabel: 'Wecker',
      desc: 'Klassisches warmes Küchenwecker-Ding',
    },
    'cat-meow': {
      label: 'Katzen-Miau',
      shortLabel: 'Miau',
      desc: 'Verspieltes kleines Erinnerungs-Miau',
    },
    'keys-jingle': {
      label: 'Schlüsselbund',
      shortLabel: 'Schlüssel',
      desc: 'Helles metallisches Schlüsselklimpern',
    },
    'door-knock': {
      label: 'Türklopfen',
      shortLabel: 'Klopfen',
      desc: 'Klassisches Klopf-Klopf an der Holztür',
    },
    'rain-drop': {
      label: 'Regenrauschen',
      shortLabel: 'Regen',
      desc: 'Echter fallender Regen draußen',
    },
    'dog-bark': {
      label: 'Hundebellen',
      shortLabel: 'Wuff',
      desc: 'Fröhliches kurzes „Wuff-Wuff!“',
    },
    'card-beep': {
      label: 'Karten-Piep',
      shortLabel: 'Karte',
      desc: 'Knackiger NFC- und Ticket-Piep',
    },
    'zipper-zip': {
      label: 'Reißverschluss',
      shortLabel: 'Zipper',
      desc: 'Sattes „Ratsch!“ beim Taschenschließen',
    },
    'perfume-spritz': {
      label: 'Parfüm-Sprühstoß',
      shortLabel: 'Spray',
      desc: 'Zweimal frisches „Pffft-Pffft!“',
    },
    'message-pop': {
      label: 'Nachricht-Plopp',
      shortLabel: 'Chat',
      desc: 'Knackiges „Plopp!“ wie beim Senden',
    },
    'cabin-chime': {
      label: 'Flugzeug-Gong',
      shortLabel: 'Kabine',
      desc: 'Klassisches „Ding-Dong!“ im Flieger',
    },
    'earbud-connect': {
      label: 'Kopfhörer-Ton',
      shortLabel: 'Audio',
      desc: 'Sanfter Bluetooth-Verbindungsklang',
    },
    'paper-stamp': {
      label: 'Stempel-Klick',
      shortLabel: 'Stempel',
      desc: 'Satter Behördenstempel auf Papier',
    },
    'bike-bell': {
      label: 'Fahrradklingel',
      shortLabel: 'Klingel',
      desc: 'Klassisches Messing-„Ring-Ring!“',
    },
    'coffee-pour': {
      label: 'Kaffee-Einschenken',
      shortLabel: 'Kaffee',
      desc: 'Heißer Kaffee oder Tee in die Tasse',
    },
    'sparkle-shing': {
      label: 'Glanz-Klang',
      shortLabel: 'Glanz',
      desc: 'Kristallklares „Bling!“ für den letzten Schliff',
    },
    'soft-chime': {
      label: 'Sanfter Klang',
      shortLabel: 'Klang',
      desc: 'Warmer, ruhiger Dreiklang',
    },
    lagoon: {
      label: 'Lagune',
      shortLabel: 'Lagune',
      desc: 'Ein Tropfen plumpst sanft ins Wasser',
    },
    sunset: {
      label: 'Abendrot',
      shortLabel: 'Abendrot',
      desc: 'Ein warmer, hohler Klopfton auf Holz',
    },
    aurora: {
      label: 'Polarlicht',
      shortLabel: 'Polarlicht',
      desc: 'Ein zarter Kristallklang, der langsam verklingt',
    },
    blossom: {
      label: 'Kirschblüte',
      shortLabel: 'Blüte',
      desc: 'Ein leises Rascheln und das zarte Klingen von Porzellan',
    },
    forest: {
      label: 'Kiefernwald',
      shortLabel: 'Wald',
      desc: 'Ein Zweig knackt zwischen raschelnden Kiefernnadeln',
    },
    harbor: {
      label: 'Blaue Stunde',
      shortLabel: 'Abendblau',
      desc: 'Eine Bojenglocke über dem sanften Rauschen der Wellen',
    },
    dunes: {
      label: 'Dünen',
      shortLabel: 'Dünen',
      desc: 'Feiner Sand rieselt im Wind',
    },
    neon: {
      label: 'Neonstadt',
      shortLabel: 'Neon',
      desc: 'Ein kurzes elektronisches Surren, das rasch tiefer wird',
    },
    lavender: {
      label: 'Lavendel',
      shortLabel: 'Lavendel',
      desc: 'Ein Korken löst sich mit einem leisen Plopp aus einem Fläschchen',
    },
    reef: {
      label: 'Korallenriff',
      shortLabel: 'Riff',
      desc: 'Kleine Luftblasen steigen im Wasser auf',
    },
    alpine: {
      label: 'Schneegipfel',
      shortLabel: 'Gipfel',
      desc: 'Frischer Schnee knirscht unter einem Schritt',
    },
    cappadocia: {
      label: 'Kappadokien',
      shortLabel: 'Kappadokien',
      desc: 'Das tiefe Rauschen des Brenners eines Heißluftballons',
    },
    silent: {
      label: 'Lautlos',
      shortLabel: 'Stumm',
      desc: 'Nur visuell & Vibration',
    },
  },

  dynamic: {
    rainUmbrella: (pct) => ({
      title: 'Regenschirm eingepackt?',
      subtitle: `Heute ${pct} % Regenwahrscheinlichkeit`,
      pastLabel: 'Regenschirm eingepackt',
    }),
    rainLaundry: (pct) => ({
      title: 'Wäsche vom Balkon reingeholt?',
      subtitle: `${pct} % Regen erwartet`,
      pastLabel: 'Balkonwäsche reingeholt',
    }),
    stormPlugs: () => ({
      title: 'Gewitter im Anmarsch — Stecker & Balkon gesichert?',
      subtitle: 'Gewitterwarnung für heute',
      pastLabel: 'Zuhause gewittersicher gemacht',
    }),
    freezeAlert: (tempStr, isSnow) => ({
      title: `Frostwarnung (${tempStr}) — Stiefel, Heizung & Leitungen okay?`,
      subtitle: isSnow ? `Schnee / Frost (${tempStr})` : `Frostig kalt (${tempStr})`,
      pastLabel: 'Frost-Vorsorge gecheckt',
    }),
    tempSwing: (deltaStr, maxStr, minStr) => ({
      title: `${deltaStr} Temperatursprung heute — Zwiebellook an?`,
      subtitle: `${maxStr} → ${minStr}`,
      pastLabel: 'Im Zwiebellook angezogen',
    }),
    coldJacket: (minStr) => ({
      title: 'Jacke oder Pulli dabei?',
      subtitle: `Abends runter auf ${minStr}`,
      pastLabel: 'Jacke mitgenommen',
    }),
    strongWind: (windStr) => ({
      title: 'Sind alle Fenster fest zu?',
      subtitle: `Starker Wind (${windStr})`,
      pastLabel: 'Fenster gegen Wind gecheckt',
    }),
    strongSun: (maxStr) => ({
      title: 'Sonnenbrille & Wasser dabei?',
      subtitle: `Starke Sonne (${maxStr})`,
      pastLabel: 'Sonnenbrille & Wasser dabei',
    }),
    heatCar: (maxStr, uv) => ({
      title: 'Keine Powerbank, Medikamente oder Parfüm im heißen Auto lassen!',
      subtitle: `${maxStr} Hitze · UV ${uv}`,
      pastLabel: 'Hitzeempfindliche Sachen gesichert',
    }),
    pollenAlert: (aqi) => ({
      title: 'Starker Pollenflug / Staub — Allergiemittel oder Maske dabei?',
      subtitle: typeof aqi === 'number' ? `AQI ${aqi}` : 'Starker Pollenflug',
      pastLabel: 'Pollen- & Allergieschutz bereit',
    }),
    batteryLow: (pct) => ({
      title: `Handyakku bei ${pct} % — Powerbank oder Kabel dabei?`,
      subtitle: `Live-Akku ${pct} %`,
      pastLabel: 'Powerbank / Ladekabel eingepackt',
    }),
    sunsetApproaching: (hhmm) => ({
      title: `Sonnenuntergang um ${hhmm} Uhr — Schlüssel, Licht & Rückweg klar?`,
      subtitle: `Sonnenuntergang ${hhmm} Uhr`,
      pastLabel: 'Abend-Check erledigt',
    }),
    sundayEvening: () => ({
      title: 'Morgen ist Montag — Wecker, Outfit & Tasche startklar?',
      subtitle: 'Sonntagabend-Schutzschild',
      pastLabel: 'Montags-Vorbereitung erledigt',
    }),
    monthEndBills: () => ({
      title: 'Monatsende — steht noch eine Rechnung oder Miete an?',
      subtitle: 'Monatsende-Zahlungsradar',
      pastLabel: 'Monatsende-Zahlungen gecheckt',
    }),
    lateNight: () => ({
      title: 'Schon spät — Tür, Herd & Wecker alle gecheckt?',
      subtitle: 'Spätabend-Sicherheitscheck',
      pastLabel: 'Abend-Sicherheitscheck erledigt',
    }),
    staleParking: (ageLabel) => ({
      title: `Du hast ${ageLabel} geparkt — steht das Auto noch dort?`,
      subtitle: 'Gespeicherter Parkplatz',
      pastLabel: 'Parkplatz bestätigt',
    }),
    tomorrowWeather: (pct, rainFocus, minStr) => ({
      title: rainFocus
        ? `Morgen früh ${pct} % Regen — stell Schirm & Schuhe jetzt schon bereit!`
        : `Morgen früh ${minStr} — leg Mantel & Handschuhe heute schon raus!`,
      subtitle: rainFocus ? `Morgen ${pct} % Regen` : `Morgen früh ${minStr}`,
      pastLabel: 'Sachen für morgen bereitgelegt',
    }),
    weatherCodes: {
      storm: 'Gewitter',
      snow: 'Schnee',
      rain: 'Regen',
      clear: 'Klar',
      partlyCloudy: 'Leicht bewölkt',
      foggy: 'Neblig',
      mild: 'Mild',
    },
    compactHints: {
      calm: (t) => `☀️ ${t} • Ruhiges Wetter`,
      rain: (p) => `🌧️ ${p} % Regen • Schirm`,
      cold: (t) => `🧥 Abends ${t} • Jacke`,
      wind: (w) => `💨 ${w} Wind • Fenster`,
      sun: (t) => `🕶️ ${t} • Sonnenbrille`,
      storm: '⛈️ Gewitter • Stecker',
      freeze: (t) => `🥶 ${t} • Frostwarnung`,
      tempSwing: (d) => `🧅 ${d} Sprung • Zwiebellook`,
      pollen: '🌾 Pollenflug • Allergie',
    },
    quickMessages: (greet) => [
      {
        id: 'left-safe',
        label: '🚪 Bin los',
        text: greet
          ? `${greet}ich bin gerade los! Alles abgeschlossen und gecheckt ✓`
          : 'Ich bin gerade los! Alles abgeschlossen und gecheckt ✓',
      },
      {
        id: 'arrived-safe',
        label: '✅ Gut angekommen',
        text: greet
          ? `${greet}ich bin gut angekommen! Alles bestens ✓`
          : 'Ich bin gut angekommen! Alles bestens ✓',
      },
      {
        id: 'on-my-way',
        label: '🚗 Unterwegs',
        text: greet
          ? `${greet}ich bin auf dem Weg, bis gleich!`
          : 'Ich bin auf dem Weg, bis gleich!',
      },
      {
        id: 'checked-home',
        label: '🔐 Wohnung dicht',
        text: greet
          ? `${greet}Tür zu, Herd aus, Schlüssel steckt — ich geh jetzt los!`
          : 'Tür zu, Herd aus, Schlüssel steckt — ich geh jetzt los!',
      },
    ],
    medReminderBadge: {
      hourly: (h) => `Alle ${h} Std.`,
      off: 'Aus',
    },
    medReminderCopy: (note) => [
      {
        title: `Zeit für ${note}! 💊`,
        body: 'Kurz ein Schluck Wasser, einmal abhaken — null „Hab ich’s schon genommen?“-Rätsel.',
      },
      {
        title: `Kurze Erinnerung: ${note} ⏰`,
        body: 'Lieber direkt nehmen, statt erst drei Stunden später dran zu denken.',
      },
      {
        title: `Denk an ${note} 💧`,
        body: 'Zwei Sekunden jetzt sorgen für einen komplett entspannten Tag.',
      },
    ],
    geofenceCopy: (tone, checked, time, checkedCount, totalCount) => {
      const when = time ? `um ${time} Uhr` : 'gerade eben';
      if (checked) {
        if (tone === 'calm') {
          return {
            title: 'Alles sicher ✓',
            body: `Du hast ${when} alle Checks (${checkedCount}/${totalCount}) abgehakt.`,
          };
        }
        return {
          title: 'Kein Grund umzudrehen ✨',
          body: `Du hast ${when} alle ${checkedCount}/${totalCount} Checks gesichert. Genieß deinen Tag!`,
        };
      }
      if (tone === 'troll') {
        return {
          title: 'Damit du nicht umdrehen musst … 👀',
          body: 'Du bist losgegangen, ohne einen einzigen Punkt abzuhaken! Tür zu, Herd aus — wirklich sicher?',
        };
      }
      if (tone === 'calm') {
        return {
          title: 'Zuhause verlassen — alles sicher?',
          body: 'Deine Checkliste ist noch offen. Willst du kurz einen Blick drauf werfen?',
        };
      }
      return {
        title: 'Gerade losgegangen — kurzer Check! 🚪',
        body: 'Du hast deine Liste heute noch nicht abgehakt — 5 Sekunden für einen freien Kopf.',
      };
    },
    worryReport: {
      ranks: {
        rookie: 'Check-Neuling 🌱',
        cautious: 'Umsichtiger Profi 🧭',
        master: 'Sorgen-Bezwinger 🛡️',
        zen: 'Kopf-frei-Legende ✨',
      },
      subtitleZero: 'Schließ deinen ersten Aufbruch ab, um dein Sorgen-Zeugnis freizuschalten.',
      subtitleActive: (c) =>
        c === 1
          ? 'Du hast 1 Sorge vorm Losgehen aus dem Kopf geräumt.'
          : `Du hast insgesamt ${c} Sorgen vorm Losgehen aus dem Kopf geräumt.`,
      highlightPhoto: (title, c) => `Am häufigsten fotografiert: ${title} (${c}×)`,
      highlightParking: (c) =>
        c === 1
          ? '1× deinen Parkplatz automatisch per GPS gespeichert 🅿️'
          : `${c}× deinen Parkplatz automatisch per GPS gespeichert 🅿️`,
      highlightStreak: (d) =>
        d === 1
          ? '1 Tag in Folge entspannt gestartet 🔥'
          : `${d} Tage in Folge entspannt gestartet 🔥`,
      highlightDefault: 'Jeder Haken stoppt unterwegs ein „Moment mal …“.',
    },
    parkingAge: {
      earlier: 'vorhin',
      yesterday: (hhmm) => `gestern um ${hhmm} Uhr`,
      hoursAgo: (h, hhmm) => `vor ${h} Std. (${hhmm} Uhr)`,
    },
    misc: {
      allDoneLabel: 'Alle Sorgen abgehakt ✓',
      rushBanner: (c) => `Eil-Modus · Nur wichtige Checks (${c})`,
      showAll: 'Alle zeigen',
      countdownDone: 'Fertig!',
      countdownLeft: 'übrig',
      setTimer: 'Timer stellen',
      setHourlyReminder: 'Stündlich erinnern',
      sendQuickText: 'Schnellnachricht',
      openMap: 'In Karte öffnen ↗',
      savingParkingGps: 'Parkplatz-GPS wird gespeichert …',
      locationDeniedRetry: 'Standortzugriff nötig · Erneut versuchen',
      locationErrorRetry: 'GPS fehlgeschlagen · Erneut versuchen',
      customDefaultSubtitle: 'Ein kurzer Blick für ein gutes Gefühl.',
      customOptionalSubtitle: 'Dein persönlicher Zusatz-Check.',
      radarActive: (r) => `● Aktiv · ${r} m`,
      radarOff: '○ Aus',
      homeRadarEyebrow: 'ZUHAUSE-RADAR',
      photoProofEyebrow: 'FOTOBEWEIS',
      photosSaved: (c) => (c === 1 ? '1 Foto gespeichert' : `${c} Fotos gespeichert`),
      temperatureUnitLabel: 'Temperatureinheit',
      worryReportTitle: 'SORGEN-ZEUGNIS',
      worryReportChecked: 'Abgehakte Sorgen',
      worryReportPhotos: 'Fotobeweise',
      worryReportParking: 'Park-Pins',
    },
  },
};
