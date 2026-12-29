import type { LocalePack } from '../localeCatalogTypes.ts';

export const IT_LOCALE_PACK: LocalePack = {
  ui: {
    appName: 'Sei sicuro?',
    appTagline: 'Un controllo prima di uscire',
    tabs: {
      home: 'Home',
      history: 'Cronologia',
      staySafe: 'Al sicuro',
      profile: 'Profilo',
    },
    onboarding: {
      step1Title: 'Un controllo veloce prima di uscire cambia tutta la giornata.',
      step1Body:
        'Porta, gas, moka, clima, chiavi, portafoglio... Conferma tutto con un tocco prima di scendere, invece di farti venire il dubbio in ascensore.',
      step2Title: 'Quando torna il dubbio, controlli e respiri.',
      step2Body:
        'Ogni controllo viene salvato con l’orario esatto — e se vuoi una foto come prova — solo sul tuo telefono. Nessun account, nessun cloud.',
      step2NameLabel: 'Come vuoi che ti chiamiamo? (Facoltativo)',
      step2NamePlaceholder: 'Es. Marco, Giulia...',
      step3Title: 'Scegli i tuoi controlli quotidiani',
      step3Body:
        'Lascia attivi solo i pensieri che ti riguardano davvero. Puoi personalizzare la lista e creare nuovi scenari quando vuoi.',
      next: 'Avanti',
      back: 'Indietro',
      skip: 'Salta',
      startUsing: 'Iniziamo',
      privacyNote:
        'Cronologia e foto restano sul tuo dispositivo. Per il meteo inviamo solo una posizione approssimativa.',
    },
    home: {
      greetingNamed: (name) => `Ciao ${name}, controlliamo prima di uscire?`,
      greetingDefault: 'Ultimo controllo prima di uscire',
      subtitleCalm: 'Un piccolo gesto adesso, tanta leggerezza per tutto il giorno.',
      subtitleFriendly:
        'Così non ti blocchi in ascensore chiedendoti se hai spento il gas.',
      subtitleTroll:
        'Dieci secondi ora ti evitano il fabbro di domenica e i vigili del fuoco!',
      progressLabel: (done, total) => `${done} di ${total} controllati`,
      readyButton: 'Sì, tutto pronto!',
      readyHint: (remaining) =>
        remaining === 1 ? 'Manca 1 controllo' : `Mancano ${remaining} controlli`,
      addItem: 'Aggiungi controllo',
      manageScenarios: 'Scenari',
      addPhoto: 'Prova',
      photoAdded: 'Foto',
      criticalBadge: 'Critico',
      peaceTitle: 'Testa leggera, tutto confermato.',
      peaceSubtitleCalm: (time, count) =>
        count === 1
          ? `Alle ${time} hai confermato il tuo controllo. Buona giornata.`
          : `Alle ${time} hai confermato tutti e ${count} i controlli. Goditi la giornata.`,
      peaceSubtitleFriendly: (time, count) =>
        `Alle ${time} hai sigillato ${count} ${count === 1 ? 'controllo' : 'controlli'}. Ritorno in ascensore ufficialmente annullato per oggi!`,
      peaceSubtitleTroll: (time, count) =>
        `Campione! Alle ${time} hai spuntato ${count} ${count === 1 ? 'voce' : 'voci'} — se tra dieci minuti il cervello dubita, sbattigli in faccia questa schermata!`,
      peaceQuote: '“Le belle giornate iniziano chiudendo la porta senza pensieri.”',
      startNewDeparture: 'Nuova uscita',
      viewHistory: 'Vedi cronologia',
      checkedAt: (time) => `${time}`,
      emptyScenario:
        'Nessun controllo attivo in questo scenario. Aggiungine uno qui sotto.',
      photoChoiceTitle: 'Prova fotografica',
      photoChoiceBody:
        'Allega una foto veloce per zittire sul nascere ogni dubbio più tardi.',
      takePhoto: 'Scatta foto',
      pickGallery: 'Scegli dalla galleria',
      removePhoto: 'Rimuovi foto',
      viewPhoto: 'Apri foto',
      cancel: 'Annulla',
      cameraDeniedTitle: 'Serve il permesso fotocamera',
      cameraDeniedBody:
        'Abilita l’accesso alla fotocamera nelle impostazioni del telefono per scattare le prove fotografiche.',
      editItem: 'Modifica',
      checkAll: 'Spunta i non critici',
      missingTitle: 'Aspetta un attimo!',
      missingBody: 'Stai davvero scappando fuori senza guardare questi?',
      missingBack: 'Ok, torno a controllare',
      missingSave: 'Mi fido della sorte, salva',
      partialTitle: 'Salvato con qualche vuoto.',
      partialBody: (time, done, missed) =>
        `Alle ${time} hai spuntato ${done} ${done === 1 ? 'controllo' : 'controlli'}. Saltati: ${missed}`,
      missedLabel: (missed) => `Non controllati: ${missed}`,
      photoFailedTitle: 'Foto non salvata',
      photoFailedBody: 'Non è stato possibile salvare la foto. Riprova.',
      storageErrorTitle: 'Impossibile leggere i dati salvati',
      storageRecovered:
        'Il vecchio archivio è stato messo al sicuro in backup; l’app è ripartita da zero.',
      storageUnreadable:
        'Il vecchio archivio è al sicuro; le modifiche di questa sessione non verranno salvate. Riapri l’app.',
      doneEditing: 'Fatto',
    },
    celebration: {
      badge: 'Tutto sotto controllo',
      title: 'Perfetto!',
      subtitleCalm:
        'Esci con calma e sicurezza. La tua cronologia con orario è sempre qui.',
      subtitleFriendly:
        'Tutto chiuso, tutto spento! Se tra 10 minuti ti viene il dubbio, guarda questa schermata.',
      subtitleTroll:
        'Sigillato! Oggi il fabbro resta disoccupato e la moka riposa — vai senza girarti indietro.',
      itemsConfirmed: (count) =>
        count === 1
          ? '1 controllo salvato con orario'
          : `${count} controlli salvati con orario`,
      cta: 'Si esce!',
      footer: 'Ti aspetta una gran bella giornata ♡',
    },
    history: {
      title: 'Cronologia',
      subtitle: 'Torna qui quando parte il tarlo del dubbio. Le tue prove sono tutte qui.',
      today: 'Oggi',
      yesterday: 'Ieri',
      checksCount: (count) => (count === 1 ? '1 controllo' : `${count} controlli`),
      allScenarios: 'Tutti',
      proofTag: 'Con foto',
      emptyTitle: 'Ancora nessuna prova',
      emptyBody:
        'Registra la tua prima uscita: alla prossima crisi da “ho chiuso il gas?”, questa pagina sarà il tuo alibi di ferro.',
      quote: 'Piccoli controlli, grande leggerezza.',
      completedAt: (time) => `Uscita alle ${time}`,
    },
    staySafe: {
      title: 'Al sicuro',
      subtitle: 'Radar di casa, promemoria gentili e ultime prove fotografiche.',
      statusSafe: 'Ultima uscita confermata',
      statusSafeBody: (time) =>
        `Tutti i controlli sono stati registrati alle ${time}. Stai tranquillo.`,
      statusPending: 'Nessuna uscita registrata adesso',
      statusPendingBody:
        'Dai un’occhiata alla lista nella Home prima di chiudere la porta.',
      radarTitle: 'Radar di casa (Posizione)',
      radarDesc:
        'Ti avvisa con garbo se ti allontani da casa senza aver controllato, oppure ti rassicura se l’hai appena fatto. Al rientro azzera la lista.',
      radarActive: 'Attivo',
      radarInactive: 'Spento',
      setCurrentLocation: 'Imposta qui come Casa',
      updateLocation: 'Aggiorna posizione di casa',
      locationSaved: (lat, lng) => `Casa salvata (${lat}, ${lng})`,
      locationNotSet: 'Posizione di casa non ancora impostata',
      radiusLabel: (meters) => `Raggio avviso: ${meters} m`,
      simulateExit: 'Simula uscita da casa',
      simulateEnter: 'Simula rientro a casa',
      simulateHint:
        'Sulle build native funziona in automatico in background. Usa questi pulsanti per provarlo subito su Expo Go o Web.',
      lastRadarEvent: (kind, time, outcome) =>
        `Ultimo evento radar (${time}): ${kind === 'exit' ? 'Uscita da casa' : 'Rientro a casa'} — ${outcome}`,
      outcomeReminded: 'Promemoria inviato',
      outcomeReassured: 'Conferma di tranquillità inviata',
      outcomeReset: 'Lista azzerata per la prossima uscita',
      locationDeniedTitle: 'Serve il permesso posizione',
      locationFailedBody:
        'Impossibile avviare il monitoraggio posizione. Controlla il GPS e riprova.',
      radarOffTitle: 'Radar di casa spento',
      radarOffBody:
        'Il monitoraggio non è attivo. Consenti la posizione in background e riattiva il radar.',
      locationDeniedBody:
        'Ci serve l’accesso alla posizione per salvare la tua zona di casa e avvisarti quando esci.',
      routinesTitle: 'Routine programmate',
      routinesDesc:
        'Ricevi un promemoria locale nei giorni e agli orari in cui esci di solito.',
      addRoutine: 'Nuova routine',
      noRoutines: 'Nessun promemoria programmato.',
      everyDay: 'Ogni giorno',
      weekdaysLabel: 'Lun–Ven',
      weekendsLabel: 'Weekend',
      recentProofsTitle: 'Ultime prove fotografiche',
      recentProofsDesc:
        'Uno sguardo veloce alle ultime foto di fornelli, porta e controlli critici.',
      noProofs:
        'Ancora nessuna foto. Tocca l’icona fotocamera su un controllo nella Home per aggiungerla.',
      bannerDismiss: 'Capito',
      notifDeniedTitle: 'Servono le notifiche',
      notifDeniedBody:
        'Consenti le notifiche nelle impostazioni del dispositivo per ricevere i promemoria.',
      segWidget: 'Widget',
      segAuto: 'Automazioni',
      segWeatherProof: 'Meteo & Prove',
      testToolsToggle: 'Strumenti test',
    },
    profile: {
      title: 'Profilo',
      subtitle: 'Statistiche di serenità, aspetto e privacy sul dispositivo.',
      statsTitle: 'Le tue statistiche',
      statDepartures: 'Uscite serene',
      statChecks: 'Controlli totali',
      statStreak: 'Serie giorni',
      statPhotos: 'Foto prova',
      streakUnit: 'giorni',
      appearanceSection: 'Aspetto e lingua',
      themeLabel: 'Tema',
      themeLight: 'Chiaro',
      themeDark: 'Scuro',
      themeSystem: 'Sistema',
      languageLabel: 'Lingua dell’app',
      toneSection: 'Tono di messaggi e notifiche',
      toneCalm: 'Calmo e rassicurante',
      toneCalmShort: 'Calmo',
      toneCalmDesc: 'Messaggi essenziali, pacati e zero stress.',
      toneFriendly: 'Amichevole e ironico',
      toneFriendlyShort: 'Ironico',
      toneFriendlyDesc:
        'Battute leggere di vita quotidiana sotto ogni voce e nei promemoria.',
      toneTroll: 'Super ironico e modalità Mamma',
      toneTrollShort: 'Modalità Troll',
      toneTrollDesc:
        'Pungente e divertente, tipo “prendi l’ombrello o torni come un piccione fradicio”.',
      soundSection: 'Suono notifiche (Tocca per provare)',
      soundSectionHint:
        'Tocca un suono per ascoltarlo subito e sceglierlo per i tuoi promemoria.',
      itemCheckSoundsLabel: 'Effetti sonori intelligenti sui controlli',
      itemCheckSoundsDesc:
        'Riproduce gas, vento, bip auto, pillole, interruttore e scatto della serratura.',
      privacySection: 'Privacy e pulizia foto',
      photoRetentionLabel: 'Conserva le foto prova per',
      retention7: '7 giorni',
      retention30: '30 giorni',
      retentionNever: 'Per sempre',
      localOnlyBadge: '100% sul tuo dispositivo',
      localOnlyDesc:
        'I dati e le foto sono salvati su questo dispositivo. Decidi tu con chi condividere il backup.',
      nameLabel: 'Il tuo nome',
      namePlaceholder: 'Scrivi il tuo nome (facoltativo)',
      saveName: 'Salva',
      replayOnboarding: 'Rivedi la guida iniziale',
      clearHistory: 'Cancella cronologia e foto',
      clearHistoryConfirmTitle: 'Cancellare tutta la cronologia?',
      clearHistoryConfirmBody:
        'Tutte le uscite passate e le foto prova verranno eliminate definitivamente. Le tue liste restano intatte.',
      confirmDelete: 'Sì, cancella tutto',
      cancel: 'Annulla',
      footerNote: 'Sei sicuro? v1.0 • Meno ansia, più vita ♡',
    },
    modals: {
      newItemTitle: 'Nuovo controllo',
      editItemTitle: 'Modifica controllo',
      itemTitleLabel: 'Domanda di controllo',
      itemTitlePlaceholder: 'Es. Hai staccato il ferro da stiro?',
      itemSubtitleLabel: 'Breve nota rassicurante',
      itemSubtitlePlaceholder: 'Es. Un’occhiata veloce e sei a posto.',
      itemPastLabel: 'Etichetta nella cronologia',
      itemPastPlaceholder: 'Es. Ferro da stiro staccato',
      criticalToggle: 'Controllo critico (evidenzia foto prova)',
      criticalToggleDesc:
        'Mette in evidenza il tasto rapido per la foto prova su questa voce.',
      iconLabel: 'Scegli icona',
      save: 'Salva',
      delete: 'Elimina',
      cancel: 'Annulla',
      scenariosTitle: 'Scenari di uscita',
      newScenarioPlaceholder: 'Nome scenario (es. Palestra, Casa al mare)',
      addScenario: 'Aggiungi scenario',
      activeTag: 'Attivo',
      builtInTag: 'Predefinito',
      newRoutineTitle: 'Nuova routine di promemoria',
      routineLabelInput: 'Titolo promemoria',
      routineLabelPlaceholder: 'Es. Uscita mattutina per il lavoro',
      routineTimeLabel: 'Orario',
      routineDaysLabel: 'Giorni',
      routineScenarioLabel: 'Scenario collegato',
      photoProofTitle: 'Prova fotografica',
      close: 'Chiudi',
    },
    weather: {
      smartTag: 'Meteo smart',
      cardTitle: 'Suggerimenti meteo intelligenti',
      cardSubtitle: 'Ci pensa prima di te (Open-Meteo)',
      cardDesc:
        'Controlla pioggia, calo serale, vento e sole nella tua zona per aggiungere automaticamente i controlli giusti. Gratis e senza chiavi API.',
      eveningTemp: (temp) => `Stasera ${temp}°C`,
      rainChance: (pct) => `Pioggia ${pct}%`,
      refreshBtn: 'Aggiorna meteo',
      refreshing: 'Aggiornamento...',
      calmDayHint: 'Meteo tranquillo oggi — nessun controllo extra necessario.',
      simulatedBadge: 'Scenario test',
      liveBadge: 'Live • Open-Meteo',
      testLabel: 'Prova subito i suggerimenti meteo:',
      simRain: '🌧️ Pioggia',
      simCold: '🧥 8°C Stasera',
      simWind: '💨 Vento',
      simSun: '☀️ Sole',
      simFreeze: '🥶 Gelo',
      simStorm: '⛈️ Temporale',
      simTempSwing: '🧅 Sbalzo termico',
      simPollen: '🌾 Polline / Polvere',
      badgeLabel: 'Meteo',
      backToLive: 'Torna al live',
      dismissSuggestion: 'Nascondi per oggi',
      restoreDismissed: 'Mostra suggerimenti nascosti',
    },
    smartAlerts: {
      cardTitle: 'Avvisi smart in tempo reale',
      cardSubtitle: 'Batteria, tramonto, domenica sera, scadenze e parcheggio',
      badgeLabel: 'Smart',
      liveOnPhone: 'Attivo sul telefono',
      activeUnit: 'attivi',
      calmHint:
        'Tutto calmo adesso — gli avvisi smart compaiono da soli quando serve.',
      previewToggle: 'Prova gli avvisi smart',
      simBattery: '🔋 Batteria bassa',
      simSunset: '🌆 Tramonto',
      simSunday: '📅 Domenica sera',
      simMonthEnd: '💸 Fine mese',
      simLateNight: '🌙 Notte fonda',
      simStaleParking: '🅿️ Parcheggio di ieri',
      simTomorrowRain: '🥾 Pioggia domani',
      moreAlertsBtn: (count) =>
        count === 1 ? '+1 altro avviso live' : `+${count} altri avvisi live`,
      hideExtraBtn: 'Nascondi avvisi extra',
    },
    backup: {
      sectionTitle: 'BACKUP LOCALE DEI DATI',
      desc: 'Esporta scenari, controlli personalizzati e cronologia in JSON, oppure ripristina su un altro telefono.',
      exportBtn: 'Esporta backup',
      importBtn: 'Ripristina backup',
      exportModalTitle: 'Dati backup (JSON)',
      copyBtn: 'Copia',
      copiedMsg: 'Backup copiato negli appunti ✓',
      shareBtn: 'Condividi / Salva',
      importModalTitle: 'Ripristina da backup',
      importPlaceholder: 'Incolla qui il testo JSON esportato in precedenza...',
      restoreBtn: 'Ripristina',
      restoreSuccess: (scenarios, sessions) =>
        `Ripristinati ${scenarios} ${scenarios === 1 ? 'scenario' : 'scenari'} e ${sessions} ${sessions === 1 ? 'controllo passato' : 'controlli passati'} ✓`,
      errorEmpty: 'Incolla prima il testo JSON del backup.',
      errorInvalidJson:
        'JSON non valido — assicurati di aver copiato tutto il testo.',
      errorInvalidSchema: 'Questo file non è un backup valido di “Sei sicuro?”.',
    },
    widget: {
      cardTitle: 'Widget Schermata di Blocco e Home',
      cardSubtitle: 'Tranquillità in mezzo secondo senza nemmeno aprire l’app',
      badgeNative: 'Nativo attivo',
      badgeLivePreview: 'Anteprima live',
      tabLockScreen: 'Schermata blocco',
      tabHomeScreen: 'Schermata Home',
      instantReliefTitle: 'Pace mentale a colpo d’occhio',
      instantReliefDesc:
        'Appena completi i controlli di uscita, i widget si aggiornano da soli mostrando subito l’orario confermato.',
      showWeatherLabel: 'Mostra meteo nel widget',
      showWeatherDesc:
        'Aggiunge una riga compatta con pioggia o fresco serale direttamente sul widget.',
      syncNow: 'Aggiorna widget ora',
      lastSynced: (time) => `Ultimo sync: ${time}`,
      setupHint:
        'Sulle build native Expo Development/Production trovi “Sei sicuro?” direttamente nella galleria widget di iOS e Android.',
      syncedBannerTitle: 'Widget aggiornato ✓',
      syncedBannerBody:
        'I widget della schermata di blocco e della Home sono allineati al tuo ultimo controllo.',
    },
    optionalChecks: {
      buttonLabel: 'Personalizza',
      modalTitle: 'Personalizza lista',
      modalSubtitle: (scenarioName) =>
        `Attiva o disattiva i controlli per "${scenarioName}", oppure aggiungi i tuoi pensieri ricorrenti.`,
      activeCount: (count) => (count === 1 ? '1 attivo' : `${count} attivi`),
      catAll: 'Tutti',
      catDefaults: '📌 Predefiniti',
      catSelfCare: '💧 Benessere',
      catPersonalPrep: '🌸 Cura personale',
      catPetsPlants: '🐾 Animali & Piante',
      catHomeSafety: '🔒 Sicurezza casa',
      catHomeCare: '🏠 Gestione casa',
      catBagPrep: '🎒 Borsa & Zaino',
      catTransport: '🚗 Auto & Mezzi',
      catSocialEtiquette: '🌍 Città & Vita sociale',
      catTravelOutdoors: '🏕️ Viaggi & Outdoor',
      catSpecialEvents: '🎉 Occasioni',
      catNight: '🌙 Notte',
      catSportFamily: '🏋️ Sport & Famiglia',
      catCustom: '✨ I miei',
      customInputPlaceholder:
        'Scrivi il tuo controllo (es. Hai preso il liquido lenti?)',
      customAddBtn: 'Aggiungi',
      customEmpty:
        'Non hai ancora aggiunto controlli personali. Creane uno qui sopra per accenderlo quando ti serve.',
      customBadge: 'Tuo',
      criticalOn: 'CRITICO',
      criticalOff: 'Segna critico',
      searchPlaceholder: 'Cerca (moka, caldaia, auto, pacco, sveglia...)',
      searchResultsCount: (count) =>
        count === 1 ? '1 risultato' : `${count} risultati`,
      searchAllCategories: 'Ricerca in tutte le categorie',
      searchClear: 'Cancella',
      searchEmptyTitle: (query) =>
        `Nessun controllo pronto trovato per "${query}".`,
      searchAddCustomBtn: (query) =>
        `Aggiungi e attiva "${query}" come controllo personale`,
      doneBtn: 'Fatto',
    },
    troll: {
      cardTitle: 'Notifiche ironiche e modalità Troll',
      cardSubtitle: 'Ti punzecchia con il meteo se oggi non hai controllato',
      cardDesc:
        'Se oggi non hai ancora spuntato nulla e fuori piove, tira vento o fa fresco, ti manda una battuta sempre diversa. Appena controlli passa a domani.',
      statusCheckedToday: (time) =>
        `Controllo fatto oggi ✓ Prossimo avviso domani alle ${time}`,
      statusWaitingToday: (time, weatherLabel) =>
        `Oggi ancora nessun controllo • ${time} (${weatherLabel})`,
      statusTomorrow: (time) => `Prossima battuta: domani alle ${time}`,
      timeLabel: 'Orario avviso',
      testRandomBtn: 'Manda una battuta di prova',
      ctxRain: '🌧️ Pioggia',
      ctxCold: '🧥 Fresco',
      ctxWind: '💨 Vento',
      ctxSun: '☀️ Sole',
      ctxGeneral: '🚪 Generale',
      weatherTagRain: 'Allerta pioggia',
      weatherTagCold: 'Fresco stasera',
      weatherTagWind: 'Ventoso',
      weatherTagSun: 'Sole forte',
      weatherTagGeneral: 'Controllo generale',
    },
    weekdaysShort: ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'],
  },

  scenarios: {
    'daily-departure': 'Ogni giorno',
    'work-school': 'Lavoro / Studio',
    'vacation-trip': 'Vacanza',
    'before-bed': 'Notte',
    'intl-flight': 'Volo / Estero',
    'visiting-nightout': 'Visite / Serata',
    'bike-outdoor': 'Bici / Outdoor',
    'beach-summer': 'Mare / Estate',
    'special-event': 'Evento speciale',
    'exam-official': 'Esame / Pratiche',
    'hospital-doctor': 'Medico / Ospedale',
    'hosting-guests': 'Ospiti a casa',
    'road-trip': 'Viaggio in auto',
  },

  hiddenItemIds: [
    'opt-clean-socks',
    'visit-socks',
    'opt-holiday-cash-treats',
  ],

  items: {
    // === DAILY DEPARTURE ===
    'door-lock': {
      title: 'Hai chiuso a chiave la porta?',
      subtitle: 'La serenità parte proprio dal pianerottolo.',
      pastLabel: 'Porta chiusa a chiave',
      jokes: [
        'Tornare indietro dall’ascensore non vale come allenamento cardio.',
        'Spunta adesso, così eviti di dare altre tre strattonate alla maniglia.',
        'Non è il ladro il problema: è il tuo cervello che tra 10 minuti ti interroga.',
      ],
    },
    'ac-off': {
      title: 'Hai spento il climatizzatore?',
      subtitle: 'Ti ringraziano sia la bolletta che l’ambiente.',
      pastLabel: 'Climatizzatore spento',
      jokes: [
        'Il divano vuoto non ha bisogno di 21 gradi climatizzati.',
        'Evita la bolletta di fine mese formato centrale nucleare.',
        'Fai riposare il contatore mentre sei fuori casa.',
      ],
    },
    'stove-off': {
      title: 'Hai controllato i fornelli e il gas?',
      subtitle: 'Casa sicura, testa completamente libera.',
      pastLabel: 'Fornelli e gas controllati',
      jokes: [
        'I vigili del fuoco preferiamo vederli solo nei film d’azione.',
        'Guarda proprio le manopole: il cervello si fida solo con la prova visiva.',
        'Scatta una foto veloce così sul bus non apri un processo contro te stesso.',
      ],
    },
    'keys-taken': {
      title: 'Hai preso le chiavi di casa?',
      subtitle: 'Zero serate sul pianerottolo ad aspettare aiuto.',
      pastLabel: 'Chiavi di casa prese',
      jokes: [
        'Il fabbro la domenica chiede praticamente mezzo stipendio: controlla la tasca.',
        'Strano come la porta blindata sembri spessa il triplo appena le chiavi restano dentro.',
        'Se non tintinnano in tasca o in borsa, fai subito retromarcia.',
      ],
    },
    'wallet-taken': {
      title: 'Hai il portafoglio con te?',
      subtitle: 'Documenti, carte e contanti pronti all’uso.',
      pastLabel: 'Portafoglio preso',
      jokes: [
        'Evita quel silenzio glaciale alla cassa del bar quando il caffè è già bevuto.',
        'Lavare i piatti al ristorante per saldare il conto non lo accettano più.',
        'Carta, patente o qualche euro: almeno uno portalo dietro!',
      ],
    },
    'phone-taken': {
      title: 'Hai il telefono con te?',
      subtitle: 'Connesso e raggiungibile ovunque.',
      pastLabel: 'Telefono con me',
      jokes: [
        'Stai letteralmente leggendo questa frase sul telefono, ma spuntalo lo stesso.',
        'Dedicato a chi cerca il cellulare per casa mentre ce l’ha in mano.',
        'Spunta gratis facile facile — sperando che la batteria sia sopra il 12%.',
      ],
    },
    'opt-car-parked-location': {
      title: 'Ti ricordi dove hai parcheggiato?',
      subtitle: 'Salva la posizione GPS esatta dell’auto appena metti la spunta.',
      pastLabel: 'Parcheggio salvato',
      jokes: [
        'Basta vagare nel parcheggio del centro commerciale tra Piano -2 Blu e -3 Giallo.',
        'Un tocco e salvi il GPS: niente caccia al tesoro tra le strisce blu stasera.',
        '“L’ho lasciata lì vicino alla rotonda” non ha mai aiutato nessuno.',
      ],
    },
    'opt-medications': {
      title: 'Hai preso la tua medicina / integratore?',
      subtitle: 'Imposta un promemoria a ore o giornaliero per non saltare mai una dose.',
      pastLabel: 'Medicina presa',
      jokes: [
        'Fine del dilemma quotidiano: “L’ho presa stamattina o era ieri?”.',
        'Le compresse nel blister non fanno effetto per telepatia: prendile con un bicchiere d’acqua.',
        'Segna l’orario adesso così a pranzo non ti viene il dubbio.',
      ],
    },

    // === WORK / SCHOOL ===
    'work-door': {
      title: 'Hai chiuso bene la porta di casa?',
      subtitle: 'Così al lavoro pensi solo a ciò che conta.',
      pastLabel: 'Porta di casa chiusa',
      jokes: [
        'Non bloccarti a metà riunione chiedendoti se hai dato le mandate.',
        'Tornare indietro dal portone ti fa perdere il treno e la pazienza.',
        'Porta chiusa, un pensiero in meno nella testa fino a stasera.',
      ],
    },
    'work-laptop': {
      title: 'Portatile e caricabatterie nello zaino?',
      subtitle: 'Pronto ad affrontare tutta la giornata senza cali.',
      pastLabel: 'PC e caricatore nello zaino',
      jokes: [
        'Arrivare in ufficio o a lezione con lo zaino leggero sospettosamente è un brutto segno.',
        'Il portatile al 9% senza caricatore è un thriller ad alta tensione.',
        'Il PC c’è, ma l’alimentatore? Quei due adorano separarsi la mattina.',
      ],
    },
    'work-badge': {
      title: 'Badge aziendale / tessera con te?',
      subtitle: 'Entri al volo senza code in portineria.',
      pastLabel: 'Badge / tessera presa',
      jokes: [
        'Evita cinque minuti di sguardi intensi con la reception mentre svuoti lo zaino.',
        'Con il pass visitatore al collo ti senti subito stagista al primo giorno.',
        'Controlla adesso e passa il tornello da professionista.',
      ],
    },
    'work-headphones': {
      title: 'Hai preso le cuffie?',
      subtitle: 'Il tragitto con la tua musica è tutta un’altra storia.',
      pastLabel: 'Cuffie prese',
      jokes: [
        'Risparmiati i vocali a tutto volume e i video altrui in metro.',
        'La custodia è in tasca — ma gli auricolari sono davvero lì dentro?',
        'Uscire senza cuffie allunga qualsiasi viaggio del 300%.',
      ],
    },

    // === VACATION ===
    'trip-stove-plugs': {
      title: 'Gas chiuso, ferro e spine staccate?',
      subtitle: 'Il controllo numero uno prima di partire per più giorni.',
      pastLabel: 'Gas e spine staccati',
      jokes: [
        'Non rovinarti il primo spritz in vacanza pensando al ferro da stiro.',
        'Fai andare in ferie anche tostapane, bollitore e ciabatte elettriche.',
        'Un giro veloce per le prese adesso, zero film mentali in spiaggia domani.',
      ],
    },
    'trip-water': {
      title: 'Rubinetto centrale acqua e finestre chiusi?',
      subtitle: 'Casa protetta con qualunque meteo mentre sei via.',
      pastLabel: 'Acqua e finestre chiusi',
      jokes: [
        'Tornare dalle ferie e trovare la piscina coperta in salotto non è rilassante.',
        'Cinque secondi ora salvano il soffitto del vicino di sotto.',
        'Valvola chiusa, tapparelle giù: casa in modalità vacanza.',
      ],
    },
    'trip-passport': {
      title: 'Carta d’identità, passaporto e biglietti pronti?',
      subtitle: 'Ultimo controllo documenti prima di chiudere il portone.',
      pastLabel: 'Documenti di viaggio pronti',
      jokes: [
        'Evita il dramma sul marciapiede della stazione: “Ho lasciato il documento sul tavolo!”.',
        'La carta d’imbarco è sul telefono, ma il documento fisico serve ancora.',
        'Controlla prima di salire sul taxi, così al check-in il battito resta normale.',
      ],
    },
    'trip-door': {
      title: 'Porta blindata chiusa a doppia mandata?',
      subtitle: 'Parti con il cuore leggero.',
      pastLabel: 'Porta chiusa a doppia mandata',
      jokes: [
        'Doppia mandata più foto prova: vacanza certificata senza paranoie.',
        'Nessuno vuole chiedere al tassista di fare inversione all’ingresso della tangenziale.',
        'Chiudi, spunta e trascina la valigia senza voltarti indietro.',
      ],
    },

    // === NIGHT ===
    'bed-door': {
      title: 'Porta d’ingresso chiusa a chiave?',
      subtitle: 'Per dormire tutta la notte senza pensieri.',
      pastLabel: 'Porta di casa chiusa per la notte',
      jokes: [
        'Non infilarti sotto le coperte al caldo per poi alzarti col dubbio della serratura.',
        'Uscire dal letto già tiepido per controllare la porta è lo sport più duro al mondo.',
        'Chiudi adesso e spegni i gialli mentali delle due di notte.',
      ],
    },
    'bed-stove': {
      title: 'Fornelli e forno spenti?',
      subtitle: 'Cucina completamente sicura per la notte.',
      pastLabel: 'Fornelli e forno spenti',
      jokes: [
        'Assicurati che non ci sia nulla che sobbolle di nascosto dopo mezzanotte.',
        'Dopo lo spuntino di mezzanotte un’occhiata alle manopole ci sta sempre.',
        'Turno cucina finito: dritti nel mondo dei sogni.',
      ],
    },
    'bed-lights': {
      title: 'Finestre chiuse e luci superflue spente?',
      subtitle: 'Notte silenziosa e zero sprechi.',
      pastLabel: 'Finestre e luci sistemate',
      jokes: [
        'La lampada del salotto non deve fare la guardia al divano vuoto fino all’alba.',
        'Alzarsi dal letto per spegnere una lucina lontana è pura sofferenza.',
        'Finestre accostate, luci spente: modalità notte attivata.',
      ],
    },

    // === INTL FLIGHT ===
    'flt-passport-visa': {
      title: 'Passaporto, visto e carta d’imbarco pronti?',
      subtitle: 'Zero panico davanti al gate.',
      pastLabel: 'Passaporto e imbarco pronti',
      jokes: [
        'Controlla anche la scadenza del passaporto prima di scoprire brutte sorprese al desk.',
        'Tieni i documenti in una tasca comoda e non in fondo allo zaino stile caccia al tesoro.',
        'Cuore calmo ai controlli di sicurezza garantito.',
      ],
    },
    'flt-adapter-powerbank': {
      title: 'Adattatore e powerbank nel bagaglio a mano?',
      subtitle: 'Il powerbank va sempre in cabina, mai in stiva.',
      pastLabel: 'Adattatore e powerbank in cabina',
      jokes: [
        'Metti il powerbank in stiva e sentirai il tuo nome agli altoparlanti dell’aeroporto.',
        'Arrivare all’estero con la presa diversa e il telefono al 6% è un grande classico evitabile.',
        'Tutto nel bagaglio a mano e voli liscio senza aprire la valigia ai controlli.',
      ],
    },
    'flt-currency-cards': {
      title: 'Carte abilitate all’estero e contanti di riserva?',
      subtitle: 'Salva la giornata quando il taxi fuori dall’aeroporto vuole contanti.',
      pastLabel: 'Carte e valuta pronte',
      jokes: [
        'Evita il bip imbarazzante di “carta rifiutata” al primo caffè fuori confine.',
        'Qualche banconota di scorta salva sempre quando il POS decide di scioperare.',
        'Controlla dall’app della banca che i pagamenti esteri siano attivi!',
      ],
    },
    'flt-headphones': {
      title: 'Cuffie e kit comfort per il volo pronti?',
      subtitle: 'I tuoi migliori alleati a diecimila metri di quota.',
      pastLabel: 'Kit comfort volo pronto',
      jokes: [
        'Cuffie con cancellazione rumore contro quattro ore di motori e chiacchiere in fila 18.',
        'Senza musica o serie scaricate offline il volo sembra il doppio.',
        'Cuscino, tappi e playlist giù: modalità nuvole attivata.',
      ],
    },
    'flt-home-lock': {
      title: 'Spine, valvola acqua e porta sigillati prima del volo?',
      subtitle: 'Decolla sapendo che casa è in una botte di ferro.',
      pastLabel: 'Casa sigillata prima del volo',
      jokes: [
        'A diecimila metri d’altezza è un pessimo momento per dubitare della moka.',
        'Foto a fornelli e porta: ti rilassi già prima del decollo.',
        'Casa in standby totale, adesso pensa solo alle vacanze.',
      ],
    },

    // === VISITING / NIGHT OUT ===
    'visit-socks': {
      title: 'Calzini puliti e senza buchi?',
      subtitle: 'Nessuna sorpresa se dovessi togliere le scarpe.',
      pastLabel: 'Calzini controllati',
      jokes: [
        'Evita l’improvviso buco sull’alluce proprio nel momento meno opportuno.',
        'Un’occhiata rapida prima di mettere le scarpe e sei impeccabile.',
        'Almeno oggi assicurati che siano dello stesso paio!',
      ],
    },
    'visit-perfume': {
      title: 'Profumo e controllo rapido allo specchio?',
      subtitle: 'In ordine e con il profumo giusto.',
      pastLabel: 'Profumo e look controllati',
      jokes: [
        'Due spruzzi bastano: profumo sì, scia chimica in ascensore no.',
        'Uno sguardo allo specchio dell’ingresso salva da ciuffi ribelli e colletti storti.',
        'Fresco, ordinato e pronto a fare una bella figura.',
      ],
    },
    'visit-gift-keys': {
      title: 'Pensierino / bottiglia e chiavi di casa con te?',
      subtitle: 'Arrivi a mani piene e rientri senza svegliare il palazzo.',
      pastLabel: 'Pensierino e chiavi presi',
      jokes: [
        'Non lasciare il vassoio di pasticcini sul mobile dell’ingresso mentre esci.',
        'Arrivare a cena con il vino buono dimenticato in frigo fa male al cuore.',
        'Chiavi in tasca così al rientro a mezzanotte non diventi l’incubo del citofono.',
      ],
    },
    'visit-message': {
      title: 'Hai mandato un messaggio veloce “sto uscendo”?',
      subtitle: 'Un tocco e nessuno resta ad aspettare col dubbio.',
      pastLabel: 'Messaggio di avviso inviato',
      jokes: [
        '“Sto scendendo” detto ancora in pigiama non conta, avvisa quando esci davvero.',
        'Un messaggio di due secondi calma chi ti aspetta e la mamma in un colpo solo.',
        'Avvisa che sei in strada, così non partono le chiamate di controllo.',
      ],
    },

    // === BIKE / OUTDOOR ===
    'bike-gear': {
      title: 'Casco, lucchetto e luci bici pronti?',
      subtitle: 'Pedali sicuro e parcheggi senza ansia.',
      pastLabel: 'Attrezzatura bici pronta',
      jokes: [
        'Una bici senza lucchetto cambia proprietario in tempo record.',
        'Le luci sembrano inutili alle cinque del pomeriggio finché non fa buio di colpo.',
        'Casco allacciato, lucchetto preso: adesso pedala sereno.',
      ],
    },
    'bike-water': {
      title: 'Borraccia, maglia di ricambio e crema solare?',
      subtitle: 'Idratazione e comfort lungo tutto il percorso.',
      pastLabel: 'Borraccia e ricambio pronti',
      jokes: [
        'Finire l’acqua a metà salita sotto il sole è un’esperienza mistica da evitare.',
        'La maglia di ricambio ti salva dal classico colpo d’aria della mamma in discesa.',
        'Borraccia piena, schiena coperta e si vola.',
      ],
    },
    'bike-firstaid': {
      title: 'Cerotti e batteria del telefono carica?',
      subtitle: 'Pronto a qualsiasi imprevisto lungo il tragitto.',
      pastLabel: 'Mini kit e batteria ok',
      jokes: [
        'Due cerotti non pesano nulla finché non servono davvero.',
        'Telefono carico per mappe, musica e foto del panorama.',
        'Mini kit nello zaino: zero drammi fuori porta.',
      ],
    },
    'bike-door': {
      title: 'Casa chiusa e chiavi nella tasca con zip?',
      subtitle: 'Niente rientri sudati con la porta chiusa fuori.',
      pastLabel: 'Casa chiusa e chiavi al sicuro',
      jokes: [
        'Restare chiuso fuori sudato dopo un giro in bici è pura tortura.',
        'Tasca con cerniera chiusa, così le chiavi non decidono di saltare giù al primo dosso.',
        'Controlla la zip adesso e pedala senza pensieri.',
      ],
    },

    // === BEACH / SUMMER ===
    'beach-towel-swim': {
      title: 'Telo mare, costume e ciabatte in borsa?',
      subtitle: 'Evita il grande classico del telo dimenticato sullo stendino.',
      pastLabel: 'Telo, costume e ciabatte pronti',
      jokes: [
        'Arrivare in spiaggia e scoprire che il telo è rimasto sul balcone è un dramma estivo.',
        'Camminare sulla sabbia rovente delle 14 senza ciabatte vale come prova sui carboni ardenti.',
        'Telo, costume e infradito dentro: il mare ti aspetta.',
      ],
    },
    'beach-spf-hat': {
      title: 'Crema solare, occhiali da sole e cappellino?',
      subtitle: 'Abbronzatura sì, effetto aragosta anche no.',
      pastLabel: 'Protezione solare pronta',
      jokes: [
        'Metti la protezione 50 a meno che tu non punti al look gambero bollito stasera.',
        '“Io non mi scotto mai” è la frase che precede sempre tre notti di doposole.',
        'Occhiali, crema e cappellino: l’estate si gode senza bruciarsi.',
      ],
    },
    'beach-bug-pouch': {
      title: 'Spray antizanzare e custodia impermeabile telefono?',
      subtitle: 'Telefono salvo dalla sabbia e aperitivo senza punture.',
      pastLabel: 'Antizanzare e custodia pronti',
      jokes: [
        'Tieni la sabbia lontana dalla porta di ricarica del telefono.',
        'Al tramonto le zanzare aprono il ristorante: non offrirgli la cena gratis.',
        'Telefono sigillato e spray in borsa, serata salva.',
      ],
    },
    'beach-faucet-door': {
      title: 'Rubinetto esterno, clima e porta di casa chiusi?',
      subtitle: 'Fai il bagno sereno sapendo che casa è a posto.',
      pastLabel: 'Casa sistemata prima del mare',
      jokes: [
        'Non fare morto a galla pensando se hai lasciato il climatizzatore acceso.',
        'Rubinetto del giardino chiuso, porta bloccata: goditi le onde.',
        'Due secondi prima di partire valgono un intero pomeriggio di relax.',
      ],
    },

    // === SPECIAL EVENT ===
    'evt-gift-envelope': {
      title: 'Regalo / busta per gli sposi o festeggiati con te?',
      subtitle: 'Zero sudori freddi davanti all’ingresso della location.',
      pastLabel: 'Regalo / busta presi',
      jokes: [
        'Realizzare sul sagrato della chiesa che la busta è rimasta sul comò fa gelare il sangue.',
        'Controlla che dentro la busta ci sia davvero tutto e non solo il biglietto vuoto.',
        'Regalo in borsa: adesso puoi goderti l’aperitivo tranquillo.',
      ],
    },
    'evt-gift-tag': {
      title: 'Prezzo staccato e biglietto d’auguri firmato?',
      subtitle: 'Lasciare l’etichetta del prezzo sul regalo resta nella storia.',
      pastLabel: 'Etichetta tolta e biglietto firmato',
      jokes: [
        'Lasciare il cartellino del prezzo trasforma un bel regalo in leggenda della chat di gruppo.',
        'Ricordati di firmare il biglietto, così sanno chi ringraziare!',
        'Un’occhiata al pacchetto e fai un figurone assoluto.',
      ],
    },
    'evt-ticket-qr': {
      title: 'Biglietto / invito QR salvato e batteria carica?',
      subtitle: 'Fai lo screenshot del QR ora: all’ingresso non prende mai.',
      pastLabel: 'Biglietto / QR pronti',
      jokes: [
        'Per una misteriosa legge fisica, davanti ai tornelli il 5G muore sempre.',
        'Screenshot del QR in galleria e entri in tre secondi senza bloccare la fila.',
        'Batteria carica e invito pronto: zero panico ai controlli.',
      ],
    },
    'evt-spare-shoes': {
      title: 'Scarpe comode di ricambio in auto o in borsa?',
      subtitle: 'Dopo due ore di festa ti ringrazierai con tutto il cuore.',
      pastLabel: 'Scarpe comode di ricambio pronte',
      jokes: [
        'Trovare le sneakers nel bagagliaio a mezzanotte è pura felicità.',
        'Scarpe eleganti per le foto, scarpe comode per ballare fino a tardi.',
        'I tuoi piedi di stasera ti stanno già mandando un bacio.',
      ],
    },
    'evt-stain-kit': {
      title: 'Salvietta smacchiante / mini kit emergenza in borsa?',
      subtitle: 'Zero drammi se la salsa o il vino rosso ti puntano al minuto dieci.',
      pastLabel: 'Kit smacchiante pronto',
      jokes: [
        'I vestiti chiari attirano il ragù e il vino rosso come una calamita.',
        'Una spilla da balia e una salvietta salvano un’intera serata elegante.',
        'Piccolo spazio in borsa, grande tranquillità a tavola.',
      ],
    },
    'evt-outfit-ironed': {
      title: 'Abito stirato, zip e accessori a posto?',
      subtitle: 'Controllo finale davanti alla porta — pronto per le foto.',
      pastLabel: 'Outfit controllato',
      jokes: [
        'Niente colletto stropicciato o bottone mancante scoperto in macchina.',
        'Orologio, orecchini, cintura: tutto al suo posto prima di uscire.',
        'Impeccabile dalla testa ai piedi: puoi scendere!',
      ],
    },

    // === EXAM / OFFICIAL ===
    'exm-entry-id': {
      title: 'Ricevuta prenotazione / iscrizione e documento d’identità?',
      subtitle: 'Il controllo essenziale per non farsi rimandare a casa all’ingresso.',
      pastLabel: 'Documento e ricevuta pronti',
      jokes: [
        'Arrivare all’esame o allo sportello senza carta d’identità è un incubo evitabile.',
        'Controlla il documento fisico in tasca: la foto sul cellulare spesso non basta.',
        'Cartellina pronta, zero sorprese davanti alla commissione.',
      ],
    },
    'exm-docs-photo': {
      title: 'Fototessere, fotocopie, marche da bollo e moduli firmati?',
      subtitle: 'Batti sul tempo il temuto “manca una fotocopia” allo sportello.',
      pastLabel: 'Documenti e fotocopie pronti',
      jokes: [
        'Allo sportello manca sempre esattamente l’unica fotocopia che non hai fatto.',
        'Tessera sanitaria, codice fiscale e moduli firmati: oggi vinci tu contro la burocrazia.',
        'Cartellina completa: dentro e fuori in metà tempo.',
      ],
    },
    'exm-pens': {
      title: 'Penne blu/nere, matita e gomma pronte?',
      subtitle: 'Mai più a chiedere in prestito una penna all’ultimo secondo.',
      pastLabel: 'Penne e cancelleria pronte',
      jokes: [
        'Porta due penne: la prima decide sempre di smettere di scrivere al terzo rigo.',
        'Evita di fare gli occhi dolci al vicino di banco per una Bic.',
        'Astuccio pronto, mano ferma e via.',
      ],
    },
    'exm-no-metal': {
      title: 'Tolti smartwatch, oggetti metallici o non ammessi?',
      subtitle: 'Eviti la corsa agli armadietti fuori dall’aula o dai controlli.',
      pastLabel: 'Oggetti non ammessi tolti',
      jokes: [
        'Risparmiati la caccia frenetica a un posto dove lasciare lo smartwatch fuori dall’aula.',
        'Tutto ciò che non può entrare meglio lasciarlo al sicuro prima.',
        'Arrivi leggero, passi i controlli al volo e resti concentrato.',
      ],
    },
    'exm-phone-silent': {
      title: 'Telefono in silenzioso e sveglie disattivate?',
      subtitle: 'Mantiene l’aula e gli uffici in perfetto silenzio.',
      pastLabel: 'Telefono silenziato',
      jokes: [
        'Una suoneria che parte nel silenzio assoluto di un esame ti fa invecchiare di cinque anni.',
        'Spegni anche la sveglia nascosta delle 11:30, non solo la suoneria.',
        'Modalità aereo o spento del tutto: zero figure epocali.',
      ],
    },
    'exm-slides-backup': {
      title: 'CV stampato / presentazione salvata offline e su chiavetta?',
      subtitle: 'Il Wi-Fi della sala riunioni non ti frega se hai il piano B.',
      pastLabel: 'Backup slide / CV pronto',
      jokes: [
        'Il Wi-Fi dell’ufficio si blocca sempre nel preciso secondo in cui devi proiettare.',
        'PDF offline + chiavetta USB: invincibile anche senza segnale.',
        'Un backup da dieci secondi ti salva tutta la presentazione.',
      ],
    },

    // === HOSPITAL / DOCTOR ===
    'doc-fasting': {
      title: 'Digiuno rispettato? (Analisi del sangue / orari farmaci)',
      subtitle: 'Non farti fregare da un sorso di caffè preso in automatico.',
      pastLabel: 'Preparazione digiuno ok',
      jokes: [
        'Attenzione al pilota automatico della mattina: un caffè e ti tocca rifare gli esami domani.',
        'Acqua sì, cornetto e cappuccino appena esci dal laboratorio!',
        'Un attimo di concentrazione adesso e ti togli il pensiero subito.',
      ],
    },
    'doc-results-id': {
      title: 'Referti vecchi, impegnativa, tessera sanitaria e documento?',
      subtitle: 'Hai tutto pronto appena il medico te lo chiede.',
      pastLabel: 'Referti e tessera pronti',
      jokes: [
        'Ricetta elettronica, tessera sanitaria e ultimi esami: tutto a portata di mano.',
        'Niente scavi disperati tra le mail del 2022 dentro l’ambulatorio.',
        'Cartellina ordinata e visita super fluida.',
      ],
    },
    'doc-meds-allergy': {
      title: 'Elenco farmaci attuali e allergie annotati?',
      subtitle: 'Nessuna scena muta quando il medico chiede i dosaggi.',
      pastLabel: 'Lista farmaci e allergie pronta',
      jokes: [
        'Evita di descrivere “quella pastiglietta azzurra con la scatola bianca” al dottore.',
        'Due righe scritte sul telefono e rispondi con precisione chirurgica.',
        'Nomi e dosi chiari: zero imprecisioni in studio.',
      ],
    },
    'doc-appointment': {
      title: 'Orario visita, padiglione e parcheggio controllati?',
      subtitle: 'Arrivi con calma invece di correre tra i corridoi dell’ospedale.',
      pastLabel: 'Dettagli visita controllati',
      jokes: [
        'I padiglioni ospedalieri sono un labirinto: controlla la lettera prima di partire.',
        'Dieci minuti di margine per il parcheggio ti risparmiano uno sprint da Olimpiadi.',
        'Prenotazione, piano e ambulatorio verificati: zero stress.',
      ],
    },

    // === HOSTING GUESTS ===
    'hst-bathroom': {
      title: 'Asciugamano pulito, sapone, carta igienica e cestino ok?',
      subtitle: 'La leggendaria ispezione bagno dei cinque minuti prima degli ospiti.',
      pastLabel: 'Bagno pronto per gli ospiti',
      jokes: [
        'Il mitico controllo bagno a cinque minuti dal citofono non tradisce mai.',
        'Carta igienica di scorta visibile: piccolo dettaglio da ospite a cinque stelle.',
        'Asciugamano fresco e sapone pronto: figurone garantito.',
      ],
    },
    'hst-drinks-tea': {
      title: 'Bibite in fresco, ghiaccio e moka / caffè pronti?',
      subtitle: 'Zero panico da “nooo, il prosecco è caldo!” quando suonano.',
      pastLabel: 'Bibite e caffè pronti',
      jokes: [
        'Metti la bottiglia in frigo adesso, prima che suoni il campanello.',
        'Acqua fresca, bicchieri pronti e caffè carico: ospitalità italiana livello maestro.',
        'Un controllo adesso evita la corsa disperata al congelatore.',
      ],
    },
    'hst-entry-slippers': {
      title: 'Ingresso libero e spazio per giacche e cappotti?',
      subtitle: 'Un benvenuto ordinato appena apri la porta.',
      pastLabel: 'Ingresso pronto',
      jokes: [
        'Accogli gli ospiti con un ingresso libero e non con una corsa a ostacoli di scatole.',
        'Qualche gruccia libera sull’appendiabiti e nessuno appoggia il cappotto sul letto.',
        'Ingresso sgombro: prima impressione da applausi.',
      ],
    },
    'hst-wifi-scent': {
      title: 'Casa arieggiata, temperatura giusta e password Wi-Fi pronta?',
      subtitle: 'Niente contorsionismo dietro il router per leggere 16 caratteri.',
      pastLabel: 'Ambiente e Wi-Fi pronti',
      jokes: [
        'Evita di gattonare dietro il mobile del salotto per dettare la password del Wi-Fi.',
        'Cinque minuti d’aria fresca prima che arrivino e casa profuma di pulito.',
        'Temperatura piacevole, musica leggera e password pronta: serata perfetta.',
      ],
    },

    // === ROAD TRIP ===
    'rdt-hgs-tires': {
      title: 'Telepass, pressione gomme e liquido tergicristalli OK?',
      subtitle: 'Niente sbarre bloccate al casello né parabrezza rigati in autostrada.',
      pastLabel: 'Telepass, gomme e liquido OK',
      jokes: [
        'Evita il rosso al casello Telepass con il concerto di clacson dietro di te.',
        'Gomme gonfie e vaschetta piena: il parabrezza ringrazia al primo temporale estivo.',
        'Controllo di due minuti prima del casello, zero imprevisti in corsia.',
      ],
    },
    'rdt-emergency-kit': {
      title: 'Triangolo, giubbotto catarifrangente, kit e ruota di scorta?',
      subtitle: 'Speri di non usarli mai, ma è un sollievo averli nel bagagliaio.',
      pastLabel: 'Kit sicurezza auto controllato',
      jokes: [
        'Il giubbotto catarifrangente tienilo nell’abitacolo, non sepolto sotto quattro valigie.',
        'Speri di non aprire mai quel kit, ma se serve vale oro.',
        'Ruotino, cric e triangolo al loro posto: viaggio davvero sereno.',
      ],
    },
    'rdt-car-tech': {
      title: 'Caricatore auto, supporto telefono e occhiali da sole?',
      subtitle: 'Navigatore sempre carico e zero abbagliamenti alla guida.',
      pastLabel: 'Accessori guida pronti',
      jokes: [
        'Vedere il navigatore morire al 4% su uno svincolo sconosciuto non è divertente.',
        'Occhiali da sole a portata di mano contro il sole basso in autostrada.',
        'Cavo USB collegato e telefono saldo sul supporto: si parte!',
      ],
    },
    'rdt-offline-maps': {
      title: 'Mappe offline e playlist da viaggio scaricate?',
      subtitle: 'Le gallerie in montagna non devono zittire né navigatore né musica.',
      pastLabel: 'Mappe offline e playlist pronte',
      jokes: [
        'Non lasciare che una galleria sull’Appennino uccida sia il navigatore che il ritornello.',
        'Playlist scaricata offline = zero litigi sulla radio che gracchia.',
        'Mappe salvate sul telefono: anche senza campo arrivi dritto a destinazione.',
      ],
    },
    'rdt-road-snacks': {
      title: 'Acqua, snack da viaggio e salviette in auto?',
      subtitle: 'Salvano l’umore in qualsiasi coda improvvisa in tangenziale.',
      pastLabel: 'Acqua e snack in auto',
      jokes: [
        'Passeggeri affamati in coda al casello sono un pericolo evitabile con due taralli.',
        'Acqua fresca e salviette a portata di mano ti salvano da caffè rovesciati e soste extra.',
        'Scorta pronta: anche il traffico sembra meno feroce.',
      ],
    },

    // === OPTIONAL CATALOG ===
    'opt-brush-teeth': {
      title: 'Ti sei lavato i denti?',
      subtitle: 'Partenza fresca per tutta la mattina.',
      pastLabel: 'Denti lavati',
      jokes: [
        'Evita che la gente faccia misteriosamente mezzo passo indietro mentre parli.',
        'Il caffè della mattina copre solo fino a un certo punto.',
        'Due minuti allo specchio, autostima al massimo.',
      ],
    },
    'opt-drink-water': {
      title: 'Hai bevuto un bicchiere d’acqua oggi?',
      subtitle: 'Anche un solo bicchiere rimette in moto l’energia.',
      pastLabel: 'Acqua bevuta',
      jokes: [
        'Brutta notizia: l’espresso non conta come idratazione.',
        'Siamo fatti al 60% di acqua, non al 60% di cappuccino.',
        'Un bel bicchiere d’acqua adesso e il cervello finisce di avviarsi.',
      ],
    },
    'opt-skincare-spf': {
      title: 'Hai messo crema solare / skincare?',
      subtitle: 'Trenta secondi di cura per te.',
      pastLabel: 'Skincare applicata',
      jokes: [
        'I raggi UV lavorano anche quando il cielo fa finta di essere nuvoloso.',
        'La tua pelle tra cinque anni ti sta già ringraziando.',
        'Mezzo minuto davanti allo specchio, viso fresco tutto il giorno.',
      ],
    },
    'opt-breakfast-snack': {
      title: 'Hai fatto colazione o preso uno snack?',
      subtitle: 'Non partire a serbatoio vuoto.',
      pastLabel: 'Colazione / snack ok',
      jokes: [
        'Le decisioni prese a stomaco vuoto finiscono quasi sempre male.',
        'Metti uno snack in borsa prima di diventare nervoso alle undici.',
        'Un minimo di carburante serve anche a te, non solo all’auto.',
      ],
    },
    'opt-feed-pets': {
      title: 'Hai dato cibo e acqua fresca agli animali?',
      subtitle: 'Controlla le ciotole prima di chiudere la porta.',
      pastLabel: 'Cibo e acqua animali ok',
      jokes: [
        'Il tuo gatto sta già fissando la ciotola con sguardo profondamente giudicante.',
        'Fondamentale se stasera vuoi ritrovare il divano tutto intero.',
        'Una volta sfamato il vero padrone di casa, hai il permesso di uscire.',
      ],
    },
    'opt-water-plants': {
      title: 'Hai innaffiato le piante?',
      subtitle: 'Le tue piante ti ringrazieranno.',
      pastLabel: 'Piante innaffiate',
      jokes: [
        'Persino il cactus sul davanzale ti sta guardando con aria assetata.',
        'Il basilico sul balcone è appeso a un filo: dagli un goccio d’acqua.',
        'Due secondi con l’annaffiatoio e ti perdonano tutto.',
      ],
    },
    'opt-pet-safety': {
      title: 'Finestre e balcone sicuri per i tuoi animali?',
      subtitle: 'Assicurati che in casa non ci siano rischi per loro.',
      pastLabel: 'Sicurezza animali controllata',
      jokes: [
        'Niente acrobazie sul davanzale mentre sei fuori casa.',
        'Zanzariere e balcone ben chiusi: zampe curiose al sicuro.',
        'Loro tranquilli in casa, tu sereno fuori.',
      ],
    },
    'opt-take-trash': {
      title: 'Devi buttare la spazzatura scendendo?',
      subtitle: 'Tornare in una casa profumata non ha prezzo.',
      pastLabel: 'Spazzatura portata giù',
      jokes: [
        'Il sacchetto vicino alla porta ti sta fissando come un coinquilino silenzioso.',
        'Non lasciare che stasera ti accolga un profumo misterioso dalla cucina.',
        'Se lo lasci un altro giorno comincia a chiedere la residenza.',
      ],
    },
    'opt-unplug-iron': {
      title: 'Ferro da stiro e piccoli elettrodomestici staccati?',
      subtitle: 'Zittisce il dubbio numero uno appena scendi in strada.',
      pastLabel: 'Piccoli elettrodomestici staccati',
      jokes: [
        '“Ho staccato il ferro da stiro?” è il film horror più lungo della storia.',
        'Fai riposare macchinetta del caffè e tostapane mentre sei fuori.',
        'Una foto alla presa staccata vale più di mille rassicurazioni.',
      ],
    },
    'opt-windows-balcony': {
      title: 'Hai chiuso finestre e porta del balcone?',
      subtitle: 'Tranquillità contro vento improvviso o acquazzoni.',
      pastLabel: 'Finestre e balcone chiusi',
      jokes: [
        'Evita di trovare il lago di Como sul parquet al primo temporale estivo.',
        'Se resta aperta a metà, le tende fanno festa da sole tutto il pomeriggio.',
        'Un giro veloce delle maniglie e non ci pensi più.',
      ],
    },
    'opt-appliances-off': {
      title: 'Controllato lavatrice e lavastoviglie?',
      subtitle: 'Nessuna sorpresa d’acqua o corrente mentre sei fuori.',
      pastLabel: 'Lavatrice / lavastoviglie controllate',
      jokes: [
        'Assicurati che la lavatrice non faccia breakdance in bagno in tua assenza.',
        'Oblò chiuso, rubinetto a posto: zero laghi sul pavimento.',
        'Un’occhiata veloce e lasci la casa senza pensieri.',
      ],
    },
    'opt-powerbank-cable': {
      title: 'Cavo di ricarica o powerbank nello zaino?',
      subtitle: 'Eviti la modalità sopravvivenza al 3% fuori casa.',
      pastLabel: 'Cavo / powerbank presi',
      jokes: [
        'Niente schermo scurissimo al 3% pregando che il biglietto del treno si apra.',
        'Il powerbank scarico in borsa è un tradimento: controlla che abbia carica!',
        'Un cavo in borsa ti trasforma nell’eroe del tavolo al bar.',
      ],
    },
    'opt-headphones': {
      title: 'Hai preso gli auricolari / cuffie?',
      subtitle: 'Colonna sonora pronta per tutta la giornata.',
      pastLabel: 'Auricolari presi',
      jokes: [
        'Niente reel a tutto volume degli sconosciuti sul pullman.',
        'Apri la custodia un secondo: controlla che dentro ci siano entrambi!',
        'Il tasto “muto” per il traffico cittadino è indispensabile.',
      ],
    },
    'opt-glasses-lens': {
      title: 'Hai gli occhiali da vista o da sole?',
      subtitle: 'Vedi bene la giornata senza strizzare gli occhi.',
      pastLabel: 'Occhiali presi',
      jokes: [
        'Senza occhiali i cartelli stradali diventano arte astratta.',
        'Controlla anche la custodia: spesso gli occhiali restano sul comodino.',
        'Sguardo nitido, zero mal di testa da sole basso.',
      ],
    },
    'opt-bottle-tote': {
      title: 'Borraccia e borsa di tela con te?',
      subtitle: 'Fa bene al pianeta e anche al portafoglio.',
      pastLabel: 'Borraccia / shopper prese',
      jokes: [
        'Basta accumulare altri quindici sacchetti di plastica al supermercato.',
        'Risparmi sugli acquisti d’acqua a prezzo da aeroporto.',
        'Una borsa pieghevole in tasca ti salva ogni spesa improvvisata.',
      ],
    },
    'opt-package-return': {
      title: 'Preso il pacco, reso o oggetto da restituire?',
      subtitle: 'Quel pacco di reso ti guarda dall’ingresso da lunedì.',
      pastLabel: 'Pacco / reso preso',
      jokes: [
        'Quel pacco vicino alla porta fa ormai parte dell’arredamento: portalo fuori oggi!',
        'I giorni per fare il reso scadono sempre più in fretta di quanto credi.',
        'Prendilo adesso prima di ricordartene davanti alle Poste.',
      ],
    },
    'opt-lunchbox-thermos': {
      title: 'Hai preso la schiscetta / pranzo o thermos?',
      subtitle: 'Il pranzo dimenticato sul tavolo non te lo perdona mai.',
      pastLabel: 'Pranzo / thermos presi',
      jokes: [
        'Preparare la schiscetta la sera e lasciarla in frigo la mattina è un dolore vero.',
        'Controlla che il coperchio sia chiuso bene, altrimenti lo zaino pranza prima di te.',
        'Pranzo preso: portafoglio salvo dal panino triste delle 13.',
      ],
    },
    'opt-tissues-wipes': {
      title: 'Fazzoletti e salviette in borsa?',
      subtitle: 'Mancano sempre nel secondo esatto in cui ti servono.',
      pastLabel: 'Fazzoletti e salviette presi',
      jokes: [
        'Ci sono in tutte le tasche tranne quando starnutisci davvero.',
        'Salvano mani appiccicose, caffè ballerini e allergie a sorpresa.',
        'Peso zero, utilità infinita.',
      ],
    },
    'opt-watch-earbuds-charge': {
      title: 'Smartwatch e auricolari carichi?',
      subtitle: 'Uno smartwatch scarico è solo un bracciale molto costoso.',
      pastLabel: 'Smartwatch e cuffie carichi',
      jokes: [
        'Scoprire che gli auricolari sono al 2% proprio quando sali sul treno fa male.',
        'Uno smartwatch spento al polso serve solo a farti guardare lo schermo nero.',
        'Un’occhiata alla carica adesso e vai liscio fino a sera.',
      ],
    },
    'opt-perfume-deo': {
      title: 'Deodorante / profumo messo?',
      subtitle: 'Chi divide l’ascensore con te ringrazia sentitamente.',
      pastLabel: 'Profumo / deodorante ok',
      jokes: [
        'Tutti i passeggeri della metro nell’ora di punta ti mandano un grazie.',
        'Dieci secondi in bagno, freschezza tutto il giorno.',
        'Profumo giusto: pronto a conquistare la giornata.',
      ],
    },
    'opt-mirror-check': {
      title: 'Fatto un controllo veloce allo specchio?',
      subtitle: 'Colletto dritto, capelli collaborativi — puoi uscire.',
      pastLabel: 'Controllo allo specchio fatto',
      jokes: [
        'Evita di scoprire alle quattro del pomeriggio la macchia di dentifricio sulla maglia.',
        'Capelli a posto, maglietta dal verso giusto: semaforo verde.',
        'Tre secondi davanti allo specchio valgono una giornata sicura.',
      ],
    },
    'opt-contacts-drops': {
      title: 'Liquido lenti o gocce oculari in borsa?',
      subtitle: 'Salvano la serata quando gli occhi si seccano.',
      pastLabel: 'Liquido lenti / gocce presi',
      jokes: [
        'Quel flaconcino minuscolo alle 19 diventa oro liquido.',
        'Aria condizionata e schermo tutto il giorno? Le gocce ti salvano.',
        'In borsa occupa mezzo centimetro e ti evita occhi rossi.',
      ],
    },
    'opt-lights-tv': {
      title: 'Luci e TV spente?',
      subtitle: 'Il divano vuoto non sta guardando quella serie.',
      pastLabel: 'Luci e TV spente',
      jokes: [
        'La TV non ha bisogno di intrattenere i cuscini mentre sei al lavoro.',
        'Spegni anche la luce del corridoio che resta sempre accesa per abitudine.',
        'Zero sprechi e bolletta molto più simpatica.',
      ],
    },
    'opt-heater-combi': {
      title: 'Caldaia / Termosifoni / Climatizzatore spento?',
      subtitle: 'Inutile riscaldare o raffrescare una casa vuota per ore.',
      pastLabel: 'Caldaia / clima controllati',
      jokes: [
        'Non trasformare l’appartamento vuoto in una sauna finlandese a spese tue.',
        'Termostato abbassato: la bolletta del gas torna finalmente respirabile.',
        'Un’occhiata al display della caldaia adesso e parti sereno.',
      ],
    },
    'opt-fridge-door': {
      title: 'Lo sportello del frigo è chiuso bene?',
      subtitle: 'Eviti che il latte si trasformi in yogurt prima di cena.',
      pastLabel: 'Sportello frigo controllato',
      jokes: [
        'Un frigo socchiuso di due millimetri fa il concerto di bip appena giri le spalle.',
        'Salva i surgelati prima che diventino una zuppa mista.',
        'Una spintarella decisa allo sportello e il fresco resta dentro.',
      ],
    },
    'opt-balcony-laundry': {
      title: 'Panni stesi e oggetti sul balcone al sicuro?',
      subtitle: 'Non mandare la tua maglietta preferita in visita al vicino di sotto.',
      pastLabel: 'Balcone e panni sistemati',
      jokes: [
        'Evita la missione diplomatica al piano di sotto per recuperare una felpa volata giù.',
        'Una folata di vento trasforma lo stendino in una barca a vela.',
        'Mollette ben salde o panni dentro: zero drammi condominiali.',
      ],
    },
    'opt-gas-valve': {
      title: 'Rubinetto del gas / scaldabagno chiuso?',
      subtitle: 'Sicurezza totale prima di assentarti da casa.',
      pastLabel: 'Valvola gas controllata',
      jokes: [
        'Controllalo una volta con calma così la testa non torna in cucina a ogni semaforo.',
        'Valvola chiusa più foto: serenità a prova di dubbio.',
        'Tre secondi in cucina ti regalano giorni di pace mentale.',
      ],
    },
    'opt-home-alarm': {
      title: 'Allarme di casa / telecamera attivati?',
      subtitle: 'Lascia che la sicurezza di casa faccia il suo turno.',
      pastLabel: 'Allarme / telecamera attivi',
      jokes: [
        'Esci tu ed entra in servizio il guardiano elettronico di casa.',
        'Assicurati che il bip di inserimento sia partito davvero prima di chiudere.',
        'Allarme inserito, zero pensieri fino al rientro.',
      ],
    },
    'opt-transit-card': {
      title: 'Abbonamento mezzi / Biglietto metro',
      subtitle: 'Evita il bip rosso ai tornelli e lo sguardo del controllore.',
      pastLabel: 'Abbonamento / biglietto pronti',
      jokes: [
        'Niente bip rosso al tornello con quindici pendolari che sbuffano dietro di te.',
        'Il controllore sale sul bus esattamente l’unico giorno in cui hai dimenticato la tessera.',
        'Tessera o app pronta: sali sul mezzo senza batticuore.',
      ],
    },
    'opt-car-keys-docs': {
      title: 'Chiavi auto, patente e libretto con te?',
      subtitle: 'Eviti di scendere in garage solo per fissare la macchina chiusa.',
      pastLabel: 'Chiavi auto e patente presi',
      jokes: [
        'Scendere tre piani di scale fino al box senza le chiavi dell’auto è una delusione profonda.',
        'Patente nel portafoglio: guidi tranquillo anche davanti a un posto di blocco.',
        'Chiavi in mano, documenti a bordo: motore acceso e via.',
      ],
    },
    'opt-car-lights-park': {
      title: 'Fari spenti, finestrini chiusi e freno a mano tirato?',
      subtitle: 'Niente batteria a terra domani mattina.',
      pastLabel: 'Auto parcheggiata controllata',
      jokes: [
        'Dimenticare i fari accesi regala un’indimenticabile mattina con i cavi in mano.',
        'Controlla che il finestrino posteriore non sia rimasto aperto a metà.',
        'Freno a mano su, auto chiusa col doppio bip: sei tranquillo.',
      ],
    },
    'opt-car-fuel-charge': {
      title: 'Abbastanza benzina o carica elettrica?',
      subtitle: 'Non fare la roulette della riserva fino al prossimo distributore.',
      pastLabel: 'Carburante / carica ok',
      jokes: [
        '“Ci arrivo tranquillamente anche in riserva” è un gioco pericoloso.',
        'Fare rifornimento prima evita l’ansia a ogni semaforo rosso.',
        'Serbatoio o batteria a posto: zero soste forzate.',
      ],
    },
    'opt-morning-alarm': {
      title: 'Sveglia di domani impostata (e volume alzato)?',
      subtitle: 'Eviti di svegliarti alle 9:47 fissando il soffitto nel panico.',
      pastLabel: 'Sveglia mattutina impostata',
      jokes: [
        'Controlla che non sia rimasta impostata sulle 07:00 di domenica invece di lunedì.',
        'Volume sveglia al minimo: il trucco perfetto per arrivare tardi senza colpa apparente.',
        'Sveglia attiva e testata: dormi tranquillo.',
      ],
    },
    'opt-phone-charging': {
      title: 'Telefono messo sotto carica per la notte?',
      subtitle: 'Iniziare la giornata al 4% è uno sport estremo.',
      pastLabel: 'Telefono in carica',
      jokes: [
        'Controlla che il cavo sia davvero nella presa e non solo appoggiato sul comodino.',
        'Svegliarsi con il 100% di batteria mette subito di buon umore.',
        'Presa inserita, fulmine sullo schermo: missione compiuta.',
      ],
    },
    'opt-gym-bag': {
      title: 'Borsone palestra (scarpe, asciugamano, ricambio)?',
      subtitle: 'Arrivare in palestra senza scarpe da ginnastica è una tragedia.',
      pastLabel: 'Borsone palestra pronto',
      jokes: [
        'Arrivare allo spogliatoio senza le scarpe da ginnastica ti trasforma subito in spettatore.',
        'Ciabatte per la doccia e lucchetto dentro? Ottimo.',
        'Borsone completo: oggi l’allenamento non ha scuse.',
      ],
    },
    'opt-pet-walk-kit': {
      title: 'Guinzaglio, sacchetti e lettiera a posto?',
      subtitle: 'Nessuno vuole ritrovarsi al parco senza sacchetti.',
      pastLabel: 'Kit passeggiata animali pronto',
      jokes: [
        'Ritrovarsi al parchetto senza sacchetti sotto lo sguardo del quartiere è panico puro.',
        'Guinzaglio, sacchetti e bottiglietta: passeggiata da dieci e lode.',
        'Tutto pronto in mano: coda che scodinzola approvata.',
      ],
    },
    'opt-kids-baby-bag': {
      title: 'Borsa bimbi / cambio pronta con tutto?',
      subtitle: 'L’unica cosa che dimentichi è matematicamente quella che servirà tra 5 minuti.',
      pastLabel: 'Borsa bimbi pronta',
      jokes: [
        'Pannolini, salviette, ricambio e ciuccio: dimenticane uno e scatterà l’emergenza in auto.',
        'Uno snack extra in borsa risolve più crisi di un intero comitato.',
        'Borsa al completo: uscite serene per tutti.',
      ],
    },
    'opt-clean-socks': {
      title: 'Calzini puliti e senza buchi?',
      subtitle: 'Zero imbarazzo se ti capita di togliere le scarpe.',
      pastLabel: 'Calzini controllati',
      jokes: [
        'Nessun buco a tradimento proprio oggi.',
        'Due calzini dello stesso colore: già una vittoria mattutina.',
        'Controllo lampo e scarpe ai piedi senza pensieri.',
      ],
    },
    'opt-check-in-message': {
      title: 'Hai scritto a casa quando esci o arrivi?',
      subtitle: 'Manda un messaggio veloce in un tocco su WhatsApp o SMS.',
      pastLabel: 'Messaggio di conferma inviato',
      jokes: [
        'Manda quel “sono arrivato” prima che parta il terzo squillo preoccupato della mamma.',
        'Un messaggio di tre parole regala serenità a chi ti vuole bene.',
        'Un tocco e spunti anche il pensiero dei messaggi.',
      ],
    },
    'opt-handkerchief-towel': {
      title: 'Fazzoletto o asciugamano tascabile in borsa?',
      subtitle: 'Salva sempre quando nei bagni pubblici manca la carta.',
      pastLabel: 'Fazzoletto tascabile preso',
      jokes: [
        'Mai più mani asciugate sui jeans davanti a un asciugatore rotto.',
        'Piccolo, leggero e salvavita nelle giornate afose.',
        'Un dettaglio furbo che ti fa ringraziare di averlo preso.',
      ],
    },
    'opt-clothes-zipper-lint': {
      title: 'Vestiti puliti, senza pelucchi e cerniere chiuse?',
      subtitle: 'Scansione rapida prima di aprire il portone.',
      pastLabel: 'Abbigliamento controllato',
      jokes: [
        'Nessuno avrà mai il coraggio di dirti che hai la cerniera aperta: controlla tu.',
        'Una passata di rullo levapelucchi se hai un gatto bianco e indossi il nero.',
        'Tutto dritto, pulito e chiuso: puoi uscire con stile.',
      ],
    },
    'opt-mask-sanitizer': {
      title: 'Gel igienizzante o mascherina di scorta?',
      subtitle: 'Comodissimi sui mezzi affollati e nei luoghi pieni.',
      pastLabel: 'Igienizzante / mascherina presi',
      jokes: [
        'Quando in metro qualcuno inizia a tossire a mezzo metro, il gel è il tuo migliore amico.',
        'Una goccia prima di mangiare al volo fuori casa fa sempre comodo.',
        'Piccolo flacone in borsa, grande praticità.',
      ],
    },
    'opt-bag-zippers-closed': {
      title: 'Tutte le cerniere di borsa e zaino chiuse?',
      subtitle: 'Proteggi le tasche in mezzo alla folla e sui mezzi.',
      pastLabel: 'Cerniere borsa chiuse',
      jokes: [
        'Uno zaino aperto in metro è un invito gratuito a tutti i curiosi.',
        'Evita che le chiavi o il portafoglio decidano di scendere alla fermata prima di te.',
        'Un giro veloce delle zip e cammini tranquillo.',
      ],
    },
    'opt-lucky-charm-accessories': {
      title: 'Anello, orologio o portafortuna indossati?',
      subtitle: 'Assicurati che i tuoi oggetti preferiti non restino sul lavandino.',
      pastLabel: 'Accessori controllati',
      jokes: [
        'Evita il colpo al cuore di accorgerti che hai lasciato l’anello accanto al sapone.',
        'Orologio al polso, collana al collo: sei completo.',
        'Un’occhiata rapida e non dimentichi i tuoi pezzi del cuore.',
      ],
    },
    'opt-morning-prayer-intention': {
      title: 'Hai preso un momento di respiro o buon proposito?',
      subtitle: 'Una pausa serena prima di tuffarti nella giornata.',
      pastLabel: 'Buon proposito mattutino fatto',
      jokes: [
        'Un respiro profondo prima di guardare le notifiche cambia il ritmo della mattina.',
        'Cinque secondi di calma adesso valgono un’ora di pazienza nel traffico.',
        'Testa centrata e sorriso pronto: buona giornata!',
      ],
    },
    'opt-kettle-teapot': {
      title: 'Hai spento il gas sotto la moka?',
      subtitle: 'Il grande classico italiano: moka spenta, guarnizione salva.',
      pastLabel: 'Gas sotto la moka spento',
      jokes: [
        'Lasciare la moka sul fuoco sveglia l’intero condominio con profumo di gomma bruciata.',
        'Il caffè è già salito e l’hai pure bevuto — controlla che il fornello piccolo sia proprio spento!',
        'Niente panico in ascensore pensando alla moka che borbotta da sola in cucina.',
      ],
    },
    'opt-airfryer-toaster': {
      title: 'Friggitrice ad aria / tostapane / fornetto spenti?',
      subtitle: 'Fai riposare anche i piccoli elettrodomestici sul piano cucina.',
      pastLabel: 'Elettrodomestici cucina spenti',
      jokes: [
        'Il tostapane adora fare finta di essere spento mentre continua a scaldare briciole.',
        'Un’occhiata a spie e spine prima di chiudere la cucina.',
        'Piano cucina freddo e silenzioso: sei a posto.',
      ],
    },
    'opt-recycling-day': {
      title: 'Oggi tocca esporre la differenziata?',
      subtitle: 'Se salti il giorno giusto i sacchi restano sul balcone fino alla prossima settimana.',
      pastLabel: 'Differenziata controllata',
      jokes: [
        'Plastica, carta o umido? Sbagliare giorno trasforma il balcone in un magazzino.',
        'Metti fuori il mastello adesso prima di sentire il camion passare domani all’alba.',
        'Calendario raccolta rispettato: cittadino modello del condominio.',
      ],
    },
    'opt-stosslueften-window': {
      title: 'Finestre e tapparelle chiuse?',
      subtitle: 'Dopo aver cambiato aria, assicurati di aver richiuso tutto.',
      pastLabel: 'Finestre e tapparelle chiuse',
      jokes: [
        '“Apro giusto cinque minuti per cambiare aria” e poi restano spalancate fino a sera.',
        'Tapparelle giù o ben ferme, così se tira vento non sembra un film d’azione sul balcone.',
        'Controlla le stanze al volo: zero correnti e zero sorprese.',
      ],
    },
    'opt-garage-garden-gate': {
      title: 'Basculante del garage / cancello chiuso?',
      subtitle: 'Spegne sul nascere il famoso “ma ho premuto il telecomando?”.',
      pastLabel: 'Garage / cancello chiusi',
      jokes: [
        'Evita di fare inversione dopo due isolati per guardare se la basculante è scesa.',
        'Aspetta quei tre secondi finché il cancello non arriva proprio a fine corsa.',
        'Tutto chiuso dietro di te: puoi accelerare sereno.',
      ],
    },
    'opt-garden-faucet': {
      title: 'Rubinetto del balcone / giardino chiuso?',
      subtitle: 'Evita la palude sul terrazzo quando torni stasera.',
      pastLabel: 'Rubinetto esterno chiuso',
      jokes: [
        'Un tubo che gocciola tutta la giornata fa arrivare una bolletta da parco acquatico.',
        'Un giro in più alla manopola e il terrazzo resta asciutto.',
        'Salva le piante dall’annegamento e il vicino dalla doccia imprevista.',
      ],
    },
    'opt-courier-neighbor-code': {
      title: 'Istruzioni corriere / portineria / vicino avvisato?',
      subtitle: 'Batti sul tempo il classico avviso “destinatario assente”.',
      pastLabel: 'Consegna corriere organizzata',
      jokes: [
        'I corrieri hanno un radar speciale: suonano esattamente due minuti dopo che sei uscito.',
        'Avvisa la portineria o scegli il punto di ritiro e il pacco è salvo.',
        'Addio bigliettino di mancata consegna nella cassetta!',
      ],
    },
    'opt-spare-key-safe': {
      title: 'La chiave di scorta è in un posto sicuro?',
      subtitle: 'Sotto lo zerbino non è più un segreto dal 1994.',
      pastLabel: 'Chiave di scorta al sicuro',
      jokes: [
        'Sotto il vaso di gerani è letteralmente il primo posto in cui guarda chiunque.',
        'Meglio affidarla a un familiare fidato che a uno zerbino parlante.',
        'Chiave di scorta protetta, testa tranquilla.',
      ],
    },
    'opt-cash-pocket': {
      title: 'Hai qualche euro in contanti di emergenza?',
      subtitle: 'Il tuo scudo contro ogni cartello “POS guasto”.',
      pastLabel: 'Contanti di scorta presi',
      jokes: [
        'L’arma segreta contro il mitico “oggi la linea del POS non va”.',
        'Dieci euro piegati nel portafoglio salvano parcheggi, caffè e imprevisti.',
        'Anche nel mondo contactless una banconota di scorta fa miracoli.',
      ],
    },
    'opt-mailbox-entry-card': {
      title: 'Chiave cassetta posta / badge portone con te?',
      subtitle: 'Eviti di aspettare sul marciapiede che esca qualche condomino.',
      pastLabel: 'Chiave portone / posta presa',
      jokes: [
        'Non accamparti davanti al portone sperando che scenda il vicino del terzo piano.',
        'Il badge magnetico in tasca ti fa entrare come un VIP del condominio.',
        'Un secondo di controllo e zero attese sul marciapiede.',
      ],
    },
    'opt-bike-lock-helmet': {
      title: 'Lucchetto bici, luci e casco pronti?',
      subtitle: 'Uscita sicura e sosta tranquilla ovunque arrivi.',
      pastLabel: 'Kit bici pronto',
      jokes: [
        'Una bici legata male sparisce più velocemente di un caffè al banco.',
        'Casco in testa e luci cariche: visibile e protetto.',
        'Tutto pronto per pedalare senza pensieri.',
      ],
    },
    'opt-winter-gloves-reflector': {
      title: 'Cappello, guanti o sciarpa presi?',
      subtitle: 'Mani calde e gola protetta dal freddo.',
      pastLabel: 'Accessori invernali presi',
      jokes: [
        'Scrivere un messaggio al freddo senza guanti trasforma le dita in ghiaccioli.',
        'Mamma approva ufficialmente sciarpa e cappello oggi.',
        'Meglio averli in tasca che rimpiangerli alla fermata del bus.',
      ],
    },
    'opt-mosquito-fan-hat': {
      title: 'Antizanzare, cappellino o ventaglio in borsa?',
      subtitle: 'Non offrirti come buffet gratuito stasera all’aperto.',
      pastLabel: 'Kit estivo pronto',
      jokes: [
        'Le zanzare estive non conoscono pietà: preparati prima dell’aperitivo.',
        'Un cappellino contro il sole delle 15 vale una giornata senza mal di testa.',
        'Kit estate in borsa: ti godi il caldo senza soffrirlo.',
      ],
    },
    'opt-rain-boots-socks': {
      title: 'Scarpe impermeabili o calzini di ricambio?',
      subtitle: 'Una giornata con i piedi bagnati dura circa dodici anni.',
      pastLabel: 'Scarpe da pioggia controllate',
      jokes: [
        'Camminare tutto il giorno con i calzini zuppi è la definizione di sofferenza.',
        'Le pozzanghere traditrici amano le scarpe di tela bianca.',
        'Piedi asciutti, umore salvo anche sotto il diluvio.',
      ],
    },
    'opt-bag-swap-transfer': {
      title: 'Hai spostato tutto dopo aver cambiato borsa o giacca?',
      subtitle: 'Controlla che chiavi, tessere e cuffie non siano rimasti nella borsa di ieri.',
      pastLabel: 'Oggetti spostati nella nuova borsa',
      jokes: [
        'Nella tasca interna della giacca di ieri ci sono quasi sicuramente le chiavi o il burrocacao.',
        'Cambiare borsa al mattino è la causa numero uno di tessere scomparse.',
        'Due secondi di controllo tra le tasche e non perdi nulla.',
      ],
    },
    'opt-period-essentials': {
      title: 'Occorrente ciclo in borsa?',
      subtitle: 'Tranquillità totale ovunque ti trovi durante la giornata.',
      pastLabel: 'Occorrente ciclo preso',
      jokes: [
        'Non si trova mai quando serve davvero — a meno che tu non controlli ora.',
        'Due pezzi nella tasca con zip e la giornata fila senza imprevisti.',
        'Piccolo controllo adesso, grande sollievo fuori casa.',
      ],
    },
    'opt-hair-tie-comb': {
      title: 'Elastico per capelli / mini spazzola con te?',
      subtitle: 'Appena arriva il caldo o il vento, un elastico vale oro.',
      pastLabel: 'Elastico / spazzola presi',
      jokes: [
        'Gli elastici per capelli scompaiono in un’altra dimensione proprio quando tira vento.',
        'Uno al polso o in borsa salva il look in tre secondi netti.',
        'Zero lotta contro i capelli in faccia per strada.',
      ],
    },
    'opt-lipbalm-handcream': {
      title: 'Burrocacao, crema mani o pochette ritocco in borsa?',
      subtitle: 'I primi due oggetti a restare indietro quando cambi borsa.',
      pastLabel: 'Burrocacao / pochette presi',
      jokes: [
        'Sempre i primi dispersi in azione appena cambi zaino o borsa.',
        'Con il vento freddo il burrocacao diventa un bene di prima necessità.',
        'Pochette dentro: pronto a qualsiasi ritocco al volo.',
      ],
    },
    'opt-shoe-bandaid-tights': {
      title: 'Cerotti per vesciche / collant di ricambio in borsa?',
      subtitle: 'Salvano la giornata se le scarpe nuove decidono di dichiararti guerra.',
      pastLabel: 'Cerotti / ricambio presi',
      jokes: [
        'Le scarpe nuove sembrano comodissime in negozio e letali al trecentesimo metro.',
        'Due cerotti in borsa trasformano una marcia dolorosa in una passeggiata.',
        'Un paio di collant di scorta salva l’intera serata in dieci secondi.',
      ],
    },
    'opt-hair-styler-unplugged': {
      title: 'Piastra / Phon staccato dalla presa?',
      subtitle: 'Scatta una foto prova così il dubbio non ti segue fino al lavoro.',
      pastLabel: 'Piastra / phon staccati',
      jokes: [
        '“Ho staccato la piastra?” è il thriller psicologico più intenso delle 8:30 del mattino.',
        'Guarda la spina penzolare libera sul lavandino — solo così il cervello ti crede.',
        'Una foto da due secondi e sul tram pensi solo al caffè.',
      ],
    },
    'opt-night-safe-return': {
      title: 'Rientro serale organizzato e contatto fidato avvisato?',
      subtitle: 'Manda un messaggio veloce a chi ti sta a cuore.',
      pastLabel: 'Piano rientro serale pronto',
      jokes: [
        'Condividi l’orario o un messaggio veloce e goditi la serata senza ansie.',
        'Batteria carica e piano per tornare a casa: la base di ogni bella uscita.',
        'Un tocco per avvisare chi ti aspetta e via.',
      ],
    },
    'opt-candle-incense': {
      title: 'Candele, incensi e diffusori spenti?',
      subtitle: 'Importante quanto i fornelli: spegni ogni fiamma prima di uscire.',
      pastLabel: 'Candele e incensi spenti',
      jokes: [
        'Non lasciare che una candela profumata trasformi il salotto in un film d’azione.',
        'Controlla anche la candelina dimenticata in bagno.',
        'Tutto spento: l’unico profumo stasera sarà quello giusto.',
      ],
    },
    'opt-wet-laundry': {
      title: 'Hai lasciato panni bagnati dentro la lavatrice?',
      subtitle: 'Salvali prima che prendano quel tipico odore da bucato dimenticato.',
      pastLabel: 'Lavatrice controllata',
      jokes: [
        'Ritrovare il bucato umido dopo dieci ore significa rifare il lavaggio con profonda tristezza.',
        'Stendi adesso in cinque minuti e stasera ti senti un genio.',
        'Lavatrice vuota, vestiti profumati: vittoria pulita.',
      ],
    },
    'opt-counter-food': {
      title: 'Hai lasciato cibo deperibile sul piano cucina?',
      subtitle: 'Controlla che latte, formaggi o avanzi siano tornati in frigo.',
      pastLabel: 'Cibo sul tavolo sistemato',
      jokes: [
        'Il latte lasciato fuori fino a cena avvia in autonomia la produzione di ricotta.',
        'Un’occhiata rapida al tavolo e salvi sia la cena che la spesa.',
        'Tutto al fresco nel frigo: cucina promossa.',
      ],
    },
    'opt-earthquake-kit': {
      title: 'Kit d’emergenza (torcia e powerbank) pronto?',
      subtitle: 'Acqua, torcia e batteria di riserva sempre pronti e raggiungibili.',
      pastLabel: 'Kit d’emergenza controllato',
      jokes: [
        'Speri di non aprirlo mai, ma sapere dov’è e che le pile funzionano dà grande calma.',
        'Una torcia carica batte sempre il panico al buio durante un blackout.',
        'Controllo rapido ogni tanto: tutto pronto in un punto fisso.',
      ],
    },
    'opt-bills-due': {
      title: 'Hai bollette, affitto o scadenze in arrivo oggi?',
      subtitle: 'Evita more inutili prima di mezzanotte.',
      pastLabel: 'Scadenze e bollette controllate',
      jokes: [
        'Non fare beneficenza involontaria alla banca con una mora per un giorno di ritardo.',
        'Bollette, bollo, rata: due minuti adesso e zero sorprese.',
        'Controlla l’app bancaria una volta e chiudi il pensiero.',
      ],
    },
    'opt-parking-remote': {
      title: 'Telecomando garage / cancello con te?',
      subtitle: 'Entri diretto senza bloccare tutta la via.',
      pastLabel: 'Telecomando garage preso',
      jokes: [
        'Evita di fissare tristemente la sbarra chiusa dal sedile di guida.',
        'Telecomando in tasca o in auto: entri liscio al primo clic.',
        'Controlla anche che la lucina lampeggi ancora!',
      ],
    },
    'opt-birthday-anniversary': {
      title: 'È il compleanno o anniversario di qualcuno oggi?',
      subtitle: 'Niente panico alle 23:54 con gli auguri fuori tempo massimo.',
      pastLabel: 'Auguri controllati',
      jokes: [
        'Batti sul tempo la scarica di adrenalina delle 23:52: “Oddio, era oggi il suo compleanno!”.',
        'Un messaggio sentito adesso vale oro e salva amicizie storiche.',
        'Controlla il calendario un secondo e fai un figurone.',
      ],
    },
    'opt-holiday-cash-treats': {
      title: 'Dolci, pensierini o bustine pronti per le visite di festa?',
      subtitle: 'Pronto per accogliere parenti e ospiti senza corse dell’ultimo minuto.',
      pastLabel: 'Dolci e pensierini di festa pronti',
      jokes: [
        'Tutto pronto sul tavolo prima che suoni il primo parente al citofono.',
        'Zero corse disperate in pasticceria all’ora di pranzo.',
        'Ospitalità organizzata al centimetro: ti godi la festa sereno.',
      ],
    },
    'opt-event-gift-envelope': {
      title: 'Regalo o busta per matrimonio / festa preso?',
      subtitle: 'Doppio controllo prima di uscire così il regalo viene davvero con te.',
      pastLabel: 'Regalo / busta evento presi',
      jokes: [
        'Assicurati che il regalo esca davvero di casa insieme a te.',
        'Busta nella tasca interna della giacca: controlla con la mano adesso!',
        'Arrivare alla festa senza panico da regalo dimenticato non ha prezzo.',
      ],
    },
    'opt-event-ticket-qr': {
      title: 'Biglietto concerto / partita / evento e QR salvati?',
      subtitle: 'Salva il QR offline prima che la rete sparisca davanti allo stadio.',
      pastLabel: 'Biglietto / QR salvati',
      jokes: [
        'Davanti ai cancelli dello stadio il segnale sparisce per magia: salva lo screenshot.',
        'Biglietto nel Wallet, luminosità pronta e passi al volo.',
        'Niente panico mentre dietro di te spingono cento persone.',
      ],
    },
    'opt-exam-docs-id': {
      title: 'Convocazione / documenti ufficiali e documento d’identità?',
      subtitle: 'Ultimo controllo cartellina prima di ogni appuntamento importante.',
      pastLabel: 'Documenti e convocazione pronti',
      jokes: [
        'Carta d’identità, ricevuta e moduli: oggi non ti rimanda indietro nessuno.',
        'Un’occhiata dentro la cartellina prima di uscire vale metà della calma.',
        'Tutto pronto e ordinato: vai dritto all’obiettivo.',
      ],
    },
    'opt-phone-silent-meeting': {
      title: 'Telefono in silenzioso prima di riunione, esame o spettacolo?',
      subtitle: 'Tieni le sale silenziose al riparo da suonerie epiche.',
      pastLabel: 'Telefono silenziato',
      jokes: [
        'Non diventare il protagonista indesiderato della sala per una notifica a tutto volume.',
        'Silenziato davvero, non solo con il volume a metà!',
        'Un tocco sul tasto silenzioso e salvi la reputazione.',
      ],
    },

    // === DYNAMIC WEATHER & SMART ALERT JOKE POOLS ===
    'weather-rain-laundry': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Non regalare al bucato appena steso un secondo risciacquo gratuito sul balcone.',
        'Ritira i panni adesso prima che le gocce facciano gara con te.',
        'Il bucato asciutto dentro batte sempre le maglie fradicie stasera.',
      ],
    },
    'weather-storm-plugs': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Risparmia a router e TV la roulette dei fulmini oggi.',
        'Temporale in vista: fissa sedie e vasi sul balcone prima che decollino.',
        'Due spine staccate adesso, zero elettronica fritta stasera.',
      ],
    },
    'weather-freeze-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Evita il pattinaggio artistico involontario sul marciapiede ghiacciato.',
        'Scarpe con grip, guanti e tubi protetti: oggi il freddo fa sul serio.',
        'Scarpette estive vietate: il ghiaccio non perdona.',
      ],
    },
    'weather-temp-swing': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Mattina da giubbotto, pranzo da maniche corte, sera da sciarpa: vestiti a cipolla!',
        'La giornata cambia stagione tre volte: gli strati vincono sempre.',
        'Mamma ha ragione almeno oggi: portati una felpa nello zaino.',
      ],
    },
    'weather-heat-car': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'L’auto al sole diventa un forno in venti minuti: togli powerbank, farmaci e profumi.',
        'Nessuna batteria o medicina sopravvive sul cruscotto a quaranta gradi.',
        'Un’occhiata rapida sui sedili prima di chiudere lo sportello.',
      ],
    },
    'weather-pollen-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Evita la maratona di starnuti in pubblico: prendi antistaminico e fazzoletti.',
        'Oggi il polline fa gli straordinari, meglio non farsi trovare impreparati.',
        'Occhiali da sole e fazzoletti in tasca: difesa completa.',
      ],
    },
    'smart-battery-low': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Guardare Google Maps in strada al 4% è sport estremo puro.',
        'Prendi cavo o powerbank ora, prima che il telefono ti saluti sul più bello.',
        'Una tacca rossa adesso significa panico tra un’ora.',
      ],
    },
    'smart-sunset-approaching': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Niente caccia alle chiavi al buio davanti al portone stasera.',
        'Tra poco cala il sole: luci, giacca e rientro tutto sistemato?',
        'Organizzati prima del tramonto e la serata fila liscia.',
      ],
    },
    'smart-sunday-evening': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Addio caccia al calzino e alle chiavi con un occhio solo lunedì mattina.',
        'Cinque minuti la domenica sera ti regalano venti minuti di pace lunedì.',
        'Sveglia impostata e zaino pronto: goditi il resto della serata.',
      ],
    },
    'smart-month-end-bills': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Dieci secondi adesso evitano regali involontari in more alla banca.',
        'Bollette, carta e affitto controllati: inizi il mese nuovo pulito.',
        'Chiudi tutte le scadenze ora e dimenticati la burocrazia.',
      ],
    },
    'smart-late-night': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Non fissare il soffitto alle due chiedendoti se la porta è chiusa.',
        'Porta, gas e sveglia a posto: puoi finalmente crollare sul cuscino.',
        'Zero spedizioni notturne in cucina in pantofole stanotte.',
      ],
    },
    'smart-stale-parking': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Abbiamo tenuto in memoria il tuo parcheggio: aprilo sulla mappa con un tocco.',
        'Risposta immediata al mistero “in che traversa l’ho messa ieri?”.',
        'Auto ritrovata al primo colpo, giro dell’isolato annullato.',
      ],
    },
    'smart-tomorrow-rain': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Risparmia al te stesso assonnato di domani la caccia all’ombrello.',
        'Metti già stivaletti e ombrello vicino alla porta: domani ti ringrazierai.',
        'La pioggia di domani mattina non ti coglierà impreparato.',
      ],
    },
  },

  weatherJokes: {
    rain: [
      'Non rientrare a casa conciato come un piccione fradicio.',
      'La piega ai capelli resiste esattamente tre minuti sotto questa pioggia.',
      '“Ma va, oggi non piove” è la frase che precede sempre il diluvio.',
      'Prendi l’ombrello adesso, così i calzini arrivano vivi a stasera.',
    ],
    'cold-evening': [
      'Non fidarti del sole di mezzogiorno per poi battere i denti alle 19.',
      'Chi dice “io non ho mai freddo” finisce sempre a chiedere in prestito una giacca.',
      'Stasera rinfresca parecchio: metti una giacca o ti prendi un colpo d’aria!',
      'Sole adesso, aria pungente al rientro — portati uno strato in più.',
    ],
    wind: [
      'Se lasci una finestra socchiusa, le tende oggi ballano da sole in salotto.',
      'Raffiche forti in arrivo: controlla tapparelle e porta del balcone.',
      'Il vento di oggi è pronto a ridisegnarti l’acconciatura gratis.',
      'Chiudi bene gli infissi prima che casa diventi una galleria del vento.',
    ],
    sun: [
      'Senza occhiali da sole oggi sembri accigliato in ogni foto.',
      'Sole a picco: porta l’acqua prima che arrivi il mal di testa pomeridiano.',
      'Oggi il sole fa gli straordinari, esci preparato.',
      'Occhiali e borraccia presi: niente caccia disperata ai marciapiedi all’ombra.',
    ],
  },

  customFallbacks: [
    'L’hai aggiunto tu, quindi il te stesso del futuro ci tiene eccome.',
    'Non saltare proprio la tua regola personale per poi arrabbiarti dopo.',
    'Tre secondi di controllo ora zittiscono tre ore di dubbi più tardi.',
    'Dai un’occhiata veloce e libera un po’ di RAM mentale.',
    'Spuntalo adesso così non ci pensi più fino a stasera.',
    'Un tocco qui e un pensiero in meno in giro per la città.',
  ],

  routineJokes: [
    'Controllo lampo di 10 secondi: porta, gas, moka, chiavi — niente retromarcia dall’ascensore!',
    'Sguardo veloce prima di scendere: fornelli spenti, chiavi in tasca, portafoglio preso?',
    'Il te stesso di tra dieci minuti ti prega: spunta ora e viaggia sereno.',
    'Ultima chiamata prima del portone! Porta, gas e chiavi tutto a posto?',
    'Cinque secondi adesso tengono lontano il fabbro della domenica e l’ansia di tutto il giorno.',
  ],

  peaceQuips: (time, count) => [
    `Alle ${time} hai chiuso ${count} ${count === 1 ? 'controllo' : 'controlli'}. Se tra dieci minuti il cervello dice “e la moka?”, fagli vedere questa schermata.`,
    `${count} ${count === 1 ? 'voce sigillata' : 'voci sigillate'} alle ${time}! Il ritorno in ascensore oggi è ufficialmente vietato.`,
    `Tutto confermato alle ${time} (${count}/${count}). Oggi il panico improvviso sul marciapiede resta a casa.`,
    `Registrato alle ${time}: zero fabbro, zero drammi, solo una bella giornata davanti.`,
  ],

  trollPools: {
    rain: [
      {
        title: 'Avviso direttamente dalla Mamma… 🌧️',
        body: 'Non hai fatto il controllo oggi e fuori viene giù il diluvio! Se sei uscito senza ombrello ti prendi un raffreddore sicuro — poi non dirmi che non te l’avevo detto!',
      },
      {
        title: 'Allerta piccione fradicio ☔',
        body: 'Zero controlli oggi e piove forte. Senza ombrello i tuoi capelli reggono tre minuti scarsi, avvisato!',
      },
      {
        title: 'Ultime parole famose 🌧️',
        body: '“Ma no, sono solo due nuvole” — detto prima di fare il bagno vestito alla fermata del bus. Spero almeno nei calzini asciutti!',
      },
      {
        title: 'Panni sul balcone? 👀🌧️',
        body: 'Non hai aperto l’app oggi e sta piovendo: dimmi che hai chiuso le finestre e ritirato lo stendino!',
      },
    ],
    'cold-evening': [
      {
        title: 'Messaggio urgente della Mamma… 🧥',
        body: 'Stasera cala il freddo e sei uscito leggero senza controllare! Ti prendi un colpo d’aria alla schiena — almeno una giacca l’hai presa?',
      },
      {
        title: 'Allerta brividi alla fermata 🥶',
        body: 'Ti sei fidato del sole di mezzogiorno? Alle sette di sera starai contrattando per una felpa. Oggi niente spunta!',
      },
      {
        title: 'Club “Tanto io non ho freddo” 🧣',
        body: 'Zero controlli oggi e stasera fa fresco davvero. Dimmi che hai almeno una maglia in più nello zaino!',
      },
      {
        title: 'Attenzione al colpo d’aria 🌬️',
        body: 'Uscito senza passare da Sei sicuro? Stasera l’aria punge: copri la gola quando torni a casa!',
      },
    ],
    wind: [
      {
        title: 'Tapparelle che sbattono? 💨',
        body: 'Oggi tira un vento assurdo e non hai spuntato la lista! Dimmi che finestre e tapparelle sono ben chiuse.',
      },
      {
        title: 'Festa delle tende in salotto 🌪️',
        body: 'Se hai lasciato una finestra socchiusa per cambiare aria, adesso il salotto sembra una galleria del vento.',
      },
      {
        title: 'Balcone a rischio decollo 💨',
        body: 'Raffiche fortissime fuori e oggi nessuna spunta: lo stendino è ancora sul tuo balcone o già dal vicino?',
      },
      {
        title: 'Acconciatura in pericolo 👀💨',
        body: 'Vento forte oggi e lista ancora vuota — speriamo almeno che la porta del balcone sia chiusa bene!',
      },
    ],
    sun: [
      {
        title: 'Allerta foto con gli occhi strizzati 🕶️',
        body: 'Fuori c’è un sole pazzesco e oggi hai saltato il controllo! Senza occhiali da sole oggi sembri arrabbiato in ogni scatto.',
      },
      {
        title: 'Sole a pieni giri ☀️',
        body: 'Oggi picchia forte! Se sei uscito senza acqua e senza controllo, stasera arriva il mal di testa da caldo.',
      },
      {
        title: 'Operazione ombra ☀️',
        body: 'Scappato fuori senza aprire Sei sicuro? Dimmi almeno che hai preso borraccia e occhiali da sole!',
      },
      {
        title: 'Auto al sole? 🔥',
        body: 'Sole fortissimo oggi e nessuna spunta: controlla di non aver lasciato powerbank o occhiali sul cruscotto!',
      },
    ],
    inactive: [
      {
        title: 'Prima di bloccarti in ascensore… 🚪',
        body: 'Oggi zero controlli! Porta chiusa a chiave, gas sotto la moka spento — o tra dieci minuti parte il panico?',
      },
      {
        title: 'Il fabbro la domenica costa caro 🔑',
        body: 'Sei volato fuori senza spuntare nulla! Chiavi in tasca, moka spenta, piastra staccata: sei proprio sicuro?',
      },
      {
        title: 'La moka ti sta pensando ☕🔥',
        body: 'Sembra che oggi tu sia uscito di corsa saltando la lista. Cinque secondi adesso ti risparmiano un ritorno a piedi.',
      },
      {
        title: 'Tra 10 minuti il cervello ti chiama 👀',
        body: 'Fai una spunta veloce prima che arrivi quel classico “aspetta, ma ho chiuso il portone?” a tre fermate da casa.',
      },
    ],
  },

  sounds: {
    'door-lock': {
      label: 'Serratura porta',
      shortLabel: 'Serratura',
      desc: 'Scatto nitido della mandata',
    },
    'stove-fire': {
      label: 'Fornello gas',
      shortLabel: 'Gas',
      desc: 'Scintilla del gas e soffio di fiamma',
    },
    'cold-wind': {
      label: 'Vento freddo',
      shortLabel: 'Vento',
      desc: 'Fischio di brezza invernale',
    },
    'car-beep': {
      label: 'Bip chiusura auto',
      shortLabel: 'Auto',
      desc: 'Doppio bip nitido dell’auto',
    },
    'pill-shake': {
      label: 'Flacone pillole',
      shortLabel: 'Pillole',
      desc: 'Doppio tintinnio del flacone',
    },
    'power-switch': {
      label: 'Interruttore luce',
      shortLabel: 'Interruttore',
      desc: 'Clic deciso di interruttore elettrico',
    },
    'timer-ding': {
      label: 'Campanello timer',
      shortLabel: 'Timer',
      desc: 'Classico ding caldo da cucina',
    },
    'cat-meow': {
      label: 'Miao del gatto',
      shortLabel: 'Miao',
      desc: 'Un simpatico miagolio di promemoria',
    },
    'keys-jingle': {
      label: 'Tintinnio chiavi',
      shortLabel: 'Chiavi',
      desc: 'Suono metallico del mazzo di chiavi',
    },
    'door-knock': {
      label: 'Bussata porta',
      shortLabel: 'Toc-toc',
      desc: 'Classico toc-toc sul legno',
    },
    'rain-drop': {
      label: 'Suono di pioggia',
      shortLabel: 'Pioggia',
      desc: 'Pioggia vera che cade fuori',
    },
    'dog-bark': {
      label: 'Bau giocoso',
      shortLabel: 'Bau',
      desc: 'Doppio «bau-bau!» simpatico',
    },
    'card-beep': {
      label: 'Bip contactless',
      shortLabel: 'Carta',
      desc: '«Bip!» nitido da metro o POS',
    },
    'zipper-zip': {
      label: 'Cerniera zip',
      shortLabel: 'Zip',
      desc: '«Ziiip!» deciso da zaino ben chiuso',
    },
    'perfume-spritz': {
      label: 'Spruzzo profumo',
      shortLabel: 'Spray',
      desc: 'Doppio «psss-psss!» fresco di profumo',
    },
    'message-pop': {
      label: 'Pop messaggio',
      shortLabel: 'Chat',
      desc: '«Plop!» soddisfacente di messaggio inviato',
    },
    'cabin-chime': {
      label: 'Ding-dong aereo',
      shortLabel: 'Cabina',
      desc: 'Classico segnale cinture in volo',
    },
    'earbud-connect': {
      label: 'Cuffie connesse',
      shortLabel: 'Cuffie',
      desc: 'Accordo pulito di pairing Bluetooth',
    },
    'paper-stamp': {
      label: 'Timbro approvato',
      shortLabel: 'Timbro',
      desc: 'Colpo deciso di timbro sui documenti',
    },
    'bike-bell': {
      label: 'Campanello bici',
      shortLabel: 'Bici',
      desc: 'Classico «drin-drin!» in ottone',
    },
    'coffee-pour': {
      label: 'Caffè versato',
      shortLabel: 'Caffè',
      desc: 'Caffè o tè caldo che scende in tazzina',
    },
    'sparkle-shing': {
      label: 'Scintillio finale',
      shortLabel: 'Brillo',
      desc: 'Tocco cristallino per l’ultimo controllo',
    },
    'soft-chime': {
      label: 'Accordo morbido',
      shortLabel: 'Armonia',
      desc: 'Suono caldo e rilassante',
    },
    lagoon: {
      label: 'Laguna',
      shortLabel: 'Laguna',
      desc: 'Il lieve tonfo di una goccia che cade nell’acqua',
    },
    sunset: {
      label: 'Tramonto',
      shortLabel: 'Tramonto',
      desc: 'Il suono caldo e sordo di un colpetto sul legno',
    },
    aurora: {
      label: 'Aurora',
      shortLabel: 'Aurora',
      desc: 'Un tintinnio cristallino che sfuma dolcemente',
    },
    blossom: {
      label: 'Fiore di ciliegio',
      shortLabel: 'Ciliegio',
      desc: 'Un lieve fruscio e un delicato tintinnio di porcellana',
    },
    forest: {
      label: 'Pineta',
      shortLabel: 'Pineta',
      desc: 'Un rametto si spezza tra gli aghi di pino che frusciano',
    },
    harbor: {
      label: 'Ora blu',
      shortLabel: 'Ora blu',
      desc: 'La campana di una boa sullo sciabordio delle onde',
    },
    dunes: {
      label: 'Dune',
      shortLabel: 'Dune',
      desc: 'Il sussurro della sabbia al vento',
    },
    neon: {
      label: 'Città al neon',
      shortLabel: 'Neon',
      desc: 'Un breve ronzio elettronico che scende di tono',
    },
    lavender: {
      label: 'Lavanda',
      shortLabel: 'Lavanda',
      desc: 'Il lieve schiocco del tappo di una boccetta di vetro',
    },
    reef: {
      label: 'Barriera corallina',
      shortLabel: 'Corallo',
      desc: 'Piccole bolle che risalgono in acqua',
    },
    alpine: {
      label: 'Vetta innevata',
      shortLabel: 'Vetta',
      desc: 'Lo scricchiolio di un passo sulla neve fresca',
    },
    cappadocia: {
      label: 'Cappadocia',
      shortLabel: 'Cappadocia',
      desc: 'Il soffio profondo del bruciatore di una mongolfiera',
    },
    silent: {
      label: 'Silenzioso',
      shortLabel: 'Muto',
      desc: 'Solo avviso visivo e vibrazione',
    },
  },

  dynamic: {
    rainUmbrella: (pct) => ({
      title: 'Hai preso l’ombrello?',
      subtitle: `${pct}% di probabilità di pioggia oggi`,
      pastLabel: 'Ombrello preso',
    }),
    rainLaundry: (pct) => ({
      title: 'Hai ritirato i panni dal balcone?',
      subtitle: `${pct}% pioggia prevista`,
      pastLabel: 'Panni ritirati dal balcone',
    }),
    stormPlugs: () => ({
      title: 'Temporale in arrivo — spine e oggetti sul balcone al sicuro?',
      subtitle: 'Allerta temporale oggi',
      pastLabel: 'Casa protetta dal temporale',
    }),
    freezeAlert: (tempStr, isSnow) => ({
      title: `Allerta gelo (${tempStr}) — scarpe adatte, caldaia e tubi OK?`,
      subtitle: isSnow ? `Neve / gelo (${tempStr})` : `Temperature rigide (${tempStr})`,
      pastLabel: 'Precauzioni gelo controllate',
    }),
    tempSwing: (deltaStr, maxStr, minStr) => ({
      title: `Sbalzo di ${deltaStr} oggi — ti sei vestito a strati?`,
      subtitle: `${maxStr} → ${minStr}`,
      pastLabel: 'Vestito a cipolla',
    }),
    coldJacket: (minStr) => ({
      title: 'Hai preso una giacca per stasera?',
      subtitle: `Stasera scende a ${minStr}`,
      pastLabel: 'Giacca presa',
    }),
    strongWind: (windStr) => ({
      title: 'Finestre e tapparelle ben chiuse?',
      subtitle: `Vento forte (${windStr})`,
      pastLabel: 'Finestre controllate per il vento',
    }),
    strongSun: (maxStr) => ({
      title: 'Occhiali da sole e acqua presi?',
      subtitle: `Sole intenso (${maxStr})`,
      pastLabel: 'Occhiali e acqua presi',
    }),
    heatCar: (maxStr, uv) => ({
      title: 'Niente powerbank, profumi o farmaci lasciati nell’auto al sole!',
      subtitle: `Caldo ${maxStr} · UV ${uv}`,
      pastLabel: 'Oggetti sensibili al caldo controllati',
    }),
    pollenAlert: (aqi) => ({
      title: 'Polline / polveri alti oggi — antistaminico o fazzoletti con te?',
      subtitle: typeof aqi === 'number' ? `AQI ${aqi}` : 'Allerta polline alta',
      pastLabel: 'Kit allergia / polline pronto',
    }),
    batteryLow: (pct) => ({
      title: `Telefono al ${pct}% — hai preso cavo o powerbank?`,
      subtitle: `Batteria attuale ${pct}%`,
      pastLabel: 'Cavo / powerbank presi',
    }),
    sunsetApproaching: (hhmm) => ({
      title: `Tramonto alle ${hhmm} — chiavi, luci e rientro organizzati?`,
      subtitle: `Tramonto ${hhmm}`,
      pastLabel: 'Preparazione sera completata',
    }),
    sundayEvening: () => ({
      title: 'Domani è lunedì — sveglia, vestiti e zaino pronti?',
      subtitle: 'Scudo domenica sera',
      pastLabel: 'Lunedì preparato',
    }),
    monthEndBills: () => ({
      title: 'Fine mese — bollette, carte o affitto in scadenza?',
      subtitle: 'Radar scadenze fine mese',
      pastLabel: 'Pagamenti di fine mese controllati',
    }),
    lateNight: () => ({
      title: 'Si è fatto tardi — porta, gas e sveglia tutto a posto?',
      subtitle: 'Controllo sicurezza notturno',
      pastLabel: 'Controllo notturno completato',
    }),
    staleParking: (ageLabel) => ({
      title: `Hai parcheggiato ${ageLabel} — l’auto è ancora lì?`,
      subtitle: 'Posizione parcheggio salvata',
      pastLabel: 'Parcheggio verificato',
    }),
    tomorrowWeather: (pct, rainFocus, minStr) => ({
      title: rainFocus
        ? `${pct}% pioggia domani mattina — prepara già ombrello e scarpe vicino alla porta!`
        : `${minStr} domani mattina — prepara già cappotto pesante e guanti stasera!`,
      subtitle: rainFocus ? `${pct}% pioggia domani` : `${minStr} domani mattina`,
      pastLabel: 'Pronto per il meteo di domani',
    }),
    weatherCodes: {
      storm: 'Temporale',
      snow: 'Neve',
      rain: 'Pioggia',
      clear: 'Sereno',
      partlyCloudy: 'Parzialmente nuvoloso',
      foggy: 'Nebbia',
      mild: 'Mite',
    },
    compactHints: {
      calm: (t) => `☀️ ${t} • Giornata tranquilla`,
      rain: (p) => `🌧️ ${p}% pioggia • Ombrello`,
      cold: (t) => `🧥 ${t} stasera • Giacca`,
      wind: (w) => `💨 Vento ${w} • Finestre`,
      sun: (t) => `🕶️ ${t} • Occhiali & acqua`,
      storm: '⛈️ Temporale • Spine',
      freeze: (t) => `🥶 ${t} • Allerta gelo`,
      tempSwing: (d) => `🧅 Sbalzo ${d} • A strati`,
      pollen: '🌾 Polline alto • Allergia',
    },
    quickMessages: (greet) => [
      {
        id: 'left-safe',
        label: '🚪 Appena uscito',
        text: `${greet}sono appena uscito di casa, tutto chiuso e controllato ✓`,
      },
      {
        id: 'arrived-safe',
        label: '✅ Arrivato bene',
        text: `${greet}sono arrivato tutto bene, stai tranquillo ✓`,
      },
      {
        id: 'on-my-way',
        label: '🚗 Sto arrivando',
        text: `${greet}sono per strada, arrivo tra poco!`,
      },
      {
        id: 'checked-home',
        label: '🔐 Casa sigillata',
        text: `${greet}porta chiusa a chiave, gas spento, chiavi in tasca — esco ora!`,
      },
    ],
    medReminderBadge: {
      hourly: (h) => (h === 1 ? 'Ogni ora' : `Ogni ${h} ore`),
      off: 'Spento',
    },
    medReminderCopy: (note) => [
      {
        title: `È l’ora di ${note}! 💊`,
        body: 'Un sorso d’acqua, un tocco qui e zero dubbi più tardi.',
      },
      {
        title: `Promemoria: ${note} ⏰`,
        body: 'Prendila adesso prima di ricordartene tra tre ore.',
      },
      {
        title: `Non saltare ${note} 💧`,
        body: 'Due secondi adesso e stai sereno tutto il giorno.',
      },
    ],
    geofenceCopy: (tone, checked, time, checkedCount, totalCount) => {
      if (checked) {
        if (tone === 'calm') {
          return {
            title: 'Tutto a posto ✓',
            body: `Hai controllato tutto (${checkedCount}/${totalCount}) alle ${time ?? 'poco fa'}.`,
          };
        }
        return {
          title: 'Nessun bisogno di tornare indietro ✨',
          body: `Tutti i ${checkedCount}/${totalCount} controlli sigillati alle ${time ?? 'poco fa'}. Buona giornata!`,
        };
      }
      if (tone === 'troll') {
        return {
          title: 'Prima di bloccarti in strada… 👀',
          body: 'Ti sei allontanato da casa con zero spunte! Porta chiusa e gas sotto la moka spento — sei sicuro?',
        };
      }
      if (tone === 'calm') {
        return {
          title: 'Sei uscito di casa — sei sicuro?',
          body: 'La lista di uscita è ancora aperta. Vuoi darle un’occhiata veloce?',
        };
      }
      return {
        title: 'Sei uscito — controllo lampo! 🚪',
        body: 'Non hai ancora spuntato la lista di oggi — 5 secondi per stare tranquillo.',
      };
    },
    worryReport: {
      ranks: {
        rookie: 'Esordiente Zen 🌱',
        cautious: 'Esploratore Attento 🧭',
        master: 'Maestro Anti-Ansia 🛡️',
        zen: 'Leggenda della Serenità ✨',
      },
      subtitleZero:
        'Completa la tua prima uscita per sbloccare la Pagella della Serenità.',
      subtitleActive: (c) =>
        c === 1
          ? 'Hai spento 1 dubbio prima di uscire di casa.'
          : `Hai spento ${c} dubbi prima di uscire di casa.`,
      highlightPhoto: (title, c) =>
        `Controllo più fotografato: ${title} (${c}x)`,
      highlightParking: (c) =>
        c === 1
          ? 'Posizione parcheggio salvata 1 volta 🅿️'
          : `Posizione parcheggio salvata ${c} volte 🅿️`,
      highlightStreak: (d) =>
        d === 1
          ? 'Serie attiva da 1 giorno 🔥'
          : `Serie di serenità attiva da ${d} giorni 🔥`,
      highlightDefault: 'Ogni spunta zittisce un “ma avrò chiuso?” più tardi.',
    },
    parkingAge: {
      earlier: 'poco fa',
      yesterday: (hhmm) => `ieri alle ${hhmm}`,
      hoursAgo: (h, hhmm) => (h === 1 ? `1 ora fa (${hhmm})` : `${h} ore fa (${hhmm})`),
    },
    misc: {
      allDoneLabel: 'Tutti i controlli completati ✓',
      rushBanner: (c) => `Modalità Fretta · Solo controlli critici (${c})`,
      showAll: 'Mostra tutti',
      countdownDone: 'Tempo scaduto!',
      countdownLeft: 'rimasti',
      setTimer: 'Imposta timer',
      setHourlyReminder: 'Imposta promemoria a ore',
      sendQuickText: 'Invia messaggio rapido',
      openMap: 'Apri mappa ↗',
      savingParkingGps: 'Salvataggio posizione GPS...',
      locationDeniedRetry: 'Serve il permesso posizione · Riprova',
      locationErrorRetry: 'GPS non riuscito · Riprova',
      customDefaultSubtitle: 'Un controllo veloce per stare sereno.',
      customOptionalSubtitle: 'Il tuo controllo personale.',
      radarActive: (r) => `● Attivo · ${r}m`,
      radarOff: '○ Spento',
      homeRadarEyebrow: 'RADAR DI CASA',
      photoProofEyebrow: 'PROVA FOTO',
      photosSaved: (c) => (c === 1 ? '1 foto salvata' : `${c} foto salvate`),
      temperatureUnitLabel: 'Unità temperatura',
      worryReportTitle: 'PAGELLA DELLA SERENITÀ',
      worryReportChecked: 'Dubbi spenti',
      worryReportPhotos: 'Prove foto',
      worryReportParking: 'Parcheggi salvati',
    },
  },
};
