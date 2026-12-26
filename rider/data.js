/* 첫 콜 · 배달원 모드의 문구와 숫자는 모두 이 파일에서 고칩니다. 전역 이름은 RIDER_DATA 입니다.

   다른 모드와 같은 키
     T, MONTHS, BAL, TASKS, TUTORIAL, TUTORIAL_DONE, SCENE, STAGES, SKIPS, CARDS, WARN_EVENTS, KNOWHOW,
     FLAGS, GOALS, DILEMMAS, EVENTS, FORK, LOW, LETTERS, LETTER_TAGS, TITLES, END, TERMS, BOOK
   이 모드에만 있는 키
     STARTS  판마다 자동으로 뽑히는 시작 조건(축 셋: 타는 것·사는 형편·일하는 동네)
     PAY     돈 계산 숫자(근무 시간별 주 수입, 달마다 나가는 돈)
     POSTS   대표 해마다 자리 이름(길에 따라 pack 이 고름)
     TITLES_BY_TIER  콜 카드 제목(입문·고수·길·고참·마지막 단계마다 다른 목록, {place} 는 일하는 동네 낱말)
     HOURS   근무 시간(해 첫 주에 고름), APPS 쓰는 앱(3년차부터)
     PATH_DLG 길마다 딜레마, CRASH 「길 위에서」 창, LEAN 선택 성향

   수치 키 이름
     hp 체력, skill 길눈(성장 단계), grade 등급(달리미 등급 점수), safe 안전(오토바이 상태와 습관), rep 평판(가게·손님·동료 사이).
     기록: calls 마친 콜, crash 사고, study 공부. 통장 S.coin(만 원, 마이너스 가능).

   선택지 꼬리표
     lean: 'call' 콜 먼저 | 'safe' 안전 먼저 | 'people' 사람 먼저 | 'calc' 계산 먼저 | 'self' 내 몸·생활 먼저
     ins: 'time'|'full'|'plate'  보험 종류를 바꿈
     end: 'coach' | 'quit'  그해 끝에 결말
     keep: true  판마다 늘 나오는 딜레마(맞물린 사건·결말 창)

   주 번호는 이 파일에서 모두 1부터(한 해 48주, 3월 첫 주 = 1).
   도시·가게·앱·사람 이름은 모두 지어낸 것입니다. 확률·금액은 게임용 값입니다.
*/
(function (root) {
  var D = {};

  /* ---------- 화면 문구 ---------- */
  D.T = {
    title: '첫 콜',
    sub: '배달 앱에 가입해 첫 콜을 받습니다.',
    question: '3시간 교통안전 교육을 마치고 유상운송 보험에 들었습니다. 하람시 솔빛동에서 오늘 처음 앱을 켭니다.',
    start: '시작하기', cont: '이어 하기', records: '지난 기록', noRecord: '',
    year: '년차', termNews: '용어 도감',
    hp: '체력', skill: '길눈', grade: '등급', safe: '안전', rep: '평판',
    calls: '마친 콜', crash: '사고', study: '공부',
    speedPause: 'Ⅱ',
    nav: { room: '동네', tasks: '콜', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    navShort: { growth: '성장' },
    taskGood: '제대로', taskQuick: '서둘러',
    goodHint: '콜을 제대로 마칩니다. 체력이 더 들고 등급·평판이 오릅니다.',
    quickHint: '서둘러 마칩니다. 체력이 덜 들지만 안전이 깎이고 뒤탈이 생길 수 있습니다.',
    weeksLeft: '주 남음', overdue: '콜 늦음',
    semHead: '이번 반기에 시간을 어디에 쓸까요',
    semBody: '많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다', semCost: '이번 반기 주마다 체력', semOverlap: '겹침', semNow: '이번 반기', semNone: '고른 것 없음',
    firstHead: '첫 달을 마쳤습니다',
    firstBody: '이제 콜이 정해진 날 없이 옵니다. 받은 콜을 넘기면 체력은 아끼지만 등급이 떨어지고, 쌓인 콜은 주마다 몸을 무겁게 합니다.',
    ok: '계속', next: '다음',
    collapseHead: '몸이 먼저 멈췄습니다',
    collapseBody: '저녁 피크를 마치고 쉼터 벤치에 앉은 채 잠이 들었습니다. 도하가 깨워 집으로 보냈습니다.',
    collapseBodies: [
      '저녁 피크를 마치고 쉼터 벤치에 앉은 채 잠이 들었습니다. 도하가 깨워 집으로 보냈습니다.',
      '아침에 일어나니 허리가 펴지지 않았습니다. 병원에서 두 주 쉬라는 말을 들었습니다.',
      '며칠째 밥을 서서 먹었습니다. 위염 진단을 받았습니다.',
      '손목이 저려 브레이크 손잡이를 잡기 어려웠습니다. 진료를 받고 쉬기로 했습니다.',
      '같은 증상으로 다시 병원에 왔습니다. 의사가 하루에 몇 시간을 타는지 묻습니다.'
    ],
    sick: '두 주 쉬기',
    sickNote: '두 주 동안 앱을 끄고 쉽니다. 그동안 콜 수입은 없고 달마다 나가는 돈은 그대로 나갑니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 쉬었습니다.',
    sickNews: '앱을 끄고 쉬었습니다.',
    leave: '반기 동안 쉬기',
    leaveNote: '이번 반기 남은 기간 앱을 끄고 치료를 받습니다. 그동안 수입이 없고 그해 목표에 불리합니다.',
    leaveNews: '이번 반기는 쉬며 치료를 받습니다.',
    backFromSick: '다시 앱을 켰습니다.',
    yearEndHead: '년차를 마쳤습니다',
    letter: '올해 들은 한마디', knowHead: '올해 얻은 노하우', knowBody: '한 장을 고릅니다.',
    assignHead: '올해를 어떻게 꾸려 갈까요', assignBody: '근무 시간과 쓰는 앱을 고릅니다.',
    hoursLabel: '근무 시간', appsLabel: '쓰는 앱', hoursNow: '올해 근무', appsNow: '올해 앱',
    fixedDuty: '이미 정해졌습니다', assignGo: '이렇게 합니다',
    skipHead: '세월', skipGo: '다음 해로',
    forkHead: '4년차 9월, 갈림길',
    forkBody: '배달 일을 어떤 모양으로 이어 갈지 정합니다.',
    forkGo: '이 길로 갑니다',
    endHead: '배달 일을 마쳤습니다',
    newGame: '새 게임', restYears: '쉬어 간 해', sickCount: '쉬어 간 횟수',
    stage: '단계', realTag: '실제 제도', warnTag: '예고했던 일', dilemmaPrefix: '', none: '없음',
    restYearMark: '쉬어 간 해', lockedTip: '',
    bookHead: '제도 도감', growthHead: '성장', tasksHead: '콜', deepHead: '깊게 보기',
    taskDone: '제대로 마침', taskPassed: '서둘러 마침', taskMissed: '콜 넘어감', missed: '콜 넘어감', riskHit: '뒤탈이 생겼습니다',
    knowOwned: '가진 노하우', roomItems: '동네에 생긴 것', nextStage: '다음 단계까지',
    stars: '배달 기록', tutDone: '마쳤습니다', laterWord: '나중에', nothing: '',
    lateTask: '서둘러 넘긴 일이 다시 돌아왔습니다.',
    startHead: '이번 판',
    bankUnit: '만 원', bank: '통장',
    bankLine: '{m}월 정산 · 들어온 돈 {in}만 원 · 나간 돈 {out}만 원',
    bankLow: '{m}월 정산 · 나간 돈 {out}만 원이 들어온 돈 {in}만 원보다 많았습니다.',
    yearIn: '올해 들어온 돈', yearOut: '올해 나간 돈', yearBank: '해 끝 통장', yearCalls: '올해 마친 콜', yearGrade: '해 끝 등급',
    minusYears: '통장이 바닥난 해',
    shopNote: '달마다 나가는 돈 {f}만 원 · 지난주 콜 수입 {s}만 원',
    gradeWord: ['낮음', '보통', '높음'],
    incNow: '이번 주 콜 수입', outNow: '달마다 나가는 돈', perWeek: '만 원 / 주',
    crashHead: '길 위에서', crashTag: '사고',
    hurtNews: '치료로 쉬는 동안 콜 수입이 거의 없습니다.',
    endLeanHead: '고른 쪽'
  };

  /* ---------- 달력 ---------- */
  D.MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];

  /* ---------- 숫자 균형 [설계] ---------- */
  D.BAL = {
    weeksPerMonth: 4,
    regen: 2.15, stageRegen: 0.08, pendingStress: 0.37,
    repCarry: 0.25, repBase: 55,
    sickHp: 55, leaveHp: 100,
    stages: [0, 40, 110, 220, 370, 560],
    /* 콜 생김(단계·길·근무 시간·동네·달 깃발이 배율을 곱함) */
    rates: { call: 0.14, bundle: 0.07, far: 0.07, apt: 0.07, wait: 0.06, maint: 0.05, book: 0.04, storm: 0.06, desk: 0.05, learn: 0.05 },
    monthBusy: { 3: 1.0, 4: 1.0, 5: 1.05, 6: 1.05, 7: 1.1, 8: 1.1, 9: 1.0, 10: 1.0, 11: 1.0, 12: 1.1, 1: 1.1, 2: 1.0 },
    /* 등급: 주마다 줄고(두 앱 ×1.2, 앱 전업 ×1.3), 70 이상이면 프로모션 */
    gradeDecay: 0.6, gradeHi: 70, gradeLo: 40, gradeHiMul: 1.15, gradeLoMul: 0.9, gradeTopMul: 1.22,
    /* 안전: 주마다 줄고(두 앱이면 더) */
    safeDecay: 0.35,
    /* 「길 위에서」: 주마다 확률 = base + max(0, 60 − 안전) × per, 궂은 달·근무 길게 배율, 한 해 두 번까지 */
    crash: { base: 0.002, per: 0.0004, wet: 1.5, long: 1.3, max: 2, from: 6 },
    weekK: [['y2', 1.25]]
  };
  D.COLLAPSE = { sickWeeks: 2 };

  /* ---------- 돈 [설계] ----------
     주 수입 = 근무 시간 기본 × 동네 × 등급 배율 × (1 + 0.03 × (길눈 단계 − 1)) × 달 × 길·앱 배율
     달마다 나감 = 생활비 + 타는 것 + 보험 + 기름 + 상환 + 그 밖(모임 회비·예비 배터리·할부) */
  D.PAY = {
    hours: { long: 65, mid: 51, short: 37 },
    month: { 6: 1.08, 7: 1.08, 8: 1.08, 12: 1.05, 1: 1.05, 2: 1.05 },
    living: { one: 122, fam: 115, loan: 112 }, livingUp: [0, 10, 25, 40, 50],
    loan: { base: 20, long: 12, fast: 35, years: 7 },
    ride: { used: 18, lease: 36, ev: 32 },
    fuel: { used: 20, lease: 18, ev: 7 },
    ins: { time: 5, full: 8, plate: 7, up: 3, dtg: -1 },
    path: { app: 1.1, branch: 1.08, prep: 1.05 },
    shopWeek: 57, shopPaid: 6, shopOther: 10, leadMul: 0.15, bossWeek: 110, ownerWeek: 105, garageWeek: 80, nxJobWeek: 60,
    apps: { one: 1, two: 1.08, sub: 0.95 },
    extra: { union: 1, evSpare: 3, newBike: 20, twoBikes: 6, evNew: 5, rentUp: 8, rentHalf: 4, rentFar: -7 },
    restMul: 0.8,
    callsWeek: { long: 110, mid: 85, short: 60 }, callsShop: 70 // v38: 새 판은 주마다 실제로 마친 콜을 셈(일 카드는 그중 눈에 띄는 콜)
  };

  /* ---------- 판마다 뽑히는 시작 조건(축마다 하나, 직전 판 조합은 피함) ----------
     fx 는 처음 한 번, mod 는 깃발 s_<id> 로 늘 켜짐. coin 은 통장 시작값 */
  D.STARTS = [
    { id: 'ride', name: '타는 것', opts: [
      { id: 'used', name: '내 중고 오토바이', text: '모은 돈으로 중고 오토바이를 샀습니다. 달마다 수리비를 따로 떼어 두고, 고칠 일이 잦습니다.', coin: 120, fx: { safe: -8 }, mod: { rate: { maint: 1.4 } } },
      { id: 'lease', name: '리스 오토바이', text: '새 오토바이를 리스로 탑니다. 달마다 36만 원이 나가고 정비 일부가 들어 있습니다.', coin: 250, fx: { safe: 8 }, mod: { rate: { maint: 0.7 } } },
      { id: 'ev', name: '전기 스쿠터 렌탈', text: '전기 스쿠터를 렌탈했습니다. 기름값은 없고 배터리 교환소를 오갑니다. 추운 날에는 배터리가 빨리 닳습니다.', coin: 230, fx: { safe: 4 }, mod: { rate: { maint: 0.8 } } }
    ] },
    { id: 'home', name: '사는 형편', opts: [
      { id: 'one', name: '원룸 혼자', text: '하람대 원룸촌에서 혼자 삽니다. 생활비가 달마다 105만 원쯤 듭니다.', coin: 0, fx: {}, mod: {} },
      { id: 'fam', name: '부모님 집', text: '부모님 집에서 같이 삽니다. 생활비를 보태도 혼자 살 때보다 적게 들고 저녁 약속이 가끔 피크와 겹칩니다.', coin: 0, fx: {}, mod: { regen: 0.1 } },
      { id: 'loan', name: '학자금 갚는 원룸', text: '원룸에 살며 학자금 대출을 달마다 20만 원씩 갚습니다. 대신 근처 대학 장학 재단에서 생활비 지원을 조금 받습니다.', coin: 40, fx: {}, mod: { regen: 0.05 } }
    ] },
    { id: 'zone', name: '일하는 동네', opts: [
      { id: 'alley', name: '솔빛로 먹자골목', text: '가게가 많아 가까운 콜과 묶음이 많고, 가게 앞 조리 대기도 잦습니다.', coin: 0, fx: {}, inc: 1.0, place: '먹자골목', mod: { rate: { call: 1.3, bundle: 1.3, far: 0.6, wait: 1.3 } } },
      { id: 'campus', name: '하람대 원룸촌', text: '밤 야식 주문이 많고 계단만 있는 원룸 건물이 많습니다.', coin: 0, fx: {}, inc: 1.05, place: '원룸촌', mod: { rate: { apt: 1.4, call: 1.1, far: 0.8 } } },
      { id: 'hill', name: '바람고개 아파트 단지', text: '언덕 위 단지라 먼 콜이 많고 거리 할증이 붙습니다. 겨울에는 비탈이 얼어붙습니다.', coin: 0, fx: {}, inc: 1.0, place: '바람고개', mod: { rate: { far: 1.5, apt: 1.2, call: 0.8 } } },
      { id: 'market', name: '물결시장 주변', text: '낮 주문이 많고 오래 거래한 단골이 많습니다. 조리 대기가 짧은 편입니다.', coin: 0, fx: {}, inc: 0.98, place: '물결시장', mod: { rate: { wait: 0.8, call: 1.1 }, gainMul: { rep: 1.2 } } }
    ] }
  ];

  /* ---------- 콜·일 카드 ---------- */
  D.TASKS = {
    call: { name: '동네 콜', icon: 'bolt',
      good: { hp: -4, coin: 3, grade: 2.2, skill: 1.0, calls: 1 }, quick: { hp: -2, coin: 3, grade: 1, safe: -1.5, calls: 1, risk: { p: 0.18, coin: -3, rep: -3, news: '서두르다 국물이 새어 가게에 다시 만들어 달라고 했습니다.' } },
      miss: { hp: -3, grade: -4 }, titles: ['동네 콜'] },
    far: { name: '먼 콜', icon: 'run',
      good: { hp: -6, coin: 4, grade: 2.8, skill: 1.2, calls: 1 }, quick: { hp: -3, coin: 4, grade: 1.5, safe: -2.5, calls: 1, risk: { p: 0.22, rep: -2, safe: -3, news: '서둘러 가다가 길을 잘못 들어 더 늦었습니다.' } },
      miss: { hp: -2, grade: -5 }, titles: ['먼 콜'] },
    bundle: { name: '묶음 콜', icon: 'flag',
      good: { hp: -7, coin: 7, grade: 3, skill: 1.5, calls: 2 }, quick: { hp: -4, coin: 7, grade: 1.5, safe: -2, calls: 2, risk: { p: 0.3, rep: -4, news: '묶음 둘째 집 손님이 식었다고 남겼습니다.' } },
      miss: { hp: -3, grade: -5 }, titles: ['묶음 콜'] },
    wait: { name: '조리 대기', icon: 'moon',
      good: { hp: -3, coin: 3, rep: 2, calls: 1 }, quick: { hp: -1, coin: 1, risk: { p: 0.25, rep: -4, grade: -1, news: '기다리다 픽업을 취소하자 가게에서 음식이 식었다고 연락이 왔습니다.' } },
      miss: { hp: -2, grade: -3, rep: -3 }, titles: ['조리 대기'] },
    apt: { name: '단지·원룸 배달', icon: 'room',
      good: { hp: -5, coin: 3, rep: 1.5, skill: 0.6, calls: 1 }, quick: { hp: -2, coin: 3, safe: -1, calls: 1, risk: { p: 0.2, rep: -3, news: '배달 완료 사진을 빠뜨려 손님이 못 받았다고 남겼습니다.' } },
      miss: { hp: -3, grade: -4 }, titles: ['단지 배달'] },
    storm: { name: '궂은 날 콜', icon: 'sun',
      good: { hp: -6, coin: 6, grade: 2.8, safe: -1, calls: 1 }, quick: { hp: -3, coin: 6, safe: -3, calls: 1, risk: { p: 0.3, safe: -4, coin: -4, news: '젖은 길을 서둘러 가다 배달통이 찌그러졌습니다.' } },
      miss: { hp: -2, grade: -3 }, titles: ['빗길 콜'] },
    maint: { name: '오토바이 점검', icon: 'wrench',
      good: { hp: -2, coin: -3, safe: 7, skill: 0.4 }, quick: { hp: -1, coin: -1, safe: 2, risk: { p: 0.25, safe: -5, coin: -5, news: '대충 본 브레이크 패드가 다 닳아 있었습니다. 바로 갈았습니다.' } },
      miss: { hp: -2, safe: -6 }, titles: ['타이어 공기압'] },
    book: { name: '정산·장부', icon: 'note',
      good: { hp: -2, coin: 2, skill: 0.3 }, quick: { hp: -1, risk: { p: 0.25, coin: -8, news: '정리하지 않은 영수증 때문에 경비를 빼먹었습니다.' } },
      miss: { hp: -3, coin: -4 }, titles: ['주간 정산 확인'] },
    desk: { name: '배차·교육', icon: 'team',
      good: { hp: -4, rep: 2, skill: 0.8 }, quick: { hp: -1, risk: { p: 0.25, rep: -4, news: '배차를 서둘러 나누다 두 사람에게 같은 가게 콜이 겹쳤습니다.' } },
      miss: { hp: -3, rep: -4 }, titles: ['배차 조정'] },
    learn: { name: '자격 공부', icon: 'cap',
      good: { hp: -3, study: 1, skill: 0.6 }, quick: { hp: -1, risk: { p: 0.25, coin: -3, news: '대충 넘긴 단원이 실습에서 막혀 보충 수업비를 냈습니다.' } },
      miss: { hp: -2, coin: -2 }, titles: ['정비 교재 한 단원'] }
  };
  /* 단계 0 입문(1~2년차), 1 고수(3~4), 2 길(6~8), 3 고참(10~12), 4 마지막(15). {place} 는 일하는 동네. 14자 안쪽 */
  D.TITLES_BY_TIER = {
    call: [
      ['{place} 점심 콜', '덮밥 한 그릇', '떡볶이 2인분', '편의점 도시락', '치킨 한 마리'],
      ['{place} 저녁 콜', '야식 콜', '솔빛통닭 콜', '찜닭 1인분', '김밥 세 줄'],
      ['{place} 단골 콜', '점심 피크 콜', '저녁 피크 콜', '비 그친 뒤 콜'],
      ['{place} 저녁 콜', '오래된 단골 콜', '은재 대신 콜'],
      ['{place} 마지막 콜', '단골 가게 콜', '첫해 가게 콜']
    ],
    far: [
      ['바람고개 꼭대기 동', '물결시장 건너 콜', '하람대 기숙사 콜', '4km 넘는 콜'],
      ['옆 동네 콜', '대학병원 앞 콜', '공단 야간 콜', '먼 단지 콜'],
      ['신도시 콜', '거리 할증 콜', '외곽 창고 콜'],
      ['새 단지 콜', '먼 단골 콜'],
      ['외곽 마지막 콜']
    ],
    bundle: [
      ['두 집 묶음', '같은 동 두 집', '덮밥과 찜닭'],
      ['세 집 묶음', '무료배달 묶음', '야식 묶음'],
      ['피크 묶음', '같은 길 묶음', '경기 날 묶음'],
      ['신입과 나눈 묶음', '묶음 순서 정하기'],
      ['마지막 묶음']
    ],
    wait: [
      ['골목 끝 새 가게', '온기찜닭 대기', '치킨 튀기는 중'],
      ['주문서 여섯 장', '찜닭 18분 대기', '새 메뉴 조리 중'],
      ['피크 조리 대기', '재조리 대기'],
      ['라이더 여럿 대기'],
      ['오래된 가게 대기']
    ],
    apt: [
      ['솔빛마을 702호', '계단 4층 원룸', '공동현관 비밀번호', '1104호 문 앞'],
      ['승강기 점검 중', '경비실 앞 맡김', '새 단지 출입 등록'],
      ['단골 단지 배달', '택배 상자 사이'],
      ['오래된 단지 배달'],
      ['702호 마지막 배달']
    ],
    storm: [
      ['빗길 콜', '폭염 할증 콜', '첫눈 콜'],
      ['장마 콜', '한파 할증 콜', '빙판 언덕 콜'],
      ['폭우 할증 콜', '눈길 콜'],
      ['궂은 날 묶음'],
      ['마지막 겨울 콜']
    ],
    maint: [
      ['타이어 공기압', '브레이크 패드', '엔진 오일', '전조등 확인'],
      ['체인 정리', '배달통 고정', '거울 교체'],
      ['정기 점검', '배터리 확인'],
      ['신입 오토바이 봐 주기'],
      ['마지막 점검']
    ],
    book: [
      ['주간 정산 확인', '{fuel} 영수증', '보험료 기록'],
      ['두 앱 정산 맞추기', '세금 자료 정리'],
      ['한 해 장부 정리', '수리비 기록'],
      ['지사 정산표'],
      ['마지막 정산']
    ],
    desk: [
      ['배차 조정', '신입 교육'],
      ['배차 조정', '가게 계약 서류'],
      ['배차 조정', '신입 안전교육', '라이더 정산'],
      ['가게 대행료 정산', '라이더 모집'],
      ['지사 한 해 정산', '가게 계약 갱신']
    ],
    learn: [
      ['정비 교재 한 단원'],
      ['정비 교재 한 단원'],
      ['엔진 실습', '전기 계통 실습', '강의 연습'],
      ['정비 실습', '강의 준비'],
      ['정비소 장부', '강의 준비']
    ]
  };

  /* ---------- 첫 안내 8단계 (1년차 첫 달) ---------- */
  D.TUTORIAL = [
    { id: 'edu', icon: 'cap', scene: 'edu', name: '교통안전 교육', btn: '수료증 받기',
      what: '신규 배달 종사자 3시간 교통안전 교육을 마치고 수료증을 받습니다.',
      why: '교육 수료와 보험 가입이 있어야 앱과 계약할 수 있습니다.' },
    { id: 'ins', icon: 'doc', scene: 'ins', name: '보험 가입', btn: '가입하기',
      what: '돈을 받고 음식을 나르는 데 쓰는 유상운송 보험에 듭니다.',
      why: '가정용 보험으로는 배달 중 사고가 처리되지 않습니다.' },
    { id: 'check', icon: 'wrench', scene: 'check', name: '오토바이 점검', btn: '점검하기',
      what: '타이어 공기압, 브레이크, 전조등을 확인합니다.',
      why: '하루 수십 번 서고 출발하는 오토바이는 닳는 곳이 빨리 닳습니다.' },
    { id: 'app', icon: 'bell', scene: 'app', name: '앱 켜기', btn: '출근 누르기',
      what: '달리미 앱에서 출근을 누르고 거치대에 휴대폰을 겁니다.',
      why: '출근을 눌러야 콜이 뜨고, 받은 건수가 등급에 쌓입니다.' },
    { id: 'bag', icon: 'flag', scene: 'bag', name: '배달통 정리', btn: '정리하기',
      what: '보온 가방과 컵 고정대, 물티슈를 배달통에 넣습니다.',
      why: '국물이 새면 가게가 다시 만들고 손님 평가가 깎입니다.' },
    { id: 'map', icon: 'room', scene: 'map', name: '동네 지도', btn: '익히기',
      what: '쉼터 벤치에서 솔빛동 가게와 단지 출입구를 지도에 표시합니다.',
      why: '길눈이 늘수록 같은 시간에 더 많은 콜을 마칩니다.' },
    { id: 'first', icon: 'bolt', scene: 'first', name: '첫 콜', btn: '수락하기',
      what: '첫 콜은 솔빛통닭 한 마리입니다. 가게 앞에서 음식을 받습니다.',
      why: '진 사장이 처음 오는 라이더에게 물 한 병을 건넵니다.' },
    { id: 'settle', icon: 'note', scene: 'settle', name: '첫 정산', btn: '확인하기',
      what: '하루 정산 화면에서 배달료와 할증이 맞게 들어왔는지 봅니다.',
      why: '{fuel}·보험료를 빼고 남는 돈을 알아야 몇 시간 탈지 정할 수 있습니다.' }
  ];
  D.TUTORIAL_DONE = '첫 달을 마쳤습니다.';

  /* ---------- 동네에 놓이는 물건(장면 키) ---------- */
  D.SCENE = [
    { id: 'edu', name: '교통안전 교육 수료증', step: 'edu' },
    { id: 'ins', name: '보험 증서', step: 'ins' },
    { id: 'check', name: '오토바이 점검표', step: 'check' },
    { id: 'app', name: '거치대 휴대폰', step: 'app' },
    { id: 'bag', name: '배달통', step: 'bag' },
    { id: 'map', name: '동네 지도', step: 'map' },
    { id: 'first', name: '첫 영수증', step: 'first' },
    { id: 'settle', name: '정산 메모', step: 'settle' },
    { id: 'books', name: '정비 책', when: { study: 20 } },
    { id: 'note', name: '손님 감사 쪽지', when: { flag: 'thanks' } },
    { id: 'cup', name: '라이더 모임 머그', when: { flag: 'unionIn' } },
    { id: 'badge', name: '무사고 배지', when: { calls: 400, calls2: 15000 } }
  ];

  /* ---------- 대표 해 ---------- */
  D.STAGES = [
    { id: 'y1', year: 1, short: '1', goal: '길을 익히며 콜을 제대로 마칩니다.', opens: ['안내 8단계', '콜 카드', '등급'] },
    { id: 'y2', year: 2, short: '2', goal: '달리미 등급을 끌어올립니다.', opens: ['근무 시간', '「길 위에서」'] },
    { id: 'y3', year: 3, short: '3', goal: '통장에 여유를 만듭니다.', opens: ['쓰는 앱', '묶음과 미션'] },
    { id: 'y4', year: 4, short: '4', goal: '가게와 손님 사이에서 이름을 얻습니다.', opens: ['갈림길'] },
    { id: 'y6', year: 6, short: '6', goal: '고른 길에서 한 해를 해냅니다.', opens: ['길마다 다른 고민', '신입'] },
    { id: 'y8', year: 8, short: '8', goal: '오래 탈 수 있게 몸과 오토바이를 챙깁니다.', opens: ['팀장·견습 제안'] },
    { id: 'y10', year: 10, short: '10', goal: '10년차의 통장을 꾸립니다.', opens: ['오래된 가게의 정리'] },
    { id: 'y12', year: 12, short: '12', goal: '다음 자리를 정합니다.', opens: ['맡을 자리', '이른 결말'] },
    { id: 'y15', year: 15, short: '15', goal: '내 구역을 넘길 준비를 합니다.', opens: ['결말'] }
  ];
  D.POSTS = {
    y1: '달리미 신입 라이더', y2: '달리미 라이더', y3: '두 앱 라이더', y4: '솔빛동 라이더',
    y6: { app: '앱 전업 라이더', branch: '번개대행 솔빛지사 라이더', shop: '솔빛통닭 전담 라이더', prep: '부업 라이더 · 정비 공부', none: '솔빛동 라이더' },
    y8: { app: '앱 전업 고참', branch: '솔빛지사 라이더', shop: '솔빛통닭 전담 라이더', prep: '정비 견습', none: '솔빛동 라이더' },
    y10: { app: '앱 전업 고참', branch: '솔빛지사 고참', shop: '솔빛통닭 전담 라이더', prep: '정비 견습', none: '솔빛동 고참', lead: '솔빛지사 배차 팀장' },
    y12: { app: '앱 전업 고참', branch: '솔빛지사 고참', shop: '솔빛통닭 전담 라이더', prep: '정비사', none: '솔빛동 고참', lead: '솔빛지사 배차 팀장' },
    y15: { app: '솔빛동 고참 라이더', branch: '솔빛지사 고참', shop: '솔빛통닭 전담 라이더', prep: '정비사', none: '솔빛동 고참', lead: '솔빛지사 배차 팀장', boss: '번개대행 솔빛지사장', owner: '솔빛통닭 사장', garage: '이륜차 정비소 사장' }
  };
  D.SKIPS = [
    { from: 4, to: 6, text: '5년차에는 고른 길에 익숙해지며 솔빛동 골목 대부분을 외웠습니다.', fx: { skill: 24 }, calls: 1100 },
    { from: 6, to: 8, text: '7년차에는 같은 쉼터에서 신입 몇 명에게 길을 알려 주었습니다.', fx: { skill: 22 }, calls: 1100 },
    { from: 8, to: 10, text: '9년차에는 오토바이를 한 번 더 바꾸고 단골 가게가 몇 곳 바뀌었습니다.', fx: { skill: 22 }, calls: 1100 },
    { from: 10, to: 12, text: '11년차에는 쉼터 고참으로 새 라이더들의 질문을 받았습니다.', fx: { skill: 22 }, calls: 1000 },
    { from: 12, to: 15, text: '13~14년차에는 솔빛동에 새 단지가 들어서 길이 또 바뀌었습니다.', fx: { skill: 30 }, calls: 1900 }
  ];

  /* ---------- 반기 카드(3월·9월) ---------- */
  D.CARDS = [
    { id: 'stretch', name: '쉬는 시간 지키기', icon: 'rest', cost: -0.6, from: 1,
      gain: { grade: -0.05 }, eff: '체력 5주에 +3', risk: '피크 사이 한 시간은 콜을 받지 않습니다' },
    { id: 'route', name: '길 공부', icon: 'room', cost: 0.4, from: 1,
      gain: { skill: 0.25 }, mod: { dueTask: { far: 1 } }, eff: '길눈 4주에 +1, 먼 콜 마감 1주 늘어남', risk: '쉬는 날 지도를 들고 동네를 돕니다' },
    { id: 'maintHabit', name: '정비 습관', icon: 'wrench', cost: 0.4, from: 1,
      gain: { safe: 0.18, coin: -0.6 }, mod: { risk: 0.85 }, eff: '안전 6주에 +1, 서둘러 처리 뒤탈 15% 줄어듦', risk: '부품값이 조금씩 듭니다' },
    { id: 'peak', name: '피크 집중', icon: 'bolt', cost: 0.45, from: 1,
      gain: { grade: 0.2, coin: 2 }, mod: { rate: { call: 1.15, bundle: 1.15 } }, eff: '등급 5주에 +1, 통장 주마다 +2만 원', risk: '점심·저녁 피크에 콜이 15% 더 붙습니다' },
    { id: 'mission', name: '미션 챙기기', icon: 'star', cost: 0.6, from: 2,
      gain: { grade: 0.35, coin: 3, safe: -0.1 }, eff: '등급 3주에 +1, 통장 주마다 +3만 원', risk: '건수를 채우느라 안전이 10주에 −1' },
    { id: 'hello', name: '가게 사장들과 인사', icon: 'team', cost: 0.3, from: 1,
      gain: { rep: 0.2 }, mod: { rate: { wait: 1.2 } }, eff: '평판 5주에 +1', risk: '조리 대기 콜이 20% 늘어납니다' },
    { id: 'rest', name: '이틀 쉬기', icon: 'sun', cost: -1.8, from: 1, rest: true,
      gain: { grade: -0.3 }, eff: '체력 주마다 +2', risk: '콜 수입이 20% 줄고 등급이 3주에 −1' },
    { id: 'night', name: '밤 콜 늘리기', icon: 'moon', cost: 0.8, from: 2,
      gain: { coin: 6, safe: -0.15 }, eff: '통장 주마다 +6만 원', risk: '안전이 7주에 −1, 밤길 사고 위험이 커집니다' },
    { id: 'study', name: '자격증 공부', icon: 'cap', cost: 0.6, from: 4,
      gain: { study: 1, skill: 0.1 }, eff: '공부 주마다 +1', risk: '쉬는 날 학원에 갑니다' },
    { id: 'mentor', name: '신입 같이 돌기', icon: 'kid', cost: 0.5, from: 6,
      gain: { rep: 0.25, skill: 0.2 }, eff: '평판 4주에 +1, 길눈 5주에 +1', risk: '내 콜이 조금 늦어집니다' }
  ];

  /* ---------- 근무 시간(해 첫 주), 쓰는 앱(3년차부터) ---------- */
  D.HOURS = [
    { id: 'long', name: '길게(주 60시간)', warn: '주 수입 72만 원쯤, 체력 회복 줄어듦, 콜 25% 더, 사고 위험 커짐', regen: -0.7, mod: { call: 1.25, far: 1.25, bundle: 1.25, apt: 1.2, storm: 1.2 } },
    { id: 'mid', name: '보통(주 45시간)', warn: '주 수입 58만 원쯤' },
    { id: 'short', name: '짧게(주 30시간)', warn: '주 수입 40만 원쯤, 체력 회복 늘어남, 콜 25% 적게', regen: 0.6, mod: { call: 0.75, far: 0.75, bundle: 0.75, apt: 0.8, storm: 0.8 } }
  ];
  D.APPS = [
    { id: 'one', name: '달리미 하나', warn: '등급 보상이 그대로' },
    { id: 'two', name: '두 앱 같이', warn: '수입 +8%, 콜 15% 더, 등급과 안전이 조금 더 빨리 줄어듦', mod: { call: 1.15, bundle: 1.15 } },
    { id: 'sub', name: '콜마루 하나', warn: '등급 보상 없음(등급 배율 1), 수입 5% 줄어듦' }
  ];
  D.ASSIGN_META = { hours: { from: 2, first: 'mid' }, apps: { from: 3, first: 'one' } };

  D.WARN_EVENTS = [
    { id: 'h_long', when: { hours: 'long', week: 18 }, p: 0.6, text: '긴 근무가 이어져 저녁마다 어깨가 결립니다.', fx: { hp: -5 }, okText: '피크 사이에 꼭 밥을 먹었습니다.' },
    { id: 'h_long2', when: { hours: 'long', week: 36 }, p: 0.5, text: '피곤한 날 브레이크를 늦게 잡을 뻔했습니다.', fx: { safe: -4 }, okText: '졸릴 때는 쉼터에서 20분 쉬었습니다.' },
    { id: 'h_short', when: { hours: 'short', week: 24 }, p: 0.5, text: '근무가 짧아 이번 달 등급 기준에 못 미쳤습니다.', fx: { grade: -4 }, okText: '짧게 일해도 피크 시간은 지켰습니다.' },
    { id: 'a_two', when: { apps: 'two', week: 20 }, p: 0.5, text: '두 앱 화면을 번갈아 보다 수락 버튼을 잘못 눌렀습니다.', fx: { rep: -3, safe: -2 }, okText: '두 앱 알림 소리를 다르게 바꿔 두었습니다.' },
    { id: 'a_sub', when: { apps: 'sub', week: 22 }, p: 0.5, text: '콜마루만 쓰는 사이 달리미 단골 가게 콜이 다른 라이더에게 갔습니다.', fx: { rep: -2 }, okText: '단골 가게에는 콜마루로 바꿨다고 미리 알렸습니다.' }
  ];

  /* ---------- 노하우 ---------- */
  D.KNOWHOW = [
    { id: 'shortcut', name: '지름길 수첩', icon: 'room', text: '먼 콜에 드는 체력이 25% 줄어듭니다.', mod: { cost: { far: 0.75 } } },
    { id: 'bundleOrder', name: '묶음 순서', icon: 'flag', text: '묶음 콜에 드는 체력이 25% 줄어듭니다.', mod: { cost: { bundle: 0.75 } } },
    { id: 'waitCall', name: '가게에 미리 전화', icon: 'bell', text: '조리 대기 마감이 1주 늘어납니다.', mod: { dueTask: { wait: 1 } } },
    { id: 'gateCode', name: '단지 출입 메모', icon: 'note', text: '단지·원룸 배달에 드는 체력이 25% 줄어듭니다.', mod: { cost: { apt: 0.75 } } },
    { id: 'rainGear', name: '빗길 장비 상자', icon: 'sun', text: '궂은 날 콜에 드는 체력이 25% 줄어듭니다.', mod: { cost: { storm: 0.75 } } },
    { id: 'toolKit', name: '공구 주머니', icon: 'wrench', text: '오토바이 점검에 드는 체력이 30% 줄어듭니다.', mod: { cost: { maint: 0.7 } } },
    { id: 'receipt', name: '영수증 봉투', icon: 'doc', text: '정산·장부에 드는 체력이 30% 줄어듭니다.', mod: { cost: { book: 0.7 } } },
    { id: 'slowStart', name: '출발 전 한 번 더', icon: 'flag', text: '서둘러 처리한 일의 뒤탈이 25% 줄어듭니다.', mod: { risk: 0.75 } },
    { id: 'lunchNap', name: '점심 뒤 낮잠', icon: 'moon', text: '체력이 10주에 3 더 돌아옵니다.', mod: { regen: 0.3 } },
    { id: 'faces', name: '가게 얼굴 익히기', icon: 'heart', text: '평판이 8주에 1씩 올라갑니다.', mod: { gain: { rep: 0.12 } } },
    { id: 'callRule', name: '콜 고르는 기준', icon: 'star', text: '동네 콜 마감이 1주 늘어납니다.', mod: { dueTask: { call: 1 } } },
    { id: 'seatFit', name: '안장 높이 맞추기', icon: 'rest', text: '동네 콜에 드는 체력이 20% 줄어듭니다.', mod: { cost: { call: 0.8 } } }
  ];

  /* 고른 선택이 남기는 지속 효과(pack 이 켜는 깃발 포함) */
  D.FLAGS = {
    /* 단계(pack 이 켬) */
    ph0: { due: 2, gainMul: { skill: 1.25 }, rate: { call: 1.1, far: 0.8, bundle: 0.6, wait: 1.1, apt: 1.0, maint: 1.1, book: 0.8, desk: 0.01, learn: 0.01 } },
    ph1: { rate: { call: 1.0, far: 1.0, bundle: 1.1, desk: 0.01, learn: 0.01 } },
    ph2: { cost: { all: 1.15 }, rate: { bundle: 1.1, book: 1.1 } },
    ph3: { cost: { all: 1.3 }, rate: { call: 0.9, book: 1.2 } },
    ph4: { cost: { all: 1.4 }, rate: { call: 0.85, book: 1.2 } },
    /* 길(pack 이 켬) */
    pc_app: { rate: { call: 1.1, bundle: 1.3, far: 1.1, desk: 0.01, learn: 0.01 } },
    pc_branch: { rate: { call: 1.0, bundle: 1.0, far: 0.9, wait: 1.1, desk: 0.6, learn: 0.01 } },
    pc_shop: { rate: { call: 0.7, bundle: 0.4, far: 0.5, wait: 1.3, apt: 0.8, storm: 0.8, desk: 0.01, learn: 0.01 }, gainMul: { safe: 1.2 } },
    pc_prep: { rate: { call: 0.6, bundle: 0.5, far: 0.6, apt: 0.7, storm: 0.7, maint: 1.3, learn: 1.6, desk: 0.01 }, regen: 0.4 },
    brLead: { rate: { desk: 2.2, call: 0.7, bundle: 0.7 } },
    boss: { rate: { desk: 2.6, book: 1.6, call: 0.4, bundle: 0.3, far: 0.4, storm: 0.5 } },
    owner: { rate: { wait: 0.3, call: 0.5, book: 1.8, desk: 1.2, bundle: 0.2, far: 0.3 } },
    garage: { rate: { maint: 2.2, learn: 0.8, book: 1.4, call: 0.2, bundle: 0.1, far: 0.2, apt: 0.2, storm: 0.2 } },
    /* 철(pack 이 켬): 궂은 날 콜은 장마·폭염·겨울에만 */
    m_wet: { rate: { storm: 1.6 } },
    m_dry: { rate: { storm: 0.05 } },
    /* 사고 뒤 치료로 쉬는 주(pack 이 켬) */
    hurt: { rate: { call: 0.1, far: 0.1, bundle: 0.1, apt: 0.1, storm: 0.1, wait: 0.1 } },
    /* 딜레마가 남기는 것 */
    shortHours: {},
    master: { gainMul: { grade: 1.1 } },
    brTrain: { rate: { desk: 1.4 }, gain: { safe: 0.05 } },
    unionSafe: {},
    thanks: {}
  };

  /* ---------- 올해 목표 ----------
     kind: good(올해 제대로 마친 일) | res | coinEnd(해 끝 통장) | path(길마다) */
  D.GOALS = {
    y1: { text: '제대로 마친 일 12건', kind: 'good', target: 12 },
    y2: { text: '등급 65', kind: 'res', id: 'grade', target: 65 },
    y3: { text: '해 끝 통장 1800만 원', kind: 'coinEnd', target: 1800 },
    y4: { text: '평판 74', kind: 'res', id: 'rep', target: 74 },
    y6: { text: '길마다', kind: 'path', target: 1,
      app: { text: '등급 76', kind: 'res', id: 'grade', target: 76 }, branch: { text: '평판 70', kind: 'res', id: 'rep', target: 70 },
      shop: { text: '평판 72', kind: 'res', id: 'rep', target: 72 }, prep: { text: '공부 30', kind: 'cnt', id: 'study', target: 30 } },
    y8: { text: '안전 70', kind: 'res', id: 'safe', target: 70 },
    y10: { text: '해 끝 통장 4500만 원', kind: 'coinEnd', target: 4500 },
    y12: { text: '길마다', kind: 'path', target: 1,
      app: { text: '등급 78', kind: 'res', id: 'grade', target: 78 }, branch: { text: '평판 74', kind: 'res', id: 'rep', target: 74 },
      shop: { text: '평판 76', kind: 'res', id: 'rep', target: 76 }, prep: { text: '공부 55', kind: 'cnt', id: 'study', target: 55 } },
    y15: { text: '안전 58', kind: 'res', id: 'safe', target: 58 }
  };
  /* v32: 새 판 목표. 고르는 창이 가르는 등급·길눈·안전·평판을 번갈아(1년차는 위와 같음) */
  D.GOALS2 = {
    y2: { text: '등급 59', kind: 'res', id: 'grade', target: 59 },
    y3: { text: '길눈 112', kind: 'res', id: 'skill', target: 112 },
    y4: { text: '등급 54', kind: 'res', id: 'grade', target: 54 },
    y6: { text: '길눈 213', kind: 'res', id: 'skill', target: 213 },
    y8: { text: '평판 85', kind: 'res', id: 'rep', target: 85 },
    y10: { text: '안전 65', kind: 'res', id: 'safe', target: 65 },
    y12: { text: '평판 75', kind: 'res', id: 'rep', target: 75 },
    y15: { text: '평판 71', kind: 'res', id: 'rep', target: 71 }
  };

  /* ---------- 딜레마 ---------- */
  function FL(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function ST(ax, v) { return function (S) { return !!(S.st && S.st[ax] === v); }; }
  function RIDE(v) { return function (S) { return (S.ride || (S.st && S.st.ride)) === v; }; }
  D.DILEMMAS = [
    /* ===== 입문(1~2년차): 내 몸과 등급, 길을 모르는 콜 ===== */
    { id: 'r_first', year: 1, week: 3, tag: '첫 콜',
      title: '첫 콜이 먼 곳',
      text: '앱을 켜자 첫 콜이 떴습니다. 바람고개 꼭대기 동까지 4km, 배달료는 기본 금액입니다. 아직 그쪽 길을 모릅니다. 쉼터에는 3년째 이 동네를 도는 선배 라이더 도하가 있습니다.',
      choices: [
        { label: '받는다', fx: { grade: 3, hp: -5, skill: 2 }, out: [{ p: 0.3, fx: { rep: -2 }, news: '길을 두 번 잘못 들어 12분 늦게 도착했습니다.' }, { p: 0.7, fx: { coin: 1 } }], lean: 'call' },
        { label: '넘기고 가까운 콜을 기다린다', fx: { grade: -3, hp: 1 }, lean: 'calc' },
        { label: '도하에게 길을 묻고 받는다', fx: { grade: 2, hp: -4, rep: 2, skill: 3 }, flag: 'askDoha', note: '쉼터의 도하가 기억해 둠', lean: 'people' }
      ] },
    { id: 'r_ins', year: 1, week: 6, tag: '보험', keep: true,
      title: '보험을 고른다',
      text: '유상운송 보험이 의무가 되었습니다. 시간제 보험은 배달하는 시간에만 적용되고, 연간 종합보험은 비싸지만 사고가 나면 내 부담이 적습니다.',
      choices: [
        { label: '시간제 보험', fx: { coin: -5 }, ins: 'time', note: '달마다 5만 원 · 사고 때 내 부담 큼', lean: 'calc' },
        { label: '연간 종합보험', fx: { coin: -9 }, ins: 'full', note: '달마다 8만 원 · 사고 때 내 부담 작음', lean: 'safe' },
        { label: '전면 번호판을 달고 종합보험', fx: { coin: -18, safe: 3 }, ins: 'plate', note: '장착비 · 달마다 7만 원', lean: 'safe' }
      ] },
    { id: 'r_wait1', year: 1, week: 10, tag: '조리 대기', keep: true,
      title: '골목 끝 새 가게',
      text: '지난달 문을 연 골목 끝 새 가게 앞에서 12분째 기다립니다. 주방 벽에 주문서가 여섯 장 꽂혀 있고, 알바 새봄이 몇 번이나 고개를 숙입니다. 다음 콜이 이미 잡혀 있습니다.',
      choices: [
        { label: '끝까지 기다린다', fx: { rep: 3, grade: -2, hp: -2 }, flag: 'waitStay', lean: 'people' },
        { label: '픽업을 취소하고 다음 콜로 간다', fx: { coin: 2, rep: -3 }, out: [{ p: 0.4, fx: { grade: -2 }, news: '취소가 잦다는 안내가 앱에 떴습니다.' }, { p: 0.6, fx: {} }], lean: 'call' },
        { label: '조리 시간 설정을 늘려 달라고 말한다', fx: { rep: 1, hp: -1, grade: -1 }, flag: 'waitTalk', note: '사장이 메모해 둠', lean: 'calc' },
        { label: '앱 고객센터에 대기 신고를 남긴다', fx: { coin: 1, rep: -2, hp: 1 }, note: '대기 보상 1천 원 남짓', lean: 'self' }
      ] },
    { id: 'r_grade1', year: 1, week: 16, tag: '등급',
      title: '12건 모자람',
      text: '이번 주 건수가 달리미 골드 기준에 12건 모자랍니다. 등급이 내려가면 다음 달 프로모션 보상이 줄어듭니다. 저녁 피크가 끝난 지 한 시간이 지났습니다.',
      choices: [
        { label: '밤 늦게까지 채운다', fx: { grade: 6, hp: -9, coin: 4, safe: -1 }, lean: 'call' },
        { label: '이번 주는 내려놓는다', fx: { grade: -5, hp: 3 }, lean: 'self' },
        { label: '콜마루 앱도 켜서 건수를 섞는다', fx: { coin: 5, grade: 2, safe: -3, hp: -4 }, flag: 'mixApps', note: '두 앱 화면을 번갈아 봄', lean: 'calc' }
      ] },
    { id: 'r_rain1', year: 1, week: 20, tag: '장마', keep: true,
      title: '첫 폭우 밤',
      text: '장마 첫 폭우입니다. 기상할증이 붙어 콜마다 1천 원씩 더 붙고 주문도 평소보다 많습니다. 가게들은 라이더가 모자라 접수를 잠시 멈출지 고민합니다. 길에는 물이 고였습니다.',
      choices: [
        { label: '우비를 입고 나간다', fx: { coin: 9, hp: -7, safe: -3 }, out: [{ p: 0.2, fx: { safe: -4, coin: -8 }, news: '물웅덩이를 지나다 오토바이 앞 덮개가 깨졌습니다.' }, { p: 0.8, fx: { grade: 2 } }], lean: 'call' },
        { label: '오늘 밤은 쉰다', fx: { hp: 4, grade: -3 }, lean: 'self' },
        { label: '가까운 콜만 천천히 받는다', fx: { coin: 4, hp: -3, grade: -1 }, lean: 'safe' },
        { label: '단골 솔빛통닭 콜만 받는다', fx: { coin: 3, rep: 3, hp: -4 }, flag: 'rainJin', note: '진 사장이 기억해 둠', lean: 'people' }
      ] },
    { id: 'r_night', year: 1, week: 24, tag: '선배',
      title: '밤 묶음 요령',
      text: '도하가 저녁 피크 뒤 같이 한 바퀴 돌며 묶음 배달 요령을 알려 주겠다고 합니다. 밤 11시까지 걸립니다.',
      alt: [{ when: FL('askDoha'), text: '첫 콜 때 길을 알려 준 도하가 이번에는 저녁 피크 뒤 같이 돌며 묶음 배달 요령을 알려 주겠다고 합니다. 밤 11시까지 걸립니다.' }],
      choices: [
        { label: '따라간다', fx: { skill: 4, rep: 2, hp: -7 }, flag: 'dohaNight', lean: 'people' },
        { label: '사양하고 일찍 들어간다', fx: { hp: 3, rep: -1 }, lean: 'self' },
        { label: '요령만 듣고 혼자 해 본다', fx: { skill: 2, safe: -2, coin: 2 }, lean: 'calc' },
        { label: '그 시간에 콜을 더 받는다', fx: { coin: 4, grade: 2, hp: -5 }, lean: 'call' }
      ] },
    { id: 'r_photo', year: 1, week: 30, tag: '배달 완료', keep: true,
      title: '못 받았다는 손님',
      text: '솔빛마을 1104호 문 앞에 두고 배달 완료 사진을 찍었는데, 손님이 음식을 못 받았다고 앱에 남겼습니다. 가게는 다시 만들지 정해야 하고, 다시 가는 시간은 내 몫입니다.',
      choices: [
        { label: '사진을 보내 설명한다', fx: { hp: -1 }, out: [{ p: 0.5, fx: { rep: 2 }, news: '사진 속 문 번호가 맞다는 것이 확인되었습니다.' }, { p: 0.5, fx: { rep: -3, grade: -2 }, news: '확인이 늦어져 낮은 평가가 남았습니다.' }], lean: 'calc' },
        { label: '다시 가서 같이 찾아본다', fx: { hp: -4, coin: -1 }, out: [{ p: 0.6, fx: { rep: 4 }, flag: 'photoFound', news: '현관 옆 택배 상자 뒤에서 음식 봉투를 찾았습니다.' }, { p: 0.4, fx: { rep: 1 }, news: '끝내 찾지 못했지만 손님이 고맙다고 했습니다.' }], lean: 'people' },
        { label: '고객센터에 맡긴다', fx: { hp: 1, grade: -2 }, lean: 'self' },
        { label: '다음부터 문 번호까지 찍는다', fx: { hp: -1, skill: 1 }, flag: 'photoHabit', out: [{ p: 0.5, fx: { rep: -2 }, news: '이번 건은 낮은 평가가 남았습니다.' }, { p: 0.5, fx: {} }], lean: 'safe' }
      ] },

    { id: 'r_bundle', year: 2, week: 6, tag: '묶음 배달', keep: true,
      title: '둘째 집 찜닭',
      text: 'AI 배차가 두 집을 묶어 줬습니다. 첫 집은 든든덮밥, 둘째 집은 온기찜닭입니다. 순서대로 가면 찜닭은 20분 늦게 닿고, 식었다는 리뷰는 가게에 남습니다.',
      choices: [
        { label: '묶음 그대로 받는다', fx: { coin: 6, grade: 2, hp: -5 }, out: [{ p: 0.4, fx: { rep: -4 }, news: '둘째 집 손님이 "다 식었다"는 리뷰를 가게에 남겼습니다.' }, { p: 0.6, fx: {} }], lean: 'call' },
        { label: '한 집만 받고 하나는 넘긴다', fx: { coin: 2, grade: -2, hp: -2 }, lean: 'self' },
        { label: '둘째 집 손님에게 먼저 늦는다고 알린다', fx: { coin: 5, rep: 2, hp: -6 }, flag: 'bundleMsg', lean: 'people' },
        { label: '찜닭 집부터 가고 덮밥은 보온 가방 깊이', fx: { coin: 5, skill: 2, hp: -5 }, out: [{ p: 0.3, fx: { rep: -3 }, news: '덮밥 손님이 늦었다고 남겼습니다.' }, { p: 0.7, fx: { rep: 1 } }], lean: 'calc' }
      ] },
    { id: 'r_heat', year: 2, week: 22, tag: '폭염',
      title: '한낮 34도',
      text: '한낮 기온이 34도입니다. 기상할증이 붙고 주문도 늘었지만 쉼터 그늘에는 라이더가 가득합니다.',
      choices: [
        { label: '할증을 받으며 계속 돈다', fx: { coin: 8, hp: -9, grade: 2 }, lean: 'call' },
        { label: '해 질 녘까지 쉰다', fx: { hp: 4, grade: -3 }, lean: 'self' },
        { label: '물과 얼음을 챙기며 짧게 돈다', fx: { coin: 3, hp: -4, safe: 2 }, lean: 'safe' },
        { label: '쉼터에 얼음물 상자를 같이 마련한다', fx: { coin: -3, rep: 4, hp: -1 }, flag: 'iceBox', lean: 'people' }
      ] },
    { id: 'r_reject', year: 2, week: 28, tag: '배차', keep: true,
      title: '먼 가게 콜이 잇달아',
      text: 'AI 배차가 한 시간째 먼 가게 콜만 줍니다. 라이더들 사이에서는 거절하면 배차가 늦어진다는 이야기가 돕니다. 회사는 배차가 늦어 주문이 취소되면 회사가 손실을 낸다고 설명합니다. 그 가게에는 조리를 끝낸 음식이 기다립니다.',
      choices: [
        { label: '다 받는다', fx: { grade: 4, hp: -7, coin: 3 }, lean: 'call' },
        { label: '먼 콜은 거절한다', fx: { grade: -6, hp: 2 }, lean: 'self' },
        { label: '고객센터에 배차 문의를 남긴다', fx: { grade: -2, hp: -1 }, out: [{ p: 0.3, fx: { grade: 3 }, news: '다음 날부터 배차 거리가 조금 짧아졌습니다.' }, { p: 0.7, fx: {} }], lean: 'calc' },
        { label: '라이더 단체 대화방에 알린다', fx: { rep: 3, grade: -2 }, flag: 'rejectShare', lean: 'people' }
      ] },
    { id: 'r_mate', year: 2, week: 34, tag: '선배',
      title: '도하가 쉬는 동안',
      text: '도하가 허리 치료로 한 달 쉬게 되었습니다. 늘 맡던 온기찜닭 저녁 콜을 대신 받아 달라고 부탁합니다.',
      alt: [{ when: FL('askDoha'), text: '첫 콜 때 길을 알려 준 도하가 허리 치료로 한 달 쉬게 되었습니다. 늘 맡던 온기찜닭 저녁 콜을 대신 받아 달라고 부탁합니다.' }],
      choices: [
        { label: '맡는다', fx: { rep: 5, hp: -6, coin: 4 }, flag: 'dohaHelp', lean: 'people' },
        { label: '내 콜도 벅차다고 말한다', fx: { rep: -3, hp: 1 }, lean: 'self' },
        { label: '번개대행 지사에 사람을 부탁한다', fx: { rep: 2, hp: -2 }, flag: 'ohMet', note: '오 지사장과 처음 통화', lean: 'calc' },
        { label: '맡고 산재 신청도 같이 알아봐 준다', fx: { rep: 6, hp: -8 }, flag: 'dohaHelp', out: [{ p: 0.6, fx: { skill: 1 }, news: '도하가 산재로 치료비를 받았습니다.' }, { p: 0.4, fx: {}, news: '서류가 모자라 도하가 다시 신청했습니다.' }], lean: 'safe' }
      ] },
    { id: 'r_fee', year: 2, week: 40, tag: '배달료', keep: true,
      title: '배달료가 바뀐다',
      text: '달리미가 배달료를 바꿉니다. 기본 배달료는 내려가고 거리 할증은 올라갑니다. 손님이 내는 배달팁, 가게가 내는 배달비, 내가 받는 배달료는 서로 다른 돈입니다. 회사는 평균이 오른다고 하고, 라이더들 사이에서는 줄었다는 말이 많습니다.',
      choices: [
        { label: '먼 콜 위주로 바꾼다', fx: { coin: 6, safe: -3, hp: -4 }, lean: 'call' },
        { label: '콜마루 비중을 늘린다', fx: { grade: -4, coin: 2 }, flag: 'moreColmaru', lean: 'self' },
        { label: '석 달 정산을 비교해 본다', fx: { hp: -2, skill: 1 }, flag: 'feeCompare', note: '석 달 뒤 결과가 나옴', lean: 'calc' },
        { label: '모임에서 정산표를 모은다', fx: { rep: 3, hp: -3 }, flag: 'feeShare', lean: 'people' }
      ] },

    /* ===== 고수(3~4년차): 두 앱·묶음·미션 ===== */
    { id: 'r_free', year: 3, week: 10, tag: '무료배달', keep: true,
      title: '무료배달 주문이 늘었다',
      text: '골목 가게 여러 곳이 무료배달을 내걸었습니다. 손님이 내던 배달비가 0원이 된 만큼 그 돈은 가게와 앱이 나눠 냅니다. 콜은 많아졌고 AI 배차는 묶음을 자주 줍니다.',
      choices: [
        { label: '묶음 위주로 건수를 늘린다', fx: { coin: 6, grade: 3, hp: -7 }, out: [{ p: 0.3, fx: { rep: -3 }, news: '묶음 둘째 집에서 식었다는 말이 나왔습니다.' }, { p: 0.7, fx: {} }], lean: 'call' },
        { label: '단건만 받는다', fx: { coin: -2, rep: 2, hp: -2 }, lean: 'safe' },
        { label: '점심은 쉬고 저녁에 몰아 돈다', fx: { hp: 3, grade: -3, coin: 2 }, lean: 'calc' },
        { label: '단골 가게 콜을 먼저 받는다', fx: { rep: 3, coin: 2, grade: -2 }, lean: 'people' }
      ] },
    { id: 'r_mission', year: 3, week: 16, tag: '미션',
      title: '3시간 9건',
      text: '달리미가 미션을 띄웠습니다. 저녁 6시부터 3시간 안에 9건을 하면 2만 원을 더 줍니다. 평소에는 3시간에 7건쯤 합니다.',
      choices: [
        { label: '도전한다', fx: { hp: -6, safe: -3 }, out: [{ p: 0.55, fx: { coin: 6, grade: 3 }, news: '9건을 채워 미션 보상을 받았습니다.' }, { p: 0.45, fx: { coin: 2 }, news: '8건에서 시간이 끝났습니다.' }], lean: 'call' },
        { label: '평소대로 한다', fx: { hp: -2, coin: 2 }, lean: 'safe' },
        { label: '도하와 묶음을 나눠 둘 다 채운다', fx: { hp: -5, rep: 3 }, out: [{ p: 0.7, fx: { coin: 5 }, news: '둘 다 미션을 채웠습니다.' }, { p: 0.3, fx: { coin: 1, rep: -1 }, news: '도하만 채웠습니다.' }], lean: 'people' },
        { label: '미션 시간을 피해 쉰다', fx: { hp: 3, grade: -2 }, lean: 'self' }
      ] },
    { id: 'r_union', year: 3, week: 30, tag: '라이더 모임',
      title: '모임 가입 권유',
      text: '쉼터에서 "솔빛 라이더 모임" 사람들이 가입을 권합니다. 달마다 회비 1만 원이고, 앱 회사와 이야기할 때 같이 나선다고 합니다. 회사는 라이더 단체와 대화하고 있다고 밝혀 왔습니다.',
      alt: [{ when: FL('rejectShare'), text: '지난해 배차 이야기를 함께 나눴던 단체 대화방 사람들이 "솔빛 라이더 모임" 가입을 권합니다. 달마다 회비 1만 원이고, 회사는 라이더 단체와 대화하고 있다고 밝혀 왔습니다.' }],
      choices: [
        { label: '가입한다', fx: { rep: 3 }, flag: 'unionIn', note: '달마다 회비 1만 원', lean: 'people' },
        { label: '가입하지 않는다', fx: { hp: 1, grade: 1 }, lean: 'self' },
        { label: '쉼터 모임에만 가끔 나간다', fx: { rep: 1, hp: -1, skill: 1 }, lean: 'calc' },
        { label: '모임의 안전교육 날을 맡는다', fx: { rep: 2, safe: 3, hp: -3 }, flag: 'unionSafe', lean: 'safe' }
      ] },

    { id: 'r_ohjoin', year: 4, week: 8, tag: '지사', keep: true,
      title: '오 지사장의 제안',
      text: '번개대행 솔빛지사 오 지사장이 지사 소속으로 오라고 권합니다. 지사가 가게들과 직접 계약해 가게배달을 맡고 단가는 지사가 정합니다. 가게들은 대행료를 내야 해서 고민한다고 합니다.',
      alt: [{ when: FL('ohMet'), text: '도하 일로 처음 통화했던 오 지사장이 지사 소속으로 오라고 권합니다. 지사가 가게들과 직접 계약해 가게배달을 맡고 단가는 지사가 정합니다. 가게들은 대행료를 내야 해서 고민한다고 합니다.' }],
      choices: [
        { label: '하루 지사 콜을 받아 본다', fx: { hp: -4, rep: 3, skill: 1 }, flag: 'ohTry', note: '갈림길에서 지사 길 조건이 낮아짐', lean: 'people' },
        { label: '단가표부터 받아 비교한다', fx: { hp: -2, skill: 2 }, flag: 'ohTable', lean: 'calc' },
        { label: '정중히 거절한다', fx: { grade: 2, rep: -1 }, lean: 'call' }
      ] },
    { id: 'r_hire', year: 4, week: 14, tag: '직고용', keep: true,
      title: '진 사장의 제안',
      text: '솔빛통닭 진 사장이 전담 라이더가 되어 달라고 합니다. 주급을 정해 주고 보험도 가게가 챙기지만, 그 시간에는 다른 콜을 받을 수 없습니다.',
      alt: [{ when: FL('rainJin'), text: '폭우 날 솔빛통닭 콜을 끝까지 받아 준 일을 기억한다며 진 사장이 전담 라이더가 되어 달라고 합니다. 주급을 정해 주고 보험도 가게가 챙기지만, 그 시간에는 다른 콜을 받을 수 없습니다.' }],
      choices: [
        { label: '생각해 보겠다고 한다', fx: { rep: 2 }, flag: 'jinOffer', note: '갈림길에서 직고용 조건이 낮아짐', lean: 'safe' },
        { label: '점심만 맡겠다고 한다', fx: { coin: 5, grade: -3, rep: 2, hp: -3 }, flag: 'jinLunch', lean: 'calc' },
        { label: '정중히 거절한다', fx: { grade: 2, rep: -1 }, lean: 'call' },
        { label: '도하를 대신 소개한다', fx: { rep: 3, hp: -1 }, flag: 'jinDoha', lean: 'people' }
      ] },
    { id: 'r_bike', year: 4, week: 20, tag: '오토바이',
      title: '오토바이를 바꿀 때',
      text: '중고로 산 오토바이가 8만 km를 넘었습니다. 정비소는 엔진을 통째로 손보거나 바꾸라고 합니다.',
      alt: [
        { when: RIDE('lease'), text: '리스 계약이 끝나 갑니다. 타던 오토바이를 사들이거나, 새로 리스하거나, 반납해야 합니다.' },
        { when: RIDE('ev'), text: '전기 스쿠터 배터리가 처음보다 덜 갑니다. 렌탈 회사는 새 모델로 바꾸면 달마다 5만 원을 더 받겠다고 합니다.' }
      ],
      choices: [
        { when: RIDE('used'), label: '엔진을 손본다', fx: { coin: -60, safe: 6 }, lean: 'calc' },
        { when: RIDE('used'), label: '새 오토바이를 할부로 산다', fx: { coin: -30, safe: 12 }, flag: 'newBike', note: '달마다 할부 20만 원, 2년', lean: 'safe' },
        { when: RIDE('used'), label: '그대로 탄다', fx: { hp: -1 }, out: [{ p: 0.35, delay: 6, fx: { coin: -40, hp: -5 }, news: '퇴근길에 엔진이 멈춰 견인했습니다.' }, { p: 0.65, fx: { coin: 2 } }], lean: 'call' },
        { when: RIDE('lease'), label: '타던 오토바이를 사들인다', fx: { coin: -80, safe: 2 }, flag: 'leaseOwn', note: '달마다 리스료 없음', lean: 'calc' },
        { when: RIDE('lease'), label: '새로 리스한다', fx: { coin: -10, safe: 10 }, note: '리스료 그대로', lean: 'safe' },
        { when: RIDE('lease'), label: '반납하고 전기 스쿠터로', fx: { coin: -5, safe: 4, hp: -2 }, flag: 'toEv', note: '달마다 32만 원 · 기름값이 적음', lean: 'self' },
        { when: RIDE('ev'), label: '새 모델로 바꾼다', fx: { coin: -5, safe: 8 }, flag: 'evNew', note: '달마다 +5만 원', lean: 'safe' },
        { when: RIDE('ev'), label: '그대로 탄다', fx: { hp: -2 }, out: [{ p: 0.4, fx: { grade: -3, hp: -3 }, news: '배터리가 모자라 저녁 피크 한가운데 교환소에 다녀왔습니다.' }, { p: 0.6, fx: { coin: 2 } }], lean: 'call' },
        { when: RIDE('ev'), label: '중고 오토바이를 산다', fx: { coin: -70, safe: -2 }, flag: 'toUsed', note: '달마다 렌탈비 없음 · 기름값', lean: 'calc' }
      ] },
    { id: 'r_match', year: 4, week: 32, tag: '큰 경기 날', keep: true,
      title: '경기 날 밤',
      text: '큰 경기가 있는 밤입니다. 치킨과 야식 주문이 평소의 두 배이고, 가게마다 주문서가 쌓여 조리 대기가 길어졌습니다. 거리 할증도 붙었습니다.',
      choices: [
        { label: '끝까지 돈다', fx: { coin: 12, grade: 3, hp: -10, safe: -3 }, lean: 'call' },
        { label: '경기가 끝나기 전에 접는다', fx: { coin: 4, hp: -2 }, lean: 'self' },
        { label: '솔빛통닭과 단골 가게 콜만 받는다', fx: { coin: 6, rep: 4, hp: -6 }, lean: 'people' },
        { label: '조리 대기가 짧은 가게만 골라 받는다', fx: { coin: 8, hp: -6, rep: -2 }, lean: 'calc' }
      ] },

    /* ===== 길(6~8년차) ===== */
    { id: 'r_rookie', year: 6, week: 10, tag: '신입',
      title: '은재의 질문',
      text: '하람대 학생 은재가 부업으로 배달을 시작했습니다. 쉼터에서 처음 한 달을 어떻게 하면 좋은지 묻습니다.',
      choices: [
        { label: '안전 요령부터 알려 준다', fx: { rep: 3, safe: 2, hp: -2 }, flag: 'eunSafe', lean: 'safe' },
        { label: '돈 되는 시간대를 알려 준다', fx: { rep: 1, coin: 2 }, flag: 'eunMoney', lean: 'calc' },
        { label: '한 바퀴 같이 돈다', fx: { rep: 5, hp: -6, grade: -2 }, flag: 'eunRide', lean: 'people' },
        { label: '앱 교육 영상을 보라고만 한다', fx: { hp: 1, rep: -2, grade: 1 }, lean: 'call' }
      ] },
    { id: 'r_body', year: 6, week: 38, tag: '몸',
      title: '손목과 허리',
      text: '몇 주째 손목이 저리고 아침마다 허리가 굳습니다. 병원은 두 주 쉬며 물리치료를 받으라고 합니다.',
      choices: [
        { label: '두 주 쉬며 치료한다', fx: { hp: 10, coin: -20, grade: -4 }, lean: 'self' },
        { label: '치료를 미루고 일한다', fx: { hp: 4, coin: 3 }, out: [{ p: 0.5, delay: 8, fx: { hp: -10 }, news: '두 달 뒤 통증이 다시 심해져 결국 쉬었습니다.' }, { p: 0.5, fx: {} }], lean: 'call' },
        { label: '근무 시간을 줄인다', fx: { hp: 5, coin: -6 }, flag: 'shortHours', note: '다음 해부터 짧게가 기본', lean: 'safe' },
        { label: '질병 산재 상담을 받아 본다', fx: { hp: 3, coin: -2 }, out: [{ p: 0.4, fx: { coin: 15 }, news: '산재로 치료비 일부를 받았습니다.' }, { p: 0.6, fx: {}, news: '일과 관련된 것인지 자료가 더 필요하다는 답을 들었습니다.' }], lean: 'calc' }
      ] },
    { id: 'r_snow', year: 6, week: 42, tag: '폭설', keep: true,
      title: '접수 제한',
      text: '밤새 눈이 쌓였습니다. 달리미는 이 지역 가게 주문 접수를 잠시 막았고, 콜마루는 열려 있습니다. 가게들은 접수를 언제 다시 열지 보고 있습니다.',
      choices: [
        { label: '콜마루 콜을 받으러 나간다', fx: { coin: 8, hp: -6, safe: -4 }, out: [{ p: 0.25, fx: { coin: -10, hp: -4 }, news: '눈길에 세워 둔 오토바이가 쓰러져 거울이 깨졌습니다.' }, { p: 0.75, fx: { grade: 1 } }], lean: 'call' },
        { label: '오늘은 쉰다', fx: { hp: 5, coin: -3 }, lean: 'self' },
        { label: '단골 가게 몇 건만 걸어서 간다', fx: { rep: 4, hp: -6, coin: 2 }, lean: 'people' },
        { label: '쉼터 앞 눈을 같이 치운다', fx: { rep: 2, hp: -4, safe: 2 }, lean: 'safe' }
      ] },
    { id: 'r_insup', year: 8, week: 6, tag: '보험',
      title: '보험 갱신',
      text: '보험 갱신 안내가 왔습니다. 운행 기록 장치(DTG)를 달면 보험료를 깎아 준다고 합니다.',
      alt: [{ when: function (S) { return (S.cnt && S.cnt.crash || 0) >= 1; }, text: '사고 처리 이력 때문에 올해 보험료가 올랐습니다. 운행 기록 장치(DTG)를 달면 조금 깎아 준다고 합니다.' }],
      choices: [
        { label: '운행 기록 장치를 단다', fx: { coin: -15, safe: 3 }, flag: 'dtg', note: '달마다 보험료 −1만 원', lean: 'safe' },
        { label: '그대로 갱신한다', fx: { coin: -2, hp: 1 }, lean: 'self' },
        { label: '시간제 보험으로 바꾼다', fx: { coin: 4 }, ins: 'time', note: '달마다 줄고 사고 때 내 부담이 커짐', lean: 'calc' },
        { label: '모임 단체 보험을 알아본다', fx: { hp: -2, rep: 1 }, out: [{ p: 0.5, fx: { coin: 6 }, news: '모임 단체 할인으로 보험료를 조금 줄였습니다.' }, { p: 0.5, fx: {}, news: '조건이 맞지 않았습니다.' }], lean: 'people' }
      ] },

    /* ===== 고참(10~12년차) ===== */
    { id: 'r_rest', year: 10, week: 20, tag: '쉼',
      title: '한 해 쉬어 갈까',
      text: '10년 가까이 거의 쉬지 않고 탔습니다. 통장을 보면 두 달은 쉴 수 있습니다.',
      choices: [
        { label: '두 달 쉰다', fx: { hp: 20, coin: -30, grade: -6 }, flag: 'longRest', lean: 'self' },
        { label: '그대로 탄다', fx: { coin: 4, hp: -3 }, lean: 'call' },
        { label: '짧게 일하며 자격증 공부를 한다', fx: { study: 3, coin: -8, hp: 3 }, lean: 'calc' },
        { label: '도하·은재와 근무를 나눠 쉬는 날을 늘린다', fx: { hp: 8, rep: 2, coin: -12 }, lean: 'people' }
      ] },
    { id: 'r_jinclose', year: 10, week: 30, tag: '솔빛통닭', keep: true,
      title: '솔빛통닭이 문을 닫는다',
      text: '진 사장이 솔빛통닭을 정리한다고 합니다. 20년 동안 한자리에 있던 가게입니다. 가게를 넘길 사람을 찾는 중이라고 합니다.',
      alt: [{ when: function (S) { return S.path === 'shop'; }, text: '진 사장이 2년 안에 솔빛통닭을 정리하겠다고 합니다. 전담 라이더인 나에게 가장 먼저 말했습니다. 가게를 넘길 사람을 찾는 중이라고 합니다.' }],
      choices: [
        { label: '마지막까지 배달을 돕는다', fx: { rep: 5, hp: -5 }, flag: 'jinThanks', lean: 'people' },
        { label: '단골 손님들에게 알린다', fx: { rep: 3, hp: -2, coin: -1 }, lean: 'safe' },
        { label: '소식만 듣고 내 콜을 받는다', fx: { coin: 3, rep: -1 }, lean: 'call' },
        { label: '사장 모임에서 가게를 볼 사람을 찾는다', fx: { rep: 4, hp: -3, skill: 1 }, flag: 'jinFind', lean: 'calc' }
      ] },
    { id: 'r_coach', year: 12, week: 20, tag: '강사', keep: true,
      cond: function (S) { return !S.endKind && !!S.coachOk; }, // coachOk: pack 이 주마다 셈(안전 성향·모임 안전교육·강사 과정·후배 안전 요령·안전 72)
      title: '교통안전 교육 강사',
      text: '교통안전 교육 기관에서 신규 라이더 3시간 교육을 맡아 달라는 연락이 왔습니다. 강사가 되면 콜은 거의 그만두게 됩니다.',
      alt: [{ when: FL('nxCoach'), text: '강사 과정을 마친 뒤 기다리던 연락이 왔습니다. 교통안전 교육 기관이 신규 라이더 3시간 교육을 맡아 달라고 합니다. 강사가 되면 콜은 거의 그만두게 됩니다.' }],
      choices: [
        { label: '강사로 간다', fx: { rep: 3, coin: -5 }, end: 'coach', note: '12년차 끝에 결말', lean: 'safe' },
        { label: '주말 교육만 맡는다', fx: { rep: 2, hp: -3, coin: 4 }, lean: 'people' },
        { label: '현장에 남는다', fx: { coin: 3, rep: -1 }, noCoach: true, lean: 'call' }
      ] },
    { id: 'r_quit', year: 12, week: 40, tag: '다른 일', keep: true,
      cond: function (S) { return !S.endKind && ((S.collapses || 0) >= 2 || (S.cnt.crash || 0) >= 3 || S.selfLean || (S.minusYears || 0) >= 3); },
      title: '{bike}{을} 내려놓을까',
      text: '12년째 탄 {bike}{을} 보며 다른 일을 생각합니다. 친구가 물류 창고 관리 자리를 알아봐 주었습니다.',
      choices: [
        { label: '{letgo} 그만둔다', fx: { rep: -2 }, end: 'quit', note: '12년차 끝에 결말', lean: 'self' },
        { label: '남는다', fx: { hp: -2, grade: 1 }, lean: 'call' },
        { label: '근무를 짧게 줄여 남는다', fx: { hp: 6, coin: -5 }, flag: 'shortHours', lean: 'safe' }
      ] },
    { id: 'r_hand', year: 15, week: 20, tag: '넘기기',
      title: '내 구역',
      text: '15년 동안 다닌 동네 길을 누군가에게 넘길 때가 되었습니다. 은재가 이제 전업으로 탑니다.',
      alt: [{ when: FL('eunRide'), text: '처음 한 바퀴를 같이 돌았던 은재가 이제 전업으로 탑니다. 15년 동안 다닌 동네 길을 누군가에게 넘길 때가 되었습니다.' }],
      choices: [
        { label: '은재에게 단골 가게와 지름길을 다 알려 준다', fx: { rep: 5, hp: -4 }, lean: 'people' },
        { label: '앱과 지사에 맡긴다', fx: { hp: 2, coin: 2 }, lean: 'self' },
        { label: '지도에 적어 쉼터에 붙인다', fx: { rep: 3, skill: 2, hp: -3 }, lean: 'safe' },
        { label: '마지막까지 내 콜을 다 받는다', fx: { coin: 6, grade: 3, hp: -6 }, lean: 'call' }
      ] },

    /* ===== 시작 조건에 따라 오는 딜레마 ===== */
    { id: 'r_alley', year: 1, week: 26, tag: '대기 자리', cond: ST('zone', 'alley'),
      title: '골목 대기 자리',
      text: '먹자골목 가게 앞에 라이더 오토바이가 줄지어 서 있자 옆 상가에서 통행에 방해가 된다는 말을 합니다.',
      choices: [
        { label: '골목 입구 공터에서 기다린다', fx: { hp: -2, grade: -1, rep: 2 }, lean: 'safe' },
        { label: '가게 앞에 그대로 선다', fx: { grade: 1 }, out: [{ p: 0.35, fx: { rep: -4 }, news: '상가 쪽에서 앱 고객센터에 민원을 넣었습니다.' }, { p: 0.65, fx: { coin: 1 } }], lean: 'call' },
        { label: '라이더들과 두 대씩만 서기로 정한다', fx: { rep: 3, hp: -3 }, flag: 'alleyRule', lean: 'people' }
      ] },
    { id: 'r_market', year: 2, week: 12, tag: '단골', cond: ST('zone', 'market'),
      title: '시장 어르신의 부탁',
      text: '물결시장 반찬가게 배달을 받는 어르신이 오는 길에 약국 봉투도 같이 가져다 달라고 부탁합니다. 앱 밖의 일입니다.',
      choices: [
        { label: '들어 드린다', fx: { rep: 4, hp: -3, grade: -1 }, flag: 'marketHelp', lean: 'people' },
        { label: '정중히 거절한다', fx: { rep: -2, grade: 1 }, lean: 'call' },
        { label: '약국 배달 앱이 있는지 알려 드린다', fx: { rep: 1, hp: -1, skill: 1 }, lean: 'calc' }
      ] },
    { id: 'r_family', year: 2, week: 16, tag: '가족', cond: ST('home', 'fam'),
      title: '저녁 피크와 가족 행사',
      text: '어머니 생신 저녁이 금요일 저녁 피크와 겹칩니다. 이번 주 건수는 등급 기준에 조금 모자랍니다.',
      choices: [
        { label: '저녁은 가족과 먹는다', fx: { hp: 4, grade: -4 }, flag: 'famDinner', lean: 'self' },
        { label: '피크를 다 돌고 늦게 간다', fx: { grade: 3, coin: 5, hp: -5 }, out: [{ p: 0.5, fx: { rep: -1 }, news: '케이크를 자를 때 도착하지 못했습니다.' }, { p: 0.5, fx: {} }], lean: 'call' },
        { label: '점심 피크를 늘려 미리 채운다', fx: { grade: 1, hp: -6, coin: 3 }, lean: 'calc' }
      ] },
    { id: 'r_campus', year: 2, week: 30, tag: '시험 기간', cond: ST('zone', 'campus'),
      title: '시험 기간 밤 주문',
      text: '하람대 시험 기간입니다. 밤 11시부터 새벽 1시까지 원룸촌 야식 주문이 몰리고, 계단만 있는 4층 원룸이 많습니다.',
      choices: [
        { label: '새벽까지 돈다', fx: { coin: 8, grade: 3, hp: -9 }, lean: 'call' },
        { label: '자정에 접는다', fx: { coin: 3, hp: -2 }, lean: 'self' },
        { label: '계단 건물은 손님에게 알리고 받는다', fx: { coin: 5, rep: 2, hp: -5 }, flag: 'campusNote', lean: 'safe' }
      ] },
    { id: 'r_ev', year: 2, week: 44, tag: '배터리', cond: RIDE('ev'),
      title: '교환소 앞 줄',
      text: '영하의 아침, 전기 스쿠터 배터리가 평소보다 빨리 닳습니다. 배터리 교환소 앞에 라이더 다섯이 줄을 섰습니다.',
      choices: [
        { label: '줄을 서서 기다린다', fx: { hp: -2, grade: -2 }, lean: 'safe' },
        { label: '남은 배터리로 콜 두 개 더 받는다', fx: { coin: 3, grade: 1 }, out: [{ p: 0.35, fx: { hp: -5, rep: -3 }, news: '배터리가 닳아 마지막 집 앞까지 스쿠터를 끌고 갔습니다.' }, { p: 0.65, fx: {} }], lean: 'call' },
        { label: '집에서 충전하는 예비 배터리를 빌린다', fx: { coin: -12, hp: 1 }, flag: 'evSpare', note: '달마다 렌탈비 +3만 원', lean: 'calc' }
      ] },
    { id: 'r_loan', year: 3, week: 8, tag: '학자금', cond: ST('home', 'loan'),
      title: '갚는 기간',
      text: '학자금 대출이 달마다 20만 원씩 나갑니다. 은행에서 갚는 기간을 늘리면 달마다 내는 돈이 줄어든다는 안내가 왔습니다. 대신 이자는 늘어납니다.',
      choices: [
        { label: '기간을 늘린다', fx: { coin: 5 }, flag: 'loanLong', note: '달마다 12만 원 · 갚는 기간이 늘어남', lean: 'self' },
        { label: '그대로 갚는다', fx: { hp: -2 }, note: '달마다 20만 원', lean: 'calc' },
        { label: '콜을 늘려 빨리 갚는다', fx: { coin: 6, hp: -6 }, flag: 'loanFast', note: '달마다 35만 원 · 2년 빨리 끝남', lean: 'call' }
      ] },
    { id: 'r_hill', year: 3, week: 40, tag: '결빙', cond: ST('zone', 'hill'),
      title: '언덕길 결빙',
      text: '바람고개 비탈길이 밤새 얼었습니다. 언덕 위 단지 콜은 거리 할증이 붙어 배달료가 높습니다.',
      choices: [
        { label: '천천히 올라간다', fx: { coin: 5, hp: -5 }, out: [{ p: 0.25, fx: { safe: -4, coin: -6 }, news: '비탈 중간에서 바퀴가 헛돌아 오토바이를 끌고 올라갔습니다.' }, { p: 0.75, fx: { grade: 1 } }], lean: 'call' },
        { label: '언덕 아래에서 받아 달라고 한다', fx: { coin: 2, rep: -2 }, lean: 'calc' },
        { label: '오늘은 언덕 콜을 거절한다', fx: { grade: -4, hp: 1 }, lean: 'safe' },
        { label: '관리사무소에 제설을 부탁한다', fx: { rep: 3, hp: -2, grade: -1 }, flag: 'hillSalt', lean: 'people' }
      ] },
    { id: 'r_rent', year: 3, week: 44, tag: '월세', cond: ST('home', 'one'),
      title: '월세 인상',
      text: '원룸 집주인이 다음 계약부터 월세를 8만 원 올리겠다고 합니다. 역에서 먼 원룸은 월세가 7만 원 쌉니다.',
      choices: [
        { label: '그대로 산다', fx: { hp: 1 }, flag: 'rentUp', note: '달마다 생활비 +8만 원', lean: 'self' },
        { label: '먼 원룸으로 옮긴다', fx: { coin: -10, hp: -3 }, flag: 'rentFar', note: '달마다 생활비 −7만 원 · 출근 길이 멀어짐', lean: 'calc' },
        { label: '집주인과 인상 폭을 다시 이야기한다', fx: { hp: -2 }, out: [{ p: 0.5, fx: { rep: 1 }, flag: 'rentHalf', news: '4만 원만 올리기로 했습니다.' }, { p: 0.5, fx: {}, flag: 'rentUp', news: '처음 말대로 올랐습니다.' }], lean: 'people' }
      ] }
  ];

  /* ---------- 길마다 딜레마(4년차 갈림길 뒤) ---------- */
  D.PATH_DLG = [
    /* 앱 전업 */
    { id: 'p_app1', path: 'app', year: 6, week: 16, tag: '등급', title: '마스터 등급',
      text: '달리미 마스터 등급 조건은 한 달 750건, 25일 근무입니다. 지금은 한 달 600건 남짓입니다.',
      choices: [
        { label: '마스터에 도전한다', fx: { grade: 8, coin: 8, hp: -12, safe: -3 }, flag: 'master', lean: 'call' },
        { label: '골드를 지키며 쉬는 날을 둔다', fx: { grade: 2, hp: 2 }, lean: 'self' },
        { label: '건수 대신 시간당 수입을 따진다', fx: { coin: 4, grade: -2, skill: 2 }, lean: 'calc' },
        { label: '등급 조건을 모임에서 함께 따져 본다', fx: { rep: 3, hp: -2 }, lean: 'people' }
      ] },
    { id: 'p_app2', path: 'app', year: 8, week: 12, tag: '배차', title: '배차 방식이 바뀐다는 소문',
      text: '달리미가 배차 방식을 바꾼다는 소문이 돕니다. 수락률이 높은 라이더에게 가까운 콜이 먼저 간다는 이야기도 있고, 회사는 거리와 위치만 본다고 설명합니다.',
      alt: [{ when: FL('master'), text: '마스터 등급을 지킨 지 두 해째, 달리미가 배차 방식을 바꾼다는 소문이 돕니다. 수락률이 높은 라이더에게 가까운 콜이 먼저 간다는 이야기도 있고, 회사는 거리와 위치만 본다고 설명합니다.' }],
      choices: [
        { label: '수락률을 끌어올린다', fx: { grade: 6, hp: -8 }, lean: 'call' },
        { label: '신경 쓰지 않는다', fx: { hp: 2, grade: -2 }, lean: 'self' },
        { label: '모임에서 배차 기록을 모아 본다', fx: { rep: 3, hp: -3, skill: 1 }, flag: 'appLog', lean: 'people' },
        { label: '콜마루와 반반으로 나눈다', fx: { coin: 3, grade: -4, safe: -1 }, lean: 'calc' }
      ] },
    { id: 'p_app3', path: 'app', year: 8, week: 30, tag: '오토바이', title: '두 대 운영',
      text: '수리를 맡길 때마다 하루를 쉬게 되자, 오토바이를 한 대 더 두면 어떠냐는 말을 듣습니다.',
      choices: [
        { label: '한 대 더 둔다', fx: { coin: -50, safe: 5 }, flag: 'twoBikes', note: '달마다 보험 +6만 원 · 수리하는 날에도 일함', lean: 'call' },
        { label: '수리는 쉬는 날에 맞춘다', fx: { hp: -2, safe: 2, coin: -2 }, lean: 'safe' },
        { label: '렌트를 그때그때 쓴다', fx: { coin: -5, grade: 1 }, lean: 'calc' },
        { label: '수리하는 날은 그냥 쉰다', fx: { hp: 3, coin: -4, grade: -1 }, lean: 'self' }
      ] },
    /* 지사 소속 */
    { id: 'p_br1', path: 'branch', year: 6, week: 16, tag: '지사 단가', title: '단가 인하 통보',
      text: '오 지사장이 다음 달부터 건당 단가를 300원 내린다고 알립니다. 가게들이 대행료 인상을 받아들이지 않았다고 합니다.',
      choices: [
        { label: '받아들인다', fx: { rep: 2, hp: 1 }, flag: 'brAccept', note: '주 수입 5% 줄어듦', lean: 'self' },
        { label: '라이더들과 다시 이야기하자고 한다', fx: { rep: 3, hp: -3 }, out: [{ p: 0.5, fx: {}, flag: 'brHalf', news: '인하 폭이 절반으로 줄었습니다.' }, { p: 0.5, fx: { rep: -2 }, flag: 'brAccept', news: '단가는 그대로 내려갔습니다.' }], lean: 'people' },
        { label: '다른 지사 조건을 알아본다', fx: { hp: -3, rep: -3 }, out: [{ p: 0.4, fx: { coin: 4 }, news: '옆 동네 지사 조건을 들고 가 원래 단가를 지켰습니다.' }, { p: 0.6, fx: {}, flag: 'brAccept', news: '단가는 그대로 내려갔습니다.' }], lean: 'calc' },
        { label: '앱 콜을 같이 받아 메운다', fx: { coin: 4, hp: -5, grade: 2 }, flag: 'brAccept', lean: 'call' }
      ] },
    { id: 'p_br2', path: 'branch', year: 8, week: 12, tag: '팀장', title: '배차 팀장 제안',
      text: '오 지사장이 배차를 맡을 팀장을 찾습니다. 라이더 열 명의 콜을 나누고 신입 교육을 맡습니다. 팀장 수당이 붙지만 내 콜은 줄어듭니다.',
      choices: [
        { label: '맡는다', fx: { rep: 3, hp: -3 }, flag: 'brLead', note: '주 수입 +15% · 배차·교육 일이 늘어남', lean: 'people' },
        { label: '라이더로 남는다', fx: { coin: 3, grade: 1 }, lean: 'call' },
        { label: '교육만 맡겠다고 한다', fx: { rep: 2, safe: 2, hp: -2 }, flag: 'brTrain', lean: 'safe' },
        { label: '도하를 추천한다', fx: { rep: 2, hp: 1 }, flag: 'brDoha', lean: 'self' }
      ] },
    { id: 'p_br3', path: 'branch', year: 8, week: 30, tag: '대행료', title: '가게 대행료 인상', keep: true,
      text: '오 지사장이 가게들의 건당 대행료를 올리려 합니다. 오래 거래한 가게 사장들이 나에게 먼저 묻습니다. 지사 운영비와 배차 프로그램 이용료가 대행료에 들어간다고 합니다.',
      choices: [
        { label: '지사 사정을 설명하고 설득한다', fx: { rep: -2, coin: 4 }, lean: 'calc' },
        { label: '작은 가게는 미루자고 지사에 말한다', fx: { rep: 4, coin: -2 }, flag: 'brSmall', lean: 'people' },
        { label: '가게와 지사 사이에서 말을 아낀다', fx: { hp: 1, rep: -1 }, lean: 'self' },
        { label: '배차를 더 빨리 해 주는 조건을 붙인다', fx: { rep: 2, hp: -4, skill: 1 }, lean: 'call' }
      ] },
    /* 가게 직고용 */
    { id: 'p_sh1', path: 'shop', year: 6, week: 16, tag: '가게 일', title: '포장과 계산까지',
      text: '솔빛통닭이 바쁜 저녁, 진 사장이 배달이 없을 때 포장과 계산도 도와 달라고 합니다. 주급은 그대로입니다.',
      choices: [
        { label: '돕는다', fx: { rep: 4, hp: -5 }, flag: 'shHelp', lean: 'people' },
        { label: '배달만 하겠다고 한다', fx: { rep: -3, hp: 2 }, lean: 'self' },
        { label: '돕는 대신 수당을 이야기한다', fx: { hp: -3 }, out: [{ p: 0.6, fx: { coin: 4 }, flag: 'shPaid', news: '저녁마다 수당을 더 받기로 했습니다.' }, { p: 0.4, fx: { rep: -2 }, news: '진 사장이 서운한 얼굴을 했습니다.' }], lean: 'calc' }
      ] },
    { id: 'p_sh2', path: 'shop', year: 8, week: 12, tag: '가게', title: '진 사장 대신 오픈',
      text: '진 사장이 허리 치료로 아침 오픈을 맡아 달라고 합니다. 재료 받기와 튀김기 예열까지입니다.',
      choices: [
        { label: '맡는다', fx: { rep: 4, hp: -6, skill: 2 }, flag: 'shOpen', lean: 'people' },
        { label: '배달 일만 하겠다고 한다', fx: { rep: -3, hp: 2 }, lean: 'self' },
        { label: '새봄과 나눠 맡자고 한다', fx: { rep: 2, hp: -3 }, flag: 'shShare', lean: 'calc' },
        { label: '오픈 전 안전 점검표를 만든다', fx: { safe: 3, rep: 1, hp: -2 }, lean: 'safe' }
      ] },
    { id: 'p_sh3', path: 'shop', year: 8, week: 30, tag: '직고용', title: '다른 가게 콜도',
      text: '솔빛통닭 주문이 줄어 한가한 시간이 늘었습니다. 그 시간에 앱 콜도 받게 해 달라고 할지 고민입니다.',
      choices: [
        { label: '진 사장에게 부탁한다', fx: { coin: 2, rep: -1 }, out: [{ p: 0.6, fx: {}, flag: 'shOther', news: '한가한 시간에는 앱 콜도 받기로 했습니다.' }, { p: 0.4, fx: { rep: -2 }, news: '진 사장은 바쁜 시간에 자리를 비울까 걱정했습니다.' }], lean: 'calc' },
        { label: '가게 홍보 전단을 돌린다', fx: { rep: 3, hp: -4 }, flag: 'shFlyer', lean: 'people' },
        { label: '쉬는 시간으로 쓴다', fx: { hp: 4, coin: -1 }, lean: 'self' },
        { label: '한가한 시간에 앱 콜을 몰래 받는다', fx: { coin: 5, rep: -2 }, out: [{ p: 0.4, fx: { rep: -5 }, news: '바쁜 시간에 자리에 없어 진 사장이 크게 실망했습니다.' }, { p: 0.6, fx: {} }], lean: 'call' }
      ] },
    /* 다른 일 준비 */
    { id: 'p_nx1', path: 'prep', year: 6, week: 16, tag: '배우기', title: '무엇을 배울까',
      text: '콜을 줄인 만큼 배울 것을 정합니다. 이륜차 정비 학원은 여섯 달, 교통안전 교육 강사 과정은 주말 석 달입니다.',
      choices: [
        { label: '정비 학원에 다닌다', fx: { coin: -40, study: 4, hp: -3 }, flag: 'nxMech', lean: 'calc' },
        { label: '강사 과정을 듣는다', fx: { coin: -25, study: 3, safe: 3 }, flag: 'nxCoach', lean: 'safe' },
        { label: '둘 다 미루고 콜을 늘린다', fx: { coin: 8, hp: -5, grade: 2 }, lean: 'call' },
        { label: '모임 사람들에게 길을 묻는다', fx: { rep: 3, study: 1, hp: -1 }, lean: 'people' }
      ] },
    { id: 'p_nx2', path: 'prep', year: 8, week: 12, tag: '시험', title: '시험 주와 성수기',
      text: '정비 기능 시험이 장마철 성수기 한가운데 잡혔습니다. 시험 전 두 주는 콜을 거의 못 받습니다.',
      alt: [{ when: FL('nxCoach'), text: '강사 실습 평가가 장마철 성수기 한가운데 잡혔습니다. 평가 전 두 주는 콜을 거의 못 받습니다.' }],
      choices: [
        { label: '시험에 집중한다', fx: { study: 5, coin: -15, hp: -2 }, out: [{ p: 0.7, fx: { skill: 3 }, flag: 'nxPass', news: '시험에 붙었습니다.' }, { p: 0.3, fx: {}, news: '다음 회차를 다시 신청했습니다.' }], lean: 'calc' },
        { label: '콜과 공부를 반반 한다', fx: { study: 2, coin: 2, hp: -6 }, out: [{ p: 0.4, fx: {}, flag: 'nxPass', news: '겨우 붙었습니다.' }, { p: 0.6, fx: {}, news: '점수가 조금 모자랐습니다.' }], lean: 'call' },
        { label: '다음 회차로 미룬다', fx: { coin: 6, hp: 1 }, lean: 'self' }
      ] },
    { id: 'p_nx3', path: 'prep', year: 8, week: 30, tag: '일자리', title: '정비소 견습 자리',
      text: '동네 이륜차 정비소에서 견습 자리를 제안합니다. 월급은 지금 콜 수입보다 적지만 기술을 배웁니다.',
      alt: [{ when: FL('nxCoach'), text: '교통안전 교육 기관에서 보조 강사 자리를 제안합니다. 월급은 지금 콜 수입보다 적지만 강의를 배웁니다.' }],
      choices: [
        { label: '들어간다', fx: { study: 4, skill: 2, coin: -5 }, flag: 'nxJob', note: '주 수입이 60만 원으로 정해짐', lean: 'calc' },
        { label: '콜을 계속한다', fx: { coin: 6, hp: -4 }, lean: 'call' },
        { label: '주말만 나간다', fx: { study: 2, hp: -4, coin: 2 }, lean: 'self' },
        { label: '라이더들 정비 상담을 맡는다', fx: { rep: 4, study: 1, hp: -2 }, lean: 'people' }
      ] },
    /* 12년차: 맡을 자리 */
    { id: 'p_boss', path: 'branch', year: 12, week: 14, tag: '지사', title: '지사를 맡을까', keep: true,
      text: '오 지사장이 다른 지역 지사로 옮기며 솔빛지사를 맡아 달라고 합니다. 가게 계약, 라이더 정산, 배차 프로그램 이용료까지 내가 맡게 됩니다.',
      alt: [{ when: FL('brLead'), text: '배차 팀장으로 4년을 지낸 뒤, 오 지사장이 다른 지역으로 옮기며 솔빛지사를 맡아 달라고 합니다. 가게 계약, 라이더 정산, 배차 프로그램 이용료까지 내가 맡게 됩니다.' }],
      choices: [
        { label: '지사를 맡는다', fx: { coin: -60, rep: 4, hp: -4 }, flag: 'bossOn', note: '15년차에 지사장', lean: 'calc' },
        { label: '지금 자리에 남는다', fx: { rep: 2, hp: 1 }, lean: 'safe' },
        { label: '도하에게 맡기자고 한다', fx: { rep: 3, hp: 1, coin: -2 }, flag: 'dohaBoss', lean: 'people' },
        { label: '라이더로 돌아간다', fx: { coin: 3, hp: 2, rep: -2 }, lean: 'call' }
      ] },
    { id: 'p_take', path: 'shop', year: 12, week: 14, tag: '가게', title: '솔빛통닭을 이어받을까', keep: true,
      text: '진 사장이 가게를 넘길 사람으로 나를 생각한다고 합니다. 권리금은 받지 않고 장비값만 받겠다고 합니다.',
      alt: [{ when: FL('shOpen'), text: '오픈을 맡아 온 4년을 이야기하며 진 사장이 가게를 넘길 사람으로 나를 생각한다고 합니다. 권리금은 받지 않고 장비값만 받겠다고 합니다.' }],
      choices: [
        { label: '가게를 이어받는다', fx: { coin: -120, rep: 4 }, flag: 'takeShop', note: '15년차에 사장 · 라이더를 기다리는 쪽이 됨', lean: 'calc' },
        { label: '라이더로 남는다', fx: { rep: 1, hp: 2 }, lean: 'self' },
        { label: '새봄에게 넘기자고 권한다', fx: { rep: 4, coin: -2 }, flag: 'saebomShop', lean: 'people' },
        { when: FL('shShare'), label: '새봄과 같이 맡는다', fx: { coin: -60, rep: 3, hp: -3 }, flag: 'takeShop', lean: 'people' }
      ] },
    { id: 'p_garage', path: 'prep', year: 12, week: 14, tag: '정비소', title: '내 정비소', keep: true,
      text: '동네 이륜차 정비소 사장이 은퇴하며 가게를 맡을 사람을 찾습니다. 장비와 단골 라이더들이 그대로 남습니다.',
      alt: [{ when: FL('nxJob'), text: '견습하던 정비소 사장이 은퇴하며 가게를 나에게 맡기고 싶어 합니다. 장비와 단골 라이더들이 그대로 남습니다.' }],
      choices: [
        { label: '정비소를 연다', fx: { coin: -90, skill: 3 }, flag: 'ownGarage', note: '15년차에 정비소 사장', lean: 'calc' },
        { label: '지금 자리에 남는다', fx: { hp: 2, coin: 2 }, lean: 'self' },
        { label: '라이더 정비 모임을 만든다', fx: { rep: 4, hp: -3, safe: 2 }, flag: 'garageClub', lean: 'people' }
      ] }
  ];

  /* ---------- 사건(소식 한 줄, echo 는 읽기 창) ---------- */
  D.EVENTS = [
    { id: 'e_first', year: 1, week: 7, text: '솔빛동 골목 이름을 반쯤 외웠습니다. 출입구가 두 개인 단지도 알게 되었습니다.', fx: { skill: 2 } },
    { id: 'e_waitTalk', year: 1, week: 22, cond: FL('waitTalk'), echo: true, text: '골목 끝 새 가게가 조리 시간 설정을 바꾼 뒤로 거기서 기다리는 시간이 줄었습니다.', fx: { rep: 1, grade: 1 } },
    { id: 'e_waitStay', year: 2, week: 4, cond: FL('waitStay'), echo: true, text: '새봄이 지난번 기다려 줘서 고마웠다며 물 한 병을 건넸습니다.', fx: { rep: 2 } },
    { id: 'e_photoHabit', year: 2, week: 26, cond: FL('photoHabit'), echo: true, text: '문 번호까지 찍는 습관 덕에 올해는 배달 분쟁이 한 건도 없었습니다.', fx: { rep: 2, grade: 1 } },
    { id: 'e_photoFound', year: 2, week: 32, cond: FL('photoFound'), echo: true, text: '1104호 손님이 요청 사항 칸에 "지난번에 같이 찾아 주신 라이더님께"라고 적었습니다.', fx: { rep: 2 }, flag: 'thanks' },
    { id: 'e_mixApps', year: 2, week: 8, cond: FL('mixApps'), text: '콜마루를 같이 켜던 습관이 붙어 두 앱 화면을 넘기는 손이 빨라졌습니다.', fx: { skill: 2 } },
    { id: 'e_rainJin', year: 2, week: 18, cond: FL('rainJin'), echo: true, text: '진 사장이 지난해 폭우 날 이야기를 하며 이번 장마에도 먼저 연락하겠다고 합니다.', fx: { rep: 2, coin: 3 } },
    { id: 'e_dohaNight', year: 2, week: 14, cond: FL('dohaNight'), echo: true, text: '도하에게 배운 순서대로 묶음을 짜자 같은 시간에 한 건을 더 했습니다.', fx: { skill: 2, coin: 3 } },
    { id: 'e_alleyRule', year: 2, week: 20, cond: FL('alleyRule'), echo: true, text: '두 대씩 서는 순서가 자리 잡아 먹자골목 민원이 줄었습니다.', fx: { rep: 2 } },
    { id: 'e_marketHelp', year: 3, week: 12, cond: FL('marketHelp'), echo: true, text: '물결시장 상인들이 서로 내 이름을 알려 주어 시장 콜이 내게 자주 옵니다.', fx: { rep: 2, coin: 4 } },
    { id: 'e_famDinner', year: 3, week: 14, cond: FL('famDinner'), text: '생신 날 일찍 들어온 뒤로 가족이 피크 시간을 물어보고 약속을 잡습니다.', fx: { hp: 3 } },
    { id: 'e_iceBox', year: 3, week: 20, cond: FL('iceBox'), echo: true, text: '지난여름 쉼터에 둔 얼음물 상자를 올해는 라이더 모임이 채워 둡니다.', fx: { rep: 2, hp: 2 } },
    { id: 'e_campusNote', year: 3, week: 32, cond: FL('campusNote'), text: '원룸촌 학생들이 요청 사항에 "계단 4층입니다, 천천히 오세요"라고 적습니다.', fx: { rep: 2 } },
    { id: 'e_bundleMsg', year: 3, week: 2, cond: FL('bundleMsg'), echo: true, text: '묶음일 때 미리 알리는 습관 덕에 식었다는 평가가 줄었습니다.', fx: { rep: 2 } },
    { id: 'e_dohaHelp', year: 3, week: 6, cond: FL('dohaHelp'), echo: true, text: '돌아온 도하가 그때 저녁 콜 고마웠다며 비 오는 날 언덕길 순서를 알려 줬습니다.', fx: { skill: 2, safe: 2 } },
    { id: 'e_feeCompare', year: 3, week: 4, cond: FL('feeCompare'), echo: true, text: '석 달 정산을 비교해 보니 단건 근거리 콜의 시간당 수입이 가장 낮았습니다. 콜을 고르는 기준이 생겼습니다.', fx: { skill: 3, coin: 4 } },
    { id: 'e_feeShare', year: 3, week: 8, cond: FL('feeShare'), echo: true, text: '모임이 모은 정산표가 지역 신문 기사에 실렸습니다. 회사의 설명도 함께 실렸습니다.', fx: { rep: 2 } },
    { id: 'e_moreColmaru', year: 3, week: 6, cond: FL('moreColmaru'), text: '콜마루 콜이 늘어 달리미 등급 점수가 한동안 낮았습니다.', fx: { grade: -2, coin: 3 } },
    { id: 'e_hillSalt', year: 4, week: 40, cond: FL('hillSalt'), echo: true, text: '바람고개 단지 관리사무소가 눈 오는 새벽마다 비탈길에 염화칼슘을 뿌립니다.', fx: { safe: 3 } },
    { id: 'e_unionIn', year: 4, week: 22, cond: FL('unionIn'), text: '모임이 쉼터에 겨울 난로를 구해 왔습니다.', fx: { hp: 2, rep: 1 } },
    { id: 'e_unionSafe', year: 6, week: 4, cond: FL('unionSafe'), echo: true, text: '모임 안전교육 날 만든 빗길 점검표를 신입들이 받아 갑니다.', fx: { safe: 2, rep: 2 } },
    { id: 'e_ohTable', year: 4, week: 12, cond: FL('ohTable'), text: '단가표를 비교해 보니 지사 단가는 점심 근거리 콜에서 조금 높고 밤 장거리에서 낮았습니다.', fx: { skill: 1 } },
    { id: 'e_jinLunch', year: 4, week: 30, cond: FL('jinLunch'), echo: true, text: '점심 전담 몇 달 만에 솔빛통닭 단골 손님들이 내 얼굴을 압니다.', fx: { rep: 2 } },
    { id: 'e_jinDoha', year: 6, week: 6, cond: FL('jinDoha'), text: '도하가 솔빛통닭 점심 콜을 맡게 되어 쉼터에서 자주 보지 못합니다.', fx: { rep: 1 } },
    { id: 'e_eunSafe', year: 8, week: 4, cond: FL('eunSafe'), echo: true, text: '은재가 빗길 점검을 빼먹지 않는다며 고맙다는 말을 전했습니다.', fx: { rep: 2, safe: 1 } },
    { id: 'e_eunMoney', year: 8, week: 4, cond: FL('eunMoney'), text: '은재가 알려 준 시간대로 일해 등록금을 모았다고 합니다. 요즘은 밤에도 탄다고 합니다.', fx: { rep: 1 } },
    { id: 'e_eunRide', year: 8, week: 4, cond: FL('eunRide'), echo: true, text: '은재가 신입에게 첫 한 바퀴를 같이 돌아 주는 것을 봤습니다. 내가 했던 그대로입니다.', fx: { rep: 3 } },
    { id: 'e_appLog', year: 10, week: 6, cond: FL('appLog'), echo: true, text: '모임이 모은 배차 기록이 회사와의 대화 자료로 쓰였습니다.', fx: { rep: 2, grade: 1 } },
    { id: 'e_brSmall', year: 10, week: 4, cond: FL('brSmall'), echo: true, text: '대행료 인상을 미뤄 준 작은 가게들이 지사 콜을 먼저 줍니다.', fx: { rep: 2, coin: 3 } },
    { id: 'e_shHelp', year: 8, week: 6, cond: FL('shHelp'), text: '저녁 포장을 돕다 보니 솔빛통닭 손님들이 나를 직원으로 압니다.', fx: { rep: 2 } },
    { id: 'e_shFlyer', year: 10, week: 6, cond: FL('shFlyer'), echo: true, text: '돌린 전단 덕에 솔빛통닭 주문이 조금 늘었습니다.', fx: { rep: 2, coin: 2 } },
    { id: 'e_jinThanks', year: 12, week: 4, cond: function (S) { return !!S.flags.jinThanks && S.path !== 'shop'; }, echo: true, text: '가게를 정리한 진 사장이 마지막 주에 고마웠다며 쓰던 앞치마를 남겼습니다.', fx: { rep: 2 } },
    { id: 'e_jinThanks2', year: 12, week: 4, cond: function (S) { return !!S.flags.jinThanks && S.path === 'shop'; }, echo: true, text: '가게를 넘길 준비를 하는 진 사장이 그동안 고마웠다며 쓰던 앞치마를 건넸습니다.', fx: { rep: 2 } },
    { id: 'e_jinFind', year: 12, week: 4, cond: function (S) { return !!S.flags.jinFind && S.path !== 'shop'; }, echo: true, text: '사장 모임에서 찾은 사람이 솔빛통닭 자리를 이어받아 새 가게를 열었습니다.', fx: { rep: 3 } },
    { id: 'e_jinFind2', year: 12, week: 4, cond: function (S) { return !!S.flags.jinFind && S.path === 'shop'; }, echo: true, text: '사장 모임에서 찾은 사람이 솔빛통닭을 보고 갔습니다. 손님이 꾸준하다는 말이 사장들 사이에 돌았습니다.', fx: { rep: 3 } },
    { id: 'e_longRest', year: 12, week: 6, cond: FL('longRest'), text: '두 달 쉰 해 뒤로 손목 저림이 줄었습니다.', fx: { hp: 4 } },
    { id: 'e_bossOn', year: 15, week: 4, cond: FL('bossOn'), echo: true, text: '지사장이 되어 첫 가게 계약서에 서명했습니다. 라이더 열둘의 정산이 내 책상에 있습니다.', fx: { rep: 2 } },
    { id: 'e_takeShop', year: 15, week: 4, cond: FL('takeShop'), echo: true, text: '솔빛통닭 간판은 그대로 두고 주인만 바뀌었습니다. 이제 픽업 창구에서 라이더를 기다립니다.', fx: { rep: 2 } },
    { id: 'e_ownGarage', year: 15, week: 4, cond: FL('ownGarage'), echo: true, text: '정비소 셔터를 내 열쇠로 올렸습니다. 첫 손님은 은재의 스쿠터였습니다.', fx: { rep: 2 } },
    { id: 'e_dohaBoss', year: 15, week: 6, cond: FL('dohaBoss'), text: '지사장이 된 도하가 배차 순서를 나에게 먼저 묻습니다.', fx: { rep: 2 } },
    { id: 'e_saebomShop', year: 15, week: 6, cond: FL('saebomShop'), text: '솔빛통닭을 이어받은 새봄이 가게 앞에 라이더 대기 의자를 놓았습니다.', fx: { rep: 2 } },
    { id: 'e_garageClub', year: 15, week: 6, cond: FL('garageClub'), echo: true, text: '정비 모임 라이더들이 쉬는 날마다 서로의 오토바이를 봐 줍니다.', fx: { safe: 3 } }
  ];

  /* ---------- 4년차 갈림길(9월, 26주) ---------- */
  D.FORK = {
    year: 4, week: 26,
    paths: [
      { id: 'app', name: '앱 전업', icon: 'bolt',
        gain: '달리미와 콜마루로 혼자 일합니다. 등급과 미션이 수입을 정합니다.',
        eff: '콜 수입 +10%, 등급 보상이 더 커짐',
        risk: '등급이 더 빨리 떨어지고, 묶음 콜이 많습니다.',
        need: null, ending: '4년차부터 앱 전업으로 탔습니다.' },
      { id: 'branch', name: '지사 소속', icon: 'team',
        gain: '번개대행 솔빛지사에 들어갑니다. 지사가 가게와 계약하고 단가를 정합니다.',
        eff: '등급과 상관없이 단가가 같음, 고용보험, 8년차 팀장 제안',
        risk: '지사 단가 통보와 배차 규칙을 따라야 합니다.',
        need: { text: '평판 55', rep: 55, cut: 'ohTry' }, ending: '4년차부터 번개대행 솔빛지사에서 일했습니다.' },
      { id: 'shop', name: '가게 직고용', icon: 'heart',
        gain: '솔빛통닭 전담 라이더가 됩니다. 주급이 정해져 있습니다.',
        eff: '주 62만 원 고정, 콜 수가 줄고 안전이 덜 깎임',
        risk: '건당 수입을 더 올릴 길이 없고 한 가게 사정에 묶입니다.',
        need: { text: '평판 60', rep: 60, cut: 'jinOffer' }, ending: '4년차부터 솔빛통닭 전담 라이더로 일했습니다.' },
      { id: 'prep', name: '다른 일 준비', icon: 'cap',
        gain: '콜을 줄이고 정비 기술이나 강사 과정을 배웁니다.',
        eff: '체력 회복 늘어남, 공부할 일이 생김',
        risk: '콜 수입이 40% 줄어듭니다.',
        need: { text: '통장 400만 원', coin: 400 }, ending: '4년차부터 콜을 줄이고 다른 일을 배웠습니다.' }
    ]
  };

  /* ---------- 「길 위에서」 창(안전이 낮을수록 자주, 한 해 두 번까지) ----------
     보험 종류에 따라 선택지 손익이 다르다. hurt: 콜을 거의 못 받는 주 수 */
  D.CRASH = {
    text: [
      '빗길 배달을 마친 뒤 오토바이를 정비소에 맡겼습니다. 앞 덮개를 갈아야 하고, 병원에서는 두 주 쉬라고 합니다.',
      '골목에서 사고 처리를 하고 돌아왔습니다. 상대 차와 부딪치지는 않았지만 오토바이 거울이 깨졌습니다. 병원에서는 두 주 쉬라고 합니다.',
      '언덕길 사고로 오토바이를 견인했습니다. 배달통과 거울을 바꿔야 합니다. 병원에서는 두 주 쉬라고 합니다.',
      '밤길 사고 접수를 마쳤습니다. 오토바이는 정비소에 들어갔고 병원에서는 두 주 쉬라고 합니다.'
    ],
    after: { ins: '보험으로 처리한 적이 있습니다. ', self: '전에는 내 돈으로 고쳤습니다. ', comp: '전에 산재를 신청해 본 적이 있습니다. ' },
    choices: [
      { act: 'ins', label: '보험으로 처리한다', lean: 'calc',
        fx: { time: { coin: -25, hp: -12 }, full: { coin: -8, hp: -12 }, plate: { coin: -8, hp: -12 } }, hurt: 2,
        note: { time: '시간제라 내 부담이 큼 · 다음 해 보험료 +3만 원', full: '자기부담금만 · 다음 해 보험료 +3만 원', plate: '자기부담금만 · 다음 해 보험료 +3만 원' } },
      { act: 'self', label: '내 돈으로 고치고 넘어간다', lean: 'self',
        fx: { time: { coin: -38, hp: -12 }, full: { coin: -38, hp: -12 }, plate: { coin: -38, hp: -12 } }, hurt: 2, note: '보험료는 그대로' },
      { act: 'comp', label: '산재를 신청하고 쉰다', lean: 'safe',
        fx: { time: { coin: -10, hp: -6, grade: -6 }, full: { coin: -6, hp: -6, grade: -6 }, plate: { coin: -6, hp: -6, grade: -6 } }, hurt: 3,
        out: [{ p: 0.75, fx: { coin: 18 }, news: '산재가 인정되어 쉬는 동안 휴업급여 일부가 나왔습니다.' }, { p: 0.25, fx: {}, news: '서류를 다시 내라는 연락이 왔습니다. 결과는 늦게 나왔습니다.' }],
        note: '세 주 쉼 · 등급이 떨어짐' },
      { act: 'rush', label: '오토바이만 고치고 바로 탄다', lean: 'call',
        fx: { time: { coin: -30, hp: -18, safe: -6 }, full: { coin: -8, hp: -18, safe: -6 }, plate: { coin: -8, hp: -18, safe: -6 } }, hurt: 0,
        note: '쉬지 않음 · 몸과 안전이 크게 깎임' }
    ]
  };

  /* ---------- 선택 성향(결말 칭호 앞말) ---------- */
  /* v38 돈 고민 창(새 판, 4년차부터 해마다 두세 번): 금액은 통장 크기에 맞춰 c = 통장 × frac(min~max, 10만 원 단위).
     cost·later.coin 은 c 의 배수. lease·ev 칸은 타는 것에 따라 바뀌는 글. later 는 고를 때 하나가 정해지고 w 주 뒤에 돌아온다(그해 안). auto 는 자동이 고르는 번호 */
  D.MONEY = {
    from: 4, to: 12, weeks: [8, 26], third: { week: 17, coin: 1500 }, minCoin: 800, frac: 0.06, min: 60, max: 400,
    topics: [
      { id: 'bike', tag: '{bike}', title: '{bike}를 바꿀까', auto: 1,
        text: ['타던 오토바이가 수리점에 가는 날이 잦아졌습니다. 정비사가 이번에는 바꾸는 편이 낫겠다고 합니다.', '주행 거리가 많이 쌓였습니다. 브레이크와 체인을 한꺼번에 갈 때가 되었습니다.', '쉼터 동료 둘이 올해 오토바이를 바꿨습니다. 내 오토바이는 시동이 한 번에 걸리지 않는 날이 있습니다.'],
        lease: { text: ['리스한 오토바이가 수리점에 가는 날이 잦아졌습니다. 리스 회사는 돈을 더 내면 새것으로 바꿔 주겠다고 합니다.', '리스한 오토바이의 주행 거리가 많이 쌓였습니다. 리스 회사에서 바꿀지 그대로 탈지 물어 왔습니다.', '리스 계약 기간이 끝나 갑니다. 리스 회사는 새것으로 이어 갈지 타던 것을 더 탈지 정해 달라고 합니다.'] },
        ev: { text: ['빌려 타는 스쿠터가 점검소에 가는 날이 잦아졌습니다. 렌탈 회사는 돈을 더 내면 새것으로 바꿔 주겠다고 합니다.', '빌려 타는 스쿠터의 배터리가 전보다 빨리 닳습니다. 렌탈 회사에서 바꿀지 그대로 탈지 물어 왔습니다.', '렌탈 계약 기간이 끝나 갑니다. 렌탈 회사는 새것으로 이어 갈지 타던 것을 더 탈지 정해 달라고 합니다.'] },
        choices: [
          { label: '새 오토바이를 산다', lease: { label: '새 오토바이로 바꿔 받는다' }, ev: { label: '새 스쿠터로 바꿔 받는다' }, cost: 3, fx: { safe: 6 }, note: '올해 수리비가 줄어듦', lean: 'safe', later: [{ p: 1, w: 16, coin: 1.2, good: 1, text: '새 {bike}라 올해 수리비와 {fuel} 지출이 줄었습니다.' }] },
          { label: '쓸 만한 중고로 바꾼다', lease: { label: '덜 탄 중고로 바꿔 받는다' }, ev: { label: '덜 탄 중고로 바꿔 받는다' }, cost: 1.2, note: '부품이 또 나갈 수 있음', lean: 'calc', later: [{ p: 0.45, w: 12, coin: -0.9, text: '바꾼 중고 {bike}도 부품을 갈아야 했습니다.' }] },
          { label: '고쳐 가며 그대로 탄다', cost: 0, fx: { hp: -2 }, note: '길에서 멈출 수 있음', lean: 'call', later: [{ p: 0.55, w: 10, coin: -0.8, fx: { hp: -4, grade: -3 }, text: '타던 {bike}가 길에서 멈춰 견인하고 며칠 일을 못 했습니다.' }] }
        ] },
      { id: 'repair', tag: '정비', title: '정비소 견적', auto: 0,
        text: ['엔진 쪽에서 소리가 납니다. 정비소에서 크게 손봐야 한다는 견적이 나왔습니다.', '앞바퀴 쪽이 흔들립니다. 정비소는 부품을 여러 개 갈아야 한다고 합니다.', '뒷바퀴에서 쇳소리가 납니다. 정비소에서는 축까지 봐야 한다며 견적을 적어 주었습니다.'],
        lease: { text: ['엔진 쪽에서 소리가 납니다. 리스 회사는 이번 수리비는 계약에 들어 있지 않아 내가 내야 한다고 합니다.', '앞바퀴 쪽이 흔들립니다. 부품값은 리스 계약에 들어 있지 않아 내가 내야 합니다.', '뒷바퀴에서 쇳소리가 납니다. 리스 회사는 오래 타서 생긴 고장이라 내가 내야 한다고 합니다.'] },
        ev: { text: ['모터 쪽에서 소리가 납니다. 렌탈 회사는 이번 수리비는 계약에 들어 있지 않아 내가 내야 한다고 합니다.', '앞바퀴 쪽이 흔들립니다. 부품값은 렌탈 계약에 들어 있지 않아 내가 내야 합니다.', '뒷바퀴에서 쇳소리가 납니다. 렌탈 회사는 오래 타서 생긴 고장이라 내가 내야 한다고 합니다.'] },
        choices: [
          { label: '정비소에서 제대로 고친다', cost: 1.5, fx: { safe: 3 }, lean: 'safe' },
          { label: '중고 부품으로 싸게 고친다', cost: 0.6, note: '다시 고장 날 수 있음', lean: 'calc', later: [{ p: 0.5, w: 10, coin: -1.2, text: '싸게 고친 곳이 다시 고장 나 정비소에 또 갔습니다.' }] },
          { label: '쉬는 날 직접 고쳐 본다', cost: 0.4, fx: { hp: -5, skill: 3 }, note: '쉬는 날이 줄어듦', lean: 'self' }
        ] },
      { id: 'ins', tag: '보험', title: '보험 갱신', auto: 0, noShop: 1,
        text: ['보험 갱신 안내가 왔습니다. 지난해보다 보험료가 올랐습니다.', '보험사에서 다음 해 보험료를 알려 왔습니다. 사고 기록에 따라 금액이 달라진다고 합니다.', '이륜차 보험료를 견적 내 보니 회사마다 차이가 큽니다. 갱신 날까지 한 주 남았습니다.'],
        choices: [
          { label: '보장 그대로 갱신한다', cost: 1, fx: { hp: 1 }, lean: 'self' },
          { label: '보장을 줄여 보험료를 낮춘다', cost: 0.3, note: '사고 때 일부를 직접 냄', lean: 'calc', later: [{ p: 0.3, w: 14, coin: -2, text: '작은 접촉 사고가 나서 보험이 안 되는 몫을 직접 냈습니다.' }] },
          { label: '안전 운전 교육을 듣고 할인받는다', cost: 0.6, fx: { hp: -4, safe: 3 }, note: '쉬는 날 하루를 씀', lean: 'safe' }
        ] },
      { id: 'rest', tag: '몸', title: '한 달 쉬라는 말', auto: 1,
        text: ['손목과 허리가 아파 병원에 갔습니다. 의사는 한 달쯤 쉬는 편이 좋다고 합니다.', '무릎이 계속 아픕니다. 병원에서는 배달을 잠시 쉬고 치료를 받으라고 합니다.', '아침이면 손가락이 잘 펴지지 않습니다. 의사는 손잡이를 오래 쥐어서 그렇다며 한 달쯤 쉬라고 합니다.'],
        choices: [
          { label: '한 달 쉬며 치료받는다', cost: 0.3, fx: { hp: 16 }, rest: 4, note: '4주 동안 콜 수입 약 {inc}만 원이 줄어듦', lean: 'self' },
          { label: '일하면서 치료를 받는다', cost: 0.5, fx: { hp: 6 }, note: '통증이 다시 올 수 있음', lean: 'calc', later: [{ p: 0.35, w: 12, fx: { hp: -10 }, text: '통증이 다시 올라와 병원에 또 다녔습니다.' }] },
          { label: '참고 그대로 일한다', cost: 0, fx: { hp: -3 }, note: '더 오래 쉬게 될 수 있음', lean: 'call', later: [{ p: 0.55, w: 8, coin: -0.5, fx: { hp: -10 }, text: '통증이 심해져 병원에 다니며 며칠 일을 쉬었습니다.' }] }
        ] },
      { id: 'prep', tag: '준비', title: '모은 돈을 어디에', auto: 1,
        text: ['통장에 돈이 조금 모였습니다. 쉼터 동료들은 저마다 다른 데에 돈을 쓰라고 합니다.', '쉼터에서 아는 사장님이 작은 배달 대행 사무실을 같이 차려 보자고 합니다.', '통장을 보니 지난해 이맘때보다 돈이 더 남았습니다. 이 돈을 어디에 쓸지 정하려고 합니다.'],
        choices: [
          { label: '이륜차 정비 학원 저녁반에 다닌다', cost: 1.5, fx: { hp: -6, skill: 2 }, lean: 'calc', later: [{ p: 1, w: 18, coin: 0.8, good: 1, text: '배운 대로 간단한 정비를 직접 해서 수리비를 아꼈습니다.' }] },
          { label: '적금에 넣어 둔다', cost: 2, note: '20주 동안 꺼내 쓸 수 없음', lean: 'self', later: [{ p: 1, w: 20, coin: 2.1, good: 1, text: '적금을 끝까지 부었습니다. 이자가 조금 붙어 돌아왔습니다.' }] },
          { label: '아는 사장님과 사무실을 같이 차린다', cost: 3, fx: { hp: -4 }, note: '잘되면 몫이 크고 안되면 일부만 돌려받음', lean: 'people', later: [{ p: 0.5, w: 20, coin: 4.2, good: 1, text: '같이 차린 사무실에 일이 붙어 나눈 몫이 들어왔습니다.' }, { p: 0.5, w: 20, coin: 1.5, text: '사무실 일이 생각보다 적어 정리하고 넣은 돈의 일부만 돌려받았습니다.' }] }
        ] },
      { id: 'lend', tag: '동료', title: '돈을 빌려 달라는 동료', auto: 1,
        text: ['같은 쉼터 동료 라이더가 다쳐 한 달을 쉬게 되었습니다. 월세가 밀렸다며 돈을 빌려 달라고 합니다.', '오래 같이 일한 동료가 오토바이 할부가 밀렸다며 돈을 빌려 달라고 합니다.', '지난해 들어온 신입 라이더가 사고 합의금이 모자란다며 돈을 빌려 달라고 합니다.'],
        choices: [
          { label: '달라는 만큼 빌려준다', cost: 2, lean: 'people', later: [{ p: 0.7, w: 18, coin: 2, fx: { rep: 2 }, good: 1, text: '동료가 빌린 돈을 갚으며 고맙다고 했습니다.' }, { p: 0.3, w: 18, coin: 0, text: '동료는 아직 돈을 갚지 못했습니다. 일을 그만두고 고향으로 내려갔습니다.' }] },
          { label: '갚지 않아도 되는 만큼만 보탠다', cost: 0.5, fx: { rep: 3 }, lean: 'people' },
          { label: '사정을 말하고 거절한다', cost: 0, fx: { rep: -2, hp: -1 }, lean: 'calc' }
        ] }
    ]
  };

  D.LEAN = {
    row: '올해 고른 쪽', evenBelow: 0.42,
    call: { name: '콜 먼저', pre: '콜을 다 받은', line: '어려운 자리에서 콜과 등급을 먼저 골랐습니다.' },
    safe: { name: '안전 먼저', pre: '천천히 달린', line: '어려운 자리에서 안전과 정비를 먼저 챙겼습니다.' },
    people: { name: '사람 먼저', pre: '사람을 챙긴', line: '어려운 자리에서 가게와 손님, 동료를 먼저 챙겼습니다.' },
    calc: { name: '계산 먼저', pre: '셈이 빠른', line: '어려운 자리에서 단가와 비용을 먼저 따졌습니다.' },
    self: { name: '내 몸 먼저', pre: '자기 삶을 지킨', line: '어려운 자리에서 내 몸과 생활을 먼저 챙겼습니다.' },
    even: { name: '두루', pre: '', line: '어려운 자리마다 그때그때 다르게 골랐습니다.' },
    fix: { 'safe|교통안전 교육 강사': '안전을 가르치는', 'self|오토바이를 내려놓은 라이더': '' }
  };

  /* ---------- 바닥 면담 ---------- */
  function lowLeft(S, k) { return ((S.seenN && S.seenN['low:' + k]) || 0) < 2; }
  D.LOW = [
    { res: 'coin', below: 0, cond: function (S) { return lowLeft(S, 'coin'); }, title: '카드값 날',
      texts: [
        ['카드값이 빠져나가는 날인데 통장이 마이너스입니다. 이번 달 {rent}{도} 아직입니다.', '휴대폰 요금이 연체되었다는 문자가 왔습니다.'],
        ['보험료 자동이체가 잔액 부족으로 실패했습니다.', '오토바이 수리비를 다음 달로 미뤄 달라고 했습니다.'],
        ['카드 회사에서 할부 전환 안내 전화가 왔습니다.', '두 달째 저축을 못 했습니다.'],
        ['통장이 바닥나 지사 선지급을 알아봅니다.', '정산일 전까지 {fuel}{이} 모자랍니다.'],
        ['연말 정산을 보니 올해 나간 돈이 들어온 돈보다 많았습니다.', '통장 잔액을 확인하는 횟수가 늘었습니다.']],
      choices: [{ label: '쉬는 날 없이 2주 몰아서 탄다', fx: { hp: -12, coin: 45 } }, { label: '아는 사람에게 빌리고 천천히 갚는다', fx: { coin: 30, rep: -4 } }, { label: '쓰던 장비 몇 개를 판다', fx: { coin: 20, safe: -5 } }] },
    { res: 'grade', below: 22, cond: function (S) { return lowLeft(S, 'grade') && (!S.path || S.path === 'app'); }, title: '배차가 줄었다',
      texts: [
        ['등급이 내려간 뒤로 콜이 뜸해졌다는 느낌이 듭니다. 회사는 거리와 위치로 배차한다고 설명합니다.', '프로모션 보상 안내가 이번 달에는 오지 않았습니다.'],
        ['쉼터에서 나만 콜 알림이 조용합니다.', '등급 화면 막대가 맨 아래 칸에 머뭅니다.'],
        ['미션 대상에서 빠졌다는 안내가 왔습니다.', '피크 시간에도 30분째 콜이 없습니다.'],
        ['등급 기준이 바뀌었다는 안내를 늦게 봤습니다.', '달리미 단골 가게 콜이 다른 라이더에게 갑니다.'],
        ['오래 탄 경력과 등급 화면이 따로 놉니다.', '새로 온 라이더들보다 콜이 적습니다.']],
      choices: [{ label: '한 주 동안 모든 콜을 받는다', fx: { hp: -10, grade: 16 } }, { label: '콜마루 비중을 늘려 버틴다', fx: { grade: 6, coin: -6 } }] },
    { res: 'rep', below: 22, cond: function (S) { return lowLeft(S, 'rep'); }, title: '가게들이 머뭇거린다',
      texts: [
        ['단골 가게 사장이 요즘 다른 라이더에게 먼저 전화한다고 말합니다.', '새봄이 사장님이 내 이름을 듣고 표정이 바뀌었다고 조용히 알려 줍니다.'],
        ['쉼터에서 내 차례를 건너뛰는 사람이 생겼습니다.', '가게 픽업 창구에서 인사를 받지 못했습니다.'],
        ['신입들이 다른 고참에게 먼저 묻습니다.', '지사 회의에서 내 이름이 민원 목록에 올랐습니다.'],
        ['오래 거래한 가게 두 곳이 대행을 바꾸겠다고 합니다.', '라이더 모임 대화방에서 내 말에 답이 없습니다.'],
        ['단골 손님 요청 사항 칸이 비어 있습니다.', '가게 사장들이 인사만 하고 말을 아낍니다.']],
      choices: [{ label: '가게마다 찾아가 사과하고 인사한다', fx: { hp: -8, rep: 14 } }, { label: '한동안 단골 가게 콜을 먼저 받는다', fx: { rep: 9, grade: -4, coin: -4 } }] }
  ];

  /* ---------- 한 해 정리에 뜨는 한 줄 ---------- */
  D.LETTERS = {
    rep: {
      high: [{ t: '오늘도 기다려 줘서 고마워요. 물 한 병 가져가요. (진 사장)', y: [1, 10] }, { t: '라이더님 오시면 안심이 돼요. (1104호 손님)', y: [1, 15] }, { t: '선배 덕에 신입들이 덜 헤맵니다. (은재)', y: [6, 15] }],
      mid: [{ t: '조리 대기 미안해요. 다음엔 시간 맞출게요. (새봄)', y: [1, 4] }, { t: '요즘 얼굴 보기 어렵네. 바쁜 건 좋은데. (도하)', y: [2, 15] }],
      low: [{ t: '요즘 픽업이 자꾸 늦던데 무슨 일 있어? (진 사장)', y: [1, 10] }, { t: '쉼터에서 네 이야기가 좀 돌더라. (도하)', y: [2, 15] }]
    },
    grade: {
      high: [{ t: '이번 달 프로모션 보상이 들어왔습니다. (달리미 알림)', y: [1, 15] }, { t: '등급 높은 사람한테 좋은 콜 가는 거 맞나 봐. (도하)', y: [2, 12] }],
      mid: [{ t: '골드 기준까지 23건 남았습니다. (달리미 알림)', y: [1, 15] }, { t: '등급 너무 신경 쓰지 마. 몸이 먼저야. (도하)', y: [2, 15] }],
      low: [{ t: '이번 달 등급이 내려갔습니다. (달리미 알림)', y: [1, 15] }, { t: '요즘 콜 잘 안 잡혀? 나도 그래. (은재)', y: [6, 15] }]
    },
    safe: {
      high: [{ t: '오토바이 관리 잘했네. 패드가 아직 반이야. (정비소 사장)', y: [1, 15] }, { t: '선배 빗길 점검표 아직 씁니다. (은재)', y: [6, 15] }],
      mid: [{ t: '타이어 홈이 반쯤 닳았어. 겨울 전에 갈아. (정비소 사장)', y: [1, 15] }],
      low: [{ t: '브레이크 소리 들었어? 오늘 꼭 봐. (도하)', y: [1, 12] }, { t: '이 상태로 언덕 타면 안 돼. (정비소 사장)', y: [1, 15] }]
    }
  };
  D.LETTER_TAGS = {
    tired: [{ t: '얼굴이 많이 상했다. 피크 끝나면 바로 들어가. (도하)', y: [1, 6] }, { t: '요즘 쉼터에서 졸던데요. 괜찮아요? (새봄)', y: [1, 4] },
      { t: '하루 몇 시간 타는지 적어 봐. 생각보다 많을 거야. (진 사장)', y: [3, 12] }, { t: '검진 날짜는 잡았어? 미루지 마. (오 지사장)', y: [8, 15] }],
    crash: [{ t: '사고 처리하고 바로 쉰 거 잘했어. (도하)', y: [1, 15] }, { t: '보험 서류는 내가 봐 줄게. (오 지사장)', y: [2, 15] }],
    late: [{ t: '처음 온 날 길 물어보던 게 엊그제 같은데. (진 사장)', y: [10, 15] }, { t: '저도 이제 신입을 받습니다. 선배 생각이 나요. (은재)', y: [10, 15] }]
  };

  /* ---------- 결말 ---------- */
  D.TITLES = {
    ace: '솔빛동 고참 라이더', boss: '번개대행 솔빛지사장', lead: '솔빛지사 배차 팀장', owner: '솔빛통닭 2대 사장',
    shopRider: '솔빛통닭 전담 라이더', mech: '이륜차 정비사', garage: '정비소 사장', coach: '교통안전 교육 강사', quit: '오토바이를 내려놓은 라이더'
  };
  D.END = {
    ace: '솔빛동 골목을 다 외운 라이더로 15년차를 마쳤습니다. 출입구가 두 개인 단지와 계단이 가파른 원룸 건물을 다 압니다.',
    boss: '번개대행 솔빛지사장으로 마쳤습니다. 가게 계약서와 라이더 정산표가 책상에 나란히 놓여 있습니다.',
    lead: '솔빛지사 배차 팀장으로 마쳤습니다. 라이더 열 명의 콜을 나누는 일을 오래 했습니다.',
    owner: '솔빛통닭 2대 사장이 되었습니다. 이제 픽업 창구 앞에서 라이더를 기다리는 쪽입니다.',
    shopRider: '솔빛통닭 전담 라이더로 마쳤습니다. 가게 단골들의 집 앞을 거의 다 압니다.',
    mech: '이륜차 정비 기술을 익혀 정비사로 마쳤습니다. 라이더들이 오토바이 소리만 듣고도 찾아옵니다.',
    garage: '동네 이륜차 정비소 사장이 되었습니다. 단골 라이더들의 오토바이 상태를 장부에 적어 둡니다.',
    coach: '{y}년차에 교통안전 교육 강사가 되었습니다. 신규 라이더들의 첫 세 시간을 맡습니다.',
    quit: '{y}년차에 {letgo} 물류 창고 일을 시작했습니다. 쉬는 날에는 쉼터에 들러 인사합니다.',
    calls: '마친 콜은 모두 {n}건이었습니다.', crash0: '사고 처리를 한 일 없이 마쳤습니다.', crashN: '사고 처리를 {n}번 하고 다시 탔습니다.',
    rest1: '한 반기는 앱을 끄고 쉬었습니다.', restN: '{n}번 앱을 끄고 쉬었습니다.',
    pathApp: '4년차부터 앱 전업으로 탔습니다.', pathBranch: '4년차부터 번개대행 솔빛지사에서 일했습니다.', pathShop: '4년차부터 솔빛통닭 전담 라이더로 일했습니다.', pathPrep: '4년차부터 콜을 줄이고 다른 일을 배웠습니다.'
  };

  /* ---------- 용어 도감 ---------- */
  D.TERMS = [
    { id: 'call', name: '콜', match: ['콜 수락', '콜을'], text: '배달 요청 한 건을 부르는 말입니다. 앱에 콜이 뜨면 라이더가 수락하거나 넘깁니다.' },
    { id: 'accept', name: '수락률', text: '받은 콜 가운데 수락한 비율입니다. 수락률이 배차에 영향을 준다는 라이더 쪽 주장이 있고, 회사는 다르게 설명합니다.' },
    { id: 'pickup', name: '픽업', text: '가게에서 음식을 받는 일입니다.' },
    { id: 'cookwait', name: '조리 대기', text: '라이더가 가게에 왔는데 음식이 덜 되어 기다리는 시간입니다. 기다리는 시간은 건당 수입이 붙지 않습니다.' },
    { id: 'dispatch', name: '배차', match: ['AI 배차'], text: '주문에 라이더를 정하는 일입니다. 앱의 알고리즘이 정하는 것을 AI 배차라고 부르고, 그 방식은 공개되지 않습니다.' },
    { id: 'bundle', name: '묶음 배달', match: ['묶음'], text: '한 라이더가 여러 집을 한 번에 배달하는 방식입니다. 한 집만 가는 것은 단건 배달이라고 합니다.' },
    { id: 'fee', name: '배달료', match: ['배달팁', '배달비'], text: '라이더가 받는 돈은 배달료, 손님이 내는 돈은 배달팁, 가게가 내는 돈은 배달비로 서로 다릅니다.' },
    { id: 'weather', name: '기상할증', match: ['할증'], text: '비·눈이 오거나 아주 춥고 더운 날 배달료에 더 붙는 돈입니다. 거리가 멀면 붙는 것은 거리 할증입니다.' },
    { id: 'peak', name: '피크', text: '점심·저녁처럼 주문이 몰리는 시간입니다.' },
    { id: 'mission', name: '미션', match: ['프로모션'], text: '정해진 시간에 정해진 건수를 채우면 주는 추가 보상입니다.' },
    { id: 'grade', name: '등급', match: ['골드', '마스터'], text: '건수와 근무일로 나눈 라이더 등급입니다. 등급에 따라 보상이 달라집니다.' },
    { id: 'branch', name: '지사', match: ['지사장', '배달대행'], text: '지역 배달대행 업체 사무실입니다. 가게와 직접 계약하고 소속 라이더에게 배차합니다.' },
    { id: 'agency', name: '대행료', text: '가게가 배달대행 지사에 내는 건당 수수료입니다. 라이더 몫, 배차 프로그램 이용료, 지사 운영비가 들어갑니다.' },
    { id: 'paidins', name: '유상운송 보험', match: ['유상운송'], text: '돈을 받고 물건을 나를 때 쓰는 이륜차 보험입니다. 배달 종사자는 가입해야 앱이나 지사와 계약할 수 있습니다.' },
    { id: 'timeins', name: '시간제 보험', text: '배달하는 시간에만 적용되는 이륜차 보험입니다. 보험료가 싸지만 배달 시간 밖의 사고는 다루지 않습니다.' },
    { id: 'worker', name: '노무제공자', match: ['산재'], text: '근로자는 아니지만 일하고 대가를 받는 사람을 산재·고용보험에서 부르는 말입니다. 배달 라이더는 노무제공자로 산재보험을 적용받습니다.' },
    { id: 'plate', name: '전면 번호판', text: '오토바이 앞쪽에 다는 번호판입니다. 달면 보험료 할인을 받을 수 있습니다.' },
    { id: 'dtg', name: 'DTG', match: ['운행 기록 장치'], text: '디지털 운행 기록 장치입니다. 달면 보험료 할인 항목이 됩니다.' },
    { id: 'edu', name: '교통안전 교육', text: '새로 배달 일을 시작하는 사람이 받는 3시간 교육입니다. 수료해야 계약할 수 있습니다.' }
  ];

  /* ---------- 제도 도감 ---------- */
  D.BOOK = [
    { id: 'start', src: '공식', title: '교육과 보험', body: '돈을 받고 음식을 나르려면 유상운송 보험에 들어야 합니다. 가정용 보험으로는 배달 중 사고가 처리되지 않습니다. 새로 일을 시작하는 사람에게 교통안전 교육을 받게 하는 곳이 많습니다.' },
    { id: 'grade', src: '보도', title: '등급과 미션', body: '배달 앱은 라이더 등급과 미션을 둡니다. 한 달 건수, 근무 일수, 수락률 같은 조건을 채우면 보상이 붙고, 조건은 앱과 시기마다 바뀝니다.' },
    { id: 'dispatch', src: '보도', title: '배차를 둘러싼 말', body: 'AI 배차를 잇달아 거절하면 배차가 늦어진다는 것이 라이더 노조의 주장입니다. 회사 쪽은 배차가 늦어 주문이 취소되면 회사가 손실을 부담한다고 설명했습니다. 알고리즘은 공개되지 않습니다.' },
    { id: 'fee', src: '보도', title: '바뀐 배달료', body: '배달 앱은 배달료 체계를 여러 번 바꿨습니다. 먼 거리 배달료를 올렸다는 회사 발표와 기본 배달료가 낮아졌다는 라이더 쪽 말이 함께 나와, 발표와 체감이 다를 때가 많습니다.' },
    { id: 'income', src: '보도', title: '라이더 수입은 출처마다 다름', body: '라이더 수입은 조사한 곳마다 크게 다릅니다. 노조 설문, 연구기관 설문, 회사 발표의 숫자가 서로 달라 한 숫자를 평균으로 보기 어렵습니다.' },
    { id: 'ins', src: '보도', title: '보험료', body: '유상운송 이륜차 보험료는 가정용 보험보다 훨씬 비쌉니다. 종합보험까지 드는 라이더는 많지 않다는 보도가 있고, 전면 번호판이나 운행 기록 장치를 달면 할인 항목이 됩니다.' },
    { id: 'injury', src: '공식', title: '산재', body: '배달 라이더도 산재보험을 적용받고, 여러 곳에서 일해도 적용됩니다. 일하다 다치거나 일 때문에 병이 생기면 산재를 신청할 수 있습니다.' },
    { id: 'branch', src: '보도', title: '배달대행 지사', body: '배달대행은 가게가 지사와 건당 계약하고, 지사는 배차 프로그램을 써서 소속 라이더에게 건당으로 줍니다. 대행 수수료에는 라이더 인건비, 프로그램 이용료, 지사 운영비가 들어간다는 2020년 보도가 있습니다.' },
    { id: 'weather', src: '보도', title: '날씨와 접수 제한', body: '배달 앱은 비나 눈이 오거나 아주 춥고 더운 날 배달료에 기상할증을 붙입니다. 눈이 많이 오면 그 지역 가게의 주문 접수를 잠시 막기도 합니다.' }
  ];

  root.RIDER_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
