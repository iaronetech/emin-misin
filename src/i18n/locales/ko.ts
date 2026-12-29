import type { LocalePack } from '../localeCatalogTypes.ts';

export const KO_LOCALE_PACK: LocalePack = {
  ui: {
    appName: '확실해?',
    appTagline: '외출 전 마지막 확인',
    tabs: {
      home: '홈',
      history: '기록',
      staySafe: '안심 케어',
      profile: '프로필',
    },
    onboarding: {
      step1Title: '나가기 전 10초 체크가 하루를 가볍게 만들어요.',
      step1Body:
        '현관 도어락, 가스밸브, 고데기, 지갑, 차 키까지. 나가기 전 한 번만 톡 눌러 두면 지하철에서 갑자기 불안해질 일 없어요.',
      step2Title: '갑자기 찜찜할 땐 기록만 살짝 열어 보세요.',
      step2Body:
        '모든 체크는 시간과 함께(원하면 사진 증거까지) 오직 내 기기에만 저장돼요. 회원가입도, 클라우드 전송도 없어요.',
      step2NameLabel: '어떻게 불러 드릴까요? (선택)',
      step2NamePlaceholder: '예: 민수, 지수...',
      step3Title: '매일 확인할 항목을 골라 보세요',
      step3Body:
        '자주 신경 쓰이는 항목만 켜 두고 시작해요. 나중에 언제든 항목을 추가하거나 시나리오를 바꿀 수 있어요.',
      next: '다음',
      back: '이전',
      skip: '건너뛰기',
      startUsing: '시작하기',
      privacyNote:
        '모든 기록과 사진은 이 기기에만 저장돼요. 날씨 확인을 위해서만 대략적인 위치 정보가 사용돼요.',
    },
    home: {
      greetingNamed: (name) => `${name}님, 나가기 전에 한 번만 체크해요`,
      greetingDefault: '나가기 전 마지막 한 번 체크',
      subtitleCalm: '가볍게 한 번 확인하고, 마음 편한 하루 시작해요.',
      subtitleFriendly: '엘리베이터에서 “어, 문 잠갔나?” 하고 멈칫하는 일 오늘부로 끝!',
      subtitleTroll: '119랑 열쇠 기사님 만날 일 없게 10초만 투자해요!',
      progressLabel: (done, total) => `${done} / ${total} 완료`,
      readyButton: '응, 준비 끝!',
      readyHint: (remaining) => `${remaining}개 남았어요`,
      addItem: '항목 추가',
      manageScenarios: '시나리오',
      addPhoto: '증거',
      photoAdded: '사진',
      criticalBadge: '필수',
      peaceTitle: '이제 진짜 안심해도 돼요.',
      peaceSubtitleCalm: (time, count) =>
        `${time}에 ${count}개 항목을 모두 확인했어요. 오늘 하루도 마음 편히 보내세요.`,
      peaceSubtitleFriendly: (time, count) =>
        `${time}에 ${count}개 전부 체크 완료! 오늘 엘리베이터 유턴은 공식 취소예요!`,
      peaceSubtitleTroll: (time, count) =>
        `완벽해요! ${time}에 ${count}개 도장 쾅 찍었어요 — 길 가다 뇌가 시비 걸어도 증거가 여기 다 있어요!`,
      peaceQuote: '“확실하게 나선 아침이 하루를 바꾼다.”',
      startNewDeparture: '새 외출 시작하기',
      viewHistory: '기록 보기',
      checkedAt: (time) => `${time}`,
      emptyScenario: '이 시나리오에 켜진 항목이 아직 없어요. 아래에서 바로 추가해 보세요.',
      photoChoiceTitle: '사진 증거 남기기',
      photoChoiceBody: '가스밸브나 고데기 콘센트를 한 컷 찍어 두면 마음이 훨씬 편해요.',
      takePhoto: '사진 찍기',
      pickGallery: '앨범에서 선택',
      removePhoto: '사진 지우기',
      viewPhoto: '사진 크게 보기',
      cancel: '취소',
      cameraDeniedTitle: '카메라 권한이 필요해요',
      cameraDeniedBody:
        '사진 증거를 찍으려면 기기 설정에서 카메라 접근을 허용해 주세요.',
      editItem: '수정',
      checkAll: '일반 항목 한 번에 체크',
      missingTitle: '잠깐만요!',
      missingBody: '이거 안 보고 그냥 튀어 나가려는 거 아니죠?',
      missingBack: '알았어요, 다시 볼게요',
      missingSave: '운에 맡길래요, 그냥 저장',
      partialTitle: '일부 항목만 저장했어요.',
      partialBody: (time, done, missed) =>
        `${time} 기준 ${done}개 확인 완료. 미확인 항목: ${missed}`,
      missedLabel: (missed) => `미확인: ${missed}`,
      photoFailedTitle: '사진 저장에 실패했어요',
      photoFailedBody: '사진을 기기에 저장하지 못했어요. 잠시 후 다시 시도해 주세요.',
      storageErrorTitle: '저장된 기록을 불러오지 못했어요',
      storageRecovered: '기존 기록은 따로 백업해 두었고, 새 목록으로 시작했어요.',
      storageUnreadable:
        '기존 기록을 안전하게 보관 중이라 이번 세션의 변경 사항은 저장되지 않아요. 앱을 다시 열어 주세요.',
      doneEditing: '완료',
    },
    celebration: {
      badge: '모든 체크 완료',
      title: '완벽해요!',
      subtitleCalm: '가벼운 발걸음으로 출발하세요. 찜찜할 땐 언제든 기록을 꺼내 보면 돼요.',
      subtitleFriendly: '전부 잠그고 다 껐어요! 10분 뒤에 뇌가 “진짜?” 하고 물어보면 이 화면을 보여 주세요.',
      subtitleTroll: '봉인 완료! 오늘 열쇠 기사님이랑 119는 출동할 일 없어요 — 당당하게 걸어 나가세요.',
      itemsConfirmed: (count) => `${count}개 항목 시간 기록 완료`,
      cta: '출발하기!',
      footer: '기분 좋은 하루가 기다리고 있어요 ♡',
    },
    history: {
      title: '기록',
      subtitle: '불안할 때마다 꺼내 보는 내 마음의 영수증이에요.',
      today: '오늘',
      yesterday: '어제',
      checksCount: (count) => `${count}개 확인`,
      allScenarios: '전체',
      proofTag: '사진 있음',
      emptyTitle: '아직 남긴 증거가 없어요',
      emptyBody:
        '첫 외출을 기록해 보세요. 길 가다 “도어락 잠겼나?” 싶을 때 여기가 확실한 증거가 되어 줄 거예요.',
      quote: '작은 체크 한 번, 하루 종일 가벼운 마음.',
      completedAt: (time) => `${time} 출발`,
    },
    staySafe: {
      title: '안심 케어',
      subtitle: '집 레이더, 시간 알림, 최근 사진 증거를 한눈에 관리해요.',
      statusSafe: '최근 외출이 확인됐어요',
      statusSafeBody: (time) => `${time}에 모든 항목을 체크했어요. 이제 안심하셔도 돼요.`,
      statusPending: '아직 오늘 외출 기록이 없어요',
      statusPendingBody: '나가기 전에 홈 화면에서 체크리스트를 가볍게 훑어 보세요.',
      radarTitle: '집 레이더 (위치 기반 알림)',
      radarDesc:
        '체크 없이 집에서 멀어지면 부드럽게 알려 주고, 이미 확인했다면 안심시켜 드려요. 집에 돌아오면 목록을 자동으로 초기화해요.',
      radarActive: '켜짐',
      radarInactive: '꺼짐',
      setCurrentLocation: '현재 위치를 우리 집으로 저장',
      updateLocation: '집 위치 다시 설정',
      locationSaved: (lat, lng) => `집 위치 저장됨 (${lat}, ${lng})`,
      locationNotSet: '아직 집 위치가 설정되지 않았어요',
      radiusLabel: (meters) => `감지 반경: ${meters}m`,
      simulateExit: '외출 테스트',
      simulateEnter: '귀가 테스트',
      simulateHint:
        '실제 기기에서는 백그라운드 위치 권한으로 자동 작동해요. Expo Go나 웹 미리보기에서는 이 버튼으로 바로 테스트할 수 있어요.',
      lastRadarEvent: (kind, time, outcome) =>
        `최근 레이더 기록 (${time}): ${kind === 'exit' ? '집 출발' : '귀가'} — ${outcome}`,
      outcomeReminded: '체크 알림 전송됨',
      outcomeReassured: '안심 메시지 전송됨',
      outcomeReset: '다음 외출을 위해 목록 초기화됨',
      locationDeniedTitle: '위치 권한이 필요해요',
      locationFailedBody: '위치 감지를 시작하지 못했어요. 위치 서비스를 켜고 다시 시도해 주세요.',
      radarOffTitle: '집 레이더가 꺼져 있어요',
      radarOffBody: '위치 감지가 멈춰 있어요. 백그라운드 위치 권한을 허용한 뒤 레이더를 다시 켜 주세요.',
      locationDeniedBody:
        '집 구역을 등록하고 외출할 때 알림을 보내려면 위치 접근 권한이 필요해요.',
      routinesTitle: '시간별 알림 루틴',
      routinesDesc: '매일 또는 원하는 요일과 시간에 나가기 전 알림을 받아 보세요.',
      addRoutine: '루틴 추가',
      noRoutines: '아직 설정된 알림 루틴이 없어요.',
      everyDay: '매일',
      weekdaysLabel: '평일',
      weekendsLabel: '주말',
      recentProofsTitle: '최근 사진 증거',
      recentProofsDesc: '가스밸브, 고데기, 도어락 등 최근 찍어 둔 인증 컷이에요.',
      noProofs:
        '아직 저장된 사진 증거가 없어요. 홈 화면 항목 옆 카메라 아이콘을 눌러 바로 찍어 보세요.',
      bannerDismiss: '확인',
      notifDeniedTitle: '알림 권한이 필요해요',
      notifDeniedBody:
        '외출 알림을 받으려면 기기 설정에서 알림 권한을 허용해 주세요.',
      segWidget: '위젯',
      segAuto: '자동 알림',
      segWeatherProof: '날씨 & 증거',
      testToolsToggle: '테스트 도구',
    },
    profile: {
      title: '프로필',
      subtitle: '내 안심 통계, 화면 테마, 기기 보안 설정을 관리해요.',
      statsTitle: '나의 안심 기록',
      statDepartures: '안심 외출',
      statChecks: '누적 체크',
      statStreak: '연속 기록',
      statPhotos: '사진 증거',
      streakUnit: '일',
      appearanceSection: '화면 & 언어',
      themeLabel: '테마',
      themeLight: '라이트',
      themeDark: '다크',
      themeSystem: '시스템 설정',
      languageLabel: '앱 언어',
      toneSection: '알림 & 멘트 톤',
      toneCalm: '차분 & 다정',
      toneCalmShort: '차분하게',
      toneCalmDesc: '군더더기 없이 담백하고 편안하게 마음을 달래 줘요.',
      toneFriendly: '센스 & 위트',
      toneFriendlyShort: '위트 있게',
      toneFriendlyDesc: '항목 아래랑 알림에 찰떡같은 일상 드립이 매번 새로 떠요.',
      toneTroll: '찐친 잔소리 & 팩폭',
      toneTrollShort: '잔소리 모드',
      toneTrollDesc: '“우산 안 챙겼지? 생쥐 꼴로 들어오지 마!” 스타일의 현실 잔소리 톡톡!',
      soundSection: '알림 사운드 (눌러서 미리듣기)',
      soundSectionHint: '원하는 소리를 탭하면 바로 들려 드리고 알림음으로 저장해요.',
      itemCheckSoundsLabel: '체크 시 상황별 효과음',
      itemCheckSoundsDesc: '가스불, 찬바람, 차 잠금음, 약통, 스위치, 도어락 소리가 찰떡같이 울려요.',
      privacySection: '개인정보 & 사진 자동 정리',
      photoRetentionLabel: '사진 증거 보관 기간',
      retention7: '7일',
      retention30: '30일',
      retentionNever: '계속 보관',
      localOnlyBadge: '100% 기기 내 저장',
      localOnlyDesc:
        '기록과 사진은 이 기기에 저장됩니다. 백업을 공유할 사람은 직접 선택합니다.',
      nameLabel: '이름 / 호칭',
      namePlaceholder: '불리고 싶은 이름 입력 (선택)',
      saveName: '저장',
      replayOnboarding: '시작 가이드 다시 보기',
      clearHistory: '기록 및 사진 증거 비우기',
      clearHistoryConfirmTitle: '기록을 전부 지울까요?',
      clearHistoryConfirmBody:
        '모든 외출 기록과 사진 증거가 영구 삭제돼요. 체크리스트 항목은 그대로 남아 있어요.',
      confirmDelete: '네, 전부 지울게요',
      cancel: '취소',
      footerNote: '확실해? v1.0 • 덜 불안하고, 더 가볍게 ♡',
    },
    modals: {
      newItemTitle: '새 체크 항목',
      editItemTitle: '항목 수정',
      itemTitleLabel: '체크 질문',
      itemTitlePlaceholder: '예: 고데기 코드 뽑았어?',
      itemSubtitleLabel: '짧은 안심 메모',
      itemSubtitlePlaceholder: '예: 나가기 전 콘센트 한 번만 더 보기.',
      itemPastLabel: '완료 후 기록 문구',
      itemPastPlaceholder: '예: 고데기 코드 뽑음',
      criticalToggle: '필수 항목 (사진 증거 강조)',
      criticalToggleDesc: '목록에서 사진 증거 버튼이 더 눈에 띄게 표시돼요.',
      iconLabel: '아이콘 선택',
      save: '저장',
      delete: '삭제',
      cancel: '취소',
      scenariosTitle: '외출 시나리오',
      newScenarioPlaceholder: '새 시나리오 이름 (예: 헬스장, 본가 방문)',
      addScenario: '시나리오 추가',
      activeTag: '사용 중',
      builtInTag: '기본',
      newRoutineTitle: '새 알림 루틴',
      routineLabelInput: '알림 이름',
      routineLabelPlaceholder: '예: 아침 출근 전 체크',
      routineTimeLabel: '시간',
      routineDaysLabel: '요일',
      routineScenarioLabel: '연결할 시나리오',
      photoProofTitle: '사진 증거',
      close: '닫기',
    },
    weather: {
      smartTag: '날씨 맞춤 추천',
      cardTitle: '스마트 날씨 체크',
      cardSubtitle: '오늘 날씨 보고 먼저 챙겨 드려요 (Open-Meteo)',
      cardDesc:
        '우리 집 위치의 비 소식, 저녁 기온 하강, 강풍, 자외선을 확인해 필요한 항목을 자동으로 띄워 드려요. 무료이며 별도 키가 필요 없어요.',
      eveningTemp: (temp) => `저녁 ${temp}°C`,
      rainChance: (pct) => `강수확률 ${pct}%`,
      refreshBtn: '날씨 새로고침',
      refreshing: '불러오는 중...',
      calmDayHint: '오늘은 날씨가 무난해요. 추가 날씨 주의 항목이 없어요.',
      simulatedBadge: '테스트 모드',
      liveBadge: '실시간 • Open-Meteo',
      testLabel: '날씨 추천 카드를 바로 눌러 보세요:',
      simRain: '🌧️ 비 소식',
      simCold: '🧥 저녁 8°C',
      simWind: '💨 강풍',
      simSun: '☀️ 강한 햇볕',
      simFreeze: '🥶 한파 / 결빙',
      simStorm: '⛈️ 천둥번개',
      simTempSwing: '🧅 큰 일교차',
      simPollen: '😷 미세먼지 / 꽃가루',
      badgeLabel: '날씨',
      backToLive: '실시간으로 돌아가기',
      dismissSuggestion: '오늘은 숨기기',
      restoreDismissed: '숨긴 추천 다시 보기',
    },
    smartAlerts: {
      cardTitle: '실시간 스마트 알림',
      cardSubtitle: '배터리, 일몰, 일요일 저녁, 월말 납부, 주차 기억까지',
      badgeLabel: '스마트',
      liveOnPhone: '기기 실시간 감지',
      activeUnit: '개 활성',
      calmHint: '지금은 조용해요 — 실시간 조건이 맞으면 스마트 체크 카드가 자동으로 나타나요.',
      previewToggle: '실시간 알림 미리보기',
      simBattery: '🔋 배터리 부족',
      simSunset: '🌆 해 질 녘',
      simSunday: '📅 일요일 저녁',
      simMonthEnd: '💸 월말 납부',
      simLateNight: '🌙 늦은 밤',
      simStaleParking: '🅿️ 어제 주차',
      simTomorrowRain: '🥾 내일 비 소식',
      moreAlertsBtn: (count) => `실시간 알림 ${count}개 더 보기`,
      hideExtraBtn: '추가 알림 접기',
    },
    backup: {
      sectionTitle: '로컬 데이터 백업',
      desc: '모든 시나리오, 직접 만든 항목, 안심 성적표 기록을 JSON으로 백업하거나 다른 기기에서 복원할 수 있어요.',
      exportBtn: '백업 내보내기',
      importBtn: '백업에서 복원',
      exportModalTitle: '백업 데이터 (JSON)',
      copyBtn: '복사하기',
      copiedMsg: '백업을 클립보드에 복사했어요 ✓',
      shareBtn: '공유 / 파일 저장',
      importModalTitle: '백업에서 복원하기',
      importPlaceholder: '이전에 내보낸 JSON 백업 텍스트를 여기에 붙여 넣어 주세요...',
      restoreBtn: '복원하기',
      restoreSuccess: (scenarios, sessions) =>
        `시나리오 ${scenarios}개와 기록 ${sessions}건을 복원했어요 ✓`,
      errorEmpty: '먼저 백업 JSON 텍스트를 붙여 넣어 주세요.',
      errorInvalidJson: '올바른 JSON 형식이 아니에요. 텍스트 전체가 복사됐는지 확인해 주세요.',
      errorInvalidSchema: '올바른 ‘확실해?’ 백업 데이터가 아니에요.',
    },
    widget: {
      cardTitle: '잠금 & 홈 화면 위젯',
      cardSubtitle: '앱을 열지 않고도 0.5초 만에 바로 안심하세요',
      badgeNative: '네이티브 활성',
      badgeLivePreview: '실시간 미리보기',
      tabLockScreen: '잠금 화면',
      tabHomeScreen: '홈 화면',
      instantReliefTitle: '눈길 한 번으로 끝나는 안심',
      instantReliefDesc:
        '외출 체크를 마치면 잠금 화면과 홈 화면 위젯이 확인 시각과 함께 자동으로 업데이트돼요.',
      showWeatherLabel: '위젯에 날씨 팁 함께 표시',
      showWeatherDesc: '비 소식이나 저녁 추위 안내를 위젯 한 줄로 깔끔하게 보여 줘요.',
      syncNow: '지금 위젯 동기화',
      lastSynced: (time) => `최근 동기화: ${time}`,
      setupHint:
        '실제 기기(Expo 개발/프로덕션 빌드)에서는 iOS 잠금·홈 화면 또는 Android 위젯 목록에서 "확실해?" 위젯을 바로 추가할 수 있어요.',
      syncedBannerTitle: '위젯 동기화 완료 ✓',
      syncedBannerBody: '잠금 화면과 홈 화면 위젯에 최신 체크 상태를 반영했어요.',
    },
    optionalChecks: {
      buttonLabel: '목록 편집',
      modalTitle: '체크리스트 꾸미기',
      modalSubtitle: (scenarioName) =>
        `‘${scenarioName}’ 시나리오에서 기본·선택 항목을 한 번에 켜고 끄거나, 나만의 체크 항목을 추가해 보세요.`,
      activeCount: (count) => `${count}개 사용 중`,
      catAll: '전체',
      catDefaults: '📌 기본 항목',
      catSelfCare: '💧 건강 & 케어',
      catPersonalPrep: '🌸 외출 준비',
      catPetsPlants: '🐾 반려동물 & 식물',
      catHomeSafety: '🔒 집 안전',
      catHomeCare: '🏠 집 관리',
      catBagPrep: '🎒 가방 필수템',
      catTransport: '🚗 교통 & 차량',
      catSocialEtiquette: '🌍 매너 & 일상',
      catTravelOutdoors: '🏕️ 여행 & 야외',
      catSpecialEvents: '🎉 경조사 & 일정',
      catNight: '🌙 취침 전',
      catSportFamily: '🏋️ 운동 & 가족',
      catCustom: '✨ 내가 만든 항목',
      customInputPlaceholder: '나만의 항목 입력 (예: 렌즈액 챙겼어?)',
      customAddBtn: '추가 & 켜기',
      customEmpty: '아직 직접 만든 항목이 없어요. 위에서 추가해 두고 필요할 때마다 켜고 꺼 보세요.',
      customBadge: '내 항목',
      criticalOn: '필수',
      criticalOff: '필수로 표시',
      searchPlaceholder: '항목 검색 (고데기, 보일러, 택배, 알람...)',
      searchResultsCount: (count) => `검색 결과 ${count}개`,
      searchAllCategories: '전체 카테고리에서 검색 중',
      searchClear: '지우기',
      searchEmptyTitle: (query) => `‘${query}’ 관련 기본 항목을 찾지 못했어요.`,
      searchAddCustomBtn: (query) => `‘${query}’ 직접 추가하고 켜기`,
      doneBtn: '완료',
    },
    troll: {
      cardTitle: '재치 & 잔소리 알림',
      cardSubtitle: '오늘 체크를 안 했을 때 날씨 맞춰 센스 있게 콕 찔러요',
      cardDesc:
        '오늘 아직 체크하지 않았는데 밖에 비, 추위, 강풍이 예정돼 있으면 매번 새로운 멘트로 챙겨 드려요. 체크를 완료하면 내일로 자동 미뤄져요.',
      statusCheckedToday: (time) => `오늘 체크 완료 ✓ 다음 알림은 내일 ${time}`,
      statusWaitingToday: (time, weatherLabel) =>
        `오늘 아직 미체크 • ${time} (${weatherLabel})`,
      statusTomorrow: (time) => `다음 재치 알림: 내일 ${time}`,
      timeLabel: '알림 시간',
      testRandomBtn: '랜덤 재치 알림 보내 보기',
      ctxRain: '🌧️ 비',
      ctxCold: '🧥 추위',
      ctxWind: '💨 강풍',
      ctxSun: '☀️ 햇볕',
      ctxGeneral: '🚪 일반',
      weatherTagRain: '비 주의',
      weatherTagCold: '저녁 쌀쌀',
      weatherTagWind: '강풍 주의',
      weatherTagSun: '강한 햇볕',
      weatherTagGeneral: '기본 체크',
    },
    weekdaysShort: ['월', '화', '수', '목', '금', '토', '일'],
  },

  scenarios: {
    'daily-departure': '일상 외출',
    'work-school': '출근 / 등교',
    'vacation-trip': '여행 / 휴가',
    'before-bed': '취침 전',
    'intl-flight': '해외여행 / 비행',
    'visiting-nightout': '약속 / 방문',
    'bike-outdoor': '라이딩 / 야외',
    'beach-summer': '바다 / 물놀이',
    'special-event': '경조사 / 모임',
    'exam-official': '시험 / 관공서',
    'hospital-doctor': '병원 / 진료',
    'hosting-guests': '손님 초대 / 집들이',
    'road-trip': '드라이브 / 장거리',
  },

  items: {
    // === DAILY DEPARTURE ===
    'door-lock': {
      title: '현관문 / 도어락 잠겼어?',
      subtitle: '집 안전의 시작은 도어락 ‘띠리릭’ 소리 확인부터.',
      pastLabel: '현관문 / 도어락 확인됨',
      jokes: [
        '엘리베이터에서 다시 올라가는 건 유산소 운동으로 안 쳐 줘요.',
        '도어락 ‘띠리릭’ 소리 들었으면 이제 손잡이 세 번 흔들기 금지!',
        '지하철 두 정거장 가서 “어, 문 닫았나?” 현타 오기 전에 체크해요.',
      ],
    },
    'ac-off': {
      title: '에어컨 껐어?',
      subtitle: '환경도 지키고 다음 달 전기요금 고지서도 지켜요.',
      pastLabel: '에어컨 꺼짐 확인',
      jokes: [
        '빈 거실 소파한테까지 22도 쾌적한 환경을 제공할 필욘 없어요.',
        '다음 달 관리비 고지서 보고 “우리 집 서버실 돌렸나?” 하지 않으려면 지금 체크!',
        '내가 없는데 혼자 열일하는 에어컨한테도 퇴근시켜 줘요.',
      ],
    },
    'stove-off': {
      title: '가스밸브 / 인덕션 껐어?',
      subtitle: '주방만 확실해도 하루 종일 마음이 놓여요.',
      pastLabel: '가스밸브 / 인덕션 확인됨',
      jokes: [
        '119 소방차는 TV 다큐멘터리에서만 구경하기로 해요.',
        '눈으로 보고 사진 한 컷 찍어 두면 뇌가 10분 뒤에 반박 못 해요.',
        '집 비운 사이에 혼자 알아서 끓는 요리는 없어요 — 밸브 가로 방향 확인!',
      ],
    },
    'keys-taken': {
      title: '집 열쇠 / 카드키 챙겼어?',
      subtitle: '문 앞에서 멍때리는 밤을 미리 막아요.',
      pastLabel: '열쇠 / 카드키 챙김',
      jokes: [
        '도어락 배터리 방전되거나 열쇠 없으면 현관문이 갑자기 철벽으로 보여요.',
        '밤늦게 복도에서 열쇠 기사님 기다리는 민망한 상황은 패스해요.',
        '출장비 아끼면 아이스 아메리카노가 열 잔이에요 — 주머니 톡톡 확인!',
      ],
    },
    'wallet-taken': {
      title: '지갑 / 카드 챙겼어?',
      subtitle: '결제할 때 당황하지 않게 미리 확인해요.',
      pastLabel: '지갑 / 카드 챙김',
      jokes: [
        '계산대 앞에서 “어, 여기 삼성페이 안 되나요?” 정적 흐르기 전에 체크!',
        '요즘은 설거지하고 밥값 대신 내는 시스템이 없어요.',
        '카드, 신분증, 비상금 중 하나라도 있어야 하루가 순탄해요.',
      ],
    },
    'phone-taken': {
      title: '휴대폰 챙겼어?',
      subtitle: '세상과 연결되는 가장 중요한 필수템.',
      pastLabel: '휴대폰 챙김',
      jokes: [
        '지금 손에 들고 이 글 보고 있지만 공짜 초록 체크니까 일단 눌러요.',
        '손에 폰 들고 “내 폰 어디 갔지?” 찾는 분들을 위한 헌정 항목이에요.',
        '폰은 챙겼는데 설마 배터리가 11%는 아니겠죠?',
      ],
    },
    'opt-car-parked-location': {
      title: '주차 위치 기억해?',
      subtitle: '체크하는 순간 현재 GPS 주차 위치를 자동 저장해요.',
      pastLabel: '주차 위치 저장됨',
      jokes: [
        '“지하 3층 B구역이었나, 지하 2층 C구역이었나?” 추리 게임 오늘부로 종료!',
        '마트 장 보고 두 손 무거운데 차 못 찾는 서러움, 탭 한 번으로 끝내요.',
        '주차장 기둥 번호 외우다 10분 만에 까먹는 뇌 대신 앱이 기억해 둬요.',
      ],
    },
    'opt-medications': {
      title: '약 / 영양제 챙겨 먹었어?',
      subtitle: '시간별·매일 알림을 걸어 두면 빼먹을 일 없어요.',
      pastLabel: '약 / 영양제 복용 완료',
      jokes: [
        '“아까 먹었나, 어제 먹은 기억인가?” 매일 반복되는 추리극 종영!',
        '물 한 모금이랑 2초 만에 꿀꺽하고 오늘 건강 미션 클리어해요.',
        '식탁 위에 얌전히 올려 둔 영양제, 쳐다보기만 하면 효과가 없대요.',
      ],
    },

    // === WORK / SCHOOL ===
    'work-door': {
      title: '현관문 / 도어락 잠겼어?',
      subtitle: '업무와 수업에만 집중할 수 있는 첫 번째 조건.',
      pastLabel: '현관문 잠금 확인',
      jokes: [
        '회의 한가운데서 갑자기 “어, 도어락 닫혔나?” 하고 멍때리지 않으려면 체크!',
        '1층 내려갔다 다시 올라오면 출근길 지각 확정이에요.',
        '문 잠금만 확실해도 오늘 출근 스트레스 하나는 덜고 가요.',
      ],
    },
    'work-laptop': {
      title: '노트북이랑 충전기 챙겼어?',
      subtitle: '배터리 걱정 없이 하루를 끝까지 버텨요.',
      pastLabel: '노트북 & 충전기 챙김',
      jokes: [
        '노트북만 챙기고 충전기 빼놓고 오는 게 제일 킹받는 국룰이에요.',
        '가방이 평소보다 유난히 가볍다면 지금 바로 지퍼 열어 보세요.',
        '남의 충전기 빌리러 사무실 투어 다니지 않으려면 지금 체크!',
      ],
    },
    'work-badge': {
      title: '사원증 / 학생증 챙겼어?',
      subtitle: '출입 게이트 앞에서 당당하게 삑 통과해요.',
      pastLabel: '사원증 / 학생증 챙김',
      jokes: [
        '로비 게이트 앞에서 임시 출입증 적으며 5분 서 있기 싫으면 꼭 챙겨요.',
        '출근길에 제일 민망한 순간: 개찰구에서 목걸이가 비어 있을 때.',
        '가방 구석이나 어제 입은 겉옷 주머니에 숨어 있을 확률 90%예요.',
      ],
    },
    'work-headphones': {
      title: '이어폰 / 헤드폰 챙겼어?',
      subtitle: '출퇴근길 내 귀의 평화를 지켜 주는 방패.',
      pastLabel: '이어폰 챙김',
      jokes: [
        '지하철에서 이어폰 없이 40분 버티는 건 생각보다 엄청난 인내심 테스트예요.',
        '옆 사람 유튜브 릴스 소리 강제 청취를 막아 줄 유일한 방패!',
        '케이스만 챙기고 안에 유닛이 비어 있는 비극만은 피합시다.',
      ],
    },

    // === VACATION TRIP ===
    'trip-stove-plugs': {
      title: '가스밸브·다리미·멀티탭 다 껐어?',
      subtitle: '장기 외출 전에 가장 중요한 안전 점검이에요.',
      pastLabel: '가스밸브 & 플러그 확인',
      jokes: [
        '휴양지 바다 보면서 “우리 집 멀티탭 켜놨나?” 고민하면 너무 억울하잖아요.',
        '사진 한 장 딱 찍어 두면 여행 내내 마음의 평화가 보장돼요.',
        '가전제품들도 우리가 휴가 간 동안 푹 쉴 권리가 있어요.',
      ],
    },
    'trip-water': {
      title: '수도 밸브랑 창문 다 잠갔어?',
      subtitle: '갑작스러운 비바람에도 우리 집은 끄떡없어요.',
      pastLabel: '수도 밸브 & 창문 점검',
      jokes: [
        '여행 다녀왔는데 거실이 실내 수영장이 되어 있으면 곤란해요.',
        '화장실·베란다 작은 창문 하나까지 쓱 훑어보고 나가요.',
        '10초만 돌아보면 휴가 내내 일기예보 보며 덜덜 떨 일 없어요.',
      ],
    },
    'trip-passport': {
      title: '여권·티켓·신분증 챙겼어?',
      subtitle: '공항이나 역 출발 전 최우선 체크!',
      pastLabel: '여행 서류 & 신분증 챙김',
      jokes: [
        '공항 리무진 타고 나서 “여권 식탁 위에 있어!” 하는 레전드 사연은 남 얘기로 남겨요.',
        '모바일 티켓도 좋지만 신분증 실물 있는지 손으로 직접 만져 봐요.',
        '이것만 손에 쥐고 있으면 나머지 짐은 현지에서 다 해결돼요.',
      ],
    },
    'trip-door': {
      title: '현관문 이중 잠금까지 확인했어?',
      subtitle: '가벼운 마음으로 떠나는 여행의 마지막 도장.',
      pastLabel: '현관문 이중 잠금 완료',
      jokes: [
        '여행 첫날 밤 천장 보며 “문 제대로 닫혔지?” 무한 반복할 필요 없어요.',
        '도어락 소리 듣고 한 번 살짝 당겨 보면 의심 0% 완성!',
        '집 단속 완벽하게 끝내고 이제 진짜 휴가 모드로 전환해요.',
      ],
    },

    // === BEFORE BED ===
    'bed-door': {
      title: '현관문 잠금 확인했어?',
      subtitle: '꿀잠을 위한 가장 확실한 취침 루틴.',
      pastLabel: '취침 전 현관문 확인',
      jokes: [
        '이불 속에 딱 자리 잡았는데 “어, 문 잠갔나?” 싶어서 다시 나오는 게 제일 귀찮아요.',
        '불 끄기 전에 한 번 체크해 두면 밤새 발 뻗고 푹 자요.',
        '잠들기 5분 전 뇌의 뜬금없는 의심을 미리 차단해 버려요.',
      ],
    },
    'bed-stove': {
      title: '가스레인지 / 인덕션 껐어?',
      subtitle: '주방 불씨 제로, 안전한 밤 보내기.',
      pastLabel: '취침 전 주방 확인',
      jokes: [
        '야식 라면 끓여 먹고 약불 깜빡하는 일 없게 마지막 눈도장 꾹!',
        '주방이 조용해야 오늘 밤 꿈자리도 평온해요.',
        '가스밸브 잠금 확인하고 걱정 없이 침대로 직행해요.',
      ],
    },
    'bed-lights': {
      title: '창문 닫고 안 쓰는 불 껐어?',
      subtitle: '조용하고 알뜰한 밤을 위한 마무리.',
      pastLabel: '창문 & 전등 소등 완료',
      jokes: [
        '빈 거실 스탠드가 밤새 소파를 지켜 줄 필요는 없어요.',
        '새벽에 갑자기 소나기 와도 창문 닫혀 있으면 깨지 않고 쭉 자요.',
        '전기세도 아끼고 숙면 환경도 세팅 완료!',
      ],
    },

    // === INTERNATIONAL FLIGHT ===
    'flt-passport-visa': {
      title: '여권·비자·항공권 다 챙겼어?',
      subtitle: '인천공항 카운터 앞에서 심박수 정상을 유지하는 법.',
      pastLabel: '여권 & 항공권 준비 완료',
      jokes: [
        '여권 유효기간 6개월 남았는지까지 확인했다면 당신은 여행 고수!',
        '공항철도 안에서 가방 뒤집어엎는 스릴러는 굳이 안 찍어도 돼요.',
        '입국 서류랑 e-티켓 캡처까지 끝냈으면 출국장 프리패스!',
      ],
    },
    'flt-adapter-powerbank': {
      title: '멀티어댑터랑 보조배터리 기내 수하물에 넣었어?',
      subtitle: '보조배터리는 위탁 수하물 금지! 무조건 기내 반입이에요.',
      pastLabel: '어댑터 & 보조배터리 기내 수납',
      jokes: [
        '위탁 캐리어에 보조배터리 넣으면 공항 안내 방송으로 내 이름이 울려 퍼져요.',
        '현지 호텔 도착해서 콘센트 모양 달라서 멘붕 오기 전에 멀티어댑터 체크!',
        '기내 가방 앞주머니에 딱 넣어 두면 보안검색대도 스무스하게 통과해요.',
      ],
    },
    'flt-currency-cards': {
      title: '트래블카드랑 비상용 현지 화폐 챙겼어?',
      subtitle: '현지 택시나 로컬 맛집이 현금만 받을 때 구세주예요.',
      pastLabel: '해외결제 카드 & 환전 완료',
      jokes: [
        '해외 결제 차단 걸어 놓은 채로 카드 긁다 ‘삑’ 소리 나면 식은땀 나요.',
        '트래블로그·트래블월렛 잔액 충전이랑 비상 현금 조금이면 천하무적!',
        '해외 결제 수수료 아껴서 현지 디저트 하나 더 사 먹어요.',
      ],
    },
    'flt-headphones': {
      title: '이어폰이랑 기내 꿀잠템 챙겼어?',
      subtitle: '목베개, 안대, 노캔 이어폰이면 이코노미도 퍼스트급.',
      pastLabel: '기내 필수템 챙김',
      jokes: [
        '노이즈 캔슬링 없이 10시간 엔진 소리 듣기는 생각보다 고행이에요.',
        '기내에서 볼 넷플릭스랑 플레이리스트 오프라인 저장도 까먹지 마세요!',
        '목베개랑 립밤까지 챙겼으면 기내 컨디션 방어 완료.',
      ],
    },
    'flt-home-lock': {
      title: '멀티탭·수도 밸브·현관문 다 잠갔어?',
      subtitle: '비행기 이륙 후에도 마음이 100% 평온하게.',
      pastLabel: '출국 전 집 안전 점검 완료',
      jokes: [
        '상공 1만 미터에서 “나 가스 잠갔나?” 생각나면 진짜 돌아갈 방법이 없어요.',
        '출발 전 인증샷 한 방 찍어 두면 비행기 모드에서도 마음이 든든해요.',
        '우리 집 완벽 봉인 완료 — 이제 기내식 뭐 나올지만 고민해요!',
      ],
    },

    // === VISITING / NIGHT OUT ===
    'visit-socks': {
      title: '신발 벗어도 당당한 양말? (구멍 체크!)',
      subtitle: '현관이나 좌식 식당에서 신발 벗을 때 식은땀 제로.',
      pastLabel: '양말 상태 체크 완료',
      jokes: [
        '“신발 벗고 들어오세요~” 소리 듣자마자 엄지발가락에 힘주는 비극 방지!',
        '짝짝이 양말은 집 안에서만 힙한 패션으로 쳐 줘요.',
        '현관에서 당당하게 신발 벗으려면 출발 전 2초 스캔이 생명이에요.',
      ],
    },
    'visit-perfume': {
      title: '향수랑 거울 체크 끝냈어?',
      subtitle: '오늘 만남의 첫인상, 깔끔하고 향기롭게.',
      pastLabel: '향수 & 거울 체크 완료',
      jokes: [
        '머리 뒷부분 뜬 거랑 치아에 고춧가루 없는지 최종 스캔 완료!',
        '지나갈 때 은은하게 좋은 향 나면 괜히 하루 기분도 올라가요.',
        '엘리베이터 거울 보고 “오, 오늘 괜찮은데?” 나올 준비 끝!',
      ],
    },
    'visit-gift-keys': {
      title: '집들이 선물 / 간식이랑 집 열쇠 챙겼어?',
      subtitle: '빈손 당황도, 새벽 귀가 문 앞 대기도 전부 방지해요.',
      pastLabel: '선물 & 집 열쇠 챙김',
      jokes: [
        '정성껏 사 둔 케이크를 현관 신발장 위에 두고 나가는 참사만은 피해요.',
        '재밌게 놀고 밤늦게 돌아왔는데 공동현관 카드 없으면 급 피곤해져요.',
        '센스 있는 손님으로 입장하고, 안락하게 내 방으로 컴백하기!',
      ],
    },
    'visit-message': {
      title: '“지금 출발해!” 톡 보냈어?',
      subtitle: '원탭 메시지로 가족이나 친구 걱정을 싹 덜어요.',
      pastLabel: '출발 안내 톡 전송됨',
      jokes: [
        '“어디쯤이야?” 폭풍 카톡 오기 전에 먼저 톡 한 통 날리는 센스!',
        '“도착하면 연락해~” 하고 기다리는 사람한테 안심 도장 꾹.',
        '딱 3초면 약속 시간도 맞추고 마음도 편해져요.',
      ],
    },

    // === BIKE / OUTDOORS ===
    'bike-gear': {
      title: '헬멧·자전거 자물쇠·라이트 챙겼어?',
      subtitle: '안전하게 달리고, 카페 앞에서도 마음 편히 세워 둬요.',
      pastLabel: '라이딩 장비 확인 완료',
      jokes: [
        '자물쇠 없이 잠깐 편의점 들어갔다 나오면 내 자전거가 새 주인을 만나요.',
        '해 지면 라이트 없는 자전거는 스텔스 모드라 엄청 위험해요.',
        '헬멧 끈 딱 조이고 라이트 켜면 한강 라이딩 준비 끝!',
      ],
    },
    'bike-water': {
      title: '물통·여벌 티셔츠·선크림 챙겼어?',
      subtitle: '땀 흘리고 갈증 나기 전에 미리 대비해요.',
      pastLabel: '수분 & 자외선 준비 완료',
      jokes: [
        '오르막길 중간에 물 떨어지면 진짜 세상이 흑백으로 보여요.',
        '선크림 빼먹으면 반팔 라인 그대로 강제 태닝 확정이에요.',
        '물통 꽉 채워 챙겼으면 오늘 코스도 가볍게 완주!',
      ],
    },
    'bike-firstaid': {
      title: '밴드랑 휴대폰 배터리 충분해?',
      subtitle: '예상치 못한 스크래치랑 길 찾기 모두 대비해요.',
      pastLabel: '구급 밴드 & 배터리 확인',
      jokes: [
        '방수 밴드 두 장은 무게 0g인데 필요할 땐 진짜 금보다 귀해요.',
        '라이딩 앱 켜고 달릴 때 배터리 20%는 생각보다 순삭이에요.',
        '길 잃어도 지도 켜고 택시 부를 배터리는 남겨 둬야죠!',
      ],
    },
    'bike-door': {
      title: '현관문 잠그고 열쇠 지퍼에 넣었어?',
      subtitle: '땀 뻘뻘 흘리고 돌아와 문 앞에서 멘붕 오지 않게.',
      pastLabel: '현관 잠금 & 열쇠 수납',
      jokes: [
        '라이딩 끝나고 땀 범벅인데 집 못 들어가면 그날 하루가 너무 길어져요.',
        '열린 주머니에 넣은 키는 과속방지턱 넘을 때 탈출을 시도해요.',
        '지퍼 싹 잠그고 확인 끝 — 이제 바람 가르며 달려요!',
      ],
    },

    // === BEACH / SUMMER ===
    'beach-towel-swim': {
      title: '수건·수영복·아쿠아슈즈(슬리퍼) 챙겼어?',
      subtitle: '바다 도착해서 수건 없는 대참사를 미리 막아요.',
      pastLabel: '물놀이 기본템 챙김',
      jokes: [
        '신나게 물놀이하고 나와서 수건 없을 때의 그 막막함, 다들 알죠?',
        '한여름 모래사장 맨발 걷기는 강제 불판 체험이에요 — 슬리퍼 필수!',
        '젖은 옷 담을 비닐봉지까지 하나 챙기면 센스 만점!',
      ],
    },
    'beach-spf-hat': {
      title: '선크림·선글라스·모자 챙겼어?',
      subtitle: '바닷가 자외선 아래 익은 랍스터 엔딩 방지.',
      pastLabel: '자외선 차단템 챙김',
      jokes: [
        '선크림 대충 넘기면 저녁에 샤워할 때 등짝에서 불꽃이 튀어요.',
        '선글라스 없으면 바닷가 인생샷 전부 눈 찡그린 짤로 남아요.',
        '자외선 완벽 철벽 방어하고 여름만 깔끔하게 즐겨요!',
      ],
    },
    'beach-bug-pouch': {
      title: '모기 기피제랑 휴대폰 방수팩 챙겼어?',
      subtitle: '충전 단자 모래 유입 차단, 저녁 모기 철벽 방어.',
      pastLabel: '방수팩 & 기피제 챙김',
      jokes: [
        '충전 단자에 바닷물 한 방울 들어가면 하루 종일 경고음만 울려요.',
        '해 질 녘 바닷가 모기들한테 무료 뷔페 오픈해 주지 말아요.',
        '방수팩 지퍼 꾹꾹 눌러 닫고 물놀이 인생샷 건져요!',
      ],
    },
    'beach-faucet-door': {
      title: '베란다 수도·에어컨·현관문 다 확인했어?',
      subtitle: '집 걱정 없이 파도에 몸을 맡겨요.',
      pastLabel: '물놀이 전 집 점검 완료',
      jokes: [
        '튜브 타고 둥둥 떠 있는데 갑자기 “에어컨 껐나?” 떠오르면 집중 깨져요.',
        '창문이랑 현관문 확실히 체크하고 여름휴가 풀충전하고 와요.',
        '집은 안전하게 대기 중 — 이제 물놀이만 신나게!',
      ],
    },

    // === SPECIAL EVENT ===
    'evt-gift-envelope': {
      title: '축의금 / 경조사 봉투 & 현금 챙겼어?',
      subtitle: '예식장 로비에서 식은땀 흐르는 상황을 원천 차단해요.',
      pastLabel: '축의금 / 경조사 봉투 챙김',
      jokes: [
        '예식장 도착해서 “어, 봉투 식탁 위에…” 하면 ATM 찾아 전력 질주해야 해요.',
        '봉투에 이름까지 예쁘게 적어 넣었는지 한 번만 더 확인!',
        '현금이랑 봉투 손에 쥐고 있으면 로비에서도 여유만만이에요.',
      ],
    },
    'evt-gift-tag': {
      title: '가격표 떼고 축하 카드 썼어?',
      subtitle: '가격표 붙은 채 선물 건네는 아찔한 에피소드 방지.',
      pastLabel: '가격표 제거 & 카드 확인',
      jokes: [
        '가격표 그대로 붙여서 건네면 단톡방에서 3년짜리 놀림감 예약이에요.',
        '짧게라도 한 줄 적은 카드가 선물 감동을 두 배로 만들어 줘요.',
        '쇼핑백 안쪽까지 쓱 훑고 완벽한 센스로 건네 봐요!',
      ],
    },
    'evt-ticket-qr': {
      title: '모바일 초대장 / 입장 QR이랑 배터리 OK?',
      subtitle: '행사장은 늘 데이터가 안 터져요 — 지금 캡처해 둬요.',
      pastLabel: '티켓 / 입장 QR 준비 완료',
      jokes: [
        '입장 줄 맨 앞에 서는 순간 데이터가 빙글빙글 도는 건 과학이에요.',
        'QR 화면 미리 캡처해 두면 뒷사람 눈치 안 보고 1초 컷 입장!',
        '배터리까지 넉넉하면 사진 찍고 인증샷 남기기도 완벽해요.',
      ],
    },
    'evt-spare-shoes': {
      title: '편한 여벌 신발 차나 가방에 넣었어?',
      subtitle: '행사 시작 두 시간 뒤의 내가 진심으로 감사할 선택.',
      pastLabel: '편한 여벌 신발 챙김',
      jokes: [
        '구두 신고 두 시간 서 있다가 차 트렁크 운동화 보면 진짜 눈물 나게 반가워요.',
        '사진 찍을 땐 멋지게, 귀갓길엔 발이 행복하게!',
        '오늘의 작은 준비가 내일 아침 발바닥 컨디션을 살려요.',
      ],
    },
    'evt-stain-kit': {
      title: '얼룩 제거 티슈 / 미니 옷핀 챙겼어?',
      subtitle: '밝은 옷에 소스 튀는 위기 상황도 10초 만에 해결.',
      pastLabel: '얼룩 티슈 / 옷핀 챙김',
      jokes: [
        '하얀 옷 입은 날만 유독 양념이 자석처럼 날아오는 거 아시죠?',
        '얼룩 티슈 하나 있으면 뷔페 앞에서도 자신 있게 먹방 가능!',
        '단추나 밑단 풀려도 미니 옷핀 하나로 당황 없이 커버해요.',
      ],
    },
    'evt-outfit-ironed': {
      title: '옷 다림질·지퍼·액세서리 최종 체크했어?',
      subtitle: '현관 앞 마지막 점검 — 사진 어디서 찍어도 완벽하게.',
      pastLabel: '행사 복장 점검 완료',
      jokes: [
        '포토월 앞에서 옷깃 접힌 걸 나중에 사진으로 발견하면 은근 아쉬워요.',
        '지퍼, 단추, 시계, 귀걸이까지 3초 풀스캔 완료!',
        '오늘 베스트 드레서 예약 — 자신 있게 문 열고 나가요.',
      ],
    },

    // === EXAM / OFFICIAL ===
    'exm-entry-id': {
      title: '수험표 / 예약 확인서랑 신분증 챙겼어?',
      subtitle: '고사장이나 민원실 문 앞에서 발길 돌리지 않는 1순위 체크.',
      pastLabel: '수험표 & 신분증 챙김',
      jokes: [
        '고사장 정문 앞에서 신분증 두고 온 걸 알면 진짜 시간이 멈추는 기분이에요.',
        '모바일 신분증 안 되는 시험도 많으니 실물 신분증 꼭 손으로 확인!',
        '이 두 가지만 챙겼으면 오늘 시험의 절반은 이미 성공이에요.',
      ],
    },
    'exm-docs-photo': {
      title: '증명사진·서류 사본·서명 다 챙겼어?',
      subtitle: '창구 앞에서 “복사본 한 장 모자라요” 소리 듣지 않기.',
      pastLabel: '공식 서류 파일 확인',
      jokes: [
        '번호표 40분 기다렸는데 서류 한 장 빠져서 다시 돌아오는 건 너무 가혹해요.',
        '도장·서명 칸 비어 있는 곳 없는지 파일 열어서 쓱 확인해요.',
        '서류 완벽하게 쫙 꺼내면 담당자도 미소 짓고 일 처리가 빨라져요.',
      ],
    },
    'exm-pens': {
      title: '컴싸·수정테이프·필기구 챙겼어?',
      subtitle: '책상 앞에서 옆 사람한테 펜 빌릴 일 없게 준비해요.',
      pastLabel: '필기구 세트 챙김',
      jokes: [
        '시험 5분 전에 컴퓨터용 사인펜 찾아 편의점 뛰는 스릴은 사양할게요.',
        '볼펜 잉크 제대로 나오는지 출발 전 한 줄 쓱 그어 보는 센스!',
        '여분 펜 하나 더 챙겨 두면 손 떨릴 일 없이 답안지에만 집중돼요.',
      ],
    },
    'exm-no-metal': {
      title: '스마트워치·금속류·반입 금지 물품 뺐어?',
      subtitle: '입실 직전 보관함 찾아 헤매는 허둥지둥을 없애요.',
      pastLabel: '반입 금지 물품 정리됨',
      jokes: [
        '스마트워치 차고 입실했다가 부정행위 오해받으면 진짜 억울하잖아요.',
        '아날로그 시계 빼고 전자기기는 미리 가방이나 집에 깔끔하게 둬요.',
        '감독관 안내 나올 때 여유롭게 앉아 있으면 기세부터 달라져요.',
      ],
    },
    'exm-phone-silent': {
      title: '휴대폰 무음 & 알람 전부 껐어?',
      subtitle: '쥐 죽은 듯 조용한 공간에서 민망한 벨소리 완벽 차단.',
      pastLabel: '휴대폰 무음 & 알람 해제',
      jokes: [
        '고요한 시험장에서 내 폰 알람 울리면 체감상 5년은 늙어 버려요.',
        '진동도 모자라니 시험장·면접장에서는 전원 완전 OFF까지 확인!',
        '미디어 볼륨이랑 미리 맞춰 둔 알람까지 싹 꺼 두면 안심 100%.',
      ],
    },
    'exm-slides-backup': {
      title: '출력본 이력서 / 오프라인 발표 파일 챙겼어?',
      subtitle: '회의실 와이파이가 배신해도 오프라인 백업이 있으면 끄떡없어요.',
      pastLabel: '발표 자료 / 이력서 백업 완료',
      jokes: [
        '발표 시작 1분 전에 클라우드 로딩 화면이 멈추는 건 거의 머피의 법칙이에요.',
        'PDF 변환본이랑 USB 하나 챙겨 두면 어떤 PC에서도 폰트 안 깨져요.',
        '준비된 발표자는 와이파이가 끊겨도 눈 하나 깜짝 안 해요.',
      ],
    },

    // === HOSPITAL / DOCTOR ===
    'doc-fasting': {
      title: '금식 조건 OK? (채혈·복약 시간 확인)',
      subtitle: '무의식중에 마신 커피 한 모금에 검사 일정 밀리지 않게.',
      pastLabel: '금식 / 복약 조건 확인',
      jokes: [
        '아침에 습관처럼 아이스 아메리카노 한 모금 마시고 채혈 취소되는 비극 방지!',
        '물도 안 되는 검사인지, 복용 중인 약은 먹어도 되는지 한 번만 더 봐요.',
        '금식 성공하고 검사 끝난 뒤 먹는 첫 끼가 세상에서 제일 맛있어요.',
      ],
    },
    'doc-results-id': {
      title: '신분증·이전 검사지·처방전 챙겼어?',
      subtitle: '병원 본인확인 의무화! 실물 신분증이나 모바일 건강보험증 필수예요.',
      pastLabel: '신분증 & 진료 서류 챙김',
      jokes: [
        '병원 접수대에서 신분증 없어서 당황하는 일, 요즘 제일 흔한 실수예요.',
        '이전 검사 결과지 챙겨 가면 같은 검사 두 번 안 해도 돼서 시간·비용 세이브!',
        '신분증 딱 꺼내고 진료실 들어가면 상담도 훨씬 매끄러워요.',
      ],
    },
    'doc-meds-allergy': {
      title: '복용 중인 약이랑 알레르기 메모했어?',
      subtitle: '진료실에서 “그 하얀 작은 알약이요…” 하지 않게 미리 적어요.',
      pastLabel: '복용 약 & 알레르기 정리됨',
      jokes: [
        '의사 선생님 앞에서 “저번에 먹던 분홍색 동그란 약…” 하고 묘사할 필요 없어요.',
        '약봉투 사진 한 장만 찍어 둬도 진료실에서 초고속으로 설명 끝!',
        '증상 시작한 날짜랑 궁금한 질문 두 개만 적어 가도 본전 뽑아요.',
      ],
    },
    'doc-appointment': {
      title: '예약 시간·진료과 위치·주차 확인했어?',
      subtitle: '본관·별관 사이를 전력 질주하지 않고 여유 있게 도착해요.',
      pastLabel: '진료 예약 & 동선 확인',
      jokes: [
        '대학병원 주차 대기 줄은 예상보다 늘 20분 더 길어요.',
        '본관인지 암병원인지 미리 봐 두면 로비에서 미로 탈출 안 해도 돼요.',
        '10분 일찍 도착해서 숨 고르고 들어가면 궁금한 것도 안 까먹어요.',
      ],
    },

    // === HOSTING GUESTS ===
    'hst-bathroom': {
      title: '화장실 새 수건·비누·휴지·휴지통 OK?',
      subtitle: '손님 오기 5분 전, 전설의 화장실 최종 점검!',
      pastLabel: '손님맞이 화장실 점검 완료',
      jokes: [
        '손님 오기 5분 전 화장실 스캔은 만국 공통의 국룰이에요.',
        '새 수건 뽀송하게 걸어 두고 휴지 여유분 채워 두면 호스트 점수 급상승!',
        '거울 물때만 쓱 닦아도 집 전체가 두 배는 더 깔끔해 보여요.',
      ],
    },
    'hst-drinks-tea': {
      title: '음료 시원하게 넣고 얼음·커피 준비했어?',
      subtitle: '초인종 울리고 “어, 음료수 상온에 뒀어!” 당황 제로.',
      pastLabel: '음료 & 다과 준비 완료',
      jokes: [
        '벨 울릴 때 냉동실에 급하게 캔 넣는 스킬은 이제 졸업해요.',
        '얼음 넉넉하고 커피·차만 준비돼도 손님들 입꼬리가 자동으로 올라가요.',
        '컵이랑 냅킨까지 미리 꺼내 두면 여유로운 호스트 완성!',
      ],
    },
    'hst-entry-slippers': {
      title: '현관 정리하고 손님용 실내화 꺼냈어?',
      subtitle: '문 열자마자 기분 좋아지는 깔끔한 첫인상.',
      pastLabel: '현관 & 손님용 실내화 준비',
      jokes: [
        '현관에 신발 장애물 코스 펼쳐 놓지 않고 깔끔하게 모셔요.',
        '폭신한 실내화 나란히 놓여 있으면 손님도 대접받는 기분이 들어요.',
        '외투 걸어 둘 자리까지 비워 두면 집들이 센스 만점!',
      ],
    },
    'hst-wifi-scent': {
      title: '실내 온도·환기·와이파이 비번 준비됐어?',
      subtitle: '공유기 뒤집어서 16자리 비번 눈 찡그리며 안 읽어도 돼요.',
      pastLabel: '실내 환경 & 와이파이 준비',
      jokes: [
        '손님이 와이파이 물어볼 때 공유기 밑바닥 보며 엎드리지 않아도 돼요.',
        '10분 환기하고 실내 온도만 맞춰 놔도 카페 부럽지 않은 분위기 완성!',
        '은은한 향에 잔잔한 플레이리스트까지 틀어 두면 집들이 대성공.',
      ],
    },

    // === ROAD TRIP ===
    'rdt-hgs-tires': {
      title: '하이패스 잔액, 타이어 공기압, 워셔액 OK?',
      subtitle: '고속도로 톨게이트 경고음도, 뿌연 앞유리도 전부 방지해요.',
      pastLabel: '하이패스·타이어·워셔액 확인',
      jokes: [
        '하이패스 카드 빠져서 톨게이트에서 삐빅 울리면 뒷차 눈빛이 따가워요.',
        '고속도로에서 벌레 붙었는데 워셔액 텅 비어 있으면 진짜 앞이 캄캄해요.',
        '출발 전 타이어랑 하이패스만 체크해도 장거리 드라이브가 매끄러워요.',
      ],
    },
    'rdt-emergency-kit': {
      title: '구급함·안전삼각대·비상 장비 트렁크에 있어?',
      subtitle: '평생 안 꺼내면 제일 좋지만, 트렁크에 있으면 든든해요.',
      pastLabel: '차량 비상 장비 확인됨',
      jokes: [
        '안 쓸수록 좋은 아이템 1위, 없으면 제일 당황하는 아이템 1위예요.',
        '타이어 펑크 키트나 점프스타터 위치만 알아 둬도 마음의 여유가 달라요.',
        '비상 상황 대비 끝! 이제 안전 운전만 하면 돼요.',
      ],
    },
    'rdt-car-tech': {
      title: '차량용 충전기·거치대·선글라스 챙겼어?',
      subtitle: '내비게이션 배터리도 지키고, 정면 햇빛도 깔끔하게 차단해요.',
      pastLabel: '차량용 충전·거치대·선글라스 OK',
      jokes: [
        '초행길 분기점 앞에서 내비 폰 배터리 5% 뜨면 심장이 쫄깃해져요.',
        '오후 서쪽 햇빛 정면으로 맞을 때 선글라스 없으면 진짜 눈물 나요.',
        '거치대 꽉 조이고 충전선 꽂아 두면 드라이브 준비 100% 완료!',
      ],
    },
    'rdt-offline-maps': {
      title: '오프라인 지도랑 드라이브 플리 다운받았어?',
      subtitle: '긴 터널이나 산길에서도 지도와 노래가 끊기지 않게.',
      pastLabel: '지도 & 플레이리스트 저장 완료',
      jokes: [
        '분위기 한창 올랐는데 산길에서 노래 끊기고 버퍼링 뜨면 김 빠져요.',
        '내비 업데이트랑 플레이리스트 미리 받아 두면 시골길도 거침없어요.',
        '신나는 떼창 플리 장착 완료 — 휴게소까지 순삭 예약!',
      ],
    },
    'rdt-road-snacks': {
      title: '생수·휴게소 전 간식·물티슈 챙겼어?',
      subtitle: '갑자기 고속도로가 주차장이 되어도 차 안 분위기는 평화롭게.',
      pastLabel: '드라이브 간식 & 물티슈 챙김',
      jokes: [
        '정체 구간에서 배고픈 동승자 달래는 데는 과자랑 생수가 특효약이에요.',
        '차 안에서 간식 먹고 손 닦을 물티슈 있으면 핸들이 뽀송뽀송해요.',
        '졸음 쫓는 껌이나 사탕까지 챙겼으면 베스트 드라이버!',
      ],
    },

    // === OPTIONAL CATALOG (78 ITEMS) ===
    'opt-brush-teeth': {
      title: '양치했어?',
      subtitle: '상쾌하게 하루를 여는 기본 중의 기본.',
      pastLabel: '양치 완료',
      jokes: [
        '대화하다가 상대방이 슬쩍 반 발짝 물러나는 불상사를 막아요.',
        '커피 마시기 전이든 후든 상쾌한 입안이 자신감의 시작이에요.',
        '치실이나 가글까지 끝냈으면 오늘 매너 점수 만점!',
      ],
    },
    'opt-drink-water': {
      title: '오늘 물 마셨어?',
      subtitle: '물 한 잔만 마셔도 몸 컨디션이 확 달라져요.',
      pastLabel: '물 마시기 완료',
      jokes: [
        '아이스 아메리카노는 물로 안 쳐 줘요, 아쉽지만 팩트예요.',
        '지금 시원하게 한 컵 들이켜면 오후 두통 확률이 확 내려가요.',
        '내 몸이 카페인 말고 진짜 H2O를 기다리고 있어요!',
      ],
    },
    'opt-skincare-spf': {
      title: '선크림 / 스킨케어 발랐어?',
      subtitle: '30초 투자로 10년 뒤 피부를 지켜요.',
      pastLabel: '선크림 / 스킨케어 완료',
      jokes: [
        '흐린 날에도 자외선은 쉬지 않고 정상 출근한대요.',
        '귀찮아도 선크림 한 번 쓱 발라 두면 저녁에 스스로 뿌듯해요.',
        '미래의 내 피부가 오늘의 30초를 영원히 기억할 거예요.',
      ],
    },
    'opt-breakfast-snack': {
      title: '아침 챙겨 먹었거나 간식 넣었어?',
      subtitle: '빈속으로 나가서 오후에 방전되지 않게 챙겨요.',
      pastLabel: '아침 / 간식 챙김',
      jokes: [
        '배고플 때 내리는 결정은 대부분 후회로 끝난다는 학계의 정설.',
        '바나나나 에너지바 하나만 가방에 넣어도 오전 집중력이 달라져요.',
        '공복 예민 보스 변신을 막아 주는 소중한 간식 한 줌!',
      ],
    },
    'opt-feed-pets': {
      title: '반려동물 사료랑 신선한 물 챙겨줬어?',
      subtitle: '밥그릇과 물그릇이 넉넉한지 나가기 전 한 번 확인해요.',
      pastLabel: '반려동물 밥 & 물 확인',
      jokes: [
        '지금 텅 빈 밥그릇 옆에서 냥이·댕댕이가 원망의 눈빛을 쏘고 있을지도 몰라요.',
        '물그릇에 먼지 안 떴는지 쓱 갈아 주고 나가면 퇴근 때까지 안심!',
        '배부른 반려동물 = 집안 소파의 평화 유지!',
      ],
    },
    'opt-water-plants': {
      title: '화분에 물 줬어?',
      subtitle: '초록 친구들도 오늘 한 모금 기다리고 있어요.',
      pastLabel: '화분 물 주기 완료',
      jokes: [
        '선인장까지 목마르다고 째려보기 전에 흙 한 번 만져 봐요.',
        '잎이 시무룩하게 고개 숙이기 전에 물 한 컵 톡톡!',
        '물 주고 나면 괜히 내 마음도 같이 싱그러워지는 기분이에요.',
      ],
    },
    'opt-pet-safety': {
      title: '반려동물용 방묘문 / 창문 안전 확인했어?',
      subtitle: '호기심 많은 우리 아이가 집에서 100% 안전하도록.',
      pastLabel: '반려동물 안전 점검 완료',
      jokes: [
        '방묘창·방묘문 걸쇠 딱 걸려 있는지 확인해야 퇴근까지 맘이 놓여요.',
        '식탁 위에 초콜릿이나 포도 같은 위험한 음식 없는지도 쓱 체크!',
        '호기심 대장 우리 아이, 오늘도 안전하게 집 지키기 완료.',
      ],
    },
    'opt-take-trash': {
      title: '나가면서 쓰레기 버릴 거 없어?',
      subtitle: '퇴근하고 돌아왔을 때 쾌적한 집 공기 맞이하기.',
      pastLabel: '쓰레기 배출 완료',
      jokes: [
        '오늘 안 버리고 나가면 저녁에 문 열자마자 미스터리한 냄새가 반겨 줘요.',
        '어차피 1층 내려가는 길, 손에 들기만 하면 집안 공기가 달라져요.',
        '배달 용기 봉투랑 작별하고 상쾌하게 귀가합시다!',
      ],
    },
    'opt-unplug-iron': {
      title: '다리미 / 커피머신 / 소형 가전 코드 뽑았어?',
      subtitle: '외출 후 불안 1순위, 콘센트 눈도장으로 끝내요.',
      pastLabel: '소형 가전 코드 뽑음',
      jokes: [
        '“다리미 껐나?”는 인류 역사상 가장 오래된 공포 영화 소재예요.',
        '뽑아 놓은 플러그 사진 한 컷이면 오늘 하루 불안 0% 달성!',
        '멀티탭 스위치 ‘딸깍’ 끄고 마음 편히 현관문을 나서요.',
      ],
    },
    'opt-windows-balcony': {
      title: '창문이랑 베란다 문 닫았어?',
      subtitle: '갑작스러운 소나기나 황사·미세먼지도 문제없게.',
      pastLabel: '창문 & 베란다 문 닫음',
      jokes: [
        '맑다가 갑자기 소나기 쏟아질 때 창문 열려 있으면 거실이 물바다 돼요.',
        '강풍에 문 쾅 닫히는 소리 안 나게 손잡이 끝까지 꾹 확인!',
        '외출 중 미세먼지 무단 침입을 원천 봉쇄했어요.',
      ],
    },
    'opt-appliances-off': {
      title: '세탁기 / 식기세척기 확인했어?',
      subtitle: '집 비운 사이 물 새거나 멈춰 있을 걱정 없이.',
      pastLabel: '세탁기 / 식기세척기 확인',
      jokes: [
        '내가 없는 사이 탈수 모드로 세탁기가 욕실에서 브레이크댄스 추면 안 되잖아요.',
        '세탁 끝난 빨래 방치되기 전에 예약 시간이나 종료 상태 체크!',
        '조용하고 평화로운 집을 위해 가전들도 잠시 휴식 시간.',
      ],
    },
    'opt-powerbank-cable': {
      title: '보조배터리 / 충전 케이블 챙겼어?',
      subtitle: '밖에서 배터리 3% 생존 게임 시작하지 않으려면 필수.',
      pastLabel: '보조배터리 / 케이블 챙김',
      jokes: [
        '배터리 3%에 화면 밝기 최소로 줄이고 지도 보는 스릴은 이제 그만!',
        '보조배터리는 챙겼는데 정작 충전 케이블이 집에 있는 결말 주의!',
        '보조배터리 자체 잔량도 깜빡이지 않는지 살짝 눌러 봐요.',
      ],
    },
    'opt-headphones': {
      title: '이어폰 챙겼어?',
      subtitle: '이동 시간을 나만의 플레이리스트로 채워요.',
      pastLabel: '이어폰 챙김',
      jokes: [
        '대중교통에서 남의 통화 소리랑 영상 소리 강제 공유를 막아 줘요.',
        '이어폰 없는 이동 시간은 체감상 두 배는 더 길게 느껴져요.',
        '한쪽 유닛만 침대 이불 속에 숨어 있지 않은지 케이스 열어 확인!',
      ],
    },
    'opt-glasses-lens': {
      title: '안경 / 선글라스 챙겼어?',
      subtitle: '흐릿한 세상 말고 선명하고 편안한 시야로.',
      pastLabel: '안경 / 선글라스 챙김',
      jokes: [
        '안경 두고 나가면 멀리 있는 버스 번호가 추상화 작품으로 보여요.',
        '눈 찡그리며 간판 읽다 보면 저녁에 미간 주름이랑 두통이 찾아와요.',
        '안경 닦이 천까지 케이스에 쏙 넣었으면 시야 선명도 100%!',
      ],
    },
    'opt-bottle-tote': {
      title: '텀블러 / 장바구니 챙겼어?',
      subtitle: '지갑도 아끼고 일회용품도 줄이는 소소한 습관.',
      pastLabel: '텀블러 / 장바구니 챙김',
      jokes: [
        '마트 갈 때마다 장바구니 새로 사서 집에 에코백만 열다섯 개인 분 손!',
        '카페 텀블러 할인 쏠쏠하게 챙기면 한 달에 커피 한 잔이 공짜예요.',
        '가방에 접이식 장바구니 하나만 굴러다녀도 퇴근길 장보기가 편해요.',
      ],
    },
    'opt-package-return': {
      title: '택배 반품이나 돌려줄 물건 챙겼어?',
      subtitle: '현관 앞에서 일주일째 눈 마주치던 그 상자, 오늘 끝내요.',
      pastLabel: '반품 택배 / 전달 물건 챙김',
      jokes: [
        '현관 앞 반품 박스가 벌써 4일째 우리 집 인테리어 소품이 되고 있어요.',
        '반품 기한 하루 넘겨서 강제 소장 엔딩 맞기 전에 지금 들고 나가요!',
        '친구한테 빌린 책이나 충전기, 오늘 돌려주면 깔끔하게 미션 끝.',
      ],
    },
    'opt-lunchbox-thermos': {
      title: '도시락 / 보온병 챙겼어?',
      subtitle: '식탁 위에 덩그러니 남은 도시락은 절대 용서하지 않아요.',
      pastLabel: '도시락 / 보온병 챙김',
      jokes: [
        '아침에 정성껏 싸 놓고 식탁에 두고 오면 점심시간에 진짜 현타 와요.',
        '냉장고에 넣어 둔 샐러드랑 텀블러, 문 열기 전에 손에 쥐었는지 확인!',
        '점심값 아끼고 맛있게 먹으려면 현관에서 2초만 멈춰 봐요.',
      ],
    },
    'opt-tissues-wipes': {
      title: '휴대용 티슈랑 물티슈 챙겼어?',
      subtitle: '평소엔 관심 없다가 꼭 필요할 때만 없는 신기한 물건.',
      pastLabel: '티슈 / 물티슈 챙김',
      jokes: [
        '커피 쏟거나 재채기 터지는 순간, 티슈 가진 사람이 그 자리의 영웅이에요.',
        '가방 속 미니 물티슈 한 팩이면 길거리 간식 먹을 때도 끄떡없어요.',
        '딱 한 장 남은 빈 팩 말고 새 걸로 채워 뒀는지 확인!',
      ],
    },
    'opt-watch-earbuds-charge': {
      title: '스마트워치랑 무선 이어폰 충전됐어?',
      subtitle: '배터리 나간 스마트워치는 그냥 무거운 팔찌예요.',
      pastLabel: '워치 & 이어폰 충전 확인',
      jokes: [
        '방전된 스마트워치는 시간도 안 알려 주는 비싼 손목 장신구일 뿐이에요.',
        '노래 제일 좋은 하이라이트에서 “배터리가 부족합니다” 뜨면 김 빠져요.',
        '나가기 10분 전 급속 충전만 꽂아 둬도 반나절은 거뜬해요!',
      ],
    },
    'opt-perfume-deo': {
      title: '향수 / 데오드란트 뿌렸어?',
      subtitle: '엘리베이터와 만원 지하철 옆 사람들이 감사해해요.',
      pastLabel: '향수 / 데오드란트 완료',
      jokes: [
        '출근길 엘리베이터 안에서 은은하게 좋은 향기 나면 괜히 기분 좋아져요.',
        '여름엔 데오드란트 한 번이 하루 종일 뽀송함을 지켜 주는 마법이에요.',
        '과하지 않게 톡톡 — 오늘 첫인상 호감도 업!',
      ],
    },
    'opt-mirror-check': {
      title: '나가기 전 거울 체크했어?',
      subtitle: '옷깃 정돈, 머리 상태 OK — 준비 완료.',
      pastLabel: '거울 체크 완료',
      jokes: [
        '카라 한쪽 접힌 채로 점심시간까지 돌아다니는 민망함을 막아 줘요.',
        '까치집 뜬 뒷머리랑 눈곱 체크, 딱 3초면 오늘 외모 방어 끝!',
        '거울 보고 “오, 오늘 좀 괜찮네?” 한 마디 하고 자신 있게 출발해요.',
      ],
    },
    'opt-contacts-drops': {
      title: '인공눈물 / 렌즈 보존액 챙겼어?',
      subtitle: '오후 6시 뻑뻑한 눈을 살려 주는 작은 구세주.',
      pastLabel: '인공눈물 / 렌즈 케어 챙김',
      jokes: [
        '에어컨·히터 바람 맞은 오후 6시엔 인공눈물 한 개가 액체 금덩이예요.',
        '렌즈 갑자기 찢어졌을 때 여분이나 안경 있으면 진짜 천국이에요.',
        '파우치 구석에 일회용 인공눈물 두 개만 챙겨도 하루가 촉촉해요.',
      ],
    },
    'opt-lights-tv': {
      title: '전등이랑 TV 껐어?',
      subtitle: '빈 소파는 지금 나오는 드라마에 전혀 관심 없어요.',
      pastLabel: '전등 & TV 꺼짐 확인',
      jokes: [
        '내가 없는데 거실 TV가 혼자 예능 보며 웃고 있으면 전기세가 울어요.',
        '현관 일괄소등 스위치 딱 누르는 쾌감, 놓치지 마세요!',
        '화장실 불이랑 작은방 무드등까지 싹 끄고 깔끔하게 외출해요.',
      ],
    },
    'opt-heater-combi': {
      title: '보일러 외출 모드 / 온수매트 껐어?',
      subtitle: '빈집을 찜질방으로 만들고 난방비 폭탄 맞지 않기.',
      pastLabel: '보일러 외출 모드 / 온수매트 확인',
      jokes: [
        '온수매트 최고 온도로 켜 두고 나가면 저녁에 침대가 구운 계란 찜질방 돼요.',
        '겨울철 도시가스 고지서 보고 심장 철렁하기 전에 보일러 외출 모드 체크!',
        '전기장판 전원 버튼 꾹 끄고, 사진 한 장 남겨 두면 하루 종일 맘 편해요.',
      ],
    },
    'opt-fridge-door': {
      title: '냉장고 문 꼭 닫혔어?',
      subtitle: '우유가 스스로 요거트로 진화하는 걸 막아 줘요.',
      pastLabel: '냉장고 문 닫힘 확인',
      jokes: [
        '냉동실 문 1cm 덜 닫혀서 아이스크림이 밀크셰이크 되는 비극 방지!',
        '냉장고 문 열림 경고음 울리기 전에 손으로 꾹 밀어 확인해요.',
        '식재료도 지키고 냉장고 모터 과열도 막는 1초 습관이에요.',
      ],
    },
    'opt-balcony-laundry': {
      title: '베란다 빨래랑 물건 안전해?',
      subtitle: '아끼는 옷이 바람 타고 아랫집으로 이사 가지 않게.',
      pastLabel: '베란다 빨래 / 물건 확인',
      jokes: [
        '바람에 날아간 티셔츠 찾으러 아랫집 벨 누르는 민망한 상황은 사절이에요.',
        '소나기 예보 있는 날 베란다 창문 열려 있으면 빨래가 공짜 재세탁 당해요.',
        '건조대 쓰러지지 않게 한 번만 쓱 보고 나가면 안심!',
      ],
    },
    'opt-gas-valve': {
      title: '가스 중간밸브 잠갔어?',
      subtitle: '장시간 외출 전 마음의 평화를 완성하는 마지막 손길.',
      pastLabel: '가스 중간밸브 잠금 확인',
      jokes: [
        '가로로 꺾인 밸브 사진 한 장이면 길 가다 뇌가 시비 걸어도 게임 끝!',
        '인덕션이어도 보조 가스레인지나 보일러 쪽 한 번 체크하면 든든해요.',
        '딱 2초 확인하고 오늘 하루 주방 생각은 완전히 접어 둬요.',
      ],
    },
    'opt-home-alarm': {
      title: '홈캠 / 보안 모드 켜놨어?',
      subtitle: '내가 없는 사이 우리 집 보안 담당관 출근시키기.',
      pastLabel: '홈캠 / 보안 모드 작동 중',
      jokes: [
        '집주인은 퇴근, 우리 집 홈캠과 보안 센서는 지금부터 정시 출근!',
        '반려동물 잘 쉬고 있나 궁금할 때도 홈캠 켜 둬야 안심되잖아요.',
        '보안 알림 설정 OK — 빈집도 똑똑하게 지켜 줘요.',
      ],
    },
    'opt-transit-card': {
      title: '교통카드 챙겼어? (티머니 / 기후동행카드)',
      subtitle: '출근길 개찰구 앞에서 빨간불 띄우고 뒷줄 눈치 보지 않기.',
      pastLabel: '교통카드 챙김',
      jokes: [
        '개찰구에서 “잔액이 부족합니다” 울리고 뒷줄이 정지하는 순간이 제일 아찔해요.',
        '기후동행카드 만료일 안 지났는지, 티머니 잔액 넉넉한지 미리 쓱 확인!',
        '태그 한 번에 ‘삐빅’ 통과하면 출근길 리듬이 안 깨져요.',
      ],
    },
    'opt-car-keys-docs': {
      title: '차 키·운전면허증 챙겼어?',
      subtitle: '지하 주차장까지 내려가서 잠긴 차만 멍하니 바라보지 않게.',
      pastLabel: '차 키 & 면허증 챙김',
      jokes: [
        '지하 4층까지 내려왔는데 차 키가 현관 선반 위에 있을 때의 그 허탈함!',
        '모바일 운전면허증이나 실물 면허증 챙겼는지도 함께 확인해요.',
        '주머니 속 스마트키 무게감 확인 끝 — 이제 시동 걸러 가요.',
      ],
    },
    'opt-car-lights-park': {
      title: '자동차 라이트·창문·사이드브레이크 OK?',
      subtitle: '내일 아침 방전 엔딩과 긴급출동 호출을 미리 막아요.',
      pastLabel: '주차 안전 확인 완료',
      jokes: [
        '실내등 켜 두고 자면 다음 날 아침 보험사 긴급출동 아저씨랑 모닝 인사해요.',
        '사이드미러 접혔는지랑 창문 틈 없는지만 봐도 비 올 때 안심이에요.',
        '주차 브레이크 딱 걸고 기어 P 확인 — 완벽한 주차 마무리!',
      ],
    },
    'opt-car-fuel-charge': {
      title: '기름 / 전기차 배터리 충분해?',
      subtitle: '주유 경고등 켜진 채로 “다음 주유소까진 가겠지” 도박 금지.',
      pastLabel: '연료 / 충전 잔량 확인',
      jokes: [
        '주유 경고등이랑 눈치 싸움하다 고속도로에서 식은땀 흘리지 말아요.',
        '겨울철엔 전기차 주행 가능 거리가 평소보다 빨리 줄어드니 여유 있게 체크!',
        '출발 전에 미리 채워 두면 약속 시간에 쫓길 일도 없어요.',
      ],
    },
    'opt-morning-alarm': {
      title: '내일 아침 알람 & 볼륨 확인했어?',
      subtitle: '오전 9시 47분에 눈 뜨고 천장 보며 멍때리는 악몽 방지.',
      pastLabel: '아침 알람 설정 완료',
      jokes: [
        '오전 7시 맞춘다는 걸 오후 7시로 맞춰 놓고 꿀잠 자는 클래식 실수 주의!',
        '알람은 5개 맞췄는데 벨소리 볼륨이 0이면 전부 무용지물이에요.',
        '내일 아침 날 깨워 줄 든든한 알람 확인 끝 — 이제 안심하고 자요.',
      ],
    },
    'opt-phone-charging': {
      title: '휴대폰 충전기 꽂았어?',
      subtitle: '아침을 배터리 4%로 시작하는 건 너무 가혹한 난이도예요.',
      pastLabel: '휴대폰 충전 연결됨',
      jokes: [
        '충전기 꽂았다고 생각했는데 멀티탭 스위치가 꺼져 있던 배신감, 아시죠?',
        '화면 번개 아이콘 뜬 거 눈으로 확인해야 진짜 충전이에요.',
        '아침에 100% 풀충전 폰 들고 나가면 하루 시작부터 든든해요.',
      ],
    },
    'opt-gym-bag': {
      title: '운동 가방(운동복·운동화·수건) 챙겼어?',
      subtitle: '헬스장 도착해서 운동화 없이 멍때리는 비극 차단.',
      pastLabel: '운동 가방 준비 완료',
      jokes: [
        '헬스장 탈의실에서 실내 운동화 빼놓은 걸 알면 그냥 집에 가고 싶어져요.',
        '운동복이랑 양말, 텀블러까지 챙겼으면 오늘 오운완 절반은 성공!',
        '운동 끝나고 갈아입을 속옷·양말 챙겼는지도 한 번 쓱 체크!',
      ],
    },
    'opt-pet-walk-kit': {
      title: '배변봉투·리드줄 / 화장실 정리 OK?',
      subtitle: '산책길 한복판에서 배변봉투 없이 얼어붙는 상황 방지.',
      pastLabel: '산책 용품 / 화장실 확인',
      jokes: [
        '공원 한가운데서 배변봉투 텅 비었을 때가 인생에서 제일 당황스러워요.',
        '하네스 버클 단단히 잠겼는지, 휴대용 물통 챙겼는지 2초 체크!',
        '강아지는 이미 현관에서 꼬리 헬리콥터 가동 중 — 준비 끝내고 출동!',
      ],
    },
    'opt-kids-baby-bag': {
      title: '기저귀 가방 / 아이 준비물 챙겼어?',
      subtitle: '딱 하나 빼놓은 그 물건이 5분 뒤에 무조건 필요해져요.',
      pastLabel: '아이 외출 가방 준비 완료',
      jokes: [
        '기저귀, 물티슈, 여벌 옷, 간식 — 하나만 빠져도 외출 난이도가 수직 상승해요.',
        '안 챙긴 날만 골라서 꼭 사건이 터지는 게 육아계의 불변의 법칙이에요.',
        '애착 인형이랑 물병까지 쏙 챙겼으면 오늘 외출도 평화 모드!',
      ],
    },
    'opt-clean-socks': {
      title: '신발 벗어도 당당한 양말? (구멍 체크!)',
      subtitle: '갑자기 신발 벗어야 하는 식당이나 방문 일정에도 당당하게.',
      pastLabel: '양말 상태 체크 완료',
      jokes: [
        '“안쪽 좌식 자리로 안내해 드릴게요~” 소리 듣고 식은땀 안 나려면 체크!',
        '발가락 끝 구멍 하나가 오늘 하루의 자신감을 몽땅 앗아 갈 수 있어요.',
        '양쪽 색깔 맞고 구멍 없으면 어디서 신발 벗어도 무적이에요.',
      ],
    },
    'opt-check-in-message': {
      title: '가족·연인에게 출발/도착 톡 보냈어?',
      subtitle: '카톡이나 문자로 원탭 안부 전송, 걱정 끝!',
      pastLabel: '안부 톡 전송 완료',
      jokes: [
        '“도착하면 연락해” 해 놓고 까먹으면 다음 날 잔소리 두 배로 와요.',
        '톡 한 줄 보내는 데 2초, 받는 사람 안심 효과는 하루 종일!',
        '짧게 “잘 도착했어!” 한 마디로 서로 기분 좋게 하루 마무리해요.',
      ],
    },
    'opt-handkerchief-towel': {
      title: '손수건 / 미니 타월 챙겼어?',
      subtitle: '핸드드라이어나 페이퍼타월 없는 화장실에서도 깔끔하게.',
      pastLabel: '손수건 / 미니 타월 챙김',
      jokes: [
        '화장실 핸드드라이어 고장 났을 때 바지에 손 닦는 서러움과 작별해요.',
        '여름엔 땀 닦고, 겨울엔 손 닦고 — 손수건 하나면 은근히 매일 써요.',
        '가방에서 뽀송한 손수건 쓱 꺼내면 어른미가 확 올라가요.',
      ],
    },
    'opt-clothes-zipper-lint': {
      title: '옷 먼지·얼룩·지퍼 최종 체크했어?',
      subtitle: '현관 나서기 전 3초 스캔 — 깔끔하고 당당하게.',
      pastLabel: '옷차림 최종 체크 완료',
      jokes: [
        '바지 지퍼 열려 있어도 차마 말해 줄 용기 있는 사람은 주변에 잘 없어요.',
        '검은 옷 입은 날 반려동물 털이나 먼지는 돌돌이 한 번으로 싹 정리!',
        '단추 채움·옷깃·신발 끈까지 깔끔하게 정리 끝!',
      ],
    },
    'opt-mask-sanitizer': {
      title: '여분 KF94 마스크 / 손소독제 챙겼어?',
      subtitle: '미세먼지 나쁨이나 붐비는 출근길 지하철의 든든한 방패.',
      pastLabel: '마스크 / 손소독제 챙김',
      jokes: [
        '만원 지하철 옆자리에서 콜록콜록 시작될 때 가방 속 마스크가 빛을 발해요.',
        '갑자기 미세먼지 수치 빨간불 뜰 때 편의점 안 찾아도 돼요.',
        '마스크 끈 뚝 끊어지는 비상사태 대비해서 여분 하나만 쏙!',
      ],
    },
    'opt-bag-zippers-closed': {
      title: '가방 지퍼 다 잠갔어?',
      subtitle: '복잡한 길거리에서 내 소지품을 안전하게 지켜요.',
      pastLabel: '가방 지퍼 잠금 확인',
      jokes: [
        '백팩 지퍼 열어 두고 걸으면 뒷사람한테 내 가방 속 전 품목 강제 공개예요.',
        '지하철 환승 계단 뛰다가 지갑이랑 이어폰 쏟아지는 참사 방지!',
        '앞주머니·옆주머니까지 쓱 잠그고 마음 편히 걸어요.',
      ],
    },
    'opt-lucky-charm-accessories': {
      title: '반지·시계·애착 액세서리 착용했어?',
      subtitle: '늘 함께하는 소중한 아이템 빠뜨리지 않았는지 확인해요.',
      pastLabel: '액세서리 착용 확인',
      jokes: [
        '세면대 옆에 반지 빼 두고 나왔다가 하루 종일 손이 허전했던 경험, 있죠?',
        '매일 차던 시계 안 찬 날은 왠지 모르게 하루 종일 손목이 어색해요.',
        '오늘의 포인트 아이템까지 딱 장착하고 완벽하게 출발!',
      ],
    },
    'opt-morning-prayer-intention': {
      title: '오늘 하루 마음 다짐 / 감사 인사했어?',
      subtitle: '바쁜 하루에 뛰어들기 전 숨 한 번 고르는 짧은 여유.',
      pastLabel: '오늘의 마음 다짐 완료',
      jokes: [
        '심호흡 딱 한 번 하고 “오늘도 잘 풀릴 거야” 속으로 외쳐 봐요.',
        '허둥지둥 시작하는 아침보다 10초 숨 고른 아침이 훨씬 단단해요.',
        '오늘 나한테 좋은 일 하나쯤은 꼭 생길 거예요 — 기분 좋게 출발!',
      ],
    },
    'opt-kettle-teapot': {
      title: '전기포트 / 주전자 껐어?',
      subtitle: '주방이 한증막으로 변하는 불상사를 미리 막아요.',
      pastLabel: '전기포트 / 주전자 확인',
      jokes: [
        '물 다 졸아든 주전자가 주방에 스팀 사우나 개장하기 전에 체크!',
        '보온 기능 켜진 포트도 나가기 전엔 전원 오프가 제일 안심돼요.',
        '모닝 티 맛있게 마셨으면 포트도 잠깐 쉬게 해 줘요.',
      ],
    },
    'opt-airfryer-toaster': {
      title: '에어프라이어 / 전기밥솥 / 토스터 껐어?',
      subtitle: '주방 가전들도 내가 없는 동안 잠시 쉬게 해 줘요.',
      pastLabel: '주방 소형 가전 확인됨',
      jokes: [
        '에어프라이어 예열 끝났는지, 토스터 레버 올라왔는지 눈으로 쓱 확인!',
        '전기밥솥에 어제 남은 밥 보온만 3일째 돌고 있으면 누룽지 에디션 돼요.',
        '주방 조리대 한 바퀴 3초 스캔이면 하루 종일 주방 걱정 끝!',
      ],
    },
    'opt-recycling-day': {
      title: '분리수거 / 음식물 쓰레기 버렸어?',
      subtitle: '배출 요일 놓치면 택배 박스가 일주일째 거실 동거인이 돼요.',
      pastLabel: '분리수거 / 음쓰 배출 완료',
      jokes: [
        '분리수거 날 하루 놓치면 베란다에 택배 박스 성벽이 쌓여 가요.',
        '여름철 음식물 쓰레기는 내일로 미루면 초파리 정모가 열려요.',
        '나가는 길에 딱 비우고 오면 저녁 귀가 기분이 두 배로 상쾌해요!',
      ],
    },
    'opt-stosslueften-window': {
      title: '환기하려고 연 창문 다시 닫았어?',
      subtitle: '“딱 5분만 환기해야지” 했다가 열어 두고 나가는 단골 함정!',
      pastLabel: '환기 창문 닫힘 확인',
      jokes: [
        '“5분만 공기 빼고 닫아야지”가 제일 많이 까먹는 다짐 1위예요.',
        '환기 창문 열어 둔 채 외출하면 비·미세먼지·겨울 찬바람이 3종 세트로 와요.',
        '상쾌하게 환기 끝냈으면 손잡이 찰칵 닫고 나가요!',
      ],
    },
    'opt-garage-garden-gate': {
      title: '차고문 / 대문 / 마당 문 닫았어?',
      subtitle: '집에서 두 블록 가고 “대문 닫았나?” 되돌아가지 않기.',
      pastLabel: '차고 / 대문 닫힘 확인',
      jokes: [
        '차 몰고 나갔다가 “차고 셔터 버튼 눌렀나?” 하고 유턴하는 일 이제 끝!',
        '대문 걸쇠 딱 걸리는 소리까지 들었으면 안심하고 출발해요.',
        '뒤돌아보며 한 번 눈도장 찍어 두면 하루 종일 찝찝함 제로!',
      ],
    },
    'opt-garden-faucet': {
      title: '베란다 / 마당 수도꼭지 잠갔어?',
      subtitle: '수도요금 폭탄과 바닥 물웅덩이를 미리 예방해요.',
      pastLabel: '외부 수도꼭지 확인됨',
      jokes: [
        '똑똑 떨어지는 호스 방치하면 저녁에 베란다가 미니 워터파크 돼요.',
        '화분 물 주고 나서 수도꼭지 끝까지 잠갔는지 딱 1초만 확인!',
        '물 한 방울도 안 새게 꽉 잠그고 기분 좋게 외출해요.',
      ],
    },
    'opt-courier-neighbor-code': {
      title: '택배 공동현관 비번 / 문 앞 요청 남겼어?',
      subtitle: '“부재중으로 반송” 문자 받고 멘붕 오지 않게 미리 세팅.',
      pastLabel: '택배 수령 안내 확인됨',
      jokes: [
        '오늘 오기로 한 설레는 택배, 공동현관 비번 없어서 발길 돌리면 너무 슬퍼요.',
        '신선식품 새벽·낮 배송 오는 날이면 문 앞 보관 메모 꼭 체크!',
        '퇴근하고 현관 앞 택배 박스 만나는 소확행을 지켜 내요.',
      ],
    },
    'opt-spare-key-safe': {
      title: '비상 열쇠 안전한 곳에 잘 있어?',
      subtitle: '현관 매트 아래는 1990년대에 이미 비밀이 끝났어요.',
      pastLabel: '비상 열쇠 위치 확인',
      jokes: [
        '신발장 화분 밑이랑 발판 아래는 이제 전 국민이 다 아는 위치예요.',
        '비상용 열쇠나 도어락 9V 건전지 위치만 알아 둬도 방전 때 안 떨어요.',
        '안전하게 숨겨 뒀는지 확인 완료 — 나만 아는 시크릿 존 유지!',
      ],
    },
    'opt-cash-pocket': {
      title: '비상용 현금 조금 챙겼어?',
      subtitle: '붕어빵 트럭과 “현금만 가능해요” 안내판 앞의 무적 치트키.',
      pastLabel: '비상 현금 챙김',
      jokes: [
        '길 가다 갓 구운 붕어빵 만났는데 현금 없어서 지나치는 건 너무 슬픈 일이에요.',
        '“단말기 오류로 현금/이체만 됩니다” 앞에서 지갑 속 만 원권이 구세주!',
        '천 원짜리 몇 장만 넣어 둬도 은근히 써먹을 일이 꼭 생겨요.',
      ],
    },
    'opt-mailbox-entry-card': {
      title: '공동현관 카드키 / 우편함 열쇠 챙겼어?',
      subtitle: '로비 앞에서 이웃 올 때까지 눈치 보며 기다리지 않기.',
      pastLabel: '공동현관 카드키 챙김',
      jokes: [
        '양손에 장바구니 들었는데 공동현관 키 없어서 로비에서 멍때리면 서러워요.',
        '고지서나 등기 우편물 쌓여 있지 않은지 우편함도 지나가는 길에 쓱!',
        '태그 한 번에 문 스르륵 열고 우아하게 들어가요.',
      ],
    },
    'opt-bike-lock-helmet': {
      title: '자전거 자물쇠·라이트·헬멧 챙겼어?',
      subtitle: '안전하게 달리고, 세워 둘 때도 도난 걱정 제로.',
      pastLabel: '자전거 안전 장비 챙김',
      jokes: [
        '자물쇠 안 채운 자전거는 체감상 4분 만에 새로운 주인을 만나요.',
        '어두워질 때 라이트 켜 두면 보행자도 차도 훨씬 안전해요.',
        '헬멧 딱 쓰고 출발하면 바람만 기분 좋게 즐기면 끝!',
      ],
    },
    'opt-winter-gloves-reflector': {
      title: '장갑·목도리·핫팩 챙겼어?',
      subtitle: '칼바람 부는 날 손가락 얼기 전에 미리 무장해요.',
      pastLabel: '방한 용품 챙김',
      jokes: [
        '영하 날씨에 장갑 없이 카톡 치다 보면 손가락이 빙수 얼음처럼 굳어요.',
        '목만 따뜻해도 체감 온도가 3도는 확 올라간대요 — 목도리 필수!',
        '주머니에 핫팩 하나 쥐고 있으면 버스 기다리는 10분도 끄떡없어요.',
      ],
    },
    'opt-mosquito-fan-hat': {
      title: '손풍기 / 모기 기피제 / 양산 챙겼어?',
      subtitle: '찜통더위와 저녁 모기 습격에 완벽 대비하는 여름 키트.',
      pastLabel: '여름 필수템 챙김',
      jokes: [
        '한여름 정류장에서 손풍기 배터리까지 풀충전이면 부러울 게 없어요.',
        '양산 하나 쓰면 체감 온도 뚝 떨어지는 거, 써 본 사람은 절대 못 끊어요.',
        '저녁 야외 자리에서 나만 모기 뷔페 되는 비극을 기피제로 막아요!',
      ],
    },
    'opt-rain-boots-socks': {
      title: '레인부츠 / 여벌 양말 챙겼어?',
      subtitle: '젖은 양말 신고 보내는 하루는 체감상 8년처럼 길어요.',
      pastLabel: '우천 신발 / 여벌 양말 확인',
      jokes: [
        '아침 출근길에 양말 젖어 버리면 퇴근할 때까지 발가락이 계속 시무룩해요.',
        '여벌 양말 한 켤레만 가방에 넣어도 폭우 날 삶의 질이 수직 상승해요.',
        '미끄러운 빗길에도 끄떡없는 신발로 깔끔하게 방어 완료!',
      ],
    },
    'opt-bag-swap-transfer': {
      title: '가방 바꿨는데 필수템 다 옮겼어?',
      subtitle: '지갑, 이어폰, 립밤이 어제 든 가방에 그대로 남아 있지 않게.',
      pastLabel: '가방 짐 옮기기 확인',
      jokes: [
        '어제 든 가방 안주머니에 교통카드랑 에어팟, 머리끈 3개가 숨어 있을 확률 99%!',
        '오랜만에 예쁜 가방 매고 나왔다가 개찰구에서 카드 찾는 국룰 방지!',
        '신분증·카드·열쇠·이어폰 4대장만 다 넘어왔는지 5초 스캔!',
      ],
    },
    'opt-period-essentials': {
      title: '생리용품 파우치 챙겼어?',
      subtitle: '밖에서 갑자기 필요해져도 당황하지 않게 미리 챙겨 둬요.',
      pastLabel: '생리용품 파우치 챙김',
      jokes: [
        '평소엔 가방에 한가득이다가 정작 급할 때만 똑 떨어지는 신기한 타이밍 방지!',
        '여분 하나랑 진통제까지 챙겨 두면 밖에서도 훨씬 마음 편해요.',
        '나 자신은 물론, 급한 친구한테 건네줄 때도 진짜 든든한 필수템!',
      ],
    },
    'opt-hair-tie-comb': {
      title: '머리끈 / 미니 빗 챙겼어?',
      subtitle: '바람 불거나 국물 요리 먹을 때 머리끈 하나가 금값이에요.',
      pastLabel: '머리끈 / 미니 빗 챙김',
      jokes: [
        '뜨거운 국밥 앞에 앉았는데 머리끈 없을 때가 제일 간절해요.',
        '강풍 한 번 맞고 산발 됐을 때 미니 빗 하나면 3초 만에 복구 완료!',
        '손목이나 가방 지퍼에 하나만 걸어 둬도 하루 종일 유용해요.',
      ],
    },
    'opt-lipbalm-handcream': {
      title: '립밤 / 핸드크림 / 수정 파우치 챙겼어?',
      subtitle: '가방 바꿀 때 제일 먼저 낙오되는 미니 필수템 콤비.',
      pastLabel: '립밤 / 수정 파우치 챙김',
      jokes: [
        '건조한 실내 들어가는 순간 입술 갈라지는데 립밤 없으면 은근 계속 신경 쓰여요.',
        '가방 바꿀 때마다 1순위로 집 책상 위에 남겨지는 미니 듀오예요.',
        '립밤·핸드크림·쿠션 3종 세트 챙겼으면 오후 수정 메이크업도 완벽!',
      ],
    },
    'opt-shoe-bandaid-tights': {
      title: '뒤꿈치 밴드 / 여분 스타킹 챙겼어?',
      subtitle: '새 신발이 내 발뒤꿈치랑 싸움을 걸 때 살려 주는 구세주.',
      pastLabel: '밴드 / 여분 스타킹 챙김',
      jokes: [
        '새 구두 신고 500미터 걸은 뒤 “집에 가고 싶다…” 외치기 전에 미리 붙여요.',
        '외출 10분 만에 스타킹 올 나갔을 때 여분 있으면 진짜 천만다행이에요.',
        '지갑 속 밴드 두 장이면 오늘 걸음걸이가 끝까지 가벼워요.',
      ],
    },
    'opt-hair-styler-unplugged': {
      title: '고데기 / 드라이기 코드 뽑았어?',
      subtitle: '사진 한 장 찍어 두면 하루 종일 찜찜함 0%!',
      pastLabel: '고데기 / 드라이기 코드 뽑음',
      jokes: [
        '“나 고데기 껐나?”는 한국인 외출 불안 부동의 1위 스릴러예요.',
        '코드 뽑은 채로 바닥에 놓인 사진 한 컷 찍어 두면 뇌가 바로 항복해요.',
        '머리 예쁘게 세팅 끝냈으면 고데기도 이제 퇴근시켜 줍시다!',
      ],
    },
    'opt-night-safe-return': {
      title: '늦은 귀가 안전 계획 & 안부 톡 OK?',
      subtitle: '믿을 수 있는 사람에게 원탭 톡 보내고 안심하고 즐겨요.',
      pastLabel: '안전 귀가 계획 확인',
      jokes: [
        '막차 시간 확인하고 귀가 알림 한 통 보내 두면 밤 약속도 마음 편해요.',
        '배터리 20% 이상 사수해서 집에 도착할 때까지 연락 끊기지 않게!',
        '도착하자마자 “집에 잘 들어왔어!” 톡 보내기까지가 완벽한 마무리예요.',
      ],
    },
    'opt-candle-incense': {
      title: '캔들 / 인센스 / 캔들워머 껐어?',
      subtitle: '가스불만큼 중요한 불씨 체크 — 끝까지 확인해요.',
      pastLabel: '캔들 / 워머 꺼짐 확인',
      jokes: [
        '분위기 좋게 켜 둔 캔들이 외출 후 스릴러 영화 주인공이 되면 안 되잖아요.',
        '캔들워머 할로겐 전구도 켜 두고 나가면 생각보다 엄청 뜨거워져요.',
        '불씨 제로, 스위치 오프 확인하고 향기만 은은하게 남겨 둬요.',
      ],
    },
    'opt-wet-laundry': {
      title: '세탁기 안에 덜 꺼낸 젖은 빨래 없어?',
      subtitle: '퇴근 후 꿉꿉한 냄새로 다시 세탁하는 슬픔을 막아요.',
      pastLabel: '세탁기 안 빨래 확인됨',
      jokes: [
        '10시간 뒤에 세탁기 문 열고 꿉꿉한 빨래 발견하면 진짜 재세탁 각이에요.',
        '“나가기 전에 널어야지” 하고 까먹은 수건들, 지금 바로 구출해요!',
        '건조기 돌리거나 딱 널고 나가면 저녁에 뽀송한 빨래가 기다려요.',
      ],
    },
    'opt-counter-food': {
      title: '식탁 위에 상할 음식 꺼내둔 거 없어?',
      subtitle: '우유, 반찬, 고기가 냉장고로 무사히 귀가했는지 확인해요.',
      pastLabel: '식탁 위 음식 정리 확인',
      jokes: [
        '아침에 시리얼 먹고 식탁에 둔 우유는 저녁이면 자체 발효 스타트업을 열어요.',
        '해동한다고 꺼내 둔 고기나 남은 반찬, 냉장고에 잘 들어갔는지 쓱 스캔!',
        '오늘 저녁 식재료 지키기 성공 — 식탁도 깔끔해요.',
      ],
    },
    'opt-earthquake-kit': {
      title: '비상용품 / 재난 가방 위치랑 유통기한 OK?',
      subtitle: '생수, 손전등, 보조배터리가 바로 꺼낼 수 있게 준비돼 있나요?',
      pastLabel: '비상용품 가방 점검 완료',
      jokes: [
        '쓸 일 없는 게 최고지만, 현관 가까이 챙겨 두면 마음이 묵직하게 든든해요.',
        '비상식량이랑 생수 유통기한, 손전등 건전지만 가끔 쓱 봐 줘요.',
        '준비해 둔 사람은 갑작스러운 상황에도 훨씬 침착하게 움직일 수 있어요.',
      ],
    },
    'opt-bills-due': {
      title: '오늘 마감인 공과금·카드값·월세 없어?',
      subtitle: '자정 지나서 아까운 연체료 내는 일을 미리 막아요.',
      pastLabel: '납부 마감 일정 확인됨',
      jokes: [
        '하루 깜빡해서 은행에 생돈으로 연체 이자 기부하는 건 너무 아깝잖아요.',
        '자동이체 통장 잔액이 딱 천 원 모자라서 미납 뜨는 배신감 주의!',
        '10초만 뱅킹 앱 훑어보고 깔끔하게 오늘 재정 미션 클리어해요.',
      ],
    },
    'opt-parking-remote': {
      title: '주차장 리모컨 / 주차 카드 챙겼어?',
      subtitle: '차단기 앞에서 뒷차 클랙슨 들으며 가방 뒤지지 않기.',
      pastLabel: '주차 리모컨 / 카드 챙김',
      jokes: [
        '주차 차단기 앞에서 리모컨 없어서 후진해야 할 때 진짜 식은땀 나요.',
        '차량 등록 안 된 방문 주차권이나 리모컨, 대시보드에 있는지 쓱 확인!',
        '차단기 스르륵 열리고 논스톱 출차 — 기분 좋게 시작해요.',
      ],
    },
    'opt-birthday-anniversary': {
      title: '오늘 누구 생일이나 기념일 아니야?',
      subtitle: '밤 11시 52분에 “헉, 오늘 생일이었어?!” 식은땀 방지.',
      pastLabel: '생일 / 기념일 확인 완료',
      jokes: [
        '밤 11시 52분에 카톡 생일 알림 보고 아드레날린 폭발하는 일 없게 미리 체크!',
        '커피 기프티콘이랑 짧은 축하 톡 하나가 관계를 훨씬 따뜻하게 만들어요.',
        '기념일 먼저 챙겨 주는 센스 있는 사람으로 오늘도 호감도 업!',
      ],
    },
    'opt-holiday-cash-treats': {
      title: '세뱃돈 / 명절 선물 / 신권 챙겼어?',
      subtitle: '명절 방문이나 가족 모임 전에 여유 있게 챙겨 둬요.',
      pastLabel: '세뱃돈 / 명절 선물 준비 완료',
      jokes: [
        '조카들 세배 준비 다 끝냈는데 신권 봉투가 집에 있으면 진짜 진땀 나요.',
        '고속도로 타기 전에 명절 선물 세트랑 봉투 트렁크에 실렸는지 꼭 확인!',
        '빳빳한 신권이랑 선물 챙겼으면 오늘 인기 삼촌·이모 예약 완료!',
      ],
    },
    'opt-event-gift-envelope': {
      title: '축의금 / 경조사 봉투 & 현금 챙겼어?',
      subtitle: '정성껏 준비한 봉투가 집 식탁에 남지 않게 마지막 확인!',
      pastLabel: '경조사 봉투 / 현금 챙김',
      jokes: [
        '축의금 봉투만 안 챙기고 몸만 예식장 도착하는 아찔한 엔딩 방지!',
        '현금 금액이랑 봉투 뒷면 이름까지 확인했으면 완벽해요.',
        '근처 ATM 찾아 땀 흘리지 말고 여유 있게 식장 들어가요.',
      ],
    },
    'opt-event-ticket-qr': {
      title: '공연·경기 티켓 / QR 저장했어?',
      subtitle: '공연장·경기장 앞은 늘 통신 먹통 — 오프라인 캡처 필수예요.',
      pastLabel: '공연 / 경기 티켓 준비 완료',
      jokes: [
        '수만 명 몰린 경기장 입구에서 예매 앱 로딩만 돌고 있으면 발 동동 굴러요.',
        '지류 티켓은 지갑에, 모바일 QR은 앨범에 미리 캡처해서 1초 입장!',
        '신분증 확인 필요한 콘서트면 실물 신분증도 같이 챙겨요!',
      ],
    },
    'opt-exam-docs-id': {
      title: '수험표·관공서 서류랑 신분증 챙겼어?',
      subtitle: '중요한 일정 출발 전 서류 파일 한 번만 더 열어 봐요.',
      pastLabel: '수험표 / 공식 서류 확인',
      jokes: [
        '신분증이랑 출력 서류 파일에 쏙 넣었으면 문전박대 당할 일 0%!',
        '민원실 갔다가 서류 하나 빠져서 두 번 걸음 하는 것만큼 힘 빠지는 게 없어요.',
        '체크 완료 — 오늘 중요한 일정 차분하게 잘 해내고 와요!',
      ],
    },
    'opt-phone-silent-meeting': {
      title: '회의·시험·공연 전 휴대폰 무음 했어?',
      subtitle: '조용한 공간에서 갑작스러운 벨소리 사고를 원천 봉쇄해요.',
      pastLabel: '휴대폰 무음 모드 확인',
      jokes: [
        '조용한 공연장이나 회의실에서 내 카톡 알림음 터지면 시선 집중 100%예요.',
        '무음 스위치 켜고 워치 진동이랑 타이머 알람까지 한 번 쓱 확인!',
        '매너 모드 세팅 끝 — 이제 온전히 눈앞의 시간에 집중해요.',
      ],
    },

    // === DYNAMIC ALERT JOKE POOLS (13 ITEMS) ===
    'weather-rain-laundry': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '기껏 말려 둔 빨래한테 공짜 빗물 헹굼 서비스 시켜 주지 말아요.',
        '베란다 창문 활짝 열려 있으면 퇴근 후 빨래가 다시 축축해져 있어요.',
        '비 오기 전에 싹 걷어 들여야 뽀송한 수건을 지킬 수 있어요!',
      ],
    },
    'weather-storm-plugs': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '번개 칠 때 TV랑 공유기로 스릴 넘치는 전기 룰렛 돌리지 말아요.',
        '베란다 화분이나 건조대 바람에 넘어지지 않게 안쪽으로 들여 놔요.',
        '멀티탭 하나 뽑아 두는 센스가 비싼 가전을 지켜 줘요.',
      ],
    },
    'weather-freeze-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '빙판길에서 뜻밖의 피겨 스케이팅 데뷔하지 않게 미끄럼 방지 신발 챙겨요!',
        '영하권 한파엔 보일러 외출·동파 방지 모드가 수도관을 살려요.',
        '목도리·장갑 풀장착하고 추위한테 지지 않는 하루 보내요.',
      ],
    },
    'weather-temp-swing': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '아침엔 겨울, 낮엔 초여름, 저녁엔 다시 가을 — 오늘은 양파룩이 정답이에요.',
        '낮 기온만 보고 반팔로 나갔다간 저녁 귀갓길에 감기랑 하이파이브해요.',
        '벗고 입기 편한 가디건이나 얇은 겉옷 하나가 오늘의 MVP!',
      ],
    },
    'weather-heat-car': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '한여름 주차된 차 안은 20분 만에 오븐이 돼요 — 보조배터리·라이터 절대 금지!',
        '화장품, 향수, 약품도 뜨거운 차 안에 두면 금방 변질돼요.',
        '내리기 전 대시보드랑 시트 위 2초만 훑어보고 챙겨 내려요.',
      ],
    },
    'weather-pollen-alert': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '오늘 미세먼지·꽃가루 수치 심상치 않아요 — KF94 마스크 꼭 챙겨요!',
        '밖에서 재채기 릴레이 시작되기 전에 알레르기약이랑 휴지 미리 장착!',
        '환기 창문 닫았는지도 체크해야 집 안 공기가 깨끗하게 유지돼요.',
      ],
    },
    'smart-battery-low': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '배터리 한 자릿수로 지도 보면서 길 찾는 건 극한 생존 체험이에요.',
        '결제도, 교통카드도 폰으로 하는 세상 — 보조배터리 꼭 챙겨 나가요!',
        '나가기 전에 10분만 고속 충전 꽂아 둬도 밖에서 마음이 든든해요.',
      ],
    },
    'smart-sunset-approaching': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '금방 어두워져요 — 열쇠 챙기고 집 앞 센서등·귀가 동선 미리 확인해요.',
        '해 지면 기온도 같이 뚝 떨어지니 얇은 겉옷 하나 있으면 딱 좋아요.',
        '어두운 길에서 허둥대지 않게 미리 체크하고 여유롭게 움직여요.',
      ],
    },
    'smart-sunday-evening': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '월요일 아침 반쯤 감긴 눈으로 양말이랑 사원증 찾는 대혼란을 미리 막아요.',
        '내일 입을 옷이랑 가방만 챙겨 둬도 일요일 밤이 훨씬 평온해져요.',
        '아침 알람 확인 끝! 10분 더 꿀잠 잘 권리를 확보했어요.',
      ],
    },
    'smart-month-end-bills': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '월말 자동이체 잔액 부족으로 연체 문자 받기 전에 10초만 확인해요!',
        '관리비, 카드값, 월세 — 깜빡해서 생돈 나가는 일은 없어야죠.',
        '오늘 깔끔하게 정산 끝내고 가벼운 마음으로 다음 달을 맞아요.',
      ],
    },
    'smart-late-night': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '이불 덮고 누워서 “도어락 잠겼나?” 천장 보며 고민할 일 없게 미리 체크!',
        '현관문·가스밸브·내일 알람 3종 세트만 확인하면 꿀잠 예약이에요.',
        '오늘 하루도 고생 많았어요 — 집 단속 끝내고 푹 쉬어요.',
      ],
    },
    'smart-stale-parking': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '저장해 둔 주차 위치 그대로 기억하고 있어요 — 탭 한 번으로 지도 열기!',
        '“어제 어디에 대 놨더라?” 고민하지 말고 저장된 핀으로 바로 직진해요.',
        '주차 시간 오래 지났으면 주차 요금이나 이동 주차 필요한지도 확인!',
      ],
    },
    'smart-tomorrow-rain': {
      title: '',
      subtitle: '',
      pastLabel: '',
      jokes: [
        '내일 아침 비몽사몽한 내가 우산 찾느라 지각하지 않게 현관에 미리 세워 둬요.',
        '방수 신발이랑 우산 꺼내 두는 10초가 내일 출근길을 구해요.',
        '내일 비 소식 미리 접수 완료 — 절대 젖을 일 없어요!',
      ],
    },
  },

  hiddenItemIds: [],

  weatherJokes: {
    rain: [
      '우산 안 챙기면 오늘 머리 세팅 3분 컷에 생쥐 엔딩 확정이에요.',
      '“설마 비 오겠어?” 하고 그냥 나간 사람들이 제일 먼저 젖는 법이죠.',
      '접이식 우산 하나만 챙겨도 젖은 양말 신고 퇴근하는 비극을 막아요.',
      '하늘이 이미 먹구름 세팅 중이에요 — 현관 우산 챙겨 나가요!',
    ],
    'cold-evening': [
      '낮 햇볕에 속아 얇게 나가면 저녁 정류장에서 오들오들 떨게 돼요.',
      '“난 추위 잘 안 타~” 하던 사람들이 저녁 7시에 제일 먼저 겉옷 찾아요.',
      '해 지자마자 기온이 뚝 떨어져요 — 가방에 가디건이나 자켓 하나 쏙!',
      '지금은 괜찮아 보여도 귀갓길 찬바람은 자비가 없어요.',
    ],
    wind: [
      '창문 살짝 열어 두고 나가면 집 안 커튼이 하루 종일 댄스 파티 열어요.',
      '오늘 바람 세기가 헤어스타일을 강제로 리디자인해 줄 수준이에요.',
      '베란다 문이랑 창문 확실히 닫혔는지 확인해야 집이 풍동 실험실 안 돼요.',
      '강풍 주의! 밖에서 모자나 우산 뒤집히지 않게 단단히 챙겨요.',
    ],
    sun: [
      '선글라스 없이 나가면 오늘 찍는 사진마다 전부 눈 찡그린 표정 나와요.',
      '햇볕이 제대로 열일 중이에요 — 물 안 챙기면 오후에 두통 예약!',
      '그늘만 찾아다니는 뱀파이어 모드 피하려면 선크림이랑 양산·선글라스 챙겨요.',
      '오늘 자외선 수치 매워요 — 눈이랑 피부 둘 다 깔끔하게 방어해요.',
    ],
  },

  customFallbacks: [
    '직접 추가한 항목이잖아요 — 까먹으면 분명히 나중에 아차 싶을 거예요.',
    '내가 세운 나만의 규칙, 스킵하고 나중에 후회하지 않게 콕 눌러요.',
    '지금 2초 체크해 두면 미래의 내가 진심으로 고마워할 거예요.',
    '3초 확인이 3시간짜리 “어, 챙겼나?” 불안을 싹 없애 줘요.',
    '이것도 한 번만 쓱 보고 나가면 머릿속이 훨씬 가벼워져요.',
    '체크 한 번으로 뇌 메모리 깔끔하게 비우고 출발해요!',
  ],

  routineJokes: [
    '나가기 전 10초 컷: 도어락, 가스밸브, 고데기, 지갑 — 지하철에서 유턴 금지!',
    '현관 문손잡이 잡기 전에 딱 한 번 스캔해요 — 전부 다 챙겼죠?',
    '미래의 내가 부탁한대요: 지금 체크해 둬야 길 가다 갑자기 불안해지지 않아요.',
    '엘리베이터 타기 전 마지막 콜! 현관문, 가스, 차 키 전부 OK?',
    '10초만 투자하면 오늘 하루 종일 “아, 껐나?” 고민 없이 깔끔해요.',
  ],

  peaceQuips: (time, count) => [
    `${time}에 ${count}개 항목 전부 확인했어요. 10분 뒤에 뇌가 “진짜 껐어?” 시비 걸면 이 화면을 딱 보여 주세요.`,
    `${time} 기준으로 ${count}개 봉인 완료! 오늘 엘리베이터 유턴권은 공식 소멸됐어요.`,
    `${time}에 ${count}개 완벽 체크! 이제 길 가다 뜬금없이 심장 철렁하기 금지예요.`,
    `${count}개 모두 ${time}에 기록 완료. 오늘 열쇠 기사님이랑 119는 출동할 일 없어요.`,
  ],

  trollPools: {
    rain: [
      {
        title: '엄마 잔소리 모드 발동 🌧️',
        body: '오늘 체크도 안 하고 비 오는데 우산 없이 나갔지?! 머리 다 젖어서 감기 걸리고 나서 “엄마 유자차 타 줘” 하기만 해 봐!',
      },
      {
        title: '생쥐 꼴 주의보 ☔',
        body: '밖에 비 쏟아지는데 오늘 체크 기록이 0건이에요. 우산 안 챙겼으면 오늘 고데기 세팅 수명 딱 3분 예상합니다.',
      },
      {
        title: '“설마 비 오겠어?” 클럽 가입 🌧️',
        body: '체크 없이 그냥 튀어 나가니까 하늘이 기다렸다는 듯이 비를 뿌리네요. 제발 양말만은 무사하길 빌어요!',
      },
      {
        title: '확실해? 비 오는데 우산 있어? 👀',
        body: '편의점에서 8천 원짜리 투명 우산 또 사서 집에 우산 12개 모을 계획 아니면 얼른 체크해요!',
      },
    ],
    'cold-evening': [
      {
        title: '엄마 잔소리 모드 발동 🧥',
        body: '저녁에 기온 뚝 떨어진다는데 또 얇게 입고 나갔지! 감기 걸리면 누구 손해야 — 겉옷이라도 가방에 넣었어?!',
      },
      {
        title: '정류장 오들오들 경보 🥶',
        body: '낮 햇볕만 믿고 얇게 나간 사람, 저녁 7시 버스 정류장에서 팔짱 끼고 후회할 확률 100%. 오늘 체크 안 했어요!',
      },
      {
        title: '“나 추위 안 타” 협회원님 🧣',
        body: '오늘 ‘확실해?’ 한 번도 안 들어왔죠? 저녁 바람 엄청 차가워져요 — 가방에 가디건 하나라도 있으면 인정!',
      },
      {
        title: '귀갓길 칼바람 예고 ❄️',
        body: '아침엔 포근했어도 저녁엔 딴판이에요. 내일은 나가기 전에 3초만 체크하고 따뜻하게 챙겨 입어요!',
      },
    ],
    wind: [
      {
        title: '거실 커튼 댄스 파티 경보 💨',
        body: '오늘 강풍 장난 아닌데 체크도 없이 나갔어요! 창문 살짝 열어 뒀으면 지금 거실이 풍동 실험실 됐을지도 몰라요.',
      },
      {
        title: '베란다 탈출 주의보 🌪️',
        body: '바람이 헤어스타일을 실시간으로 바꿔 놓을 기세예요. 베란다 문이랑 창문 확실히 닫고 나온 거 맞죠?',
      },
      {
        title: '강풍 체크 완료하셨나요? 👀💨',
        body: '체크 0건으로 쿨하게 외출하셨는데 밖이 날아갈 기세예요. 아끼는 빨래 아랫집으로 이사 안 가게 조심!',
      },
      {
        title: '창문 닫았는지 진짜 확실해? 🪟',
        body: '환기한다고 5분만 열어 둔 창문, 그대로 두고 나온 건 아니겠죠? 지금 한 번 떠올려 봐요!',
      },
    ],
    sun: [
      {
        title: '눈 찡그림 인생샷 경보 🕶️',
        body: '햇볕이 이렇게 쨍쨍한데 오늘 체크를 패스하셨네요! 선글라스 안 챙겼으면 오늘 사진 전부 미간에 주름 잡혀 나와요.',
      },
      {
        title: '자외선 풀가동 중 ☀️',
        body: '오늘 햇볕 제대로 매워요! 선크림이랑 물 안 챙겼으면 오후쯤 두통이랑 빨간 얼굴 세트 확정이에요.',
      },
      {
        title: '그늘만 찾아 걷는 중? ☀️',
        body: '체크 없이 훅 나가 버리셨네요 — 최소한 시원한 물이랑 선크림은 챙기셨다고 말해 주세요!',
      },
      {
        title: '양산·선글라스 챙겼어? ⛱️',
        body: '오늘 같은 날은 햇빛 아래 5분만 서 있어도 녹아내려요. 물 자주 마시고 다음엔 나가기 전 꼭 체크!',
      },
    ],
    inactive: [
      {
        title: '엘리베이터 유턴 방지 알림 🚪',
        body: '오늘 한 번도 안 들렀어요! 도어락 잠겼고, 가스밸브 껐고, 고데기 뽑았죠? 두 정거장 가서 심장 철렁하지 않으려면 지금 체크!',
      },
      {
        title: '고데기랑 보일러 진짜 껐어? 🔥',
        body: '오늘 체크 기록이 텅 비어 있어요! 119랑 열쇠 기사님은 TV에서만 보기로 했잖아요 — 5초만 확인해 봐요.',
      },
      {
        title: '10분 뒤에 뇌가 질문할 예정 👀',
        body: '“어… 나 현관문 잠갔나? 인덕션 껐나?” 현타 오기 전에 지금 체크 찍어 두면 하루 종일 꿀마음이에요.',
      },
      {
        title: '체크 없이 쿨하게 튀어 나갔네? 🔑',
        body: '자신감은 만점인데 지갑·교통카드·차 키 다 주머니에 있는 거 확실해요? 딱 한 번만 확인해 봐요!',
      },
    ],
  },

  sounds: {
    'door-lock': {
      label: '도어락 잠금음',
      shortLabel: '도어락',
      desc: '경쾌하고 깔끔한 잠금 클릭 소리',
    },
    'stove-fire': {
      label: '가스 점화음',
      shortLabel: '가스불',
      desc: '가스레인지 점화 스파크와 불꽃 소리',
    },
    'cold-wind': {
      label: '찬바람 소리',
      shortLabel: '찬바람',
      desc: '쌀쌀한 겨울 바람이 스치는 소리',
    },
    'car-beep': {
      label: '차량 잠금음',
      shortLabel: '차 삑삑',
      desc: '경쾌한 자동차 도어 잠금 두 번 삑삑',
    },
    'pill-shake': {
      label: '약통 달그락',
      shortLabel: '약통',
      desc: '약통을 가볍게 두 번 흔드는 소리',
    },
    'power-switch': {
      label: '전원 스위치',
      shortLabel: '스위치',
      desc: '손맛 좋은 전기 스위치 딸깍 소리',
    },
    'timer-ding': {
      label: '타이머 딩동',
      shortLabel: '타이머',
      desc: '따뜻하고 선명한 주방 타이머 벨',
    },
    'cat-meow': {
      label: '고양이 야옹',
      shortLabel: '야옹',
      desc: '귀엽게 콕 찔러 주는 고양이 야옹 소리',
    },
    'keys-jingle': {
      label: '열쇠 찰랑임',
      shortLabel: '열쇠',
      desc: '맑고 가벼운 금속 열쇠 찰랑 소리',
    },
    'door-knock': {
      label: '문 똑똑',
      shortLabel: '똑똑',
      desc: '친근한 나무 문 두드리는 소리',
    },
    'rain-drop': {
      label: '빗소리',
      shortLabel: '빗소리',
      desc: '창밖에 차분히 내리는 실제 빗소리',
    },
    'dog-bark': {
      label: '강아지 멍멍',
      shortLabel: '멍멍',
      desc: '귀엽고 짧은 「멍멍!」 소리',
    },
    'card-beep': {
      label: '교통카드 삑',
      shortLabel: '카드 삑',
      desc: '티머니·결제 단말기 경쾌한 「삑!」 소리',
    },
    'zipper-zip': {
      label: '지퍼 스르륵',
      shortLabel: '지퍼',
      desc: '가방 지퍼를 야무지게 닫는 소리',
    },
    'perfume-spritz': {
      label: '향수 칙칙',
      shortLabel: '스프레이',
      desc: '상쾌한 「칙-칙!」 미스트 분사 소리',
    },
    'message-pop': {
      label: '메시지 톡',
      shortLabel: '메시지',
      desc: '경쾌한 「톡-뿅!」 안부 전송음',
    },
    'cabin-chime': {
      label: '기내 딩동',
      shortLabel: '기내벨',
      desc: '비행기 안전벨트 안내 「딩동~」 소리',
    },
    'earbud-connect': {
      label: '이어폰 연결음',
      shortLabel: '이어폰',
      desc: '블루투스 이어폰 페어링 3화음',
    },
    'paper-stamp': {
      label: '서류 도장 쾅',
      shortLabel: '도장',
      desc: '서류 확인 완료 「탁!」 스탬프 소리',
    },
    'bike-bell': {
      label: '자전거 따르릉',
      shortLabel: '자전거',
      desc: '경쾌한 황동 「따르릉!」 벨 소리',
    },
    'coffee-pour': {
      label: '커피·차 따르기',
      shortLabel: '커피',
      desc: '머그잔에 따뜻한 음료가 차오르는 소리',
    },
    'sparkle-shing': {
      label: '반짝임 효과음',
      shortLabel: '반짝',
      desc: '외출 준비 완벽 마무리 「샤랄랑~」',
    },
    'soft-chime': {
      label: '부드러운 차임벨',
      shortLabel: '차임벨',
      desc: '마음이 편안해지는 따뜻한 3화음 종소리',
    },
    lagoon: {
      label: '라군',
      shortLabel: '라군',
      desc: '물방울이 물 위에 퐁당 떨어지는 소리',
    },
    sunset: {
      label: '노을',
      shortLabel: '노을',
      desc: '나무를 가볍게 두드릴 때 나는 포근한 울림',
    },
    aurora: {
      label: '오로라',
      shortLabel: '오로라',
      desc: '수정처럼 맑게 울리다 부드럽게 사라지는 소리',
    },
    blossom: {
      label: '벚꽃',
      shortLabel: '벚꽃',
      desc: '꽃잎이 스치는 소리와 도자기를 살짝 두드리는 맑은 울림',
    },
    forest: {
      label: '소나무 숲',
      shortLabel: '솔숲',
      desc: '솔잎이 바스락거리는 사이로 잔가지가 똑 부러지는 소리',
    },
    harbor: {
      label: '푸른 저녁',
      shortLabel: '저녁빛',
      desc: '잔잔한 파도 사이로 들려오는 부표의 종소리',
    },
    dunes: {
      label: '모래 언덕',
      shortLabel: '모래',
      desc: '바람에 모래알이 사르르 흩날리는 소리',
    },
    neon: {
      label: '네온 도시',
      shortLabel: '네온',
      desc: '높은 음에서 낮은 음으로 빠르게 내려가는 짧은 전자음',
    },
    lavender: {
      label: '라벤더',
      shortLabel: '라벤더',
      desc: '작은 유리병의 마개가 퐁 하고 열리는 소리',
    },
    reef: {
      label: '산호초',
      shortLabel: '산호',
      desc: '물속에서 작은 기포가 보글보글 올라오는 소리',
    },
    alpine: {
      label: '눈 덮인 봉우리',
      shortLabel: '설봉',
      desc: '갓 내린 눈을 한 발 내디딜 때 나는 뽀드득 소리',
    },
    cappadocia: {
      label: '카파도키아',
      shortLabel: '카파도키아',
      desc: '열기구 버너에서 불꽃이 뿜어져 나오는 낮은 소리',
    },
    silent: {
      label: '무음',
      shortLabel: '무음',
      desc: '소리 없이 화면과 진동만 사용',
    },
  },

  dynamic: {
    rainUmbrella: (pct) => ({
      title: '우산 챙겼어?',
      subtitle: `오늘 강수확률 ${pct}% 예보`,
      pastLabel: '우산 챙김',
    }),
    rainLaundry: (pct) => ({
      title: '베란다 빨래 안으로 걷었어?',
      subtitle: `강수확률 ${pct}% 예상`,
      pastLabel: '베란다 빨래 걷음',
    }),
    stormPlugs: () => ({
      title: '천둥번개 예보 — 멀티탭이랑 베란다 물건 안전해?',
      subtitle: '오늘 천둥·번개 동반 비 주의',
      pastLabel: '폭풍 대비 집 점검 완료',
    }),
    freezeAlert: (tempStr, isSnow) => ({
      title: `한파·결빙 주의 (${tempStr}) — 미끄럼 방지 신발·보일러·수도관 OK?`,
      subtitle: isSnow ? `눈 / 결빙 (${tempStr})` : `영하권 추위 (${tempStr})`,
      pastLabel: '한파 / 동파 대비 완료',
    }),
    tempSwing: (deltaStr, maxStr, minStr) => ({
      title: `오늘 일교차 ${deltaStr}! 겹쳐 입었어?`,
      subtitle: `${maxStr} → ${minStr}`,
      pastLabel: '일교차 대비 옷차림 완료',
    }),
    coldJacket: (minStr) => ({
      title: '겉옷 하나 챙겼어?',
      subtitle: `저녁 기온 ${minStr}까지 내려가요`,
      pastLabel: '겉옷 챙김',
    }),
    strongWind: (windStr) => ({
      title: '창문 전부 꼭 닫았어?',
      subtitle: `강풍 주의 (${windStr})`,
      pastLabel: '강풍 대비 창문 확인됨',
    }),
    strongSun: (maxStr) => ({
      title: '선글라스랑 물 챙겼어?',
      subtitle: `강한 햇볕 (${maxStr})`,
      pastLabel: '선글라스 & 물 챙김',
    }),
    heatCar: (maxStr, uv) => ({
      title: '뜨거운 차 안에 보조배터리·향수·약 두고 내리지 마!',
      subtitle: `최고 ${maxStr} · 자외선 ${uv}`,
      pastLabel: '차량 내 고온 주의 물품 확인',
    }),
    pollenAlert: (aqi) => ({
      title: '미세먼지 / 꽃가루 심함 — KF94 마스크나 알레르기약 챙겼어?',
      subtitle: typeof aqi === 'number' ? `대기질 지수 AQI ${aqi}` : '미세먼지 / 꽃가루 높음',
      pastLabel: '마스크 / 알레르기 대비 완료',
    }),
    batteryLow: (pct) => ({
      title: `휴대폰 배터리 ${pct}% — 보조배터리나 충전선 챙겼어?`,
      subtitle: `현재 배터리 ${pct}%`,
      pastLabel: '보조배터리 / 케이블 챙김',
    }),
    sunsetApproaching: (hhmm) => ({
      title: `${hhmm} 일몰 예정 — 열쇠·조명·귀가 계획 OK?`,
      subtitle: `일몰 ${hhmm}`,
      pastLabel: '해 질 녘 귀가 준비 완료',
    }),
    sundayEvening: () => ({
      title: '내일 월요일 — 아침 알람·옷·가방 미리 챙겼어?',
      subtitle: '일요일 저녁 월요병 방패',
      pastLabel: '월요일 출근·등교 준비 완료',
    }),
    monthEndBills: () => ({
      title: '월말 체크 — 마감 임박한 공과금·카드값·월세 없어?',
      subtitle: '월말 납부 레이더',
      pastLabel: '월말 납부 항목 확인 완료',
    }),
    lateNight: () => ({
      title: '밤이 깊었어요 — 현관문·가스밸브·아침 알람 OK?',
      subtitle: '심야 안전 마무리 체크',
      pastLabel: '취침 전 안전 점검 완료',
    }),
    staleParking: (ageLabel) => ({
      title: `${ageLabel} 주차한 차 — 아직 그 자리에 그대로 있어?`,
      subtitle: '저장된 주차 위치 기록',
      pastLabel: '주차 위치 확인 완료',
    }),
    tomorrowWeather: (pct, rainFocus, minStr) => ({
      title: rainFocus
        ? `내일 아침 강수확률 ${pct}% — 우산이랑 방수 신발 미리 현관에 꺼내 둬!`
        : `내일 아침 ${minStr} — 두꺼운 패딩이랑 장갑 오늘 밤에 미리 꺼내 둬!`,
      subtitle: rainFocus ? `내일 강수확률 ${pct}%` : `내일 아침 ${minStr}`,
      pastLabel: '내일 날씨 대비 준비 완료',
    }),
    weatherCodes: {
      storm: '천둥번개',
      snow: '눈',
      rain: '비',
      clear: '맑음',
      partlyCloudy: '구름 조금',
      foggy: '안개',
      mild: '온화함',
    },
    compactHints: {
      calm: (t) => `☀️ ${t} • 무난한 날씨`,
      rain: (p) => `🌧️ 비 ${p}% • 우산`,
      cold: (t) => `🧥 저녁 ${t} • 겉옷`,
      wind: (w) => `💨 강풍 ${w} • 창문`,
      sun: (t) => `🕶️ ${t} • 선글라스`,
      storm: '⛈️ 천둥번개 • 멀티탭',
      freeze: (t) => `🥶 ${t} • 한파 주의`,
      tempSwing: (d) => `🧅 일교차 ${d} • 겹쳐 입기`,
      pollen: '😷 미세먼지·꽃가루 • KF94',
    },
    quickMessages: (greet) => [
      {
        id: 'left-safe',
        label: '🚪 지금 출발해요',
        text: `${greet}방금 집에서 출발했어요! 문이랑 가스 다 확인 완료 ✓`,
      },
      {
        id: 'arrived-safe',
        label: '✅ 잘 도착했어요',
        text: `${greet}무사히 잘 도착했어요! 걱정 마세요 ✓`,
      },
      {
        id: 'on-my-way',
        label: '🚗 가는 중이에요',
        text: `${greet}지금 가는 중이에요, 곧 만나요!`,
      },
      {
        id: 'checked-home',
        label: '🔐 집 단속 완료',
        text: `${greet}도어락 잠그고 가스·고데기 다 껐어요 — 이제 출발합니다!`,
      },
    ],
    medReminderBadge: {
      hourly: (h) => `${h}시간마다`,
      off: '꺼짐',
    },
    medReminderCopy: (note) => [
      {
        title: `복용 시간이에요! (${note}) 💊`,
        body: '물 한 모금과 함께 지금 챙겨 먹고 “아까 먹었나?” 고민 끝내요.',
      },
      {
        title: `챙겨 먹을 시간: ${note} ⏰`,
        body: '“이따 먹어야지” 하고 3시간 뒤에 떠올리지 않게 지금 바로 체크!',
      },
      {
        title: `지금 바로 ${note} 체크! 💧`,
        body: '2초 만에 챙겨 먹으면 오늘 하루 건강 걱정 끝이에요.',
      },
    ],
    geofenceCopy: (tone, checked, time, checkedCount, totalCount) => {
      if (checked) {
        if (tone === 'calm') {
          return {
            title: '안심하셔도 돼요 ✓',
            body: `${time ?? '방금 전'}에 모든 항목(${checkedCount}/${totalCount})을 확인했어요.`,
          };
        }
        return {
          title: '다시 돌아갈 필요 없어요 ✨',
          body: `${time ?? '방금 전'}에 ${checkedCount}/${totalCount}개 완벽 체크 완료! 기분 좋게 하루 보내세요.`,
        };
      }
      if (tone === 'troll') {
        return {
          title: '엘리베이터 유턴 방지 알림 👀',
          body: '체크 하나도 안 하고 집에서 멀어졌어요! 도어락·가스·고데기 진짜 다 괜찮은 거 확실해요?',
        };
      }
      if (tone === 'calm') {
        return {
          title: '집에서 출발하셨네요 — 확실한가요?',
          body: '외출 체크리스트가 아직 비어 있어요. 가볍게 한 번 확인해 보실래요?',
        };
      }
      return {
        title: '외출 시작! 5초만 확인해 봐요 🚪',
        body: '오늘 외출 체크를 아직 안 눌렀어요 — 지금 쓱 확인하고 마음 편히 다녀오세요.',
      };
    },
    worryReport: {
      ranks: {
        rookie: '체크 새싹 🌱',
        cautious: '꼼꼼 탐험가 🧭',
        master: '불안 종결 프로 🛡️',
        zen: '내면의 평화 레전드 ✨',
      },
      subtitleZero: '첫 외출 체크를 마치면 나의 안심 성적표가 채워지기 시작해요.',
      subtitleActive: (c) => `나가기 전에 총 ${c}개의 불안을 깔끔하게 정리했어요.`,
      highlightPhoto: (title, c) => `가장 많이 인증샷 찍은 항목: ${title} (${c}회)`,
      highlightParking: (c) => `주차 위치를 총 ${c}번 자동 저장했어요 🅿️`,
      highlightStreak: (d) => `${d}일 연속 안심 기록 이어가는 중 🔥`,
      highlightDefault: '체크 한 번이 길 위의 “어, 껐나?”를 잠재워 줘요.',
    },
    parkingAge: {
      earlier: '이전에',
      yesterday: (hhmm) => `어제 ${hhmm}에`,
      hoursAgo: (h, hhmm) => `${h}시간 전(${hhmm})에`,
    },
    misc: {
      allDoneLabel: '모든 항목 확인 완료 ✓',
      rushBanner: (c) => `초스피드 모드 · 필수 항목만 표시 (${c})`,
      showAll: '전체 보기',
      countdownDone: '시간 종료!',
      countdownLeft: '남음',
      setTimer: '타이머 설정',
      setHourlyReminder: '시간별 알림 설정',
      sendQuickText: '원탭 톡 보내기',
      openMap: '지도에서 보기 ↗',
      savingParkingGps: '주차 위치 저장 중...',
      locationDeniedRetry: '위치 권한 필요 · 다시 시도',
      locationErrorRetry: '위치 확인 실패 · 다시 시도',
      customDefaultSubtitle: '마음 편한 외출을 위한 빠른 체크.',
      customOptionalSubtitle: '내가 추가한 선택 체크 항목이에요.',
      radarActive: (r) => `● 켜짐 · ${r}m`,
      radarOff: '○ 꺼짐',
      homeRadarEyebrow: '집 레이더',
      photoProofEyebrow: '사진 증거',
      photosSaved: (c) => `사진 ${c}장 보관 중`,
      temperatureUnitLabel: '온도 단위',
      worryReportTitle: '나의 안심 성적표',
      worryReportChecked: '해결한 불안',
      worryReportPhotos: '사진 증거',
      worryReportParking: '주차 저장',
    },
  },
};
