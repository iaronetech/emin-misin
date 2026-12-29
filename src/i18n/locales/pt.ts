import type { LocalePack } from '../localeCatalogTypes.ts';

export const PT_LOCALE_PACK: LocalePack = {
  ui: {
    appName: 'Tem certeza?',
    appTagline: 'Confira antes de sair',
    tabs: {
      home: 'Início',
      history: 'Histórico',
      staySafe: 'Proteção',
      profile: 'Perfil',
    },
    onboarding: {
      step1Title: 'Uma checada rápida antes de sair muda o seu dia inteiro.',
      step1Body:
        'Porta, fogão, ar-condicionado, chave, carteira... Confirme tudo com um toque antes de sair e pare de sofrer dez minutos depois.',
      step2Title: 'Bateu a dúvida no caminho? É só olhar.',
      step2Body:
        'Cada checagem fica salva com horário — e foto de prova, se quiser — direto no seu celular. Sem conta, sem nuvem.',
      step2NameLabel: 'Como podemos te chamar? (Opcional)',
      step2NamePlaceholder: 'Ex.: Lucas, Bia, Dani...',
      step3Title: 'Monte sua lista do dia a dia',
      step3Body:
        'Deixe ligado o que realmente tira sua paz. Depois você pode personalizar tudo e criar novos cenários quando quiser.',
      next: 'Continuar',
      back: 'Voltar',
      skip: 'Pular',
      startUsing: 'Bora começar',
      privacyNote:
        'Seus registros e fotos ficam só neste aparelho. Apenas sua localização aproximada é usada para a previsão do tempo.',
    },
    home: {
      greetingNamed: (name) => `Oi, ${name}! Vamos conferir antes de sair?`,
      greetingDefault: 'Última conferida antes de sair',
      subtitleCalm: 'Um cuidado rápido para um dia muito mais leve.',
      subtitleFriendly: 'Pra você não travar no elevador pensando se trancou a porta.',
      subtitleTroll: 'Dez segundos agora livram você do chaveiro de domingo e dos bombeiros!',
      progressLabel: (done, total) => `${done} de ${total} conferidos`,
      readyButton: 'Sim, tô pronto!',
      readyHint: (remaining) =>
        remaining === 1 ? 'Falta 1 item' : `Faltam ${remaining} itens`,
      addItem: 'Novo item',
      manageScenarios: 'Cenários',
      addPhoto: 'Prova',
      photoAdded: 'Foto',
      criticalBadge: 'Crítico',
      peaceTitle: 'Pode ir em paz.',
      peaceSubtitleCalm: (time, count) =>
        `Você confirmou os ${count} itens às ${time}. Aproveite um dia tranquilo.`,
      peaceSubtitleFriendly: (time, count) =>
        `Todos os ${count} itens fechados às ${time}. Retorno do portão oficialmente cancelado hoje!`,
      peaceSubtitleTroll: (time, count) =>
        `Mandou bem! ${count} itens carimbados às ${time} — se a cabeça surtar na esquina, joga essa tela na cara dela!`,
      peaceQuote: '“Dias leves começam com saídas tranquilas.”',
      startNewDeparture: 'Nova saída',
      viewHistory: 'Ver histórico',
      checkedAt: (time) => `${time}`,
      emptyScenario: 'Nenhum item ativo neste cenário ainda. Adicione um abaixo.',
      photoChoiceTitle: 'Foto de prova',
      photoChoiceBody: 'Anexe uma foto rápida pra zerar qualquer dúvida no caminho.',
      takePhoto: 'Tirar foto',
      pickGallery: 'Escolher da galeria',
      removePhoto: 'Remover foto',
      viewPhoto: 'Ver foto',
      cancel: 'Cancelar',
      cameraDeniedTitle: 'Permissão de câmera necessária',
      cameraDeniedBody:
        'Libere o acesso à câmera nas configurações do celular para tirar fotos de prova.',
      editItem: 'Editar',
      checkAll: 'Marcar não críticos',
      missingTitle: 'Opa, pera aí!',
      missingBody: 'Vai sair correndo sem olhar isso aqui mesmo, campeão?',
      missingBack: 'Tá bom, vou lá conferir',
      missingSave: 'Vou na fé, salvar assim mesmo',
      partialTitle: 'Salvo com pendências.',
      partialBody: (time, done, missed) =>
        `${done} conferidos às ${time}. Ficaram de fora: ${missed}`,
      missedLabel: (missed) => `Não conferidos: ${missed}`,
      photoFailedTitle: 'Não foi possível salvar a foto',
      photoFailedBody: 'A foto não pôde ser guardada. Tente novamente.',
      storageErrorTitle: 'Não foi possível ler seus registros',
      storageRecovered: 'O backup antigo foi preservado; o app abriu com a lista zerada.',
      storageUnreadable:
        'Seus dados antigos continuam intactos; alterações desta sessão não serão salvas. Reabra o app.',
      doneEditing: 'Pronto',
    },
    celebration: {
      badge: 'Tudo sob controle',
      title: 'Show!',
      subtitleCalm: 'Siga seu caminho com tranquilidade. Seu histórico com horário está sempre aqui.',
      subtitleFriendly: 'Tudo trancado e desligado! Se der aquele “será?” daqui a 10 minutos, mostra essa tela.',
      subtitleTroll: 'Missão cumprida! Chaveiro de folga e zero drama hoje — pode sair de cabeça erguida.',
      itemsConfirmed: (count) => `${count} checagens salvas com horário`,
      cta: 'Partiu!',
      footer: 'Um ótimo dia espera por você ♡',
    },
    history: {
      title: 'Histórico',
      subtitle: 'Bateu a dúvida? Confere aqui. Seu registro de paz fica sempre à mão.',
      today: 'Hoje',
      yesterday: 'Ontem',
      checksCount: (count) => `${count} ${count === 1 ? 'checagem' : 'checagens'}`,
      allScenarios: 'Todos',
      proofTag: 'Foto',
      emptyTitle: 'Nenhuma prova por enquanto',
      emptyBody:
        'Registre sua primeira saída; na próxima crise de “será que eu tranquei o portão?”, essa tela vai ser sua testemunha.',
      quote: 'Pequenas checagens, grande liberdade.',
      completedAt: (time) => `Saída às ${time}`,
    },
    staySafe: {
      title: 'Proteção',
      subtitle: 'Radar de casa, rotinas inteligentes e suas últimas fotos de prova.',
      statusSafe: 'Última saída confirmada',
      statusSafeBody: (time) => `Tudo conferido às ${time}. Pode ficar sossegado.`,
      statusPending: 'Nenhuma saída confirmada ainda',
      statusPendingBody: 'Dê uma passada rápida na sua lista em Início antes de sair.',
      radarTitle: 'Radar de Casa (Localização)',
      radarDesc:
        'Te lembra com carinho se você saiu sem conferir — ou te tranquiliza se já checou tudo. Quando você volta pra casa, a lista zera sozinha.',
      radarActive: 'Ativo',
      radarInactive: 'Desligado',
      setCurrentLocation: 'Definir local atual como Casa',
      updateLocation: 'Atualizar endereço de Casa',
      locationSaved: (lat, lng) => `Casa salva (${lat}, ${lng})`,
      locationNotSet: 'Local de casa ainda não definido',
      radiusLabel: (meters) => `Raio de aviso: ${meters} m`,
      simulateExit: 'Simular saída de casa',
      simulateEnter: 'Simular volta pra casa',
      simulateHint:
        'Em builds nativos funciona automaticamente em segundo plano. No Expo Go ou Web, teste na hora com estes botões.',
      lastRadarEvent: (kind, time, outcome) =>
        `Último evento do radar (${time}): ${kind === 'exit' ? 'Saída de casa' : 'Volta pra casa'} — ${outcome}`,
      outcomeReminded: 'Lembrete enviado',
      outcomeReassured: 'Confirmação de paz enviada',
      outcomeReset: 'Lista zerada para a próxima saída',
      locationDeniedTitle: 'Permissão de localização necessária',
      locationFailedBody: 'Não foi possível ativar o monitoramento. Verifique o GPS e tente de novo.',
      radarOffTitle: 'Radar de Casa desligado',
      radarOffBody: 'O monitoramento está parado. Libere a localização em segundo plano e ative o radar novamente.',
      locationDeniedBody:
        'Precisamos da localização para marcar sua casa e avisar quando você sair.',
      routinesTitle: 'Rotinas Programadas',
      routinesDesc: 'Receba um lembrete local nos dias e horários em que costuma sair.',
      addRoutine: 'Nova rotina',
      noRoutines: 'Nenhuma rotina configurada ainda.',
      everyDay: 'Todos os dias',
      weekdaysLabel: 'Dias úteis',
      weekendsLabel: 'Finais de semana',
      recentProofsTitle: 'Últimas Fotos de Prova',
      recentProofsDesc: 'Acesso rápido às fotos recentes do fogão, da porta e dos itens críticos.',
      noProofs:
        'Nenhuma foto de prova ainda. Toque no ícone de câmera em qualquer item da tela Início para anexar uma.',
      bannerDismiss: 'Entendi',
      notifDeniedTitle: 'Permissão de notificação necessária',
      notifDeniedBody:
        'Ative as notificações nas configurações do celular para receber os lembretes de saída.',
      segWidget: 'Widget',
      segAuto: 'Automação',
      segWeatherProof: 'Clima & Provas',
      testToolsToggle: 'Ferramentas de teste',
    },
    profile: {
      title: 'Perfil',
      subtitle: 'Suas estatísticas de paz, visual do app e privacidade local.',
      statsTitle: 'Seu Placar de Paz',
      statDepartures: 'Saídas tranquilas',
      statChecks: 'Total conferido',
      statStreak: 'Sequência',
      statPhotos: 'Fotos de prova',
      streakUnit: 'dias',
      appearanceSection: 'Visual & Idioma',
      themeLabel: 'Tema',
      themeLight: 'Claro',
      themeDark: 'Escuro',
      themeSystem: 'Sistema',
      languageLabel: 'Idioma do app',
      toneSection: 'Tom das Mensagens & Alertas',
      toneCalm: 'Calmo & Leve',
      toneCalmShort: 'Calmo',
      toneCalmDesc: 'Mensagens suaves, diretas e tranquilizadoras.',
      toneFriendly: 'Amigável & Bem-humorado',
      toneFriendlyShort: 'Divertido',
      toneFriendlyDesc: 'Frases leves e bem-humoradas do dia a dia em cada item e lembrete.',
      toneTroll: 'Zueira & Modo Troll',
      toneTrollShort: 'Modo Troll',
      toneTrollDesc: 'Cutucadas afiadas e engraçadas tipo “leva guarda-chuva ou volta igual pinto molhado”.',
      soundSection: 'Som de Notificação (Toque para ouvir)',
      soundSectionHint: 'Toque em qualquer som para testar na hora e definir como padrão dos alertas.',
      itemCheckSoundsLabel: 'Efeitos sonoros inteligentes ao marcar',
      itemCheckSoundsDesc: 'Toca chama de fogão, vento frio, bipe do carro, remédio, interruptor e tranca.',
      privacySection: 'Privacidade & Limpeza de Fotos',
      photoRetentionLabel: 'Guardar fotos de prova por',
      retention7: '7 dias',
      retention30: '30 dias',
      retentionNever: 'Para sempre',
      localOnlyBadge: '100% Salvo no Aparelho',
      localOnlyDesc:
        'Os registros e as fotos ficam neste dispositivo. Você escolhe com quem compartilhar o backup.',
      nameLabel: 'Seu nome',
      namePlaceholder: 'Digite seu nome (opcional)',
      saveName: 'Salvar',
      replayOnboarding: 'Rever apresentação',
      clearHistory: 'Limpar histórico e fotos',
      clearHistoryConfirmTitle: 'Apagar todo o histórico?',
      clearHistoryConfirmBody:
        'Todo o histórico de saídas e as fotos de prova serão apagados de vez. Suas listas continuam salvas.',
      confirmDelete: 'Sim, apagar tudo',
      cancel: 'Cancelar',
      footerNote: 'Tem certeza? v1.0 • Menos neura, mais vida ♡',
    },
    modals: {
      newItemTitle: 'Novo item da lista',
      editItemTitle: 'Editar item',
      itemTitleLabel: 'Pergunta de checagem',
      itemTitlePlaceholder: 'Ex.: Tirou o ferro da tomada?',
      itemSubtitleLabel: 'Nota curta de incentivo',
      itemSubtitlePlaceholder: 'Ex.: Uma olhadinha rápida pra sair sossegado.',
      itemPastLabel: 'Texto no histórico',
      itemPastPlaceholder: 'Ex.: Ferro fora da tomada',
      criticalToggle: 'Item crítico (destacar foto de prova)',
      criticalToggleDesc: 'Deixa o botão rápido de foto de prova em destaque neste item.',
      iconLabel: 'Escolha um ícone',
      save: 'Salvar',
      delete: 'Excluir',
      cancel: 'Cancelar',
      scenariosTitle: 'Cenários de Saída',
      newScenarioPlaceholder: 'Nome do cenário (ex.: Academia, Sítio)',
      addScenario: 'Adicionar cenário',
      activeTag: 'Ativo',
      builtInTag: 'Padrão',
      newRoutineTitle: 'Nova rotina de lembrete',
      routineLabelInput: 'Nome do lembrete',
      routineLabelPlaceholder: 'Ex.: Saída pro trabalho',
      routineTimeLabel: 'Horário',
      routineDaysLabel: 'Dias',
      routineScenarioLabel: 'Cenário vinculado',
      photoProofTitle: 'Foto de prova',
      close: 'Fechar',
    },
    weather: {
      smartTag: 'Pensou por você',
      cardTitle: 'Sugestões Inteligentes de Clima',
      cardSubtitle: 'Um passo à frente do tempo (Open-Meteo)',
      cardDesc:
        'Acompanha chuva, queda de temperatura à noite, vento e sol forte perto de casa para colocar avisos úteis na sua lista automaticamente. Gratuito e sem cadastro.',
      eveningTemp: (temp) => `Noite ${temp}°C`,
      rainChance: (pct) => `Chuva ${pct}%`,
      refreshBtn: 'Atualizar previsão',
      refreshing: 'Atualizando...',
      calmDayHint: 'Tempo firme hoje — nenhum alerta extra de clima por enquanto.',
      simulatedBadge: 'Cenário de Teste',
      liveBadge: 'Ao vivo • Open-Meteo',
      testLabel: 'Teste os cartões de clima na hora:',
      simRain: '🌧️ Chuva',
      simCold: '🧥 Noite 8°C',
      simWind: '💨 Ventania',
      simSun: '☀️ Sol forte',
      simFreeze: '🥶 Geada',
      simStorm: '⛈️ Temporal',
      simTempSwing: '🧅 Gangorra',
      simPollen: '🌾 Pólen / Poeira',
      badgeLabel: 'Clima',
      backToLive: 'Voltar ao vivo',
      dismissSuggestion: 'Dispensar hoje',
      restoreDismissed: 'Mostrar sugestões dispensadas',
    },
    smartAlerts: {
      cardTitle: 'Alertas Inteligentes Ao Vivo',
      cardSubtitle: 'Bateria, pôr do sol, domingo à noite, boletos e vaga do carro',
      badgeLabel: 'Esperto',
      liveOnPhone: 'Ao vivo no aparelho',
      activeUnit: 'ativos',
      calmHint: 'Tudo calmo agora — os cartões espertos aparecem sozinhos quando algum sinal dispara.',
      previewToggle: 'Testar gatilhos ao vivo',
      simBattery: '🔋 Bateria fraca',
      simSunset: '🌆 Pôr do sol',
      simSunday: '📅 Domingo à noite',
      simMonthEnd: '💸 Fim do mês',
      simLateNight: '🌙 Madrugada',
      simStaleParking: '🅿️ Vaga antiga',
      simTomorrowRain: '🥾 Chuva amanhã',
      moreAlertsBtn: (count) => `+${count} ${count === 1 ? 'alerta ao vivo' : 'alertas ao vivo'}`,
      hideExtraBtn: 'Ocultar alertas extras',
    },
    backup: {
      sectionTitle: 'BACKUP LOCAL DOS DADOS',
      desc: 'Exporte seus cenários, itens personalizados e o Boletim da Paz em JSON ou restaure em outro aparelho.',
      exportBtn: 'Exportar backup',
      importBtn: 'Restaurar backup',
      exportModalTitle: 'Dados do Backup (JSON)',
      copyBtn: 'Copiar',
      copiedMsg: 'Backup copiado para a área de transferência ✓',
      shareBtn: 'Compartilhar / Salvar',
      importModalTitle: 'Restaurar de um Backup',
      importPlaceholder: 'Cole aqui o texto JSON do backup que você exportou antes...',
      restoreBtn: 'Restaurar',
      restoreSuccess: (scenarios, sessions) =>
        `${scenarios} cenários e ${sessions} registros restaurados com sucesso ✓`,
      errorEmpty: 'Cole primeiro o texto JSON do backup.',
      errorInvalidJson: 'JSON inválido — confira se você copiou o backup inteiro.',
      errorInvalidSchema: 'Esse texto não é um backup válido do “Tem certeza?”.',
    },
    widget: {
      cardTitle: 'Widget de Tela Bloqueada & Início',
      cardSubtitle: 'Alívio em meio segundo sem nem abrir o app',
      badgeNative: 'Nativo Ativo',
      badgeLivePreview: 'Prévia Ao Vivo',
      tabLockScreen: 'Tela Bloqueada',
      tabHomeScreen: 'Tela Inicial',
      instantReliefTitle: 'Paz num piscar de olhos',
      instantReliefDesc:
        'Assim que você termina sua conferência, os widgets da Tela Bloqueada e da Tela Inicial atualizam sozinhos com o horário.',
      showWeatherLabel: 'Mostrar dica de clima no widget',
      showWeatherDesc: 'Inclui avisos de chuva ou frente fria numa linha compacta no widget.',
      syncNow: 'Atualizar widget agora',
      lastSynced: (time) => `Última atualização: ${time}`,
      setupHint:
        'Em builds nativos de Desenvolvimento/Produção, adicione o “Tem certeza?” direto pela galeria de widgets do iOS ou Android.',
      syncedBannerTitle: 'Widget atualizado ✓',
      syncedBannerBody: 'Os widgets da Tela Bloqueada e da Tela Inicial já estão com o seu status mais recente.',
    },
    optionalChecks: {
      buttonLabel: 'Personalizar',
      modalTitle: 'Personalizar Lista',
      modalSubtitle: (scenarioName) =>
        `Ative ou desative checagens padrão e opcionais para “${scenarioName}”, ou crie as suas.`,
      activeCount: (count) => `${count} ${count === 1 ? 'ativo' : 'ativos'}`,
      catAll: 'Tudo',
      catDefaults: '📌 Padrão',
      catSelfCare: '💧 Saúde & Cuidado',
      catPersonalPrep: '🌸 Visual & Bolsa',
      catPetsPlants: '🐾 Pets & Plantas',
      catHomeSafety: '🔒 Segurança de Casa',
      catHomeCare: '🏠 Rotina de Casa',
      catBagPrep: '🎒 Mochila & Bolsa',
      catTransport: '🚗 Transporte & Carro',
      catSocialEtiquette: '🌍 Rua & Convívio',
      catTravelOutdoors: '🏕️ Viagem & Ar Livre',
      catSpecialEvents: '🎉 Datas & Festas',
      catNight: '🌙 Noite',
      catSportFamily: '🏋️ Treino & Família',
      catCustom: '✨ Meus itens',
      customInputPlaceholder: 'Crie seu próprio item (ex.: Pegou colírio?)',
      customAddBtn: 'Criar & Ativar',
      customEmpty: 'Você ainda não criou itens próprios. Adicione ali em cima pra ligar e desligar quando quiser.',
      customBadge: 'Seu item',
      criticalOn: 'CRÍTICO',
      criticalOff: 'Marcar crítico',
      searchPlaceholder: 'Buscar item (fogão, carro, boleto, alarme...)',
      searchResultsCount: (count) => `${count} ${count === 1 ? 'resultado' : 'resultados'}`,
      searchAllCategories: 'Buscando em todas as categorias',
      searchClear: 'Limpar',
      searchEmptyTitle: (query) => `Nenhum item pronto encontrado para “${query}”.`,
      searchAddCustomBtn: (query) => `Criar e ativar “${query}” como item próprio`,
      doneBtn: 'Pronto',
    },
    troll: {
      cardTitle: 'Alertas Zueiros & Troll',
      cardSubtitle: 'Te cutuca com humor e previsão do tempo se você sumir hoje',
      cardDesc:
        'Se você não conferiu nada hoje e tem chuva, friagem ou ventania lá fora, o app manda uma cutucada diferente a cada vez. Fez a checagem? Fica pra amanhã.',
      statusCheckedToday: (time) => `Conferido hoje ✓ Próxima cutucada amanhã às ${time}`,
      statusWaitingToday: (time, weatherLabel) =>
        `Ainda não conferiu hoje • ${time} (${weatherLabel})`,
      statusTomorrow: (time) => `Próxima cutucada zueira: amanhã às ${time}`,
      timeLabel: 'Horário da cutucada',
      testRandomBtn: 'Mandar Alerta Zueiro Agora',
      ctxRain: '🌧️ Chuva',
      ctxCold: '🧥 Frio',
      ctxWind: '💨 Vento',
      ctxSun: '☀️ Sol',
      ctxGeneral: '🚪 Geral',
      weatherTagRain: 'Alerta de chuva',
      weatherTagCold: 'Noite fria',
      weatherTagWind: 'Ventania',
      weatherTagSun: 'Sol forte',
      weatherTagGeneral: 'Checagem geral',
    },
    weekdaysShort: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
  },

  scenarios: {
    'daily-departure': 'Dia a dia',
    'work-school': 'Trabalho / Estudos',
    'vacation-trip': 'Férias',
    'before-bed': 'Noite',
    'intl-flight': 'Voo / Exterior',
    'visiting-nightout': 'Rolê / Visita',
    'bike-outdoor': 'Bike / Ar livre',
    'beach-summer': 'Praia / Verão',
    'special-event': 'Festa / Evento',
    'exam-official': 'Prova / Compromisso',
    'hospital-doctor': 'Hospital / Médico',
    'hosting-guests': 'Receber visitas',
    'road-trip': 'Pé na estrada',
  },

  hiddenItemIds: ['opt-clean-socks', 'visit-socks', 'opt-holiday-cash-treats'],

  items: {
    // === DAILY DEPARTURE ===
    'door-lock': {
      title: 'Trancou a porta?',
      subtitle: 'A paz de casa começa na fechadura.',
      pastLabel: 'Porta trancada',
      jokes: [
        'Voltar do elevador pra testar a maçaneta não conta como cardio.',
        'Marca logo pra não puxar a maçaneta mais três vezes igual teste de resistência.',
        'Seu cérebro vai abrir uma CPI sobre essa fechadura assim que você virar a esquina.',
      ],
    },
    'ac-off': {
      title: 'Desligou o ar-condicionado?',
      subtitle: 'O planeta e a conta de luz agradecem.',
      pastLabel: 'Ar-condicionado desligado',
      jokes: [
        'O sofá vazio não precisa de 20°C padrão suíte presidencial.',
        'Desliga antes que a conta de luz venha com cara de parcela de carro.',
        'Não deixa o relógio de luz correndo maratona sozinho enquanto você tá fora.',
      ],
    },
    'stove-off': {
      title: 'Conferiu o fogão e o gás?',
      subtitle: 'Casa segura, cabeça tranquila.',
      pastLabel: 'Fogão conferido',
      jokes: [
        'Vamos deixar o caminhão dos bombeiros só no noticiário.',
        'Olha os botões com calma — sua memória só aceita prova visual.',
        'Tira uma foto agora pra não passar a tarde debatendo com a própria cabeça.',
      ],
    },
    'keys-taken': {
      title: 'Pegou as chaves?',
      subtitle: 'Não fique do lado de fora!',
      pastLabel: 'Chaves na mão',
      jokes: [
        'Confere agora ou já deixa o Pix pronto pro chaveiro de domingo.',
        'Se não tá fazendo barulhinho no bolso ou na bolsa, meia-volta já.',
        'Bater a porta com a chave dentro dá um envelhecimento instantâneo de 4 anos.',
      ],
    },
    'wallet-taken': {
      title: 'Tá com a carteira?',
      subtitle: 'Documento e cartão garantidos pro dia.',
      pastLabel: 'Carteira na mão',
      jokes: [
        'Evita aquele silêncio tenso no caixa procurando se o Pix vai carregar sem sinal.',
        'Lavar louça pra pagar a conta do barzinho infelizmente não cola mais.',
        'RG, cartão ou um trocado — pelo menos um deles precisa sair de casa com você.',
      ],
    },
    'phone-taken': {
      title: 'Tá com o celular?',
      subtitle: 'Conectado pro que der e vier.',
      pastLabel: 'Celular na mão',
      jokes: [
        'Você tá lendo isso nele agora, mas garante esse pontinho verde grátis.',
        'Dedicado a quem entra em pânico procurando o celular com ele na própria mão.',
        'Celular tá aí — agora só torcer pra bateria não estar em 9%.',
      ],
    },
    'opt-car-parked-location': {
      title: 'Salvou onde estacionou o carro?',
      subtitle: 'Salva o ponto exato no GPS assim que você marcar.',
      pastLabel: 'Local do estacionamento salvo',
      jokes: [
        'Chega da novela “era no G3 amarelo ou no G2 verde?” no shopping.',
        'Um toque salva o GPS e poupa 15 minutos rodando o quarteirão apertando o alarme.',
        'Marca agora pra não sair fingindo que tá só passeando pelo estacionamento.',
      ],
    },
    'opt-medications': {
      title: 'Tomou seu remédio?',
      subtitle: 'Configure lembretes de hora em hora ou diários pra não pular dose.',
      pastLabel: 'Remédio tomado',
      jokes: [
        'Fim do clássico mistério diário: “eu tomei hoje ou foi ontem?”.',
        'Um gole d’água e um toque — zero dúvida se precisa tomar de novo.',
        'Deixar pra “daqui a pouco” é o jeito mais rápido de lembrar só às 22h.',
      ],
    },

    // === WORK / SCHOOL ===
    'work-door': {
      title: 'Trancou a porta antes de sair?',
      subtitle: 'Pra render no dia sem a cabeça voltar pra casa.',
      pastLabel: 'Porta trancada',
      jokes: [
        'Não trava no meio da reunião pensando se deixou a porta encostada.',
        'Voltar do portão atrasa o expediente e acaba com o seu humor.',
        'Tranca conferida, uma aba a menos aberta na sua cabeça hoje.',
      ],
    },
    'work-laptop': {
      title: 'Notebook e carregador na mochila?',
      subtitle: 'Energia garantida até o fim do expediente.',
      pastLabel: 'Notebook e carregador na mochila',
      jokes: [
        'Chegar com a mochila leve demais dá um arrepio que café nenhum cura.',
        'Notebook sem carregador transforma 8% de bateria em filme de suspense.',
        'O notebook foi — agora confere se o carregador não ficou dormindo na tomada.',
      ],
    },
    'work-badge': {
      title: 'Crachá / carteirinha tá com você?',
      subtitle: 'Passe direto pela catraca sem fila nem perrengue.',
      pastLabel: 'Crachá na mão',
      jokes: [
        'Poupa cinco minutos de encarada constrangedora com a portaria.',
        'Andar com adesivo de visitante faz você parecer estagiário de primeiro dia.',
        'Olha agora pra não virar a mochila de ponta-cabeça na frente da catraca.',
      ],
    },
    'work-headphones': {
      title: 'Pegou o fone de ouvido?',
      subtitle: 'O trajeto fica mil vezes melhor com trilha sonora.',
      pastLabel: 'Fone de ouvido na mão',
      jokes: [
        'Salvação contra vídeo no último volume no ônibus ou metrô.',
        'O estojo tá no bolso — mas os dois fones estão mesmo lá dentro?',
        'Sair sem fone faz um trajeto de 20 minutos parecer viagem interestadual.',
      ],
    },

    // === VACATION ===
    'trip-stove-plugs': {
      title: 'Fogão, ferro e tomadas desligados?',
      subtitle: 'A checagem número 1 antes de viajar.',
      pastLabel: 'Fogão e tomadas conferidos',
      jokes: [
        'Não passa as férias na praia assombrado pelo fantasma do ferro na tomada.',
        'Deixa a TV, a cafeteira e o micro-ondas tirarem folga junto com você.',
        'Tira tudo da tomada agora e aproveita a viagem sem olhar pro teto.',
      ],
    },
    'trip-water': {
      title: 'Registro de água e janelas fechados?',
      subtitle: 'Casa protegida faça sol ou temporal.',
      pastLabel: 'Registro e janelas fechados',
      jokes: [
        'Volte pra uma sala de estar, não pra uma piscina coberta surpresa.',
        'Cinco segundos aqui evitam o vizinho de baixo te mandando foto do teto.',
        'Se cair um temporal de verão, pelo menos sua cortina não vai tomar banho.',
      ],
    },
    'trip-passport': {
      title: 'Passaporte, passagens e RG separados?',
      subtitle: 'Conferência final antes de fechar o zíper.',
      pastLabel: 'Documentos de viagem separados',
      jokes: [
        'Evita o clássico infarto no portão de embarque lembrando do RG na mesa.',
        'A passagem tá no app, mas o documento com foto ainda precisa viajar junto.',
        'Confere agora pra não dar tchau pro avião pelo vidro do terminal.',
      ],
    },
    'trip-door': {
      title: 'Porta principal trancada com duas voltas?',
      subtitle: 'Viaje leve sabendo que está tudo fechado.',
      pastLabel: 'Porta trancada com duas voltas',
      jokes: [
        'Duas voltas na chave + foto de prova = férias sem neura.',
        'Ninguém merece pedir pro motorista do aplicativo dar meia-volta na avenida.',
        'Confirma agora e arrasta essa mala sem olhar pra trás.',
      ],
    },

    // === BEFORE BED ===
    'bed-door': {
      title: 'Porta da frente trancada?',
      subtitle: 'Pra dormir sem levantar no meio da madrugada.',
      pastLabel: 'Porta trancada pra dormir',
      jokes: [
        'Sair debaixo da coberta pra checar a tranca é o esporte mais sofrido do mundo.',
        'Evita ficar às 2h da manhã encarando o teto na dúvida se passou a chave.',
        'Tranca agora e garante sono direto até o despertador.',
      ],
    },
    'bed-stove': {
      title: 'Fogão e forno apagados?',
      subtitle: 'Cozinha encerrada por hoje.',
      pastLabel: 'Fogão e forno apagados',
      jokes: [
        'Confere se não ficou nada cozinhando em fogo baixo escondido.',
        'Cozinha fechou o expediente — agora é sua vez de descansar.',
        'Uma olhada rápida nos botões poupa uma caminhada sonâmbula à 1h da manhã.',
      ],
    },
    'bed-lights': {
      title: 'Janelas fechadas e luzes extras apagadas?',
      subtitle: 'Noite silenciosa e sem desperdício.',
      pastLabel: 'Janelas e luzes conferidas',
      jokes: [
        'O abajur da sala não precisa fazer plantão guardando o sofá vazio.',
        'Fecha as janelas pra não acordar de madrugada com chuva batendo no piso.',
        'Luz apagada, quarto escurinho e conta de energia em paz.',
      ],
    },

    // === INTL FLIGHT ===
    'flt-passport-visa': {
      title: 'Passaporte, visto e cartão de embarque prontos?',
      subtitle: 'Zero correria na fila do check-in.',
      pastLabel: 'Passaporte e embarque prontos',
      jokes: [
        'Mantém seus batimentos normais quando chegar na frente do guichê.',
        'Passaporte vencido ou esquecido na gaveta é roteiro de filme de terror.',
        'Confere tudo na pasta agora e embarca igual viajante experiente.',
      ],
    },
    'flt-adapter-powerbank': {
      title: 'Adaptador de tomada e powerbank na bagagem de mão?',
      subtitle: 'Powerbank vai sempre na cabine, nunca na mala despachada.',
      pastLabel: 'Adaptador e powerbank na cabine',
      jokes: [
        'Despachar powerbank é convite VIP pra ouvir seu nome no alto-falante do aeroporto.',
        'Chegar em outro país com tomada incompatível e 5% de bateria é perrengue puro.',
        'Deixa o adaptador fácil na mochila pra não caçar tomada no saguão.',
      ],
    },
    'flt-currency-cards': {
      title: 'Cartão internacional desbloqueado e moeda reserva?',
      subtitle: 'Salva na hora do táxi ou da maquininha teimosa.',
      pastLabel: 'Cartões e câmbio prontos',
      jokes: [
        'Evita aquele bipe constrangedor de “cartão recusado” fora do país.',
        'Aviso de viagem ativado no app do banco poupa meia hora de suor frio.',
        'Um pouco de dinheiro em espécie ainda salva quando o táxi não passa cartão.',
      ],
    },
    'flt-headphones': {
      title: 'Fone, travesseiro de pescoço e conforto de voo?',
      subtitle: 'Seus melhores amigos em horas de poltrona.',
      pastLabel: 'Kit de voo separado',
      jokes: [
        'Poupa seus ouvidos de horas seguidas de barulho de turbina.',
        'Voo longo sem fone carregado parece durar duas semanas.',
        'Leva o fone e uma blusinha — o ar-condicionado do avião nunca tem meio-termo.',
      ],
    },
    'flt-home-lock': {
      title: 'Tomadas, registro de água e tranca dupla em casa?',
      subtitle: 'Decole com a cabeça 100% nas férias.',
      pastLabel: 'Casa fechada pro voo',
      jokes: [
        'A dez mil metros de altitude não dá pra voltar e checar o fogão.',
        'Registro fechado, tomadas soltas, porta trancada — casa em modo avião também.',
        'Faz a ronda final agora pra não remoer isso durante a escala.',
      ],
    },

    // === VISITING / NIGHT OUT ===
    'visit-socks': {
      title: 'Meias limpas e sem furo?',
      subtitle: 'Sem surpresa se precisar tirar o tênis em casa alheia.',
      pastLabel: 'Meias conferidas',
      jokes: [
        'Acaba com o desespero silencioso de descobrir um dedão dando oi na sala.',
        'Par combinado e inteiro — aprovação imediata na porta.',
        'Cinco segundos olhando pro pé evitam esconder a ponta do dedo a noite inteira.',
      ],
    },
    'visit-perfume': {
      title: 'Perfume passado e conferida no espelho?',
      subtitle: 'Cheiroso e alinhado pro rolê.',
      pastLabel: 'Visual e perfume conferidos',
      jokes: [
        'Dá aquela conferida pra não descobrir etiqueta pra fora só na foto do rolê.',
        'Cheiroso na medida certa — nem sem nada, nem banho de perfume no elevador.',
        'Cabelo no lugar, roupa alinhada: pronto pra chegar chegando.',
      ],
    },
    'visit-gift-keys': {
      title: 'Mimo pra visita e chaves de casa na mão?',
      subtitle: 'Chega bonito e volta pra casa sem perrengue.',
      pastLabel: 'Mimo e chaves na mão',
      jokes: [
        'Não esquece a sobremesa em cima da pia nem a chave de casa na volta.',
        'Chegar tarde do rolê e descobrir que ficou sem chave é castigo demais.',
        'Leva o agrado na mão e a chave no bolso — combo sem erro.',
      ],
    },
    'visit-message': {
      title: 'Mandou um “tô saindo” rápido?',
      subtitle: 'Um toque avisa quem importa e acalma todo mundo.',
      pastLabel: 'Aviso de saída enviado',
      jokes: [
        'Manda um toque rápido antes que comecem as ligações em sequência.',
        'Avise que saiu e ganhe paz no WhatsApp pelo resto da noite.',
        'Um segundo mandando mensagem evita cinco áudios preocupados depois.',
      ],
    },

    // === BIKE / OUTDOORS ===
    'bike-gear': {
      title: 'Capacete, cadeado e luzinhas da bike prontos?',
      subtitle: 'Pedale seguro e estacione sem susto.',
      pastLabel: 'Equipamento da bike pronto',
      jokes: [
        'Capacete afivelado, cadeado na mochila, pisca-alerta aceso — só vai.',
        'Deixar a bike sem cadeado é basicamente colocar placa de doação.',
        'Luzinha traseira carregada garante que os carros te vejam de longe.',
      ],
    },
    'bike-water': {
      title: 'Garrafa d’água, camiseta reserva e protetor?',
      subtitle: 'Hidratação garantida pro trajeto inteiro.',
      pastLabel: 'Água e protetor separados',
      jokes: [
        'Acabar a água no meio da subida é cena de sofrimento real.',
        'Protetor solar agora evita marca de camiseta que dura o trimestre inteiro.',
        'Camiseta seca na mochila é luxo puro depois do pedal.',
      ],
    },
    'bike-firstaid': {
      title: 'Band-aid e bateria do celular cheios?',
      subtitle: 'Preparado pra qualquer imprevisto no caminho.',
      pastLabel: 'Kit rápido e bateria conferidos',
      jokes: [
        'Dois band-aids não pesam nada até a hora em que o pedal dá emoção demais.',
        'Sair pra trilha ou parque com 14% de bateria é pedir pra testar a sorte.',
        'Celular carregado garante o mapa, a música e o socorro se precisar.',
      ],
    },
    'bike-door': {
      title: 'Casa trancada e chave num bolso com zíper?',
      subtitle: 'Sem ficar trancado pra fora suado depois do pedal.',
      pastLabel: 'Porta e chave garantidas',
      jokes: [
        'Ficar pra fora de casa pingando suor pós-pedal é humilhação nível máximo.',
        'Bolso sem zíper ama soltar a chave bem no meio da ciclovia.',
        'Fecha o zíper direitinho e pedala sem medo de perder a chave.',
      ],
    },

    // === BEACH / SUMMER ===
    'beach-towel-swim': {
      title: 'Toalha, roupa de banho e chinelo na bolsa?',
      subtitle: 'Pra não cair no clássico “esqueci a toalha”.',
      pastLabel: 'Básico de praia na bolsa',
      jokes: [
        'Chegar na praia sem toalha significa secar ao vento igual roupa no varal.',
        'Havaianas no pé, roupa de banho garantida — agora sim é dia de praia.',
        'Confere agora pra não pagar o triplo numa canga improvisada na areia.',
      ],
    },
    'beach-spf-hat': {
      title: 'Protetor solar, óculos escuros e boné?',
      subtitle: 'Deixa o visual camarão cozido longe de você.',
      pastLabel: 'Proteção solar na bolsa',
      jokes: [
        'Leva o protetor ou amanhã até a camiseta vai doer no ombro.',
        'Sol de meio-dia brasileiro não perdoa nem quem diz que “nunca descasca”.',
        'Óculos escuro na cara salva os olhos e ainda melhora 100% das fotos.',
      ],
    },
    'beach-bug-pouch': {
      title: 'Repelente e capinha à prova d’água?',
      subtitle: 'Celular longe da areia e fim de tarde sem borrachudo.',
      pastLabel: 'Repelente e capinha na bolsa',
      jokes: [
        'Areia na entrada do carregador é um drama que dura três semanas.',
        'Sem repelente no fim da tarde você vira rodízio liberado pros mosquitos.',
        'Protege o celular da água e a pele dos pernilongos — vitória dupla.',
      ],
    },
    'beach-faucet-door': {
      title: 'Torneira do quintal, ar-condicionado e porta conferidos?',
      subtitle: 'Mergulhe tranquilo sabendo que a casa tá fechada.',
      pastLabel: 'Casa segura antes da praia',
      jokes: [
        'Ninguém merece boiar no mar pensando se deixou o ar-condicionado torando.',
        'Confere a porta e as torneiras agora pra curtir a areia sem culpa.',
        'Casa fechadinha = cabeça livre só pra escolher milho ou queijo coalho.',
      ],
    },

    // === SPECIAL EVENT ===
    'evt-gift-envelope': {
      title: 'Presente, envelope ou cartão da festa separados?',
      subtitle: 'Zero suor frio na porta da festa.',
      pastLabel: 'Presente separado',
      jokes: [
        'Chegar no salão e lembrar do presente em cima da cama é puro desespero.',
        'Confere na mão antes de entrar no carro — presente esquecido não abraça ninguém.',
        'Garante o envelope agora e chega na festa sem passar vergonha.',
      ],
    },
    'evt-gift-tag': {
      title: 'Tirou a etiqueta de preço e assinou o cartão?',
      subtitle: 'Deixar o preço colado vira história eterna no grupo da família.',
      pastLabel: 'Etiqueta e cartão conferidos',
      jokes: [
        'Etiqueta de preço no presente rende piada pelos próximos cinco natais.',
        'Cartão sem assinatura faz todo mundo brincar de detetive na mesa de presentes.',
        'Arranca o preço e assina seu nome bonito antes de sair.',
      ],
    },
    'evt-ticket-qr': {
      title: 'Ingresso / convite QR salvo e bateria cheia?',
      subtitle: 'Tira print do QR agora — sinal sempre some na entrada.',
      pastLabel: 'Ingresso / QR pronto',
      jokes: [
        'O 5G sempre decide tirar férias bem na frente do segurança da portaria.',
        'Print do QR na galeria é a diferença entre entrar sorrindo ou suar na fila.',
        'Bateria acima de 50% garante a entrada, as fotos e a volta pra casa.',
      ],
    },
    'evt-spare-shoes': {
      title: 'Calçado confortável reserva no carro ou na bolsa?',
      subtitle: 'Seu eu de duas horas de festa vai te aplaudir de pé.',
      pastLabel: 'Calçado reserva separado',
      jokes: [
        'Achar um chinelo ou tênis no porta-malas às 2h da manhã parece prêmio de loteria.',
        'Salto ou sapato social novo é lindo até a terceira música na pista.',
        'Leva o plano B pro pé e aguenta a festa até o último brigadeiro.',
      ],
    },
    'evt-stain-kit': {
      title: 'Lenço tira-mancha / mini alfinete na bolsa?',
      subtitle: 'Zero pânico se o molho mirar bem na sua roupa.',
      pastLabel: 'Kit emergência da roupa pronto',
      jokes: [
        'Roupa clara tem um ímã natural pra molho de tomate e café.',
        'Um alfinete minúsculo salva barra solta, alça rebelde e botão fujão.',
        'Vai preparado pra qualquer acidente de mesa virar só história engraçada.',
      ],
    },
    'evt-outfit-ironed': {
      title: 'Roupa passada, zíperes e acessórios no lugar?',
      subtitle: 'Última olhada no espelho antes de sair pras fotos.',
      pastLabel: 'Look do evento conferido',
      jokes: [
        'Evita descobrir gola torta ou fio puxado só quando as fotos saírem.',
        'Dá um giro rápido no espelho e confere se nenhum botão tá por um fio.',
        'Tudo alinhado da cabeça aos pés — pode ir brilhar na festa.',
      ],
    },

    // === EXAM / OFFICIAL ===
    'exm-entry-id': {
      title: 'Cartão de confirmação / protocolo e documento com foto?',
      subtitle: 'A checagem nº 1 pra ninguém te barrar no portão.',
      pastLabel: 'Comprovante e RG na mão',
      jokes: [
        'Esquecer o RG na porta de prova é o pesadelo oficial dos atrasados.',
        'Documento com foto original na pasta — foto no celular nem sempre passa.',
        'Confere duas vezes agora e entra na sala com o coração em paz.',
      ],
    },
    'exm-docs-photo': {
      title: 'Fotos 3x4, cópias e formulários assinados na pasta?',
      subtitle: 'Escape da temida frase “faltou uma xerox simples”.',
      pastLabel: 'Documentos oficiais conferidos',
      jokes: [
        'Nada destrói mais o dia do que ouvir “faltou só uma cópia” no guichê.',
        'Leva uma cópia a mais — cartório e repartição sempre inventam uma surpresa.',
        'Pasta conferida, zero corrida desesperada atrás de papelaria na esquina.',
      ],
    },
    'exm-pens': {
      title: 'Caneta preta/azul transparente, lápis e borracha?',
      subtitle: 'Sem pedir caneta emprestada na hora H.',
      pastLabel: 'Canetas e material separados',
      jokes: [
        'Leva duas canetas transparentes porque uma sempre decide falhar na hora da assinatura.',
        'Nada mais tenso do que implorar caneta pro desconhecido da carteira ao lado.',
        'Material testado no rascunho = tranquilidade total na mesa.',
      ],
    },
    'exm-no-metal': {
      title: 'Tirou relógio, metais e itens proibidos?',
      subtitle: 'Evite a correria procurando guarda-volumes no portão.',
      pastLabel: 'Itens proibidos retirados',
      jokes: [
        'Deixa smartwatch e acessórios extras em casa pra não passar aperto na revista.',
        'Evita ficar procurando onde guardar suas coisas faltando 3 minutos pro fechamento.',
        'Quanto menos tralha no bolso, mais rápido você entra na sala.',
      ],
    },
    'exm-phone-silent': {
      title: 'Celular no silencioso total e alarmes desligados?',
      subtitle: 'Mantenha a sala silenciosa sem sustos.',
      pastLabel: 'Celular silenciado',
      jokes: [
        'Um toque de celular no meio de uma sala em silêncio envelhece 10 anos na hora.',
        'Desliga o alarme também — ele adora tocar mesmo no modo silencioso.',
        'Silencioso ativado, zero chance de virar o centro das atenções sem querer.',
      ],
    },
    'exm-slides-backup': {
      title: 'Currículo impresso / apresentação salva offline?',
      subtitle: 'Wi-Fi de sala de reunião nunca te derruba se você tem cópia.',
      pastLabel: 'Backup de slides / currículo pronto',
      jokes: [
        'O Wi-Fi da sala sempre cai no segundo exato em que você abre o arquivo na nuvem.',
        'PDF salvo no aparelho e no pendrive faz você parecer profissional nível máximo.',
        'Plano B offline na mão = apresentação lisinha sem suor frio.',
      ],
    },

    // === HOSPITAL / DOCTOR ===
    'doc-fasting': {
      title: 'Jejum em dia? (Exame de sangue / horário de remédio)',
      subtitle: 'Não deixe um gole automático de café cancelar o laboratório.',
      pastLabel: 'Preparo de jejum conferido',
      jokes: [
        'Segura a mão no cafezinho automático pra não ter que remarcar o exame.',
        'Conferiu se pode tomar água e o remédio de uso contínuo? Melhor olhar agora.',
        'Passar fome cedo e descobrir que quebrou o jejum sem querer é tristeza pura.',
      ],
    },
    'doc-results-id': {
      title: 'Exames antigos, receitas, RG e carteirinha do convênio?',
      subtitle: 'Tudo na mão na hora em que o médico perguntar.',
      pastLabel: 'Exames e carteirinha prontos',
      jokes: [
        'Puxar o exame antigo da pasta na hora que o médico pede dá um orgulho danado.',
        'RG, carteirinha ou cartão SUS separados poupam meia hora na recepção.',
        'Se o resultado tá no PDF, já baixa offline — hospital é campeão de sinal fraco.',
      ],
    },
    'doc-meds-allergy': {
      title: 'Lista de remédios atuais e alergias anotada?',
      subtitle: 'Sem tentar adivinhar nome de remédio dentro do consultório.',
      pastLabel: 'Lista de remédios e alergias pronta',
      jokes: [
        'Chega de tentar descrever “aquele comprimidinho azul que começa com P”.',
        'Anotou a dosagem certinha? O médico agradece e a consulta rende o dobro.',
        'Lista no bloco de notas salva quando dá branco bem na frente do doutor.',
      ],
    },
    'doc-appointment': {
      title: 'Horário, bloco/andar da clínica e estacionamento vistos?',
      subtitle: 'Chegue com calma sem correr pelos corredores.',
      pastLabel: 'Logística da consulta conferida',
      jokes: [
        'Poupa a maratona entre o Anexo A e a Torre C faltando dois minutos.',
        'Confere o endereço exato — clínica com duas unidades já enganou muita gente.',
        'Sair cinco minutos antes muda o humor da consulta inteira.',
      ],
    },

    // === HOSTING GUESTS ===
    'hst-bathroom': {
      title: 'Toalha limpa, sabonete, papel higiênico e lixinho OK?',
      subtitle: 'A lendária vistoria de 5 minutos antes da visita tocar o interfone.',
      pastLabel: 'Banheiro das visitas pronto',
      jokes: [
        'A inspeção de banheiro pré-visita mais rápida e eficaz do Brasil.',
        'Rolo de papel reserva à vista evita qualquer situação diplomática delicada.',
        'Toalhinha de rosto cheirosa já ganha nota 10 antes do café.',
      ],
    },
    'hst-drinks-tea': {
      title: 'Bebidas gelando, gelo e café prontos?',
      subtitle: 'Zero pânico de “esqueci de botar a bebida pra gelar” na campainha.',
      pastLabel: 'Bebidas e café no jeito',
      jokes: [
        'Salvação contra aquele susto na hora do interfone lembrando da bebida quente.',
        'Água gelada e cafezinho no jeito — hospitalidade brasileira raiz.',
        'Confere o gelo agora pra não depender de milagre do congelador em 10 minutos.',
      ],
    },
    'hst-entry-slippers': {
      title: 'Entrada livre e espaço pros casacos e bolsas?',
      subtitle: 'Recepção acolhedora assim que a porta abrir.',
      pastLabel: 'Entrada organizada pras visitas',
      jokes: [
        'Receba as visitas sem precisar fazer pista de obstáculos com os tênis da entrada.',
        'Um espacinho livre pras bolsas e casacos deixa todo mundo à vontade na hora.',
        'Entrada arrumadinha já passa aquela energia de casa caprichada.',
      ],
    },
    'hst-wifi-scent': {
      title: 'Ambiente ventilado, clima bom e senha do Wi-Fi fácil?',
      subtitle: 'Sem se jogar atrás do roteador pra ler 16 letras minúsculas.',
      pastLabel: 'Ambiente e Wi-Fi prontos',
      jokes: [
        'Evita ter que escalar atrás do móvel com lanterna pra ditar a senha do Wi-Fi.',
        'Casa fresquinha e senha pronta no copiar-e-colar: anfitrião nota mil.',
        'A primeira pergunta de toda visita é “qual é o Wi-Fi?” — já deixa no gatilho.',
      ],
    },

    // === ROAD TRIP ===
    'rdt-hgs-tires': {
      title: 'Tag de pedágio (Sem Parar), calibragem dos pneus e água do limpador OK?',
      subtitle: 'Sem cancela travada no pedágio nem para-brisa embaçado na rodovia.',
      pastLabel: 'Pedágio, pneus e limpador conferidos',
      jokes: [
        'Evita a cancela do Sem Parar não abrir e o coral de buzinas atrás de você.',
        'Pneu calibrado economiza combustível e evita perrengue no acostamento.',
        'Água do limpador cheia salva quando pega sereno ou lama na estrada.',
      ],
    },
    'rdt-emergency-kit': {
      title: 'Estepe calibrado, triângulo, macaco e lanterna no porta-malas?',
      subtitle: 'A gente torce pra não usar, mas agradece muito se precisar.',
      pastLabel: 'Kit de emergência do carro OK',
      jokes: [
        'Descobrir que o estepe tá murcho bem na hora do pneu furado é teste de paciência.',
        'Triângulo e macaco no lugar dão aquela paz silenciosa em qualquer estrada.',
        'Confere o porta-malas hoje pra não depender só de boa vontade na rodovia.',
      ],
    },
    'rdt-car-tech': {
      title: 'Carregador veicular, suporte de celular e óculos escuros?',
      subtitle: 'GPS sempre com bateria e zero sol na cara.',
      pastLabel: 'Acessórios do carro prontos',
      jokes: [
        'Ver o GPS apagar com 4% de bateria numa estrada desconhecida dá arrepio.',
        'Suporte firme no painel evita o celular voando na primeira curva.',
        'Óculos escuro na mão salva no pôr do sol direto no para-brisa.',
      ],
    },
    'rdt-offline-maps': {
      title: 'Mapas offline e playlist da estrada baixados?',
      subtitle: 'Serra sem sinal nunca mais acaba com sua rota ou sua música.',
      pastLabel: 'Mapas e playlist offline prontos',
      jokes: [
        'Subida de serra ama engolir o 4G bem na hora da saída da rodovia.',
        'Playlist baixada garante cantoria no carro mesmo no meio do nada.',
        'Dois minutos baixando o mapa offline valem ouro na estrada.',
      ],
    },
    'rdt-road-snacks': {
      title: 'Água, lanchinhos de estrada e lencinho umedecido?',
      subtitle: 'Salva o humor em qualquer congestionamento surpresa.',
      pastLabel: 'Lanches e água separados',
      jokes: [
        'Passageiro com fome no trânsito parado é crise evitável — leva biscoito e água.',
        'Lencinho umedecido no porta-luvas resolve 90% dos perrengues de viagem.',
        'Garrafinha d’água e uns petiscos deixam até o pedágio parado mais leve.',
      ],
    },

    // === OPTIONAL CATALOG ===
    'opt-brush-teeth': {
      title: 'Escovou os dentes?',
      subtitle: 'Comece o dia com aquele frescor.',
      pastLabel: 'Dentes escovados',
      jokes: [
        'Evita as pessoas dando meio passo pra trás no meio da conversa.',
        'Dois minutinhos que salvam o seu bom-dia inteiro.',
        'Hálito fresco aprovado — pode falar de perto sem medo.',
      ],
    },
    'opt-drink-water': {
      title: 'Bebeu água hoje?',
      subtitle: 'Um copo já acorda o corpo inteiro.',
      pastLabel: 'Água bebida',
      jokes: [
        'Café preto infelizmente não conta como copo d’água, sinto informar.',
        'Toma um copão agora antes da dor de cabeça da tarde aparecer.',
        'Sua garrafinha tá olhando pra você pedindo atenção.',
      ],
    },
    'opt-skincare-spf': {
      title: 'Passou protetor solar / skincare?',
      subtitle: 'Trinta segundos de carinho com a pele.',
      pastLabel: 'Protetor / skincare aplicado',
      jokes: [
        'O sol continua trabalhando firme mesmo em dia nublado.',
        'Seu eu de daqui a 10 anos vai agradecer esses 30 segundos de protetor.',
        'Protetor no rosto passado — escudo UV ativado pro dia todo.',
      ],
    },
    'opt-breakfast-snack': {
      title: 'Tomou café da manhã ou levou um lanche?',
      subtitle: 'Não saia rodando na reserva.',
      pastLabel: 'Café / lanche garantido',
      jokes: [
        'Decisões tomadas de estômago vazio raramente terminam bem.',
        'Leva pelo menos uma fruta ou barrinha pra não ficar de mau humor às 11h.',
        'Sair só com café no estômago é esporte radical de alto risco.',
      ],
    },
    'opt-feed-pets': {
      title: 'Colocou ração e água fresca pro pet?',
      subtitle: 'Confira os potinhos antes de sair.',
      pastLabel: 'Pet alimentado e com água',
      jokes: [
        'Seu pet tá encarando o potinho vazio e te julgando em silêncio agora.',
        'Água fresquinha trocada = rabo abanando ou ronronado garantido na volta.',
        'Confere os dois potes pra sair sem aquele olhar dramático na porta.',
      ],
    },
    'opt-water-plants': {
      title: 'Regou as plantas?',
      subtitle: 'Suas plantinhas agradecem.',
      pastLabel: 'Plantas regadas',
      jokes: [
        'Até o cacto já tá te lançando um olhar seco de canto de olho.',
        'Um gole d’água agora evita voltar pra um drama botânico na sala.',
        'Plantinhas hidratadas, selva urbana oficialmente salva hoje.',
      ],
    },
    'opt-pet-safety': {
      title: 'Janelas, telas e varanda seguras pro seu pet?',
      subtitle: 'Garanta que seu bichinho fique 100% protegido em casa.',
      pastLabel: 'Segurança do pet conferida',
      jokes: [
        'Patas curiosas e fresta aberta nunca foram uma boa dupla.',
        'Tela conferida, porta da área fechada — seu pet fica seguro e você em paz.',
        'Três segundos checando a varanda evitam qualquer susto lá na frente.',
      ],
    },
    'opt-take-trash': {
      title: 'Precisa descer o lixo?',
      subtitle: 'Volte pra uma casa cheirosinha.',
      pastLabel: 'Lixo levado pra fora',
      jokes: [
        'Não deixa um perfume misterioso da cozinha te receber hoje à noite.',
        'Já que tá saindo mesmo, leva o saquinho e resolve em 10 segundos.',
        'Se o saco tá quase transbordando, seu eu da noite implora pra você levar agora.',
      ],
    },
    'opt-unplug-iron': {
      title: 'Tirou o ferro, cafeteira e eletros da tomada?',
      subtitle: 'Acabe com a neura nº 1 antes de fechar a porta.',
      pastLabel: 'Eletros fora da tomada',
      jokes: [
        '“Será que eu tirei o ferro da tomada?” é o maior clássico do terror doméstico.',
        'Olha o pino solto fora da tomada — sua memória ama essa imagem.',
        'Tira uma foto da tomada vazia e encerra o assunto pelo resto do dia.',
      ],
    },
    'opt-windows-balcony': {
      title: 'Fechou as janelas e a porta da varanda?',
      subtitle: 'Tranquilidade contra chuva de verão e ventania.',
      pastLabel: 'Janelas e varanda fechadas',
      jokes: [
        'Basta você sair de janela aberta pro temporal de verão aparecer do nada.',
        'Evita chegar em casa e encontrar uma poça artística no meio da sala.',
        'Tudo fechado: nem vento, nem chuva, nem pombo curioso entra hoje.',
      ],
    },
    'opt-appliances-off': {
      title: 'Conferiu a máquina de lavar / lava-louças?',
      subtitle: 'Sem surpresa de água ou energia enquanto você tá fora.',
      pastLabel: 'Máquina de lavar conferida',
      jokes: [
        'Confere se a máquina não tá dançando break pela área de serviço.',
        'Mangueira no lugar e ciclo conferido = piso seco na volta.',
        'Uma olhadinha rápida evita voltar pra um parque aquático na lavanderia.',
      ],
    },
    'opt-powerbank-cable': {
      title: 'Cabo de carregador / powerbank na bolsa?',
      subtitle: 'Fuja do modo sobrevivência com 3% de bateria na rua.',
      pastLabel: 'Carregador / powerbank na bolsa',
      jokes: [
        'Nada dá mais adrenalina do que pedir carro por app com 2% de bateria.',
        'Leva o cabo junto — powerbank sem cabo vira só um tijolinho caro.',
        'Bateria extra na mochila é a definição moderna de paz de espírito.',
      ],
    },
    'opt-headphones': {
      title: 'Pegou o fone de ouvido?',
      subtitle: 'Deixe o caminho muito mais agradável.',
      pastLabel: 'Fone na bolsa',
      jokes: [
        'Proteção essencial contra Reels no volume máximo no transporte.',
        'Abre a caixinha só pra ter certeza de que os fones estão lá dentro.',
        'Com fone na orelha até a fila do banco passa mais rápido.',
      ],
    },
    'opt-glasses-lens': {
      title: 'Tá com seus óculos de grau / de sol?',
      subtitle: 'Enxergue o dia inteiro com conforto.',
      pastLabel: 'Óculos na mão',
      jokes: [
        'Sem óculos de grau, placa de rua vira pintura abstrata.',
        'Procurou na mesa, na bolsa e já olhou em cima da própria cabeça?',
        'Óculos garantido: zero cara de quem tá tentando ler bula de longe.',
      ],
    },
    'opt-bottle-tote': {
      title: 'Garrafinha d’água / ecobag na bolsa?',
      subtitle: 'Bom pro planeta e ótimo pro seu bolso.',
      pastLabel: 'Garrafinha / ecobag na bolsa',
      jokes: [
        'Economize uns bons reais em água superfaturada na rua.',
        'Ecobag na mochila salva toda vez que “só vou passar no mercado rapidinho”.',
        'Garrafa cheia hoje, bolso feliz e zero sede fora de hora.',
      ],
    },
    'opt-package-return': {
      title: 'Pegou a encomenda, devolução ou algo emprestado?',
      subtitle: 'Aquela caixinha perto da porta tá te encarando a semana toda.',
      pastLabel: 'Encomenda / item separado',
      jokes: [
        'A caixa da devolução já faz parte da decoração da sala há cinco dias.',
        'Leva logo hoje antes que o prazo de troca acabe bem na sua cara.',
        'Devolver o que pegou emprestado mantém as amizades intactas.',
      ],
    },
    'opt-lunchbox-thermos': {
      title: 'Pegou a marmita / garrafa térmica?',
      subtitle: 'Marmita esquecida na pia nunca te perdoa.',
      pastLabel: 'Marmita / térmica na mão',
      jokes: [
        'A dor emocional de lembrar da marmita pronta na geladeira bem na hora do almoço.',
        'Térmica com café quentinho na mochila muda completamente a manhã.',
        'Confere se a tampa tá bem fechada pra não temperar o caderno na mochila.',
      ],
    },
    'opt-tissues-wipes': {
      title: 'Lenço de papel e lencinho umedecido na bolsa?',
      subtitle: 'Sempre somem bem no segundo em que você precisa.',
      pastLabel: 'Lenços na bolsa',
      jokes: [
        'Você acha lenço em todo canto, menos na hora em que espirra ou derruba café.',
        'Um pacotinho salva mão melada, mesa suja e crise de rinite.',
        'Quem tem lenço na bolsa vira automaticamente o herói do grupo.',
      ],
    },
    'opt-watch-earbuds-charge': {
      title: 'Relógio e fones carregados?',
      subtitle: 'Smartwatch sem bateria é só uma pulseira cara.',
      pastLabel: 'Relógio e fones carregados',
      jokes: [
        'Relógio inteligente apagado vira só um enfeite pesado no pulso.',
        'Ouvir “battery low” no fone logo na primeira música acaba com a vibe.',
        'Dá uma olhada na porcentagem agora antes de sair.',
      ],
    },
    'opt-perfume-deo': {
      title: 'Desodorante / perfume em dia?',
      subtitle: 'Todo mundo no elevador agradece.',
      pastLabel: 'Desodorante / perfume aplicado',
      jokes: [
        'O calor brasileiro não negocia — desodorante é item de sobrevivência.',
        'Todo mundo que dividir o ônibus ou elevador com você manda um obrigado.',
        'Cheiroso e confiante, pronto pra encarar até as 15h no sol.',
      ],
    },
    'opt-mirror-check': {
      title: 'Deu aquela olhada rápida no espelho?',
      subtitle: 'Gola certa, cabelo sob controle — pode ir.',
      pastLabel: 'Olhada no espelho feita',
      jokes: [
        'Salva de passar a manhã toda com pasta de dente no canto da boca.',
        'Camiseta do lado certo, etiqueta escondida, cabelo ok — liberado.',
        'Dois segundos no espelho evitam um dia inteiro de foto estranha.',
      ],
    },
    'opt-contacts-drops': {
      title: 'Solução de lente / colírio na bolsa?',
      subtitle: 'Alívio imediato quando o olho ressecar no ar-condicionado.',
      pastLabel: 'Cuidados das lentes na bolsa',
      jokes: [
        'Aquele frasquinho vira ouro líquido depois de 6 horas no ar-condicionado.',
        'Usar lente seca na rua faz você piscar em código Morse.',
        'Leva o colírio e garante conforto pros olhos até a noite.',
      ],
    },
    'opt-lights-tv': {
      title: 'Luzes e TV desligadas?',
      subtitle: 'O sofá vazio não tá maratonando sua série.',
      pastLabel: 'Luzes e TV desligadas',
      jokes: [
        'A TV não precisa ficar passando jornal pro gato ou pro sofá vazio.',
        'Dá um giro com o olho nos cômodos e apaga o que ficou aceso.',
        'Sua conta de luz do mês que vem já tá aplaudindo essa atitude.',
      ],
    },
    'opt-heater-combi': {
      title: 'Ar-condicionado / Ventilador / Aquecedor desligado?',
      subtitle: 'Sem climatizar a casa vazia pagando bandeira vermelha.',
      pastLabel: 'Climatização desligada',
      jokes: [
        'Ventilador rodando o dia inteiro pro quarto vazio não ganha medalha.',
        'Desliga o ar ou o aquecedor antes que a conta de luz vire susto de fim de mês.',
        'Confere o controle na mão — desligar agora é dinheiro direto no seu bolso.',
      ],
    },
    'opt-fridge-door': {
      title: 'Porta da geladeira bem fechada?',
      subtitle: 'Não transforme o leite de hoje em iogurte natural sem querer.',
      pastLabel: 'Geladeira conferida',
      jokes: [
        'Aquele potinho na prateleira ama impedir a porta de fechar direito.',
        'Evita chegar à noite com a geladeira apitando igual nave espacial.',
        'Um empurrãozinho de leve garante sorvete duro e leite intacto.',
      ],
    },
    'opt-balcony-laundry': {
      title: 'Roupas no varal e coisas da varanda seguras?',
      subtitle: 'Não mande sua camiseta favorita voar pro vizinho de baixo.',
      pastLabel: 'Varal e varanda conferidos',
      jokes: [
        'Evita o constrangimento de tocar no apartamento de baixo pra buscar uma meia.',
        'Se o céu escurecer, a roupa do varal é sempre a primeira vítima.',
        'Prendedor firme ou roupa recolhida — sem voo livre da varanda hoje.',
      ],
    },
    'opt-gas-valve': {
      title: 'Registro do gás / aquecedor fechado?',
      subtitle: 'Paz absoluta antes de ficar fora por mais tempo.',
      pastLabel: 'Registro do gás conferido',
      jokes: [
        'Confere o registro uma vez e tira a cozinha da cabeça o dia todo.',
        'Alavanca fechadinha = zero chance de paranoia no meio do caminho.',
        'Cinco segundos olhando pro registro valem horas de sossego.',
      ],
    },
    'opt-home-alarm': {
      title: 'Alarme / câmera de segurança ativados?',
      subtitle: 'Deixe o vigia eletrônico assumir o turno.',
      pastLabel: 'Alarme / câmera ativados',
      jokes: [
        'Você bate o ponto pra sair, o alarme bate o ponto pra cuidar da casa.',
        'Ativa agora pra não lembrar lá na rua que a câmera ficou desligada.',
        'Casa vigiada e notificação no celular: tranquilidade garantida.',
      ],
    },
    'opt-transit-card': {
      title: 'Pegou o Bilhete Único / cartão de transporte?',
      subtitle: 'Escape da catraca apitando vermelho com fila atrás.',
      pastLabel: 'Bilhete Único / transporte na mão',
      jokes: [
        'Nada dá mais pressão social do que travar a catraca do metrô às 8h da manhã.',
        'Além de pegar o cartão, já viu se ainda tem saldo pra volta?',
        'Bilhete Único fácil no bolso evita virar a mochila na frente do ônibus.',
      ],
    },
    'opt-car-keys-docs': {
      title: 'Chave do carro, CNH e documento com você?',
      subtitle: 'Evite descer até a garagem só pra encarar o carro trancado.',
      pastLabel: 'Chave do carro e CNH na mão',
      jokes: [
        'Descer três andares de garagem e lembrar da chave lá em cima testa a calma de qualquer um.',
        'CNH física ou digital carregada no app: blitz nenhuma te pega de surpresa.',
        'Chave no bolso, documento ok — motor pronto pra ligar.',
      ],
    },
    'opt-car-lights-park': {
      title: 'Faróis apagados, vidros fechados e freio de mão puxado?',
      subtitle: 'Sem surpresa de bateria arriada amanhã cedo.',
      pastLabel: 'Carro conferido ao estacionar',
      jokes: [
        'Farol aceso no estacionamento é o caminho mais curto pra procurar cabo de chupeta.',
        'Vidro meio aberto chama chuva de verão em menos de quinze minutos.',
        'Freio de mão firme, farol apagado e porta travada: carro em paz.',
      ],
    },
    'opt-car-fuel-charge': {
      title: 'Combustível ou carga suficientes pro trajeto?',
      subtitle: 'Não aposte na sorte rodando na reserva.',
      pastLabel: 'Combustível / carga conferidos',
      jokes: [
        'Brincar de “dá pra chegar no próximo posto” com a luzinha acesa é roleta-russa.',
        'Abastecer antes de pegar trânsito evita suar frio olhando o ponteiro cair.',
        'Tanque com folga = zero pane seca no meio da avenida.',
      ],
    },
    'opt-morning-alarm': {
      title: 'Despertador de amanhã ligado (e com volume)?',
      subtitle: 'Evite acordar às 9h47 encarando o teto em choque.',
      pastLabel: 'Despertador conferido',
      jokes: [
        'Nada acelera mais o coração do que acordar com o sol alto e o celular mudo.',
        'Confere se marcou 7h em vez de 19h e se o volume do alarme não tá zerado.',
        'Cinco segundos checando o despertador salvam sua manhã inteira.',
      ],
    },
    'opt-phone-charging': {
      title: 'Colocou o celular pra carregar?',
      subtitle: 'Começar o dia com 4% de bateria é esporte radical.',
      pastLabel: 'Celular carregando',
      jokes: [
        'Acordar com 7% de bateria já começa o dia no modo caos.',
        'Confere se o cabo encaixou mesmo e se o raiozinho apareceu na tela.',
        'Celular na tomada agora garante mapa, Pix e música amanhã cedo.',
      ],
    },
    'opt-gym-bag': {
      title: 'Mochila de treino (toalha, camiseta, tênis) pronta?',
      subtitle: 'Chegar na academia sem tênis ou sem garrafinha é tristeza pura.',
      pastLabel: 'Mochila de treino pronta',
      jokes: [
        'Chegar na academia pronto pra treinar e descobrir que esqueceu o tênis é tragédia grega.',
        'Garrafinha, fone e toalha no jeito — sem desculpa pra pular o treino.',
        'Confere se tem uma meia limpa junto pra não improvisar no vestiário.',
      ],
    },
    'opt-pet-walk-kit': {
      title: 'Caixa de areia / coleira e saquinhos do passeio prontos?',
      subtitle: 'Ninguém quer ficar sem saquinho bem no meio da praça.',
      pastLabel: 'Kit passeio do pet pronto',
      jokes: [
        'Ser pego sem saquinho na calçada com vizinho olhando é pânico puro.',
        'Coleira firme, saquinhos extras e água: passeio nota 10.',
        'Seu cachorro já tá na porta esperando — confere os saquinhos e vai!',
      ],
    },
    'opt-kids-baby-bag': {
      title: 'Bolsa das crianças / fraldas completa?',
      subtitle: 'A única coisa que você esquecer vai ser necessária em 5 minutos.',
      pastLabel: 'Bolsa das crianças pronta',
      jokes: [
        'Lei universal: o único item que ficou em casa é o primeiro que eles pedem no carro.',
        'Fralda extra, troca de roupa, lencinho e água — kit sobrevivência completo.',
        'Confere o zíper da mochila agora e sai tranquilo pro passeio.',
      ],
    },
    'opt-clean-socks': {
      title: 'Meias limpas e sem furo?',
      subtitle: 'Zero susto se precisar tirar o calçado.',
      pastLabel: 'Meias conferidas',
      jokes: [
        'Sem suor frio se o passeio pedir pra tirar o tênis.',
        'Duas meias do mesmo par já mostram que hoje você tá no controle da vida.',
        'Checagem relâmpago que evita esconder o pé debaixo do sofá.',
      ],
    },
    'opt-check-in-message': {
      title: 'Avisou quem te espera que saiu / chegou?',
      subtitle: 'Mande uma mensagem rápida de 1 toque no WhatsApp ou SMS.',
      pastLabel: 'Aviso enviado',
      jokes: [
        'Manda um “cheguei bem” antes da mãe disparar o protocolo de busca.',
        'Um clique aqui resolve o clássico “me avisa quando chegar, hein?”.',
        'Avisa agora e curte o resto do dia sem o celular vibrando sem parar.',
      ],
    },
    'opt-handkerchief-towel': {
      title: 'Lencinho ou toalhinha de mão na bolsa?',
      subtitle: 'Salvação quando o banheiro da rua tá sem papel nem secador.',
      pastLabel: 'Toalhinha de mão na bolsa',
      jokes: [
        'Chega de secar a mão molhada na calça jeans porque o secador quebrou.',
        'Item pequeno na bolsa que parece genialidade pura na hora do aperto.',
        'Com lencinho na mão você encara qualquer banheiro de rodoviária ou shopping.',
      ],
    },
    'opt-clothes-zipper-lint': {
      title: 'Roupa sem fiapo, limpa e zíper fechado?',
      subtitle: 'Escaneada rápida na porta — zíper no lugar e zero mancha.',
      pastLabel: 'Roupa conferida',
      jokes: [
        'Quase ninguém tem coragem de te avisar que o zíper da calça tá aberto.',
        'Confere se o pelo do pet não dominou sua calça preta hoje.',
        'Olhadinha rápida de cima a baixo e sai impecável.',
      ],
    },
    'opt-mask-sanitizer': {
      title: 'Álcool em gel / máscara reserva na bolsa?',
      subtitle: 'Tranquilidade pro transporte lotado e pra rua.',
      pastLabel: 'Álcool gel / máscara na bolsa',
      jokes: [
        'Álcool em gel na bolsa salva depois do corrimão do metrô e antes do lanche.',
        'Ótimo ter uma máscara reserva quando o vagão inteiro resolve tossir junto.',
        'Pesa quase nada na mochila e dá uma baita sensação de cuidado.',
      ],
    },
    'opt-bag-zippers-closed': {
      title: 'Todos os zíperes da mochila/bolsa bem fechados?',
      subtitle: 'Mantenha seus pertences seguros no movimento da rua.',
      pastLabel: 'Zíperes da bolsa fechados',
      jokes: [
        'Mochila aberta na rua transforma suas coisas em vitrine pública.',
        'Passa a mão em todos os bolsos antes de entrar no ônibus ou metrô.',
        'Dois segundos fechando o zíper poupam um baita susto na multidão.',
      ],
    },
    'opt-lucky-charm-accessories': {
      title: 'Aliança, relógio ou acessório favorito com você?',
      subtitle: 'Garanta que suas peças queridas não ficaram na pia.',
      pastLabel: 'Acessórios conferidos',
      jokes: [
        'Evita o aperto no peito de lembrar da aliança na beira da pia do banheiro.',
        'Dá aquela olhada no pulso e nos dedos antes de trancar a porta.',
        'Tudo no lugar: zero susto achando que perdeu na rua.',
      ],
    },
    'opt-morning-prayer-intention': {
      title: 'Fez sua oração ou intenção boa pro dia?',
      subtitle: 'Uma pausa calma antes de mergulhar na correria.',
      pastLabel: 'Intenção do dia feita',
      jokes: [
        'Respira fundo, agradece e entra no dia com a cabeça no lugar.',
        'Trinta segundos de silêncio antes de abrir o WhatsApp fazem milagre.',
        'Começar o dia com o coração leve muda até o trânsito.',
      ],
    },
    'opt-kettle-teapot': {
      title: 'Cafeteira / Chaleira elétrica desligada?',
      subtitle: 'Nada de transformar a cozinha numa sauna enquanto você sai.',
      pastLabel: 'Cafeteira / chaleira desligada',
      jokes: [
        'Café já passou — não deixa a cafeteira fazendo carvão na jarra o dia todo.',
        'Chaleira elétrica seca na tomada é receita certa pra dor de cabeça.',
        'Dá uma conferida no botãozinho vermelho antes de pegar a bolsa.',
      ],
    },
    'opt-airfryer-toaster': {
      title: 'Airfryer / Sanduicheira fora da tomada?',
      subtitle: 'Deixe os heróis da bancada descansarem também.',
      pastLabel: 'Airfryer / sanduicheira desligadas',
      jokes: [
        'A sanduicheira adora ficar quentinha em segredo depois do pão na chapa.',
        'Airfryer salva a vida, mas fora da tomada salva o seu sossego.',
        'Puxa o fio da tomada e sai com a cozinha 100% de folga.',
      ],
    },
    'opt-recycling-day': {
      title: 'Hoje é dia de coleta de lixo / reciclável?',
      subtitle: 'Perdeu o caminhão hoje, o saco vira morador da casa.',
      pastLabel: 'Coleta conferida',
      jokes: [
        'Perder o caminhão da coleta faz as caixas de papelão virarem mobília fixa.',
        'Bota o saco pra fora agora antes de ouvir o caminhão dobrando a esquina.',
        'Reciclável separado e na rua na hora certa: adulto funcional nível máximo.',
      ],
    },
    'opt-stosslueften-window': {
      title: 'Fechou a janela depois de arejar a casa?',
      subtitle: 'Clássica armadilha do “só vou deixar ventilar 5 minutinhos”.',
      pastLabel: 'Janela de ventilação fechada',
      jokes: [
        '“Vou deixar aberto só cinco minutinhos pra entrar um ar” — frase famosa antes da chuva.',
        'A casa já pegou ar fresco, agora fecha a janela antes de sair.',
        'Confere o quarto e o banheiro — sempre tem uma basculante esquecida.',
      ],
    },
    'opt-garage-garden-gate': {
      title: 'Fechou o portão da garagem / quintal?',
      subtitle: 'Chega de voltar duas quadras pensando se apertou o controle.',
      pastLabel: 'Portão fechado',
      jokes: [
        'Olha pelo retrovisor até o portão encostar de verdade — sua cabeça agradece.',
        'Evita dar volta no quarteirão só pra confirmar se o portão eletrônico fechou.',
        'Portão fechado, cachorro seguro, saída oficialmente aprovada.',
      ],
    },
    'opt-garden-faucet': {
      title: 'Torneira do quintal / varanda fechada?',
      subtitle: 'Sem piscina improvisada nem susto na conta de água.',
      pastLabel: 'Torneira externa fechada',
      jokes: [
        'Uma mangueira pingando o dia inteiro vira lago particular até a noite.',
        'Confere a torneira da área externa pra não financiar a companhia de água.',
        'Registro bem girado, quintal seco e conta de água sob controle.',
      ],
    },
    'opt-courier-neighbor-code': {
      title: 'Avisou a portaria / deixou combinado pra entrega?',
      subtitle: 'Não perca a encomenda por causa do “destinatário ausente”.',
      pastLabel: 'Entrega combinada',
      jokes: [
        'O entregador tem radar pra tocar o interfone exatamente 3 minutos depois que você sai.',
        'Deixa a portaria ou o vizinho avisado e garanta sua comprinha hoje mesmo.',
        'Um recadinho rápido evita correr atrás de agência dos Correios depois.',
      ],
    },
    'opt-spare-key-safe': {
      title: 'Sua chave reserva está num lugar seguro?',
      subtitle: 'Debaixo do tapete deixou de ser segredo em 1994.',
      pastLabel: 'Chave reserva conferida',
      jokes: [
        'Esconder chave debaixo do capacho ou no vaso da entrada todo mundo já conhece.',
        'Sabe com quem tá a cópia reserva se der ruim hoje? Vale conferir.',
        'Chave reserva em lugar confiável é o melhor plano contra o chaveiro de domingo.',
      ],
    },
    'opt-cash-pocket': {
      title: 'Levou um dinheirinho trocado de emergência?',
      subtitle: 'Seu escudo contra o temido “a maquininha caiu e o sinal sumiu”.',
      pastLabel: 'Dinheiro reserva no bolso',
      jokes: [
        'Uma nota dobrada na carteira salva quando o Pix decide girar infinitamente.',
        'Feira, estacionamento ou padaria sem sinal: o dinheiro vivo ainda reina.',
        'Não precisa ser muito — só o suficiente pra sair de qualquer aperto.',
      ],
    },
    'opt-mailbox-entry-card': {
      title: 'Tag do prédio / controle / chave da portaria com você?',
      subtitle: 'Não fique na calçada esperando algum vizinho chegar pra abrir.',
      pastLabel: 'Tag do prédio na mão',
      jokes: [
        'Acampar na porta do prédio esperando alguém sair com o cachorro é triste.',
        'Confere se a tag tá no chaveiro — ficar tocando interfone pro porteiro à meia-noite dá vergonha.',
        'Acesso garantido, entrada VIP no seu próprio prédio.',
      ],
    },
    'opt-bike-lock-helmet': {
      title: 'Cadeado, luzes e capacete da bike separados?',
      subtitle: 'Pedalada segura na ida e tranquilidade na hora de prender.',
      pastLabel: 'Kit bike conferido',
      jokes: [
        'Bike sem cadeado arranja um dono novo em menos de três minutos.',
        'Capacete e farol carregados: segurança máxima no trânsito.',
        'Leva o cadeado certo — nada pior do que chegar e lembrar que esqueceu a chave dele.',
      ],
    },
    'opt-winter-gloves-reflector': {
      title: 'Touca, luva ou casaco reforçado pra frente fria?',
      subtitle: 'Quando o vento gelado vira, quem se preveniu ri por último.',
      pastLabel: 'Kit frente fria na mochila',
      jokes: [
        'Digitar no celular com a mão congelada no ponto de ônibus é quase impossível.',
        'Frente fria chega sem avisar — touca e casaco salvam sua noite.',
        'Se a mãe falou pra levar blusa pesada, provavelmente ela viu a previsão antes de você.',
      ],
    },
    'opt-mosquito-fan-hat': {
      title: 'Repelente, boné ou leque/ventiladorzinho na bolsa?',
      subtitle: 'Não vire rodízio de pernilongo nem derreta no calor.',
      pastLabel: 'Kit verão na bolsa',
      jokes: [
        'Sem repelente no fim de tarde você vira o prato principal dos mosquitos.',
        'Sol de rachar + abafado: boné e água salvam o seu humor.',
        'Kit verão na mochila deixa até o calor de 36°C mais suportável.',
      ],
    },
    'opt-rain-boots-socks': {
      title: 'Calçado resistente à chuva ou meia reserva?',
      subtitle: 'Passar o dia de meia molhada dura aproximadamente oito anos.',
      pastLabel: 'Calçado pra chuva conferido',
      jokes: [
        'Pisou numa poça de manhã? Sem meia reserva o dia vira tortura lenta.',
        'Tênis de tecido branco e previsão de chuva nunca deveriam sair juntos.',
        'Protege o pé hoje e evita andar fazendo barulho de esponja.',
      ],
    },
    'opt-bag-swap-transfer': {
      title: 'Passou tudo quando trocou de bolsa / mochila?',
      subtitle: 'Veja se chave, cartão e fone não ficaram na bolsa de ontem.',
      pastLabel: 'Itens transferidos de bolsa',
      jokes: [
        'O bolsinho interno da bolsa de ontem sempre sequestra um cartão, o fone e três elásticos.',
        'Trocar de bolsa sem fazer pente-fino é a causa nº 1 de susto na rua.',
        'Confere carteira, chave, documento e fone na bolsa nova — aprovado!',
      ],
    },
    'opt-period-essentials': {
      title: 'Absorvente / itens íntimos extras na bolsa?',
      subtitle: 'Tranquilidade garantida pra qualquer hora fora de casa.',
      pastLabel: 'Itens íntimos na bolsa',
      jokes: [
        'Sempre faz falta bem na hora em que não tem nenhuma farmácia por perto.',
        'Ter um extra na bolsa salva você e ainda salva uma amiga no aperto.',
        'Dois segundos conferindo o bolsinho interno e zero dor de cabeça na rua.',
      ],
    },
    'opt-hair-tie-comb': {
      title: 'Elástico de cabelo / piranha / escova pequena na bolsa?',
      subtitle: 'Um elástico vira ouro puro quando bate vento ou calor.',
      pastLabel: 'Elástico / escova na bolsa',
      jokes: [
        'No segundo em que bate aquele bafo quente, um elástico vale mais que barra de ouro.',
        'A piranha no pulso ou na bolsa resolve vento, calor e almoço em 2 segundos.',
        'Escovinha compacta salva o cabelo depois de qualquer rajada de vento.',
      ],
    },
    'opt-lipbalm-handcream': {
      title: 'Protetor labial / creme de mão / nécessaire rápida?',
      subtitle: 'Os primeiros itens minúsculos que ficam pra trás na troca de bolsa.',
      pastLabel: 'Nécessaire rápida na bolsa',
      jokes: [
        'Sempre a primeira duplinha a ficar esquecida em cima da cômoda.',
        'Ar-condicionado o dia todo deixa lábio e mão implorando por hidratação.',
        'Conferiu a nécessaire? Pronto pra qualquer retoque no meio do dia.',
      ],
    },
    'opt-shoe-bandaid-tights': {
      title: 'Band-aid pro calcanhar / meia-calça reserva?',
      subtitle: 'Salvação se o sapato novo resolver brigar com o seu pé.',
      pastLabel: 'Band-aid / reserva na bolsa',
      jokes: [
        'Andar 500 metros de sapato novo sem band-aid gera arrependimento instantâneo.',
        'Meia-calça sempre escolhe rasgar cinco minutos antes de você chegar.',
        'Dois band-aids na carteira não ocupam espaço e salvam a caminhada inteira.',
      ],
    },
    'opt-hair-styler-unplugged': {
      title: 'Chapinha / Secador fora da tomada?',
      subtitle: 'Tire uma foto de prova pra sair sem nenhuma dúvida.',
      pastLabel: 'Chapinha / secador desligados',
      jokes: [
        '“Será que eu tirei a chapinha da tomada?” é o maior thriller do cinema nacional.',
        'Tira o plugue, sente que esfriou e bate uma fotinho — paz instantânea.',
        'Cabelo liso e bancada fria: ninguém volta correndo do ponto de ônibus hoje.',
      ],
    },
    'opt-night-safe-return': {
      title: 'Volta pra casa planejada e aviso pra alguém de confiança?',
      subtitle: 'Mande um toque rápido pra curtir a noite com tranquilidade.',
      pastLabel: 'Plano de volta segura pronto',
      jokes: [
        'Avisa alguém de confiança e já garante bateria pra pedir o carro na volta.',
        'Um toque de check-in deixa todo mundo tranquilo enquanto você curte o rolê.',
        'Volta planejada antes de sair = zero perrengue de madrugada.',
      ],
    },
    'opt-candle-incense': {
      title: 'Velas, incensos e difusor apagados?',
      subtitle: 'Tão importante quanto o fogão — não deixe nada aceso.',
      pastLabel: 'Velas e incensos apagados',
      jokes: [
        'Não deixa a vela perfumada virar cena de ação depois que você fechar a porta.',
        'Climinha zen fica pra quando você estiver em casa curtindo.',
        'Confere o incenso e o difusor elétrico — casa cheirosa e 100% segura.',
      ],
    },
    'opt-wet-laundry': {
      title: 'Tem roupa molhada esquecida dentro da máquina?',
      subtitle: 'Salve suas roupas antes que fiquem com cheiro de mofo à noite.',
      pastLabel: 'Máquina sem roupa molhada',
      jokes: [
        'Descobrir roupa molhada na máquina 10 horas depois é o ciclo de lavagem mais triste.',
        'Estende rapidinho agora e poupa ter que lavar tudo de novo amanhã.',
        'Sua camiseta favorita tá implorando pra não passar o dia trancada no tambor.',
      ],
    },
    'opt-counter-food': {
      title: 'Ficou algum alimento perecível fora da geladeira?',
      subtitle: 'Veja se leite, carne ou marmita voltaram pro frio.',
      pastLabel: 'Alimentos guardados',
      jokes: [
        'No calor brasileiro, leite fora da geladeira vira experimento científico antes do almoço.',
        'Dá uma olhada na pia e na mesa pra não perder o jantar de hoje.',
        'Tudo na geladeira: zero desperdício e cozinha sem surpresa na volta.',
      ],
    },
    'opt-earthquake-kit': {
      title: 'Kit emergência / Lanterna e powerbank acessíveis?',
      subtitle: 'Lanterna, powerbank carregado e água prontos se cair a luz no temporal.',
      pastLabel: 'Kit apagão / emergência conferido',
      jokes: [
        'Quando o temporal derruba a luz do bairro, achar a lanterna no escuro vira missão impossível.',
        'Powerbank carregado e lanterna fácil salvam qualquer apagão de verão.',
        'Torcendo pra energia nem piscar, mas tranquilo sabendo onde tá tudo.',
      ],
    },
    'opt-bills-due': {
      title: 'Tem boleto, fatura ou aluguel vencendo hoje?',
      subtitle: 'Pague antes da meia-noite e fuja de juros à toa.',
      pastLabel: 'Boletos do dia conferidos',
      jokes: [
        'Chega de fazer doação involuntária de juros pro banco por esquecer um dia.',
        'Dá uma espiada no app do banco agora e liquida o boleto antes da correria.',
        'Boleto pago em dia dá uma sensação quase tão boa quanto sexta-feira.',
      ],
    },
    'opt-parking-remote': {
      title: 'Controle do portão / garagem tá com você?',
      subtitle: 'Passe direto sem segurar a fila na rampa.',
      pastLabel: 'Controle da garagem na mão',
      jokes: [
        'Evita encarar a cancela fechada com cara de quem tá esperando um milagre.',
        'Além do controle, a pilha ainda tá colaborando ou precisa apertar com força?',
        'Controle no jeito: entra e sai da garagem sem drama.',
      ],
    },
    'opt-birthday-anniversary': {
      title: 'Aniversário ou data especial de alguém hoje — já mandou parabéns?',
      subtitle: 'Sem aquele susto às 23h52 lembrando do aniversário.',
      pastLabel: 'Parabéns enviado',
      jokes: [
        'Foge da adrenalina de lembrar às 23h54 e mandar “antes que o dia acabe!”.',
        'Uma mensagem agora de manhã já te coloca no ranking dos amigos atenciosos.',
        'Manda os parabéns logo antes que o dia te engula.',
      ],
    },
    'opt-holiday-cash-treats': {
      title: 'Lembrancinhas, doces ou dinheiro trocado prontos pras visitas?',
      subtitle: 'Tudo no jeito pra receber família e amigos sem correria.',
      pastLabel: 'Lembrancinhas e doces prontos',
      jokes: [
        'Tudo separado antes da primeira campainha tocar.',
        'Receber a turma já preparado transforma a correria em festa.',
        'Docinhos e agrados no jeito — zero improviso na última hora.',
      ],
    },
    'opt-event-gift-envelope': {
      title: 'Presente / envelope de casamento ou festa na mão?',
      subtitle: 'Confere antes de sair pro presente ir junto com você.',
      pastLabel: 'Presente do evento na mão',
      jokes: [
        'Presente bonito em cima do sofá de casa não conta ponto na festa.',
        'Pega na mão agora antes de entrar no carro ou no aplicativo.',
        'Chegar na festa com o presente certinho dá até mais paz pra aproveitar o buffet.',
      ],
    },
    'opt-event-ticket-qr': {
      title: 'Ingresso do show / jogo / evento e QR salvos?',
      subtitle: 'Salve offline antes do sinal da entrada sumir.',
      pastLabel: 'Ingresso / QR salvo',
      jokes: [
        'Portaria de estádio e casa de show engolem 4G como se fosse petisco.',
        'Print salvo na galeria ou carteira digital = entrada em 3 segundos.',
        'Confere o QR e o documento agora pra não travar na catraca.',
      ],
    },
    'opt-exam-docs-id': {
      title: 'Comprovante de prova / agendamento e RG na pasta?',
      subtitle: 'Última conferida antes de qualquer compromisso importante.',
      pastLabel: 'Comprovante e RG conferidos',
      jokes: [
        'Papel impresso e RG original juntos — ninguém te barra hoje.',
        'Cinco segundos conferindo a pasta poupam horas de remarcação.',
        'Tudo separado direitinho pra você focar só no que interessa.',
      ],
    },
    'opt-phone-silent-meeting': {
      title: 'Celular no silencioso antes da reunião, prova ou teatro?',
      subtitle: 'Deixe o ambiente tranquilo sem toques constrangedores.',
      pastLabel: 'Celular no silencioso',
      jokes: [
        'Não vire a atração principal da sala por causa de um áudio estourado.',
        'Silencioso ligado e vibração conferida — zero vergonha alheia hoje.',
        'Um toque na chavinha evita 40 pessoas virando o pescoço pra você.',
      ],
    },

    // === DYNAMIC WEATHER & SMART ALERT JOKE POOLS ===
    'weather-rain-laundry': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Não inscreve sua roupa cheirosa num segundo enxágue grátis de chuva.',
        'Recolhe o varal agora antes da nuvem preta passar bem em cima de casa.',
        'Roupa molhada duas vezes é a tristeza oficial da lavanderia.',
      ],
    },
    'weather-storm-plugs': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Poupa seu roteador e sua TV de jogar roleta-russa com os raios.',
        'Temporal com trovoada chegando: tira os eletrônicos mais caros da tomada.',
        'Prende o que tiver solto na varanda antes que vire objeto voador.',
      ],
    },
    'weather-freeze-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Frio de verdade hoje — tira o casaco mais pesado do fundo do armário.',
        'Capricha na bota, na meia grossa e confere se o aquecedor tá certinho.',
        'Não subestima a frente fria ou você vai tremer até dentro de casa.',
      ],
    },
    'weather-temp-swing': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Manhã de inverno, almoço de verão e noite gelada — vai em camadas.',
        'Leva um casaquinho na mochila pra não pagar mico quando o vento virar.',
        'Clima indeciso hoje: camiseta por baixo e blusa por cima nunca erram.',
      ],
    },
    'weather-heat-car': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Carro no sol vira forno em 20 minutos — não deixa powerbank, perfume nem remédio lá dentro.',
        'Calorão forte hoje: eletrônicos e remédios precisam sair do carro com você.',
        'Tira tudo que derrete ou estufa antes de bater a porta do carro.',
      ],
    },
    'weather-pollen-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Evita a maratona de espirros fora de hora — leva o antialérgico ou soro nasal.',
        'Ar seco e poeira no alto hoje: lencinho e remédio de alergia na bolsa.',
        'Sua rinite já tá de olho nesse clima — chega na frente dela.',
      ],
    },
    'smart-battery-low': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Abrir o mapa na rua com 4% de bateria é esporte radical demais.',
        'Bateria no vermelho: enfia o cabo ou o powerbank na bolsa antes de sair.',
        'Não sai torcendo pro 1% aguentar até a volta pra casa.',
      ],
    },
    'smart-sunset-approaching': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Logo escurece — chave fácil na mão e volta pra casa já pensada.',
        'Evita ficar caçando a fechadura no escuro com a bolsa cheia.',
        'Pôr do sol chegando: confere luzes, chave e bateria do celular.',
      ],
    },
    'smart-sunday-evening': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Chega de procurar meia e chave de olho meio fechado na segunda de manhã.',
        'Cinco minutos no domingo compram 20 minutos extras de paz na segunda.',
        'Alarme ligado, roupa separada e mochila no jeito — fecha o domingo leve.',
      ],
    },
    'smart-month-end-bills': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Dez segundos agora evitam doar juros de atraso pro banco à toa.',
        'Boleto, cartão e aluguel conferidos = mês novo sem susto.',
        'Fecha as contas do mês agora e tira essa preocupação da cabeça.',
      ],
    },
    'smart-late-night': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Não vai deitar pra ficar encarando o teto na dúvida se trancou a porta.',
        'Porta, fogão e despertador conferidos — agora sim, boa noite de verdade.',
        'Zero caminhada sonâmbula até a cozinha à 1h da manhã hoje.',
      ],
    },
    'smart-stale-parking': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Guardamos sua última vaga — abre no mapa com um toque.',
        'Resposta instantânea pra “em qual rua eu deixei o carro mesmo?”.',
        'Vaga lembrada, caça ao tesouro pelo quarteirão oficialmente cancelada.',
      ],
    },
    'smart-tomorrow-rain': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        'Poupa seu eu sonolento de amanhã de caçar o guarda-chuva atrasado.',
        'Já deixa o guarda-chuva e o calçado certo perto da porta hoje.',
        'A chuva de amanhã não vai te pegar de calça curta.',
      ],
    },
  },

  weatherJokes: {
    rain: [
      'Não volta pra casa igual pinto molhado por preguiça de levar guarda-chuva.',
      'O pé d’água brasileiro sempre espera você ficar sem guarda-chuva pra cair.',
      'Frase famosa de quem chegou ensopado: “acho que nem vai chover”.',
      'Leva o guarda-chuva agora e salva o cabelo, o tênis e o bom humor.',
    ],
    'cold-evening': [
      'Não cai no golpe do sol de meio-dia pra passar frio no ponto às 19h.',
      'Quem diz “eu nem sinto frio” é sempre o primeiro a pedir casaco emprestado à noite.',
      'Leva um casaquinho na mochila — sua mãe tinha razão desde sempre.',
      'O vento vira rápido à noite; garante a manga comprida antes de sair.',
    ],
    wind: [
      'Se deixar janela aberta, a cortina vai dar uma festa particular na sala.',
      'Ventania braba lá fora — trava bem a varanda antes de sair.',
      'O vento hoje tá pronto pra refazer o seu penteado sem pedir permissão.',
      'Fecha as janelas antes que sua casa vire túnel de vento.',
    ],
    sun: [
      'Sem óculos escuro hoje, toda foto vai sair com cara de quem tá olhando pro sol.',
      'Sol de rachar — leva água antes que a dor de cabeça da tarde chegue.',
      'Hoje o sol tá fazendo hora extra; vai de óculos, protetor e garrafinha.',
      'Bebe água e leva os óculos pra não passar o dia caçando sombra.',
    ],
  },

  customFallbacks: [
    'Você mesmo colocou isso aqui, então o seu eu do futuro com certeza liga.',
    'Não pula sua própria regra pra ficar bravo consigo mesmo depois.',
    'Seu eu de daqui a duas horas já tá te agradecendo por marcar isso.',
    'Três segundos agora evitam três horas de “será que eu fiz?”.',
    'Dá uma olhadinha rápida e libera espaço na cabeça.',
    'Marca logo e segue o dia sem essa pulga atrás da orelha.',
  ],

  routineJokes: [
    'Checagem de 10 segundos antes de disparar: porta, fogão, chave — sem voltar do portão!',
    'Olhada rápida antes de sair: gás fechado, chave no bolso, carteira na bolsa?',
    'Seu eu do futuro tá pedindo: marca agora pra sua mente ficar de boa na rua.',
    'Última chamada antes do elevador! Porta, fogão e carteira tudo certo?',
    'Cinco segundos agora deixam o chaveiro de domingo bem longe do seu caminho.',
  ],

  peaceQuips: (time, count) => [
    `Você conferiu os ${count} itens às ${time}. Se a cabeça sussurrar “e o fogão?”, mostra essa tela pra ela.`,
    `Todos os ${count} itens fechados às ${time}! Meia-volta no elevador oficialmente cancelada hoje.`,
    `${count} checagens confirmadas às ${time}. Proibido surtar na esquina pelo resto do dia.`,
    `${count} itens registrados às ${time}. Zero chaveiro, zero drama — vai curtir seu dia!`,
  ],

  trollPools: {
    rain: [
      {
        title: 'Recado estilo mãe… 🌧️',
        body: 'Você saiu sem conferir nada e tá caindo um pé d’água! Leva guarda-chuva, menino — depois não reclama que pegou friagem!',
      },
      {
        title: 'Alerta de pinto molhado ☔',
        body: 'Zero checagens hoje e o céu desabando lá fora. Sem guarda-chuva seu penteado dura uns 3 minutos, só avisando.',
      },
      {
        title: 'Temporal de verão na área 🌧️',
        body: '“Acho que é só nuvem passageira” — disse todo mundo que pulou a lista hoje. Torcendo pelas suas meias!',
      },
      {
        title: 'Tem certeza? Vai cair água 👀',
        body: 'Você nem abriu o app hoje e a chuva tá armada. Pelo menos as janelas de casa ficaram fechadas, né?',
      },
    ],
    'cold-evening': [
      {
        title: 'Leva um casaquinho! 🧥',
        body: 'A noite vai esfriar bonito e você saiu sem conferir nada. Depois não adianta dizer que ninguém avisou da friagem!',
      },
      {
        title: 'Alerta de tremedeira no ponto 🥶',
        body: 'Confiou no sol do almoço e saiu de camiseta? Às 19h você vai estar negociando uma blusa de frio.',
      },
      {
        title: 'Clube do “eu nem sinto frio” 🧣',
        body: 'Nem passou por aqui hoje e a temperatura vai despencar à noite. Me diz que pelo menos jogou um moletom na mochila!',
      },
      {
        title: 'Frente fria chegando ❄️',
        body: 'O tempo virou e você sumiu do checklist. Se levou blusa, parabéns; se não levou, boa sorte na volta pra casa!',
      },
    ],
    wind: [
      {
        title: 'Cortina dando festa na sala 💨',
        body: 'Ventania forte lá fora! Se deixou uma fresta aberta, suas cortinas já estão fazendo coreografia agora.',
      },
      {
        title: 'Varanda em modo decolagem 🌪️',
        body: 'O vento hoje tá caprichado e você não marcou nada na lista. A porta da varanda tá bem travada mesmo?',
      },
      {
        title: 'Alerta de roupa voadora 👀💨',
        body: 'Pulou a checagem num dia de rajada — torce pras suas roupas do varal não estarem visitando o vizinho.',
      },
      {
        title: 'Checagem da ventania 💨',
        body: 'Saindo sem conferir com esse vento todo? Dá um confere mental nas janelas antes que a sala vire túnel de vento.',
      },
    ],
    sun: [
      {
        title: 'Alerta de foto de olho espremido 🕶️',
        body: 'Sol torando lá fora e você pulou o checklist! Sem óculos escuro vai passar o dia inteiro fazendo careta pro sol.',
      },
      {
        title: 'O sol tá fazendo hora extra ☀️',
        body: 'Calor brabo hoje! Se saiu sem água e sem protetor, a dor de cabeça das 16h já reservou vaga.',
      },
      {
        title: 'Modo caçador de sombra ☀️',
        body: 'Saiu correndo sem passar no Tem certeza? — me diz pelo menos que a garrafinha d’água foi junto!',
      },
      {
        title: 'Calorão brasileiro ativado 🔥',
        body: 'Sol forte o dia inteiro e zero marcações por aqui. Não esquece de beber água e conferir se não deixou nada no carro!',
      },
    ],
    inactive: [
      {
        title: 'Pra não voltar do portão… 🚪',
        body: 'Você nem deu as caras hoje! Porta trancada, gás do fogão fechado — ou daqui a 10 minutos a neura vai bater?',
      },
      {
        title: 'Deixa o chaveiro de folga 🔑',
        body: 'Zero itens marcados hoje! Chave no bolso, fogão desligado, porta fechada — tá tudo certo mesmo?',
      },
      {
        title: 'Bombeiro só na TV 🔥',
        body: 'Parece que você disparou de casa sem olhar a lista. Dá um confere rápido antes da cabeça começar o interrogatório!',
      },
      {
        title: 'Seu cérebro vai perguntar já já 👀',
        body: 'Antes de bater aquele “será que eu apaguei o fogão?” no meio da rua, passa aqui e garante a sua paz.',
      },
    ],
  },

  sounds: {
    'door-lock': {
      label: 'Tranca da Porta',
      shortLabel: 'Tranca',
      desc: 'Clique firme de fechadura trancando',
    },
    'stove-fire': {
      label: 'Chama do Fogão',
      shortLabel: 'Fogão',
      desc: 'Faísca e acendimento suave do fogão',
    },
    'cold-wind': {
      label: 'Vento Frio',
      shortLabel: 'Vento',
      desc: 'Rajada fresca de vento gelado',
    },
    'car-beep': {
      label: 'Bipe do Carro',
      shortLabel: 'Carro',
      desc: 'Bipe duplo de carro travando',
    },
    'pill-shake': {
      label: 'Frasco de Remédio',
      shortLabel: 'Remédio',
      desc: 'Chacoalho nítido de potinho de remédio',
    },
    'power-switch': {
      label: 'Interruptor',
      shortLabel: 'Botão',
      desc: 'Estalo tátil de interruptor desligando',
    },
    'timer-ding': {
      label: 'Sininho de Timer',
      shortLabel: 'Timer',
      desc: 'Toque clássico de timer de cozinha',
    },
    'cat-meow': {
      label: 'Miado de Gato',
      shortLabel: 'Miau',
      desc: 'Miadinho simpático pra chamar atenção',
    },
    'keys-jingle': {
      label: 'Molho de Chaves',
      shortLabel: 'Chaves',
      desc: 'Tilintar metálico de chaves no bolso',
    },
    'door-knock': {
      label: 'Batida na Porta',
      shortLabel: 'Toc-toc',
      desc: 'Toc-toc clássico na madeira',
    },
    'rain-drop': {
      label: 'Som de Chuva',
      shortLabel: 'Chuva',
      desc: 'Chuvinha caindo lá fora',
    },
    'dog-bark': {
      label: 'Latido Fofo',
      shortLabel: 'Au-Au',
      desc: 'Dois «au-au!» animados e fofos',
    },
    'card-beep': {
      label: 'Bip do Cartão',
      shortLabel: 'Cartão',
      desc: '«Bip!» rápido de catraca ou aproximação',
    },
    'zipper-zip': {
      label: 'Zíper da Bolsa',
      shortLabel: 'Zíper',
      desc: '«Ziiip!» firme fechando a mochila',
    },
    'perfume-spritz': {
      label: 'Borrifada de Spray',
      shortLabel: 'Spray',
      desc: 'Duas borrifadas «tssss-tssss!» de perfume',
    },
    'message-pop': {
      label: 'Pop de Mensagem',
      shortLabel: 'Mensagem',
      desc: '«Plop!» gostoso de recado enviado',
    },
    'cabin-chime': {
      label: 'Sino de Avião',
      shortLabel: 'Avião',
      desc: 'Clássico «ding-dong!» de embarque',
    },
    'earbud-connect': {
      label: 'Fone Conectado',
      shortLabel: 'Fone',
      desc: 'Acorde suave de Bluetooth pareado',
    },
    'paper-stamp': {
      label: 'Carimbo OK',
      shortLabel: 'Carimbo',
      desc: 'Batida firme de carimbo nos documentos',
    },
    'bike-bell': {
      label: 'Campainha de Bike',
      shortLabel: 'Bike',
      desc: 'Clássico «trim-trim!» de bicicleta',
    },
    'coffee-pour': {
      label: 'Café na Xícara',
      shortLabel: 'Café',
      desc: 'Cafezinho quente enchendo a caneca',
    },
    'sparkle-shing': {
      label: 'Brilho Impecável',
      shortLabel: 'Brilho',
      desc: 'Toque cristalino «tlim!» de capricho final',
    },
    'soft-chime': {
      label: 'Sino Suave',
      shortLabel: 'Suave',
      desc: 'Acorde calmo e acolhedor',
    },
    lagoon: {
      label: 'Lagoa',
      shortLabel: 'Lagoa',
      desc: 'O som suave de uma gota caindo na água',
    },
    sunset: {
      label: 'Pôr do sol',
      shortLabel: 'Pôr do sol',
      desc: 'O som oco e aconchegante de uma batida leve na madeira',
    },
    aurora: {
      label: 'Aurora',
      shortLabel: 'Aurora',
      desc: 'Um tilintar cristalino que se apaga aos poucos',
    },
    blossom: {
      label: 'Flor de cerejeira',
      shortLabel: 'Cerejeira',
      desc: 'Um leve farfalhar e um toque delicado na porcelana',
    },
    forest: {
      label: 'Floresta de pinheiros',
      shortLabel: 'Pinhal',
      desc: 'Um graveto estala entre as folhas dos pinheiros',
    },
    harbor: {
      label: 'Hora azul',
      shortLabel: 'Hora azul',
      desc: 'O sino de uma boia sobre o murmúrio das ondas',
    },
    dunes: {
      label: 'Dunas',
      shortLabel: 'Dunas',
      desc: 'O sussurro da areia ao vento',
    },
    neon: {
      label: 'Cidade neon',
      shortLabel: 'Neon',
      desc: 'Um breve zumbido eletrônico que fica mais grave',
    },
    lavender: {
      label: 'Lavanda',
      shortLabel: 'Lavanda',
      desc: 'O som suave da rolha saindo de um frasco de vidro',
    },
    reef: {
      label: 'Recife de coral',
      shortLabel: 'Recife',
      desc: 'Pequenas bolhas subindo na água',
    },
    alpine: {
      label: 'Pico nevado',
      shortLabel: 'Pico',
      desc: 'O som de um passo na neve recém-caída',
    },
    cappadocia: {
      label: 'Capadócia',
      shortLabel: 'Capadócia',
      desc: 'O sopro grave do queimador de um balão de ar quente',
    },
    silent: {
      label: 'Silencioso',
      shortLabel: 'Mudo',
      desc: 'Apenas visual e vibração',
    },
  },

  dynamic: {
    rainUmbrella: (pct) => ({
      title: 'Pegou o guarda-chuva?',
      subtitle: `${pct}% de chance de chuva hoje`,
      pastLabel: 'Guarda-chuva na mão',
    }),
    rainLaundry: (pct) => ({
      title: 'Recolheu a roupa do varal?',
      subtitle: `${pct}% de chance de chuva`,
      pastLabel: 'Roupa do varal recolhida',
    }),
    stormPlugs: () => ({
      title: 'Temporal vindo aí — tomadas e varanda seguras?',
      subtitle: 'Alerta de tempestade com raios',
      pastLabel: 'Casa protegida pro temporal',
    }),
    freezeAlert: (tempStr, isSnow) => ({
      title: `Frio intenso (${tempStr}) — casaco pesado, bota e aquecedor OK?`,
      subtitle: isSnow ? `Neve / geada (${tempStr})` : `Mínima gelada (${tempStr})`,
      pastLabel: 'Preparo pro frio intenso feito',
    }),
    tempSwing: (deltaStr, maxStr, minStr) => ({
      title: `Temperatura varia ${deltaStr} hoje — foi em camadas?`,
      subtitle: `${maxStr} → ${minStr}`,
      pastLabel: 'Roupa em camadas escolhida',
    }),
    coldJacket: (minStr) => ({
      title: 'Levou um casaquinho?',
      subtitle: `Cai pra ${minStr} à noite`,
      pastLabel: 'Casaquinho separado',
    }),
    strongWind: (windStr) => ({
      title: 'Todas as janelas bem fechadas?',
      subtitle: `Vento forte (${windStr})`,
      pastLabel: 'Janelas fechadas contra o vento',
    }),
    strongSun: (maxStr) => ({
      title: 'Óculos escuros e água na mão?',
      subtitle: `Sol forte (${maxStr})`,
      pastLabel: 'Óculos e água separados',
    }),
    heatCar: (maxStr, uv) => ({
      title: 'Não deixe powerbank, perfume ou remédio dentro do carro no sol!',
      subtitle: `Calor de ${maxStr} · UV ${uv}`,
      pastLabel: 'Itens sensíveis ao calor conferidos',
    }),
    pollenAlert: (aqi) => ({
      title: 'Pólen / poeira em alta hoje — levou antialérgico ou máscara?',
      subtitle: typeof aqi === 'number' ? `IQA ${aqi}` : 'Alerta de pólen / poeira',
      pastLabel: 'Cuidados contra alergia prontos',
    }),
    batteryLow: (pct) => ({
      title: `Celular com ${pct}% de bateria — pegou powerbank ou cabo?`,
      subtitle: `Bateria agora: ${pct}%`,
      pastLabel: 'Powerbank / cabo separados',
    }),
    sunsetApproaching: (hhmm) => ({
      title: `Escurece às ${hhmm} — chave, luz e volta pra casa OK?`,
      subtitle: `Pôr do sol às ${hhmm}`,
      pastLabel: 'Preparo pro anoitecer feito',
    }),
    sundayEvening: () => ({
      title: 'Amanhã é segunda — despertador, roupa e mochila prontos?',
      subtitle: 'Escudo de domingo à noite',
      pastLabel: 'Preparo pra segunda concluído',
    }),
    monthEndBills: () => ({
      title: 'Fim do mês chegou — algum boleto ou aluguel vencendo?',
      subtitle: 'Radar de boletos do fim do mês',
      pastLabel: 'Contas do fim do mês conferidas',
    }),
    lateNight: () => ({
      title: 'Ficou tarde — porta, fogão e alarme conferidos?',
      subtitle: 'Ronda noturna de segurança',
      pastLabel: 'Ronda noturna concluída',
    }),
    staleParking: (ageLabel) => ({
      title: `Você estacionou ${ageLabel} — o carro ainda está lá?`,
      subtitle: 'Local salvo do estacionamento',
      pastLabel: 'Local do carro confirmado',
    }),
    tomorrowWeather: (pct, rainFocus, minStr) => ({
      title: rainFocus
        ? `${pct}% de chuva amanhã cedo — já deixe guarda-chuva e calçado perto da porta!`
        : `${minStr} amanhã cedo — já separe o casaco quente hoje à noite!`,
      subtitle: rainFocus ? `${pct}% de chuva amanhã` : `${minStr} amanhã cedo`,
      pastLabel: 'Kit pro clima de amanhã pronto',
    }),
    weatherCodes: {
      storm: 'Temporal com trovoadas',
      snow: 'Neve',
      rain: 'Chuvoso',
      clear: 'Céu limpo',
      partlyCloudy: 'Parcialmente nublado',
      foggy: 'Neblina',
      mild: 'Ameno',
    },
    compactHints: {
      calm: (t) => `☀️ ${t} • Tempo firme hoje`,
      rain: (p) => `🌧️ ${p}% chuva • Guarda-chuva`,
      cold: (t) => `🧥 Noite ${t} • Casaquinho`,
      wind: (w) => `💨 Vento ${w} • Janelas`,
      sun: (t) => `🕶️ ${t} • Óculos & água`,
      storm: '⛈️ Temporal • Tomadas',
      freeze: (t) => `🥶 ${t} • Frio intenso`,
      tempSwing: (d) => `🧅 Variação ${d} • Camadas`,
      pollen: '🌾 Poeira / pólen • Alergia',
    },
    quickMessages: (greet) => [
      {
        id: 'left-safe',
        label: '🚪 Saí de casa',
        text: `${greet}acabei de sair de casa! Tudo trancado e conferido ✓`,
      },
      {
        id: 'arrived-safe',
        label: '✅ Cheguei bem',
        text: `${greet}cheguei bem aqui, pode ficar tranquilo(a) ✓`,
      },
      {
        id: 'on-my-way',
        label: '🚗 Tô a caminho',
        text: `${greet}tô a caminho, já chego aí!`,
      },
      {
        id: 'checked-home',
        label: '🔐 Casa fechada',
        text: `${greet}porta trancada, fogão desligado, chave no bolso — partiu!`,
      },
    ],
    medReminderBadge: {
      hourly: (h) => `A cada ${h}h`,
      off: 'Desligado',
    },
    medReminderCopy: (note) => [
      {
        title: `Hora de: ${note}! 💊`,
        body: 'Um gole d’água, um toque e zero dúvida se já tomou hoje.',
      },
      {
        title: `Lembrete amigo: ${note} ⏰`,
        body: 'Toma agora pra não lembrar só 3 horas depois.',
      },
      {
        title: `Não pula: ${note} 💧`,
        body: 'Dois segundos agora garantem o resto do dia sem preocupação.',
      },
    ],
    geofenceCopy: (tone, checked, time, checkedCount, totalCount) => {
      if (checked) {
        if (tone === 'calm') {
          return {
            title: 'Pode seguir em paz ✓',
            body: `Você conferiu tudo (${checkedCount}/${totalCount}) às ${time ?? 'agora há pouco'}.`,
          };
        }
        return {
          title: 'Nem precisa voltar ✨',
          body: `Todos os ${checkedCount}/${totalCount} itens fechados às ${time ?? 'agora há pouco'}. Curta seu dia!`,
        };
      }
      if (tone === 'troll') {
        return {
          title: 'Pra não voltar do portão… 👀',
          body: 'Você saiu de casa sem marcar nada! Porta trancada e fogão desligado mesmo?',
        };
      }
      if (tone === 'calm') {
        return {
          title: 'Saiu de casa — tem certeza?',
          body: 'Sua lista de saída ainda está aberta. Quer dar uma olhada rápida?',
        };
      }
      return {
        title: 'Saiu de casa — confere aí! 🚪',
        body: 'Você ainda não marcou sua lista de saída — 5 segundos pra ficar em paz.',
      };
    },
    worryReport: {
      ranks: {
        rookie: 'Calouro da Paz 🌱',
        cautious: 'Explorador Prevenido 🧭',
        master: 'Mestre Zero-Neura 🛡️',
        zen: 'Lenda da Tranquilidade ✨',
      },
      subtitleZero: 'Complete sua primeira saída para desbloquear seu Boletim da Paz.',
      subtitleActive: (c) => `Você encerrou ${c} preocupações antes de colocar o pé na rua.`,
      highlightPhoto: (title, c) => `Item mais fotografado: ${title} (${c}x)`,
      highlightParking: (c) => `Salvou sua vaga no GPS automaticamente ${c}x 🅿️`,
      highlightStreak: (d) => `Sequência firme de ${d} dias sem neura 🔥`,
      highlightDefault: 'Cada toque silencia um “será que eu fiz?” lá na frente.',
    },
    parkingAge: {
      earlier: 'mais cedo',
      yesterday: (hhmm) => `ontem às ${hhmm}`,
      hoursAgo: (h, hhmm) => `há ${h}h (${hhmm})`,
    },
    misc: {
      allDoneLabel: 'Tudo conferido ✓',
      rushBanner: (c) => `Modo Pressa · Só itens críticos (${c})`,
      showAll: 'Ver tudo',
      countdownDone: 'Tempo esgotado!',
      countdownLeft: 'restantes',
      setTimer: 'Criar timer',
      setHourlyReminder: 'Lembrete por hora',
      sendQuickText: 'Aviso em 1 toque',
      openMap: 'Abrir mapa ↗',
      savingParkingGps: 'Salvando vaga no GPS...',
      locationDeniedRetry: 'Precisa de permissão de GPS · Tentar de novo',
      locationErrorRetry: 'Erro ao obter GPS · Tentar de novo',
      customDefaultSubtitle: 'Uma checagem rápida pra ficar tranquilo.',
      customOptionalSubtitle: 'Seu item opcional personalizado.',
      radarActive: (r) => `● Ativo · ${r}m`,
      radarOff: '○ Desligado',
      homeRadarEyebrow: 'RADAR DE CASA',
      photoProofEyebrow: 'FOTO DE PROVA',
      photosSaved: (c) => `${c} ${c === 1 ? 'salva' : 'salvas'}`,
      temperatureUnitLabel: 'Unidade de temperatura',
      worryReportTitle: 'BOLETIM DA PAZ',
      worryReportChecked: 'Itens resolvidos',
      worryReportPhotos: 'Fotos de prova',
      worryReportParking: 'Vagas salvas',
    },
  },
};
