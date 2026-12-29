import type { LocalePack } from '../localeCatalogTypes.ts';

export const ES_LOCALE_PACK: LocalePack = {
  ui: {
    appName: '¿Todo listo?',
    appTagline: 'Antes de salir, revisa tu lista',
    tabs: {
      home: 'Inicio',
      history: 'Historial',
      staySafe: 'Tranquilidad',
      profile: 'Perfil',
    },
    onboarding: {
      step1Title: 'Una revisión rápida antes de salir siempre da paz.',
      step1Body:
        'Puerta, cocina, aire, llaves, cartera... Confírmalo con un toque antes de cruzar la puerta y olvídate de dudar diez minutos después.',
      step2Title: 'Cuando aparezca la duda, vuelve aquí y respira.',
      step2Body:
        'Cada control queda guardado con hora —y foto de prueba si quieres— solo en tu teléfono. Sin cuentas ni nube.',
      step2NameLabel: '¿Cómo te llamamos? (Opcional)',
      step2NamePlaceholder: 'Ej. Lucía, Mateo...',
      step3Title: 'Elige tu lista diaria',
      step3Body:
        'Deja activos los controles que más te importan. Luego podrás personalizar todo y añadir nuevos escenarios cuando quieras.',
      next: 'Continuar',
      back: 'Atrás',
      skip: 'Omitir',
      startUsing: 'Empezar',
      privacyNote:
        'Tus registros y fotos permanecen en este dispositivo. Solo se envía una ubicación aproximada para el clima.',
    },
    home: {
      greetingNamed: (name) => `Hola, ${name}, ¿revisamos antes de salir?`,
      greetingDefault: 'Un último repaso antes de salir',
      subtitleCalm: 'Un pequeño chequeo para un día mucho más tranquilo.',
      subtitleFriendly: 'Para que no te quedes helado en el ascensor preguntándote si cerraste con llave.',
      subtitleTroll: 'Diez segundos ahora te ahorran un cerrajero a las 2 de la mañana.',
      progressLabel: (done, total) => `${done} de ${total} listos`,
      readyButton: '¡Sí, todo listo!',
      readyHint: (remaining) =>
        remaining === 1 ? 'Falta 1 control' : `Faltan ${remaining} controles`,
      addItem: 'Añadir control',
      manageScenarios: 'Escenarios',
      addPhoto: 'Foto',
      photoAdded: 'Con foto',
      criticalBadge: 'Crítico',
      peaceTitle: 'Todo bajo control.',
      peaceSubtitleCalm: (time, count) =>
        `A las ${time} registraste ${count === 1 ? '1 control' : `los ${count} controles`}. Disfruta un día tranquilo.`,
      peaceSubtitleFriendly: (time, count) =>
        `A las ${time} sellaste ${count === 1 ? 'tu control' : `los ${count} controles`}. ¡Hoy queda prohibido devolverse desde el ascensor!`,
      peaceSubtitleTroll: (time, count) =>
        `¡Impecable! A las ${time} cerraste ${count === 1 ? '1 pendiente' : `los ${count} pendientes`} — si tu cerebro inventa incendios en la calle, enséñale estas pruebas.`,
      peaceQuote: '“Los buenos días empiezan saliendo sin dudas.”',
      startNewDeparture: 'Iniciar nueva salida',
      viewHistory: 'Ver historial',
      checkedAt: (time) => `${time}`,
      emptyScenario: 'Aún no hay controles activos en este escenario. Añade uno abajo.',
      photoChoiceTitle: 'Foto de prueba',
      photoChoiceBody: 'Adjunta una foto rápida para irte con tranquilidad total.',
      takePhoto: 'Tomar foto',
      pickGallery: 'Elegir de la galería',
      removePhoto: 'Quitar foto',
      viewPhoto: 'Ver foto',
      cancel: 'Cancelar',
      cameraDeniedTitle: 'Se necesita permiso de cámara',
      cameraDeniedBody:
        'Activa el acceso a la cámara en los ajustes del dispositivo para guardar fotos de prueba.',
      editItem: 'Editar',
      checkAll: 'Marcar no críticos',
      missingTitle: '¡Un segundo!',
      missingBody: '¿Seguro que sales disparado sin revisar esto?',
      missingBack: 'Vale, voy a revisar',
      missingSave: 'Me arriesgo, guardar igual',
      partialTitle: 'Guardado con pendientes.',
      partialBody: (time, done, missed) =>
        `${done} marcados a las ${time}. Sin revisar: ${missed}`,
      missedLabel: (missed) => `Sin revisar: ${missed}`,
      photoFailedTitle: 'No se pudo guardar la foto',
      photoFailedBody: 'Hubo un problema al almacenar la foto. Inténtalo de nuevo.',
      storageErrorTitle: 'No se pudieron leer tus registros',
      storageRecovered: 'Hicimos una copia del registro anterior y la app arrancó con una lista limpia.',
      storageUnreadable:
        'Tu registro anterior sigue a salvo, pero los cambios de esta sesión no se guardarán. Vuelve a abrir la app.',
      doneEditing: 'Listo',
    },
    celebration: {
      badge: 'Todo bajo control',
      title: '¡Genial!',
      subtitleCalm: 'Sal con calma. Tu historial con hora siempre estará aquí si surge alguna duda.',
      subtitleFriendly: '¡Todo cerrado y desenchufado! Si tu mente pregunta “¿y si...?” en 10 minutos, muéstrale esta pantalla.',
      subtitleTroll: '¡Sellado oficialmente! El cerrajero y los bomberos descansan hoy — camina sin mirar atrás.',
      itemsConfirmed: (count) =>
        count === 1
          ? '1 control guardado con hora exacta'
          : `${count} controles guardados con hora exacta`,
      cta: '¡En marcha!',
      footer: 'Te espera un gran día ♡',
    },
    history: {
      title: 'Historial',
      subtitle: 'Vuelve aquí cuando ataque la duda. Tu archivo de tranquilidad vive acá.',
      today: 'Hoy',
      yesterday: 'Ayer',
      checksCount: (count) => (count === 1 ? '1 control' : `${count} controles`),
      allScenarios: 'Todos',
      proofTag: 'Con foto',
      emptyTitle: 'Todavía sin pruebas',
      emptyBody:
        'Registra tu primera salida; la próxima vez que tu cerebro dude de la puerta, esta pantalla será tu coartada.',
      quote: 'Pequeños chequeos, gran tranquilidad.',
      completedAt: (time) => `Salida a las ${time}`,
    },
    staySafe: {
      title: 'Tranquilidad',
      subtitle: 'Radar de casa, rutinas suaves y tus últimas fotos de prueba.',
      statusSafe: 'Última salida confirmada',
      statusSafeBody: (time) => `Todos los controles quedaron registrados a las ${time}. Respira tranquilo.`,
      statusPending: 'Aún no hay una salida activa registrada',
      statusPendingBody: 'Repasa tu lista en Inicio antes de cruzar la puerta.',
      radarTitle: 'Radar de casa (Geocerca)',
      radarDesc:
        'Te avisa con suavidad si te alejas de casa sin revisar —o te confirma si ya revisaste—. Al volver, reinicia tu lista automáticamente.',
      radarActive: 'Activo',
      radarInactive: 'Apagado',
      setCurrentLocation: 'Usar mi ubicación actual como casa',
      updateLocation: 'Actualizar ubicación de casa',
      locationSaved: (lat, lng) => `Casa guardada (${lat}, ${lng})`,
      locationNotSet: 'Aún no guardaste la ubicación de tu casa',
      radiusLabel: (meters) => `Radio de aviso: ${meters} m`,
      simulateExit: 'Simular salida de casa',
      simulateEnter: 'Simular llegada a casa',
      simulateHint:
        'Funciona en segundo plano en compilaciones nativas. Usa estos botones para probar al instante en Expo Go o web.',
      lastRadarEvent: (kind, time, outcome) =>
        `Último evento (${time}): ${kind === 'exit' ? 'Salida de casa' : 'Regreso a casa'} — ${outcome}`,
      outcomeReminded: 'Recordatorio enviado',
      outcomeReassured: 'Confirmación de calma enviada',
      outcomeReset: 'Lista reiniciada para la próxima salida',
      locationDeniedTitle: 'Se necesita permiso de ubicación',
      locationFailedBody: 'No se pudo iniciar el seguimiento de ubicación. Revisa los servicios de ubicación e inténtalo de nuevo.',
      radarOffTitle: 'El Radar de casa está apagado',
      radarOffBody: 'El seguimiento no está activo. Permite la ubicación en segundo plano y vuelve a encender el radar.',
      locationDeniedBody:
        'Necesitamos acceso a tu ubicación para guardar la zona de tu casa y avisarte cuando salgas.',
      routinesTitle: 'Rutinas programadas',
      routinesDesc: 'Recibe un aviso local suave los días y horarios en los que sueles salir.',
      addRoutine: 'Añadir rutina',
      noRoutines: 'Todavía no tienes recordatorios programados.',
      everyDay: 'Todos los días',
      weekdaysLabel: 'Entre semana',
      weekendsLabel: 'Fines de semana',
      recentProofsTitle: 'Fotos de prueba recientes',
      recentProofsDesc: 'Acceso rápido a tus últimas fotos de cocina, puerta y controles clave.',
      noProofs:
        'Aún no guardaste fotos de prueba. Toca el ícono de cámara en cualquier control de Inicio para añadir una.',
      bannerDismiss: 'Entendido',
      notifDeniedTitle: 'Se necesita permiso de notificaciones',
      notifDeniedBody:
        'Permite las notificaciones en los ajustes del dispositivo para recibir avisos antes de salir.',
      segWidget: 'Widget',
      segAuto: 'Automatización',
      segWeatherProof: 'Clima y Fotos',
      testToolsToggle: 'Herramientas de prueba',
    },
    profile: {
      title: 'Perfil',
      subtitle: 'Tus estadísticas de calma, apariencia y privacidad local.',
      statsTitle: 'Tus estadísticas de calma',
      statDepartures: 'Salidas tranquilas',
      statChecks: 'Controles totales',
      statStreak: 'Racha de días',
      statPhotos: 'Fotos de prueba',
      streakUnit: 'días',
      appearanceSection: 'Apariencia e idioma',
      themeLabel: 'Tema',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      themeSystem: 'Sistema',
      languageLabel: 'Idioma de la app',
      toneSection: 'Tono de avisos y mensajes',
      toneCalm: 'Sereno y suave',
      toneCalmShort: 'Sereno',
      toneCalmDesc: 'Mensajes breves, cálidos y tranquilizadores.',
      toneFriendly: 'Cercano y con humor',
      toneFriendlyShort: 'Divertido',
      toneFriendlyDesc: 'Frases frescas del día a día bajo cada control y en tus avisos.',
      toneTroll: 'Modo picante y bromista',
      toneTrollShort: 'Modo Troll',
      toneTrollDesc: 'Empujones ingeniosos con clima en vivo, estilo “lleva paraguas si no quieres volver calado”.',
      soundSection: 'Sonido de aviso (Toca para escuchar)',
      soundSectionHint: 'Toca cualquier sonido para probarlo al instante y usarlo en tus recordatorios.',
      itemCheckSoundsLabel: 'Efectos inteligentes al marcar controles',
      itemCheckSoundsDesc: 'Reproduce chispa de cocina, viento frío, pitido de coche, pastillero, interruptor y cerradura.',
      privacySection: 'Privacidad y limpieza de fotos',
      photoRetentionLabel: 'Conservar fotos de prueba durante',
      retention7: '7 días',
      retention30: '30 días',
      retentionNever: 'Siempre',
      localOnlyBadge: '100% en tu dispositivo',
      localOnlyDesc:
        'Tus registros y fotos se guardan en este dispositivo. Tú decides con quién compartir la copia de seguridad.',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'Escribe tu nombre (opcional)',
      saveName: 'Guardar',
      replayOnboarding: 'Ver de nuevo el recorrido inicial',
      clearHistory: 'Borrar historial y fotos de prueba',
      clearHistoryConfirmTitle: '¿Borrar todo el historial?',
      clearHistoryConfirmBody:
        'Se eliminarán de forma permanente todas tus salidas registradas y fotos de prueba. Tus listas seguirán intactas.',
      confirmDelete: 'Sí, borrar todo',
      cancel: 'Cancelar',
      footerNote: '¿Todo listo? v1.0 • Menos dudas, más vida ♡',
    },
    modals: {
      newItemTitle: 'Nuevo control',
      editItemTitle: 'Editar control',
      itemTitleLabel: 'Pregunta de control',
      itemTitlePlaceholder: 'Ej. ¿Desenchufaste la plancha?',
      itemSubtitleLabel: 'Nota breve de calma',
      itemSubtitlePlaceholder: 'Ej. Un vistazo rápido para una casa segura.',
      itemPastLabel: 'Texto en el historial',
      itemPastPlaceholder: 'Ej. Plancha desenchufada',
      criticalToggle: 'Control crítico (destacar foto de prueba)',
      criticalToggleDesc: 'Resalta el acceso rápido a la cámara en este control.',
      iconLabel: 'Elegir ícono',
      save: 'Guardar',
      delete: 'Eliminar',
      cancel: 'Cancelar',
      scenariosTitle: 'Escenarios de salida',
      newScenarioPlaceholder: 'Nombre del escenario (ej. Gimnasio, Escapada)',
      addScenario: 'Añadir escenario',
      activeTag: 'Activo',
      builtInTag: 'Base',
      newRoutineTitle: 'Nueva rutina de aviso',
      routineLabelInput: 'Título del aviso',
      routineLabelPlaceholder: 'Ej. Salida al trabajo',
      routineTimeLabel: 'Hora',
      routineDaysLabel: 'Días',
      routineScenarioLabel: 'Escenario vinculado',
      photoProofTitle: 'Foto de prueba',
      close: 'Cerrar',
    },
    weather: {
      smartTag: 'Clima inteligente',
      cardTitle: 'Sugerencias según el clima',
      cardSubtitle: 'Piensa por ti antes de salir (Open-Meteo)',
      cardDesc:
        'Consulta lluvia, bajón térmico nocturno, viento y sol en tu zona para sumar tarjetas útiles automáticamente. Gratis y sin clave API.',
      eveningTemp: (temp) => `Noche ${temp}°C`,
      rainChance: (pct) => `Lluvia ${pct}%`,
      refreshBtn: 'Actualizar pronóstico',
      refreshing: 'Actualizando...',
      calmDayHint: 'Día tranquilo hoy — no hacen falta avisos extra por el clima.',
      simulatedBadge: 'Modo prueba',
      liveBadge: 'En vivo • Open-Meteo',
      testLabel: 'Prueba las tarjetas del clima al instante:',
      simRain: '🌧️ Lluvia',
      simCold: '🧥 8°C noche',
      simWind: '💨 Viento',
      simSun: '☀️ Sol fuerte',
      simFreeze: '🥶 Helada',
      simStorm: '⛈️ Tormenta',
      simTempSwing: '🧅 Cambio térmico',
      simPollen: '🌾 Polen / Polvo',
      badgeLabel: 'Clima',
      backToLive: 'Volver a en vivo',
      dismissSuggestion: 'Ocultar hoy',
      restoreDismissed: 'Mostrar sugerencias ocultas',
    },
    smartAlerts: {
      cardTitle: 'Alertas inteligentes en vivo',
      cardSubtitle: 'Batería, atardecer, modo domingo, fin de mes y dónde estacionaste',
      badgeLabel: 'Smart',
      liveOnPhone: 'En vivo en tu teléfono',
      activeUnit: 'activas',
      calmHint: 'Todo tranquilo ahora — cuando se active una señal en vivo, aparecerá aquí sola.',
      previewToggle: 'Probar disparadores en vivo',
      simBattery: '🔋 Batería baja',
      simSunset: '🌆 Atardecer',
      simSunday: '📅 Domingo noche',
      simMonthEnd: '💸 Fin de mes',
      simLateNight: '🌙 Noche tardía',
      simStaleParking: '🅿️ Auto estacionado',
      simTomorrowRain: '🥾 Lluvia mañana',
      moreAlertsBtn: (count) =>
        `+${count} ${count === 1 ? 'alerta en vivo más' : 'alertas en vivo más'}`,
      hideExtraBtn: 'Ocultar alertas extra',
    },
    backup: {
      sectionTitle: 'COPIA DE SEGURIDAD LOCAL',
      desc: 'Exporta todos tus escenarios, controles propios y tu historial de calma en JSON, o restáuralo en otro dispositivo.',
      exportBtn: 'Exportar copia',
      importBtn: 'Restaurar copia',
      exportModalTitle: 'Datos de respaldo (JSON)',
      copyBtn: 'Copiar',
      copiedMsg: 'Copia guardada en el portapapeles ✓',
      shareBtn: 'Compartir / Guardar',
      importModalTitle: 'Restaurar desde copia',
      importPlaceholder: 'Pega aquí el texto JSON que exportaste antes...',
      restoreBtn: 'Restaurar',
      restoreSuccess: (scenarios, sessions) =>
        `Se restauraron ${scenarios} escenarios y ${sessions} registros ✓`,
      errorEmpty: 'Primero pega el texto JSON de tu copia de seguridad.',
      errorInvalidJson: 'JSON no válido — asegúrate de haber pegado el texto completo.',
      errorInvalidSchema: 'Este archivo no es una copia de seguridad válida de «¿Todo listo?».',
    },
    widget: {
      cardTitle: 'Widget de bloqueo e inicio',
      cardSubtitle: 'Tranquilidad en medio segundo sin abrir la app',
      badgeNative: 'Nativo activo',
      badgeLivePreview: 'Vista previa',
      tabLockScreen: 'Pantalla de bloqueo',
      tabHomeScreen: 'Pantalla de inicio',
      instantReliefTitle: 'Calma de un solo vistazo',
      instantReliefDesc:
        'Apenas completas tu lista antes de salir, tus widgets de bloqueo e inicio se actualizan solos con la hora exacta.',
      showWeatherLabel: 'Mostrar aviso de clima en el widget',
      showWeatherDesc: 'Añade lluvia o fresco nocturno en una línea compacta.',
      syncNow: 'Actualizar widget ahora',
      lastSynced: (time) => `Última sincronización: ${time}`,
      setupHint:
        'En compilaciones nativas de Expo Development/Production, añade «¿Todo listo?» desde la galería de widgets de iOS o Android.',
      syncedBannerTitle: 'Widget actualizado ✓',
      syncedBannerBody: 'Tus widgets ya reflejan tu último estado de revisión.',
    },
    optionalChecks: {
      buttonLabel: 'Personalizar',
      modalTitle: 'Personalizar lista',
      modalSubtitle: (scenarioName) =>
        `Activa o desactiva controles base u opcionales para «${scenarioName}», o crea los tuyos propios.`,
      activeCount: (count) => (count === 1 ? '1 activo' : `${count} activos`),
      catAll: 'Todos',
      catDefaults: '📌 Base',
      catSelfCare: '💧 Cuidado personal',
      catPersonalPrep: '🌸 Arreglo y toque final',
      catPetsPlants: '🐾 Mascotas y plantas',
      catHomeSafety: '🔒 Seguridad en casa',
      catHomeCare: '🏠 Orden del hogar',
      catBagPrep: '🎒 Mochila y bolso',
      catTransport: '🚗 Transporte y coche',
      catSocialEtiquette: '🌍 Ciudad y etiqueta',
      catTravelOutdoors: '🏕️ Viaje y aire libre',
      catSpecialEvents: '🎉 Días especiales',
      catNight: '🌙 Noche',
      catSportFamily: '🏋️ Deporte y familia',
      catCustom: '✨ Los míos',
      customInputPlaceholder: 'Crea tu propio control (ej. ¿Llevas líquido de lentillas?)',
      customAddBtn: 'Añadir y activar',
      customEmpty: 'Aún no tienes controles propios. Crea uno arriba para encenderlo o apagarlo cuando quieras.',
      customBadge: 'Tuyo',
      criticalOn: 'CRÍTICO',
      criticalOff: 'Marcar crítico',
      searchPlaceholder: 'Buscar controles (calefacción, llaves, paquete, alarma...)',
      searchResultsCount: (count) =>
        count === 1 ? '1 resultado' : `${count} resultados`,
      searchAllCategories: 'Buscando en todas las categorías',
      searchClear: 'Limpiar',
      searchEmptyTitle: (query) => `No encontramos un control listo para «${query}».`,
      searchAddCustomBtn: (query) => `Crear y activar «${query}» como control propio`,
      doneBtn: 'Listo',
    },
    troll: {
      cardTitle: 'Avisos bromistas y con clima',
      cardSubtitle: 'Te da un toque gracioso si hoy no entraste',
      cardDesc:
        'Si hoy no revisaste tu lista y afuera hay lluvia, frío o viento, te manda un recordatorio con humor distinto cada vez. Al revisar, descansa hasta mañana.',
      statusCheckedToday: (time) => `Ya revisaste hoy ✓ Próximo aviso mañana a las ${time}`,
      statusWaitingToday: (time, weatherLabel) =>
        `Sin revisar hoy • ${time} (${weatherLabel})`,
      statusTomorrow: (time) => `Próximo toque bromista: mañana a las ${time}`,
      timeLabel: 'Hora del aviso',
      testRandomBtn: 'Probar aviso bromista al azar',
      ctxRain: '🌧️ Lluvia',
      ctxCold: '🧥 Frío',
      ctxWind: '💨 Viento',
      ctxSun: '☀️ Sol',
      ctxGeneral: '🚪 General',
      weatherTagRain: 'Aviso de lluvia',
      weatherTagCold: 'Noche fresca',
      weatherTagWind: 'Día ventoso',
      weatherTagSun: 'Sol fuerte',
      weatherTagGeneral: 'Chequeo general',
    },
    weekdaysShort: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
  },

  scenarios: {
    'daily-departure': 'Diario',
    'work-school': 'Trabajo / Clases',
    'vacation-trip': 'Vacaciones',
    'before-bed': 'Noche',
    'intl-flight': 'Vuelo / Extranjero',
    'visiting-nightout': 'Visita / Salida',
    'bike-outdoor': 'Bici / Aire libre',
    'beach-summer': 'Playa / Verano',
    'special-event': 'Evento especial',
    'exam-official': 'Examen / Trámite',
    'hospital-doctor': 'Médico / Hospital',
    'hosting-guests': 'Visitas en casa',
    'road-trip': 'Viaje por carretera',
  },

  hiddenItemIds: ['opt-clean-socks', 'visit-socks', 'opt-holiday-cash-treats'],

  items: {
    'door-lock': {
      title: '¿Cerraste la puerta con llave?',
      subtitle: 'La tranquilidad en casa empieza aquí.',
      pastLabel: 'Puerta cerrada con llave',
      jokes: [
        'Devolverse desde el ascensor no cuenta como ejercicio diario.',
        'Márcalo ahora y ahórrate probar el picaporte tres veces más.',
        'Tu cerebro te hará un interrogatorio a dos cuadras si no das el toque.',
      ],
    },
    'ac-off': {
      title: '¿Apagaste el aire acondicionado?',
      subtitle: 'Tu bolsillo y el planeta te lo agradecen.',
      pastLabel: 'Aire acondicionado apagado',
      jokes: [
        'El sofá vacío no necesita clima VIP de 21°C mientras no estás.',
        'Que el recibo de la luz a fin de mes no parezca factura de fábrica.',
        'Apágalo y dale un respiro al contador mientras sales.',
      ],
    },
    'stove-off': {
      title: '¿Revisaste la cocina / estufa?',
      subtitle: 'Casa segura, mente tranquila.',
      pastLabel: 'Cocina / estufa revisada',
      jokes: [
        'Mejor ver a los bomberos solo en series y documentales.',
        'Mira los mandos con tus propios ojos: es lo único que convence a tu mente.',
        'Saca una foto rápida para que tu cerebro no invente incendios en la calle.',
      ],
    },
    'keys-taken': {
      title: '¿Llevas las llaves encima?',
      subtitle: '¡Que no te quedes fuera de casa!',
      pastLabel: 'Llaves conmigo',
      jokes: [
        'Comprueba el bolsillo si no quieres invitar al cerrajero a las 2 de la madrugada.',
        'Nada hace que una puerta parezca tan gruesa como cerrar de golpe con las llaves puestas por dentro.',
        'Con lo que cobra el cerrajero te tomas cuatro buenos cafés.',
      ],
    },
    'wallet-taken': {
      title: '¿Llevas la cartera / billetera?',
      subtitle: 'Que nada frene tus planes hoy.',
      pastLabel: 'Cartera conmigo',
      jokes: [
        'Evita ese silencio incómodo en caja cuando descubres que la tarjeta se quedó en la mesa.',
        'Lavar platos para pagar la cuenta dejó de funcionar hace décadas.',
        'Documento, tarjeta o algo de efectivo: que al menos uno venga contigo.',
      ],
    },
    'phone-taken': {
      title: '¿Llevas el teléfono?',
      subtitle: 'Siempre conectado con lo importante.',
      pastLabel: 'Teléfono conmigo',
      jokes: [
        'Estás leyendo esto en tu teléfono, pero márcalo igual y disfruta el punto gratis.',
        'Dedicado a quienes buscan el teléfono con la linterna del propio teléfono.',
        'El teléfono viene contigo — solo esperemos que no salga al 9% de batería.',
      ],
    },
    'opt-car-parked-location': {
      title: '¿Guardaste dónde estacionaste?',
      subtitle: 'Al marcarlo se guarda tu ubicación GPS exacta al instante.',
      pastLabel: 'Ubicación de estacionamiento guardada',
      jokes: [
        'Se acabó la saga “¿era planta -2 naranja o -3 azul?” — un toque guarda el GPS.',
        'Que volver al coche no se convierta en una búsqueda del tesoro.',
        'Tu yo de dentro de tres horas te va a dar un abrazo por marcar esto.',
      ],
    },
    'opt-medications': {
      title: '¿Tomaste tu medicación?',
      subtitle: 'Configura avisos por hora o diarios para no saltarte ninguna toma.',
      pastLabel: 'Medicación tomada',
      jokes: [
        'Fin del clásico misterio diario: “¿me la tomé hoy o fue ayer?”.',
        'Un sorbo de agua ahora y una duda menos dando vueltas todo el día.',
        'Márcalo al tragarla y cierra el debate mental al instante.',
      ],
    },
    'work-door': {
      title: '¿Cerraste la puerta con llave?',
      subtitle: 'Para trabajar o estudiar sin la duda en la cabeza.',
      pastLabel: 'Puerta cerrada con llave',
      jokes: [
        'No te quedes congelado en mitad de una reunión pensando en la cerradura.',
        'Un segundo aquí evita volver corriendo desde el portal y llegar tarde.',
        'Puerta cerrada, una preocupación menos robándote concentración hoy.',
      ],
    },
    'work-laptop': {
      title: '¿Portátil / laptop y cargador en la mochila?',
      subtitle: 'Energía asegurada para toda la jornada.',
      pastLabel: 'Portátil / laptop y cargador listos',
      jokes: [
        'No llegues a la oficina con la mochila ligera y el corazón encogido.',
        'Dejar el cargador en casa convierte un 8% de batería en película de suspenso.',
        'El portátil está dentro, ¿pero el cargador también vino o se quedó enchufado?',
      ],
    },
    'work-badge': {
      title: '¿Tarjeta de acceso o credencial contigo?',
      subtitle: 'Entra sin frenar en la puerta.',
      pastLabel: 'Credencial de acceso conmigo',
      jokes: [
        'Ahórrate el discurso de “de verdad trabajo aquí” en recepción.',
        'Llevar pegatina de visitante te hace sentir becario de primer día.',
        'Compruébalo ahora para no vaciar toda la mochila frente al torno.',
      ],
    },
    'work-headphones': {
      title: '¿Llevas los auriculares?',
      subtitle: 'Tu trayecto merece buena banda sonora.',
      pastLabel: 'Auriculares conmigo',
      jokes: [
        'Sálvate de escuchar los audios a todo volumen de desconocidos en el transporte.',
        'El estuche está en tu bolsillo — ¿seguro que los auriculares van dentro?',
        'Salir sin tu botón de silenciar el mundo hace el viaje el doble de largo.',
      ],
    },
    'trip-stove-plugs': {
      title: '¿Cocina, plancha y enchufes desconectados?',
      subtitle: 'El repaso más importante antes de un viaje largo.',
      pastLabel: 'Cocina y enchufes revisados',
      jokes: [
        'No arruines las fotos de vacaciones pensando en una plancha imaginaria.',
        'Deja que los electrodomésticos también se tomen unos días libres.',
        'Desenchufa ahora y disfruta el viaje sin novelas mentales.',
      ],
    },
    'trip-water': {
      title: '¿Llave de paso de agua y ventanas cerradas?',
      subtitle: 'Tu casa protegida pase lo que pase con el clima.',
      pastLabel: 'Agua y ventanas aseguradas',
      jokes: [
        'Vuelve a un salón seco, no a una piscina cubierta sorpresa.',
        'Cinco segundos hoy evitan una cascada en el techo del vecino de abajo.',
        'Llave cerrada y ventanas aseguradas: casa oficialmente en modo descanso.',
      ],
    },
    'trip-passport': {
      title: '¿Pasaporte, billetes y documento listos?',
      subtitle: 'Revisión final antes de salir de casa.',
      pastLabel: 'Documentos de viaje listos',
      jokes: [
        'Evita el drama de llegar al aeropuerto y recordar el pasaporte sobre la mesita.',
        'Tócalo con la mano — “creo que lo guardé” no sirve en el mostrador.',
        'Sin sustos en la fila de embarque: papeles revisados y a disfrutar.',
      ],
    },
    'trip-door': {
      title: '¿Puerta principal cerrada con doble vuelta?',
      subtitle: 'Viaja sin volver mentalmente a casa.',
      pastLabel: 'Puerta con doble vuelta',
      jokes: [
        'Que ninguna puerta imaginaria te persiga durante toda la escapada.',
        'Dos vueltas de llave ahora y cero sudores fríos en el taxi.',
        'Sácale foto si hace falta y deja la cerradura en paz hasta la vuelta.',
      ],
    },
    'bed-door': {
      title: '¿Puerta de entrada con llave y pestillo?',
      subtitle: 'Para dormir de un tirón.',
      pastLabel: 'Puerta nocturna cerrada',
      jokes: [
        'No te acurruques bajo las sábanas solo para levantarte a los tres minutos a comprobarlo.',
        'Un giro de llave ahora vale media hora extra de sueño tranquilo.',
        'Cierra el debate con la puerta antes de apagar la luz.',
      ],
    },
    'bed-stove': {
      title: '¿Cocina y horno completamente apagados?',
      subtitle: 'La cocina en calma total para la noche.',
      pastLabel: 'Cocina y horno apagados',
      jokes: [
        'Asegúrate de que no haya nada cociéndose en secreto pasada la medianoche.',
        'Mandos en cero, cocina a oscuras y cero paseos a la 1 de la mañana.',
        'Un vistazo rápido ahora y a dormir sin alertas fantasma.',
      ],
    },
    'bed-lights': {
      title: '¿Ventanas cerradas y luces extra apagadas?',
      subtitle: 'Noche silenciosa y sin consumo inútil.',
      pastLabel: 'Ventanas y luces apagadas',
      jokes: [
        'La lámpara del salón no necesita hacer guardia toda la noche.',
        'Apaga las luces olvidadas antes de que el sueño te gane la partida.',
        'Ventanas listas, casa en silencio y descanso sin interrupciones.',
      ],
    },
    'flt-passport-visa': {
      title: '¿Pasaporte, visado y tarjeta de embarque listos?',
      subtitle: 'Cero carreras de infarto en el aeropuerto.',
      pastLabel: 'Pasaporte y embarque listos',
      jokes: [
        'Mantén las pulsaciones normales al llegar al mostrador de facturación.',
        'Comprueba la vigencia y el pasaporte ahora, no frente a la puerta de embarque.',
        'Todo en la mano para pasar el control como un viajero experto.',
      ],
    },
    'flt-adapter-powerbank': {
      title: '¿Adaptador y batería externa en el equipaje de mano?',
      subtitle: 'La batería externa va siempre en cabina, nunca facturada.',
      pastLabel: 'Adaptador y batería en mano',
      jokes: [
        'Mete la batería en la maleta facturada si quieres oír tu nombre por megafonía.',
        'Llegar a otro país con enchufe incompatible es el primer jefe final del viaje.',
        'Batería en cabina y adaptador localizado: aterrizaje sin dramas.',
      ],
    },
    'flt-currency-cards': {
      title: '¿Tarjetas de viaje y algo de efectivo en divisa?',
      subtitle: 'Un salvavidas si el taxi del aeropuerto solo acepta efectivo.',
      pastLabel: 'Tarjetas y divisa listos',
      jokes: [
        'Evita el temido pitido de “tarjeta rechazada” a miles de kilómetros.',
        'Un poco de efectivo te rescata de cualquier terminal sin señal.',
        'Revisa límites y pagos internacionales antes de despegar.',
      ],
    },
    'flt-headphones': {
      title: '¿Auriculares y básicos de comodidad para el vuelo?',
      subtitle: 'Tus mejores aliados a diez mil metros.',
      pastLabel: 'Kit de vuelo listo',
      jokes: [
        'Ahórrale a tus oídos cuatro horas de concierto de turbina.',
        'Auriculares, agua y algo de abrigo: la cabina siempre enfría de golpe.',
        'Con buena música o podcast, hasta el asiento del medio se lleva mejor.',
      ],
    },
    'flt-home-lock': {
      title: '¿Enchufes, llave de agua y puerta con doble llave?',
      subtitle: 'Despega sabiendo que tu casa quedó impecable.',
      pastLabel: 'Casa sellada antes del vuelo',
      jokes: [
        'En pleno vuelo es el peor momento posible para dudar de la cocina.',
        'Sella la casa ahora y deja el estrés en tierra firme.',
        'Foto de prueba y a disfrutar las nubes sin sobresaltos.',
      ],
    },
    'visit-socks': {
      title: '¿Calcetines limpios y sin agujeros?',
      subtitle: 'Sin sorpresas si toca quitarse los zapatos.',
      pastLabel: 'Calcetines revisados',
      jokes: [
        'Adiós al susto clásico de descubrir un dedo asomando justo en la entrada.',
        'Emparejados y en buen estado: cero sudores fríos al descalzarse.',
        'Una mirada rápida ahora ahorra acrobacias para esconder el pie.',
      ],
    },
    'visit-perfume': {
      title: '¿Perfume y vistazo rápido al espejo?',
      subtitle: 'Buen aroma y buena pinta en diez segundos.',
      pastLabel: 'Arreglo personal listo',
      jokes: [
        'Oliendo bien y con el cuello en su sitio — listo para triunfar.',
        'Un toque justo de perfume: que te recuerden por simpático, no por marear el ascensor.',
        'Último vistazo al espejo y a disfrutar la salida.',
      ],
    },
    'visit-gift-keys': {
      title: '¿Detalle para los anfitriones y tus llaves en mano?',
      subtitle: 'Llegas con buena mano y vuelves sin quedarte fuera.',
      pastLabel: 'Detalle y llaves conmigo',
      jokes: [
        'Que el postre no se quede en tu encimera ni las llaves dentro de tu casa.',
        'Llegar con el detalle en la mano siempre suma puntos nada más abrir la puerta.',
        'Y recuerda tus llaves para no negociar con el cerrajero a la vuelta.',
      ],
    },
    'visit-message': {
      title: '¿Mandaste el mensajito de “ya salgo”?',
      subtitle: 'Un toque rápido para que nadie se preocupe.',
      pastLabel: 'Mensaje de salida enviado',
      jokes: [
        'Un mensaje corto ahora evita cinco llamadas de “¿ya vienes?”.',
        'Avisa antes de salir y llega tranquilo sin mirar el reloj.',
        'Un toque y todos relajados esperando tu llegada.',
      ],
    },
    'bike-gear': {
      title: '¿Casco, candado y luces de bici listos?',
      subtitle: 'Pedalea seguro y aparca sin preocupaciones.',
      pastLabel: 'Equipo de bici listo',
      jokes: [
        'Casco abrochado, luces cargadas y candado firme — a rodar.',
        'Una bici sin candado cambia de dueño más rápido que un parpadeo.',
        'Que te vean bien en la calle y que tu bici te espere donde la dejaste.',
      ],
    },
    'bike-water': {
      title: '¿Botella de agua, camiseta extra y protector solar?',
      subtitle: 'Hidratado y protegido durante toda la ruta.',
      pastLabel: 'Agua y protección listos',
      jokes: [
        'Quedarse sin agua a mitad de una cuesta es una experiencia que no hace falta repetir.',
        'El sol en bici engaña por el viento hasta que vuelves rojo como un tomate.',
        'Agua llena y crema puesta: ruta disfrutada de principio a fin.',
      ],
    },
    'bike-firstaid': {
      title: '¿Tiritas / curitas y batería del teléfono al día?',
      subtitle: 'Preparado para cualquier imprevisto en el camino.',
      pastLabel: 'Botiquín mini y batería listos',
      jokes: [
        'Dos tiritas no pesan nada hasta que el camino se pone creativo.',
        'Con batería suficiente el mapa vuelve contigo hasta la puerta de casa.',
        'Pequeño repaso ahora, cero contratiempos lejos de casa.',
      ],
    },
    'bike-door': {
      title: '¿Casa cerrada y llaves en bolsillo con cremallera?',
      subtitle: 'Nada peor que volver sudado y sin llaves.',
      pastLabel: 'Puerta y llaves aseguradas',
      jokes: [
        'Quedarte fuera de casa sudado tras pedalear es un deporte extremo innecesario.',
        'Bolsillo con cremallera cerrado: tus llaves no se bajan de la bici antes que tú.',
        'Comprueba el cierre ahora y pedalea con la mente despejada.',
      ],
    },
    'beach-towel-swim': {
      title: '¿Toalla, bañador y chanclas en la bolsa?',
      subtitle: 'Evita el clásico momento de secarte al viento.',
      pastLabel: 'Básicos de playa listos',
      jokes: [
        'Llegar a la playa sin toalla convierte el día en supervivencia improvisada.',
        'Las chanclas salvan tus pies de la arena a temperatura de sartén.',
        'Todo dentro de la bolsa para tirarte al agua nada más llegar.',
      ],
    },
    'beach-spf-hat': {
      title: '¿Protector solar, gafas de sol y gorra?',
      subtitle: 'Disfruta el sol sin acabado de langosta.',
      pastLabel: 'Protección solar lista',
      jokes: [
        'Lleva protector si no quieres brillar en rojo neón esta noche.',
        'Las gafas evitan que salgas entrecerrando los ojos en todas las fotos.',
        'Tu piel del día siguiente te lo va a agradecer muchísimo.',
      ],
    },
    'beach-bug-pouch': {
      title: '¿Repelente y funda impermeable para el teléfono?',
      subtitle: 'Teléfono libre de arena, tarde libre de picaduras.',
      pastLabel: 'Funda y repelente listos',
      jokes: [
        'Mantén la arena de playa muy lejos del puerto de carga.',
        'Al caer la tarde los mosquitos no negocian: lleva repelente.',
        'Teléfono seco y tú sin rascarte toda la noche.',
      ],
    },
    'beach-faucet-door': {
      title: '¿Grifo exterior, aire y puerta de casa cerrados?',
      subtitle: 'Báñate tranquilo sabiendo que casa quedó sellada.',
      pastLabel: 'Casa cerrada antes de la playa',
      jokes: [
        'No flotes en el mar preguntándote si dejaste el aire a tope.',
        'Grifo cerrado y puerta con llave: modo verano activado al 100%.',
        'Revisa en cinco segundos y desconecta de verdad.',
      ],
    },
    'evt-gift-envelope': {
      title: '¿Sobre, regalo o detalle bien guardado?',
      subtitle: 'Adiós al sudor frío justo en la entrada del evento.',
      pastLabel: 'Regalo o sobre guardado',
      jokes: [
        'Descubrir en la puerta del salón que el sobre sigue en tu mesa quita años de vida.',
        'Tócalo en el bolso o chaqueta ahora y entra con una sonrisa.',
        'Que el regalo llegue al evento contigo y no se quede mirando la tele en casa.',
      ],
    },
    'evt-gift-tag': {
      title: '¿Quitaste la etiqueta de precio y firmaste la tarjeta?',
      subtitle: 'Dejar el precio puesto se convierte en leyenda familiar.',
      pastLabel: 'Etiqueta y tarjeta revisadas',
      jokes: [
        'Dejar la etiqueta de precio convierte un gran regalo en meme del grupo de WhatsApp.',
        'Firma la tarjeta ahora para no garabatear sobre el capó del coche.',
        'Detalle pulido al milímetro: presentación de diez.',
      ],
    },
    'evt-ticket-qr': {
      title: '¿Entrada / código QR guardado y batería suficiente?',
      subtitle: 'Haz captura del QR ahora: en la puerta nunca hay cobertura.',
      pastLabel: 'Entrada y QR listos',
      jokes: [
        'La señal del teléfono siempre muere justo delante del lector de entradas.',
        'Captura de pantalla hecha = entras sin bloquear a toda la fila.',
        'Batería lista para que no se apague el teléfono justo al escanear.',
      ],
    },
    'evt-spare-shoes': {
      title: '¿Calzado cómodo de repuesto en el coche o bolso?',
      subtitle: 'A las dos horas de fiesta te vas a aplaudir.',
      pastLabel: 'Calzado cómodo de repuesto listo',
      jokes: [
        'Encontrar unos zapatos cómodos en el maletero a medianoche se siente como ganar un premio.',
        'Tus pies tienen fecha límite con el calzado elegante: ten plan B.',
        'Baila hasta el cierre sin caminar como pingüino al volver.',
      ],
    },
    'evt-stain-kit': {
      title: '¿Toallita quitamanchas e imperdible de emergencia?',
      subtitle: 'Cero pánico si una salsa decide saludar tu ropa.',
      pastLabel: 'Kit quitamanchas listo',
      jokes: [
        'La ropa clara atrae las salsas con fuerza magnética — ve preparado.',
        'Un imperdible mínimo salva un dobladillo o botón rebelde en diez segundos.',
        'Pequeño seguro de vida en el bolso para disfrutar sin rigidez.',
      ],
    },
    'evt-outfit-ironed': {
      title: '¿Ropa planchada, cremalleras y accesorios listos?',
      subtitle: 'Chequeo de puerta para salir impecable de pies a cabeza.',
      pastLabel: 'Conjunto revisado',
      jokes: [
        'Sin cuellos doblados ni botones rebeldes en las fotos del evento.',
        'Un giro rápido ante el espejo ahorra sorpresas bajo las luces.',
        'Todo en su sitio — hoy sales listo para la foto.',
      ],
    },
    'exm-entry-id': {
      title: '¿Comprobante de examen / cita y documento con foto?',
      subtitle: 'Lo primero que te pedirán en la puerta.',
      pastLabel: 'Comprobante y documento listos',
      jokes: [
        'Llegar a un examen sin documento de identidad es pesadilla recurrente.',
        'Comprueba que está en la carpeta ahora y ahorra taquicardias en la entrada.',
        'Papel impreso y documento en mano: paso libre sin discusiones.',
      ],
    },
    'exm-docs-photo': {
      title: '¿Fotos de carné, copias y formularios firmados?',
      subtitle: 'Vence al temido “le falta una fotocopia” de ventanilla.',
      pastLabel: 'Documentación oficial lista',
      jokes: [
        'En cualquier oficina pública siempre falta exactamente la copia que dejaste en casa.',
        'Carpeta completa y firmada: hoy sales de la ventanilla a la primera.',
        'Revisa las firmas una vez más para no repetir la fila otro día.',
      ],
    },
    'exm-pens': {
      title: '¿Lápices, goma y bolígrafo azul o negro listos?',
      subtitle: 'Nunca más pidas un bolígrafo prestado en el escritorio.',
      pastLabel: 'Material de escritura listo',
      jokes: [
        'Lleva dos bolígrafos: el primero siempre elige ese día para quedarse sin tinta.',
        'Nada como sentarte, sacar tu estuche y empezar sin mirar alrededor.',
        'Lápiz, goma y bolígrafo listos para responder sin distracciones.',
      ],
    },
    'exm-no-metal': {
      title: '¿Quitaste reloj, objetos metálicos o no permitidos?',
      subtitle: 'Evita correr buscando dónde dejar cosas fuera del aula.',
      pastLabel: 'Objetos no permitidos retirados',
      jokes: [
        'Ahórrate buscar taquilla a tres minutos de que cierren la puerta.',
        'Bolsillos ligeros, mente enfocada y cero discusiones en el acceso.',
        'Déjalo en casa o guardado con tiempo y entra tranquilo.',
      ],
    },
    'exm-phone-silent': {
      title: '¿Teléfono en silencio total y alarmas apagadas?',
      subtitle: 'Que ningún timbre rompa el silencio de la sala.',
      pastLabel: 'Teléfono en silencio total',
      jokes: [
        'Que te suene el teléfono en una sala en silencio absoluto te envejece cinco años.',
        'Revisa también las alarmas: el modo silencio no siempre las perdona.',
        'Cero vibraciones sospechosas en medio del momento más serio.',
      ],
    },
    'exm-slides-backup': {
      title: '¿CV impreso o copia sin conexión de tu presentación?',
      subtitle: 'El Wi-Fi de las salas siempre falla justo cuando te toca hablar.',
      pastLabel: 'Copia sin conexión lista',
      jokes: [
        'El Wi-Fi de la sala tiene radar para caerse justo cuando abres tu diapositiva.',
        'Un PDF descargado o USB de respaldo te hace parecer alguien que domina el universo.',
        'Plan B guardado: cero pantallas girando cargando mientras todos miran.',
      ],
    },
    'doc-fasting': {
      title: '¿Ayuno respetado? (Análisis / horario de medicación)',
      subtitle: 'Que un sorbo de café en piloto automático no arruine la cita.',
      pastLabel: 'Ayuno confirmado',
      jokes: [
        'No dejes que un café distraído te obligue a reprogramar el análisis.',
        'Un poquito de paciencia más y luego te mereces un buen desayuno.',
        'Ayuno al pie de la letra: hoy terminas los análisis sin repetir.',
      ],
    },
    'doc-results-id': {
      title: '¿Estudios anteriores, recetas y tarjeta sanitaria / seguro?',
      subtitle: 'Ten cada informe a mano en cuanto pregunte el médico.',
      pastLabel: 'Informes y tarjeta listos',
      jokes: [
        'Saca los análisis anteriores al segundo en vez de bucear en cinco apps distintas.',
        'Tarjeta, documento y recetas juntos para entrar sin retrasos.',
        'Consulta más rápida y clara cuando todo está en la misma carpeta.',
      ],
    },
    'doc-meds-allergy': {
      title: '¿Lista de medicación actual y alergias anotada?',
      subtitle: 'Para no improvisar nombres dentro de la consulta.',
      pastLabel: 'Lista de medicación y alergias lista',
      jokes: [
        'Evita describir “esa pastillita azul ovalada que tomo por la noche”.',
        'Anotarlo en el teléfono ahorra lagunas mentales justo frente al doctor.',
        'Dosis y alergias claras para una consulta sin olvidos.',
      ],
    },
    'doc-appointment': {
      title: '¿Hora de cita, edificio / planta y estacionamiento revisados?',
      subtitle: 'Llega sereno en lugar de correr por pasillos de hospital.',
      pastLabel: 'Detalles de la cita revisados',
      jokes: [
        'Evita correr entre el pabellón A y el ala C buscando el consultorio.',
        'Sal con cinco minutos de margen: estacionar cerca de hospitales es deporte olímpico.',
        'Dirección y planta claros antes de arrancar.',
      ],
    },
    'hst-bathroom': {
      title: '¿Toalla limpia, jabón, papel y papelera listos en el baño?',
      subtitle: 'La legendaria inspección de cinco minutos antes de recibir visitas.',
      pastLabel: 'Baño de visitas listo',
      jokes: [
        'El control de calidad más famoso del planeta cinco minutos antes del timbre.',
        'Rollo de repuesto a la vista: un gesto silencioso que tus visitas agradecen.',
        'Toalla fresca y jabón lleno — anfitrión de cinco estrellas.',
      ],
    },
    'hst-drinks-tea': {
      title: '¿Bebidas frías, hielo y café o té preparados?',
      subtitle: 'Cero pánico de “¡no metí las bebidas a enfriar!” al sonar el timbre.',
      pastLabel: 'Bebidas y picoteo listos',
      jokes: [
        'Acaba antes de tiempo con el drama de las bebidas tibias justo al abrir la puerta.',
        'Hielo listo y café a mano: conversación fluida desde el primer minuto.',
        'Tu yo anfitrión se merece disfrutar la visita, no correr a la cocina.',
      ],
    },
    'hst-entry-slippers': {
      title: '¿Entrada despejada y perchas libres para abrigos?',
      subtitle: 'Una bienvenida cálida y sin obstáculos nada más abrir.',
      pastLabel: 'Entrada despejada y lista',
      jokes: [
        'Recibe a tus visitas con un pasillo libre, no con una pista de obstáculos.',
        'Dos perchas vacías evitan la montaña de abrigos sobre la cama.',
        'Primera impresión relajada desde el primer paso.',
      ],
    },
    'hst-wifi-scent': {
      title: '¿Temperatura agradable, casa ventilada y clave Wi-Fi a mano?',
      subtitle: 'Para no gatear detrás del router leyendo 16 caracteres.',
      pastLabel: 'Ambiente y Wi-Fi listos',
      jokes: [
        'Se acabó agacharse detrás del mueble con linterna para dictar la clave del Wi-Fi.',
        'Buen ambiente, aire fresco y clave a un toque: visitas felices.',
        'Casa cómoda y lista para pasar un buen rato.',
      ],
    },
    'rdt-hgs-tires': {
      title: '¿Telepeaje / TAG, presión de ruedas y limpiaparabrisas listos?',
      subtitle: 'Sin sustos en el peaje ni parabrisas borroso en carretera.',
      pastLabel: 'Telepeaje / TAG, ruedas y limpiaparabrisas revisados',
      jokes: [
        'Evita la luz roja en la barrera del peaje y el concierto de bocinas detrás.',
        'Ruedas con buena presión gastan menos y viajan mucho más suaves.',
        'Nada como descubrir sin líquido limpiaparabrisas justo detrás de un camión.',
      ],
    },
    'rdt-emergency-kit': {
      title: '¿Botiquín, triángulos / baliza y rueda de repuesto listos?',
      subtitle: 'Ojalá no los uses nunca, pero qué alivio llevarlos.',
      pastLabel: 'Kit de emergencia del coche revisado',
      jokes: [
        'Ojalá sigan sin estrenar al volver, pero qué paz saberlos en el maletero.',
        'Comprueba que la rueda de repuesto tenga aire y no sea solo decoración.',
        'Cinco segundos mirando el maletero valen oro en carretera.',
      ],
    },
    'rdt-car-tech': {
      title: '¿Cargador de coche, soporte para teléfono y gafas de sol?',
      subtitle: 'GPS con batería y vista descansada en ruta.',
      pastLabel: 'Accesorios del coche listos',
      jokes: [
        'Ver morir el GPS al 6% en una salida desconocida es deporte de alto riesgo.',
        'El sol de frente a media tarde no perdona: gafas de sol a mano.',
        'Teléfono sujeto y cargando para mantener los ojos en la carretera.',
      ],
    },
    'rdt-offline-maps': {
      title: '¿Mapas sin conexión y lista de música descargada?',
      subtitle: 'Que un túnel de montaña no corte ni tu ruta ni tu canción.',
      pastLabel: 'Mapas y música sin conexión listos',
      jokes: [
        'Nada corta más el ambiente que perder el mapa y la música en la misma curva.',
        'Descarga la playlist antes de salir y canta sin silencios incómodos.',
        'Sin cobertura en la sierra, pero tú con el mapa impecable.',
      ],
    },
    'rdt-road-snacks': {
      title: '¿Agua, algo para picar y toallitas húmedas a mano?',
      subtitle: 'Salvan el humor en cualquier atasco inesperado.',
      pastLabel: 'Agua y picoteo de ruta listos',
      jokes: [
        'El hambre en un atasco convierte a cualquiera en crítico de tráfico.',
        'Agua fría y unos snacks mantienen la paz dentro del habitáculo.',
        'Las toallitas húmedas en carretera resuelven el 90% de los pequeños desastres.',
      ],
    },
    'opt-brush-teeth': {
      title: '¿Te lavaste los dientes?',
      subtitle: 'Un comienzo fresco para el día.',
      pastLabel: 'Dientes cepillados',
      jokes: [
        'Evita que la gente dé un pasito discreto hacia atrás al hablar contigo.',
        'Dos minutos de cepillo, sonrisa lista para todo el día.',
        'Después del café matutino, este toque marca la diferencia.',
      ],
    },
    'opt-drink-water': {
      title: '¿Bebiste agua hoy?',
      subtitle: 'Hasta un solo vaso despierta tu energía.',
      pastLabel: 'Agua bebida',
      jokes: [
        'Siento darte la noticia, pero el café no cuenta como vaso de agua.',
        'Tu cuerpo no funciona a base de puro espresso — échale un vaso de agua.',
        'Un sorbo ahora antes de que el dolor de cabeza de la tarde pase factura.',
      ],
    },
    'opt-skincare-spf': {
      title: '¿Te pusiste protector solar o crema facial?',
      subtitle: 'Treinta segundos de cuidado solo para ti.',
      pastLabel: 'Cuidado facial aplicado',
      jokes: [
        'Los rayos UV también fichan entrada los días nublados.',
        'Tu yo de dentro de diez años te envía una carta de agradecimiento.',
        'Treinta segundos frente al espejo y sales protegido todo el día.',
      ],
    },
    'opt-breakfast-snack': {
      title: '¿Desayunaste o metiste algo para picar?',
      subtitle: 'No arranques el día con el depósito vacío.',
      pastLabel: 'Desayuno o snack listo',
      jokes: [
        'Las decisiones tomadas con hambre rara vez terminan bien.',
        'Una fruta o unas galletas en la mochila salvan cualquier mañana eterna.',
        'Sal con gasolina en el cuerpo antes de enfrentarte al mundo.',
      ],
    },
    'opt-feed-pets': {
      title: '¿Diste comida y agua fresca a tus mascotas?',
      subtitle: 'Revisa su comedero y que tengan agua limpia.',
      pastLabel: 'Mascotas atendidas',
      jokes: [
        'Tu mascota ya está mirando el plato vacío y juzgándote en silencio.',
        'Agua fresca servida: aprobación oficial del jefe de la casa.',
        'Comedero lleno para que te reciban con alegría y sin reproches.',
      ],
    },
    'opt-water-plants': {
      title: '¿Regaste las plantas?',
      subtitle: 'Tus plantas te lo agradecerán con hojas felices.',
      pastLabel: 'Plantas regadas',
      jokes: [
        'Hasta el cactus te está echando una mirada sospechosamente seca.',
        'Un chorrito hoy evita una ceremonia fúnebre en la maceta el domingo.',
        'Tus plantas no pueden mandar WhatsApp, así que te avisamos nosotros.',
      ],
    },
    'opt-pet-safety': {
      title: '¿Ventanas y balcón seguros para tu mascota?',
      subtitle: 'Asegúrate de que esté totalmente protegida dentro de casa.',
      pastLabel: 'Seguridad de mascota revisada',
      jokes: [
        'Mantén las patitas curiosas lejos de ventanas abiertas y balcones.',
        'Un vistazo rápido a las rejillas y sales con el corazón tranquilo.',
        'Casa segura para travesuras controladas mientras no estás.',
      ],
    },
    'opt-take-trash': {
      title: '¿Toca bajar / sacar la basura?',
      subtitle: 'Vuelve a una casa con olor fresco.',
      pastLabel: 'Basura sacada',
      jokes: [
        'No dejes que un aroma misterioso te dé la bienvenida al volver por la noche.',
        'Ya que sales por la puerta, aprovecha el viaje y dale salida a la bolsa.',
        'Tu yo de esta noche te va a aplaudir al entrar en la cocina.',
      ],
    },
    'opt-unplug-iron': {
      title: '¿Plancha de ropa, cafetera y pequeños aparatos desenchufados?',
      subtitle: 'Apaga la duda número uno antes de salir.',
      pastLabel: 'Pequeños aparatos desenchufados',
      jokes: [
        '“¿Desenchufé la plancha?” es la historia de terror más antigua de la humanidad.',
        'Tira del cable, míralo suelto y dale paz a tu mente todo el día.',
        'Saca una foto al enchufe libre si quieres cerrar el caso para siempre.',
      ],
    },
    'opt-windows-balcony': {
      title: '¿Cerraste bien ventanas y puerta del balcón?',
      subtitle: 'Tranquilidad total frente a lluvia o rachas de viento.',
      pastLabel: 'Ventanas y balcón cerrados',
      jokes: [
        'Evita el charco sorpresa en el salón si decide llover a media tarde.',
        'Con la ventana entornada, las cortinas montan su propia fiesta en casa.',
        'Un giro de manilla y te olvidas del cielo durante todo el día.',
      ],
    },
    'opt-appliances-off': {
      title: '¿Revisaste lavadora y lavavajillas?',
      subtitle: 'Cero sorpresas de agua o electricidad en tu ausencia.',
      pastLabel: 'Lavadora y lavavajillas revisados',
      jokes: [
        'Asegúrate de que la lavadora no salga a bailar por el baño en el centrifugado.',
        'Un ojo rápido antes de salir evita inundaciones de película.',
        'Todo en orden para volver sin sustos en la cocina.',
      ],
    },
    'opt-powerbank-cable': {
      title: '¿Cargador o batería externa en la mochila?',
      subtitle: 'Evita el modo supervivencia al 3% de batería en la calle.',
      pastLabel: 'Cargador / batería externa listos',
      jokes: [
        'Nada une tanto a la humanidad como bajar el brillo al mínimo al 4% de batería.',
        'Un cable en la mochila te rescata de mil apuros inesperados.',
        'Lleva batería extra y olvídate de buscar enchufes en cafeterías.',
      ],
    },
    'opt-headphones': {
      title: '¿Llevas tus auriculares?',
      subtitle: 'Mejora el sonido de cualquier trayecto.',
      pastLabel: 'Auriculares conmigo',
      jokes: [
        'Evita escuchar los videos de TikTok a máximo volumen del pasajero de al lado.',
        'Comprueba que los auriculares estén dentro de su caja y no en la mesita.',
        'Tu música te acompaña — trayecto salvado.',
      ],
    },
    'opt-glasses-lens': {
      title: '¿Llevas tus lentes / gafas de sol?',
      subtitle: 'Mira el día con claridad y comodidad.',
      pastLabel: 'Lentes / gafas conmigo',
      jokes: [
        'Sin tus gafas, los carteles de la calle se convierten en arte abstracto.',
        'Mírate la cabeza antes de buscarlas por toda la casa.',
        'Estuche en mano para no entrecerrar los ojos todo el día.',
      ],
    },
    'opt-bottle-tote': {
      title: '¿Botella reutilizable o bolsa de tela contigo?',
      subtitle: 'Bueno para el planeta y para tu bolsillo.',
      pastLabel: 'Botella / bolsa conmigo',
      jokes: [
        'Salva tu cartera de pagar una botella de agua a precio de museo.',
        'Llevar tu bolsa de tela evita acumular cien bolsas de plástico en casa.',
        'Agua a mano y bolsa doblada: cero compras innecesarias hoy.',
      ],
    },
    'opt-package-return': {
      title: '¿Llevas ese paquete, devolución o algo prestado?',
      subtitle: 'Esa caja lleva mirándote desde la entrada toda la semana.',
      pastLabel: 'Paquete / objeto conmigo',
      jokes: [
        'Esa devolución junto a la puerta ya casi paga alquiler en tu casa.',
        'Tómala hoy antes de que se venza el plazo de cambio otra vez.',
        'Devuelve hoy lo prestado y queda como la persona más puntual del grupo.',
      ],
    },
    'opt-lunchbox-thermos': {
      title: '¿Llevas tu fiambrera / táper o termo?',
      subtitle: 'La comida olvidada en la encimera nunca perdona.',
      pastLabel: 'Comida / termo conmigo',
      jokes: [
        'Dejar tu comida casera en la nevera te rompe el corazón al mediodía.',
        'Saca el táper ahora y evita improvisar menú caro a la una de la tarde.',
        'Termo cerrado y vertical: que tu café no bañe la mochila.',
      ],
    },
    'opt-tissues-wipes': {
      title: '¿Pañuelos y toallitas en el bolso o mochila?',
      subtitle: 'Siempre faltan justo en el segundo en que los necesitas.',
      pastLabel: 'Pañuelos y toallitas listos',
      jokes: [
        'Sobran por todas partes hasta el segundo exacto en que estornudas en el metro.',
        'Un paquetito mínimo salva manchas de café y alergias sorpresa.',
        'Bolsillo pequeño revisado, comodidad asegurada.',
      ],
    },
    'opt-watch-earbuds-charge': {
      title: '¿Reloj inteligente y auriculares con carga?',
      subtitle: 'Un reloj sin batería es solo una pulsera cara.',
      pastLabel: 'Reloj y auriculares cargados',
      jokes: [
        'Un reloj inteligente apagado es únicamente una pulsera con actitud.',
        'Nada más triste que ponerse los auriculares y escuchar “batería baja”.',
        'Diez minutos de carga ahora te salvan el resto del día.',
      ],
    },
    'opt-perfume-deo': {
      title: '¿Perfume o desodorante puesto?',
      subtitle: 'Todos en el ascensor te lo agradecen.',
      pastLabel: 'Perfume / desodorante puesto',
      jokes: [
        'Quienes comparten ascensor contigo te envían un agradecimiento silencioso.',
        'Frescura confirmada antes de cruzar el portal.',
        'Un toque rápido y sales sintiéndote al cien.',
      ],
    },
    'opt-mirror-check': {
      title: '¿Un vistazo rápido al espejo antes de salir?',
      subtitle: 'Cuello bien puesto, pelo en paz — todo listo.',
      pastLabel: 'Vistazo al espejo hecho',
      jokes: [
        'Cuello en su sitio, cero restos de pasta de dientes — aprobado para la calle.',
        'Tres segundos frente al espejo evitan descubrir un remolino rebelde a las seis.',
        'Buena cara, buena pinta y puerta abierta.',
      ],
    },
    'opt-contacts-drops': {
      title: '¿Líquido de lentillas o gotas para los ojos?',
      subtitle: 'Un salvavidas cuando se resecan los ojos por la tarde.',
      pastLabel: 'Cuidado de ojos conmigo',
      jokes: [
        'Ese botecito mínimo se convierte en oro líquido a las seis de la tarde.',
        'Pantallas y aire acondicionado resecan todo: lleva tus gotas cerca.',
        'Tus ojos te lo van a agradecer antes de volver a casa.',
      ],
    },
    'opt-lights-tv': {
      title: '¿Luces y televisor apagados?',
      subtitle: 'El sofá vacío no está siguiendo esa serie.',
      pastLabel: 'Luces y tele apagadas',
      jokes: [
        'Tu sillón vacío no necesita ver tres capítulos seguidos mientras no estás.',
        'Apaga la luz del pasillo que siempre se queda encendida por costumbre.',
        'Ahorro limpio en dos segundos antes de cerrar la puerta.',
      ],
    },
    'opt-heater-combi': {
      title: '¿Calefacción / Aire acondicionado apagado?',
      subtitle: 'No hace falta climatizar una casa vacía.',
      pastLabel: 'Calefacción / Aire acondicionado apagado',
      jokes: [
        'No conviertas tu salón vacío en un spa de lujo mientras estás fuera.',
        'Tu factura del mes que viene te aplaude de pie por este chequeo.',
        'Termostato revisado: ni sauna ni congelador innecesario en casa.',
      ],
    },
    'opt-fridge-door': {
      title: '¿La puerta de la nevera quedó bien cerrada?',
      subtitle: 'Evita que la leche de hoy se transforme en yogur.',
      pastLabel: 'Puerta de nevera cerrada',
      jokes: [
        'Evita que la leche inicie su propio emprendimiento de yogur esta tarde.',
        'Un empujoncito extra salva toda la compra de la semana.',
        'Nevera sellada y cero pitidos tristes sonando en la cocina vacía.',
      ],
    },
    'opt-balcony-laundry': {
      title: '¿Ropa tendida y cosas del balcón aseguradas?',
      subtitle: 'Que tu camiseta favorita no vuele al balcón del vecino.',
      pastLabel: 'Balcón y ropa asegurados',
      jokes: [
        'Ahórrate tocar el timbre del vecino de abajo para rescatar una camiseta voladora.',
        'Si se levanta viento o llueve, tu ropa limpia estará a salvo.',
        'Dos pinzas firmes ahora evitan una expedición de rescate esta noche.',
      ],
    },
    'opt-gas-valve': {
      title: '¿Llave de gas o termo revisados?',
      subtitle: 'Paz total antes de pasar varias horas o días fuera.',
      pastLabel: 'Llave de gas revisada',
      jokes: [
        'Revísala una vez con calma y tu mente no volverá a la cocina en todo el viaje.',
        'Un gesto pequeño que apaga el 90% de las dudas en carretera.',
        'Cerrada y confirmada: a disfrutar fuera sin vueltas en la cabeza.',
      ],
    },
    'opt-home-alarm': {
      title: '¿Alarma o cámara de seguridad activada?',
      subtitle: 'Deja a tu vigilante de guardia antes de salir.',
      pastLabel: 'Alarma / cámara activada',
      jokes: [
        'Tu turno termina al cruzar la puerta — que empiece el de la alarma.',
        'Actívala antes de cerrar para no volver a medias desde el rellano.',
        'Casa vigilada y mente libre de sobresaltos.',
      ],
    },
    'opt-transit-card': {
      title: '¿Llevas tu tarjeta de transporte / Metro?',
      subtitle: 'Evita el pitido rojo y la fila esperando detrás en el torno.',
      pastLabel: 'Tarjeta de transporte / Metro lista',
      jokes: [
        'Ahórrate el pitido rojo en el torno del metro con diez personas suspirando detrás.',
        'Comprueba también que tenga saldo o viajes antes de correr hacia el andén.',
        'Bolsillo fácil a mano para pasar el torno sin vaciar la mochila.',
      ],
    },
    'opt-car-keys-docs': {
      title: '¿Llaves del coche, carné de conducir y papeles?',
      subtitle: 'Evita bajar al garaje solo para mirar el coche cerrado.',
      pastLabel: 'Llaves y papeles del coche listos',
      jokes: [
        'Bajar hasta el garaje sin las llaves del coche es un clásico que duele.',
        'Carné y papeles en orden: cero sudores si te paran en un control.',
        'Llaves sonando en la mano y directo al volante.',
      ],
    },
    'opt-car-lights-park': {
      title: '¿Luces del coche apagadas, ventanillas y freno de mano?',
      subtitle: 'Sin sorpresa de batería muerta mañana temprano.',
      pastLabel: 'Coche revisado al estacionar',
      jokes: [
        'Evita el giro dramático de encontrarte la batería muerta mañana a las ocho.',
        'Ventanillas arriba hasta el tope: que no entre lluvia ni visitas curiosas.',
        'Freno de mano puesto y luces apagadas — puedes alejarte tranquilo.',
      ],
    },
    'opt-car-fuel-charge': {
      title: '¿Combustible o carga eléctrica suficiente?',
      subtitle: 'No juegues a ver si llegas a la próxima estación en reserva.',
      pastLabel: 'Combustible / carga revisados',
      jokes: [
        'Dejar de jugar a la ruleta de “seguro llego con la luz de reserva” da años de vida.',
        'Comprueba autonomía ahora y evita rodeos de último minuto.',
        'Tanque o batería con margen: viaje sin tensión.',
      ],
    },
    'opt-morning-alarm': {
      title: '¿Alarma de mañana activada y con volumen?',
      subtitle: 'Evita despertarte a las 9:47 mirando el techo en silencio.',
      pastLabel: 'Alarma de mañana activada',
      jokes: [
        'Despertarte con el sol en la cara sin alarma es el susto más rápido del mundo.',
        'Comprueba que sea AM y no PM — todos hemos caído alguna vez.',
        'Volumen arriba y hora confirmada: a dormir sin sobresaltos.',
      ],
    },
    'opt-phone-charging': {
      title: '¿Teléfono conectado cargando para la noche?',
      subtitle: 'Empezar la mañana con 4% de batería es deporte de riesgo.',
      pastLabel: 'Teléfono cargando',
      jokes: [
        'Asegúrate de que el cable esté enchufado a la pared y no solo al teléfono.',
        'Amanecer con 100% de batería te cambia el humor desde el primer minuto.',
        'Conectado y cargando — sin carreras buscando enchufe al despertar.',
      ],
    },
    'opt-gym-bag': {
      title: '¿Bolsa del gimnasio lista (toalla, ropa, zapatillas)?',
      subtitle: 'Llegar al gimnasio sin zapatillas es tragedia moderna.',
      pastLabel: 'Bolsa de gimnasio lista',
      jokes: [
        'Llegar al vestuario y descubrir que dejaste las zapatillas en casa te arruina el plan.',
        'Toalla, agua y camiseta limpia dentro: cero excusas hoy.',
        'Bolsa cerrada y lista para entrenar a gusto.',
      ],
    },
    'opt-pet-walk-kit': {
      title: '¿Correa, bolsitas de paseo o arenero revisados?',
      subtitle: 'Nadie quiere quedarse sin bolsitas en mitad del parque.',
      pastLabel: 'Kit de paseo y mascota listo',
      jokes: [
        'Descubrir en pleno parque que no llevas bolsitas es pánico instantáneo.',
        'Correa firme, bolsitas en el bolsillo y paseo disfrutado por los dos.',
        'Un vistazo rápido ahora y cero miradas incómodas de los vecinos.',
      ],
    },
    'opt-kids-baby-bag': {
      title: '¿Mochila de los peques / pañalera completa?',
      subtitle: 'Lo único que olvides será justo lo que pidan a los cinco minutos.',
      pastLabel: 'Mochila infantil lista',
      jokes: [
        'Regla universal: el único objeto que no metas será urgente en la esquina.',
        'Agua, toallitas y muda extra: tu escudo contra cualquier imprevisto.',
        'Todo dentro para disfrutar la salida sin compras de emergencia.',
      ],
    },
    'opt-clean-socks': {
      title: '¿Calcetines limpios y sin sorpresas?',
      subtitle: 'Tranquilidad si en algún sitio toca descalzarse.',
      pastLabel: 'Calcetines revisados',
      jokes: [
        'Cero sudores fríos si al entrar te piden dejar los zapatos en la puerta.',
        'Los dos del mismo par y sin ventilación extra en el pulgar.',
        'Un segundo de revisión ahorra esconder los pies debajo de la silla.',
      ],
    },
    'opt-check-in-message': {
      title: '¿Avisaste por mensaje que ya saliste o llegaste?',
      subtitle: 'Envía un mensaje de calma en un toque por WhatsApp o SMS.',
      pastLabel: 'Mensaje de aviso enviado',
      jokes: [
        'Dale paz mental a quien te dijo “avísame cuando llegues, por favor”.',
        'Un mensaje de tres segundos evita una llamada preocupada a los diez minutos.',
        'Toca, envía y sigue con tu día sin preguntas pendientes.',
      ],
    },
    'opt-handkerchief-towel': {
      title: '¿Pañuelo o toallita de bolsillo contigo?',
      subtitle: 'Un salvavidas cuando el secador del baño público no funciona.',
      pastLabel: 'Pañuelo de bolsillo conmigo',
      jokes: [
        'Se acabó secarse las manos en el pantalón cuando falta papel en el baño.',
        'Ocupa nada en el bolso y te saca de apuros todo el día.',
        'Pequeño detalle práctico que siempre viene genial.',
      ],
    },
    'opt-clothes-zipper-lint': {
      title: '¿Ropa limpia, sin pelusas y cremalleras cerradas?',
      subtitle: 'Repaso rápido en la puerta — todo en orden y bien abrochado.',
      pastLabel: 'Ropa revisada',
      jokes: [
        'Nadie en la calle tiene valor para avisarte de una cremallera bajada.',
        'Dos segundos sacudiendo pelusas y sales impecable.',
        'Botones, cierres y manchas revisados antes de cruzar el portal.',
      ],
    },
    'opt-mask-sanitizer': {
      title: '¿Gel hidroalcohólico o mascarilla de repuesto?',
      subtitle: 'Tranquilidad extra en transporte lleno o sitios concurridos.',
      pastLabel: 'Gel / mascarilla conmigo',
      jokes: [
        'Ideal para ese vagón lleno donde alguien empieza a toser sin cubrirse.',
        'Manos limpias en cualquier momento sin buscar un lavabo.',
        'Un botecito mínimo en el bolso da mucha paz.',
      ],
    },
    'opt-bag-zippers-closed': {
      title: '¿Todas las cremalleras de tu mochila o bolso cerradas?',
      subtitle: 'Que la multitud no vea el contenido de tu mochila.',
      pastLabel: 'Cremalleras bien cerradas',
      jokes: [
        'Una mochila abierta en hora punta es una vitrina gratuita para curiosos.',
        'Pasa la mano por todos los bolsillos antes de subir al transporte.',
        'Todo cerrado y pegado a ti para caminar sin sustos.',
      ],
    },
    'opt-lucky-charm-accessories': {
      title: '¿Anillo, reloj o amuleto favorito puesto?',
      subtitle: 'Asegúrate de que tus piezas de siempre vienen contigo.',
      pastLabel: 'Accesorios revisados',
      jokes: [
        'Evita el susto de creer que perdiste el anillo cuando solo estaba junto al lavabo.',
        'Tus accesorios favoritos en su sitio antes de salir.',
        'Revisa muñeca y dedos ahora para no pensar en ello toda la tarde.',
      ],
    },
    'opt-morning-prayer-intention': {
      title: '¿Tu respiración, oración o buen propósito del día?',
      subtitle: 'Una pausa serena antes de lanzarte al ritmo de la calle.',
      pastLabel: 'Intención del día lista',
      jokes: [
        'Empieza el día con una respiración honda antes de abrir el primer correo.',
        'Diez segundos en calma cambian el tono de las próximas diez horas.',
        'Buena energía en marcha antes de cruzar la puerta.',
      ],
    },
    'opt-kettle-teapot': {
      title: '¿Cafetera / Hervidor apagado?',
      subtitle: 'Que tu cocina no se convierta en sala de vapor mientras no estás.',
      pastLabel: 'Cafetera / Hervidor apagado',
      jokes: [
        'No dejes la cafetera en el fuego haciendo café fantasma para toda la escalera.',
        'Una mirada rápida a la encimera apaga una de las dudas más clásicas.',
        'Desenchufada y fría — tu cerebro ya puede dejar de imaginar humo.',
      ],
    },
    'opt-airfryer-toaster': {
      title: '¿Freidora de aire / tostadora apagada?',
      subtitle: 'Que los aparatos de encimera descansen contigo.',
      pastLabel: 'Aparatos de cocina apagados',
      jokes: [
        'Las tostadoras tienen talento secreto para quedarse calientes sin avisar.',
        'Un vistazo rápido a la encimera y sales sin olor a tostada quemada.',
        'Todo apagado y en calma en la cocina.',
      ],
    },
    'opt-recycling-day': {
      title: '¿Toca sacar reciclaje o cartón hoy?',
      subtitle: 'Si se pasa el día, las cajas se quedan a vivir una semana más.',
      pastLabel: 'Reciclaje revisado',
      jokes: [
        'Si pierdes el turno hoy, esas cajas de cartón ya piden empadronamiento en tu pasillo.',
        'Aprovecha que bajas ahora y libera medio metro cuadrado en casa.',
        'Reciclaje fuera, conciencia y pasillo despejados.',
      ],
    },
    'opt-stosslueften-window': {
      title: '¿Ventanas y persianas cerradas?',
      subtitle: 'Después de ventilar la casa, asegúrate de cerrar todo bien.',
      pastLabel: 'Ventanas y persianas cerradas',
      jokes: [
        '“Solo ventilo cinco minutitos” — las palabras que preceden a una casa helada.',
        'Persianas en su punto y ventanas bien trabadas antes de salir.',
        'Un toque aquí evita volver con el salón empapado o a 40 grados.',
      ],
    },
    'opt-garage-garden-gate': {
      title: '¿Puerta del garaje o del jardín bien cerrada?',
      subtitle: 'Silencia el clásico “¿apreté el botón del garaje?”.',
      pastLabel: 'Garaje / portón cerrado',
      jokes: [
        'Evita dar la vuelta dos calles después solo para mirar el portón del garaje.',
        'Mírala bajar hasta el suelo — tu memoria te lo agradecerá en la avenida.',
        'Cerrada con confirmación visual: cero dudas en ruta.',
      ],
    },
    'opt-garden-faucet': {
      title: '¿Grifo del patio, terraza o jardín cerrado?',
      subtitle: 'Sin lagunas inesperadas al volver por la noche.',
      pastLabel: 'Grifo exterior cerrado',
      jokes: [
        'Evita que una manguera goteando monte una fuente ornamental en tu patio.',
        'Media vuelta al grifo ahora salva el recibo del agua este mes.',
        'Exterior seco y sin sorpresas al regresar.',
      ],
    },
    'opt-courier-neighbor-code': {
      title: '¿Código de entrega o aviso al portero / vecino listo?',
      subtitle: 'Vence al famoso papelito de “ausente” sin que sonara el timbre.',
      pastLabel: 'Entrega de paquete organizada',
      jokes: [
        'Gánale al repartidor ninja antes de que deje la nota de “no había nadie”.',
        'Código a mano o portero avisado: hoy tu paquete sí llega a casa.',
        'Cero viajes extra al punto de recogida el fin de semana.',
      ],
    },
    'opt-spare-key-safe': {
      title: '¿Tu llave de repuesto sigue en un lugar seguro?',
      subtitle: 'Debajo del felpudo dejó de ser un escondite secreto en 1994.',
      pastLabel: 'Llave de repuesto verificada',
      jokes: [
        'Si alguien busca llaves, el felpudo y la maceta son literalmente los dos primeros lugares.',
        'Con alguien de confianza o en caja segura: tranquilidad de verdad.',
        'Saber exactamente dónde está tu copia te salva ante cualquier olvido.',
      ],
    },
    'opt-cash-pocket': {
      title: '¿Llevas algo de efectivo para emergencias?',
      subtitle: 'Tu escudo ante cualquier cartel de “solo efectivo”.',
      pastLabel: 'Efectivo de respaldo conmigo',
      jokes: [
        'Tu arma secreta contra el temido “hoy no nos funciona el datáfono”.',
        'Un billete pequeño en la cartera te rescata en panaderías, taxis y quioscos.',
        'Listo para cualquier compra rápida sin depender de la señal.',
      ],
    },
    'opt-mailbox-entry-card': {
      title: '¿Llave del buzón o tarjeta / llavero del portal contigo?',
      subtitle: 'Evita acampar en la puerta esperando a que baje un vecino.',
      pastLabel: 'Acceso del portal conmigo',
      jokes: [
        'Nada más humilde que esperar frente al portal fingiendo que miras el teléfono hasta que alguien abra.',
        'Tarjeta y llave del portal localizadas antes de cruzar la puerta.',
        'Entras directo a casa sin tocar timbres ajenos.',
      ],
    },
    'opt-bike-lock-helmet': {
      title: '¿Candado de bici, luces y casco listos?',
      subtitle: 'Circula visible y aparca sin sustos.',
      pastLabel: 'Equipo de bicicleta listo',
      jokes: [
        'Una bici sin candado encuentra dueño nuevo en unos cuatro minutos.',
        'Luces cargadas y casco puesto para rodar con seguridad.',
        'Todo listo para disfrutar el trayecto sin contratiempos.',
      ],
    },
    'opt-winter-gloves-reflector': {
      title: '¿Gorro, guantes o banda reflectante listos?',
      subtitle: 'Abrigo cómodo y buena visibilidad si oscurece pronto.',
      pastLabel: 'Abrigo de frío listo',
      jokes: [
        'Escribir un mensaje en la calle sin guantes convierte los dedos en cubitos.',
        'Un gorro en el bolsillo no estorba y te salva si refresca de golpe.',
        'Calentito y visible en tardes cortas de invierno.',
      ],
    },
    'opt-mosquito-fan-hat': {
      title: '¿Repelente, abanico o gorra para el calor?',
      subtitle: 'No te ofrezcas como bufé libre para los mosquitos esta noche.',
      pastLabel: 'Kit de verano listo',
      jokes: [
        'Sin repelente te conviertes en la mesa VIP de todos los mosquitos del barrio.',
        'Gorra y algo para refrescarte hacen cualquier terraza mucho más agradable.',
        'Equipado para disfrutar el calor sin terminar lleno de picaduras.',
      ],
    },
    'opt-rain-boots-socks': {
      title: '¿Calzado impermeable o calcetines de repuesto?',
      subtitle: 'Un día entero con los pies mojados dura aproximadamente ocho años.',
      pastLabel: 'Calzado de lluvia listo',
      jokes: [
        'Caminar todo el día con calcetines empapados es una tortura evitable.',
        'Zapatos resistentes al agua hoy = humor intacto aunque llueva a cántaros.',
        'Los charcos sorpresa hoy no te arruinan la jornada.',
      ],
    },
    'opt-bag-swap-transfer': {
      title: '¿Pasaste tus básicos al cambiar de bolso o mochila?',
      subtitle: 'Revisa que llaves, tarjetas y auriculares no sigan en el bolso de ayer.',
      pastLabel: 'Básicos cambiados de bolso',
      jokes: [
        'El bolsillo oculto de tu bolso de ayer seguramente todavía guarda una tarjeta y tus auriculares.',
        'Cambiar de mochila sin este chequeo es garantía de olvidar justo lo más importante.',
        'Traspaso completo: todo viene en el bolso de hoy.',
      ],
    },
    'opt-period-essentials': {
      title: '¿Esenciales menstruales listos en tu bolso?',
      subtitle: 'Tranquilidad total estés donde estés.',
      pastLabel: 'Esenciales en el bolso listos',
      jokes: [
        'Nunca aparecen cuando hacen falta, salvo cuando los revisas antes de salir.',
        'Un bolsillo preparado te ahorra carreras buscando farmacia.',
        'Todo a mano para seguir con tus planes sin interrupciones.',
      ],
    },
    'opt-hair-tie-comb': {
      title: '¿Goma de pelo / coletero o cepillo pequeño contigo?',
      subtitle: 'Una goma de pelo vale oro en cuanto llega el viento o el calor.',
      pastLabel: 'Goma / cepillo conmigo',
      jokes: [
        'Apenas sube el calor o sopla el viento, una goma de pelo cotiza como diamante.',
        'Lleva una de repuesto: misteriosamente desaparecen en otra dimensión.',
        'Peinado domado en tres segundos pase lo que pase afuera.',
      ],
    },
    'opt-lipbalm-handcream': {
      title: '¿Bálsamo labial, crema de manos o neceser mini?',
      subtitle: 'Lo primero que siempre se queda atrás al cambiar de bolso.',
      pastLabel: 'Bálsamo y retoque listos',
      jokes: [
        'El dúo más pequeño del bolso y el primero que se queda en casa.',
        'Con aire seco o frío, acordarte del bálsamo labial es victoria instantánea.',
        'Retoque a mano para sentirte cómodo todo el día.',
      ],
    },
    'opt-shoe-bandaid-tights': {
      title: '¿Tiritas para rozaduras o medias de repuesto?',
      subtitle: 'Un salvavidas si tus zapatos nuevos deciden declarar la guerra.',
      pastLabel: 'Tiritas / repuesto listos',
      jokes: [
        'Estrenar zapatos sin tiritas es caminar directo hacia una trampa.',
        'Dos tiritas en el bolso salvan una caminata entera.',
        'Cero drama con los talones o enganches inesperados.',
      ],
    },
    'opt-hair-styler-unplugged': {
      title: '¿Plancha / secador de pelo desenchufado?',
      subtitle: 'Saca una foto rápida para que la duda no te siga por la calle.',
      pastLabel: 'Plancha / secador de pelo desenchufado',
      jokes: [
        '“¿Desenchufé la plancha de pelo?” es la película de terror más larga del cine.',
        'Cable fuera de la pared y apoyada en superficie segura — fin del suspenso.',
        'Tómale foto al enchufe vacío y camina sin imaginar tu baño echando chispas.',
      ],
    },
    'opt-night-safe-return': {
      title: '¿Plan seguro de vuelta y mensaje a alguien de confianza?',
      subtitle: 'Un toque rápido para avisar a quién confías y disfrutar tranquilo.',
      pastLabel: 'Plan de vuelta seguro listo',
      jokes: [
        'Avisa en un toque a alguien de confianza y disfruta la noche sin preocupaciones.',
        'Batería lista, ruta de vuelta pensada y mente relajada.',
        'Cuidarte en la vuelta te deja disfrutar el doble el plan.',
      ],
    },
    'opt-candle-incense': {
      title: '¿Velas, incienso o difusor completamente apagados?',
      subtitle: 'Tan importante como la cocina: ni una llama encendida.',
      pastLabel: 'Velas e incienso apagados',
      jokes: [
        'No dejes que una vela romántica convierta tu salón en película de acción.',
        'Sopla bien y confirma que no quede ninguna brasa escondida.',
        'Buen olor en casa, cero fuego al cruzar la puerta.',
      ],
    },
    'opt-wet-laundry': {
      title: '¿Quedó ropa húmeda esperando dentro de la lavadora?',
      subtitle: 'Rescátala ahora antes de que huela raro esta noche.',
      pastLabel: 'Lavadora revisada',
      jokes: [
        'Redescubrir la ropa húmeda diez horas después es el lavado repetido más triste.',
        'Tiéndela cinco minutos ahora y agradécetelo al llegar.',
        'Tambor vacío, ropa oliendo a limpio.',
      ],
    },
    'opt-counter-food': {
      title: '¿Quedó comida perecedera fuera de la nevera?',
      subtitle: 'Comprueba que leche, yogur o carne hayan vuelto al frío.',
      pastLabel: 'Encimera revisada',
      jokes: [
        'La leche olvidada en la encimera empieza su propia mudanza biológica antes de cenar.',
        'Un vistazo a la cocina salva tu cena y tu nevera.',
        'Todo guardado en frío — cero sorpresas al abrir la puerta.',
      ],
    },
    'opt-earthquake-kit': {
      title: '¿Mochila de emergencia accesible y al día?',
      subtitle: 'Agua, linterna y batería de respaldo listas por si alguna vez hace falta.',
      pastLabel: 'Mochila de emergencia revisada',
      jokes: [
        'Ojalá siga juntando polvo para siempre, pero qué calma saberla lista.',
        'Revisa que la linterna tenga pilas y el agua no sea de hace tres años.',
        'En su sitio de siempre y fácil de alcanzar.',
      ],
    },
    'opt-bills-due': {
      title: '¿Algún recibo, tarjeta o alquiler vence hoy?',
      subtitle: 'Evita recargos por un despiste antes de medianoche.',
      pastLabel: 'Pagos del día revisados',
      jokes: [
        'No le hagas donaciones voluntarias en recargos a tu banco por un día de retraso.',
        'Diez segundos revisando vencimientos te ahorran comisiones absurdas.',
        'Cuentas al día, paz financiera intacta.',
      ],
    },
    'opt-parking-remote': {
      title: '¿Mando / control remoto del garaje contigo?',
      subtitle: 'Entra y sal fluido sin bloquear la rampa.',
      pastLabel: 'Mando del garaje conmigo',
      jokes: [
        'Evita quedarte mirando fijamente la barrera cerrada desde el asiento del conductor.',
        'Un clic en el bolsillo antes de bajar ahorra subir otra vez por el ascensor.',
        'Mando en mano y salida limpia a la primera.',
      ],
    },
    'opt-birthday-anniversary': {
      title: '¿Cumpleaños o aniversario hoy — ya enviaste tu mensaje?',
      subtitle: 'Sin pánico a las 23:52 de “¡hoy era su cumpleaños!”.',
      pastLabel: 'Felicitación revisada',
      jokes: [
        'Evita el pico de adrenalina a las 23:54 escribiendo “¡casi no llego!”.',
        'Mandarlo por la mañana te convierte automáticamente en la persona más atenta.',
        'Felicitación enviada y cero remordimientos mañana.',
      ],
    },
    'opt-holiday-cash-treats': {
      title: '¿Billetes pequeños o dulces listos para visitas festivas?',
      subtitle: 'Todo preparado para recibir a la familia sin carreras.',
      pastLabel: 'Detalles festivos listos',
      jokes: [
        'Dulces y detalles preparados antes de que suene el primer timbre.',
        'Cero carreras de último minuto buscando cambio o bombones.',
        'Todo listo para recibir con una sonrisa.',
      ],
    },
    'opt-event-gift-envelope': {
      title: '¿Regalo de boda / fiesta o sobre bien guardado?',
      subtitle: 'Compruébalo antes de salir para que el regalo llegue contigo.',
      pastLabel: 'Regalo o sobre conmigo',
      jokes: [
        'Asegúrate de que el regalo salga de casa contigo y no se quede en el recibidor.',
        'Un toque al bolso ahora ahorra sudores fríos al saludar a los anfitriones.',
        'Listo para entregar con toda la calma.',
      ],
    },
    'opt-event-ticket-qr': {
      title: '¿Entrada de concierto / partido y código QR guardados?',
      subtitle: 'Guarda el QR sin conexión antes de que la señal caiga en la entrada.',
      pastLabel: 'Entrada / QR listos',
      jokes: [
        'Las puertas de estadios y teatros devoran la cobertura — haz captura ya.',
        'QR a mano para pasar en tres segundos sin frenar a toda la cola.',
        'Batería suficiente y entrada localizada: a disfrutar el espectáculo.',
      ],
    },
    'opt-exam-docs-id': {
      title: '¿Comprobante de cita / examen y documento con foto?',
      subtitle: 'Último repaso de la carpeta antes de un trámite importante.',
      pastLabel: 'Comprobante y documento listos',
      jokes: [
        'Hoja impresa y documento dentro de la carpeta: hoy no te mandan de vuelta a casa.',
        'Un segundo mirando la carpeta te ahorra una mañana perdida.',
        'Todo listo para pasar a la primera.',
      ],
    },
    'opt-phone-silent-meeting': {
      title: '¿Teléfono en silencio antes de la reunión, examen o función?',
      subtitle: 'Mantén la sala libre de tonos incómodos.',
      pastLabel: 'Teléfono en silencio',
      jokes: [
        'No te conviertas en el protagonista de la sala por un tono de notificación.',
        'Silencia también el reloj y las alarmas para paz absoluta.',
        'Cero miradas asesinas en el momento más silencioso.',
      ],
    },
    'weather-rain-laundry': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'No apuntes tu ropa limpia a un segundo aclarado gratis bajo la lluvia.',
        'Recógela ahora antes de que vuelva a pesar el doble por el agua.',
        'Dos minutos ahora salvan toda la colada de hoy.',
      ],
    },
    'weather-storm-plugs': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'No pongas a tu router y a tu televisor a jugar con los rayos.',
        'Asegura lo suelto del balcón antes de que salga volando por el barrio.',
        'Un toque rápido y dejas la casa lista para la tormenta.',
      ],
    },
    'weather-freeze-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Evita patinar sin querer sobre las aceras heladas hoy.',
        'Abrigo bueno, calzado con agarre y tuberías a salvo del frío.',
        'El frío de hoy no negocia: sal bien abrigado desde casa.',
      ],
    },
    'weather-temp-swing': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Mañana de invierno, mediodía de primavera y noche fresca: vestirse por capas siempre gana.',
        'Trae una chaqueta ligera para no tiritar al volver a casa.',
        'El clima de hoy no se decide — mejor ir preparado para dos estaciones.',
      ],
    },
    'weather-heat-car': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Un coche al sol se convierte en horno en veinte minutos: saca baterías y medicinas.',
        'Ni perfumes ni aerosoles ni dispositivos sobre el tablero hoy.',
        'Un vistazo al asiento antes de cerrar te ahorra sustos con el calor.',
      ],
    },
    'weather-pollen-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Evita una maratón improvisada de estornudos: mete tu antihistamínico.',
        'El polen hoy viene con ganas — lleva pañuelos y tus gotas.',
        'Preparado hoy para disfrutar afuera sin ojos llorosos.',
      ],
    },
    'smart-battery-low': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Mirar el mapa en la calle con 4% de batería es un deporte extremo.',
        'Mete el cable o la batería externa antes de quedarte incomunicado.',
        'Dale carga ahora y evita cazar enchufes libres por la ciudad.',
      ],
    },
    'smart-sunset-approaching': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Que no te agarre la noche buscando las llaves a tientas en el portal.',
        'Revisa llaves, abrigo y plan de vuelta antes de que caiga el sol.',
        'Oscurece pronto hoy: sal preparado para el regreso.',
      ],
    },
    'smart-sunday-evening': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Ahórrale a tu yo del lunes buscar las llaves con un solo ojo abierto.',
        'Deja mochila, ropa y alarma listos hoy y mañana arrancas sin carreras.',
        'Cinco minutos este domingo regalan veinte de calma mañana.',
      ],
    },
    'smart-month-end-bills': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Diez segundos hoy evitan pagar recargos absurdos por un día de despiste.',
        'Revisa alquiler, tarjetas y recibos antes de que cambie el mes.',
        'Cuentas claras hoy, cero sustos en el extracto mañana.',
      ],
    },
    'smart-late-night': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'No te quedes mirando el techo preguntándote si echaste el pestillo.',
        'Puerta, cocina y alarma confirmadas: ahora sí, a dormir de corrido.',
        'Cero excursiones a la cocina a la una de la madrugada.',
      ],
    },
    'smart-stale-parking': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Guardamos el sitio donde estacionaste — ábrelo en el mapa con un toque.',
        'Respuesta inmediata al clásico “¿en qué calle lo dejé ayer?”.',
        'Ubicación recordada, cero vueltas a la manzana buscando el coche.',
      ],
    },
    'smart-tomorrow-rain': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Deja el paraguas junto a la puerta para que tu yo dormido de mañana no lo busque.',
        'Calzado resistente listo desde hoy = mañana sin charcos en los calcetines.',
        'La lluvia de mañana no te va a pillar por sorpresa.',
      ],
    },
  },

  weatherJokes: {
    rain: [
      'No vuelvas a casa calado como si hubieras cruzado un río nadando.',
      'Tu peinado dura exactamente tres minutos bajo esta lluvia.',
      'Frase célebre de quien acaba empapado: “seguro que son solo dos gotas”.',
      'Agarra el paraguas hoy si quieres que tus calcetines sobrevivan.',
    ],
    'cold-evening': [
      'No te fíes del sol de mediodía si no quieres tiritar esperando el bus a la vuelta.',
      'Quien dice “yo nunca tengo frío” siempre acaba pidiendo una chaqueta a las siete.',
      'Esta noche refresca de golpe — mete una prenda extra en la mochila.',
      'Ahora hace bueno, luego baja el termómetro: tu yo de la noche quiere mangas largas.',
    ],
    wind: [
      'Si dejas una ventana entornada, las cortinas montan concierto hoy en el salón.',
      'Hay rachas fuertes afuera — cierra bien ventanas y persianas.',
      'El viento de hoy está listo para rediseñarte el peinado gratis.',
      'Asegura balcones y ventanas antes de que tu casa sea un túnel de viento.',
    ],
    sun: [
      'Salir sin gafas de sol hoy significa entrecerrar los ojos en cada esquina.',
      'El sol viene a tope — lleva agua antes de que aparezca el dolor de cabeza.',
      'Hoy el sol hace horas extra: gafas, agua y sombra inteligente.',
      'Protégete ahora para disfrutar el buen día sin volver achicharrado.',
    ],
  },

  customFallbacks: [
    'Lo añadiste tú mismo, así que a tu yo del futuro de verdad le importa.',
    'No te saltes tu propia regla para luego regañarte en la calle.',
    'Tu yo de dentro de diez minutos ya te está dando las gracias por marcar esto.',
    'Tres segundos aquí apagan tres horas de “¿y si se me olvidó?”.',
    'Échale un vistazo rápido y sal con la cabeza ligera.',
    'Márcalo y libera espacio mental para lo bueno del día.',
  ],

  routineJokes: [
    'Diez segundos antes de salir: puerta, cocina y llaves — ¡sin devolverse desde el ascensor!',
    'Escaneo rápido de salida: ¿cocina apagada, llaves sonando y cartera contigo?',
    'Tu yo del futuro te lo pide: toca tu lista ahora y camina en paz luego.',
    '¡Última llamada antes de cerrar la puerta! ¿Todo revisado y listo?',
    'Cinco segundos ahora mantienen lejos al cerrajero y a las dudas de la calle.',
  ],

  peaceQuips: (time, count) => [
    `A las ${time} cerraste ${count === 1 ? '1 control' : `los ${count} controles`}. Si tu cerebro inventa incendios en la calle, enséñale esta pantalla.`,
    `¡${count === 1 ? '1 control sellado' : `${count} controles sellados`} a las ${time}! Queda oficialmente cancelado volver desde el ascensor hoy.`,
    `Todo confirmado a las ${time} (${count}). Hoy se prohíbe quedarse mirando al vacío en la acera dudando de la llave.`,
    `Registraste ${count === 1 ? '1 control' : `${count} controles`} a las ${time}. Cero cerrajeros, cero dramas — disfruta el día.`,
  ],

  trollPools: {
    rain: [
      {
        title: 'Tu mamá tenía razón… 🌧️',
        body: 'No abriste ¿Todo listo? hoy y está cayendo agua: saliste sin paraguas y luego vas a llegar pidiendo té caliente.',
      },
      {
        title: 'Alerta de calcetines mojados ☔',
        body: 'Cero controles marcados hoy y afuera llueve con ganas. Tu peinado dura unos 3 minutos exactos ahí fuera.',
      },
      {
        title: '“Son solo dos gotas”, dijiste 👀🌧️',
        body: 'Saliste disparado sin revisar la lista justo el día que el cielo decidió abrir el grifo. ¡Ánimo a tus zapatos!',
      },
      {
        title: 'Ducha gratis no solicitada 🌧️',
        body: 'Hoy ni te pasaste por la app y está lloviendo. Dime al menos que metiste el paraguas antes de cerrar la puerta.',
      },
    ],
    'cold-evening': [
      {
        title: 'Modo mamá activado 🧥',
        body: '“Llévate una chaqueta que luego refresca” — hoy no revisaste tu lista y esta noche va a hacer frío de verdad.',
      },
      {
        title: 'Alerta de tiritera nocturna 🥶',
        body: '¿Te fiaste del sol de mediodía y saliste en camiseta? A las 19:00 vas a negociar por una sudadera.',
      },
      {
        title: 'Club de “yo nunca tengo frío” 🧣',
        body: 'Cero controles hoy y baja fuerte la temperatura al caer la tarde. Ojalá lleves algo de abrigo en la mochila.',
      },
      {
        title: 'Vuelta a casa en modo pingüino ❄️',
        body: 'Esta mañana parecía primavera, esta noche parece nevera. Mañana échale un ojo a ¿Todo listo? antes de salir.',
      },
    ],
    wind: [
      {
        title: 'Concierto de cortinas en tu salón 💨',
        body: 'Hoy sopla viento fuerte y no marcaste nada. Como hayas dejado una ventana abierta, tu casa es un túnel aerodinámico.',
      },
      {
        title: '¿Persianas y balcón bien cerrados? 🌪️',
        body: 'Saliste sin repasar la lista en un día con rachas intensas — dime que no dejaste nada suelto en la terraza.',
      },
      {
        title: 'Peluquería gratis en la calle 💨',
        body: 'El viento de hoy despeina hasta las estatuas y tú sin entrar a revisar las ventanas. Ojalá estén bien trabadas.',
      },
      {
        title: 'Operación rescate de camiseta 👀💨',
        body: 'Con este viento, si dejaste ropa tendida sin pinzas firmes, ahora mismo está conociendo a tus vecinos.',
      },
    ],
    sun: [
      {
        title: 'Alerta de ojos entrecerrados 🕶️',
        body: 'Hace un sol tremendo y hoy no abriste la lista. Sin gafas de sol vas a salir frunciendo el ceño en todas las fotos.',
      },
      {
        title: 'El sol está haciendo horas extra ☀️',
        body: 'Mucho calor hoy y ni un chequeo tuyo. Lleva agua antes de que el dolor de cabeza de la tarde pase a saludar.',
      },
      {
        title: 'Modo sombra por la acera ☀️',
        body: 'Saliste volando sin pasar por ¿Todo listo? — dime al menos que llevas botella de agua y protector.',
      },
      {
        title: 'Calor nivel sartén 🕶️',
        body: 'Hoy aprieta el sol de lo lindo. Hidrátate bien y no dejes nada delicado olvidado al sol.',
      },
    ],
    inactive: [
      {
        title: 'Para no volver desde el ascensor… 🚪',
        body: 'Hoy no marcaste ni un control. ¿Puerta con llave, cocina apagada y llaves en tu bolsillo, o tu mente va a entrar en pánico en 10 minutos?',
      },
      {
        title: 'Que el cerrajero descanse hoy 🔑',
        body: 'Saliste sin revisar nada. Comprobar que llevas las llaves ahora duele mucho menos que llamar a un cerrajero a las 2 de la mañana.',
      },
      {
        title: 'Tu cerebro ya prepara el guion 🔥',
        body: 'En diez minutos en la calle te va a inventar un incendio doméstico si no marcas la lista. Dale paz en cinco segundos.',
      },
      {
        title: '¿Cerraste de golpe con el pestillo? 👀',
        body: 'Ni una sola marca hoy en ¿Todo listo?. Un vistazo rápido ahora te salva de interrogarte toda la tarde.',
      },
    ],
  },

  sounds: {
    'door-lock': {
      label: 'Cerradura de puerta',
      shortLabel: 'Cerradura',
      desc: 'Clic-clac nítido de cerrojo al girar',
    },
    'stove-fire': {
      label: 'Chispa de cocina',
      shortLabel: 'Cocina',
      desc: 'Chispa de gas y suave sonido de llama',
    },
    'cold-wind': {
      label: 'Viento frío',
      shortLabel: 'Viento',
      desc: 'Ráfaga fresca de viento invernal',
    },
    'car-beep': {
      label: 'Pitido de coche',
      shortLabel: 'Coche',
      desc: 'Doble pitido clásico al cerrar el coche',
    },
    'pill-shake': {
      label: 'Frasco de pastillas',
      shortLabel: 'Pastillas',
      desc: 'Doble sacudida nítida de pastillero',
    },
    'power-switch': {
      label: 'Interruptor',
      shortLabel: 'Interruptor',
      desc: 'Clic táctil de interruptor eléctrico',
    },
    'timer-ding': {
      label: 'Timbre de cocina',
      shortLabel: 'Temporizador',
      desc: 'Clásico ding cálido de temporizador',
    },
    'cat-meow': {
      label: 'Maullido de gato',
      shortLabel: 'Maullido',
      desc: 'Maullido simpático y juguetón',
    },
    'keys-jingle': {
      label: 'Tintineo de llaves',
      shortLabel: 'Llaves',
      desc: 'Sonido metálico brillante de llaves',
    },
    'door-knock': {
      label: 'Golpecito en puerta',
      shortLabel: 'Toc-toc',
      desc: 'Clásico toc-toc en madera',
    },
    'rain-drop': {
      label: 'Lluvia suave',
      shortLabel: 'Lluvia',
      desc: 'Sonido real de lluvia cayendo afuera',
    },
    'dog-bark': {
      label: 'Ladrido simpático',
      shortLabel: 'Guau',
      desc: 'Doble «¡guau-guau!» juguetón',
    },
    'card-beep': {
      label: 'Bip de tarjeta',
      shortLabel: 'Tarjeta',
      desc: '«¡Bip!» nítido de metro o pago contactless',
    },
    'zipper-zip': {
      label: 'Cremallera',
      shortLabel: 'Cierre',
      desc: '«¡Ziiip!» firme al cerrar la mochila',
    },
    'perfume-spritz': {
      label: 'Spray / Perfume',
      shortLabel: 'Spray',
      desc: 'Doble «¡pfff-pfff!» de colonia o protector',
    },
    'message-pop': {
      label: 'Burbuja de chat',
      shortLabel: 'Mensaje',
      desc: '«¡Pop-blop!» satisfactorio de mensaje enviado',
    },
    'cabin-chime': {
      label: 'Timbre de avión',
      shortLabel: 'Cabina',
      desc: 'Clásico «¡ding-dong!» de cinturón en vuelo',
    },
    'earbud-connect': {
      label: 'Auriculares BT',
      shortLabel: 'Audio',
      desc: 'Acorde suave de conexión Bluetooth',
    },
    'paper-stamp': {
      label: 'Sello de oficina',
      shortLabel: 'Sello',
      desc: 'Golpe firme de sello sobre documentos',
    },
    'bike-bell': {
      label: 'Timbre de bici',
      shortLabel: 'Bici',
      desc: 'Clásico «¡ring-ring!» metálico de bicicleta',
    },
    'coffee-pour': {
      label: 'Café sirviéndose',
      shortLabel: 'Café',
      desc: 'Café o té caliente cayendo en la taza',
    },
    'sparkle-shing': {
      label: 'Destello brillante',
      shortLabel: 'Brillo',
      desc: 'Toque cristalino «¡shing!» impecable',
    },
    'soft-chime': {
      label: 'Campanilla suave',
      shortLabel: 'Campanilla',
      desc: 'Acorde cálido y relajante',
    },
    lagoon: {
      label: 'Laguna',
      shortLabel: 'Laguna',
      desc: 'El suave chapoteo de una gota al caer al agua',
    },
    sunset: {
      label: 'Atardecer',
      shortLabel: 'Atardecer',
      desc: 'Un toque sobre madera con un sonido cálido y hueco',
    },
    aurora: {
      label: 'Aurora',
      shortLabel: 'Aurora',
      desc: 'Un tintineo cristalino que se desvanece poco a poco',
    },
    blossom: {
      label: 'Flor de cerezo',
      shortLabel: 'Cerezo',
      desc: 'Un suave roce y un toque delicado sobre porcelana',
    },
    forest: {
      label: 'Bosque de pinos',
      shortLabel: 'Pinar',
      desc: 'Una ramita cruje entre las hojas de los pinos',
    },
    harbor: {
      label: 'Hora azul',
      shortLabel: 'Hora azul',
      desc: 'La campana de una boya sobre el rumor de las olas',
    },
    dunes: {
      label: 'Dunas',
      shortLabel: 'Dunas',
      desc: 'El susurro de la arena al viento',
    },
    neon: {
      label: 'Ciudad de neón',
      shortLabel: 'Neón',
      desc: 'Un breve zumbido electrónico que baja de tono',
    },
    lavender: {
      label: 'Lavanda',
      shortLabel: 'Lavanda',
      desc: 'El suave sonido al destapar un frasquito de vidrio',
    },
    reef: {
      label: 'Arrecife de coral',
      shortLabel: 'Arrecife',
      desc: 'Burbujitas que suben bajo el agua',
    },
    alpine: {
      label: 'Cumbre nevada',
      shortLabel: 'Cumbre',
      desc: 'El crujido de una pisada sobre nieve recién caída',
    },
    cappadocia: {
      label: 'Capadocia',
      shortLabel: 'Capadocia',
      desc: 'El soplido grave del quemador de un globo aerostático',
    },
    silent: {
      label: 'Silencio',
      shortLabel: 'Silencio',
      desc: 'Solo aviso visual y vibración',
    },
  },

  dynamic: {
    rainUmbrella: (pct) => ({
      title: '¿Llevas paraguas hoy?',
      subtitle: `${pct}% de probabilidad de lluvia hoy`,
      pastLabel: 'Paraguas conmigo',
    }),
    rainLaundry: (pct) => ({
      title: '¿Recogiste la ropa tendida del balcón?',
      subtitle: `${pct}% de lluvia prevista`,
      pastLabel: 'Ropa del balcón recogida',
    }),
    stormPlugs: () => ({
      title: 'Viene tormenta — ¿enchufes y balcón asegurados?',
      subtitle: 'Aviso de tormenta eléctrica hoy',
      pastLabel: 'Casa asegurada ante tormenta',
    }),
    freezeAlert: (tempStr, isSnow) => ({
      title: `Aviso de helada (${tempStr}) — ¿botas, calefacción y grifos listos?`,
      subtitle: isSnow ? `Nieve / helada (${tempStr})` : `Temperatura bajo cero (${tempStr})`,
      pastLabel: 'Precauciones por helada revisadas',
    }),
    tempSwing: (deltaStr, maxStr, minStr) => ({
      title: `Cambio térmico de ${deltaStr} hoy — ¿saliste vestido por capas?`,
      subtitle: `${maxStr} → ${minStr}`,
      pastLabel: 'Vestido por capas',
    }),
    coldJacket: (minStr) => ({
      title: '¿Llevas chaqueta o abrigo?',
      subtitle: `Baja a ${minStr} esta noche`,
      pastLabel: 'Chaqueta conmigo',
    }),
    strongWind: (windStr) => ({
      title: '¿Ventanas y persianas bien cerradas?',
      subtitle: `Viento fuerte (${windStr})`,
      pastLabel: 'Ventanas revisadas ante el viento',
    }),
    strongSun: (maxStr) => ({
      title: '¿Gafas de sol y agua listos?',
      subtitle: `Sol intenso (${maxStr})`,
      pastLabel: 'Gafas de sol y agua conmigo',
    }),
    heatCar: (maxStr, uv) => ({
      title: '¡No dejes batería externa, perfume ni medicinas en un coche al sol!',
      subtitle: `Calor de ${maxStr} · UV ${uv}`,
      pastLabel: 'Objetos sensibles al calor revisados',
    }),
    pollenAlert: (aqi) => ({
      title: 'Polen o polvo alto hoy — ¿llevas tu medicación de alergia?',
      subtitle: typeof aqi === 'number' ? `ICA ${aqi}` : 'Nivel alto de polen',
      pastLabel: 'Preparación de alergia lista',
    }),
    batteryLow: (pct) => ({
      title: `Teléfono al ${pct}% — ¿metiste cargador o batería externa?`,
      subtitle: `Batería en vivo: ${pct}%`,
      pastLabel: 'Cargador / batería externa listos',
    }),
    sunsetApproaching: (hhmm) => ({
      title: `Anochece a las ${hhmm} — ¿llaves, luz y plan de vuelta listos?`,
      subtitle: `Atardecer a las ${hhmm}`,
      pastLabel: 'Preparación para el anochecer lista',
    }),
    sundayEvening: () => ({
      title: 'Mañana es lunes — ¿alarma, ropa y mochila preparados?',
      subtitle: 'Escudo de domingo por la noche',
      pastLabel: 'Preparación de lunes lista',
    }),
    monthEndBills: () => ({
      title: 'Fin de mes — ¿algún recibo o alquiler vence pronto?',
      subtitle: 'Radar de pagos de fin de mes',
      pastLabel: 'Pagos de fin de mes revisados',
    }),
    lateNight: () => ({
      title: 'Ya es tarde — ¿puerta, cocina y alarma listos?',
      subtitle: 'Repaso nocturno de seguridad',
      pastLabel: 'Repaso nocturno completado',
    }),
    staleParking: (ageLabel) => ({
      title: `Estacionaste ${ageLabel} — ¿tu coche sigue ahí?`,
      subtitle: 'Ubicación de estacionamiento guardada',
      pastLabel: 'Ubicación del coche confirmada',
    }),
    tomorrowWeather: (pct, rainFocus, minStr) => ({
      title: rainFocus
        ? `${pct}% de lluvia mañana temprano — ¡deja paraguas y botas junto a la puerta!`
        : `${minStr} mañana temprano — ¡deja abrigo y guantes preparados desde hoy!`,
      subtitle: rainFocus ? `${pct}% de lluvia mañana` : `${minStr} mañana`,
      pastLabel: 'Equipo para el clima de mañana listo',
    }),
    weatherCodes: {
      storm: 'Tormenta eléctrica',
      snow: 'Nieve',
      rain: 'Lluvia',
      clear: 'Despejado',
      partlyCloudy: 'Parcialmente nublado',
      foggy: 'Niebla',
      mild: 'Templado',
    },
    compactHints: {
      calm: (t) => `☀️ ${t} • Día tranquilo hoy`,
      rain: (p) => `🌧️ ${p}% lluvia • Paraguas`,
      cold: (t) => `🧥 ${t} noche • Chaqueta`,
      wind: (w) => `💨 ${w} viento • Ventanas`,
      sun: (t) => `🕶️ ${t} • Gafas y agua`,
      storm: '⛈️ Tormenta • Enchufes',
      freeze: (t) => `🥶 ${t} • Helada`,
      tempSwing: (d) => `🧅 ${d} cambio • Capas`,
      pollen: '🌾 Polen alto • Alergia',
    },
    quickMessages: (greet) => [
      {
        id: 'left-safe',
        label: '🚪 Ya salí de casa',
        text: `${greet}ya salí de casa, todo cerrado y revisado ✓`,
      },
      {
        id: 'arrived-safe',
        label: '✅ Llegué bien',
        text: `${greet}ya llegué bien, todo tranquilo ✓`,
      },
      {
        id: 'on-my-way',
        label: '🚗 Voy de camino',
        text: `${greet}voy de camino, llego en un rato.`,
      },
      {
        id: 'checked-home',
        label: '🔐 Casa sellada',
        text: `${greet}puerta con llave, cocina apagada y llaves conmigo — ¡ya salgo!`,
      },
    ],
    medReminderBadge: {
      hourly: (h) => `Cada ${h} h`,
      off: 'Apagado',
    },
    medReminderCopy: (note) => [
      {
        title: `¡Hora de tu toma! (${note}) 💊`,
        body: 'Un sorbo de agua, un toque y cero dudas de “¿ya me la tomé?”.',
      },
      {
        title: `Recordatorio suave: ${note} ⏰`,
        body: 'Tómala ahora para no acordarte tres horas más tarde.',
      },
      {
        title: `No te saltes ${note} 💧`,
        body: 'Dos segundos ahora y te quitas ese pendiente de la cabeza.',
      },
    ],
    geofenceCopy: (tone, checked, time, checkedCount, totalCount) => {
      const when = time ? `a las ${time}` : 'hace un momento';
      if (checked) {
        if (tone === 'calm') {
          return {
            title: 'Tranquilidad confirmada ✓',
            body: `Revisaste todo (${checkedCount}/${totalCount}) ${when}.`,
          };
        }
        return {
          title: 'No hace falta devolverse ✨',
          body: `Sellaste ${checkedCount}/${totalCount} controles ${when}. ¡Disfruta tu día!`,
        };
      }
      if (tone === 'troll') {
        return {
          title: 'Para no volver desde el ascensor… 👀',
          body: 'Te alejaste de casa sin marcar ningún control. ¿Puerta cerrada y cocina apagada de verdad?',
        };
      }
      if (tone === 'calm') {
        return {
          title: 'Saliste de casa — ¿todo listo?',
          body: 'Tu lista de salida sigue abierta. ¿Quieres darle un vistazo rápido?',
        };
      }
      return {
        title: 'Saliste de casa — ¡chequeo rápido! 🚪',
        body: 'Aún no marcaste tu lista de hoy: 5 segundos ahora y caminas sin dudas.',
      };
    },
    worryReport: {
      ranks: {
        rookie: 'Aprendiz de calma 🌱',
        cautious: 'Explorador atento 🧭',
        master: 'Maestro sin dudas 🛡️',
        zen: 'Leyenda de la tranquilidad ✨',
      },
      subtitleZero: 'Completa tu primera salida para estrenar tu Boletín de Calma.',
      subtitleActive: (c) =>
        c === 1
          ? 'Cerraste 1 duda antes de salir de casa.'
          : `Cerraste ${c} dudas antes de salir de casa.`,
      highlightPhoto: (title, c) =>
        `Lo que más fotografías: ${title} (${c} ${c === 1 ? 'vez' : 'veces'})`,
      highlightParking: (c) =>
        `Guardaste dónde estacionaste ${c} ${c === 1 ? 'vez' : 'veces'} por GPS 🅿️`,
      highlightStreak: (d) =>
        `Racha activa de ${d} ${d === 1 ? 'día' : 'días'} saliendo con calma 🔥`,
      highlightDefault: 'Cada toque silencia un “¿y si...?” en medio de la calle.',
    },
    parkingAge: {
      earlier: 'antes',
      yesterday: (hhmm) => `ayer a las ${hhmm}`,
      hoursAgo: (h, hhmm) => `hace ${h} h (${hhmm})`,
    },
    misc: {
      allDoneLabel: 'Todos los controles listos ✓',
      rushBanner: (c) => `Modo Prisa · Solo críticos (${c})`,
      showAll: 'Ver todo',
      countdownDone: '¡Tiempo cumplido!',
      countdownLeft: 'restantes',
      setTimer: 'Poner temporizador',
      setHourlyReminder: 'Aviso cada X horas',
      sendQuickText: 'Enviar mensaje rápido',
      openMap: 'Abrir mapa ↗',
      savingParkingGps: 'Guardando ubicación GPS...',
      locationDeniedRetry: 'Falta permiso de ubicación · Reintentar',
      locationErrorRetry: 'No se pudo obtener GPS · Reintentar',
      customDefaultSubtitle: 'Un repaso rápido para tu tranquilidad.',
      customOptionalSubtitle: 'Tu control opcional personalizado.',
      radarActive: (r) => `● Activo · ${r} m`,
      radarOff: '○ Apagado',
      homeRadarEyebrow: 'RADAR DE CASA',
      photoProofEyebrow: 'FOTO DE PRUEBA',
      photosSaved: (c) => (c === 1 ? '1 foto guardada' : `${c} fotos guardadas`),
      temperatureUnitLabel: 'Unidad de temperatura',
      worryReportTitle: 'BOLETÍN DE CALMA',
      worryReportChecked: 'Dudas cerradas',
      worryReportPhotos: 'Fotos de prueba',
      worryReportParking: 'Estacionamientos',
    },
  },
};
