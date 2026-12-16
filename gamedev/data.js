/* 첫 출시 · 게임 문구와 숫자는 모두 이 파일에서 고칩니다. 전역 이름은 GAMEDEV_DATA 입니다.

   강사 파일(lecturer/data.js)과 같은 키
     T, MONTHS, SEASON, PAY, BAL, COLLAPSE, TASKS, TUTORIAL, TUTORIAL_DONE, SCENE, STAGES, SKIPS, CARDS, WARN_EVENTS, KNOWHOW,
     FLAGS, GOALS, DILEMMAS, TERMS, EVENTS, FORK, LOW, LETTERS, LETTER_TAGS, TITLES, BOOK
   강사와 이름이 바뀐 키
     ROLES -> CODES      코드 다루는 방식(AI 코드 그대로 / 읽고 고치며). WARN_EVENTS 의 when 키는 code, job
     PAYMODES -> JOBS    낮 직장(다니며 / 주 4일 / 그만두고 전업). 갈림길을 지나면 고르지 않음
   이 모드에만 있는 키
     RELEASE   출시하는 해와 주(그 주에 위시리스트가 판매로 바뀜). SALES 판매 계산 손잡이
     SALES_FLAG  고른 선택이 판매에 곱하는 값(출시일·가격·범위·퍼블리셔 계약 등)

   수치 키 이름
     hp 체력, skill 개발력, code 코드 상태, fans 플레이어 반응
     기록 builds 만든 빌드, wish 위시리스트(명), games 출시한 게임. 통장은 S.coin(fx 키 coin, 만 원)

   주 번호는 이 파일에서 모두 1부터(한 해 48주, 3월 첫 주 = 1). 휴가 달은 8월(21~24주)과 2월(45~48주).
   스토어·도구·회사·사람 이름은 모두 지어낸 것입니다(플레이포트 = PC 게임 스토어, 놀이판 = 무료 웹 게임 올리는 곳, 코다 = AI 코딩 도구).
   [설계] 표시가 붙은 숫자는 게임용 값입니다. 사실로 설명하지 않습니다.
*/
(function (root) {
  var D = {}, ENVD = (typeof process !== 'undefined' && process.env) || {};

  /* ---------- 화면 문구 ---------- */
  D.T = {
    title: '첫 출시',
    sub: '1인 개발자 1~12년차',
    question: '3월 첫 주, 퇴근하고 돌아온 자취방에서 AI 코딩 도구로 혼자 첫 게임을 만들기 시작합니다.',
    start: '시작하기',
    cont: '이어 하기',
    records: '지난 기록',
    noRecord: '',
    year: '년차',
    termNews: '용어 도감',
    hp: '체력', skill: '개발력', code: '코드 상태', fans: '플레이어 반응',
    builds: '만든 빌드', wish: '위시리스트', games: '출시한 게임', coin: '통장',
    speedPause: 'Ⅱ',
    nav: { room: '작업실', tasks: '할 일', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    taskGood: '제대로', taskQuick: '빨리',
    weeksLeft: '주 남음', overdue: '마감 지남',
    semHead: '이번 반기에 시간을 어디에 쓸까요',
    semBody: '이번 반기에 할 일을 고릅니다. 많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다',
    semCost: '이번 반기 주마다 체력',
    semOverlap: '겹침',
    semNow: '이번 반기',
    semNone: '고른 것 없음',
    firstHead: '첫 게임을 올렸습니다',
    firstBody: '첫 게임을 놀이판에 올렸습니다. 이제 고칠 것과 만들 것이 들어옵니다.',
    ok: '계속',
    next: '다음',
    offWeek: '휴가',
    collapseHead: '몸이 먼저 멈췄습니다',
    collapseBody: '출근 전날 새벽 세 시까지 오류를 붙잡다가 책상에서 잠이 들었습니다. 아침에 일어나니 열이 납니다.',
    collapseBodies: ['출근 전날 새벽 세 시까지 오류를 붙잡다가 책상에서 잠이 들었습니다. 아침에 일어나니 열이 납니다.', '점심시간에 회사 휴게실에서 잠깐 눈을 붙였는데 오후 회의를 놓쳤습니다. 머리가 아파 조퇴했습니다.', '주말 내내 빌드를 돌리다 월요일 아침에 일어나지 못했습니다. 병원에서 과로라는 말을 들었습니다.', '손목이 저려 마우스를 잡기 어렵습니다. 정형외과에서 당분간 키보드를 쓰지 말라고 했습니다.', '또 병원에 왔습니다. 의사가 지난번 진료 기록을 보며 잠을 몇 시간 자느냐고 묻습니다.'],
    sick: '급한 일은 외주에 맡기고 쉬기', sickNote: '급한 버그와 답글을 외주 개발자에게 맡기고 3주 쉽니다. 맡긴 값이 통장에서 나가고 낮 직장 월급은 두 달 동안 30%만 들어옵니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 쉬었습니다.',
    leave: '반기 동안 개발 내려놓기', leaveNote: '이번 반기 남은 개발을 내려놓고 체력을 채워 돌아옵니다. 쉬는 달은 월급이 30%만 들어오고 생활비는 그대로 나갑니다.',
    yearEndHead: '년차를 마쳤습니다',
    buildsYear: '올해 만든 빌드', buildsSum: '만든 빌드 누계',
    letter: '올해 받은 한마디',
    knowHead: '올해 얻은 노하우',
    knowBody: '한 장을 고릅니다.',
    assignHead: '올해 개발을 어떻게 할까요',
    assignBody: '올해 낮 직장과 코드 다루는 방식을 고릅니다.',
    codeLabel: '코드 다루는 방식', jobLabel: '낮 직장',
    fixedDuty: '이미 정해졌습니다',
    assignGo: '이렇게 합니다',
    skipHead: '세월',
    skipGo: '다음 해로',
    forkHead: '6년차, 갈림길',
    forkBody: '첫 게임을 낸 뒤 앞으로 어디서 게임을 만들지 정합니다.',
    forkGo: '이 길로 갑니다',
    endHead: '12년차를 마쳤습니다',
    newGame: '새 게임',
    restYears: '쉬어 간 해',
    sickCount: '외주에 맡기고 쉰 횟수',
    stage: '단계',
    realTag: '실제 제도',
    warnTag: '예고했던 일',
    dilemmaPrefix: '',
    none: '없음',
    restYearMark: '쉬어 간 해',
    lockedTip: '',
    bookHead: '제도 도감',
    growthHead: '성장',
    tasksHead: '할 일',
    deepHead: '깊게 보기',
    taskDone: '제대로 처리', taskPassed: '빨리 넘김', taskMissed: '마감 놓침',
    knowOwned: '가진 노하우',
    roomItems: '작업실에 생긴 것',
    nextStage: '다음 단계까지',
    codeNow: '올해 코드 다루는 방식', jobNow: '올해 낮 직장',
    stars: '12년 기록',
    /* 통장 */
    bank: '통장', bankUnit: '만 원',
    bankLine: '{m}월 월급 {sal}만 원, 판매 수익 {sale}만 원이 들어왔습니다. 생활비 {fixed}만 원이 나갑니다.',
    bankLineNoSal: '{m}월 판매 수익 {sale}만 원이 들어왔습니다. 생활비 {fixed}만 원이 나갑니다.',
    bankLowLine: '이번 달은 들어온 돈보다 나간 돈이 많습니다.',
    yearBank: '올해 통장', yearIn: '올해 들어온 돈', yearOut: '올해 나간 돈', yearSales: '올해 판매 수익',
    salesSum: '판매 수익 누계',
    release: '{name}{을} 플레이포트에 출시했습니다. 위시리스트 {wish}명에게 출시 알림이 갔습니다.',
    releaseCo: '회사 게임 {name}{이} 출시되었습니다. 만든 사람 목록에 내 이름이 들어갔습니다.',
    salesFirst: '첫 달 판매 수익 예상 {n}만 원',
    unpaidLine: '병가를 낸 달이라 월급이 30%만 들어왔습니다.',
    endGames0: '12년 동안 출시까지 간 게임은 없었습니다.', endGames1: '출시한 게임은 {name} 하나입니다.', endGamesN: '출시한 게임은 모두 {n}개입니다.',
    endGamesCo: '만든 사람 목록에 내 이름이 들어간 게임은 {n}개입니다.',
    relHead: '다음 출시',
    relLine: '올해 {name} 출시 · 기능·버그 {n}건을 처리해야 나옵니다',
    relProg: '{name} · 기능·버그 {d}/{n}건',
    releaseWait: '{name}{은} 아직 출시할 수 없습니다. 기능과 버그를 {n}건 더 처리해야 합니다.',
    releaseMiss: '{name}{은} 올해 안에 완성하지 못했습니다. 내년에 마저 만들면 출시할 수 있습니다.'
  };

  /* ---------- 달력 ---------- */
  D.MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];

  /* ---------- 바쁜 달과 휴가 ---------- */
  D.SEASON = {
    vac: [8, 2],   // 여름 휴가와 설 연휴 달: 할 일이 생기지 않음(CAL.vac)
    sale: { 6: 1.3, 12: 1.6 }, // 스토어 세일 달에는 판매가 늚 [설계]
    note: '여름 휴가와 설 연휴에는 개발을 쉬어 갑니다. 생활비는 그대로 나갑니다.'
  };

  /* ---------- 통장(만 원) ----------
     달마다: 들어오는 돈 = 월급(낮 직장·갈림길에 따라) + 판매 수익, 나가는 돈 = 생활비(월세·식비·통신·AI 도구 구독).
     판매 수익 = 출시 첫 달 몫 × 남은 비율(달마다 decay 를 곱함, tail 아래로는 안 내려감) × 세일 달 배율.
     출시 첫 달 몫 = 위시리스트 × conv × (0.6 + 플레이어 반응/100 × 0.8) × (0.8 + 코드 상태/100 × 0.4) × price × (1 - storeCut) × 고른 선택 배율.
     모든 값은 [설계]. 스토어 몫 30%는 보도된 기본 수수료율에 맞춘 값입니다. */
  D.PAY = {
    start: 120,
    salary: { y1: 225, y2: 230, y3: 235, y4: 240, y5: 245, y6: 250, y8: 260, y10: 270, y12: 280 },
    fixed:  { y1: 172, y2: 175, y3: 178, y4: 181, y5: 184, y6: 187, y8: 193, y10: 199, y12: 205 },
    fixedNote: '월세, 식비, 통신비, 보험료, AI 코딩 도구 구독료를 합친 돈입니다.'
  };
  D.SALES = { conv: +ENVD.GD_CONV || 0.11, price: 1.5, storeCut: 0.3, decay: 0.72, tail: 0.08, carryWish: 0.35 };
  /* 출시: 대표 해와 주. 갈림길에서 회사에 들어가면 y8 부터는 회사 게임으로 나옴(판매 수익 대신 성과급) */
  D.RELEASE = [
    { stage: 'y4', week: 23, name: '고양이 택배', need: Number(ENVD.GD_N1 || 16) },
    { stage: 'y8', week: 23, name: '별빛 정비소', need: Number(ENVD.GD_N2 || 12) },
    { stage: 'y12', week: 19, name: '별빛 정비소 2', need: Number(ENVD.GD_N3 || 10) }
  ];
  D.SALES_FLAG = { cut: 1.0, bigScope: 1.12, early: 0.85, dateClash: 0.75, dateMove: 1.05, dateEarly: 0.95, priceLow: 0.9, priceHigh: 1.1, pub: 0.6, mobile: 1.1, aiHidden: 0.9, copyFix: 1.0 };

  /* ---------- 숫자 균형 ---------- */
  D.BAL = {
    weekMs: { 1: 1200, 3: 400, 8: 150 },
    weeksPerMonth: 4,
    hpStart: 100,
    regen: 2.4,
    vacRegen: 13,
    stageRegen: 0.25,
    taskDue: 5,
    pendingStress: 0.35,
    lowCodeAt: 30,           // 코드 상태가 이보다 낮으면 버그 일이 늘어남
    lowRate: 0.14,
    lowFansAt: 30,           // 플레이어 반응이 이보다 낮으면 평가·제보 답하기가 늘어남
    codeCarry: 0.3, codeBase: 45,
    fansCarry: 0.5, fansBase: 50,
    buildsPerYear: [30, 52],
    sickHp: 50,
    leaveHp: 100,
    stages: [0, 40, 110, 220, 370, 560],
    rates: { make: 0.20, bug: 0.15, post: 0.14, reply: 0.12, paper: 0.08, pitch: 0.10 },
    monthBusy: { 3: 1.3, 4: 1.1, 5: 1.0, 6: 1.1, 7: 0.6, 8: 0.3, 9: 1.3, 10: 1.1, 11: 1.0, 12: 0.7, 1: 0.5, 2: 0.3 }
  };
  D.COLLAPSE = {
    sickWeeks: 3,
    sickCoin: -30,
    backNews: '복귀 첫 주에는 할 일 목록을 반으로 줄여 적었습니다.'
  };

  /* ---------- 할 일 ---------- */
  D.TASKS = {
    make: {
      name: '기능 만들기', icon: 'bulb',
      good: { hp: -6, code: 1, skill: 0.6 }, quick: { hp: -2, risk: { p: 0.4, code: -4, spawn: 'bug', news: 'AI가 짠 코드를 읽지 않고 붙였더니 다른 화면이 멈췄습니다.' } },
      miss: { hp: -9, fans: -4, code: -2 },
      titles: ['점프에 짧은 여유 시간 넣기', '상자 미는 기능', '메뉴 화면과 설정 창', '두 번째 스테이지 지형', '저장하고 이어 하기', '보스가 쓰는 기술 세 가지', '튜토리얼 첫 1분', '화면 흔들림 효과']
    },
    bug: {
      name: '버그 잡기', icon: 'wrench',
      good: { hp: -5, code: 3, skill: 0.3 }, quick: { hp: -1.5, risk: { p: 0.35, code: -3, fans: -2, news: '급하게 막아 둔 곳에서 같은 오류가 다시 났습니다.' } },
      miss: { hp: -8, code: -5 },
      titles: ['벽에 끼는 캐릭터', '저장 파일이 사라지는 오류', '두 번 누르면 멈추는 단추', '느려지는 세 번째 스테이지', '소리가 두 겹으로 나는 문제', '오래된 휴대폰에서 깨지는 글자', 'AI가 고친 뒤 생긴 새 오류']
    },
    post: {
      name: '홍보·스토어 페이지', icon: 'phone',
      good: { hp: -3, fans: 2, wish: 60 }, quick: { hp: -1, risk: { p: 0.4, fans: -3, news: '급하게 올린 글에 무슨 게임이냐는 댓글만 달렸습니다.' } },
      miss: { hp: -6, fans: -4 },
      titles: ['개발 일지 짧은 영상', '스토어 페이지 스크린샷 바꾸기', '커뮤니티에 움짤 올리기', '예고편 첫 5초 다시 자르기', '스토어 소개 글 고치기', '디스코드 공지 쓰기', '출시 예정 페이지 문구']
    },
    reply: {
      name: '평가·제보 답하기', icon: 'heart',
      good: { hp: -4, fans: 3 }, quick: { hp: -1, risk: { p: 0.4, fans: -4, news: '짧게 단 답글이 성의 없어 보인다는 말을 들었습니다.' } },
      miss: { hp: -7, fans: -7 },
      titles: ['너무 어렵다는 평가', '버그 제보 메일', '한국어 말고 영어도 넣어 달라는 요청', '환불했다는 사람의 긴 글', '플레이 영상에 달린 질문', '다음 업데이트는 언제냐는 문의', '친구 추천으로 왔다는 첫 평가']
    },
    paper: {
      name: '서류·정산', icon: 'doc',
      good: { hp: -4, coin: 8 }, quick: { hp: -1, risk: { p: 0.35, coin: -8, news: '세금 정보 한 칸이 틀려 정산이 한 달 밀렸습니다.' } },
      miss: { hp: -7, coin: -15, fans: -1 },
      titles: ['스토어 세금 정보 입력', '이번 달 매출 보고서 확인', 'AI 도구 구독 영수증 모으기', '에셋 라이선스 목록 정리', '등급분류 설문 답하기', '사업자 통장 내역 맞추기']
    },
    pitch: {
      name: '지원서·외주', icon: 'inbox',
      good: { hp: -5, fans: 1, coin: 20, skill: 0.3 }, quick: { hp: -1.5, risk: { p: 0.45, spawn: 'pitch', news: '서류가 반려되어 다시 내야 합니다.' } },
      miss: { hp: -8, fans: -2, coin: -10 },
      titles: ['게임잼 참가 신청서', '지원사업 기획서 한 장 요약', '작은 외주 견적 보내기', '시연 영상 1분 만들기', '퍼블리셔에 보낼 소개 자료', '인디 게임 행사 부스 신청', '외주로 받은 미니게임 고치기']
    }
  };

  /* ---------- 첫 안내 8단계 (1년차 3월) ---------- */
  D.TUTORIAL = [
    { id: 'idea', icon: 'note', scene: 'idea', name: '아이디어 한 줄', btn: '한 줄 쓰기',
      what: '공책에 만들 게임을 한 줄로 적습니다. 고양이가 상자를 밀어 택배를 나르는 퍼즐입니다.',
      why: '한 줄로 말할 수 있어야 AI에게도 설명할 수 있습니다.' },
    { id: 'prompt', icon: 'bulb', scene: 'prompt', name: 'AI에게 지시하기', btn: '지시하기',
      what: 'AI 코딩 도구 코다에게 화면 크기, 조작 방법, 첫 판의 모양을 말로 적어 보냅니다.',
      why: '바이브 코딩은 원하는 것을 자세히 말할수록 결과가 가까워집니다.' },
    { id: 'run', icon: 'run', scene: 'run', name: '실행해 보기', btn: '실행하기',
      what: '받은 코드를 브라우저에서 열어 고양이를 움직여 봅니다. 상자가 벽을 뚫고 나갑니다.',
      why: '돌려 보기 전에는 무엇이 틀렸는지 알 수 없습니다.' },
    { id: 'fix', icon: 'wrench', scene: 'fix', name: '오류 읽고 고치기', btn: '고치기',
      what: '빨간 오류 문구를 읽고 어느 줄인지 찾습니다. 그 줄과 오류를 같이 붙여 다시 지시합니다.',
      why: '오류를 읽을 줄 알면 AI에게 같은 말을 세 번 하지 않아도 됩니다.' },
    { id: 'build', icon: 'check', scene: 'build', name: '빌드 만들기', btn: '빌드하기',
      what: '다른 사람 컴퓨터에서도 열리게 파일을 하나로 묶습니다.',
      why: '다른 사람 컴퓨터에서도 돌아가야 올릴 수 있습니다.' },
    { id: 'playtest', icon: 'kid', scene: 'playtest', name: '친구에게 보여 주기', btn: '해 보게 하기',
      what: '친구에게 아무 설명 없이 해 보게 하고 어디서 멈추는지 지켜봅니다.',
      why: '만든 사람은 다 아는 길을 처음 하는 사람은 모릅니다.' },
    { id: 'upload', icon: 'inbox', scene: 'upload', name: '놀이판에 올리기', btn: '올리기',
      what: '무료 게임을 올리는 놀이판에 제목, 그림 한 장, 조작법을 적어 올립니다.',
      why: '올려야 모르는 사람의 반응을 받을 수 있습니다.' },
    { id: 'feedback', icon: 'heart', scene: 'feedback', name: '댓글 읽기', btn: '댓글 읽기',
      what: '첫 댓글 세 개를 읽고 고칠 것 목록에 옮겨 적습니다.',
      why: '다음 빌드에서 무엇부터 고칠지 정하는 근거가 됩니다.' }
  ];
  D.TUTORIAL_DONE = '첫 게임을 올렸습니다.';

  /* ---------- 방에 놓이는 물건 ---------- */
  D.SCENE = [
    { id: 'idea', name: '아이디어 공책', step: 'idea' },
    { id: 'prompt', name: 'AI 도구 창이 뜬 노트북', step: 'prompt' },
    { id: 'run', name: '첫 실행 화면', step: 'run' },
    { id: 'fix', name: '오류 로그', step: 'fix' },
    { id: 'build', name: '빌드 파일', step: 'build' },
    { id: 'playtest', name: '친구가 앉는 의자', step: 'playtest' },
    { id: 'upload', name: '놀이판에 올린 화면', step: 'upload' },
    { id: 'feedback', name: '댓글 판', step: 'feedback' },
    { id: 'commute', name: '출근길 정류장' },
    { id: 'postit', name: '포스트잇 판', when: { task: 'make' } },
    { id: 'bugboard', name: '버그 목록 화이트보드', when: { task: 'bug' } },
    { id: 'wishwall', name: '위시리스트 그래프', when: { wish: 1000 } },
    { id: 'shelf', name: '개발 책과 패드 책장', when: { builds: 60 } },
    { id: 'teamboard', name: '팀 일정판', when: { card: 'community' } },
    { id: 'poster', name: '출시한 게임 포스터', when: { games: 1 } },
    { id: 'trophy', name: '게임잼 트로피', when: { flag: 'jamWin' } }
  ];

  /* ---------- 대표 해 ---------- */
  D.STAGES = [
    { id: 'y1', year: 1, name: '퇴근 뒤 개발자', goal: '퇴근 뒤 시간으로 첫 게임을 놀이판에 올리고 고쳐 나갑니다.',
      opens: ['안내 8단계', '할 일 여섯 가지와 통장', '반기 카드 네 가지'] },
    { id: 'y2', year: 2, name: '게임잼에 나간 개발자', goal: '게임잼과 시제품으로 오래 만들 게임 하나를 고릅니다.',
      opens: ['코드 다루는 방식 고르기', '엔진·코드 공부 카드'] },
    { id: 'y3', year: 3, name: '스토어 페이지를 연 개발자', goal: '출시 예정 페이지를 열고 위시리스트를 모읍니다.',
      opens: ['낮 직장 고르기', '개발자 모임 카드', '사업자등록'] },
    { id: 'y4', year: 4, name: '첫 출시를 앞둔 개발자', goal: '등급분류와 스토어 심사를 넘어 첫 게임을 출시합니다.',
      opens: ['출시와 판매 수익', '가격과 출시일'] },
    { id: 'y5', year: 5, name: '출시 뒤의 개발자', goal: '첫 판매 수익을 보고 전업을 할지 정합니다.',
      opens: ['5월 세금 신고', '퍼블리셔 제안'] },
    { id: 'y6', year: 6, name: '갈림길에 선 개발자', goal: '앞으로 어디서 게임을 만들지 정하고 두 번째 게임을 시작합니다.',
      opens: ['혼자 계속하는 길', '작은 팀을 꾸리는 길', '게임 회사에 들어가는 길'] },
    { id: 'y8', year: 8, name: '두 번째 게임의 개발자', goal: '고른 길에서 두 번째 게임을 출시합니다.',
      opens: ['길마다 다른 일', '두 번째 출시'] },
    { id: 'y10', year: 10, name: '이름이 알려진 개발자', goal: '이식과 업데이트로 만든 게임을 오래 살립니다.',
      opens: ['콘솔 이식 제안', 'AI 사용 공개'] },
    { id: 'y12', year: 12, name: '12년차 개발자', goal: '마지막 한 해를 마무리하고 만든 게임들을 정리합니다.',
      opens: ['마지막 해의 사건', '결말'] }
  ];

  D.SKIPS = [
    { from: 6, to: 8, text: '7년차에는 두 번째 게임의 시제품을 세 번 갈아엎었습니다. 첫 게임은 세일 때마다 조금씩 팔렸습니다.', fx: { skill: 8, coin: 80 }, builds: 80 },
    { from: 8, to: 10, text: '9년차에는 AI 코딩 도구가 두 번 바뀌어 옛 코드를 정리했습니다.', fx: { skill: 12, coin: 120 }, builds: 110 },
    { from: 10, to: 12, text: '11년차에는 플레이어가 그린 팬 그림이 커뮤니티에 올라왔습니다.', fx: { skill: 15, coin: 160 }, builds: 140 }
  ];

  /* ---------- 반기 카드(3월·9월) ---------- */
  D.CARDS = [
    { id: 'polish', name: '핵심 재미 다듬기', icon: 'star', cost: 1.4, from: 1,
      gain: { skill: 0.8 }, eff: '개발력 5주에 +4',
      risk: '같은 장면을 수십 번 다시 해 봐야 합니다' },
    { id: 'devlog', name: '개발 일지 올리기', icon: 'phone', cost: 1.5, from: 1,
      gain: { fans: 0.2, wish: 6 }, mod: { rate: { post: 1.4 } }, eff: '위시리스트 주마다 +6, 홍보 일이 늘어남',
      risk: '올릴 거리를 만들려고 개발이 끊깁니다' },
    { id: 'gig', name: '외주 일', icon: 'hobong', cost: 1.7, from: 1,
      gain: { coin: 5 }, mod: { rate: { make: 1.1 } }, eff: '통장 주마다 +5',
      risk: '체력이 더 들고 내 게임 만들 시간이 줄어듭니다' },
    { id: 'rest', name: '쉼', icon: 'rest', cost: -1.8, from: 1, rest: true,
      gain: { skill: -0.1 }, eff: '체력 주마다 +2',
      risk: '개발 속도가 늦어집니다' },
    { id: 'study', name: '엔진·코드 공부', icon: 'cap', cost: 1.6, from: 2,
      gain: { skill: 0.4 }, mod: { goodBonus: { bug: { code: 1 } } }, eff: '버그를 제대로 잡으면 코드 상태 +1 더',
      risk: '퇴근 뒤 강의를 듣는 밤이 늘어납니다' },
    { id: 'community', name: '개발자 모임', icon: 'team', cost: 1.0, from: 3,
      gain: { code: 0.3, fans: 0.1 }, eff: '코드 상태 10주에 +3',
      risk: '모임 뒤풀이 다음 날은 몸이 무겁습니다' },
    { id: 'playtest', name: '플레이테스트 모임', icon: 'kid', cost: 1.5, from: 4,
      gain: { fans: 0.3, skill: 0.2 }, eff: '플레이어 반응 10주에 +3',
      risk: '주말마다 낯선 사람에게 게임을 보여 줍니다' },
    { id: 'mentor', name: '입문자 돕기', icon: 'heart', cost: 1.1, from: 6,
      gain: { fans: 0.3, skill: 0.1 }, eff: '플레이어 반응 10주에 +3',
      risk: '내 게임 만들 시간이 줄어듭니다' }
  ];

  /* ---------- 코드 다루는 방식, 낮 직장 (위험 예고) ---------- */
  /* mod: 할 일 생김 배율, cost: 할 일 체력 배율, gainMod: 주마다, regen: 주마다 회복 더하기, salMul: 월급 배율, fixedCut: 생활비에서 빠지는 돈(출퇴근·점심값) */
  D.CODES = [
    { id: 'trust', name: 'AI 코드 그대로 쓰기',
      warn: '기능은 빨리 붙지만 왜 도는지 모르는 코드가 쌓이고 버그가 늘어납니다',
      mod: { make: 0.85, bug: 1.45 }, cost: { make: 0.85 }, gainMod: { code: -0.08 } },
    { id: 'read', name: '읽고 고치며 쓰기',
      warn: '기능 하나에 시간이 더 들지만 고칠 곳을 바로 찾습니다',
      mod: { bug: 0.75 }, cost: { make: 1.15 }, gainMod: { skill: 0.12, code: 0.04 } }
  ];
  D.JOBS = [
    { id: 'work', name: '다니면서 만들기', salMul: 1,
      warn: '월급은 그대로 들어오지만 개발은 밤과 주말에만 합니다',
      regen: -0.2 },
    { id: 'part', name: '주 4일 근무로 줄이기', salMul: 0.8,
      warn: '월급이 줄어든 만큼 금요일 하루가 개발 날이 됩니다',
      gainMod: { skill: 0.08, wish: 6 } },
    { id: 'full', name: '그만두고 전업', salMul: 0, fixedCut: 30,
      warn: '월급이 끊기고 생활비는 통장에서 나갑니다. 낮 시간을 모두 개발에 씁니다',
      regen: 0.4, gainMod: { skill: 0.2, wish: 15 }, mod: { make: 1.2, post: 1.2 } }
  ];
  D.ASSIGN_META = { code: { from: 2, first: 'trust' }, job: { from: 3, first: 'work' } };

  /* 예고했던 일이 실제로 올 때 (week 는 그해 1~48주) */
  D.WARN_EVENTS = [
    { id: 'trust_break', when: { code: 'trust', week: 8 }, text: 'AI에게 점프를 고쳐 달라고 했더니 저장 기능이 같이 망가졌습니다.', spawn: ['bug', 'bug'], fx: { hp: -3 } },
    { id: 'trust_save', when: { code: 'trust', week: 30 }, p: 0.5, text: '저장 파일이 사라졌다는 제보가 왔습니다. 어디서 지우는지 코드에서 찾기가 어렵습니다.', spawn: ['bug', 'reply'], fx: { fans: -2 }, okText: '올해는 큰 오류 제보 없이 지나갔습니다.' },
    { id: 'read_slow', when: { code: 'read', week: 12 }, text: '코드를 읽고 정리하다 보니 기능 하나가 계획보다 2주 늦어졌습니다.', spawn: ['make'], fx: { hp: -2 } },
    { id: 'read_mix', when: { code: 'read', week: 33 }, p: 0.5, text: 'AI가 정리해 둔 구조를 모르고 예전 방식으로 새 코드를 덧붙였습니다.', spawn: ['bug'], fx: { code: -2 }, okText: '정리해 둔 구조 덕에 새 기능이 하루 만에 붙었습니다.' },
    { id: 'work_crunch', when: { job: 'work', week: 14 }, text: '회사 결산 기간이라 한 주 내내 야근입니다. 퇴근 뒤 개발은 손도 못 댑니다.', spawn: ['make'], fx: { hp: -4 } },
    { id: 'work_dinner', when: { job: 'work', week: 38 }, p: 0.5, text: '연말 회식이 이어져 이번 달 개발 일정이 밀렸습니다.', spawn: ['make', 'post'], fx: { hp: -2 }, okText: '회식은 한 번으로 끝났습니다. 개발 일정은 그대로입니다.' },
    { id: 'part_pay', when: { job: 'part', week: 6 }, text: '주 4일 근무로 바꾸고 첫 월급이 들어왔습니다. 생각보다 많이 줄었습니다.', spawn: ['paper'], fx: { hp: -1 } },
    { id: 'part_call', when: { job: 'part', week: 27 }, p: 0.5, text: '쉬는 금요일에 회사에서 급한 전화가 왔습니다. 오후 내내 회사 일을 봤습니다.', spawn: ['make'], fx: { hp: -2 }, okText: '금요일에는 회사 전화가 한 번도 오지 않았습니다.' },
    { id: 'full_bill', when: { job: 'full', week: 9 }, text: '퇴사하고 처음으로 건강보험 지역가입자 고지서가 왔습니다. 회사가 내 주던 몫까지 혼자 냅니다.', spawn: ['paper'], fx: { coin: -15 } },
    { id: 'full_alone', when: { job: 'full', week: 30 }, p: 0.6, text: '혼자 일하는 날이 이어져 하루에 말 한마디 안 하는 날이 늘었습니다.', spawn: ['post'], fx: { hp: -4 }, okText: '근처 공유 작업실 사람들과 점심을 같이 먹는 날이 생겼습니다.' }
  ];

  /* ---------- 노하우 ---------- */
  D.KNOWHOW = [
    { id: 'prompttpl', name: '지시문 틀', icon: 'note', text: '기능 만들기에 드는 체력이 30% 줄어듭니다.', mod: { cost: { make: 0.7 } } },
    { id: 'readlog', name: '오류 로그 읽는 법', icon: 'wrench', text: '버그 잡기에 드는 체력이 30% 줄어듭니다.', mod: { cost: { bug: 0.7 } } },
    { id: 'autotest', name: '자동 테스트', icon: 'check', text: '버그 잡기 일이 25% 덜 생깁니다.', mod: { rate: { bug: 0.75 } } },
    { id: 'postplan', name: '올릴 글 미리 쓰기', icon: 'phone', text: '홍보·스토어 페이지 마감이 1주 늘어납니다.', mod: { dueTask: { post: 1 } } },
    { id: 'faq', name: '자주 묻는 질문 고정 글', icon: 'doc', text: '평가·제보 답하기가 25% 덜 생깁니다.', mod: { rate: { reply: 0.75 } } },
    { id: 'paperday', name: '서류는 월말에', icon: 'check', text: '서류·정산에 드는 체력이 30% 줄어듭니다.', mod: { cost: { paper: 0.7 } } },
    { id: 'pitchdeck', name: '소개 자료 틀', icon: 'bulb', text: '지원서·외주가 통과되면 통장 +8을 더 받습니다.', mod: { goodBonus: { pitch: { coin: 8 } } } },
    { id: 'restday', name: '쉬는 날 지키기', icon: 'sun', text: '10주에 체력이 3 더 돌아옵니다.', mod: { regen: 0.3 } },
    { id: 'commitmsg', name: '변경 기록 남기기', icon: 'doc', text: '코드 상태가 5주에 1씩 올라갑니다.', mod: { gain: { code: 0.2 } } },
    { id: 'firstmin', name: '첫 1분 다듬기', icon: 'star', text: '플레이어 반응이 5주에 1씩 올라갑니다.', mod: { gain: { fans: 0.2 } } },
    { id: 'vacfull', name: '휴가는 통째로', icon: 'medal', text: '휴가 주마다 체력이 3 더 돌아옵니다.', mod: { vacRegen: 3 } },
    { id: 'assetshop', name: '에셋 판매', icon: 'hobong', text: '직접 만든 그림 묶음이 팔려 통장이 주마다 2씩 늘어납니다.', mod: { gain: { coin: 1.5 } } }
  ];

  /* 고른 선택이 남기는 지속 효과(판매 배율은 SALES_FLAG) */
  D.FLAGS = {
    blackbox: {}, freeArt: {}, paidArt: {}, aiArt: {}, hidden: {}, declared: {}, jamGame: {}, jamWin: {},
    bizLate: {}, bizOK: {}, cut: {}, bigScope: {}, early: {}, dateClash: {}, dateMove: {}, dateEarly: {}, priceLow: {}, priceHigh: {},
    pub: {}, selfPub: {}, mobile: {}, granted: {}, sequel: {}, aiHidden: {}, aiOpen: { gain: { fans: 0.05 } }, copyFix: {},
    shareRev: { gain: { coin: -1 } }, hiredDohyun: { gain: { coin: -8, skill: 0.1 } }, borrowed: { gain: { coin: -2 } },
    taxPro: {}, keepKey: {}, awarded: {},
    askedFeedback: {}, nightGrind: {}, soundPro: {}, cleanMusic: {}, waitFest: {}, editSelf: {}, restNotice: {}, ratedWell: {}, patchNotes: {}, keptRecords: {},
    promiseKept: {}, toolRule: {}, newGenre: {}, crunched: {}, hasTranslator: {}, soldIP: {}, keptIP: {}, taught: {}, handCode: {}, cleanedStrings: {},
    jamClean: {}, coreRewritten: {}, consolePort: {}
  };

  /* ---------- 올해 목표(판정은 pack) ----------
     kind: res(자원 값) | stage(개발력 단계) | coin(통장 잔액, 해 끝 판정) | good(올해 제대로 마친 일 수) | cnt(기록 값) */
  D.GOALS = {
    y1: { text: '코드 상태 62', kind: 'res', id: 'code', target: 62 },
    y2: { text: '개발력 70', kind: 'res', id: 'skill', target: 70 },
    y3: { text: '위시리스트 2800명', kind: 'cnt', id: 'wish', target: 2800 },
    y4: { text: '제대로 마친 일 12건', kind: 'good', target: 12 },
    y5: { text: '플레이어 반응 75', kind: 'res', id: 'fans', target: 75 },
    y6: { text: '코드 상태 74', kind: 'res', id: 'code', target: 74 },
    y8: { text: '제대로 마친 일 14건', kind: 'good', target: 14 },
    y10: { text: '개발력 310', kind: 'res', id: 'skill', target: 310 },
    y12: { text: '코드 상태 76', kind: 'res', id: 'code', target: 76 }
  };
  /* v28 새 판의 올해 목표(옛 저장본은 위 GOALS + pack 의 GOAL_FIX). 고르는 창이 가르는 코드 상태·개발력·플레이어 반응·위시리스트로 */
  D.GOALS2 = {
    y1: { text: '코드 상태 80', kind: 'res', id: 'code', target: 80 },
    y2: { text: '개발력 80', kind: 'res', id: 'skill', target: 80 },
    y3: { text: '위시리스트 2,500명', kind: 'cnt', id: 'wish', target: 2500 },
    y4: { text: '코드 상태 78', kind: 'res', id: 'code', target: 78 },
    y5: { text: '플레이어 반응 81', kind: 'res', id: 'fans', target: 81 },
    y6: { text: '플레이어 반응 82', kind: 'res', id: 'fans', target: 82 },
    y8: { text: '개발력 260', kind: 'res', id: 'skill', target: 260 },
    y10: { text: '플레이어 반응 82', kind: 'res', id: 'fans', target: 82 },
    y12: { text: '플레이어 반응 86', kind: 'res', id: 'fans', target: 86 }
  };

  /* ---------- 현장의 딜레마 ---------- */
  /* fx: 바로 적용, out: 확률 갈래 [{p, fx, news, flag, delay}], note: 결과 미리보기 끝에 붙는 한 줄, cond: 앞 선택이 남긴 flag 로 나오는 것 */
  D.DILEMMAS = [
    /* 1년차: 퇴근 뒤 첫 게임 */
    { id: 'blackbox', year: 1, week: 14, tag: '바이브 코딩',
      title: '돌아가는데 모르는 코드',
      text: 'AI가 짠 충돌 처리 코드가 잘 돌아갑니다. 그런데 어떻게 도는지 한 줄도 설명하지 못하겠습니다.',
      choices: [
        { label: '돌아가니 그대로 둔다', fx: { hp: 1 }, flag: 'blackbox', note: '나중에 이 부분을 고칠 때 다시 읽어야 함' },
        { label: '한 줄씩 읽고 주석을 단다', fx: { hp: -5, skill: 1.5, code: 4 } },
        { label: 'AI에게 설명을 시킨다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: { code: 2, skill: 0.5 }, news: '설명을 듣고 나니 어디를 고치면 되는지 보였습니다.' },
                { p: 0.4, fx: { code: -1 }, news: '설명이 실제 코드와 맞지 않는 곳이 있었습니다. 어느 쪽이 맞는지 다시 봐야 합니다.' }] }
      ] },
    { id: 'friendart', year: 1, week: 26, tag: '그림',
      title: '친구가 그려 준 고양이',
      text: '{p:mate}이 고양이 캐릭터를 그려 주겠다고 합니다. 지금 쓰는 네모 상자보다 훨씬 낫습니다. 돈 이야기는 아직 안 했습니다.',
      choices: [
        { label: '고맙다며 그냥 받는다', fx: { fans: 3 }, flag: 'freeArt', note: '그림을 누가 어디까지 쓸지는 정하지 않음' },
        { label: '작게라도 값을 치른다', fx: { coin: -15, fans: 3, hp: 1 }, flag: 'paidArt', lean: 'rule', note: '쓰는 범위를 한 줄로 적어 둠' },
        { label: 'AI로 그림을 만든다', fx: { hp: -2, fans: 1 }, flag: 'aiArt', note: '스토어에 낼 때 AI 사용을 밝혀야 할 수 있음' }
      ] },
    { id: 'bossTalk', year: 99, week: 1, tag: '낮 직장',
      title: '팀장 면담',
      text: '올해만 두 번 병가를 냈습니다. {p:manager}이 회의실로 불러 요즘 무슨 일이 있느냐고 묻습니다. 다음 분기 평가가 곧 있습니다.',
      choices: [
        { label: '연차를 몰아 쓰고 쉰다', fx: { coin: -60, hp: 10 } },
        { label: '밤 개발을 줄이겠다고 말한다', fx: { hp: 6, skill: -1, fans: -2 } },
        { label: '괜찮다고 하고 버틴다', out: [{ p: 0.5, fx: { hp: -6, coin: -40 }, news: '분기 평가가 깎여 성과급이 줄었습니다.' }, { p: 0.5, fx: { hp: -3 }, news: '팀장이 더 묻지 않았습니다.' }] }
      ] },
    { id: 'sound', year: 2, week: 20, tag: '소리',
      title: '소리가 하나도 없는 게임',
      text: '게임에 효과음도 음악도 없습니다. 기획, 그림, 코드에 이어 소리도 혼자 마련해야 합니다.',
      choices: [
        { label: '직접 녹음하고 다듬는다', fx: { hp: -4, skill: 2, fans: 2 }, note: '주말 두 번이 들어감' },
        { label: '작곡가에게 외주를 준다', fx: { coin: -40, fans: 4 }, flag: 'soundPro', note: '쓰는 범위를 계약서에 적음' },
        { label: '무료 소리 묶음을 쓴다', fx: { fans: 1 }, note: '라이선스 조건을 읽어야 함' }
      ] },
    { id: 'trailer', year: 4, week: 14, tag: '홍보',
      title: '출시 영상은 누가 만드나',
      text: '출시 예정 페이지에 올릴 영상이 필요합니다. 스토어 첫 화면에서 사람들이 가장 먼저 보는 것이 이 영상입니다.',
      choices: [
        { label: '밤마다 직접 편집한다', fx: { hp: -5, wish: 250 }, flag: 'editSelf', lean: 'craft', note: '편집 프로그램부터 배움' },
        { label: '영상 외주를 맡긴다', fx: { coin: -60, wish: 400 } },
        { label: '플레이 화면 녹화만 올린다', fx: { wish: 80 } }
      ] },
    { id: 'soloSick', year: 5, week: 24, tag: '혼자',
      title: '나 말고는 아무도 없는 주',
      text: '독감으로 사흘째 누워 있습니다. 혼자 만드는 게임이라 내가 멈추면 업데이트도 댓글 답장도 같이 멈춥니다. 약속한 업데이트는 모레입니다.',
      choices: [
        { label: '공지를 올리고 쉰다', fx: { hp: 6, fans: -2 }, flag: 'restNotice', note: '업데이트를 일주일 미룸' },
        { label: '누워서 노트북으로 고친다', fx: { hp: -6, fans: 2 } },
        { label: '날짜는 지키고 작게 낸다', fx: { hp: -2, code: -3, fans: 1 } }
      ] },
    { id: 'firstcomment', year: 1, week: 30, tag: '댓글',
      title: '이게 게임이냐는 댓글',
      text: '놀이판에 올린 게임에 "이게 게임이냐"는 댓글이 달렸습니다. 아래에 좋아요가 일곱 개 붙었습니다.',
      choices: [
        { label: '무엇이 아쉬웠는지 묻는다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: { fans: 3, skill: 0.5 }, news: '"처음 10초에 뭘 할지 모르겠다"는 답이 왔습니다. 고칠 곳이 생겼습니다.', flag: 'askedFeedback' },
                { p: 0.4, fx: { fans: -1 }, news: '답은 오지 않았고 좋아요만 하나 늘었습니다.' }] },
        { label: '답하지 않는다', fx: {},
          out: [{ p: 0.7, fx: {}, news: '댓글은 아래로 밀려 내려갔습니다.' }, { p: 0.3, fx: { fans: -2 }, news: '비슷한 댓글이 두 개 더 달렸습니다.' }] },
        { label: '첫 화면부터 다시 만든다', fx: { hp: -5, fans: 2, code: -1 } }
      ] },
    { id: 'nightbug', year: 1, week: 36, tag: '밤샘',
      title: '새벽 두 시의 버그',
      text: '내일 출근인데 새벽 두 시입니다. 버그 하나만 잡으면 새 빌드를 올릴 수 있습니다.',
      choices: [
        { label: '끝까지 잡는다', fx: { hp: -8, code: 3 }, flag: 'nightGrind' },
        { label: '자고 내일 본다', fx: { hp: 2, fans: -1 } },
        { label: 'AI에게 맡기고 잔다', fx: { hp: 1 },
          out: [{ p: 0.5, fx: { code: 2 }, news: '아침에 보니 버그가 깔끔하게 고쳐져 있었습니다.' },
                { p: 0.5, fx: { code: -4 }, news: '아침에 보니 다른 파일 세 개가 함께 바뀌어 있었습니다.' }] }
      ] },
    /* 2년차: 게임잼과 시제품 */
    { id: 'jamKeep', year: 2, week: 12, tag: '게임잼',
      title: '잼에서 만든 게임',
      text: '48시간 게임잼에서 만든 게임의 반응이 좋습니다. 1년째 만들던 고양이 택배 게임은 아직 반쯤입니다.',
      choices: [
        { label: '잼 게임을 키운다', fx: { fans: 3, code: -3 }, flag: 'jamGame', note: '48시간에 급히 짠 코드 위에서 시작함' },
        { label: '하던 게임으로 돌아간다', fx: { hp: -2, code: 2, skill: 1 } },
        { label: '둘 다 끌고 간다', fx: { hp: -6, fans: -1, code: -2 }, note: '두 게임 모두 진도가 느려짐' }
      ] },
    { id: 'license', year: 2, week: 26, tag: '라이선스',
      title: '무료 음악의 조건',
      text: '게임에 넣은 무료 음악의 라이선스를 다시 읽었습니다. "비상업적 이용만 허락"이라고 적혀 있습니다.',
      choices: [
        { label: '지금은 무료니 그대로 둔다', fx: {},
          out: [{ p: 0.5, fx: {}, news: '아직은 아무 일도 없습니다.' },
                { p: 0.5, delay: 24, fx: { fans: -5, coin: -40 }, news: '출시 준비 중에 음악 주인에게 연락이 와 곡을 빼고 사용료를 냈습니다.' }], note: '팔기 시작하면 상업적 이용이 됨' },
        { label: '상업용 음악을 산다', fx: { coin: -15 }, flag: 'cleanMusic', lean: 'rule' },
        { label: '직접 만든다', fx: { hp: -5, skill: 1 }, flag: 'cleanMusic', lean: 'rule' }
      ] },
    { id: 'boss', year: 2, week: 38, tag: '겸업',
      title: '점심시간의 노트북',
      text: '{p:manager}이 점심시간에 게임 화면을 띄운 내 노트북을 봤습니다. "회사 규정에 겸업 신고가 있던데" 하고 지나갑니다.',
      choices: [
        { label: '겸업 신고서를 낸다', fx: { hp: -2, skill: 1 }, flag: 'declared', lean: 'rule',
          out: [{ p: 0.7, fx: {}, news: '회사 일에 지장이 없으면 괜찮다는 답을 받았습니다.' }, { p: 0.3, fx: { hp: -2 }, news: '인사팀 면담을 한 번 더 했습니다. 결과는 허락이었습니다.' }] },
        { label: '말없이 계속한다', fx: { hp: -2, skill: 0.5 }, flag: 'hidden', note: '나중에 출시하면 알려질 수 있음' },
        { label: '회사에서는 손을 뗀다', fx: { hp: -1, skill: -1 } }
      ] },
    /* 3년차: 스토어 페이지와 위시리스트 */
    { id: 'bizreg', year: 3, week: 6, tag: '사업자',
      title: '사업자등록',
      text: '스토어에서 판매 수익을 받으려면 계좌와 세금 정보를 넣어야 합니다. 사업자등록을 먼저 할지 출시 뒤로 미룰지 정해야 합니다.',
      choices: [
        { label: '지금 등록한다', fx: { hp: -3, wish: 120 }, flag: 'bizOK', lean: 'rule', note: '결제 준비 표시가 붙어 위시리스트가 늘어남' },
        { label: '출시 뒤로 미룬다', fx: { hp: 1 }, flag: 'bizLate', note: '첫 정산이 늦어질 수 있음' },
        { label: '세무사에게 묻고 한다', fx: { coin: -10, hp: -1, wish: 120 }, flag: 'bizOK', lean: 'rule' }
      ] },
    { id: 'scopeCut', year: 3, week: 18, tag: '범위',
      title: '스테이지 서른 개',
      text: '계획한 스테이지는 서른 개인데 지금 열두 개입니다. 이 속도면 출시가 1년 넘게 밀립니다.',
      choices: [
        { label: '열두 개로 줄여 낸다', fx: { code: 2, fans: -1 }, flag: 'cut', lean: 'self' },
        { label: '서른 개를 다 만든다', fx: { hp: -6 }, flag: 'bigScope', lean: 'craft',
          out: [{ p: 0.5, fx: { fans: 3 }, news: '새 스테이지 영상에 반응이 좋았습니다.' }, { p: 0.5, fx: { code: -4 }, news: '스테이지가 늘수록 버그도 같이 늘었습니다.' }] },
        { label: '얼리 액세스로 먼저 낸다', fx: { fans: 1 }, flag: 'early', lean: 'people', note: '출시 뒤에도 업데이트 약속을 지켜야 함' }
      ] },
    { id: 'demofest', year: 3, week: 30, tag: '체험판',
      title: '체험판 축제',
      text: '다음 달 플레이포트 신작 체험판 축제 신청이 열렸습니다. 체험판 빌드는 아직 가끔 멈춥니다. 요즘 잠도 하루 네 시간입니다.',
      choices: [
        { label: '무리해서 낸다', fx: { hp: -6 },
          out: [{ p: 0.5, fx: { wish: 400, fans: 2 }, news: '축제 주간에 위시리스트가 크게 늘었습니다.' },
                { p: 0.5, fx: { fans: -4, code: -3 }, news: '체험판이 일부 컴퓨터에서 켜지지 않았습니다. 첫인상이 나빠졌습니다.' }] },
        { label: '다음 회차를 노린다', fx: { hp: 1, code: 2 }, flag: 'waitFest', note: '이번 축제 노출은 놓침' },
        { label: '영상만 올리고 쉰다', fx: { hp: 4, wish: 80 } }
      ] },
    { id: 'copycat', year: 3, week: 40, tag: '모작',
      title: '닮았다는 글',
      text: '커뮤니티에 내 게임이 유명한 퍼즐 게임을 베꼈다는 글이 올라왔습니다. 상자를 미는 규칙이 같다는 이유입니다.',
      choices: [
        { label: '닮은 부분을 고친다', fx: { hp: -5, code: -1, fans: 2 }, flag: 'copyFix' },
        { label: '참고한 게임을 밝힌다', fx: { hp: -1 }, lean: 'rule',
          out: [{ p: 0.6, fx: { fans: 2 }, news: '규칙은 같아도 퍼즐은 다르다는 댓글이 많았습니다.' }, { p: 0.4, fx: { fans: -3 }, news: '인정했다는 말만 퍼졌습니다.' }] },
        { label: '대응하지 않는다', fx: {},
          out: [{ p: 0.5, fx: {}, news: '글은 며칠 뒤 조용해졌습니다.' }, { p: 0.5, delay: 6, fx: { fans: -6 }, news: '그 글이 다른 커뮤니티로 퍼져 스토어 페이지에 같은 댓글이 달렸습니다.' }] }
      ] },
    /* 4년차: 첫 출시 */
    { id: 'artRights', year: 4, week: 4, tag: '그림',
      cond: function (S) { return !!S.flags.freeArt || !!S.flags.paidArt; },
      alt: [{ when: function (S) { return !!S.flags.paidArt; }, text: '출시 소식을 들은 {p:mate}이 "팔 거면 이야기가 좀 다르지 않나" 하고 묻습니다. 3년 전 그림 값을 치르며 쓰는 범위를 한 줄로 적어 둔 종이가 있는데, 게임을 판다는 말은 없습니다.' }],
      title: '판매 게임의 그림',
      text: '출시 소식을 들은 {p:mate}이 "팔 거면 이야기가 좀 다르지 않나" 하고 묻습니다. 3년 전 그림 값은 정하지 않았습니다.',
      choices: [
        { label: '판매 수익을 나눈다', fx: { fans: 1 }, flag: 'shareRev', note: '달마다 통장에서 조금씩 나감', when: function (S) { return !S.flags.paidArt; } },
        { label: '한 번에 값을 치른다', fx: { coin: -60 }, lean: 'rule', when: function (S) { return !S.flags.paidArt; } },
        { label: '그림을 새로 바꾼다', fx: { hp: -6, fans: -3 }, when: function (S) { return !S.flags.paidArt; } },
        { label: '적어 둔 범위대로 쓴다', fx: { fans: 1 }, lean: 'rule', when: function (S) { return !!S.flags.paidArt; } },
        { label: '판매 기념으로 값을 더 치른다', fx: { coin: -25, fans: 3 }, lean: 'people', when: function (S) { return !!S.flags.paidArt; } }
      ] },
    { id: 'rating', year: 4, week: 9, tag: '등급분류',
      title: '등급분류 설문',
      text: '스토어에서 출시하려면 등급분류를 받아야 합니다. 스토어의 자체등급분류 설문에 폭력 표현을 묻는 칸이 있습니다. 고양이가 상자로 적을 밀어 떨어뜨립니다.',
      choices: [
        { label: '꼼꼼히 답한다', fx: { hp: -3 }, flag: 'ratedWell', lean: 'rule' },
        { label: '빨리 답한다', fx: {},
          out: [{ p: 0.7, fx: {}, news: '전체 이용가로 나왔습니다.' }, { p: 0.3, delay: 4, fx: { fans: -3, hp: -3 }, news: '등급이 실제 내용과 다르다는 신고가 들어와 다시 받았습니다.' }] },
        { label: '떨어뜨리는 장면을 뺀다', fx: { hp: -2, fans: -2 } }
      ] },
    { id: 'aiDisclose', year: 4, week: 12, tag: 'AI 사용',
      cond: function (S) { return !!S.flags.aiArt; },
      title: 'AI 사용을 묻는 칸',
      text: '스토어 심사 양식에 생성형 AI로 만든 콘텐츠가 있는지 묻는 칸이 있습니다. 캐릭터 그림은 AI로 만들었습니다.',
      choices: [
        { label: '그대로 밝힌다', fx: { fans: -1, wish: -120 }, flag: 'aiOpen', lean: 'rule', note: 'AI를 쓴 게임은 사지 않는다는 사람도 있음' },
        { label: '밝히지 않는다', fx: {}, flag: 'aiHidden',
          out: [{ p: 0.6, fx: {}, news: '심사는 그대로 넘어갔습니다.' }, { p: 0.4, delay: 16, fx: { fans: -6 }, news: '출시 뒤 그림이 AI로 만든 것 같다는 글이 올라와 해명했습니다.' }] },
        { label: '그림을 사람이 다시 그린다', fx: { coin: -50, hp: -2, fans: 1 } }
      ] },
    { id: 'releaseDate', year: 4, week: 15, tag: '출시일',
      title: '같은 주의 대작',
      text: '출시를 8주 앞두고 같은 주에 큰 회사의 신작이 나온다는 발표가 났습니다. 출시일을 공지한 지 한 달이 지났습니다.',
      choices: [
        { label: '그대로 낸다', fx: { fans: 2 }, flag: 'dateClash', lean: 'rule', note: '판매 수익 −25%' },
        { label: '2주 미룬다', fx: { hp: -3, fans: -2, wish: 150 }, flag: 'dateMove', note: '판매 수익 +5%' },
        { label: '한 주 앞당겨 낸다', fx: { hp: -7, code: -2 }, flag: 'dateEarly', lean: 'self', note: '판매 수익 −5%, 마무리를 서두름' }
      ] },
    { id: 'price', year: 4, week: 19, tag: '가격',
      title: '얼마에 팔까',
      text: '가격을 정할 때입니다. 비슷한 게임은 9,900원에서 19,800원 사이입니다. 스토어 몫은 가격과 상관없이 같은 비율로 떼입니다.',
      choices: [
        { label: '9,900원', fx: { fans: 2, hp: -2 }, flag: 'priceLow', note: '판매 수익 −10% · 사는 사람이 늘어 문의 메일도 늘어남' },
        { label: '15,000원', fx: { fans: 1 }, note: '판매 수익 그대로' },
        { label: '19,800원', fx: { fans: -2 }, flag: 'priceHigh', note: '판매 수익 +10%' }
      ] },
    { id: 'badReview', year: 4, week: 28, tag: '평가',
      title: '쌓이는 낮은 평가',
      text: '출시 한 달, 최근 평가가 "복합적"으로 떨어졌습니다. 대부분 세 번째 스테이지에서 게임이 멈춘다는 내용입니다.',
      choices: [
        { label: '밤새 핫픽스를 낸다', fx: { hp: -6 },
          out: [{ p: 0.6, fx: { fans: 4, code: 2 }, news: '핫픽스 뒤 평가가 다시 올라가기 시작했습니다.' },
                { p: 0.4, fx: { fans: -3, code: -4 }, news: '급하게 올린 핫픽스가 저장 파일을 깨뜨렸습니다.' }] },
        { label: '패치노트로 일정을 알린다', fx: { hp: -2, fans: 1 }, flag: 'patchNotes', spawn: ['bug'] },
        { label: '세일로 분위기를 바꾼다', fx: { fans: -2, coin: 10 } }
      ] },
    { id: 'sideBiz', year: 4, week: 32, tag: '겸업',
      cond: function (S) { return !!S.flags.hidden && !S.path; },
      title: '기사에 나온 이름',
      text: '작은 게임 기사에 내 이름이 나왔습니다. {p:manager}이 기사를 출력해 책상에 올려 두었습니다. 겸업 신고는 하지 않았습니다.',
      choices: [
        { label: '지금 신고하고 사과한다', fx: { hp: -5, fans: 1 }, flag: 'declared', lean: 'rule' },
        { label: '취미라고 말한다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: {}, news: '{p:manager}은 웃고 넘어갔습니다.' }, { p: 0.5, fx: { hp: -5, coin: -30 }, news: '인사팀 면담 뒤 경고를 받고 성과급이 깎였습니다.' }] },
        { label: '인사팀에 먼저 물어본다', fx: { hp: -2 }, lean: 'rule',
          out: [{ p: 0.6, fx: {}, news: '인사팀이 지금 신고하면 서면 주의로 끝난다고 알려 주어 신고서를 냈습니다.' }, { p: 0.4, fx: { hp: -4, coin: -15 }, news: '인사팀이 팀장에게 바로 알려 면담이 길어졌고 성과급이 조금 깎였습니다.' }] }
      ] },
    { id: 'payHold', year: 4, week: 36, tag: '정산',
      cond: function (S) { return !!S.flags.bizLate; },
      title: '멈춘 첫 정산',
      text: '첫 정산일이 지났는데 돈이 들어오지 않았습니다. 세금 정보와 계좌 확인이 끝나지 않아 지급이 보류되었습니다.',
      choices: [
        { label: '서류를 바로 채운다', fx: { hp: -4 },
          out: [{ p: 1, delay: 5, fx: { coin: 40 }, news: '밀렸던 첫 정산금이 이제야 들어왔습니다.' }], note: '5주 뒤 들어옴' },
        { label: '세무사에게 맡긴다', fx: { coin: -15 },
          out: [{ p: 1, delay: 3, fx: { coin: 40 }, news: '밀렸던 첫 정산금이 들어왔습니다.' }], note: '3주 뒤 들어옴' }
      ] },
    /* 5년차: 출시 뒤 */
    { id: 'chargeback', year: 5, week: 6, tag: '정산',
      title: '보류된 정산',
      text: '한 나라에서 결제 취소가 몰려 이번 달 정산이 보류되었다는 메일이 왔습니다. 확인이 끝날 때까지 기다려야 합니다.',
      choices: [
        { label: '판매 기록을 정리해 보낸다', fx: { hp: -4 }, flag: 'keptRecords',
          out: [{ p: 0.7, delay: 6, fx: { coin: 30 }, news: '확인이 끝나 보류된 정산금이 들어왔습니다.' }, { p: 0.3, delay: 6, fx: { coin: 10 }, news: '일부는 부정 결제로 확인되어 빠지고 나머지가 들어왔습니다.' }] },
        { label: '그동안 외주를 받는다', fx: { hp: -5, coin: 35, code: -2 } },
        { label: '스토어 상담에 먼저 문의한다', fx: { hp: -2 }, lean: 'even',
          out: [{ p: 0.5, delay: 4, fx: { coin: 25 }, news: '상담원이 보류 사유를 알려 주었고 서류 없이 확인이 끝나 정산금이 들어왔습니다.' }, { p: 0.5, delay: 8, fx: { coin: 15 }, news: '정해진 답만 반복되어 한참 기다린 뒤 일부만 먼저 들어왔습니다.' }] }
      ] },
    { id: 'incomeTax', year: 5, week: 10, tag: '세금',
      title: '5월 종합소득세',
      text: '판매 수익이 생긴 뒤 처음 맞는 5월입니다. 월급과 판매 수익을 합쳐 종합소득세를 신고해야 합니다.',
      alt: [{ when: function (S) { return !!S.flags.keptRecords; }, text: '판매 수익이 생긴 뒤 처음 맞는 5월입니다. 보류된 정산 때 정리해 둔 판매 기록이 있습니다. 월급과 판매 수익을 합쳐 종합소득세를 신고해야 합니다.' }],
      choices: [
        { label: '직접 신고한다', fx: { hp: -5 }, lean: 'rule', when: function (S) { return !S.flags.keptRecords; },
          out: [{ p: 0.6, fx: { coin: 10 }, news: '경비로 넣을 수 있는 것을 찾아 조금 돌려받았습니다.' }, { p: 0.4, fx: { coin: -20 }, news: '계산을 잘못해 더 낼 세금이 나왔습니다.' }] },
        { label: '세무사에게 맡긴다', fx: { coin: -30 }, flag: 'taxPro', lean: 'rule' },
        { label: '마감까지 미룬다', fx: {},
          out: [{ p: 0.5, fx: { hp: -4 }, news: '마지막 날 밤에 겨우 신고했습니다.' }, { p: 0.5, fx: { coin: -40, hp: -2 }, news: '기한을 넘겨 가산세 안내문이 왔습니다.' }] },
        { label: '정리한 기록으로 신고한다', fx: { hp: -3 }, lean: 'rule', when: function (S) { return !!S.flags.keptRecords; },
          out: [{ p: 0.8, fx: { coin: 10 }, news: '정리해 둔 판매 기록으로 경비를 빠짐없이 넣어 조금 돌려받았습니다.' }, { p: 0.2, fx: {}, news: '기록과 신고서 숫자가 맞아 그대로 끝났습니다.' }] }
      ] },
    { id: 'earlyPromise', year: 5, week: 20, tag: '얼리 액세스',
      cond: function (S) { return !!S.flags.early; },
      title: '약속한 업데이트',
      text: '얼리 액세스로 낼 때 "여름에 새 스테이지 열 개"라고 적었습니다. 지금 다섯 개입니다. 평가에 약속 이야기가 늘고 있습니다.',
      choices: [
        { label: '다섯 개라도 낸다', fx: { hp: -3, fans: -1 } },
        { label: '열 개를 맞춘다', fx: { hp: -9, fans: 3 }, flag: 'promiseKept', lean: 'rule' },
        { label: '일정을 다시 공지한다', fx: { fans: -4 } }
      ] },
    { id: 'publisher', year: 5, week: 26, tag: '퍼블리셔',
      title: '{p:agency}의 제안',
      text: '바람개비 게임즈의 {p:agency}가 다음 게임 계약을 제안합니다. 선급금 3천만 원과 홍보를 맡는 대신 수익의 절반을 나눕니다.',
      choices: [
        { label: '계약한다', fx: { coin: 300, fans: -2 }, flag: 'pub', note: '다음 게임 판매 수익 −40%, 위시리스트 +1500명' },
        { label: '혼자 낸다', fx: { hp: -3, skill: 3, fans: 1 }, flag: 'selfPub', note: '판매 수익을 모두 가짐' },
        { label: '조건을 다시 이야기한다', fx: { hp: -4, skill: 1 },
          out: [{ p: 0.5, fx: { coin: 150 }, flag: 'pub', news: '선급금은 줄이고 수익 배분을 조금 올렸습니다.' }, { p: 0.5, fx: {}, flag: 'selfPub', news: '이야기가 멈췄습니다. {p:agency}는 다음에 보자고 했습니다.' }] }
      ] },
    { id: 'mobilePort', year: 5, week: 36, tag: '이식',
      title: '휴대폰에서도',
      text: '휴대폰으로도 하고 싶다는 평가가 많습니다. 휴대폰판은 화면 조작을 새로 짜야 하고 앱 마켓 심사도 따로 받습니다.',
      choices: [
        { label: '휴대폰판을 만든다', fx: { hp: -6, coin: -10 }, flag: 'mobile',
          out: [{ p: 0.6, delay: 10, fx: { coin: 50, fans: 2 }, news: '휴대폰판이 나와 첫 달 판매 수익이 들어왔습니다.' }, { p: 0.4, delay: 10, fx: { fans: -3 }, news: '작은 화면에서 조작이 불편하다는 평가가 붙었습니다.' }] },
        { label: '컴퓨터판만 다듬는다', fx: { code: 2, fans: -1 } },
        { label: '조작 시안만 영상으로 올려 본다', fx: { hp: -2, coin: -3 }, lean: 'craft',
          out: [{ p: 0.6, fx: { fans: 2, wish: 80 }, news: '시안 영상에 휴대폰으로 하고 싶다는 댓글이 더 붙었습니다.' }, { p: 0.4, fx: { fans: -1 }, news: '시안 조작이 어색하다는 댓글이 먼저 달렸습니다.' }] }
      ] },
    { id: 'burnout', year: 5, week: 40, tag: '번아웃',
      title: '두 달째 새벽',
      text: '두 달째 새벽 두 시에 잡니다. 아침에 노트북을 열면 무엇부터 할지 생각이 나지 않습니다.',
      alt: [
        { when: function (S) { return !!S.flags.restNotice; }, text: '두 달째 새벽 두 시에 잡니다. 독감 때 공지 한 장으로 일주일을 쉬었던 기억이 납니다. 아침에 노트북을 열면 무엇부터 할지 생각이 나지 않습니다.' },
        { when: function (S) { return !!S.flags.nightGrind; }, text: '두 달째 새벽 두 시에 잡니다. 1년차에 새벽 두 시까지 버그를 잡던 때와 같은 시간입니다. 아침에 노트북을 열면 무엇부터 할지 생각이 나지 않습니다.' }
      ],
      choices: [
        { label: '한 달 개발을 멈춘다', fx: { hp: 14, fans: -3 }, note: '업데이트가 한 달 멈춤' },
        { label: '할 일을 반으로 줄인다', fx: { hp: 6, skill: -1 } },
        { label: '그대로 버틴다', fx: { hp: -4, skill: 2, fans: 1 },
          out: [{ p: 0.6, fx: {}, news: '겨울 세일까지 버텼습니다.' }, { p: 0.4, fx: { hp: -10, code: -3 }, news: '결국 몸살이 났고 그 주에 올린 빌드는 오류투성이였습니다.' }] }
      ] },
    /* 6년차: 갈림길 뒤, 두 번째 게임 시작 */
    { id: 'grant', year: 6, week: 12, tag: '지원사업',
      title: '두 곳의 지원사업',
      text: '인디게임 지원사업 공고가 두 곳에서 났습니다. 같은 프로젝트로 여러 기관 지원을 받을 수 없다는 조항이 한 공고에 있습니다.',
      cond: function (S) { return S.path !== 'company'; },
      choices: [
        { label: '두 곳에 같은 기획서를 낸다', fx: { hp: -4 },
          out: [{ p: 0.4, fx: { coin: 120 }, news: '한 곳에 붙었고 다른 곳은 떨어졌습니다.' },
                { p: 0.6, fx: { fans: -2 }, news: '중복 신청으로 확인되어 두 곳 모두에서 반려되었습니다.' }] },
        { label: '한 곳에 제대로 낸다', fx: { hp: -6 }, lean: 'rule',
          out: [{ p: 0.5, fx: { coin: 200 }, flag: 'granted', news: '1단계에 선정되어 개발장려금을 받았습니다.' }, { p: 0.5, fx: { skill: 1 }, news: '1단계에서 떨어졌습니다. 심사평은 꼼꼼했습니다.' }] },
        { label: '이번에는 쉰다', fx: { hp: 2 } }
      ] },
    { id: 'companyTool', year: 6, week: 12, tag: '회사',
      cond: function (S) { return S.path === 'company'; },
      title: '회사의 AI 도구 규칙',
      text: '입사한 게임 회사는 외부 AI 도구에 회사 코드를 붙여 넣지 못하게 합니다. 지금까지 쓰던 방식이 막혔습니다.',
      choices: [
        { label: '규칙대로 회사 도구를 익힌다', fx: { hp: -4, skill: 2, code: 2 }, flag: 'toolRule', lean: 'rule' },
        { label: '작은 코드만 몰래 쓴다', fx: { hp: 1, code: -2 },
          out: [{ p: 0.6, fx: {}, news: '아무도 몰랐습니다.' }, { p: 0.4, fx: { hp: -6, fans: -3 }, news: '보안 점검에 걸려 경위서를 썼습니다.' }] },
        { label: '팀장에게 허용 범위를 묻는다', fx: { hp: -2, code: 1 }, flag: 'toolRule', lean: 'rule' }
      ] },
    { id: 'sequel', year: 6, week: 26, tag: '다음 게임',
      title: '후속작이냐 새 게임이냐',
      text: '첫 게임 플레이어들은 후속작을 기다립니다. 나는 전혀 다른 게임을 만들어 보고 싶습니다.',
      cond: function (S) { return S.path !== 'company'; },
      choices: [
        { label: '후속작을 만든다', fx: { fans: 3, skill: 0.5, code: 3 }, flag: 'sequel' },
        { label: '새 장르에 도전한다', fx: { hp: -4, skill: 3, fans: -2, code: -2 }, flag: 'newGenre' },
        { label: '첫 게임 추가 콘텐츠부터', fx: { hp: -3 },
          out: [{ p: 1, delay: 8, fx: { coin: 40, fans: 2 }, news: '추가 콘텐츠가 나와 판매가 다시 조금 늘었습니다.' }], note: '8주 뒤 판매 수익' }
      ] },
    { id: 'hardKey', year: 6, week: 36, tag: '하드코딩',
      title: '저장소에 올라간 키',
      text: 'AI가 짠 서버 코드에 결제 서버 비밀 키가 그대로 적혀 있었습니다. 그 코드가 공개 저장소에 한 달째 올라가 있습니다.',
      choices: [
        { label: '키를 바꾸고 기록을 지운다', fx: { hp: -6, code: 4 }, lean: 'rule' },
        { label: '저장소만 비공개로 돌린다', fx: { hp: -1 }, flag: 'keepKey',
          out: [{ p: 0.7, fx: {}, news: '별일 없이 지나갔습니다.' }, { p: 0.3, delay: 3, fx: { coin: -60 }, news: '누군가 그 키로 서버를 써서 요금이 청구되었습니다.' }] },
        { label: '결제 서버 쪽에 알려 키를 폐기시킨다', fx: { hp: -3, code: 2 }, lean: 'people',
          out: [{ p: 0.8, fx: {}, news: '결제 서버 쪽에서 키를 폐기하고 새 키를 보내 주었습니다.' }, { p: 0.2, fx: { coin: -10 }, news: '키를 바꾸는 동안 하루 결제가 막혀 환불 문의가 들어왔습니다.' }] }
      ] },
    /* 8년차: 두 번째 게임 출시 */
    { id: 'grantUse', year: 8, week: 6, tag: '지원사업',
      cond: function (S) { return !!S.flags.granted; },
      title: '장려금을 어디에',
      text: '지원사업 장려금이 남았습니다. 사용처는 개발자가 정할 수 있습니다. 출시까지 넉 달입니다.',
      choices: [
        { label: '그림 외주에 쓴다', fx: { fans: 3, code: 1 } },
        { label: '홍보에 쓴다', fx: { wish: 800 } },
        { label: '반씩 나눈다', fx: { fans: 1, wish: 350 } }
      ] },
    { id: 'crunch', year: 8, week: 14, tag: '마감',
      title: '출시 전 마지막 한 달',
      text: '출시 한 달 전, 할 일 목록이 쉰 개 남았습니다. 이대로면 매일 밤 열두 시까지 해야 합니다.',
      alt: [{ when: function (S) { return !!S.flags.pub; }, text: '출시 한 달 전, 할 일 목록이 쉰 개 남았습니다. 퍼블리셔 일정표에 출시일이 적혀 있어 날짜를 옮기기 어렵습니다.' }],
      choices: [
        { label: '밤까지 다 한다', fx: { hp: -10, code: 2, fans: 2 }, flag: 'crunched' },
        { label: '목록을 반으로 자른다', fx: { hp: -2, fans: -1 } },
        { label: '출시를 한 달 미룬다', fx: { hp: 2, fans: -3, coin: -20 }, when: function (S) { return !S.flags.pub; } }
      ] },
    { id: 'translate', year: 8, week: 30, tag: '평가',
      title: '번역 때문에 내려간 별점',
      text: '해외 플레이어들이 기계 번역이 엉망이라며 낮은 평가를 연달아 남겼습니다. 영어권 판매가 절반입니다.',
      alt: [{ when: function (S) { return !!S.flags.crunched; }, text: '해외 플레이어들이 기계 번역이 엉망이라며 낮은 평가를 연달아 남겼습니다. 출시 전 마지막 한 달에 번역은 점검하지 못했습니다. 영어권 판매가 절반입니다.' }],
      choices: [
        { label: '번역가에게 맡긴다', fx: { coin: -40, fans: 4 }, flag: 'hasTranslator' },
        { label: 'AI 번역을 손으로 고친다', fx: { hp: -6, fans: 2 } },
        { label: '패치노트로 사과만 한다', fx: { fans: -2 } }
      ] },
    { id: 'hireFriend', year: 8, week: 36, tag: '동료',
      cond: function (S) { return S.path !== 'company'; },
      title: '{p:mate}의 퇴사',
      text: '{p:mate}이 회사를 그만둔다며 같이 일하고 싶다고 합니다. 그림이 늘 모자랐습니다. 월급을 줄 수 있을지가 문제입니다.',
      choices: [
        { label: '함께 일하자고 한다', fx: { fans: 2, hp: -2 }, flag: 'hiredDohyun', note: '달마다 통장에서 인건비가 나감' },
        { label: '외주로 일을 맡긴다', fx: { coin: -20, fans: 1 } },
        { label: '지금은 어렵다고 한다', fx: { hp: 1, fans: -1 } }
      ] },
    /* 10년차 */
    { id: 'console', year: 10, week: 12, tag: '이식',
      title: '콘솔 이식 제안',
      text: '콘솔 이식 전문 회사가 첫 게임을 콘솔로 옮기자고 합니다. 콘솔판은 등급분류를 다시 받아야 하고 비용 일부를 내가 냅니다.',
      choices: [
        { label: '이식한다', fx: { coin: -80, hp: -4, skill: 1 }, flag: 'consolePort',
          out: [{ p: 0.6, delay: 20, fx: { coin: 180, fans: 3 }, news: '콘솔판이 나와 판매 수익이 들어왔습니다.' }, { p: 0.4, delay: 20, fx: { coin: 40 }, news: '콘솔판은 조용히 팔렸습니다. 비용을 겨우 넘겼습니다.' }], note: '20주 뒤 판매 수익' },
        { label: '수익 배분으로만 한다', fx: { hp: -1 },
          out: [{ p: 0.5, delay: 20, fx: { coin: 60 }, news: '이식 회사가 콘솔판을 내고 배분 몫을 보내왔습니다.' }, { p: 0.5, fx: {}, news: '이식 회사가 비용 분담 없이는 어렵다고 했습니다.' }] },
        { label: '하지 않는다', fx: { code: 1 } }
      ] },
    { id: 'aiPolicy', year: 10, week: 28, tag: 'AI 사용',
      title: 'AI로 만들었냐는 질문',
      text: '커뮤니티에 "이 게임 코드도 AI가 짰냐"는 글이 올라왔습니다. 플레이어들 사이에 의견이 갈립니다.',
      choices: [
        { label: '쓰는 방식을 글로 밝힌다', fx: { hp: -3 }, flag: 'aiOpen', lean: 'rule', lean: 'rule',
          out: [{ p: 0.7, fx: { fans: 3 }, news: '어떻게 쓰는지 알게 되어 좋았다는 댓글이 많았습니다.' }, { p: 0.3, fx: { fans: -3 }, news: 'AI를 썼다는 말만 잘려 퍼졌습니다.' }] },
        { label: '답하지 않는다', fx: {},
          out: [{ p: 0.6, fx: {}, news: '논쟁은 며칠 뒤 가라앉았습니다.' }, { p: 0.4, fx: { fans: -4 }, news: '답이 없다는 것이 다시 이야깃거리가 되었습니다.' }] },
        { label: '다음 게임 소개에 함께 적겠다고 한다', fx: { hp: -1 }, lean: 'even',
          out: [{ p: 0.5, fx: { fans: 1 }, news: '다음 소개 글에서 답하겠다고 하자 기다려 보겠다는 댓글이 달렸습니다.' }, { p: 0.5, fx: { fans: -2 }, news: '지금 답이 없다며 불만 글이 하나 더 올라왔습니다.' }] }
      ] },
    { id: 'buyout', year: 10, week: 38, tag: '인수',
      title: 'IP를 사겠다는 회사',
      text: '큰 게임 회사가 첫 게임의 IP를 사겠다고 합니다. 금액은 지금까지 판매 수익을 다 합친 만큼입니다. 팔면 캐릭터를 더는 쓸 수 없습니다.',
      cond: function (S) { return S.path !== 'company'; },
      choices: [
        { label: '판다', fx: { coin: 400, fans: -4 }, flag: 'soldIP' },
        { label: '팔지 않는다', fx: { fans: 2 }, flag: 'keptIP' },
        { label: '쓰는 권리만 빌려준다', fx: { hp: -4 },
          out: [{ p: 0.5, fx: { coin: 150 }, news: '사용료를 받고 캐릭터는 지켰습니다.' }, { p: 0.5, fx: {}, news: '회사는 완전한 인수만 원한다며 물러났습니다.' }] }
      ] },
    /* 12년차 */
    { id: 'serverEnd', year: 12, week: 10, tag: '서버',
      title: '첫 게임의 순위표 서버',
      text: '첫 게임의 온라인 순위표 서버 비용이 판매 수익보다 많아졌습니다. 아직 하루 쉰 명이 들어옵니다.',
      alt: [{ when: function (S) { return !!S.flags.consolePort; }, text: '첫 게임의 온라인 순위표 서버 비용이 판매 수익보다 많아졌습니다. 콘솔판도 같은 서버를 씁니다. 아직 하루 쉰 명이 들어옵니다.' }],
      choices: [
        { label: '서버를 계속 켠다', fx: { coin: -30, fans: 2 } },
        { label: '순위표를 내리고 공지한다', fx: { fans: -2, hp: -1 } },
        { label: '오프라인 순위표로 바꾼다', fx: { hp: -6, code: 4 } }
      ] },
    { id: 'lecture', year: 12, week: 26, tag: '강의',
      title: '바이브 코딩 강의 요청',
      text: '한 대학에서 AI로 게임을 만드는 법을 한 학기 강의해 달라고 합니다. 두 번째 게임 업데이트가 한창입니다.',
      choices: [
        { label: '맡는다', fx: { hp: -6, coin: 60, fans: 2, code: -3 }, flag: 'taught' },
        { label: '특강 한 번만 한다', fx: { hp: -2, coin: 10, fans: 1, code: -1 } },
        { label: '거절한다', fx: { code: 1 } }
      ] },
    { id: 'nextTen', year: 12, week: 38, tag: '앞날',
      title: '다음 게임',
      text: '12년 동안 쓴 프로젝트 폴더가 수백 개입니다. 다음 게임 기획 문서를 열었습니다. 첫 줄을 아직 못 썼습니다.',
      alt: [{ when: function (S) { return !!S.flags.soldIP; }, text: '12년 동안 쓴 프로젝트 폴더가 수백 개입니다. 고양이 게임은 팔았고 폴더만 남았습니다. 다음 게임 기획 문서를 열었습니다. 첫 줄을 아직 못 썼습니다.' }],
      choices: [
        { label: '작은 게임부터 다시', fx: { hp: 3, skill: 1 } },
        { label: '가장 큰 게임을 기획한다', fx: { hp: -4, skill: 3 } },
        { label: '한 해 쉬기로 한다', fx: { hp: 8, fans: -1 } },
        { label: '수강생 질문에서 시작한다', fx: { hp: 1, skill: 2, fans: 1 }, when: function (S) { return !!S.flags.taught; } }
      ] },
    { id: 'aiPlan', year: 2, week: 30, tag: 'AI 도구',
      title: '바닥난 무료 사용량',
      text: '코다 무료 사용량이 이번 달 열흘 만에 바닥났습니다. 윗 요금제는 한 달에 3만 원입니다. 다른 무료 도구도 있습니다.',
      choices: [
        { label: '윗 요금제로 올린다', fx: { coin: -30, hp: 1, skill: 1 } },
        { label: '남은 달은 손으로 짠다', fx: { hp: -4, skill: 2.5 }, flag: 'handCode' },
        { label: '다른 무료 도구로 옮긴다', fx: { hp: -3, code: -2, skill: 0.5 } }
      ] },
    { id: 'oldCode', year: 10, week: 6, tag: '리팩터링',
      title: '8년 된 코드',
      text: '첫 게임에 새 언어를 넣어 달라는 요청이 많습니다. 8년 전 코드를 열어 보니 글자가 화면 곳곳에 하드코딩되어 있습니다.',
      choices: [
        { label: '글자를 한곳으로 모아 정리한다', fx: { hp: -6, code: 5, fans: 2, skill: 1 }, flag: 'cleanedStrings' },
        { label: 'AI에게 한 번에 바꾸게 한다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { fans: 2 }, news: '새 언어판이 하루 만에 나왔습니다.' }, { p: 0.5, fx: { fans: -2, code: -3 }, news: '바꾼 글자 몇 개가 화면 밖으로 넘쳤다는 제보가 왔습니다.' }] },
        { label: '새 언어는 넣지 않는다', fx: { fans: -2 } }
      ] },
    { id: 'openSource', year: 12, week: 44, tag: '공개',
      title: '첫 게임의 소스 코드',
      text: '첫 게임 소스 코드를 공개해 달라는 요청이 왔습니다. 배우는 사람에게 도움이 된다고 합니다. 코드 곳곳에 1년차 때 남긴 주석이 있습니다.',
      alt: [{ when: function (S) { return !!S.flags.cleanedStrings; }, text: '첫 게임 소스 코드를 공개해 달라는 요청이 왔습니다. 화면 글자를 한곳으로 모아 둔 뒤라 읽기 쉬운 편입니다. 코드 곳곳에 1년차 때 남긴 주석이 있습니다.' }],
      choices: [
        { label: '정리해서 공개한다', fx: { hp: -5, fans: 4, code: 4 } },
        { label: '그대로 공개한다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { fans: 3 }, news: '주석까지 재미있다는 반응이 많았습니다.' }, { p: 0.4, fx: { fans: -1 }, news: '코드가 엉망이라는 말이 먼저 퍼졌습니다.' }] },
        { label: '공개하지 않는다', fx: { hp: 1 } }
      ] },
    /* 앞 선택이 돌아오는 것(여러 해) */
    { id: 'blackboxBack', year: 3, week: 26, tag: '바이브 코딩',
      cond: function (S) { return !!S.flags.blackbox; },
      title: '2년 전의 충돌 코드',
      text: '상자를 두 개 겹쳐 밀면 고양이가 벽을 뚫습니다. 원인은 1년차에 그대로 둔 충돌 처리 코드입니다. 아직도 어떻게 도는지 모릅니다.',
      choices: [
        { label: '처음부터 다시 짠다', fx: { hp: -7, code: 5, skill: 2 }, flag: 'coreRewritten' },
        { label: 'AI에게 고치라고만 한다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { code: 1 }, news: '고쳐졌습니다. 이번에도 이유는 모릅니다.' }, { p: 0.5, fx: { code: -4, fans: -2 }, news: '고친 뒤 상자가 바닥에 빠지기 시작했습니다.' }] },
        { label: '겹쳐 밀기를 막는다', fx: { fans: -2, code: 1 } }
      ] },
    { id: 'jamBack', year: 3, week: 10, tag: '게임잼',
      cond: function (S) { return !!S.flags.jamGame; },
      title: '48시간짜리 뼈대',
      text: '잼에서 시작한 게임이 커지면서 48시간 동안 급히 짠 코드가 발목을 잡습니다. 새 기능 하나 붙일 때마다 두 군데가 깨집니다.',
      choices: [
        { label: '리팩터링에 한 달 쓴다', fx: { hp: -6, code: 6 }, flag: 'jamClean', note: '한 달 동안 새 기능은 없음' },
        { label: '그대로 쌓아 올린다', fx: { fans: 1, code: -4 } },
        { label: '깨지는 두 군데만 새로 짠다', fx: { hp: -3, code: 2 }, lean: 'craft',
          out: [{ p: 0.6, fx: { code: 2 }, news: '두 군데를 새로 짜자 새 기능을 붙일 때 깨지는 곳이 하나로 줄었습니다.' }, { p: 0.4, fx: { code: -1 }, news: '고친 곳 옆의 다른 코드가 같이 깨졌습니다.' }] }
      ] },
    { id: 'keyBack', year: 8, week: 22, tag: '하드코딩',
      cond: function (S) { return !!S.flags.keepKey; },
      title: '옛 저장소를 본 사람',
      text: '보안 연구자라는 사람이 2년 전 공개 저장소에 있던 키가 아직 살아 있다고 메일을 보냈습니다.',
      choices: [
        { label: '고맙다고 하고 바로 바꾼다', fx: { hp: -4, code: 3, fans: 1 }, lean: 'rule' },
        { label: '나중에 바꾼다', fx: {},
          out: [{ p: 0.5, fx: {}, news: '다행히 아무 일도 없었습니다.' }, { p: 0.5, delay: 2, fx: { coin: -80, fans: -3 }, news: '그 키로 결제 서버가 쓰여 요금이 나오고 공지를 올렸습니다.' }] }
      ] }
  ];

  /* ---------- 용어 도감(창 글에 낱말이 나오면 모임. 뜻은 한두 줄, 일반적으로 통하는 것만) ---------- */
  D.TERMS = [
    { id: 'vibe', name: '바이브 코딩', text: '만들고 싶은 것을 말로 설명하면 AI가 코드를 써 주고, 사람은 돌려 보며 다시 지시하는 방식입니다.' },
    { id: 'prompt', name: '지시문', match: ['프롬프트'], text: 'AI에게 보내는 요청 글입니다. 무엇을, 어떤 조건으로, 어떤 모양으로 원하는지 적을수록 결과가 가까워집니다.' },
    { id: 'build', name: '빌드', text: '코드와 그림·소리를 묶어 실행할 수 있게 만든 결과물입니다. 새 빌드를 낸다는 말은 고친 판을 내놓는다는 뜻입니다.' },
    { id: 'bug', name: '버그', text: '프로그램이 만든 사람의 뜻과 다르게 움직이는 잘못입니다. 찾아 고치는 일을 디버깅이라고 합니다.' },
    { id: 'refactor', name: '리팩터링', text: '겉으로 하는 일은 그대로 두고 코드의 짜임을 정리하는 일입니다. 다음에 고치고 더하기 쉬워집니다.' },
    { id: 'hardcode', name: '하드코딩', text: '바뀔 수 있는 값이나 비밀번호, 키를 코드 안에 그대로 적어 넣는 것입니다. 코드가 공개되면 그 값도 함께 드러납니다.' },
    { id: 'hotfix', name: '핫픽스', text: '급한 오류를 바로잡으려고 서둘러 내는 작은 수정판입니다.' },
    { id: 'patchnote', name: '패치노트', text: '새 판에서 무엇을 고치고 더했는지 플레이어에게 알리는 글입니다.' },
    { id: 'jam', name: '게임잼', text: '정해진 주제로 짧은 시간(보통 하루에서 사흘) 안에 게임을 만드는 행사입니다.' },
    { id: 'proto', name: '시제품', match: ['프로토타입'], text: '핵심 재미가 있는지 확인하려고 거칠게 만든 판입니다.' },
    { id: 'wish', name: '위시리스트', text: '스토어에서 출시 전 게임을 찜해 두는 목록입니다. 출시하면 찜한 사람에게 알림이 갑니다.' },
    { id: 'store', name: '스토어 페이지', match: ['출시 예정 페이지'], text: '스토어에서 게임 소개, 스크린샷, 예고편, 가격이 보이는 화면입니다. 출시 전에 먼저 열어 위시리스트를 모읍니다.' },
    { id: 'demo', name: '체험판', text: '게임 앞부분을 무료로 먼저 해 보게 내놓는 판입니다. 스토어마다 체험판을 모아 보여 주는 축제를 엽니다.' },
    { id: 'early', name: '얼리 액세스', text: '다 만들기 전에 먼저 팔고, 산 사람들의 의견을 받으며 계속 만들어 가는 판매 방식입니다.' },
    { id: 'rating', name: '등급분류', text: '게임을 이용할 수 있는 나이를 정하는 제도입니다. 한국에서는 전체, 12세, 15세, 청소년이용불가로 나눕니다.' },
    { id: 'selfrating', name: '자체등급분류', text: '정해진 요건을 갖춘 스토어 사업자가 직접 게임 등급을 매기는 제도입니다. 개발자는 보통 스토어의 설문에 답해 등급을 받습니다.' },
    { id: 'license', name: '라이선스', text: '남이 만든 그림·소리·코드를 쓸 때 지켜야 하는 허락 조건입니다. 무료여도 상업적 이용은 막아 둔 경우가 있습니다.' },
    { id: 'asset', name: '에셋', text: '게임에 들어가는 그림, 소리, 3D 모델 같은 재료입니다.' },
    { id: 'publisher', name: '퍼블리셔', text: '게임의 홍보, 출시, 번역 같은 일을 맡고 수익을 나누는 회사입니다. 개발비 일부를 먼저 주기도 합니다.' },
    { id: 'advance', name: '선급금', text: '나중에 생길 수익을 미리 당겨 주는 돈입니다. 보통 판매 수익에서 먼저 갚은 뒤 나머지를 나눕니다.' },
    { id: 'ip', name: 'IP', text: '게임의 이름, 캐릭터, 세계관 같은 지식재산입니다. IP를 팔면 그 캐릭터로 새 게임을 만들 권리도 넘어갑니다.' },
    { id: 'biz', name: '사업자등록', text: '사업을 시작했다고 세무서에 알리는 일입니다. 판매 수익을 받고 세금을 신고할 때 필요합니다.' },
    { id: 'tax', name: '종합소득세', text: '한 해 동안 번 소득을 다음 해 5월에 신고하고 내는 세금입니다. 월급 말고 다른 소득이 있으면 합쳐서 신고합니다.' },
    { id: 'local', name: '지역가입자', text: '직장에 속하지 않은 사람이 건강보험에 드는 방식입니다. 회사가 나눠 내 주던 몫 없이 모두 본인이 냅니다.' },
    { id: 'burnout', name: '번아웃', text: '오래 무리한 끝에 몸과 마음이 지쳐 일할 힘이 나지 않는 상태입니다.' },
    { id: 'side', name: '겸업', text: '회사에 다니면서 다른 일로 돈을 버는 것입니다. 회사마다 취업 규칙에 신고나 허락 절차를 두기도 합니다.' },
    { id: 'grant', name: '지원사업', text: '정부나 공공기관이 개발비 일부를 주는 사업입니다. 공고에 적힌 자격, 사용처, 중복 지원 조건을 지켜야 합니다.' },
    { id: 'port', name: '이식', text: '이미 만든 게임을 다른 기기(콘솔, 휴대폰 등)에서 돌아가게 옮기는 일입니다.' }
  ];

  /* ---------- 연차 사건 ---------- */
  D.EVENTS = [
    { id: 'firstNight', year: 1, week: 3, text: '퇴근길 지하철에서 코다 사용법 영상을 두 편 봤습니다. 집에 오자마자 노트북을 엽니다.', fx: { hp: -3 }, spawn: ['make'] },
    { id: 'firstPlays', year: 1, week: 8, text: '놀이판에 올린 게임을 열두 명이 해 봤습니다. 평균 플레이 시간은 2분입니다.', fx: {}, spawn: ['reply'] },
    { id: 'storeFee', year: 3, week: 3, text: '플레이포트 개발자 등록을 마쳤습니다. 제품 등록비 100달러를 냈습니다.', fx: { coin: -14 }, spawn: ['paper', 'post'] },
    { id: 'firstMonth', year: 5, week: 3, text: '출시 반년, 판매 수익 보고서를 처음부터 끝까지 읽어 봤습니다. 환불 비율도 적혀 있습니다.', fx: {}, spawn: ['paper', 'reply'] },
    { id: 'secondStart', year: 8, week: 3, text: '두 번째 게임 「별빛 정비소」의 출시 예정 페이지를 열었습니다. 첫 게임 플레이어 몇 명이 바로 찜했습니다.', fx: {}, spawn: ['post', 'make'] },
    /* 앞 선택이 돌아오는 소식(읽기 창) */
    { id: 'soundProBack', year: 5, week: 3, echo: true, cond: function (S) { return !!S.flags.soundPro; }, title: '작곡가의 메일', text: '3년 전 외주를 맡겼던 작곡가가 업데이트에 쓰라며 짧은 곡을 하나 더 보내 왔습니다.', fx: { fans: 2 } },
    { id: 'cleanMusicBack', year: 4, week: 7, echo: true, cond: function (S) { return !!S.flags.cleanMusic; }, title: '음악 출처 서류', text: '심사에서 음악 출처 서류를 요구했습니다. 산 곡의 영수증이나 직접 만든 곡의 작업 기록이 있어 바로 넘어갔습니다.', fx: { hp: 2 } },
    { id: 'waitFestBack', year: 4, week: 11, echo: true, cond: function (S) { return !!S.flags.waitFest; }, title: '체험판 축제 신청', text: '지난 축제를 넘기며 다듬어 둔 체험판으로 이번 신청을 냈습니다. 바로 선정되었습니다.', fx: { wish: 200 } },
    { id: 'coreFixBack', year: 3, week: 44, echo: true, cond: function (S) { return !!S.flags.coreRewritten || !!S.flags.jamClean; }, title: '체험판 점검', text: '충돌 처리와 뼈대를 다시 짜 둔 덕에 점검에서 막힌 곳이 없었습니다.', fx: { code: 2 } },
    { id: 'handCodeBack', year: 3, week: 8, echo: true, cond: function (S) { return !!S.flags.handCode; }, title: '손으로 짠 코드', text: '손으로 짠 코드가 쌓이니 AI가 낸 오류가 눈에 먼저 들어옵니다.', fx: { code: 2 } },
    { id: 'declaredBack', year: 4, week: 33, echo: true, cond: function (S) { return !!S.flags.declared && !S.flags.hidden; }, title: '겸업 신고 기록', text: '게임 출시 소식을 들은 팀장이 신고서 사본을 확인하고는 잘 되고 있느냐고만 물었습니다.', fx: { hp: 2, fans: 1 } },
    { id: 'bizOKBack', year: 4, week: 37, echo: true, cond: function (S) { return !!S.flags.bizOK; }, title: '첫 정산', text: '등록 서류를 미리 낸 덕에 첫 정산금이 제날짜에 들어왔습니다.', fx: { coin: 15 } },
    { id: 'patchTrustBack', year: 5, week: 4, echo: true, cond: function (S) { return !!S.flags.patchNotes; }, title: '환불 문의', text: '패치노트를 꾸준히 올려 온 덕에 환불 문의에 링크 하나로 답했습니다.', fx: { hp: 1, fans: 2 } },
    { id: 'taxProBack', year: 6, week: 11, echo: true, cond: function (S) { return !!S.flags.taxPro; }, title: '두 번째 5월', text: '세무사가 지난해 자료를 이어 받아 신고를 하루 만에 끝냈습니다.', fx: { hp: 3 } },
    { id: 'selfPubBack', year: 8, week: 5, echo: true, cond: function (S) { return !!S.flags.selfPub; }, title: '출시일을 내가 정한다', text: '퍼블리셔 일정표가 없어 두 번째 게임의 출시일과 가격을 내가 정했습니다.', fx: { hp: 2, skill: 1 } },
    { id: 'promiseKeptBack', year: 8, week: 4, echo: true, cond: function (S) { return !!S.flags.promiseKept; }, title: '약속을 지킨 개발자', text: '얼리 액세스 약속을 지킨 개발자라는 말이 두 번째 게임 페이지 댓글에 달렸습니다.', fx: { wish: 200, fans: 1 } },
    { id: 'sequelBack', year: 8, week: 10, echo: true, cond: function (S) { return !!S.flags.sequel; }, title: '후속작을 기다린 사람들', text: '첫 게임 플레이어들이 두 번째 게임 페이지를 바로 찜했습니다.', fx: { wish: 300 } },
    { id: 'editSelfBack', year: 8, week: 7, echo: true, cond: function (S) { return !!S.flags.editSelf; }, title: '출시 영상', text: '4년 전에 배운 편집으로 두 번째 게임 영상을 직접 짧게 끝냈습니다.', fx: { wish: 150, hp: 1 } },
    { id: 'ratedWellBack', year: 8, week: 8, echo: true, cond: function (S) { return !!S.flags.ratedWell; }, title: '등급분류 설문', text: '첫 게임 때 정리해 둔 답안이 있어 두 번째 게임 설문을 반나절에 끝냈습니다.', fx: { hp: 3 } },
    { id: 'newGenreBack', year: 10, week: 7, echo: true, cond: function (S) { return !!S.flags.newGenre; }, title: '새 장르의 기억', text: '새 장르 시제품에서 배운 조작 방식이 이번 업데이트에 들어갔습니다.', fx: { skill: 1, fans: 1 } },
    { id: 'toolRuleBack', year: 10, week: 8, echo: true, cond: function (S) { return !!S.flags.toolRule && S.path === 'company'; }, title: '보안 점검', text: '회사 도구 규칙을 처음부터 지켜 온 덕에 올해 보안 점검이 조용히 끝났습니다.', fx: { hp: 2 } },
    { id: 'translatorBack', year: 10, week: 14, echo: true, cond: function (S) { return !!S.flags.hasTranslator; }, title: '번역가의 제안', text: '번역가가 새 언어판 문구 점검도 맡겠다고 해 준비가 빨라졌습니다.', fx: { hp: 2 } },
    { id: 'keptIPBack', year: 12, week: 6, echo: true, cond: function (S) { return !!S.flags.keptIP; }, title: '캐릭터 굿즈 문의', text: '캐릭터를 팔지 않은 덕에 굿즈를 만들고 싶다는 문의가 왔습니다.', fx: { coin: 30, fans: 1 } },
    { id: 'awardMail', year: 12, week: 42, echo: true, cond: function (S) { return !!S.flags.awarded; }, title: '수상 소식', text: '수상 소식을 본 사람들이 첫 게임을 다시 찾아와 평가를 남기기 시작했습니다.', fx: { fans: 2 } }
  ];

  /* ---------- 6년차 갈림길 ---------- */
  D.FORK = {
    year: 6,
    paths: [
      { id: 'solo', name: '혼자 계속하는 길', icon: 'star',
        gain: '회사를 그만두고 혼자 게임을 만듭니다. 판매 수익을 모두 내가 가집니다.',
        eff: '개발력 쌓임 +30%, 코드 상태 쌓임 +20%, 플레이어 반응 쌓임 +10%, 판매 수익 +30%, 월급 대신 작은 외주 수입',
        risk: '월급이 없고 생활비는 판매 수익과 통장에서 나갑니다. 모든 일을 혼자 합니다.',
        mod: { skillRate: 1.3, codeRate: 1.2, fansRate: 1.1, salesMul: 1.3, salary: 70 },
        events: [
          { id: 'solo_quiet', year: 8, week: 32, text: '두 번째 게임 출시 뒤 두 달 동안 아무와도 일 이야기를 하지 않았습니다. 디스코드에 개발 일지를 다시 올리기 시작합니다.',
            out: [{ p: 0.6, fx: { fans: 3, hp: 2 }, news: '오래 기다렸다는 댓글이 줄줄이 달렸습니다.' }, { p: 0.4, fx: { hp: -3 }, news: '반응은 조용했습니다. 그래도 매주 올리기로 했습니다.' }] },
          { id: 'solo_fest', year: 12, week: 14, text: '인디 게임 행사 본선에 혼자 만든 게임이 올랐습니다. 부스를 지킬 사람도 나 혼자입니다.',
            out: [{ p: 0.6, fx: { fans: 4, wish: 300 }, news: '부스 앞 줄이 끊기지 않았습니다.', flag: 'awarded' }, { p: 0.4, fx: { hp: -6, fans: 1 }, news: '이틀 동안 쉬지 못하고 시연을 했습니다.' }] },
          { id: 'solo_mail', year: 12, week: 34, text: '첫 게임을 열 번 깼다는 플레이어가 긴 메일을 보냈습니다. 다음 게임도 꼭 사겠다고 합니다.',
            out: [{ p: 1, fx: { fans: 3, hp: 3 }, news: '메일을 출력해 모니터 옆에 붙였습니다.' }] }
        ],
        ending: '12년차 겨울에도 작업실 책상에서 혼자 게임을 만듭니다. 코다에게 지시하는 일과 코드를 직접 고치는 일을 함께 합니다.' },
      { id: 'studio', name: '작은 팀을 꾸리는 길', icon: 'team',
        gain: '친구와 몇 사람을 모아 작은 스튜디오를 차립니다. 지원사업과 퍼블리셔 계약을 노립니다.',
        eff: '판매 수익 +60%, 플레이어 반응 쌓임 +20%, 생활비에 팀 인건비가 더해짐',
        risk: '달마다 팀원 월급이 나가고 서류 일이 늘어납니다. 게임이 늦어지면 통장이 먼저 흔들립니다.',
        need: { text: '통장 600만 원', coin: 600 },
        mod: { salesMul: 1.6, fansRate: 1.2, paper: 1.4, pitch: 1.3, salary: 160, fixedAdd: 120 },
        events: [
          { id: 'studio_pay', year: 8, week: 28, text: '출시가 한 달 밀리면서 팀원 월급날이 판매 수익보다 먼저 옵니다.',
            out: [{ p: 0.6, fx: { coin: -60, hp: -3 }, news: '통장에서 월급을 내고 출시 일정을 다시 짰습니다.' }, { p: 0.4, fx: { coin: 40, fans: 1 }, news: '퍼블리셔 담당자가 마일스톤 하나를 앞당겨 정산해 주었습니다.' }] },
          { id: 'studio_split', year: 12, week: 16, text: '팀원 하나가 다음 게임 방향을 두고 크게 반대합니다. 회의가 세 시간째입니다.',
            out: [{ p: 0.6, fx: { skill: 2, fans: 2 }, news: '두 사람 안을 섞은 시제품을 일주일 안에 만들어 보기로 했습니다.' }, { p: 0.4, fx: { hp: -6 }, news: '그 팀원이 다음 달에 팀을 떠났습니다.' }] },
          { id: 'studio_award', year: 12, week: 36, text: '스튜디오 게임이 인디 게임 시상식 후보에 올랐습니다. 팀원 넷이 같은 티셔츠를 맞췄습니다.',
            out: [{ p: 0.5, fx: { fans: 5 }, news: '상을 받았습니다. 무대에서 팀원 이름을 한 명씩 불렀습니다.', flag: 'awarded' }, { p: 0.5, fx: { fans: 2 }, news: '상은 못 받았지만 뒤풀이에서 퍼블리셔 세 곳과 명함을 바꿨습니다.' }] }
        ],
        ending: '12년차 겨울, 작은 사무실 문에 스튜디오 이름이 붙어 있습니다. 팀원들이 각자 빌드를 올리고 나는 일정과 통장을 관리합니다.' },
      { id: 'company', name: '게임 회사에 들어가는 길', icon: 'board',
        gain: '출시 경험을 들고 게임 회사 개발자로 들어갑니다. 월급이 다시 들어옵니다.',
        eff: '월급이 늘고 코드 상태 쌓임 +15%, 내 게임 판매 수익은 줄어듦',
        risk: '회사 일정과 규칙을 따라야 하고 내 게임을 만들 시간은 주말뿐입니다.',
        need: { text: '개발력 3단계', skillStage: 3 },
        mod: { codeRate: 1.15, salesMul: 0.4, salary: 300, post: 0.75, paper: 0.75 },
        events: [
          { id: 'co_review', year: 8, week: 33, text: '회사에서 처음 코드 리뷰를 받았습니다. 내 코드에 질문이 스무 개 달렸습니다.',
            out: [{ p: 0.6, fx: { skill: 3, code: 3 }, news: '질문에 답하다 보니 혼자 할 때 몰랐던 습관이 보였습니다.' }, { p: 0.4, fx: { hp: -5 }, news: '하루 종일 답만 달았습니다.' }] },
          { id: 'co_crunch', year: 12, week: 15, text: '회사 게임 업데이트를 앞두고 팀 전체가 두 주째 야근입니다.',
            out: [{ p: 0.5, fx: { hp: -6, coin: 30 }, news: '업데이트가 무사히 나갔고 성과급이 나왔습니다.' }, { p: 0.5, fx: { hp: -8 }, news: '일정이 다시 밀렸습니다.' }] },
          { id: 'co_side', year: 12, week: 33, text: '주말에 만든 작은 게임을 회사 사람들이 해 보고 사내 공모에 내 보라고 합니다.',
            out: [{ p: 0.6, fx: { fans: 4, skill: 2 }, news: '사내 공모에서 뽑혀 정식 기획으로 올라갔습니다.', flag: 'awarded' }, { p: 0.4, fx: { fans: 1 }, news: '공모에서는 떨어졌지만 같이 해 보자는 동료가 생겼습니다.' }] }
        ],
        ending: '12년차 겨울, 회사 개발실에 내 자리가 있습니다. 주말에는 자취방 책상에서 작은 게임을 따로 만듭니다.' }
    ]
  };

  /* ---------- 바닥에 닿으면 오는 면담(한 해에 한 번씩) ---------- */
  D.LOW = [
    { res: 'code', below: 20, title: '쌓인 버그 목록',
      text: '버그 목록이 마흔 줄을 넘었습니다. 하나를 고치면 다른 하나가 깨집니다. 개발자 모임 선배가 코드를 같이 보자고 합니다.',
      choices: [{ label: '한 주를 통째로 정리에 쓴다', fx: { hp: -6, code: 18 }, lean: 'craft' }, { label: '급한 것만 같이 본다', fx: { hp: -3, code: 10, fans: -3 }, lean: 'self' }] },
    { res: 'fans', below: 20, title: '바닥에 닿은 평가',
      text: '최근 평가가 "대체로 부정적"이 되었습니다. 스토어 페이지 첫 줄에 그 글자가 보입니다.',
      choices: [{ label: '평가를 하나씩 읽고 답한다', fx: { hp: -6, fans: 16 } }, { label: '큰 업데이트를 약속한다', fx: { hp: -1, fans: 14, code: -6 }, lean: 'craft' }] },
    { res: 'coin', below: 0, title: '통장 잔액이 마이너스',
      text: '월말 정산 알림에 잔액이 마이너스로 찍혔습니다. 다음 달 월세 날짜가 다가옵니다.',
      choices: [{ label: '외주를 늘린다', fx: { hp: -8, coin: 150 } }, { label: '가족에게 빌린다', fx: { hp: -2, coin: 120 }, flag: 'borrowed', lean: 'people' }, { label: '단기 계약직을 구한다', fx: { hp: -6, coin: 180, skill: -2 } }] }
  ];

  /* ---------- 한 해 정리에 뜨는 한 줄 ---------- */
  /* 문장 끝 괄호가 보낸 사람. LETTER_TAGS 에 적힌 문장은 그 조건일 때만 뜹니다(tired, poor, late, many). */
  D.LETTERS = {
    code: {
      high: ['네 코드는 처음 보는 사람도 어디를 고칠지 알겠더라. (개발자 모임 선배)'],
      mid: ['지난번 빌드는 한 번도 안 멈췄어요. ({p:learner})', '오류 제보에 하루 만에 답이 와서 놀랐습니다. (한 플레이어)'],
      low: ['세 번째 스테이지에서 또 멈춰요. 저장도 날아갔어요. (한 플레이어)']
    },
    fans: {
      high: ['다음 게임 나오면 제일 먼저 살게요. 친구들한테도 말해 놨어요. ({p:learner})'],
      mid: ['고양이가 상자 밀 때 소리가 좋아요. (한 플레이어)', '동생이랑 번갈아 가며 했어요. (한 플레이어)'],
      low: ['조금 더 쉬웠으면 좋겠어요. 첫 판에서 그만뒀어요. (한 플레이어)']
    },
    peer: {
      high: ['네 게임 그림 그리는 게 요즘 제일 재밌다. ({p:mate})'],
      mid: ['밥은 먹고 만들어. 잼 또 나가자. ({p:mate})', '회사 일도 잘하고 게임도 만들고, 잠은 언제 자요? ({p:manager})'],
      low: ['요즘 연락이 뜸하네. 마감이야? ({p:mate})']
    }
  };
  D.LETTER_TAGS = {
    tired: ['얼굴이 많이 안 좋아 보여. 이번 주는 좀 자. ({p:mate})', '요즘 회의 때 자꾸 조네요. 괜찮아요? ({p:manager})'],
    poor: ['이번 달은 정산이 조금 늦어집니다. 기다려 주셔서 고맙습니다. ({p:agency})', '월세는 괜찮아? 필요하면 말해. ({p:mate})'],
    late: ['처음 고양이 게임 했을 때 중학생이었는데 이제 저도 게임 만들어요. ({p:learner})'],
    many: ['출시작 목록이 길어졌네요. 다음 계약 이야기 한번 하시죠. ({p:agency})']
  };

  /* ---------- 마지막 칭호 ---------- */
  D.TITLES = {
    skill: '코드를 읽고 고칠 줄 아는 개발자',
    code: '버그가 적은 게임을 만드는 개발자',
    fans: '다음 게임을 기다리게 하는 개발자',
    coin: '통장을 지켜 낸 개발자',
    rest: '쉬어 가며 12년을 만든 개발자',
    even: '꾸준히 만든 개발자',
    none: '출시하지 못한 개발자',
    solo: '혼자 끝까지 만든 인디 개발자',
    studio: '작은 스튜디오의 대표',
    company: '게임 회사의 개발자'
  };

  /* ---------- 제도 도감 (확인된 것만, 연도와 출처 종류를 밝힘) ---------- */
  /* src: 공식 = 운영 기관 문서, 보도 = 언론 보도. 게임 속 플레이포트는 큰 PC 게임 스토어를 본뜬 가상 이름입니다. */
  D.BOOK = [
    { id: 'rating', src: '보도', title: '등급분류와 수수료', body: '한국에서 게임을 유통하려면 전체, 12세, 15세, 청소년이용불가 가운데 하나로 등급분류를 받아야 합니다. 요건을 갖춘 스토어는 자체등급분류를 할 수 있고, 청소년이용불가 게임은 게임물관리위원회가 직접 심의합니다. 2025년 10월 국정감사 보도에 따르면 PC·콘솔 게임을 직접 신청하면 1건 수수료가 324만 원(부가세 별도)이고 거절되어도 돌려받지 못합니다. 모바일 게임 등급분류 업무는 2026년 11월 2일부터 민간 기관인 게임콘텐츠등급분류위원회로 넘어갔습니다.' },
    { id: 'appfee', src: '공식', title: '스토어 등록비', body: '가장 큰 PC 게임 스토어 한 곳은 제품 하나를 등록할 때마다 100달러를 받습니다. 이 돈은 돌려주지 않지만, 그 게임의 조정 총수익이 1,000달러에 이르면 다음 지급 때 개발자에게 다시 줍니다. 지급을 받으려면 신분증과 같은 이름의 은행 계좌와 세금 정보를 넣어야 합니다.' },
    { id: 'cut', src: '보도', title: '스토어 몫', body: '같은 스토어의 기본 수수료율은 30%로 알려져 있고, 한 게임의 매출이 1천만 달러를 넘는 부분은 25%, 5천만 달러를 넘는 부분은 20%로 낮아진다고 2018년에 보도되었습니다. 수수료는 가격과 상관없이 비율로 떼입니다.' },
    { id: 'prep', src: '공식', title: '출시까지 걸리는 시간', body: '같은 스토어 안내에 따르면 신원·은행·세금 정보 확인에 15~30일, 스토어 페이지와 빌드 심사에 1~5일이 걸립니다. 출시 예정 페이지는 출시 전에 최소 2주 동안 공개해야 합니다. 이 기간이 출시 준비의 가장 짧은 일정이 됩니다.' },
    { id: 'fest', src: '공식', title: '신작 체험판 축제', body: '같은 스토어는 해마다 몇 차례 출시 전 게임의 체험판을 모아 보여 주는 축제를 엽니다. 2027년 2월 회차는 취소되었다고 2026년 11월 30일에 공지했고, 다음 회차는 2027년 6월 14~21일로 잡혀 있습니다. 2026년 10월 회차에는 8,200개가 넘는 게임이 참가했다고 보도되었습니다.' },
    { id: 'count', src: '보도', title: '늘어나는 출시 수', body: '보도에 따르면 같은 스토어에 나온 인디 게임은 2020년 6,140개에서 2025년 10,677개로 늘었습니다. 2026년에는 1~4월에만 3,989개가 나왔습니다. AI 도구로 혼자 만드는 게임이 늘면서 눈에 띄기가 더 어려워졌다는 업계 우려가 함께 나옵니다.' },
    { id: 'devcamp', src: '보도', title: '인디게임 지원사업', body: '한국콘텐츠진흥원의 코리아 인디게임 데브캠프는 기획, 초기 빌드, 프로토타입, 버티컬 슬라이스 단계를 거치며 경쟁합니다. 2026년에는 기획안 1,461건 가운데 130건이 뽑혔고 단계마다 75, 40, 20개로 줄었습니다. 개인 트랙은 최대 8,500만 원, 기업 트랙은 최대 1억 4,000만 원을 지원했습니다. 다른 기관 지원과 겹치는지는 해마다 공고에서 확인해야 합니다.' },
    { id: 'tax', src: '공식', title: '5월 종합소득세', body: '국세청 안내에 따라 한 해의 소득은 다음 해 5월 1일부터 31일까지 종합소득세로 신고합니다. 월급을 받으면서 판매 수익이 생겼다면 둘을 합쳐 신고합니다. 게임 판매를 어떤 업종으로 등록하는지는 세무 상담 답변 정도만 확인했으니 실제로는 세무서나 세무사에게 묻는 것이 좋습니다.' },
    { id: 'job', src: '보도', title: '게임 회사 신입 연봉', body: '2025년 보도에 따르면 큰 게임 회사 한 곳의 신입 초봉은 약 5천만 원 안팎입니다. 회사 규모와 직무에 따라 차이가 크고, 업계 전체 개발 직무 평균은 확인하지 못했습니다.' }
  ];


  /* ---------- v24: 판마다 다른 글 ----------
   * 1) 시작 조건별 첫 해 창 9개(vfix: 뽑기 밖, 그 조건일 때만)
   * 2) 갈라지는 줄기 셋: 그림(freeArt/paidArt/aiArt) · 겸업(declared/hidden/bossOff) · 범위(cut/bigScope/early)
   * 3) 결말 글 조각 D.END_BITS, 갈래 기록 D.BRANCHES */
  function SW(ax, id) { return function (S) { return !!(S.vary && S.vary.starts && S.vary.starts[ax] === id); }; }
  D.DILEMMAS.push(
    /* 시작 조건: 개발을 시작한 길 */
    { id: 'st_dev', year: 1, week: 32, tag: '코드', vfix: true, cond: SW('way', 'dev'),
      title: '합치기 전에 읽어 줄 사람',
      text: '이전 회사에서는 코드를 합치기 전에 꼭 다른 사람이 읽었습니다. 지금은 읽어 줄 사람이 없고, 코다가 하루에 수백 줄씩 코드를 늘려 놓습니다.',
      choices: [
        { label: '자동 시험 코드를 몇 개 만들어 두고 넘어간다', fx: { hp: -4, code: 4 } },
        { label: '주말마다 코드를 처음부터 직접 읽는다', fx: { hp: -7, code: 5, skill: 1 } },
        { label: '개발자 모임에 코드 한 부분만 봐 달라고 올린다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { code: 3, fans: 1 }, news: '한 사람이 고칠 곳 세 군데를 짚어 주었습니다.' }, { p: 0.4, fx: { code: -1 }, news: '답이 달리지 않아 며칠을 기다렸습니다.' }] }
      ] },
    { id: 'st_art', year: 1, week: 32, tag: '기획', vfix: true, cond: SW('way', 'art'),
      title: '기획서에 적은 기능 마흔 개',
      text: '기획서에 적어 둔 기능이 마흔 개인데 코다에게 한꺼번에 시키면 코드가 엉킵니다. 그림과 화면은 금방 되는데 기능은 자꾸 밀립니다.',
      choices: [
        { label: '핵심 기능 다섯 개만 먼저 시킨다', fx: { hp: -3, code: 4, fans: -1 } },
        { label: '기능을 순서대로 모두 시킨다', fx: { hp: -6, fans: 2 },
          out: [{ p: 0.5, fx: { code: -4 }, news: '기능끼리 부딪쳐 화면이 멈추는 곳이 생겼습니다.' }, { p: 0.5, fx: { code: 3 }, news: '생각보다 많은 기능이 한 번에 돌아갔습니다.' }] },
        { label: '화면부터 다 만들어 올려 반응을 본다', fx: { hp: -3, fans: 4, code: -2 } }
      ] },
    { id: 'st_self', year: 1, week: 32, tag: '공부', vfix: true, cond: SW('way', 'self'),
      title: '모르는 말이 나올 때',
      text: '코다가 "상태를 한곳에서 관리하도록 바꾸겠다"며 승인을 기다립니다. 무슨 뜻인지 몰라 몇 주째 승인 버튼만 누르고 있습니다.',
      choices: [
        { label: '뜻을 물어 공책에 정리하고 승인한다', fx: { hp: -3, skill: 2, code: 2 } },
        { label: '일단 승인하고 결과를 본다', fx: {},
          out: [{ p: 0.6, fx: { code: 2 }, news: '코드가 읽기 좋아졌습니다.' }, { p: 0.4, fx: { code: -4 }, news: '파일 이름이 바뀌어 불러오지 못하는 곳이 생겼습니다.' }] },
        { label: '바꾸지 말고 지금 방식으로 두라고 지시한다', fx: { hp: 1, code: -1 } }
      ] },
    /* 시작 조건: 생활 사정 */
    { id: 'st_savings', year: 1, week: 38, tag: '살림', vfix: true, cond: SW('life', 'savings'),
      title: '모아 둔 돈을 쓸 곳',
      text: '모아 둔 돈이 조금 있어 쓸 곳이 세 군데입니다. 코다 윗 요금제, 소리와 그림 소재 묶음, 저녁 시간을 벌어 주는 반찬 정기 배달입니다. 이번 달에는 한 곳만 쓸 수 있습니다.',
      choices: [
        { label: '코다 윗 요금제를 한 달 쓴다', fx: { coin: -15, code: 3, skill: 0.5 } },
        { label: '소리와 그림 소재 묶음을 산다', fx: { coin: -15, fans: 3 } },
        { label: '반찬 배달로 저녁 시간을 번다', fx: { coin: -15, hp: 5 } }
      ] },
    { id: 'st_tight', year: 1, week: 38, tag: '살림', vfix: true, cond: SW('life', 'tight'),
      title: '주말 이틀짜리 외주',
      text: '월말이 다가오는데 통장이 빠듯합니다. 아는 사람이 작은 가게 예약 앱을 주말 이틀 안에 만들어 달라고 합니다. 사례는 넉넉하지 않습니다.',
      choices: [
        { label: '외주를 받는다', fx: { hp: -7, coin: 20 } },
        { label: '거절하고 주말을 게임에 쓴다', fx: { hp: -2, code: 3 } },
        { label: '사례를 올려 달라고 하고 일정은 이 주로 늘린다', fx: { hp: -4 },
          out: [{ p: 0.5, fx: { coin: 25 }, news: '사례를 조금 올려 주었습니다.' }, { p: 0.5, fx: { coin: 8, fans: -1 }, news: '원래 사례 그대로 두 주 동안 붙들렸습니다.' }] }
      ] },
    { id: 'st_parents', year: 1, week: 38, tag: '집', vfix: true, cond: SW('life', 'parents'),
      title: '밤 열두 시의 키보드 소리',
      text: '부모님 집 작은 방에서 개발합니다. 밤늦게 치는 키보드 소리가 거실까지 들린다며 부모님이 조금 줄여 달라고 하십니다. 게임 만드는 일이 직업이 될지는 아직 말씀드리지 않았습니다.',
      choices: [
        { label: '조용한 키보드로 바꾸고 계속한다', fx: { coin: -8, hp: -1, code: 2 } },
        { label: '만들고 있는 게임을 부모님께 보여 드린다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: { hp: 4, fans: 1 }, news: '부모님이 직접 해 보고 틀린 글자 두 개를 찾아 주셨습니다.' }, { p: 0.4, fx: { hp: -3 }, news: '직업이 되겠느냐는 질문이 이어졌습니다.' }] },
        { label: '주말에는 도서관에서 만든다', fx: { hp: -3, code: 3 } }
      ] },
    /* 시작 조건: 함께하는 사람 */
    { id: 'st_friend', year: 1, week: 41, tag: '친구', vfix: true, cond: SW('mate', 'friend'),
      title: '친구가 보낸 아이디어 열 개',
      text: '같이 만드는 친구가 밤마다 새 아이디어를 보내 옵니다. 하나하나는 좋은데 열 개를 다 넣으면 코다에게 시킬 일이 두 배가 됩니다.',
      choices: [
        { label: '오는 대로 다 넣어 본다', fx: { hp: -6, fans: 3, code: -2 } },
        { label: '주말에 한 번 모여 세 개만 고른다', fx: { hp: -3, code: 2, fans: 1 } },
        { label: '아이디어 목록을 만들어 둘이 순서를 매긴다', fx: { hp: -4, skill: 1 },
          out: [{ p: 0.6, fx: { code: 2 }, news: '뒤로 미룬 아이디어가 늘었지만 다투지는 않았습니다.' }, { p: 0.4, fx: { fans: -1 }, news: '순서를 두고 이야기가 한 시간 넘게 이어졌습니다.' }] }
      ] },
    { id: 'st_online', year: 1, week: 41, tag: '모임', vfix: true, cond: SW('mate', 'online'),
      title: '개발자 모임의 빌드 공개일',
      text: '온라인 개발자 모임에서 이번 달 빌드를 올려 서로 해 보는 날이 정해졌습니다. 내 빌드는 아직 첫 스테이지만 간신히 돌아갑니다.',
      choices: [
        { label: '부족한 대로 올린다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: { fans: 3, code: 1 }, news: '세 명이 해 보고 막힌 곳을 알려 주었습니다.' }, { p: 0.4, fx: { fans: -2 }, news: '첫 화면에서 멈춘다는 답이 먼저 달렸습니다.' }] },
        { label: '다른 사람 빌드를 해 보고 평만 남긴다', fx: { hp: -3, skill: 2 } },
        { label: '다음 달에 올리겠다고 말한다', fx: { hp: 1, code: 1 } }
      ] },
    { id: 'st_alone', year: 1, week: 41, tag: '시험', vfix: true, cond: SW('mate', 'alone'),
      title: '해 본 사람이 나 하나뿐',
      text: '혼자 만들다 보니 이 게임이 재미있는지 알 수 없습니다. 어디가 막히는지 이미 알고 있어서 막히는 곳도 내 눈에는 보이지 않습니다.',
      choices: [
        { label: '가족에게 한 판 시켜 보고 옆에서 지켜본다', fx: { hp: -2, code: 2, fans: 1 } },
        { label: '놀이판에 올리고 반응을 기다린다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { fans: 3 }, news: '모르는 사람 한 명이 끝까지 하고 후기를 남겼습니다.' }, { p: 0.5, fx: { fans: -2 }, news: '조회는 있었지만 댓글은 없었습니다.' }] },
        { label: '일주일 동안 열 번 반복해서 혼자 해 본다', fx: { hp: -5, code: 3 } }
      ] },

    /* 줄기 1 · 그림: 3년차에 갈래마다 다른 일이 온다 (시작 창 friendart) */
    { id: 'artFreeMore', year: 3, week: 22, tag: '그림', vfix: true, cond: function (S) { return !!S.flags.freeArt; },
      title: '값 이야기 없이 쌓인 그림',
      text: '{p:mate}이 고양이에 이어 배경 그림 열두 장을 보내 왔습니다. 값 이야기는 한 번도 하지 않았고, 이번 달 {p:mate}은 회사 일이 많다고 합니다.',
      choices: [
        { label: '고맙다며 계속 받는다', fx: { hp: -1, fans: 1 }, flag: 'freeKeep',
          out: [{ p: 0.6, fx: { fans: 2 }, news: '배경이 들어가자 스테이지가 훨씬 달라 보였습니다.' }, { p: 0.4, fx: { hp: -3 }, news: '{p:mate}이 늦게까지 그리느라 그림이 두 주 늦게 왔습니다.' }] },
        { label: '그림마다 작은 값을 치른다', fx: { coin: -15, fans: 2 }, flag: 'freePay' },
        { label: '배경은 직접 단순하게 그리고 캐릭터만 부탁한다', fx: { hp: -5, fans: -1, skill: 1 } }
      ] },
    { id: 'artPaidList', year: 3, week: 22, tag: '그림', vfix: true, cond: function (S) { return !!S.flags.paidArt; },
      title: '그림 단가표',
      text: '작게나마 값을 치른 뒤로 {p:mate}이 그림을 장당 단가로 정해 두자고 합니다. 이번 게임에 필요한 그림은 서른 장쯤이고, 단가는 지난번 값의 두 배입니다.',
      choices: [
        { label: '단가대로 서른 장을 맡긴다', fx: { coin: -25, fans: 4 }, flag: 'paidList' },
        { label: '꼭 필요한 열 장만 맡기고 나머지는 직접 채운다', fx: { coin: -10, hp: -4, fans: 1 } },
        { label: '몇 달에 나눠 맡긴다', fx: { coin: -12, hp: -1 },
          out: [{ p: 0.5, fx: { fans: 2 }, news: '그림이 한꺼번에 오지 않아 스테이지를 하나씩 바꿔 가며 시험했습니다.' }, { p: 0.5, fx: { code: -2 }, news: '나중 그림의 크기가 달라 화면을 다시 맞췄습니다.' }] }
      ] },
    { id: 'aiStyle', year: 3, week: 22, tag: '그림', vfix: true, cond: function (S) { return !!S.flags.aiArt; },
      title: '장면마다 달라지는 고양이',
      text: 'AI로 만든 고양이가 스테이지마다 조금씩 다르게 나옵니다. 귀 모양과 줄무늬가 바뀐다며 플레이어 한 명이 같은 고양이가 맞느냐고 물었습니다.',
      choices: [
        { label: '기준 그림 한 장을 정해 그에 맞춰 다시 만든다', fx: { hp: -5, fans: 2, code: 1 }, flag: 'aiRef' },
        { label: '설정이라고 소개글에 적어 둔다', fx: { fans: -1 },
          out: [{ p: 0.5, fx: { fans: 3 }, news: '모습이 다른 것이 재미있다는 댓글이 달렸습니다.' }, { p: 0.5, fx: { fans: -3 }, news: '핑계라는 댓글이 달렸습니다.' }] },
        { label: '친구에게 기준 그림 한 장만 그려 달라고 부탁한다', fx: { coin: -10, fans: 3 }, flag: 'aiHand' }
      ] },
    /* 줄기 2 · 겸업: 시작 창 boss(2년차) → 3년차 */
    { id: 'declaredPaper', year: 3, week: 14, tag: '겸업', vfix: true, cond: function (S) { return !!S.flags.declared; },
      title: '분기마다 쓰는 겸업 서류',
      text: '겸업 신고를 한 뒤로 인사팀이 분기마다 겸업 내용을 확인하는 서류를 받습니다. 항목은 열두 칸이고 게임으로 번 돈은 아직 없습니다.',
      choices: [
        { label: '분기마다 꼼꼼히 채워 낸다', fx: { hp: -4, skill: 0.5 } },
        { label: '최소한만 적어 낸다', fx: { hp: -1 },
          out: [{ p: 0.7, fx: {}, news: '서류는 그대로 접수되었습니다.' }, { p: 0.3, fx: { hp: -3 }, news: '인사팀이 빈칸을 두 번 되물어 서류를 다시 냈습니다.' }] },
        { label: '양식을 줄여 달라고 인사팀에 의견을 낸다', fx: { hp: -3 },
          out: [{ p: 0.4, fx: { hp: 3 }, news: '양식이 여섯 칸으로 줄었습니다.' }, { p: 0.6, fx: {}, news: '정해진 양식이라 바꿀 수 없다는 답이 왔습니다.' }] }
      ] },
    { id: 'offHours', year: 3, week: 14, tag: '겸업', vfix: true, cond: function (S) { return !!S.flags.bossOff; },
      title: '점심시간이 빈 날들',
      text: '회사에서는 게임에서 손을 떼기로 한 뒤로 점심 한 시간이 그대로 남습니다. 개발은 퇴근 뒤에만 하는데 속도가 눈에 띄게 느려졌습니다.',
      choices: [
        { label: '점심 한 시간을 산책과 낮잠에 쓴다', fx: { hp: 5, skill: -0.5 }, flag: 'lunchRest' },
        { label: '점심에는 종이에 기획 메모만 적는다', fx: { hp: -1, skill: 1, code: 1 }, flag: 'lunchNote' },
        { label: '퇴근 뒤 개발 시간을 두 시간 늘린다', fx: { hp: -6, code: 3 }, flag: 'nightPlus' }
      ] },
    /* 줄기 3 · 범위: 시작 창 scopeCut(3년차) → 5년차 */
    { id: 'cutDlc', year: 5, week: 14, tag: '범위', vfix: true, cond: function (S) { return !!S.flags.cut; },
      title: '나머지 스테이지는 언제 나오나요',
      text: '열두 개로 줄여 낸 게임에 나머지 스테이지는 언제 나오느냐는 글이 꾸준히 달립니다. 기획서에는 열여덟 개가 남아 있고, 스테이지 하나를 만드는 데 두 주쯤 걸립니다.',
      choices: [
        { label: '스테이지 여섯 개를 추가 콘텐츠로 묶어 따로 판다', fx: { hp: -6 },
          out: [{ p: 0.6, fx: { coin: 30, fans: 2 }, news: '추가 콘텐츠를 산 사람들이 첫 게임 평가도 올려 주었습니다.' }, { p: 0.4, fx: { coin: 10 }, news: '추가 콘텐츠는 조용히 팔렸습니다.' }] },
        { label: '무료 업데이트로 하나씩 낸다', fx: { hp: -4, fans: 3, code: -1 } },
        { label: '다음 게임에 쓸 스테이지라고 알린다', fx: { fans: -1 } }
      ] },
    { id: 'bigTest', year: 5, week: 14, tag: '범위', vfix: true, cond: function (S) { return !!S.flags.bigScope; },
      title: '후반 스테이지의 환불 사유',
      text: '스테이지가 서른 개나 되다 보니 후반 스테이지에서 멈춘다는 제보가 이어지고 환불 사유에도 같은 말이 보입니다. 서른 개를 처음부터 끝까지 해 보려면 이틀이 걸립니다.',
      choices: [
        { label: '자동 시험 코드를 만들어 서른 개를 돌려 본다', fx: { hp: -6, code: 5 }, flag: 'autoTest' },
        { label: '제보가 많은 스테이지 다섯 개만 고친다', fx: { hp: -3, code: 2, fans: 1 } },
        { label: '플레이어 몇 명에게 후반 스테이지 시험을 부탁한다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { code: 3, fans: 2 }, news: '시험해 준 사람이 오류 위치를 정리해 보냈습니다.' }, { p: 0.4, fx: { fans: -2 }, news: '시험해 준 사람이 적어 오류가 그대로 남았습니다.' }] }
      ] }
  );
  Object.assign(D.FLAGS, { freeKeep: {}, freePay: {}, paidList: {}, aiRef: {}, aiHand: {}, bossOff: {},
    lunchRest: { regen: 0.15 }, lunchNote: { gain: { skill: 0.06 } }, nightPlus: { gain: { code: 0.1 }, regen: -0.15 }, autoTest: { rate: { bug: 0.9 } } });

  /* 앞 선택을 읽는 창 글 */
  function dl(id) { for (var i = 0; i < D.DILEMMAS.length; i++) if (D.DILEMMAS[i].id === id) return D.DILEMMAS[i]; return null; }
  (function () {
    var d = dl('boss'); d.choices[2].flag = 'bossOff';
    d = dl('artRights');
    d.alt = [
      { when: function (S) { return !!S.flags.paidList; }, text: '출시 소식을 들은 {p:mate}이 "팔 거면 이야기가 좀 다르지 않나" 하고 묻습니다. 그림 값은 장당 단가로 치러 왔는데 게임을 판다는 말은 없습니다.' },
      { when: function (S) { return !!S.flags.freeKeep; }, text: '출시 소식을 들은 {p:mate}이 "팔 거면 이야기가 좀 다르지 않나" 하고 묻습니다. 고양이에 이어 배경 그림까지 받았지만 그림 값은 정하지 않았습니다.' },
      { when: function (S) { return !!S.flags.freePay; }, text: '출시 소식을 들은 {p:mate}이 "팔 거면 이야기가 좀 다르지 않나" 하고 묻습니다. 그림마다 작은 값을 치러 왔지만 판매 수익 이야기는 해 본 적이 없습니다.' }
    ].concat(d.alt);
    d = dl('aiDisclose');
    d.alt = [
      { when: function (S) { return !!S.flags.aiHand; }, text: '스토어 심사 양식에 생성형 AI로 만든 콘텐츠가 있는지 묻는 칸이 있습니다. 캐릭터 그림은 AI로 만든 뒤 친구가 그려 준 기준 그림에 맞춰 손봤습니다.' },
      { when: function (S) { return !!S.flags.aiRef; }, text: '스토어 심사 양식에 생성형 AI로 만든 콘텐츠가 있는지 묻는 칸이 있습니다. 캐릭터 그림은 AI로 만들었고, 기준 그림 한 장에 맞춰 다시 만든 것입니다.' }
    ];
    d = dl('bossTalk');
    d.alt = [{ when: function (S) { return !!S.flags.nightPlus; }, text: '올해만 두 번 병가를 냈습니다. 퇴근 뒤 개발 시간을 늘린 뒤로 아침마다 졸린 얼굴이라며 {p:manager}이 회의실로 불러 요즘 무슨 일이 있느냐고 묻습니다. 다음 분기 평가가 곧 있습니다.' }];
  })();

  /* 결말 글 조각: g = start(시작 조건) · choice(큰 선택) · stem(줄기) · person(사람). 올해 사정 줄은 엔진이 붙임 */
  function CHS(id) { return function (S) { return S.chose ? S.chose['d:' + id] : undefined; }; }
  function REL(id) { return function (S) { return (S.rel[id] || 0) >= 4 && !(S.vary && (S.vary.offP || []).indexOf(id) >= 0); }; }
  function SEEN(id) { return function (S) { return !!S.chose && S.chose['a:' + id] !== undefined; }; }
  function PICK(id, list) { return function (S) { var i = CHS(id)(S); return list[i] || list[0]; }; }
  D.END_BITS = [
    { g: 'start', id: 'dev', when: SW('way', 'dev'), text: '개발 일을 하던 사람이라 첫 게임 코드는 어렵지 않았지만 플레이어는 한 명도 없이 시작했습니다.' },
    { g: 'start', id: 'art', when: SW('way', 'art'), text: '그림과 기획을 하던 사람이라 첫 화면은 일찍 모양이 났고, 기능을 만드는 일은 늘 더 오래 걸렸습니다.' },
    { g: 'start', id: 'self', when: SW('way', 'self'), text: '전공 없이 독학으로 시작해 첫 게임은 코다에게 물어 가며 만들었습니다.' },
    { g: 'start', id: 'parents', when: SW('life', 'parents'), text: '첫 게임은 부모님 집 작은 방에서 만들기 시작했습니다.' },
    { g: 'choice', id: 'core', when: function (S) { return !!S.flags.coreRewritten; }, text: '1년차에 이유를 모른 채 둔 충돌 코드는 3년차에 처음부터 다시 짰습니다.' },
    { g: 'choice', id: 'aiOpen', when: function (S) { return !!S.flags.aiOpen; }, text: 'AI를 어떻게 쓰는지는 심사 양식이나 커뮤니티 글로 밝혀 두었습니다.' },
    { g: 'choice', id: 'pub', when: function (S) { return !!S.flags.pub; }, text: '5년차에 퍼블리셔와 계약해 선급금을 받았고 두 번째 게임은 그쪽 일정에 맞췄습니다.' },
    { g: 'choice', id: 'selfPub', when: function (S) { return !!S.flags.selfPub; }, text: '퍼블리셔 계약 없이 두 번째 게임의 출시일과 가격을 직접 정했습니다.' },
    { g: 'choice', id: 'granted', when: function (S) { return !!S.flags.granted; }, text: '6년차 지원사업 1단계에 선정되어 개발장려금을 받았습니다.' },
    { g: 'choice', id: 'sold', when: function (S) { return !!S.flags.soldIP; }, text: '큰 회사에 첫 게임의 IP를 팔아 그 고양이 캐릭터는 더 쓰지 못하게 되었습니다.' },
    { g: 'choice', id: 'kept', when: function (S) { return !!S.flags.keptIP; }, text: '첫 게임의 IP를 팔지 않아 고양이 캐릭터를 계속 쓸 수 있었습니다.' },
    { g: 'choice', id: 'console', when: function (S) { return !!S.flags.consolePort; }, text: '10년차에 첫 게임을 콘솔로 옮기고 등급분류를 다시 받았습니다.' },
    { g: 'stem', id: 'artFree', when: function (S) { return !!S.flags.freeArt && CHS('artFreeMore')(S) !== undefined; },
      text: PICK('artFreeMore', ['고양이에 이어 배경 그림까지 친구에게 받아 쓰며 첫 게임을 만들었습니다.', '친구에게 받는 그림마다 작은 값을 치르기 시작했습니다.', '배경 그림은 직접 단순하게 그리고 친구에게는 고양이 캐릭터만 부탁했습니다.']) },
    { g: 'stem', id: 'artPaid', when: function (S) { return !!S.flags.paidArt && CHS('artPaidList')(S) !== undefined; },
      text: PICK('artPaidList', ['친구에게 장당 단가를 정해 그림 서른 장을 맡겼습니다.', '꼭 필요한 그림 열 장만 친구에게 맡기고 나머지는 직접 채웠습니다.', '친구에게 그림 일감을 몇 달에 나눠 맡겼습니다.']) },
    { g: 'stem', id: 'artAi', when: function (S) { return !!S.flags.aiArt && CHS('aiStyle')(S) !== undefined; },
      text: PICK('aiStyle', ['AI로 만든 고양이는 기준 그림 한 장을 정해 그에 맞춰 다시 만들어 썼습니다.', '장면마다 달라지는 AI 고양이는 설정이라고 소개글에 적어 두었습니다.', 'AI 고양이의 기준 그림 한 장은 친구에게 그려 달라고 했습니다.']) },
    { g: 'stem', id: 'bossDecl', when: function (S) { return !!S.flags.declared && !!!S.flags.hidden && CHS('declaredPaper')(S) !== undefined; },
      text: PICK('declaredPaper', ['낮 직장에는 겸업 신고를 하고 분기마다 확인 서류를 꼼꼼히 채워 냈습니다.', '낮 직장에는 겸업 신고를 하고 분기 서류는 최소한만 적어 냈습니다.', '낮 직장에는 겸업 신고를 하고 분기 서류 양식을 줄여 달라고 의견을 냈습니다.']) },
    { g: 'stem', id: 'bossHid', when: function (S) { return !!S.flags.hidden; },
      text: function (S) { var i = CHS('sideBiz')(S); return i === undefined ? '낮 직장에는 겸업 신고 없이 게임을 만들었습니다.' : ['낮 직장에는 겸업 신고 없이 만들다가 기사가 난 뒤에야 신고서를 냈습니다.', '낮 직장에는 겸업 신고 없이 만들다가 기사가 난 뒤 취미라고 말했습니다.', '낮 직장에는 겸업 신고 없이 만들다가 기사가 난 뒤 인사팀에 먼저 물어 처리했습니다.'][i]; } },
    { g: 'stem', id: 'bossOff', when: function (S) { return !!S.flags.bossOff && CHS('offHours')(S) !== undefined; },
      text: PICK('offHours', ['낮 직장에서는 게임에서 손을 떼고 점심시간은 쉬는 데 썼습니다.', '낮 직장에서는 게임에서 손을 떼고 점심시간에는 종이에 기획 메모만 적었습니다.', '낮 직장에서는 게임에서 손을 떼는 대신 퇴근 뒤 개발 시간을 두 시간 늘렸습니다.']) },
    { g: 'stem', id: 'scopeCut', when: function (S) { return !!S.flags.cut && CHS('cutDlc')(S) !== undefined; },
      text: PICK('cutDlc', ['스테이지를 열두 개로 줄여 냈고, 남은 스테이지 여섯 개는 추가 콘텐츠로 따로 팔았습니다.', '스테이지를 열두 개로 줄여 냈고, 남은 스테이지는 무료 업데이트로 하나씩 냈습니다.', '스테이지를 열두 개로 줄여 냈고, 남은 스테이지는 다음 게임에 쓸 것이라고 알렸습니다.']) },
    { g: 'stem', id: 'scopeBig', when: function (S) { return !!S.flags.bigScope && CHS('bigTest')(S) !== undefined; },
      text: PICK('bigTest', ['스테이지 서른 개를 다 만들었고, 후반 스테이지 오류는 자동 시험 코드로 잡았습니다.', '스테이지 서른 개를 다 만들었고, 오류 제보가 많은 다섯 개만 고쳤습니다.', '스테이지 서른 개를 다 만들었고, 후반 스테이지는 플레이어 몇 명에게 시험을 부탁했습니다.']) },
    { g: 'stem', id: 'scopeEarly', when: function (S) { return !!S.flags.early; },
      text: function (S) { var i = CHS('earlyPromise')(S); return i === undefined ? '첫 게임은 얼리 액세스로 먼저 냈습니다.' : ['첫 게임은 얼리 액세스로 먼저 냈고, 약속한 스테이지는 다섯 개만 채워 냈습니다.', '첫 게임은 얼리 액세스로 먼저 냈고, 약속한 스테이지 열 개를 맞춰 냈습니다.', '첫 게임은 얼리 액세스로 먼저 냈고, 약속한 일정을 다시 공지했습니다.'][i]; } },
    { g: 'person', id: 'yun', when: function (S) { return REL('yun')(S) && SEEN('yun3')(S); }, text: '퇴직한 {p:manager}과는 메일로 가끔 소식을 주고받습니다.' },
    { g: 'person', id: 'dohyun', when: function (S) { return REL('dohyun')(S) && SEEN('dohyun3')(S); }, text: '{p:mate}과는 첫 고양이 그림 원본을 두고 이야기한 뒤로도 연락을 이어 갑니다.' },
    { g: 'person', id: 'seo', when: function (S) { return REL('seo')(S) && SEEN('seo3')(S); }, text: '{p:agency}가 새로 차린 퍼블리셔와는 다음 게임 이야기를 나눴습니다.' },
    { g: 'person', id: 'haram', when: function (S) { return REL('haram')(S) && SEEN('haram3')(S); }, text: '{p:learner}이 만든 첫 게임의 감사 인사 칸에는 내 이름이 있습니다.' }
  ];
  D.BRANCHES = [
    { id: 'artFree', when: function (S) { return !!S.flags.freeArt; } }, { id: 'artPaid', when: function (S) { return !!S.flags.paidArt; } }, { id: 'artAi', when: function (S) { return !!S.flags.aiArt; } },
    { id: 'bossDecl', when: function (S) { return !!S.flags.declared && !S.flags.hidden; } }, { id: 'bossHid', when: function (S) { return !!S.flags.hidden; } }, { id: 'bossOff', when: function (S) { return !!S.flags.bossOff; } },
    { id: 'scopeCut', when: function (S) { return !!S.flags.cut; } }, { id: 'scopeBig', when: function (S) { return !!S.flags.bigScope; } }, { id: 'scopeEarly', when: function (S) { return !!S.flags.early; } }
  ];

  root.GAMEDEV_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
