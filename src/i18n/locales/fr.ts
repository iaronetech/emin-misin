import type { LocalePack } from '../localeCatalogTypes.ts';

export const FR_LOCALE_PACK: LocalePack = {
  ui: {
    appName: "T'es sûr ?",
    appTagline: 'Une dernière vérification',
    tabs: {
      home: 'Accueil',
      history: 'Historique',
      staySafe: 'Sérénité',
      profile: 'Profil',
    },
    onboarding: {
      step1Title: 'Un dernier coup d’œil avant de partir, ça change toute la journée.',
      step1Body:
        'Porte, plaques, chauffage, clés, portefeuille... Valide tout d’un geste sur le palier, au lieu de flipper dans le métro dix minutes plus tard.',
      step2Title: 'Un doute en chemin ? Vérifie en deux secondes.',
      step2Body:
        'Chaque contrôle est horodaté — avec photo preuve en option — et reste uniquement sur ton téléphone. Zéro compte, zéro cloud.',
      step2NameLabel: 'Comment on t’appelle ? (Facultatif)',
      step2NamePlaceholder: 'Ex. Camille, Léo...',
      step3Title: 'Choisis ta check-list du quotidien',
      step3Body:
        'Garde activés les doutes qui te parlent. Tu pourras tout personnaliser et créer d’autres scénarios quand tu veux.',
      next: 'Continuer',
      back: 'Retour',
      skip: 'Passer',
      startUsing: 'C’est parti',
      privacyNote:
        'Tes historiques et photos restent sur cet appareil. Seule une position approximative est envoyée pour la météo.',
    },
    home: {
      greetingNamed: (name) => `Salut ${name}, prêt à partir tranquille ?`,
      greetingDefault: 'Un dernier check avant de sortir',
      subtitleCalm: 'Un petit réflexe pour une journée l’esprit léger.',
      subtitleFriendly:
        'Pour ne plus jamais te figer dans le métro en te demandant si t’as fermé à clé.',
      subtitleTroll:
        '10 secondes maintenant pour éviter un serrurier à 250 € dimanche ou les pompiers !',
      progressLabel: (done, total) => `${done} / ${total} validés`,
      readyButton: 'Oui, c’est tout bon !',
      readyHint: (remaining) =>
        remaining === 1 ? 'Plus qu’un doute' : `Encore ${remaining} doutes`,
      addItem: 'Ajouter un doute',
      manageScenarios: 'Scénarios',
      addPhoto: 'Preuve',
      photoAdded: 'Photo',
      criticalBadge: 'Critique',
      peaceTitle: 'Tu peux souffler.',
      peaceSubtitleCalm: (time, count) =>
        `À ${time}, tu as validé ${count === 1 ? 'ton contrôle' : `tes ${count} contrôles`}. Bonne journée à toi.`,
      peaceSubtitleFriendly: (time, count) =>
        `Tout est verrouillé à ${time} (${count} ${count === 1 ? 'point' : 'points'}). Demi-tour sur le palier officiellement annulé aujourd’hui !`,
      peaceSubtitleTroll: (time, count) =>
        `Propre ! ${count} ${count === 1 ? 'vérif blindée' : 'vérifs blindées'} à ${time} — si ton cerveau panique dans le métro, balance-lui cet écran !`,
      peaceQuote: '« Une bonne journée commence par une porte bien fermée. »',
      startNewDeparture: 'Nouveau départ',
      viewHistory: 'Voir l’historique',
      checkedAt: (time) => `${time}`,
      emptyScenario: 'Aucun doute actif dans ce scénario. Ajoutes-en un ci-dessous.',
      photoChoiceTitle: 'Photo preuve',
      photoChoiceBody: 'Prends un cliché rapide pour avoir la preuve irréfutable sous la main.',
      takePhoto: 'Prendre une photo',
      pickGallery: 'Choisir dans la galerie',
      removePhoto: 'Supprimer la photo',
      viewPhoto: 'Voir la photo',
      cancel: 'Annuler',
      cameraDeniedTitle: 'Accès caméra requis',
      cameraDeniedBody:
        'Autorise l’appareil photo dans les réglages de ton téléphone pour enregistrer des photos preuves.',
      editItem: 'Modifier',
      checkAll: 'Valider les non-critiques',
      missingTitle: 'Minute papillon !',
      missingBody: 'Tu files vraiment sans vérifier tout ça ?',
      missingBack: 'OK, je regarde vite fait',
      missingSave: 'Tant pis, j’assume et j’enregistre',
      partialTitle: 'Enregistré avec des oublis.',
      partialBody: (time, done, missed) =>
        `À ${time}, ${done} ${done === 1 ? 'point validé' : 'points validés'}. Non vérifiés : ${missed}`,
      missedLabel: (missed) => `Non vérifiés : ${missed}`,
      photoFailedTitle: 'Photo non enregistrée',
      photoFailedBody: 'Impossible de sauvegarder la photo. Réessaie un instant.',
      storageErrorTitle: 'Impossible de lire tes données',
      storageRecovered:
        'Ton ancienne sauvegarde a été mise de côté ; l’app repart sur une liste vierge.',
      storageUnreadable:
        'Tes anciennes données sont préservées ; les changements de cette session ne seront pas sauvés. Relance l’app.',
      doneEditing: 'Terminé',
    },
    celebration: {
      badge: 'Tout est sous contrôle',
      title: 'Nickel !',
      subtitleCalm:
        'Pars l’esprit tranquille. Ton historique horodaté est là si le moindre doute revient.',
      subtitleFriendly:
        'Fermé, éteint, débranché ! Si ton cerveau te souffle « t’es sûr ? » dans dix minutes, montre-lui ça.',
      subtitleTroll:
        'C’est carré ! Le serrurier du dimanche et les pompiers attendront — file sans te retourner.',
      itemsConfirmed: (count) =>
        `${count} ${count === 1 ? 'vérif enregistrée' : 'vérifs enregistrées'} avec horodatage`,
      cta: 'En route !',
      footer: 'Belle journée devant toi ♡',
    },
    history: {
      title: 'Historique',
      subtitle: 'Reviens jeter un œil dès qu’un doute pointe le bout de son nez.',
      today: 'Aujourd’hui',
      yesterday: 'Hier',
      checksCount: (count) => (count === 1 ? '1 vérif' : `${count} vérifs`),
      allScenarios: 'Tous',
      proofTag: 'Preuve',
      emptyTitle: 'Aucune preuve pour l’instant',
      emptyBody:
        'Enregistre ton premier départ : la prochaine fois que tu flippes dans le métro, cet écran sera ton alibi béton.',
      quote: 'De petits réflexes, une grande tranquillité.',
      completedAt: (time) => `Départ à ${time}`,
    },
    staySafe: {
      title: 'Sérénité',
      subtitle: 'Radar maison, rappels malins et tes dernières photos preuves.',
      statusSafe: 'Dernier départ confirmé',
      statusSafeBody: (time) =>
        `Tout a été vérifié et noté à ${time}. Tu peux profiter l’esprit léger.`,
      statusPending: 'Aucun départ validé pour l’instant',
      statusPendingBody: 'Fais un tour sur ta liste dans Accueil avant de claquer la porte.',
      radarTitle: 'Radar Maison (Géolocalisation)',
      radarDesc:
        'Te glisse un rappel si tu pars sans avoir coché ta liste, ou te rassure si tout est déjà validé. Réinitialise ta liste quand tu rentres.',
      radarActive: 'Actif',
      radarInactive: 'Désactivé',
      setCurrentLocation: 'Définir cet endroit comme chez moi',
      updateLocation: 'Mettre à jour mon domicile',
      locationSaved: (lat, lng) => `Domicile enregistré (${lat}, ${lng})`,
      locationNotSet: 'Aucun domicile configuré',
      radiusLabel: (meters) => `Rayon de détection : ${meters} m`,
      simulateExit: 'Tester un départ',
      simulateEnter: 'Tester un retour',
      simulateHint:
        'Tourne automatiquement en arrière-plan sur une build native. Utilise ces boutons pour tester en direct dans Expo Go ou sur le Web.',
      lastRadarEvent: (kind, time, outcome) =>
        `Dernier signal (${time}) : ${kind === 'exit' ? 'Départ de la maison' : 'Retour à la maison'} — ${outcome}`,
      outcomeReminded: 'Rappel envoyé',
      outcomeReassured: 'Message rassurant envoyé',
      outcomeReset: 'Liste réinitialisée pour le prochain départ',
      locationDeniedTitle: 'Autorisation de localisation requise',
      locationFailedBody:
        'Impossible de lancer le suivi GPS. Vérifie tes services de localisation et réessaie.',
      radarOffTitle: 'Radar Maison désactivé',
      radarOffBody:
        'Le suivi de position est coupé. Autorise la localisation en arrière-plan puis réactive le radar.',
      locationDeniedBody:
        'On a besoin de ta localisation pour repérer ta zone domicile et te prévenir quand tu pars.',
      routinesTitle: 'Rappels programmés',
      routinesDesc: 'Reçois un rappel local sympa aux jours et horaires où tu sors habituellement.',
      addRoutine: 'Ajouter un rappel',
      noRoutines: 'Aucun rappel programmé pour le moment.',
      everyDay: 'Tous les jours',
      weekdaysLabel: 'En semaine',
      weekendsLabel: 'Week-end',
      recentProofsTitle: 'Dernières photos preuves',
      recentProofsDesc: 'Accès direct à tes derniers clichés des plaques, de la porte et des points critiques.',
      noProofs:
        'Aucune photo preuve pour l’instant. Appuie sur l’icône caméra d’un élément dans Accueil pour en ajouter une.',
      bannerDismiss: 'Compris',
      notifDeniedTitle: 'Notifications désactivées',
      notifDeniedBody:
        'Active les notifications dans les réglages de ton téléphone pour recevoir tes rappels de départ.',
      segWidget: 'Widget',
      segAuto: 'Automatisations',
      segWeatherProof: 'Météo & Preuves',
      testToolsToggle: 'Outils de test',
    },
    profile: {
      title: 'Profil',
      subtitle: 'Tes stats de sérénité, l’apparence et tes réglages de confidentialité.',
      statsTitle: 'Tes stats sérénité',
      statDepartures: 'Départs zen',
      statChecks: 'Vérifs au total',
      statStreak: 'Série en cours',
      statPhotos: 'Photos preuves',
      streakUnit: 'jours',
      appearanceSection: 'Apparence & Langue',
      themeLabel: 'Thème',
      themeLight: 'Clair',
      themeDark: 'Sombre',
      themeSystem: 'Système',
      languageLabel: 'Langue de l’app',
      toneSection: 'Ton des messages & rappels',
      toneCalm: 'Calme & Zen',
      toneCalmShort: 'Calme',
      toneCalmDesc: 'Des messages doux, sobres et rassurants.',
      toneFriendly: 'Cool & Taquin',
      toneFriendlyShort: 'Taquin',
      toneFriendlyDesc:
        'Des petites vannes du quotidien sous chaque point de ta liste et dans tes rappels.',
      toneTroll: 'Mode Troll & Piquant',
      toneTrollShort: 'Mode Troll',
      toneTrollDesc:
        'Des piques bien senties selon la météo, genre « prends un parapluie ou rentre trempé comme un pigeon ».',
      soundSection: 'Son des notifications (Appuie pour écouter)',
      soundSectionHint: 'Appuie sur un son pour l’écouter en direct et le choisir pour tes rappels.',
      itemCheckSoundsLabel: 'Effets sonores malins au clic',
      itemCheckSoundsDesc:
        'Joue un son adapté : verrou de porte, gaz, vent frais, bip voiture, boîte de cachets, interrupteur.',
      privacySection: 'Vie privée & Nettoyage photo',
      photoRetentionLabel: 'Conserver les photos preuves',
      retention7: '7 jours',
      retention30: '30 jours',
      retentionNever: 'Toujours',
      localOnlyBadge: '100 % stocké sur ton téléphone',
      localOnlyDesc:
        'Tes données et tes photos sont stockées sur cet appareil. Tu choisis avec qui partager la sauvegarde.',
      nameLabel: 'Ton prénom',
      namePlaceholder: 'Écris ton prénom (facultatif)',
      saveName: 'Enregistrer',
      replayOnboarding: 'Revoir l’introduction',
      clearHistory: 'Effacer l’historique et les photos',
      clearHistoryConfirmTitle: 'Tout effacer ?',
      clearHistoryConfirmBody:
        'Ton historique de départs et tes photos preuves seront supprimés définitivement. Tes listes restent intactes.',
      confirmDelete: 'Oui, tout effacer',
      cancel: 'Annuler',
      footerNote: "T'es sûr ? v1.0 • Moins de stress, plus de vie ♡",
    },
    modals: {
      newItemTitle: 'Nouveau doute',
      editItemTitle: 'Modifier l’élément',
      itemTitleLabel: 'Question de contrôle',
      itemTitlePlaceholder: 'Ex. T’as débranché le fer à repasser ?',
      itemSubtitleLabel: 'Petite note rassurante',
      itemSubtitlePlaceholder: 'Ex. Un coup d’œil rapide pour partir tranquille.',
      itemPastLabel: 'Libellé dans l’historique',
      itemPastPlaceholder: 'Ex. Fer à repasser débranché',
      criticalToggle: 'Point critique (mettre en avant la photo preuve)',
      criticalToggleDesc: 'Affiche bien en vue le raccourci photo preuve sur cet élément.',
      iconLabel: 'Choisir une icône',
      save: 'Enregistrer',
      delete: 'Supprimer',
      cancel: 'Annuler',
      scenariosTitle: 'Scénarios de départ',
      newScenarioPlaceholder: 'Nom du scénario (ex. Sport, Week-end)',
      addScenario: 'Ajouter un scénario',
      activeTag: 'Actif',
      builtInTag: 'Inclus',
      newRoutineTitle: 'Nouveau rappel',
      routineLabelInput: 'Titre du rappel',
      routineLabelPlaceholder: 'Ex. Départ au boulot',
      routineTimeLabel: 'Heure',
      routineDaysLabel: 'Jours',
      routineScenarioLabel: 'Scénario lié',
      photoProofTitle: 'Photo preuve',
      close: 'Fermer',
    },
    weather: {
      smartTag: 'Météo maline',
      cardTitle: 'Suggestions Météo',
      cardSubtitle: 'Anticipe la journée pour toi (Open-Meteo)',
      cardDesc:
        'Surveille pluie, fraîcheur du soir, vent et soleil chez toi pour glisser automatiquement les bons réflexes dans ta liste. Gratuit et sans clé API.',
      eveningTemp: (temp) => `Ce soir ${temp}°C`,
      rainChance: (pct) => `Pluie ${pct} %`,
      refreshBtn: 'Actualiser la météo',
      refreshing: 'Mise à jour...',
      calmDayHint: 'Météo calme aujourd’hui — rien de spécial à prévoir.',
      simulatedBadge: 'Mode Test',
      liveBadge: 'En direct • Open-Meteo',
      testLabel: 'Teste les cartes météo en un clic :',
      simRain: '🌧️ Pluie',
      simCold: '🧥 8°C ce soir',
      simWind: '💨 Vent',
      simSun: '☀️ Soleil',
      simFreeze: '🥶 Gel',
      simStorm: '⛈️ Orage',
      simTempSwing: '🧅 Écart thermique',
      simPollen: '🌾 Pollen / Air',
      badgeLabel: 'Météo',
      backToLive: 'Retour au direct',
      dismissSuggestion: 'Masquer pour aujourd’hui',
      restoreDismissed: 'Réafficher les suggestions masquées',
    },
    smartAlerts: {
      cardTitle: 'Alertes Malines en Direct',
      cardSubtitle: 'Batterie, coucher du soleil, dimanche soir, factures & parking',
      badgeLabel: 'Malin',
      liveOnPhone: 'Actif sur l’appareil',
      activeUnit: 'actif',
      calmHint: 'Rien à signaler — les cartes apparaissent dès qu’un contexte se déclenche.',
      previewToggle: 'Tester les déclencheurs malins',
      simBattery: '🔋 Batterie faible',
      simSunset: '🌆 Coucher du soleil',
      simSunday: '📅 Dimanche soir',
      simMonthEnd: '💸 Fin de mois',
      simLateNight: '🌙 Tard le soir',
      simStaleParking: '🅿️ Parking d’hier',
      simTomorrowRain: '🥾 Pluie demain',
      moreAlertsBtn: (count) => `+${count} ${count === 1 ? 'autre alerte' : 'autres alertes'}`,
      hideExtraBtn: 'Masquer les alertes en plus',
    },
    backup: {
      sectionTitle: 'SAUVEGARDE LOCALE',
      desc: 'Exporte tous tes scénarios, tes éléments perso et ton Bilan Sérénité en JSON, ou restaure-les sur un autre téléphone.',
      exportBtn: 'Exporter la sauvegarde',
      importBtn: 'Restaurer une sauvegarde',
      exportModalTitle: 'Données de sauvegarde (JSON)',
      copyBtn: 'Copier',
      copiedMsg: 'Sauvegarde copiée dans le presse-papiers ✓',
      shareBtn: 'Partager / Enregistrer',
      importModalTitle: 'Restaurer depuis une sauvegarde',
      importPlaceholder: 'Colle ici ton JSON exporté précédemment...',
      restoreBtn: 'Restaurer',
      restoreSuccess: (scenarios, sessions) =>
        `${scenarios} ${scenarios === 1 ? 'scénario' : 'scénarios'} et ${sessions} ${sessions === 1 ? 'historique restauré' : 'historiques restaurés'} ✓`,
      errorEmpty: 'Colle d’abord ton texte JSON de sauvegarde.',
      errorInvalidJson: 'JSON invalide — vérifie que tu as bien tout copié.',
      errorInvalidSchema: 'Ce fichier n’est pas une sauvegarde valide de « T’es sûr ? ».',
    },
    widget: {
      cardTitle: 'Widget Écran verrouillé & Accueil',
      cardSubtitle: 'Rassuré en 0,5 seconde sans même ouvrir l’app',
      badgeNative: 'Natif Actif',
      badgeLivePreview: 'Aperçu en direct',
      tabLockScreen: 'Écran verrouillé',
      tabHomeScreen: 'Écran d’accueil',
      instantReliefTitle: 'Sérénité en un coup d’œil',
      instantReliefDesc:
        'Dès que tu valides ta liste, tes widgets d’écran verrouillé et d’accueil se mettent à jour avec l’heure exacte.',
      showWeatherLabel: 'Afficher l’info météo sur le widget',
      showWeatherDesc: 'Ajoute une ligne compacte en cas de pluie ou de fraîcheur le soir.',
      syncNow: 'Synchroniser le widget',
      lastSynced: (time) => `Dernière synchro : ${time}`,
      setupHint:
        'Sur une build native Expo (Dev/Prod), ajoute « T’es sûr ? » directement depuis la galerie de widgets iOS ou Android.',
      syncedBannerTitle: 'Widget synchronisé ✓',
      syncedBannerBody: 'Tes widgets affichent maintenant ton dernier statut de contrôle.',
    },
    optionalChecks: {
      buttonLabel: 'Personnaliser',
      modalTitle: 'Personnaliser la liste',
      modalSubtitle: (scenarioName) =>
        `Active ou coupe les contrôles de base et en option pour « ${scenarioName} », ou crée les tiens.`,
      activeCount: (count) => (count === 1 ? '1 actif' : `${count} actifs`),
      catAll: 'Tout',
      catDefaults: '📌 Par défaut',
      catSelfCare: '💧 Santé & Soin',
      catPersonalPrep: '🌸 Prépa perso',
      catPetsPlants: '🐾 Animaux & Plantes',
      catHomeSafety: '🔒 Sécurité maison',
      catHomeCare: '🏠 Entretien',
      catBagPrep: '🎒 Sac',
      catTransport: '🚗 Transports',
      catSocialEtiquette: '🌍 Ville & Savoir-vivre',
      catTravelOutdoors: '🏕️ Voyage & Plein air',
      catSpecialEvents: '🎉 Grands jours',
      catNight: '🌙 Nuit',
      catSportFamily: '🏋️ Sport & Famille',
      catCustom: '✨ Les miens',
      customInputPlaceholder: 'Ajoute ton propre réflexe (ex. Produit à lentilles pris ?)',
      customAddBtn: 'Ajouter',
      customEmpty:
        'Aucun élément perso pour l’instant. Ajoutes-en un ci-dessus pour l’activer quand tu veux.',
      customBadge: 'Perso',
      criticalOn: 'CRITIQUE',
      criticalOff: 'Mettre en critique',
      searchPlaceholder: 'Chercher (chauffage, Navigo, colis, réveil...)',
      searchResultsCount: (count) => (count === 1 ? '1 résultat' : `${count} résultats`),
      searchAllCategories: 'Recherche dans toutes les catégories',
      searchClear: 'Effacer',
      searchEmptyTitle: (query) => `Aucun élément prêt à l’emploi pour « ${query} ».`,
      searchAddCustomBtn: (query) => `Ajouter et activer « ${query} »`,
      doneBtn: 'Terminé',
    },
    troll: {
      cardTitle: 'Rappels Taquins & Mode Troll',
      cardSubtitle: 'Te relance avec humour selon la météo si tu zappes aujourd’hui',
      cardDesc:
        'Si tu n’as rien coché aujourd’hui et que la pluie, le froid ou le vent s’invitent, tu reçois une pique différente à chaque fois. Dès que tu valides, c’est reporté à demain.',
      statusCheckedToday: (time) => `Déjà validé aujourd’hui ✓ Prochaine relance demain à ${time}`,
      statusWaitingToday: (time, weatherLabel) =>
        `Pas encore validé • Aujourd’hui ${time} (${weatherLabel})`,
      statusTomorrow: (time) => `Prochaine pique : demain à ${time}`,
      timeLabel: 'Heure de relance',
      testRandomBtn: 'Envoyer une notif troll au hasard',
      ctxRain: '🌧️ Pluie',
      ctxCold: '🧥 Froid',
      ctxWind: '💨 Vent',
      ctxSun: '☀️ Soleil',
      ctxGeneral: '🚪 Général',
      weatherTagRain: 'Alerte pluie',
      weatherTagCold: 'Soirée fraîche',
      weatherTagWind: 'Venteux',
      weatherTagSun: 'Ensoleillé',
      weatherTagGeneral: 'Check général',
    },
    weekdaysShort: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
  },

  scenarios: {
    'daily-departure': 'Quotidien',
    'work-school': 'Boulot / Études',
    'vacation-trip': 'Vacances',
    'before-bed': 'Avant de dormir',
    'intl-flight': 'Avion / Étranger',
    'visiting-nightout': 'Soirée / Invité',
    'bike-outdoor': 'Vélo / Plein air',
    'beach-summer': 'Plage / Été',
    'special-event': 'Grand événement',
    'exam-official': 'Exam / Démarches',
    'hospital-doctor': 'Médecin / Hôpital',
    'hosting-guests': 'Recevoir du monde',
    'road-trip': 'Road trip',
  },

  hiddenItemIds: ['opt-clean-socks', 'visit-socks', 'opt-holiday-cash-treats'],

  items: {
    // === DAILY DEPARTURE ===
    'door-lock': {
      title: 'T’as bien fermé la porte à clé ?',
      subtitle: 'Un tour de clé, et la journée démarre bien.',
      pastLabel: 'Porte fermée à clé',
      jokes: [
        'Remonter trois étages juste pour secouer la poignée, ça ne compte pas comme du cardio.',
        'Coche-le maintenant pour éviter la sueur froide deux stations de métro plus loin.',
        'Double tour vérifié, ou t’organises une journée portes ouvertes dans ton salon ?',
      ],
    },
    'ac-off': {
      title: 'T’as coupé la clim ?',
      subtitle: 'La planète et ta facture EDF te disent merci.',
      pastLabel: 'Clim coupée',
      jokes: [
        'Ton canapé n’a pas besoin de 21 °C climatisés pendant que t’es dehors.',
        'Évite le choc de la facture EDF où tu te demandes si tu héberges un datacenter.',
        'Laisse ton compteur Linky souffler un peu aujourd’hui.',
      ],
    },
    'stove-off': {
      title: 'Plaques et four bien éteints ?',
      subtitle: 'Une cuisine calme, un esprit tranquille.',
      pastLabel: 'Plaques & four vérifiés',
      jokes: [
        'La fameuse crise de panique dans le métro : « J’ai coupé les plaques à induction ?! » — fini.',
        'Gardons les pompiers pour le calendrier, pas pour ton immeuble.',
        'Prends une photo rapide : ton cerveau adore inventer des scénarios catastrophe.',
      ],
    },
    'keys-taken': {
      title: 'T’as bien tes clés sur toi ?',
      subtitle: 'Attention à la porte claquée !',
      pastLabel: 'Clés prises',
      jokes: [
        'Une porte claquée avec les clés dedans un dimanche, c’est 250 € de serrurier minimum.',
        'Fais-les tinter dans ta poche avant de tirer la porte derrière toi.',
        'C’est fou comme une porte d’entrée paraît épaisse dès que les clés restent sur le meuble.',
      ],
    },
    'wallet-taken': {
      title: 'Portefeuille et CB bien en poche ?',
      subtitle: 'De quoi gérer la journée sans accroc.',
      pastLabel: 'Portefeuille pris',
      jokes: [
        'Évite le grand silence gênant devant la boulangère quand tu tapotes tes poches vides.',
        'Faire la plonge pour payer l’addition, ça ne se fait plus vraiment.',
        'CB, carte d’identité, un peu de monnaie : au moins un des trois, champion.',
      ],
    },
    'phone-taken': {
      title: 'T’as ton téléphone ?',
      subtitle: 'Prêt pour rester joignable.',
      pastLabel: 'Téléphone pris',
      jokes: [
        'Tu lis littéralement cette ligne dessus, mais coche-le, c’est gratuit.',
        'Dédicace à tous ceux qui cherchent leur téléphone avec le téléphone dans la main.',
        'Téléphone ok — en espérant juste qu’il ne soit pas à 9 % de batterie.',
      ],
    },
    'opt-car-parked-location': {
      title: 'Tu sais où tu t’es garé ?',
      subtitle: 'Enregistre ta position GPS exacte dès que tu coches.',
      pastLabel: 'Place de parking enregistrée',
      jokes: [
        'Fini la chasse au trésor « niveau -2 zone bleue ou -3 zone orange ? » au parking.',
        'Un clic pour sauver ton GPS et t’éviter 15 minutes à appuyer sur ton bip dans le vide.',
        'Ton futur toi les bras chargés de courses te remercie déjà.',
      ],
    },
    'opt-medications': {
      title: 'T’as pris ton traitement ?',
      subtitle: 'Programme un rappel régulier pour ne rien oublier.',
      pastLabel: 'Traitement pris',
      jokes: [
        'Fini le quiz quotidien : « Je l’ai pris ce matin ou c’était hier ? »',
        'Un verre d’eau, un clic, zéro doute jusqu’à ce soir.',
        'Coche-le tout de suite au lieu de te dire « je le prends dans cinq minutes ».',
      ],
    },

    // === WORK / SCHOOL ===
    'work-door': {
      title: 'Porte d’entrée bien fermée à clé ?',
      subtitle: 'Pour bosser sans arrière-pensée.',
      pastLabel: 'Porte fermée à clé',
      jokes: [
        'Ne reste pas figé en pleine réunion en repensant à ta serrure.',
        'Valide-le maintenant au lieu de faire demi-tour devant l’arrêt de bus.',
        'Un clic de moins, une charge mentale de moins avant même le premier café.',
      ],
    },
    'work-laptop': {
      title: 'PC et chargeur dans le sac ?',
      subtitle: 'De quoi tenir toute la journée sans panne sèche.',
      pastLabel: 'PC & chargeur pris',
      jokes: [
        'Arriver au bureau avec un sac léger et la réalisation glaciale que le PC est sur le lit.',
        'Le PC sans son chargeur, c’est un compte à rebours stressant dès 14 h.',
        'Vérifie le bloc d’alim aussi — celui qui adore rester branché sous le bureau.',
      ],
    },
    'work-badge': {
      title: 'Badge d’accès / carte étudiante sur toi ?',
      subtitle: 'Pour passer le tourniquet du premier coup.',
      pastLabel: 'Badge pris',
      jokes: [
        'Évite le regard embarrassé devant le portique à attendre que l’accueil te dépanne.',
        'Pas envie de négocier un badge visiteur cartonné dès 9 h du matin.',
        'Vérifie la poche avant : le badge adore se planquer dans le manteau d’hier.',
      ],
    },
    'work-headphones': {
      title: 'Écouteurs / casque dans le sac ?',
      subtitle: 'Indispensables pour survivre aux trajets.',
      pastLabel: 'Écouteurs pris',
      jokes: [
        'Ton seul bouclier contre les gens qui regardent des vidéos à fond dans le RER.',
        'Un trajet sans musique ni podcast dure officiellement trois fois plus longtemps.',
        'Boîtier dedans, écouteurs dedans — et pas un boîtier vide laissé sur la table.',
      ],
    },

    // === VACATION TRIP ===
    'trip-stove-plugs': {
      title: 'Plaques, fer et multiprises débranchés ?',
      subtitle: 'Le réflexe numéro un avant de partir plusieurs jours.',
      pastLabel: 'Plaques & prises vérifiées',
      jokes: [
        'Ne gâche pas ton premier apéro en vacances à repenser à la cafetière.',
        'Fais une photo des plaques et des prises : zéro angoisse à 600 km de chez toi.',
        'Débrancher les multiprises avant de partir, c’est le vrai luxe mental.',
      ],
    },
    'trip-water': {
      title: 'Arrivée d’eau coupée et fenêtres fermées ?',
      subtitle: 'Ton chez-toi reste au sec quoi qu’il arrive.',
      pastLabel: 'Eau & fenêtres sécurisées',
      jokes: [
        'Rentrer dans un appartement sec, c’est quand même mieux qu’une piscine intérieure.',
        'Un coup d’œil aux fenêtres et aux volets pour que le prochain orage passe son chemin.',
        'Deux minutes de vérif pour des vacances 100 % sans mauvaise surprise au retour.',
      ],
    },
    'trip-passport': {
      title: 'Passeport, billets et papiers prêts ?',
      subtitle: 'Le dernier contrôle qui sauve le départ.',
      pastLabel: 'Papiers de voyage pris',
      jokes: [
        'Évite le drame absolu sur le quai de la gare : « Mon billet est sur la commode... »',
        'Carte d’identité ou passeport en main — la photo sur le téléphone ne passe pas au contrôle.',
        'Vérifie aussi qu’il n’est pas périmé depuis trois mois, on ne sait jamais.',
      ],
    },
    'trip-door': {
      title: 'Porte d’entrée fermée à double tour ?',
      subtitle: 'Pars profiter sans te retourner.',
      pastLabel: 'Porte fermée à double tour',
      jokes: [
        'Pas question qu’un doute imaginaire sur la serrure te suive jusqu’à la plage.',
        'Deux tours de clé, une photo si besoin, et tu passes officiellement en mode vacances.',
        'La porte est blindée : tu as le droit de décrocher complètement.',
      ],
    },

    // === BEFORE BED ===
    'bed-door': {
      title: 'Porte d’entrée verrouillée pour la nuit ?',
      subtitle: 'De quoi dormir sur tes deux oreilles.',
      pastLabel: 'Porte verrouillée',
      jokes: [
        'Évite de te relever en chaussettes cinq minutes après avoir trouvé la position parfaite sous la couette.',
        'Un dernier coup d’œil au verrou avant d’éteindre la lumière.',
        'Coche-le maintenant pour que ton cerveau te laisse dormir tranquille.',
      ],
    },
    'bed-stove': {
      title: 'Plaques et four bien coupés ?',
      subtitle: 'La cuisine passe en mode nuit.',
      pastLabel: 'Cuisine vérifiée',
      jokes: [
        'Vérifie que rien ne mijote en douce après minuit.',
        'Pas besoin d’expédition nocturne vers la cuisine à 1 h du matin.',
        'Voyants éteints, boutons à zéro : bonne nuit la cuisine.',
      ],
    },
    'bed-lights': {
      title: 'Fenêtres fermées et lumières éteintes ?',
      subtitle: 'Une nuit calme sans gaspiller.',
      pastLabel: 'Fenêtres & lumières éteintes',
      jokes: [
        'La lampe du salon n’a pas besoin de veiller sur un canapé vide jusqu’à l’aube.',
        'Coupe les veilles inutiles et ferme bien si le vent se lève cette nuit.',
        'Tout est calme, tout est éteint — plus qu’à filer sous la couette.',
      ],
    },

    // === INTL FLIGHT ===
    'flt-passport-visa': {
      title: 'Passeport, visa et carte d’embarquement prêts ?',
      subtitle: 'Zéro sueur froide devant le comptoir d’enregistrement.',
      pastLabel: 'Passeport & billets prêts',
      jokes: [
        'Garde ton rythme cardiaque normal en arrivant au terminal.',
        'Passeport dans une poche dédiée, pas au fond du sac entre deux pulls.',
        'Carte d’embarquement téléchargée hors ligne : le Wi-Fi de l’aéroport adore planter au pire moment.',
      ],
    },
    'flt-adapter-powerbank': {
      title: 'Adaptateur et batterie externe en cabine ?',
      subtitle: 'La batterie externe va toujours en bagage cabine, jamais en soute.',
      pastLabel: 'Adaptateur & batterie en cabine',
      jokes: [
        'Mets une batterie externe en soute et gagne ton prénom au micro dans tout le terminal.',
        'Rien de pire que d’atterrir à l’autre bout du monde avec des prises incompatibles.',
        'Câble, adaptateur, batterie externe : le trio qui sauve chaque escale.',
      ],
    },
    'flt-currency-cards': {
      title: 'Cartes bancaires et un peu de devises prêtes ?',
      subtitle: 'Bien utile si le taxi de l’aéroport refuse la carte.',
      pastLabel: 'Cartes & devises prêtes',
      jokes: [
        'Évite le bip rouge « paiement refusé » parce que ta banque croit à une fraude à l’étranger.',
        'Vérifie tes plafonds et l’option paiements hors zone euro avant de décoller.',
        'Un petit billet en liquide dépanne toujours quand le terminal CB fait des siennes.',
      ],
    },
    'flt-headphones': {
      title: 'Casque et kit confort avion dans le sac ?',
      subtitle: 'Tes meilleurs alliés à 10 000 mètres d’altitude.',
      pastLabel: 'Kit confort vol prêt',
      jokes: [
        'Épargne à tes oreilles quatre heures de ronronnement de réacteurs.',
        'Écouteurs, bouchons, pull léger : la clim en cabine ne rigole jamais.',
        'Avec ton casque chargé et ta playlist hors ligne, le vol passe deux fois plus vite.',
      ],
    },
    'flt-home-lock': {
      title: 'Prises, eau et double tour vérifiés chez toi ?',
      subtitle: 'Décolle avec zéro arrière-pensée.',
      pastLabel: 'Appart sécurisé avant vol',
      jokes: [
        'Être attaché dans l’avion est vraiment le pire moment pour repenser aux plaques de cuisson.',
        'Une petite photo preuve avant de partir, et tu savoures ton vol en paix.',
        'Tout est coupé et bouclé : ta maison se débrouille très bien sans toi.',
      ],
    },

    // === VISITING / NIGHT OUT ===
    'visit-socks': {
      title: 'Chaussettes propres et sans trou ?',
      subtitle: 'Zéro surprise si tu dois enlever tes chaussures.',
      pastLabel: 'Chaussettes vérifiées',
      jokes: [
        'Évite la sueur froide au moment où ton hôte sort le panier de chaussons.',
        'Rien ne fait redescendre le charisme plus vite qu’un gros orteil qui dit bonjour.',
        'Deux chaussettes assorties, c’est déjà une petite victoire dans la vie.',
      ],
    },
    'visit-perfume': {
      title: 'Parfum et coup d’œil miroir faits ?',
      subtitle: 'Frais, prêt et nickel.',
      pastLabel: 'Prépa miroir faite',
      jokes: [
        'Col droit, coiffure maîtrisée, parfum dosé juste comme il faut : tu peux sortir.',
        'Mieux vaut repérer la trace de dentifrice dans ton miroir que sur une photo de soirée.',
        'Un dernier coup d’œil rapide et t’es impeccable.',
      ],
    },
    'visit-gift-keys': {
      title: 'Bouteille / cadeau et tes clés en main ?',
      subtitle: 'Arrive les mains pleines, rentre sans réveiller un serrurier.',
      pastLabel: 'Cadeau & clés pris',
      jokes: [
        'Oublier la bouteille de vin sur ton plan de travail et arriver les mains vides : classique évité.',
        'Rentrer à minuit sans ses clés après une super soirée, c’est la douche froide garantie.',
        'Le dessert pour l’hôte dans une main, tes clés dans la poche — là on est bon.',
      ],
    },
    'visit-message': {
      title: 'Un petit message « je pars » envoyé ?',
      subtitle: 'Un clic pour prévenir sans stress.',
      pastLabel: 'Message envoyé',
      jokes: [
        'Envoie un petit « j’arrive dans 15 min » pour éviter les appels paniqués.',
        'Un message express et personne ne guette la sonnette en se demandant où tu es.',
        'Pratique aussi pour rassurer tes proches quand tu rentres tard.',
      ],
    },

    // === BIKE / OUTDOOR ===
    'bike-gear': {
      title: 'Casque, antivol et lumières prêts ?',
      subtitle: 'Roule visible, attache ton vélo sans stress.',
      pastLabel: 'Équipement vélo prêt',
      jokes: [
        'Un vélo mal attaché en ville change de propriétaire en quatre minutes chrono.',
        'Lumières chargées : la nuit tombe toujours plus vite qu’on croit.',
        'Casque clipsé, gros antivol en U dans le sac — tu peux pédaler tranquille.',
      ],
    },
    'bike-water': {
      title: 'Gourde, t-shirt de rechange et crème solaire ?',
      subtitle: 'De quoi profiter de la sortie jusqu’au bout.',
      pastLabel: 'Eau & solaire prêts',
      jokes: [
        'Tomber à court d’eau au milieu d’une côte en plein cagnard, c’est vite long.',
        'Un coup de crème solaire sur la nuque et les avant-bras, ton toi de ce soir dira merci.',
        'Gourde pleine = zéro arrêt panique pour chercher une fontaine.',
      ],
    },
    'bike-firstaid': {
      title: 'Pansements et batterie téléphone au max ?',
      subtitle: 'Paré pour les petits imprévus sur le parcours.',
      pastLabel: 'Trousse & batterie OK',
      jokes: [
        'Deux pansements dans la sacoche ne pèsent rien jusqu’au moment où ils sauvent la balade.',
        'Perdre son GPS à 6 % de batterie en pleine forêt, ce n’est pas la meilleure aventure.',
        'Petit kit prêt, téléphone chargé : tu peux explorer l’esprit léger.',
      ],
    },
    'bike-door': {
      title: 'Maison fermée et clés dans une poche zippée ?',
      subtitle: 'Évite de rester bloqué dehors après l’effort.',
      pastLabel: 'Porte & clés vérifiées',
      jokes: [
        'Rentrer en sueur après 30 km et réaliser que les clés sont restées à l’intérieur : torture pure.',
        'Poche zippée obligatoire : une clé qui saute sur un dos-d’âne, on ne la retrouve jamais.',
        'Porte bouclée, clés sécurisées — bonne sortie !',
      ],
    },

    // === BEACH / SUMMER ===
    'beach-towel-swim': {
      title: 'Serviette, maillot et tongs dans le sac ?',
      subtitle: 'Évite le grand classique du maillot resté sur le séchoir.',
      pastLabel: 'Affaires de plage prises',
      jokes: [
        'Arriver devant la mer sans serviette, c’est séchage façon lézard pendant deux heures.',
        'Vérifie les tongs : le sable à 14 h en août, c’est littéralement de la lave.',
        'Maillot, serviette, rechange sec : le kit anti-galère de l’été.',
      ],
    },
    'beach-spf-hat': {
      title: 'Crème solaire, lunettes et casquette ?',
      subtitle: 'Pour bronzer sans finir couleur homard.',
      pastLabel: 'Protection solaire prise',
      jokes: [
        'Emporte la crème solaire, sauf si tu vises le look écrevisse dès le premier soir.',
        'Sans lunettes sur la plage, tu vas plisser les yeux sur toutes les photos de l’été.',
        'Casquette ou chapeau dans le sac : l’insolation ne fait pas partie du programme.',
      ],
    },
    'beach-bug-pouch': {
      title: 'Anti-moustique et pochette étanche téléphone ?',
      subtitle: 'Téléphone sans sable, soirée sans piqûres.',
      pastLabel: 'Pochette & spray pris',
      jokes: [
        'Le sable adore s’installer à vie dans ton port de charge — protège-le.',
        'Évite de servir de buffet à volonté aux moustiques dès le coucher du soleil.',
        'Pochette étanche prête : tu peux poser ton tel sans stresser à chaque vague.',
      ],
    },
    'beach-faucet-door': {
      title: 'Robinet extérieur, clim et porte vérifiés ?',
      subtitle: 'Baigne-toi tranquille, la maison est carrée.',
      pastLabel: 'Maison sécurisée avant plage',
      jokes: [
        'Flotter dans l’eau en te demandant si t’as coupé la clim, ça casse un peu la magie.',
        'Un coup d’œil au tuyau d’arrosage et à la porte avant de filer au soleil.',
        'Tout est fermé, tu peux profiter de la plage sans une once de stress.',
      ],
    },

    // === SPECIAL EVENT ===
    'evt-gift-envelope': {
      title: 'Cadeau, enveloppe ou bijoux bien pris ?',
      subtitle: 'Zéro sueur froide devant l’entrée de la salle.',
      pastLabel: 'Cadeau / enveloppe pris',
      jokes: [
        'Réaliser devant la mairie que l’enveloppe est restée sur le buffet : malaise olympique.',
        'Cadeau dans le sac ou dans le coffre — vérifie-le de tes propres yeux.',
        'Un petit check maintenant pour arriver détendu et les mains prêtes.',
      ],
    },
    'evt-gift-tag': {
      title: 'Étiquette de prix retirée et carte signée ?',
      subtitle: 'Laisser le prix collé, c’est un rebondissement évitable.',
      pastLabel: 'Étiquette & carte vérifiées',
      jokes: [
        'Laisser l’étiquette de prix, c’est la meilleure façon de devenir une légende du groupe WhatsApp.',
        'Écris ton petit mot sur la carte maintenant au lieu de gribouiller sur ton genou dans la voiture.',
        'Vérifie le dessous du paquet : l’étiquette se cache toujours là.',
      ],
    },
    'evt-ticket-qr': {
      title: 'Billet / QR code sauvegardé et batterie pleine ?',
      subtitle: 'Fais une capture d’écran : il n’y a jamais de réseau à l’entrée.',
      pastLabel: 'Billet / QR prêt',
      jokes: [
        'La 4G disparaît mystérieusement à 5 mètres de chaque contrôle de billets.',
        'Capture d’écran du QR code + luminosité prête = passage éclair.',
        'Pas envie de fouiller tes mails pendant que 40 personnes soupirent derrière toi.',
      ],
    },
    'evt-spare-shoes': {
      title: 'Chaussures plates de secours dans la voiture ou le sac ?',
      subtitle: 'Dans deux heures, tu vas bénir cette idée.',
      pastLabel: 'Chaussures confort prises',
      jokes: [
        'Retrouver des baskets confortables dans le coffre à minuit, c’est le paradis sur terre.',
        'Les chaussures neuves sont toujours adorables pendant 20 minutes, puis c’est la guerre.',
        'Ton futur toi sur la piste de danse te remercie d’avance.',
      ],
    },
    'evt-stain-kit': {
      title: 'Lingette détachante / mini kit de secours dans le sac ?',
      subtitle: 'Zéro drame si une goutte de sauce vise ta tenue.',
      pastLabel: 'Kit détachant pris',
      jokes: [
        'Les tenues claires attirent le vin rouge et la sauce comme un aimant.',
        'Une épingle à nourrice et une lingette : petit format, gros sauvetage.',
        'Mieux vaut l’avoir au fond du sac que de frotter à l’eau froide aux toilettes.',
      ],
    },
    'evt-outfit-ironed': {
      title: 'Tenue défroissée, zips et accessoires en place ?',
      subtitle: 'Dernier tour devant le miroir avant les photos.',
      pastLabel: 'Tenue vérifiée',
      jokes: [
        'Évite le col tordu ou le bouton récalcitrant découvert sur la photo de groupe.',
        'Un coup d’œil de la tête aux pieds et tu es prêt pour le tapis rouge.',
        'Zips fermés, accessoires assortis — c’est tout bon.',
      ],
    },

    // === EXAM / OFFICIAL ===
    'exm-entry-id': {
      title: 'Convocation imprimée et pièce d’identité sur toi ?',
      subtitle: 'Le check numéro un pour ne pas rester bloqué à l’entrée.',
      pastLabel: 'Convocation & pièce d’identité prises',
      jokes: [
        'Oublier sa carte d’identité le jour d’un examen, c’est le cauchemar ultime.',
        'Convocation papier + pièce d’identité originale dans la pochette — zéro négociation possible.',
        'Vérifie-le deux fois plutôt qu’une, et file l’esprit libre.',
      ],
    },
    'exm-docs-photo': {
      title: 'Photos d’identité, copies et formulaires signés ?',
      subtitle: 'Évite le légendaire « il vous manque une photocopie » au guichet.',
      pastLabel: 'Dossier complet',
      jokes: [
        'Bats l’administration à son propre jeu : prends même le justificatif de domicile en rab.',
        'Rien de plus frustrant que de reprendre un rendez-vous dans trois semaines pour un papier.',
        'Dossier signé, complet et rangé à plat — tu vas gérer.',
      ],
    },
    'exm-pens': {
      title: 'Stylos, crayon, gomme et règle dans la trousse ?',
      subtitle: 'Ne cours plus après un stylo à deux minutes du début.',
      pastLabel: 'Trousse prête',
      jokes: [
        'Prends deux stylos : celui qui fonctionnait hier décide toujours de sécher à la première ligne.',
        'Évite de devoir demander un bic de secours à ton voisin de table en sueur.',
        'Trousse prête, batterie de calculatrice ok — à toi de jouer.',
      ],
    },
    'exm-no-metal': {
      title: 'Montre connectée et objets interdits retirés ?',
      subtitle: 'Zéro galère au contrôle avant d’entrer en salle.',
      pastLabel: 'Objets interdits retirés',
      jokes: [
        'Évite de devoir confier ta montre connectée au surveillant dans la panique.',
        'Poches vidées à l’avance = passage fluide sans stress inutile.',
        'Moins t’as de bazar sur toi, plus tu restes concentré sur l’essentiel.',
      ],
    },
    'exm-phone-silent': {
      title: 'Téléphone en silencieux et alarmes coupées ?',
      subtitle: 'Pour garder la salle dans un silence royal.',
      pastLabel: 'Téléphone coupé',
      jokes: [
        'Une sonnerie qui explose dans un amphi silencieux te fait vieillir de cinq ans.',
        'Pense aux alarmes aussi : elles sonnent même en mode silencieux sur certains téléphones.',
        'Mode avion ou éteint, et tu es 100 % tranquille.',
      ],
    },
    'exm-slides-backup': {
      title: 'CV imprimé / présentation hors ligne prête ?',
      subtitle: 'Le Wi-Fi de la salle de réunion ne t’aura pas.',
      pastLabel: 'Supports de secours prêts',
      jokes: [
        'Le Wi-Fi d’une salle de réunion plante systématiquement au moment où tu ouvres tes slides.',
        'Un PDF en local ou sur clé USB, et tu gardes le sourire même sans réseau.',
        'Deux exemplaires imprimés de ton CV dans une pochette : pro et sans accroc.',
      ],
    },

    // === HOSPITAL / DOCTOR ===
    'doc-fasting': {
      title: 'Consigne à jeun respectée ? (Prise de sang / médocs)',
      subtitle: 'Une gorgée de café par réflexe ne doit pas annuler le labo.',
      pastLabel: 'Consigne à jeun vérifiée',
      jokes: [
        'Ne laisse pas une gorgée de café en pilote automatique ruiner ta prise de sang.',
        'Un peu d’eau plate si autorisé, rien d’autre — ton petit-déj t’attend juste après.',
        'Vérifie l’horaire de tes cachets habituels avant le rendez-vous.',
      ],
    },
    'doc-results-id': {
      title: 'Carte Vitale, mutuelle, ordonnances et anciens bilans ?',
      subtitle: 'Tout sous la main dès que le médecin demande.',
      pastLabel: 'Carte Vitale & dossier prêts',
      jokes: [
        'Carte Vitale + carte de mutuelle : le duo qui t’évite la paperasse de remboursement.',
        'Sortir tes derniers résultats en deux secondes au lieu de fouiller tes mails en salle d’attente.',
        'Ordonnance et pièce d’identité prêtes — le secrétariat va t’adorer.',
      ],
    },
    'doc-meds-allergy': {
      title: 'Liste de tes traitements et allergies notée ?',
      subtitle: 'Plus besoin de deviner le nom d’un médicament en consultation.',
      pastLabel: 'Liste médocs & allergies prête',
      jokes: [
        'Fini le « c’est une petite boîte bleue avec un nom en -ol » devant le médecin.',
        'Tout noter sur une note rapide évite d’oublier un détail important sous le stress.',
        'Tes allergies et dosages au clair : consultation plus efficace et plus sereine.',
      ],
    },
    'doc-appointment': {
      title: 'Heure, bâtiment / service et parking repérés ?',
      subtitle: 'Arrive posé plutôt qu’en sprint dans les couloirs.',
      pastLabel: 'Infos rendez-vous vérifiées',
      jokes: [
        'Évite le marathon entre le pavillon B et le bâtiment C à deux minutes du rendez-vous.',
        'Les parkings d’hôpital sont toujours pleins : prévois dix minutes de marge.',
        'Convocation et étage vérifiés, tu peux y aller zen.',
      ],
    },

    // === HOSTING GUESTS ===
    'hst-bathroom': {
      title: 'Serviette propre, savon, papier et poubelle prêts ?',
      subtitle: 'La légendaire inspection des toilettes 5 minutes avant l’arrivée.',
      pastLabel: 'Salle de bain prête',
      jokes: [
        'Le fameux contrôle technique des toilettes cinq minutes avant que ça sonne.',
        'Un rouleau d’avance bien visible évite des moments très solitaires à tes invités.',
        'Serviette toute propre et savon plein : accueil cinq étoiles.',
      ],
    },
    'hst-drinks-tea': {
      title: 'Boissons au frais, glaçons et café / thé prêts ?',
      subtitle: 'Évite la panique « j’ai oublié de mettre les bouteilles au frigo ! ».',
      pastLabel: 'Boissons & accueil prêts',
      jokes: [
        'Rien de pire que de sortir un rosé tiède au moment de l’apéro.',
        'Glaçons dans le congélateur, verres prêts : tu peux ouvrir la porte détendu.',
        'Café, thé ou tisane repérés pour la fin de soirée — tu gères.',
      ],
    },
    'hst-entry-slippers': {
      title: 'Entrée dégagée et porte-manteau disponible ?',
      subtitle: 'Un accueil fluide dès la porte ouverte.',
      pastLabel: 'Entrée prête',
      jokes: [
        'Offre à tes invités une entrée accueillante plutôt qu’un parcours d’obstacles de baskets.',
        'Libère deux ou trois cintres pour éviter la montagne de manteaux sur le lit.',
        'Entrée propre et rangée : la première impression est déjà gagnée.',
      ],
    },
    'hst-wifi-scent': {
      title: 'Pièce aérée, bonne température et code Wi-Fi prêt ?',
      subtitle: 'Plus besoin de ramper derrière la box pour lire 24 caractères.',
      pastLabel: 'Ambiance & Wi-Fi prêts',
      jokes: [
        'Évite de te contorsionner derrière la box Free ou Orange pour épeler la clé Wi-Fi.',
        'Un petit coup d’aération avant que ça sonne, ça fait toujours plaisir.',
        'Lumière douce, musique prête, Wi-Fi facile : tout le monde va se sentir bien.',
      ],
    },

    // === ROAD TRIP ===
    'rdt-hgs-tires': {
      title: 'Badge télépéage, pression des pneus & lave-glace',
      subtitle: 'Zéro blocage au péage et pare-brise nickel sur l’autoroute.',
      pastLabel: 'Télépéage, pneus & lave-glace OK',
      jokes: [
        'Évite la barrière de péage qui refuse de s’ouvrir avec concert de klaxons derrière toi.',
        'Un coup d’œil à la pression des pneus et au lave-glace avant les moustiques de l’autoroute.',
        'Rouler au soleil couchant sans liquide lave-glace, c’est conduire en mode devinette.',
      ],
    },
    'rdt-emergency-kit': {
      title: 'Gilet jaune, triangle, trousse de secours et roue de secours ?',
      subtitle: 'On espère ne jamais s’en servir, mais ça rassure dans le coffre.',
      pastLabel: 'Kit sécurité voiture prêt',
      jokes: [
        'Le gilet jaune et le triangle, c’est obligatoire — et bien utile quand on ne l’a pas prévu.',
        'Vérifie que le gilet est à portée de main dans l’habitacle, pas sous trois valises.',
        'Espérons que tu ne touches à rien, mais c’est rassurant de savoir que tout est là.',
      ],
    },
    'rdt-car-tech': {
      title: 'Chargeur allume-cigare, support téléphone et lunettes de soleil ?',
      subtitle: 'GPS toujours chargé et zéro éblouissement.',
      pastLabel: 'Tech voiture & lunettes prêtes',
      jokes: [
        'Voir Waze passer à 5 % de batterie avant un échangeur inconnu, c’est du sport extrême.',
        'Support bien fixé + lunettes de soleil à portée = conduite beaucoup plus cool.',
        'Un câble qui marche vraiment dans la voiture, pas celui qu’il faut tordre à 45 degrés.',
      ],
    },
    'rdt-offline-maps': {
      title: 'Cartes hors ligne et playlists téléchargées ?',
      subtitle: 'Les zones blanches ne couperont ni ton GPS ni ta musique.',
      pastLabel: 'Cartes & playlists hors ligne',
      jokes: [
        'Ne laisse pas une zone blanche en montagne couper à la fois ton GPS et le refrain.',
        'Télécharge deux podcasts et ta playlist avant le départ : l’ambiance dans la voiture te remerciera.',
        'Hors ligne activé = zéro panique quand le réseau passe en Edge.',
      ],
    },
    'rdt-road-snacks': {
      title: 'Eau, encas de route et lingettes dans l’habitacle ?',
      subtitle: 'Sauve l’ambiance au premier bouchon sur l’autoroute.',
      pastLabel: 'Encas de route prêts',
      jokes: [
        'Des passagers qui ont faim dans un bouchon, ça dégénère vite — prends de quoi grignoter.',
        'De l’eau et deux snacks à portée évitent le sandwich triangle à 9 € sur l’aire d’autoroute.',
        'Un paquet de lingettes dans la boîte à gants sauve toujours un trajet.',
      ],
    },

    // === OPTIONAL CATALOG ===
    'opt-brush-teeth': {
      title: 'T’as bien brossé tes dents ?',
      subtitle: 'Le bon départ pour se sentir frais.',
      pastLabel: 'Dents brossées',
      jokes: [
        'Histoire que tes collègues ne reculent pas discrètement d’un pas en te parlant.',
        'Deux minutes de brossage, toute la journée avec le sourire tranquille.',
        'Le café du matin ne compte pas comme un bain de bouche.',
      ],
    },
    'opt-drink-water': {
      title: 'T’as bu un grand verre d’eau ?',
      subtitle: 'Un petit verre suffit pour réveiller la machine.',
      pastLabel: 'Eau bue',
      jokes: [
        'Désolé de casser le mythe : l’expresso du matin ne compte pas comme de l’eau.',
        'Hydrate-toi avant que le mal de tête de 16 h ne s’invite.',
        'Un grand verre d’eau maintenant et ton cerveau passe en mode réveillé.',
      ],
    },
    'opt-skincare-spf': {
      title: 'Crème hydratante / SPF appliqués ?',
      subtitle: 'Trente secondes pour prendre soin de toi.',
      pastLabel: 'Soin / SPF appliqué',
      jokes: [
        'Les UV pointent au boulot même quand le ciel est gris.',
        'Trente secondes ce matin, ta peau te dit merci dans dix ans.',
        'Crème posée, teint frais — tu peux affronter la journée.',
      ],
    },
    'opt-breakfast-snack': {
      title: 'Petit-déj pris ou encas dans le sac ?',
      subtitle: 'Évite de démarrer la journée sur la réserve.',
      pastLabel: 'Petit-déj / encas OK',
      jokes: [
        'Les décisions prises le ventre vide à 11 h tournent rarement bien.',
        'Glisse une banane ou une barre dans ton sac pour éviter le coup de mou.',
        'Un petit truc à manger maintenant t’évite de dévaliser la boulangerie en panique.',
      ],
    },
    'opt-feed-pets': {
      title: 'Gamelles d’eau et de croquettes vérifiées ?',
      subtitle: 'Pour laisser tes animaux bien rassasiés.',
      pastLabel: 'Animaux nourris',
      jokes: [
        'Ton chat est probablement déjà assis devant sa gamelle à te juger en silence.',
        'Eau fraîche et croquettes prêtes : zéro drama félin ou canin aujourd’hui.',
        'Même s’il te fait croire qu’il n’a pas mangé depuis 2019, vérifie quand même.',
      ],
    },
    'opt-water-plants': {
      title: 'T’as arrosé tes plantes ?',
      subtitle: 'Un petit coup d’eau pour garder la jungle en forme.',
      pastLabel: 'Plantes arrosées',
      jokes: [
        'Même ton cactus commence à te lancer des regards inquiets.',
        'Deux minutes d’arrosage et ton ficus arrête de faire la tête.',
        'Tâte vite fait la terre : mieux vaut un petit check que des feuilles en berne ce soir.',
      ],
    },
    'opt-pet-safety': {
      title: 'Fenêtres et balcon sécurisés pour ton animal ?',
      subtitle: 'Pour que ton compagnon reste en totale sécurité.',
      pastLabel: 'Sécurité animal vérifiée',
      jokes: [
        'Les pattes curieuses adorent les fenêtres entrouvertes et les balcons.',
        'Vérifie aussi qu’il ne s’est pas faufilé dans un placard ou une chambre avant de fermer.',
        'Fenêtres sécurisées, zéro fil électrique tentant — tu peux partir serein.',
      ],
    },
    'opt-take-trash': {
      title: 'Une poubelle à descendre en sortant ?',
      subtitle: 'Pour rentrer ce soir dans un appart qui sent bon.',
      pastLabel: 'Poubelle sortie',
      jokes: [
        'Évite d’être accueilli ce soir par une odeur mystère venue de la cuisine.',
        'Si le sac ferme à peine, c’est maintenant ou jamais.',
        'Tu descends de toute façon : embarque-la au passage et n’en parle plus.',
      ],
    },
    'opt-unplug-iron': {
      title: 'Fer à repasser / petits appareils débranchés ?',
      subtitle: 'Le classique numéro un pour partir l’esprit libre.',
      pastLabel: 'Petits appareils débranchés',
      jokes: [
        '« Est-ce que j’ai débranché le fer ? » : le plus vieux thriller de l’humanité.',
        'Un coup d’œil à la prise murale, une photo si t’as un doute, et fin du suspense.',
        'Fer à repasser, grille-pain, cafetière : tout le monde au repos.',
      ],
    },
    'opt-windows-balcony': {
      title: 'Fenêtres et porte-fenêtre bien fermées ?',
      subtitle: 'Zéro souci si le vent ou une averse débarque.',
      pastLabel: 'Fenêtres & balcon fermés',
      jokes: [
        'Évite la flaque surprise sur le parquet si une averse passe dans l’après-midi.',
        'Vérifie aussi les fenêtres en oscillo-battant qu’on oublie toujours.',
        'Tout est bien calé : même si ça souffle, tes rideaux restent sages.',
      ],
    },
    'opt-appliances-off': {
      title: 'Lave-linge / lave-vaisselle vérifiés ?',
      subtitle: 'Zéro mauvaise surprise d’eau ou de courant en rentrant.',
      pastLabel: 'Électroménager vérifié',
      jokes: [
        'Assure-toi que la machine ne fasse pas un solo d’essorage en travers de la salle de bain.',
        'Porte bien fermée, cycle fini ou programmé proprement : tout est sous contrôle.',
        'Pas envie de découvrir une fuite à 20 h en rentrant du boulot.',
      ],
    },
    'opt-powerbank-cable': {
      title: 'Câble ou batterie externe dans ton sac ?',
      subtitle: 'Évite la panique des 3 % de batterie dehors.',
      pastLabel: 'Chargeur / batterie pris',
      jokes: [
        'Fini le mode survie luminosité au minimum à 3 % de batterie dans les transports.',
        'Prends le bon câble aussi — un câble Lightning pour un USB-C, ça ne charge que tes regrets.',
        'Une petite batterie externe dans le sac, c’est la liberté toute la journée.',
      ],
    },
    'opt-headphones': {
      title: 'T’as pris tes écouteurs ?',
      subtitle: 'Ton trajet mérite une vraie bande-son.',
      pastLabel: 'Écouteurs pris',
      jokes: [
        'Pour ne pas subir les appels en haut-parleur de toute la rame de métro.',
        'Vérifie que les deux écouteurs sont bien dans le boîtier, pas sous ton oreiller.',
        'Trajet avec musique = humeur préservée.',
      ],
    },
    'opt-glasses-lens': {
      title: 'Lunettes de vue / de soleil avec toi ?',
      subtitle: 'Pour y voir clair sans plisser les yeux.',
      pastLabel: 'Lunettes prises',
      jokes: [
        'Sans lunettes, les panneaux de direction deviennent vite de l’art abstrait.',
        'Pense à l’étui : les lunettes en vrac dans le sac adorent les clés qui rayent.',
        'Vue nette, soleil géré — tu es prêt.',
      ],
    },
    'opt-bottle-tote': {
      title: 'Gourde et tote bag dans le sac ?',
      subtitle: 'Bien pour la planète et pour ton porte-monnaie.',
      pastLabel: 'Gourde / tote bag pris',
      jokes: [
        'Évite d’acheter ton 47e sac de courses à la caisse ce soir.',
        'Une gourde pleine évite la petite bouteille à 3 € au distributeur.',
        'Le tote bag plié ne prend zéro place et sauve toujours les courses improvisées.',
      ],
    },
    'opt-package-return': {
      title: 'Colis à déposer, retour ou objet emprunté ?',
      subtitle: 'Ce colis te regarde depuis l’entrée toute la semaine.',
      pastLabel: 'Colis / objet pris',
      jokes: [
        'Ce colis de retour te fixe dans l’entrée depuis quatre jours — embarque-le.',
        'Si tu le poses à côté de tes chaussures, tu as une vraie chance de ne pas l’oublier.',
        'Pense aussi au livre ou au tupperware que tu dois rendre depuis un mois.',
      ],
    },
    'opt-lunchbox-thermos': {
      title: 'Tupperware du midi ou thermos pris ?',
      subtitle: 'Un déjeuner oublié sur le plan de travail ne te le pardonne pas.',
      pastLabel: 'Déjeuner / thermos pris',
      jokes: [
        'Rien de plus triste que d’acheter un sandwich en sachant que ton super plat t’attend au frigo.',
        'Couvercle bien clipsé : la sauce tomate dans le sac à dos, on évite.',
        'Thermos chaud pris, pause déj déjà gagnée.',
      ],
    },
    'opt-tissues-wipes': {
      title: 'Mouchoirs et lingettes dans ton sac ?',
      subtitle: 'Toujours absents à la seconde exacte où t’en as besoin.',
      pastLabel: 'Mouchoirs pris',
      jokes: [
        'On en trouve dans toutes les poches sauf le jour où un éternuement débarque.',
        'Un paquet de mouchoirs sauve aussi bien un nez qui coule qu’un café renversé.',
        'Petit paquet glissé dans le sac, zéro galère.',
      ],
    },
    'opt-watch-earbuds-charge': {
      title: 'Montre connectée et écouteurs chargés ?',
      subtitle: 'Une montre déchargée n’est qu’un bracelet un peu lourd.',
      pastLabel: 'Montre & écouteurs chargés',
      jokes: [
        'Une montre connectée à 0 %, c’est juste un bijou très cher qui ne donne même plus l’heure.',
        'Un coup d’œil au voyant du boîtier avant de partir, ça évite le silence forcé.',
        'Tout est chargé à bloc — tu tiens jusqu’à ce soir.',
      ],
    },
    'opt-perfume-deo': {
      title: 'Déodorant / parfum mis ?',
      subtitle: 'Tout le monde dans l’ascenseur te dit merci.',
      pastLabel: 'Déo / parfum mis',
      jokes: [
        'Les gens collés à toi sur la ligne 13 te remercient sincèrement.',
        'Un pschitt de fraîcheur et tu démarres la journée du bon pied.',
        'Parfum dosé avec classe, prêt à sortir.',
      ],
    },
    'opt-mirror-check': {
      title: 'Petit coup d’œil au miroir fait ?',
      subtitle: 'Col nickel, cheveux coopératifs — tu peux y aller.',
      pastLabel: 'Coup d’œil miroir fait',
      jokes: [
        'Deux secondes devant le miroir évitent d’apprendre à 16 h que t’avais un épi rebelle.',
        'Étiquette rentrée, col droit, trace de dentifrice absente : validé.',
        'C’est bon, tu es présentable pour affronter le monde extérieur.',
      ],
    },
    'opt-contacts-drops': {
      title: 'Produit à lentilles / gouttes dans le sac ?',
      subtitle: 'Un vrai sauvetage quand les yeux sèchent en fin de journée.',
      pastLabel: 'Soin lentilles pris',
      jokes: [
        'Ce minuscule flacon vaut de l’or à 18 h devant un écran.',
        'Prends aussi ton étui et tes lunettes si la soirée se prolonge.',
        'Yeux confortables jusqu’à ce soir, zéro galère.',
      ],
    },
    'opt-lights-tv': {
      title: 'Lumières et télé bien éteintes ?',
      subtitle: 'Le canapé vide ne regarde pas cet épisode.',
      pastLabel: 'Lumières & télé éteintes',
      jokes: [
        'Ton canapé n’a vraiment pas besoin de regarder la suite de la série sans toi.',
        'Vérifie la lumière des toilettes et du couloir — les deux oubliées officielles.',
        'Un clic sur l’interrupteur, un petit geste pour ta facture.',
      ],
    },
    'opt-heater-combi': {
      title: 'Chauffage / Radiateurs baissés ?',
      subtitle: 'Pas besoin de chauffer un appart vide comme un sauna.',
      pastLabel: 'Chauffage / radiateurs vérifiés',
      jokes: [
        'Inutile de garder ton salon à 23 °C pour le seul confort de tes meubles.',
        'Passe les radiateurs en mode éco avant que la facture d’hiver ne fasse mal.',
        'Un tour de thermostat maintenant, un appart doux et une facture sage ce soir.',
      ],
    },
    'opt-fridge-door': {
      title: 'Porte du frigo bien claquée ?',
      subtitle: 'Pour que le lait ne se transforme pas en yaourt d’ici ce soir.',
      pastLabel: 'Porte du frigo vérifiée',
      jokes: [
        'Une porte de frigo entrouverte, c’est le yaourt surprise et la flaque devant le congélateur.',
        'Vérifie qu’une bouteille ne bloque pas la fermeture — le grand classique.',
        'Bien claquée, bien fraîche : tes courses te remercient.',
      ],
    },
    'opt-balcony-laundry': {
      title: 'Linge et affaires sur le balcon en sécurité ?',
      subtitle: 'Ne laisse pas ton t-shirt préféré s’envoler chez le voisin du dessous.',
      pastLabel: 'Balcon vérifié',
      jokes: [
        'Évite la visite gênante chez le voisin du 2e pour récupérer ton jean tombé de l’étendoir.',
        'S’il menace de pleuvoir ou de souffler, rentre l’étendoir tout de suite.',
        'Pinces solides ou linge rentré : zéro mission sauvetage ce soir.',
      ],
    },
    'opt-gas-valve': {
      title: 'Vanne de gaz / chauffe-eau vérifiés ?',
      subtitle: 'Tranquillité totale avant de t’absenter.',
      pastLabel: 'Gaz / chauffe-eau vérifiés',
      jokes: [
        'Un coup d’œil rapide pour que ton esprit ne fasse pas un aller-retour à la cuisine.',
        'Si tu pars plusieurs jours, couper l’arrivée, c’est dormir sur ses deux oreilles.',
        'Vérifié, noté, oublié : tu peux partir tranquille.',
      ],
    },
    'opt-home-alarm': {
      title: 'Alarme / caméra maison activée ?',
      subtitle: 'Laisse ton système de sécurité prendre le relais.',
      pastLabel: 'Alarme / caméra activée',
      jokes: [
        'Tu pars, l’alarme prend son service.',
        'Vérifie juste que le mode activé ne sonne pas au premier passage du chat.',
        'Sécurité enclenchée : maison sous bonne garde.',
      ],
    },
    'opt-transit-card': {
      title: 'Pass Navigo / Carte de transport',
      subtitle: 'Évite le bip rouge gênant devant le portique du métro.',
      pastLabel: 'Pass Navigo / carte pris',
      jokes: [
        'Évite le bip rouge au portique avec toute la file du métro qui soupire derrière toi.',
        'Vérifie qu’il n’est pas resté dans ton autre manteau ou que ton appli est bien chargée.',
        'Mieux vaut le sentir dans ta poche maintenant que de courir racheter un ticket à l’automate.',
      ],
    },
    'opt-car-keys-docs': {
      title: 'Clés de voiture, permis et carte grise ?',
      subtitle: 'Évite de descendre au parking juste pour fixer une voiture fermée.',
      pastLabel: 'Clés & papiers voiture pris',
      jokes: [
        'Descendre au sous-sol sans les clés de voiture, c’est un aller-retour gratuit qui réveille.',
        'Permis, carte grise, assurance : mieux vaut tout avoir en règle avant un contrôle.',
        'Clés en poche, tu peux filer direct au volant.',
      ],
    },
    'opt-car-lights-park': {
      title: 'Phares coupés, vitres fermées et frein à main ?',
      subtitle: 'Évite la batterie à plat demain matin.',
      pastLabel: 'Stationnement voiture vérifié',
      jokes: [
        'Évite le réveil magique de demain : tourner la clé et entendre un petit clic triste.',
        'Vitres bien remontées — la pluie adore viser les 3 centimètres ouverts.',
        'Frein à main serré, phares éteints, portes bipées : nickel.',
      ],
    },
    'opt-car-fuel-charge': {
      title: 'Assez de carburant ou de batterie EV ?',
      subtitle: 'Ne joue pas à la roulette avec le voyant réserve.',
      pastLabel: 'Carburant / charge vérifiés',
      jokes: [
        'Arrête de jouer à « ça passe largement jusqu’à la prochaine station ».',
        'Faire le plein ou brancher maintenant, c’est éviter la sueur froide demain matin.',
        'Autonomie ok — tu roules tranquille.',
      ],
    },
    'opt-morning-alarm': {
      title: 'Réveil de demain réglé (et son activé) ?',
      subtitle: 'Évite de te réveiller à 9 h 47 en fixant le plafond.',
      pastLabel: 'Réveil réglé',
      jokes: [
        'Évite le réveil brutal à 9 h 47 quand la réunion commence à 9 h 30.',
        'Vérifie AM/PM si ton tel est en 12 h, et surtout le volume de sonnerie.',
        'Réveil activé sur le bon jour : tu peux dormir tranquille.',
      ],
    },
    'opt-phone-charging': {
      title: 'Téléphone branché pour la nuit ?',
      subtitle: 'Démarrer la matinée à 4 % de batterie est un sport extrême.',
      pastLabel: 'Téléphone en charge',
      jokes: [
        'Se réveiller avec le câble posé à côté du téléphone non branché : trahison absolue.',
        'Vérifie que l’icône de charge s’affiche vraiment avant de fermer les yeux.',
        'Demain matin à 100 %, zéro stress sur le trajet.',
      ],
    },
    'opt-gym-bag': {
      title: 'Sac de sport prêt (baskets, serviette, gourde) ?',
      subtitle: 'Arriver à la salle sans baskets, c’est la vraie tragédie.',
      pastLabel: 'Sac de sport prêt',
      jokes: [
        'Arriver motivé à la salle et découvrir que t’as oublié tes baskets : drame grec.',
        'Serviette, cadenas, gourde et t-shirt propre — le quatuor qui sauve la séance.',
        'Vérifie aussi tes chaussettes de rechange, on ne sait jamais.',
      ],
    },
    'opt-pet-walk-kit': {
      title: 'Laisse, sacs à déjections ou litière OK ?',
      subtitle: 'Personne n’a envie d’être pris sans sac au parc.',
      pastLabel: 'Kit balade animal prêt',
      jokes: [
        'Se retrouver sans sac au milieu du parc sous le regard des passants : panique absolue.',
        'Vérifie qu’il reste plus d’un sac sur le rouleau avant de sortir.',
        'Laisse en main, sacs en poche — balade sans accroc.',
      ],
    },
    'opt-kids-baby-bag': {
      title: 'Sac des enfants / sac à langer complet ?',
      subtitle: 'L’unique truc que tu oublies sera indispensable dans cinq minutes.',
      pastLabel: 'Sac enfants prêt',
      jokes: [
        'Loi universelle : le seul objet oublié à la maison est réclamé au bout de 4 minutes.',
        'Doudou, gourde, goûter et rechange : le kit de survie anti-crise.',
        'Un dernier coup d’œil au sac et tu sors paré pour toute expédition.',
      ],
    },
    'opt-clean-socks': {
      title: 'Chaussettes propres et sans trou ?',
      subtitle: 'Zéro gêne si tu enlèves tes chaussures quelque part.',
      pastLabel: 'Chaussettes vérifiées',
      jokes: [
        'Évite le moment de solitude si tu dois te déchausser à l’improviste.',
        'Vérifie le bout du pied avant de lacer tes baskets.',
        'Chaussettes nickel, confiance intacte.',
      ],
    },
    'opt-check-in-message': {
      title: 'Un petit message « je pars / bien arrivé » envoyé ?',
      subtitle: 'Rassure tes proches en un seul clic.',
      pastLabel: 'Message envoyé',
      jokes: [
        'Épargne à ta mère le film d’horreur qu’elle tourne dans sa tête si tu ne réponds pas.',
        'Deux secondes pour envoyer un pouce, et tout le monde respire.',
        'Un petit coucou rapide, ça fait toujours plaisir.',
      ],
    },
    'opt-handkerchief-towel': {
      title: 'Mouchoir en tissu / petite serviette pris ?',
      subtitle: 'Pratique quand les toilettes publiques n’ont plus de papier.',
      pastLabel: 'Petite serviette prise',
      jokes: [
        'Fini de s’essuyer les mains sur son jean quand le sèche-mains est en panne.',
        'Ultra compact dans le sac et étonnamment utile en ville.',
        'Un petit réflexe tout simple qui évite bien des galères.',
      ],
    },
    'opt-clothes-zipper-lint': {
      title: 'Tenue propre, sans poils et braguette fermée ?',
      subtitle: 'Le check éclair qui évite tout moment gênant.',
      pastLabel: 'Tenue vérifiée',
      jokes: [
        'Personne n’a jamais le courage de te dire que ta braguette est ouverte.',
        'Un coup de brosse anti-poils si tu vis avec un chat — tes collègues verront la différence.',
        'Tache absente, zip remonté : tu peux sortir la tête haute.',
      ],
    },
    'opt-mask-sanitizer': {
      title: 'Gel hydroalcoolique ou masque de secours ?',
      subtitle: 'Bien pratique dans les transports bondés.',
      pastLabel: 'Gel / masque pris',
      jokes: [
        'Toujours content de l’avoir quand ton voisin de rame tousse sans mettre la main.',
        'Après la barre du métro et avant le croissant, le petit gel fait vraiment plaisir.',
        'Glissé dans la poche extérieure, zéro prise de tête.',
      ],
    },
    'opt-bag-zippers-closed': {
      title: 'Toutes les fermetures de ton sac sont bien fermées ?',
      subtitle: 'Garde tes affaires à l’abri dans la foule.',
      pastLabel: 'Fermetures du sac vérifiées',
      jokes: [
        'Un sac à dos ouvert dans le métro, c’est une vitrine gratuite pour tout le wagon.',
        'Passe vite la main derrière pour sentir que tout est bien zippé.',
        'Poches bouclées = portefeuille et téléphone à l’abri.',
      ],
    },
    'opt-lucky-charm-accessories': {
      title: 'Bague, montre ou bijou porte-bonheur mis ?',
      subtitle: 'Vérifie que tes pièces préférées ne restent pas près du lavabo.',
      pastLabel: 'Accessoires vérifiés',
      jokes: [
        'Évite la petite frayeur du « j’ai laissé ma bague au bord du lavabo ! ».',
        'Montre au poignet, boucles d’oreilles en place — tout y est.',
        'Un coup d’œil rapide pour ne pas oublier ton porte-bonheur.',
      ],
    },
    'opt-morning-prayer-intention': {
      title: 'Prière du matin ou moment calme pris ?',
      subtitle: 'Une respiration posée avant de plonger dans le rythme de la journée.',
      pastLabel: 'Moment calme pris',
      jokes: [
        'Une grande inspiration et une bonne intention avant d’ouvrir la porte.',
        'Trente secondes au calme changent souvent la couleur de toute la journée.',
        'Prends ce petit instant pour toi avant de courir.',
      ],
    },
    'opt-kettle-teapot': {
      title: 'Cafetière / Bouilloire éteinte ?',
      subtitle: 'Pas de sauna gratuit dans la cuisine pendant ton absence.',
      pastLabel: 'Cafetière / bouilloire vérifiée',
      jokes: [
        'Vérifie que ta cafetière ne chauffe pas une carafe vide jusqu’à ce soir.',
        'Bouton coupé, prise débranchée si besoin : la cuisine reste cool.',
        'Pas envie de rentrer sur une odeur de café grillé dans tout l’appart.',
      ],
    },
    'opt-airfryer-toaster': {
      title: 'Airfryer / grille-pain / robot éteints ?',
      subtitle: 'Laisse aussi tes appareils de cuisine faire une pause.',
      pastLabel: 'Appareils de cuisine coupés',
      jokes: [
        'Les grille-pains adorent garder une miette qui fume en silence.',
        'Un regard sur le plan de travail : aucun voyant rouge suspect, c’est parfait.',
        'Airfryer débranché, esprit libéré.',
      ],
    },
    'opt-recycling-day': {
      title: 'C’est le jour du tri / de la poubelle jaune ?',
      subtitle: 'Si tu rates le passage, les cartons restent colocs une semaine de plus.',
      pastLabel: 'Tri sélectif vérifié',
      jokes: [
        'Louper la tournée de la poubelle jaune, c’est vivre avec une pile de cartons jusqu’à mardi prochain.',
        'Sors le bac maintenant plutôt que d’entendre le camion passer en courant en pyjama.',
        'Tri sorti = entrée enfin respirable.',
      ],
    },
    'opt-stosslueften-window': {
      title: 'Fenêtres et volets bien fermés ?',
      subtitle: 'Le piège classique du « j’aère juste cinq minutes ».',
      pastLabel: 'Fenêtres & volets fermés',
      jokes: [
        '« J’ouvre juste cinq minutes pour aérer » — célèbres dernières paroles avant de partir.',
        'Vérifie que tu n’as pas laissé la chambre en grand courant d’air jusqu’à ce soir.',
        'Fenêtres fermées, volets calés : ton appart garde sa bonne température.',
      ],
    },
    'opt-garage-garden-gate': {
      title: 'Porte de garage / portail bien fermés ?',
      subtitle: 'Fini le demi-tour deux rues plus loin dans le doute.',
      pastLabel: 'Garage / portail fermés',
      jokes: [
        'Regarde-le vraiment se fermer jusqu’en bas au lieu d’appuyer sur le bip en reculant.',
        'Évite le fameux « j’ai bien appuyé sur la télécommande du portail ? » au bout de la rue.',
        'Garage fermé, portail verrouillé : tu peux rouler serein.',
      ],
    },
    'opt-garden-faucet': {
      title: 'Robinet de balcon / d’arrosage bien coupé ?',
      subtitle: 'Évite la mare surprise sur la terrasse ce soir.',
      pastLabel: 'Robinet extérieur coupé',
      jokes: [
        'Un tuyau qui goutte toute la journée, c’est une facture d’eau qui s’emballe vite.',
        'Un dernier tour de robinet avant de rentrer : zéro inondation sur le balcon.',
        'Sec et coupé, les plantes ont déjà eu leur dose.',
      ],
    },
    'opt-courier-neighbor-code': {
      title: 'Digicode / consigne livreur ou voisin prévenu ?',
      subtitle: 'Bats le livreur fantôme avant l’avis de passage.',
      pastLabel: 'Livraison organisée',
      jokes: [
        'Même quand t’es chez toi, le livreur réussit à glisser un avis de passage — anticipe.',
        'Code d’immeuble à jour ou point relais choisi : ton colis arrive à bon port.',
        'Un petit mot au gardien ou au voisin et ton colis est sauvé.',
      ],
    },
    'opt-spare-key-safe': {
      title: 'Ton double de clés est bien en lieu sûr ?',
      subtitle: 'Sous le paillasson, c’était déjà grillé en 1994.',
      pastLabel: 'Double de clés vérifié',
      jokes: [
        'Sous le paillasson ou le pot de fleurs, même un cambrioleur débutant regarde là en premier.',
        'Confier un double à un proche fiable, ça vaut toutes les économies de serrurier.',
        'Tu sais où est ton double : zéro panique en cas de porte claquée.',
      ],
    },
    'opt-cash-pocket': {
      title: 'Un peu de liquide de secours sur toi ?',
      subtitle: 'Ton bouclier anti « CB à partir de 10 € ».',
      pastLabel: 'Liquide de secours pris',
      jokes: [
        'L’arme secrète face au panneau « terminal en panne » ou « CB à partir de 10 € » à la boulangerie.',
        'Un billet de 10 € coincé dans le portefeuille sauve toujours un café ou un marché.',
        'En 2026 tout passe sans contact... jusqu’au jour où ça ne passe plus.',
      ],
    },
    'opt-mailbox-entry-card': {
      title: 'Badge d’immeuble (Vigik) / clé de boîte aux lettres ?',
      subtitle: 'Évite de poireauter sur le trottoir en attendant un voisin.',
      pastLabel: 'Badge d’immeuble pris',
      jokes: [
        'Évite de camper devant la porte de l’immeuble en espérant que quelqu’un sorte les poubelles.',
        'Badge Vigik sur le trousseau, digicode en tête : retour garanti sans attente.',
        'Pense aussi à la clé de boîte aux lettres si tu attends un courrier.',
      ],
    },
    'opt-bike-lock-helmet': {
      title: 'Antivol, casque et lumières vélo prêts ?',
      subtitle: 'Trajet sûr à l’aller, vélo toujours là au retour.',
      pastLabel: 'Équipement vélo prêt',
      jokes: [
        'Un antivol costaud, c’est la différence entre rentrer à vélo ou rentrer à pied.',
        'Vérifie la batterie de tes lumières avant de finir dans le noir.',
        'Casque et antivol pris — bonne route sur la piste cyclable.',
      ],
    },
    'opt-winter-gloves-reflector': {
      title: 'Bonnet, gants ou brassard réfléchissant pris ?',
      subtitle: 'Mains au chaud et bien visible quand la nuit tombe tôt.',
      pastLabel: 'Kit hiver pris',
      jokes: [
        'Envoyer un message dehors sans gants en janvier, c’est vite mission impossible.',
        'Quand il fait nuit à 17 h 30, être bien visible change tout.',
        'Bonnet et gants dans les poches du manteau : l’hiver ne t’aura pas.',
      ],
    },
    'opt-mosquito-fan-hat': {
      title: 'Anti-moustique, éventail ou chapeau pris ?',
      subtitle: 'Ne finis pas en buffet à volonté ce soir.',
      pastLabel: 'Kit été pris',
      jokes: [
        'Les moustiques tigres repèrent ceux qui ont oublié le spray à 200 mètres.',
        'Un petit chapeau ou un éventail dans le sac quand le thermomètre s’envole, c’est royal.',
        'Paré contre la chaleur et les piqûres : profite de ta soirée.',
      ],
    },
    'opt-rain-boots-socks': {
      title: 'Chaussures imperméables / chaussettes de rechange ?',
      subtitle: 'Une journée les pieds mouillés dure environ huit ans.',
      pastLabel: 'Chaussures pluie vérifiées',
      jokes: [
        'Rien ne plombe une journée plus vite que des baskets en toile dans une grosse flaque.',
        'Une paire de chaussettes sèches au fond du sac, c’est un vrai luxe les jours d’averse.',
        'Chaussures adaptées aux pieds : tu peux marcher dans les flaques sans trembler.',
      ],
    },
    'opt-bag-swap-transfer': {
      title: 'Tout transféré après avoir changé de sac ?',
      subtitle: 'Vérifie que clés, CB et écouteurs ne dorment pas dans le sac d’hier.',
      pastLabel: 'Contenu du sac transféré',
      jokes: [
        'La poche intérieure du sac d’hier garde sûrement ton Pass Navigo, trois élastiques et tes clés.',
        'Changer de sac sans checker les poches, c’est jouer à la loterie toute la journée.',
        'Clés, portefeuille, lunettes, baume à lèvres : tout le monde a fait la bascule ?',
      ],
    },
    'opt-period-essentials': {
      title: 'Protections périodiques dans ton sac ?',
      subtitle: 'La tranquillité partout, au cas où.',
      pastLabel: 'Protections prises',
      jokes: [
        'Toujours en rupture quand on en a besoin — sauf quand on vérifie avant de partir.',
        'Une pochette prête au fond du sac, c’est zéro stress toute la journée.',
        'Et en bonus, tu deviens parfois l’héroïne d’une copine en galère.',
      ],
    },
    'opt-hair-tie-comb': {
      title: 'Élastique / pince ou mini brosse dans le sac ?',
      subtitle: 'Dès que le vent ou la chaleur débarque, un élastique vaut de l’or.',
      pastLabel: 'Élastique / brosse pris',
      jokes: [
        'Un coup de vent dans la rue et un simple élastique devient l’objet le plus précieux du monde.',
        'Vérifie ton poignet ou la petite poche du sac — ils disparaissent toujours mystérieusement.',
        'Prêt pour dompter les mèches rebelles en deux secondes.',
      ],
    },
    'opt-lipbalm-handcream': {
      title: 'Baume à lèvres / crème mains / trousse retouche ?',
      subtitle: 'Le premier duo qu’on oublie en changeant de sac.',
      pastLabel: 'Trousse retouche prise',
      jokes: [
        'On possède sept baumes à lèvres chez soi, mais bizarrement aucun dans le sac du jour.',
        'Air sec au bureau + vent dehors : tes lèvres et tes mains vont apprécier.',
        'Petit check trousse fait, tu es paré jusqu’à ce soir.',
      ],
    },
    'opt-shoe-bandaid-tights': {
      title: 'Pansements ampoules / collants de secours pris ?',
      subtitle: 'Le vrai plan B quand des chaussures neuves décident de se venger.',
      pastLabel: 'Pansements / collants pris',
      jokes: [
        'Ne fais pas 500 mètres en chaussures neuves en regrettant tous tes choix de vie.',
        'Un collant filé à 9 h 15 ou une ampoule : un mini kit dans le sac sauve la mise.',
        'Deux pansements Compeed ne pèsent rien et changent une soirée.',
      ],
    },
    'opt-hair-styler-unplugged': {
      title: 'Lisseur / Fer à boucler débranché ?',
      subtitle: 'Prends une photo preuve pour zéro doute une fois dehors.',
      pastLabel: 'Lisseur / fer débranché',
      jokes: [
        '« Est-ce que j’ai débranché mon lisseur ?! » : le thriller le plus long du cinéma.',
        'Ne te contente pas du bouton Off — tire vraiment la prise et prends une photo.',
        'Un clic ici, et ton cerveau arrête de paniquer à l’arrêt de métro.',
      ],
    },
    'opt-night-safe-return': {
      title: 'Retour du soir prévu et message à un proche ?',
      subtitle: 'Envoie un petit message en un clic pour rentrer l’esprit tranquille.',
      pastLabel: 'Retour sécurisé prévu',
      jokes: [
        'Un petit « je rentre, je te dis quand j’arrive » qui rassure tout le monde.',
        'Vérifie l’heure du dernier métro ou garde assez de batterie pour le retour.',
        'Plan de retour calé : profite de ta soirée sans calculer à la dernière minute.',
      ],
    },
    'opt-candle-incense': {
      title: 'Bougies / encens / diffuseur bien éteints ?',
      subtitle: 'Aussi important que les plaques : aucune flamme laissée seule.',
      pastLabel: 'Bougies & encens éteints',
      jokes: [
        'Une bougie parfumée qui reste allumée toute seule, ça passe vite de cocooning à angoissant.',
        'Fais un tour dans le salon et la salle de bain — c’est toujours celle de la salle de bain qu’on oublie.',
        'Tout est soufflé, zéro risque derrière toi.',
      ],
    },
    'opt-wet-laundry': {
      title: 'Pas de linge mouillé oublié dans la machine ?',
      subtitle: 'Sauve tes vêtements avant l’odeur de renfermé ce soir.',
      pastLabel: 'Machine à laver vérifiée',
      jokes: [
        'Redécouvrir une lessive humide 10 heures plus tard, c’est reparti pour un cycle complet.',
        'Ouvre vite le hublot : mieux vaut étendre deux minutes maintenant que relaver ce soir.',
        'Tambour vide, linge frais — tu peux partir.',
      ],
    },
    'opt-counter-food': {
      title: 'Aucun aliment frais oublié sur le plan de travail ?',
      subtitle: 'Vérifie que le beurre, le lait ou les restes sont bien au frigo.',
      pastLabel: 'Plan de travail vérifié',
      jokes: [
        'Le lait oublié sur le plan de travail monte sa propre start-up de yaourts avant 19 h.',
        'Un coup d’œil rapide dans la cuisine pour sauver les restes d’hier soir.',
        'Tout est rangé au frais, zéro gâchis en rentrant.',
      ],
    },
    'opt-earthquake-kit': {
      title: 'Kit d’urgence (lampe torche & batterie) prêt ?',
      subtitle: 'Eau, lampe torche et batterie de secours prêtes en cas de coupure.',
      pastLabel: 'Kit d’urgence vérifié',
      jokes: [
        'En cas de coupure de courant le soir, on est ravi de savoir exactement où est la lampe torche.',
        'On espère ne jamais l’ouvrir, mais savoir les piles et l’eau prêtes rassure vraiment.',
        'Batterie chargée, lampe accessible : paré contre les coupures et les imprévus.',
      ],
    },
    'opt-bills-due': {
      title: 'Une facture, un loyer ou un virement à faire aujourd’hui ?',
      subtitle: 'Évite les frais de retard bêtes à un jour près.',
      pastLabel: 'Paiements du jour vérifiés',
      jokes: [
        'Ne fais pas un don involontaire de frais de retard à ta banque pour un jour d’oubli.',
        'Loyer, facture EDF, impôts ou prélèvement : dix secondes de vérif et c’est réglé.',
        'Un check rapide maintenant vaut mieux qu’un courrier de relance la semaine prochaine.',
      ],
    },
    'opt-parking-remote': {
      title: 'Bip de parking / télécommande garage avec toi ?',
      subtitle: 'Pour passer la barrière sans bloquer toute la rue.',
      pastLabel: 'Bip de parking pris',
      jokes: [
        'Évite le tête-à-tête triste devant ta barrière fermée en cherchant le bip sous les sièges.',
        'Vérifie aussi que la pile ne te lâche pas juste devant le portail.',
        'Bip en place, entrée fluide ce soir.',
      ],
    },
    'opt-birthday-anniversary': {
      title: 'Un anniversaire aujourd’hui — t’as envoyé ton message ?',
      subtitle: 'Évite le sprint paniqué à 23 h 52.',
      pastLabel: 'Message d’anniversaire vérifié',
      jokes: [
        'Évite la montée d’adrénaline de 23 h 52 : « Attends, c’était son anniversaire aujourd’hui ?! ».',
        'Un petit message dès le matin, ça fait plaisir et tu passes pour quelqu’un d’organisé.',
        'Coup d’œil au calendrier fait — personne ne t’en voudra aujourd’hui.',
      ],
    },
    'opt-holiday-cash-treats': {
      title: 'Petits cadeaux, douceurs ou enveloppes prêts pour les visites ?',
      subtitle: 'Paré pour les réunions de famille sans courir à la dernière minute.',
      pastLabel: 'Cadeaux & douceurs prêts',
      jokes: [
        'Chocolats et petites attentions prêts avant que la sonnette ne retentisse.',
        'Évite la queue interminable chez le pâtissier à cinq minutes du repas.',
        'Tout est prêt pour profiter de la famille sans stress.',
      ],
    },
    'opt-event-gift-envelope': {
      title: 'Cadeau de mariage / soirée ou enveloppe pris ?',
      subtitle: 'Vérifie qu’il quitte bien la maison avec toi.',
      pastLabel: 'Cadeau / enveloppe pris',
      jokes: [
        'Un cadeau magnifique posé sur ta table basse ne compte pas vraiment à la soirée.',
        'Enveloppe glissée dans la poche intérieure ou le sac : check.',
        'Tu arrives détendu et pile dans le thème.',
      ],
    },
    'opt-event-ticket-qr': {
      title: 'Billet concert / match / spectacle et QR code prêts ?',
      subtitle: 'Sauvegarde-le hors ligne avant que le réseau ne disparaisse.',
      pastLabel: 'Billet / QR prêt',
      jokes: [
        'Les entrées de salle de concert mangent la 5G au petit-déjeuner — garde une capture d’écran.',
        'Téléphone chargé + billet prêt = tu rentres avant la première chanson.',
        'Plus besoin de scroller tes mails en panique devant le vigile.',
      ],
    },
    'opt-exam-docs-id': {
      title: 'Convocation / papiers officiels et pièce d’identité prêts ?',
      subtitle: 'Un dernier check du dossier avant un rendez-vous important.',
      pastLabel: 'Papiers & pièce d’identité prêts',
      jokes: [
        'Convocation et carte d’identité dans la pochette — personne ne te recale à l’entrée.',
        'Prends cinq secondes pour vérifier que c’est le bon dossier et pas celui de la semaine dernière.',
        'Tout est carré, tu peux y aller en confiance.',
      ],
    },
    'opt-phone-silent-meeting': {
      title: 'Téléphone en silencieux avant réunion, ciné ou exam ?',
      subtitle: 'Pour garder les salles calmes sans fausse note.',
      pastLabel: 'Téléphone en silencieux',
      jokes: [
        'Ne deviens pas la star malgré toi de la salle de ciné à cause d’une notif à fond.',
        'Vibreur ou silencieux total activé avant de t’asseoir.',
        'Un petit clic sur le côté du téléphone et zéro regard noir autour de toi.',
      ],
    },

    // === DYNAMIC WEATHER & SMART ALERT JOKE POOLS ===
    'weather-rain-laundry': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'N’inscris pas ton linge tout propre à un deuxième rinçage gratuit sous l’averse.',
        'Rentre l’étendoir maintenant : sécher deux fois le même pull, ça lasse.',
        'Les nuages ont un radar spécial pour le linge qui vient juste d’être étendu.',
      ],
    },
    'weather-storm-plugs': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Évite de faire jouer ta box internet et ta télé à la roulette avec l’orage.',
        'Cale ce qui traîne sur le balcon avant que les coussins ne partent visiter le quartier.',
        'Un orage qui passe, c’est plus sympa quand les prises sensibles sont débranchées.',
      ],
    },
    'weather-freeze-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Évite le patinage artistique improvisé sur le trottoir glacé ce matin.',
        'Chaussures qui accrochent, chauffage en hors-gel si tu pars : tu gères le froid.',
        'Quand ça gèle, même le trajet jusqu’à la boulangerie mérite des vraies semelles.',
      ],
    },
    'weather-temp-swing': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Polaires à 8 h, t-shirt à 14 h, frissons à 20 h : la technique de l’oignon gagne toujours.',
        'Prévois une couche facile à enlever — la météo change d’avis trois fois aujourd’hui.',
        'S’habiller en couches, c’est le seul moyen de ne pas regretter à midi ou ce soir.',
      ],
    },
    'weather-heat-car': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Une voiture garée au soleil devient un four en 20 minutes : ne laisse ni batterie ni médicaments dedans.',
        'Déodorant, parfum et batterie externe détestent cuire sur la plage arrière.',
        'Un coup d’œil dans l’habitacle avant de fermer : rien de fragile ne reste au soleil.',
      ],
    },
    'weather-pollen-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Évite le marathon d’éternuements imprévu : prends ton antihistaminique et des mouchoirs.',
        'Les pollens sont en forme olympique aujourd’hui — sors armé.',
        'Lunettes de soleil et traitement en poche pour garder les yeux tranquilles.',
      ],
    },
    'smart-battery-low': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Chercher son itinéraire dehors à 4 % de batterie, c’est du sport extrême.',
        'Embarque une batterie externe ou un câble avant que ton écran ne rende l’âme.',
        'Ton ticket de métro et ton GPS te supplient de prendre un chargeur.',
      ],
    },
    'smart-sunset-approaching': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'La nuit tombe bientôt : clés accessibles, lumières vélo si besoin et retour calé.',
        'Fini de fouiller le fond de son sac dans le noir devant la porte d’entrée.',
        'Anticipe le coucher du soleil pour rentrer tranquillement.',
      ],
    },
    'smart-sunday-evening': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Évite la chasse aux clés et aux chaussettes avec un seul œil ouvert demain matin.',
        'Cinq minutes de prépa dimanche soir t’offrent 20 minutes de calme lundi matin.',
        'Réveil réglé, sac prêt : savoure la fin du week-end sans blues du dimanche soir.',
      ],
    },
    'smart-month-end-bills': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Dix secondes maintenant pour éviter les frais de retard offerts à ta banque.',
        'Loyer, factures et virements vérifiés : tu attaques le nouveau mois l’esprit net.',
        'Boucle tes paiements de fin de mois avant de zapper dans le rush.',
      ],
    },
    'smart-late-night': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Ne reste pas à fixer le plafond en te demandant si la porte est bien fermée.',
        'Porte, plaques et réveil vérifiés — tu peux filer dormir l’esprit léger.',
        'Zéro expédition en pyjama vers la cuisine à 1 h du matin.',
      ],
    },
    'smart-stale-parking': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'On a gardé ta place de parking au chaud — ouvre-la sur la carte en un clic.',
        'Réponse instantanée à « dans quelle rue j’ai garé la voiture hier soir ? ».',
        'Position sauvegardée, tour du quartier à pied officiellement annulé.',
      ],
    },
    'smart-tomorrow-rain': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Épargne à ton toi à moitié endormi de demain la recherche frénétique du parapluie.',
        'Pose tes affaires près de la porte ce soir : demain matin tu files sans réfléchir.',
        'La météo de demain ne te prendra pas par surprise.',
      ],
    },
  },

  weatherJokes: {
    rain: [
      'Ne rentre pas trempé comme un pigeon sur le trottoir.',
      'Ta coiffure tient exactement trois minutes sous cette averse.',
      '« Oh ça va, il ne va pas pleuvoir » — phrase préférée des gens en baskets trempées.',
      'Prends ton parapluie, tes chaussettes n’ont rien demandé.',
    ],
    'cold-evening': [
      'Ne te fais pas piéger par le soleil de midi pour grelotter à l’arrêt de bus ce soir.',
      'Ceux qui disent « j’ai jamais froid » négocient toujours une veste à 19 h.',
      'La fraîcheur du soir ne rigole pas — glisse une petite laine dans ton sac.',
      'Soleil maintenant, frissons ce soir : ton futur toi veut des manches longues.',
    ],
    wind: [
      'Si tu laisses une fenêtre entrouverte, tes rideaux vont faire une soirée techno.',
      'Ça souffle fort dehors : ferme bien fenêtres et volets.',
      'Le vent d’aujourd’hui est prêt à refaire ta coiffure gratuitement.',
      'Ferme tout avant que ton appart ne se transforme en soufflerie.',
    ],
    sun: [
      'Sans lunettes de soleil, tu vas plisser les yeux sur chaque photo aujourd’hui.',
      'Le soleil tape fort — prends de l’eau avant que la migraine n’arrive.',
      'Gros soleil au programme : lunettes, eau et un peu d’ombre.',
      'Prends ta gourde et tes lunettes pour ne pas raser les murs toute la journée.',
    ],
  },

  customFallbacks: [
    'C’est toi qui l’as ajouté, donc ton futur toi y tient vraiment.',
    'Ne zappe pas ta propre règle pour t’en vouloir dix minutes plus tard.',
    'Trois secondes de vérif maintenant évitent trois heures de « t’es sûr ? ».',
    'Un coup d’œil rapide et tu libères de la mémoire vive dans ta tête.',
    'Coche-le tranquillement, comme ça le doute reste sur le palier.',
    'Ton futur toi est déjà en train de t’applaudir.',
  ],

  routineJokes: [
    'Check express de 10 secondes : porte, plaques, clés — zéro demi-tour dans le métro !',
    'Avant de claquer la porte : les clés tintent dans ta poche, les plaques sont bien coupées ?',
    'Ton futur toi t’en supplie : coche ta liste maintenant pour garder la tête froide dehors.',
    'Dernier appel avant l’escalier ! Porte, plaques et portefeuille au complet ?',
    'Cinq secondes sur le palier pour laisser le serrurier du dimanche au chômage.',
  ],

  peaceQuips: (time, count) => [
    `À ${time}, tu as validé ${count} ${count === 1 ? 'vérif' : 'vérifs'}. Si ton cerveau panique dans le métro pour les plaques, montre-lui cet écran.`,
    `Tout est verrouillé à ${time} (${count} ${count === 1 ? 'point' : 'points'}) ! Le demi-tour sur le palier est officiellement interdit aujourd’hui.`,
    `${count} ${count === 1 ? 'contrôle confirmé' : 'contrôles confirmés'} à ${time}. Les coups de stress gratuits sur le trottoir sont annulés.`,
    `Carré à ${time} (${count} ${count === 1 ? 'vérif' : 'vérifs'}). Zéro serrurier, zéro porte claquée, profite de ta journée !`,
  ],

  trollPools: {
    rain: [
      {
        title: 'Message sponsorisé par ta mère 🌧️',
        body: 'Tu n’as rien coché aujourd’hui et il pleut des cordes ! Prends un parapluie ou tu vas encore attraper la crève — ne viens pas te plaindre après.',
      },
      {
        title: 'Alerte pigeon trempé ☔',
        body: 'Zéro vérif aujourd’hui alors que la pluie arrive. Sans parapluie, ton brushing survit environ 2 minutes 30.',
      },
      {
        title: '« Oh ça va passer » 🌧️',
        body: 'Spoiler : ça ne va pas passer. T’as zappé ta liste ce matin — j’espère au moins que tes baskets sont imperméables !',
      },
      {
        title: 'Météo vs Toi : 1-0 👀',
        body: 'T’es parti sans ouvrir T’es sûr ?, et les nuages n’attendaient que ça. Dis-moi que t’as un parapluie dans le sac !',
      },
    ],
    'cold-evening': [
      {
        title: 'T’as pris ta petite laine ? 🧥',
        body: 'Il va faire frais ce soir et tu n’as pas vérifié ta liste — tu vas grelotter sur le chemin du retour, je t’aurai prévenu !',
      },
      {
        title: 'Piège du soleil de midi 🥶',
        body: 'T’es sorti léger parce qu’il faisait doux à 13 h ? À 19 h devant l’arrêt de bus, tu vas regretter ta veste.',
      },
      {
        title: 'Club des « j’ai jamais froid » 🧣',
        body: 'Aucune vérif aujourd’hui et les températures chutent ce soir. Dis-moi que t’as au moins un pull au fond du sac !',
      },
      {
        title: 'Grosse fraîcheur ce soir ❄️',
        body: 'Pas un clic dans l’app aujourd’hui... J’espère que t’es bien couvert, sinon le retour à pied va paraître très long.',
      },
    ],
    wind: [
      {
        title: 'Tes rideaux font la fête 💨',
        body: 'Ça souffle sévère aujourd’hui ! Si t’as laissé une fenêtre entrouverte, ton salon ressemble peut-être déjà à une soufflerie.',
      },
      {
        title: 'Alerte balcon en vol libre 🌪️',
        body: 'T’es sorti sans valider ta liste un jour de grand vent — dis-moi que tes volets et la porte-fenêtre sont bien fermés !',
      },
      {
        title: 'Coiffure en danger 👀💨',
        body: 'Le vent du jour ne fait pas de cadeau, et t’as rien coché ce matin. Pense au moins aux fenêtres en rentrant !',
      },
      {
        title: 'Courant d’air niveau expert 🌬️',
        body: 'Zéro check aujourd’hui alors que ça décoiffe dehors. Espérons que l’étendoir n’a pas migré chez le voisin du dessous.',
      },
    ],
    sun: [
      {
        title: 'Mode yeux plissés activé 🕶️',
        body: 'Gros soleil dehors et t’as zappé la liste ! Sans lunettes, tu vas froncer les sourcils jusqu’à ce soir.',
      },
      {
        title: 'Le soleil fait des heures sup ☀️',
        body: 'Il fait chaud aujourd’hui et t’es passé en coup de vent — prends de l’eau avant que le mal de tête ne débarque.',
      },
      {
        title: 'Opération raser les murs ☀️',
        body: 'T’as filé sans passer par T’es sûr ? — si t’as pris ta gourde et tes lunettes, on ne dit rien !',
      },
      {
        title: 'Coup de chaud en approche 🥵',
        body: 'Grand soleil et zéro vérif aujourd’hui. Hydrate-toi bien, le café glacé ne fait pas tout !',
      },
    ],
    inactive: [
      {
        title: 'Crise de panique dans le métro ? 🚇',
        body: 'T’as rien coché aujourd’hui ! Porte fermée, plaques à induction coupées, clés en poche — t’es vraiment sûr de ton coup ?',
      },
      {
        title: 'Le serrurier du dimanche te salue 🔑',
        body: 'Zéro clic aujourd’hui ! Un coup d’œil de 5 secondes coûte quand même beaucoup moins cher que 250 € pour une porte claquée.',
      },
      {
        title: 'Ton cerveau va te tester dans 10 min 👀',
        body: '« Attends, j’ai fermé à clé ou j’ai juste claqué la porte ? » — valide ta liste avant que la spirale ne commence.',
      },
      {
        title: 'T’as filé en douce aujourd’hui 🚪',
        body: 'Pas un seul check enregistré ! Si tout est éteint et verrouillé, viens quand même valider histoire d’avoir la preuve.',
      },
    ],
  },

  sounds: {
    'door-lock': {
      label: 'Verrou de porte',
      shortLabel: 'Verrou',
      desc: 'Double clic franc de serrure',
    },
    'stove-fire': {
      label: 'Flamme de gaz',
      shortLabel: 'Gaz',
      desc: 'Étincelle de brûleur et souffle chaud',
    },
    'cold-wind': {
      label: 'Vent frais',
      shortLabel: 'Vent',
      desc: 'Rafale d’air vif hivernal',
    },
    'car-beep': {
      label: 'Bip voiture',
      shortLabel: 'Voiture',
      desc: 'Double bip net de verrouillage auto',
    },
    'pill-shake': {
      label: 'Boîte de cachets',
      shortLabel: 'Cachets',
      desc: 'Double secousse légère de pilulier',
    },
    'power-switch': {
      label: 'Interrupteur',
      shortLabel: 'Clic',
      desc: 'Clic sec d’interrupteur électrique',
    },
    'timer-ding': {
      label: 'Minuteur cuisine',
      shortLabel: 'Minuteur',
      desc: 'Petit ding rétro de minuteur',
    },
    'cat-meow': {
      label: 'Miaulement',
      shortLabel: 'Miaou',
      desc: 'Petit miaulement malicieux',
    },
    'keys-jingle': {
      label: 'Tintement de clés',
      shortLabel: 'Clés',
      desc: 'Bruit métallique clair de trousseau',
    },
    'door-knock': {
      label: 'Toc-toc',
      shortLabel: 'Toc-toc',
      desc: 'Deux coups nets sur du bois',
    },
    'rain-drop': {
      label: 'Pluie dehors',
      shortLabel: 'Pluie',
      desc: 'Vraie averse qui tombe doucement',
    },
    'dog-bark': {
      label: 'Wouf joyeux',
      shortLabel: 'Wouf',
      desc: 'Petit « ouaf-ouaf ! » tout mignon',
    },
    'card-beep': {
      label: 'Bip sans contact',
      shortLabel: 'Bip CB',
      desc: 'Bip net de Pass Navigo ou paiement CB',
    },
    'zipper-zip': {
      label: 'Fermeture éclair',
      shortLabel: 'Zip',
      desc: '« Ziiip ! » bien franc de sac refermé',
    },
    'perfume-spritz': {
      label: 'Pschitt parfum',
      shortLabel: 'Pschitt',
      desc: 'Double « pschitt-pschitt ! » bien frais',
    },
    'message-pop': {
      label: 'Bulle message',
      shortLabel: 'Message',
      desc: 'Petit « pop ! » de SMS envoyé',
    },
    'cabin-chime': {
      label: 'Ding-dong avion',
      shortLabel: 'Cabine',
      desc: 'L’emblématique signal ceinture en vol',
    },
    'earbud-connect': {
      label: 'Écouteurs BT',
      shortLabel: 'Audio',
      desc: 'Accord fluide de connexion Bluetooth',
    },
    'paper-stamp': {
      label: 'Tampon validé',
      shortLabel: 'Tampon',
      desc: 'Coup de tampon net sur dossier prêt',
    },
    'bike-bell': {
      label: 'Sonnette vélo',
      shortLabel: 'Vélo',
      desc: 'Classique « dring-dring ! » en laiton',
    },
    'coffee-pour': {
      label: 'Café qui coule',
      shortLabel: 'Café',
      desc: 'Café ou thé chaud versé dans la tasse',
    },
    'sparkle-shing': {
      label: 'Éclat cristallin',
      shortLabel: 'Éclat',
      desc: 'Note étincelante façon touche finale',
    },
    'soft-chime': {
      label: 'Carillon doux',
      shortLabel: 'Carillon',
      desc: 'Accord zen, chaud et apaisant',
    },
    lagoon: {
      label: 'Lagon',
      shortLabel: 'Lagon',
      desc: 'Le doux clapotis d’une goutte qui tombe dans l’eau',
    },
    sunset: {
      label: 'Crépuscule',
      shortLabel: 'Crépuscule',
      desc: 'Un petit coup sur du bois au son chaud et creux',
    },
    aurora: {
      label: 'Aurore',
      shortLabel: 'Aurore',
      desc: 'Un tintement cristallin qui s’estompe doucement',
    },
    blossom: {
      label: 'Fleur de cerisier',
      shortLabel: 'Cerisier',
      desc: 'Un léger bruissement et un tintement de porcelaine',
    },
    forest: {
      label: 'Forêt de pins',
      shortLabel: 'Pinède',
      desc: 'Une brindille craque parmi les aiguilles de pin',
    },
    harbor: {
      label: 'Heure bleue',
      shortLabel: 'Heure bleue',
      desc: 'La cloche d’une bouée sur le clapotis des vagues',
    },
    dunes: {
      label: 'Dunes',
      shortLabel: 'Dunes',
      desc: 'Le murmure du sable dans le vent',
    },
    neon: {
      label: 'Ville néon',
      shortLabel: 'Néon',
      desc: 'Un bref bourdonnement électronique qui descend dans les graves',
    },
    lavender: {
      label: 'Lavande',
      shortLabel: 'Lavande',
      desc: 'Le petit bruit du bouchon qu’on retire d’un flacon',
    },
    reef: {
      label: 'Récif corallien',
      shortLabel: 'Récif',
      desc: 'De petites bulles qui remontent à la surface',
    },
    alpine: {
      label: 'Sommet enneigé',
      shortLabel: 'Sommet',
      desc: 'Le craquement d’un pas dans la neige fraîche',
    },
    cappadocia: {
      label: 'Cappadoce',
      shortLabel: 'Cappadoce',
      desc: 'Le souffle grave du brûleur d’une montgolfière',
    },
    silent: {
      label: 'Silencieux',
      shortLabel: 'Silence',
      desc: 'Visuel et vibration uniquement',
    },
  },

  dynamic: {
    rainUmbrella: (pct) => ({
      title: 'T’as pris ton parapluie ?',
      subtitle: `${pct} % de risque de pluie aujourd’hui`,
      pastLabel: 'Parapluie pris',
    }),
    rainLaundry: (pct) => ({
      title: 'T’as rentré le linge du balcon ?',
      subtitle: `${pct} % de pluie prévue`,
      pastLabel: 'Linge du balcon rentré',
    }),
    stormPlugs: () => ({
      title: 'Orage prévu — prises et affaires du balcon à l’abri ?',
      subtitle: 'Alerte orage aujourd’hui',
      pastLabel: 'Maison sécurisée avant l’orage',
    }),
    freezeAlert: (tempStr, isSnow) => ({
      title: `Alerte gel (${tempStr}) — bonnes chaussures, chauffage et robinets OK ?`,
      subtitle: isSnow ? `Neige / gel (${tempStr})` : `Température négative (${tempStr})`,
      pastLabel: 'Précautions gel vérifiées',
    }),
    tempSwing: (deltaStr, maxStr, minStr) => ({
      title: `Écart de ${deltaStr} aujourd’hui — habillé en couches ?`,
      subtitle: `${maxStr} → ${minStr}`,
      pastLabel: 'Tenue en couches prête',
    }),
    coldJacket: (minStr) => ({
      title: 'T’as pris une veste ou un pull ?',
      subtitle: `Ça descend à ${minStr} ce soir`,
      pastLabel: 'Veste / pull pris',
    }),
    strongWind: (windStr) => ({
      title: 'Fenêtres et volets bien fermés ?',
      subtitle: `Vent fort (${windStr})`,
      pastLabel: 'Fenêtres vérifiées face au vent',
    }),
    strongSun: (maxStr) => ({
      title: 'Lunettes de soleil et eau prêtes ?',
      subtitle: `Grand soleil (${maxStr})`,
      pastLabel: 'Lunettes & eau prises',
    }),
    heatCar: (maxStr, uv) => ({
      title: 'Rien de fragile laissé en voiture au soleil (batterie, parfum, médocs) !',
      subtitle: `Chaleur ${maxStr} · UV ${uv}`,
      pastLabel: 'Objets sensibles à la chaleur vérifiés',
    }),
    pollenAlert: (aqi) => ({
      title: 'Pic de pollen / pollution — antihistaminique ou masque pris ?',
      subtitle: typeof aqi === 'number' ? `IQA ${aqi}` : 'Alerte pollen élevé',
      pastLabel: 'Prépa allergie / pollen prête',
    }),
    batteryLow: (pct) => ({
      title: `Batterie à ${pct} % — t’as un câble ou une batterie externe ?`,
      subtitle: `Batterie actuelle ${pct} %`,
      pastLabel: 'Batterie externe / câble pris',
    }),
    sunsetApproaching: (hhmm) => ({
      title: `La nuit tombe à ${hhmm} — clés, lumières et retour prêts ?`,
      subtitle: `Coucher du soleil ${hhmm}`,
      pastLabel: 'Prépa soirée vérifiée',
    }),
    sundayEvening: () => ({
      title: 'Demain c’est lundi — réveil, tenue et sac déjà prêts ?',
      subtitle: 'Bouclier du dimanche soir',
      pastLabel: 'Prépa du lundi prête',
    }),
    monthEndBills: () => ({
      title: 'Fin de mois — une facture ou un loyer qui arrive à échéance ?',
      subtitle: 'Radar paiements fin de mois',
      pastLabel: 'Factures de fin de mois vérifiées',
    }),
    lateNight: () => ({
      title: 'Il se fait tard — porte, plaques et réveil bien calés ?',
      subtitle: 'Tour de sécurité nocturne',
      pastLabel: 'Check nocturne terminé',
    }),
    staleParking: (ageLabel) => ({
      title: `Tu t’es garé ${ageLabel} — ta voiture est toujours là ?`,
      subtitle: 'Place de parking mémorisée',
      pastLabel: 'Place de parking confirmée',
    }),
    tomorrowWeather: (pct, rainFocus, minStr) => ({
      title: rainFocus
        ? `${pct} % de pluie demain matin — pose parapluie et bonnes chaussures dans l’entrée !`
        : `${minStr} demain matin — prépare manteau chaud et gants dès ce soir !`,
      subtitle: rainFocus ? `Demain ${pct} % de pluie` : `Demain matin ${minStr}`,
      pastLabel: 'Affaires météo de demain prêtes',
    }),
    weatherCodes: {
      storm: 'Orage',
      snow: 'Neige',
      rain: 'Pluie',
      clear: 'Ciel dégagé',
      partlyCloudy: 'Éclaircies',
      foggy: 'Brouillard',
      mild: 'Temps doux',
    },
    compactHints: {
      calm: (t) => `☀️ ${t} • Temps calme`,
      rain: (p) => `🌧️ ${p} % pluie • Parapluie`,
      cold: (t) => `🧥 ${t} ce soir • Veste`,
      wind: (w) => `💨 Vent ${w} • Fenêtres`,
      sun: (t) => `🕶️ ${t} • Lunettes & eau`,
      storm: '⛈️ Orage • Prises',
      freeze: (t) => `🥶 ${t} • Alerte gel`,
      tempSwing: (d) => `🧅 Écart ${d} • Couches`,
      pollen: '🌾 Pollen fort • Allergies',
    },
    quickMessages: (greet) => [
      {
        id: 'left-safe',
        label: '🚪 Je pars',
        text: `${greet}je viens de partir ! Porte fermée et tout vérifié ✓`,
      },
      {
        id: 'arrived-safe',
        label: '✅ Bien arrivé',
        text: `${greet}bien arrivé, tout va bien ✓`,
      },
      {
        id: 'on-my-way',
        label: '🚗 En route',
        text: `${greet}je suis en route, j’arrive bientôt !`,
      },
      {
        id: 'checked-home',
        label: '🔐 Maison carrée',
        text: `${greet}porte fermée à clé, plaques éteintes, clés en poche — je file !`,
      },
    ],
    medReminderBadge: {
      hourly: (h) => (h === 1 ? 'Toutes les heures' : `Toutes les ${h} h`),
      off: 'Coupé',
    },
    medReminderCopy: (note) => [
      {
        title: `C’est l’heure : ${note} 💊`,
        body: 'Un verre d’eau, un clic, et fini le « je l’ai pris ou pas ? ».',
      },
      {
        title: `Petit rappel : ${note} ⏰`,
        body: 'Prends-le maintenant pour ne pas t’en souvenir trois heures trop tard.',
      },
      {
        title: `N’oublie pas ${note} 💧`,
        body: 'Deux secondes maintenant, tranquille pour le reste de la journée.',
      },
    ],
    geofenceCopy: (tone, checked, time, checkedCount, totalCount) => {
      if (checked) {
        if (tone === 'calm') {
          return {
            title: 'Tu peux partir serein ✓',
            body: `Tu as tout validé (${checkedCount}/${totalCount}) à ${time ?? 'l’instant'}.`,
          };
        }
        return {
          title: 'Pas besoin de faire demi-tour ✨',
          body: `${checkedCount}/${totalCount} vérifs blindées à ${time ?? 'l’instant'}. Profite de ta journée !`,
        };
      }
      if (tone === 'troll') {
        return {
          title: 'T’as claqué la porte sans checker ? 👀',
          body: 'Tu viens de partir avec une liste vide ! Porte fermée, plaques éteintes — t’es vraiment sûr ?',
        };
      }
      if (tone === 'calm') {
        return {
          title: 'Départ détecté — tout est bon ?',
          body: 'Ta liste de départ est encore ouverte. Un petit coup d’œil rapide ?',
        };
      }
      return {
        title: 'Tu viens de partir — check éclair ! 🚪',
        body: 'Tu n’as pas encore coché ta liste : 5 secondes pour garder la tête légère.',
      };
    },
    worryReport: {
      ranks: {
        rookie: 'Débutant Zen 🌱',
        cautious: 'Éclaireur Prudent 🧭',
        master: 'Pro Anti-Doute 🛡️',
        zen: 'Légende de Sérénité ✨',
      },
      subtitleZero: 'Valide ton premier départ pour débloquer ton Bilan Sérénité.',
      subtitleActive: (c) =>
        `Tu as calmé ${c} ${c === 1 ? 'doute' : 'doutes'} avant de franchir la porte.`,
      highlightPhoto: (title, c) => `Le plus photographié : ${title} (${c} fois)`,
      highlightParking: (c) => `Position parking sauvée auto ${c} fois 🅿️`,
      highlightStreak: (d) => `Série zen de ${d} ${d === 1 ? 'jour' : 'jours'} en cours 🔥`,
      highlightDefault: 'Chaque clic fait taire un « t’es sûr ? » plus tard.',
    },
    parkingAge: {
      earlier: 'plus tôt',
      yesterday: (hhmm) => `hier à ${hhmm}`,
      hoursAgo: (h, hhmm) => `il y a ${h} h (${hhmm})`,
    },
    misc: {
      allDoneLabel: 'Tous les doutes levés ✓',
      rushBanner: (c) => `Mode Express · Uniquement les critiques (${c})`,
      showAll: 'Tout afficher',
      countdownDone: 'Terminé !',
      countdownLeft: 'restant',
      setTimer: 'Lancer un minuteur',
      setHourlyReminder: 'Régler un rappel régulier',
      sendQuickText: 'Message rapide',
      openMap: 'Ouvrir la carte ↗',
      savingParkingGps: 'Enregistrement du GPS parking...',
      locationDeniedRetry: 'Localisation refusée · Réessayer',
      locationErrorRetry: 'GPS introuvable · Réessayer',
      customDefaultSubtitle: 'Un check rapide pour partir l’esprit libre.',
      customOptionalSubtitle: 'Ton contrôle perso en option.',
      radarActive: (r) => `● Actif · ${r} m`,
      radarOff: '○ Désactivé',
      homeRadarEyebrow: 'RADAR MAISON',
      photoProofEyebrow: 'PHOTO PREUVE',
      photosSaved: (c) => (c === 1 ? '1 enregistrée' : `${c} enregistrées`),
      temperatureUnitLabel: 'Unité de température',
      worryReportTitle: 'BILAN SÉRÉNITÉ',
      worryReportChecked: 'Doutes levés',
      worryReportPhotos: 'Photos preuves',
      worryReportParking: 'Parkings sauvés',
    },
  },
};
