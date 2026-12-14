/* 첫 촬영 · 게임 문구와 숫자는 모두 이 파일에서 고칩니다. 전역 이름은 TEM_DATA 입니다.

   교사 파일(teacher/data.js)과 같은 키
     T, MONTHS, BAL, TASKS, TUTORIAL, CARDS, WARN_EVENTS, KNOWHOW, DILEMMAS, LETTERS, TITLES, BOOK
   이름만 바뀐 키
     GRADES, DUTIES  ->  ROLES(올해 맡을 장비·일), CREWS(조 편성)
   이 모드에만 있는 키
     SHIFT    주별 근무조 이름과 체력 계수(주간조, 오후조, 야간조, 휴무)
     STAGES   대표 해 10개(id, 이름, 그해 목표, 그해 열리는 것)
     SKIPS    대표 해 사이를 건너뛰는 세월 요약
     SCENE    분석실에 놓이는 물건 목록(step이 있는 것은 안내 8단계, when이 있는 것은 성장하며 놓임)
     CERTS    국가기술자격 사다리(응시 요건, 시험 주, 합격 확률 규칙)
     DEGREES  학력 단계
     EVENTS   연차 사건
     FORK     15년차 갈림길 네 길, 길마다 마지막 해 사건과 결말
   교사 파일에만 있고 여기에 없는 키
     SCHOOLS, QUAL, PROMO, BONUS_GRADE (전보, 승진 점수, 성과상여금은 이 모드에 없음)
   수치 키 이름
     hp 체력, skill 숙련, req 의뢰 부서 신뢰, crew 조원 신뢰, edu 학업 진도, 누계는 shots 찍은 시료, certs 자격증

   분석실에 놓일 물건(SCENE) 18개
     안내 8단계    의뢰 접수대, 에어샤워 문, 시편 가공 장비, 시편 홀더와 액체질소 통,
                   현미경 기둥, 조작 탁자와 모니터, 계측 화면, 보고용 컴퓨터
     성장하며 놓임  인수인계 일지 게시판, 휴게 의자, 시편 보관함, 자격증 액자, 후배 자리,
                   조 편성 보드, 둘째 현미경, 자동 계측 장비, 사내 강의 자리, 명장 명패
*/
(function (root) {
  var D = {};

  /* ---------- 화면 문구 ---------- */
  D.T = {
    title: '첫 촬영',
    sub: '반도체 분석실 1~25년차',
    question: '1월 2일, 처음 들어간 분석실에서 1년차부터 25년차까지 일해 봅니다.',
    start: '시작하기',
    cont: '이어 하기',
    records: '지난 기록',
    noRecord: '',
    year: '년차',
    termNews: '용어 도감',
    hp: '체력', skill: '숙련', req: '의뢰 부서 신뢰', crew: '조원 신뢰', edu: '학업 진도',
    shots: '찍은 시료', certs: '자격증', degree: '학력',
    speedPause: 'Ⅱ',
    nav: { room: '분석실', tasks: '할 일', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    taskGood: '제대로', taskQuick: '빨리',
    weeksLeft: '주 남음', overdue: '마감 지남',
    semHead: '근무 뒤 남는 힘을 어디에 쓸까요',
    semBody: '이번 반기에 할 일을 고릅니다. 많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다',
    semCost: '이번 반기 주마다 체력',
    semOverlap: '겹침',
    semNow: '이번 반기',
    semNone: '고른 것 없음',
    firstHead: '첫 사진이 나갔습니다',
    firstBody: '시료 한 점이 사진 한 장이 되는 길을 한 바퀴 돌았습니다. 이제 의뢰가 줄줄이 들어옵니다.',
    ok: '계속',
    next: '다음',
    offWeek: '휴무',
    collapseHead: '몸이 먼저 멈췄습니다',
    collapseBody: '교대 시간이 되어도 몸이 일어나지 않습니다. 조장님께 전화를 드려야 합니다.',
    collapseBodies: ['교대 시간이 되어도 몸이 일어나지 않습니다. 조장님께 전화를 드려야 합니다.', '야간 근무 중에 손이 떨려 시편을 놓쳤습니다. 조장님이 오늘은 들어가라고 합니다.', '눈이 따갑고 초점이 맞지 않습니다. 사내 의원에서 며칠 쉬라는 소견을 받았습니다.', '또 병가입니다. 조장님이 교대 일정을 다시 짜야 한다고 합니다.'],
    sick: '병가', sickNote: '2주 쉬고 돌아옵니다. 이번 반기 계획은 내려놓습니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 병가를 썼습니다.',
    leave: '휴직', leaveNote: '남은 한 해를 쉬고 체력을 채워 돌아옵니다. 그해 경력은 멈춥니다.',
    yearEndHead: '년차를 마쳤습니다',
    shotsYear: '올해 찍은 시료', shotsSum: '찍은 시료 누계',
    letter: '올해 받은 한마디',
    knowHead: '올해 얻은 노하우',
    knowBody: '한 장을 고릅니다.',
    assignHead: '올해 맡을 일과 조를 정합니다',
    assignBody: '1월 조 편성입니다.',
    role: '장비·일', crewLabel: '조 편성',
    fixedDuty: '이미 정해졌습니다',
    assignGo: '이렇게 정합니다',
    skipHead: '세월',
    skipGo: '다음 해로',
    forkHead: '15년차, 갈림길',
    forkBody: '지금까지 쌓은 것을 어디에 쓸지 정합니다. 어느 길이든 얻는 것과 치르는 것이 있습니다.',
    forkGo: '이 길로 갑니다',
    endHead: '25년차를 마쳤습니다',
    newGame: '새 게임',
    restYears: '쉬어 간 해',
    sickCount: '병가',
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
    roomItems: '분석실에 생긴 것',
    nextStage: '다음 단계까지',
    roleNow: '맡은 장비·일', crewNow: '속한 조', shiftNow: '이번 주 근무',
    examHead: '시험 날',
    examPass: '합격했습니다.',
    examFail: '이번에는 떨어졌습니다. 다음 시험 주에 다시 볼 수 있습니다.',
    examGo: '응시한다',
    examSkip: '이번에는 건너뛴다',
    examGoNote: '붙을 확률 {p}%', examSkipNote: '체력 그대로, 다음 시험 날에 다시 볼 수 있음',
    examLocked: '응시 요건을 채우지 못했습니다.',
    stars: '25년 기록'
  };

  /* ---------- 달력 ---------- */
  D.MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  /* ---------- 교대 근무(게임용으로 단순화) ---------- */
  /* 한 달 4주가 위에서부터 차례로 돕니다. cost 는 할 일 체력 비용에 곱하는 계수, regen 은 그 주 저절로 돌아오는 체력 */
  D.SHIFT = {
    cycle: ['day', 'aft', 'night', 'off'],
    weeks: {
      day:   { name: '주간조', cost: 1.0, regen: 2.4 },
      aft:   { name: '오후조', cost: 1.1, regen: 2.0 },
      night: { name: '야간조', cost: 1.4, regen: 1.0 },
      off:   { name: '휴무',   cost: 0.0, regen: 13 }
    },
    note: '실제로는 4조 3교대가 흔하다는 보도가 있습니다. 게임에서는 달마다 4주가 주간, 오후, 야간, 휴무로 돌도록 줄였습니다. 방학은 없습니다.'
  };

  /* ---------- 숫자 균형 ---------- */
  D.BAL = {
    weekMs: { 1: 1200, 3: 400, 8: 150 },
    weeksPerMonth: 4,
    hpStart: 100,
    shiftRegen: 'SHIFT',     // 주별 회복은 D.SHIFT 의 regen 을 씁니다
    stageRegen: 0.25,        // 숙련 단계마다 더해지는 회복
    taskDue: 5,              // 할 일 마감(주)
    pendingStress: 0.35,     // 쌓인 할 일 하나당 주마다 체력
    lowReqAt: 30,            // 의뢰 부서 신뢰가 이보다 낮으면 재의뢰가 늘어남
    lowReqRate: 0.14,
    lowCrewAt: 30,           // 조원 신뢰가 이보다 낮으면 도움을 못 받고 인수인계 일이 늘어남
    overlapFrom: 3,
    overlapRate: 0.4,
    reqCarry: 0.3, reqBase: 45,
    crewCarry: 0.5, crewBase: 45,
    shotsPerYear: [18, 26],  // 한 해 찍는 시료 수 범위(숙련에 따라 오름)
    sickWeeks: 2, sickHp: 60,
    leaveHp: 100,
    stages: [0, 25, 60, 110, 180, 270],
    rates: { urgent: 0.20, redo: 0.17, maint: 0.12, handover: 0.14, remeasure: 0.15, safety: 0.08 },
    monthBusy: { 1: 1.2, 2: 1.0, 3: 1.2, 4: 1.0, 5: 1.0, 6: 1.1, 7: 1.0, 8: 0.9, 9: 1.2, 10: 1.0, 11: 1.0, 12: 1.1 }
  };

  /* ---------- 할 일 ---------- */
  D.TASKS = {
    urgent: {
      name: '급한 분석 의뢰', icon: 'bolt',
      good: { hp: -6, req: 3, skill: 0.5 }, quick: { hp: -2, risk: { p: 0.4, req: -4, spawn: 'redo', news: '사진에 문제가 있다며 다시 의뢰가 왔습니다.' } },
      miss: { hp: -10, req: -8 },
      titles: ['공정 변경 뒤 막 단면 확인', '불량 웨이퍼 한 조각 확인', '라인 정지 원인 확인용 단면', '신규 조건 첫 장 확인', '고객 문의 건 단면 확인', '장비 교체 뒤 비교용 단면', '협력사 시료 확인', '개발 회의 전 확인 요청']
    },
    redo: {
      name: '시편 다시 깎기', icon: 'blade',
      good: { hp: -5, skill: 1.2 }, quick: { hp: -1.5, risk: { p: 0.3, spawn: 'redo', news: '덜 깎인 시편이라 한 번 더 깎아야 합니다.' } },
      miss: { hp: -8, req: -5, crew: -2 },
      titles: ['한쪽이 두꺼운 시편', '표면이 상한 시편', '위치가 어긋난 시편', '너무 얇아져 찢어진 시편', '줄무늬가 남은 시편', '오염이 묻은 시편']
    },
    maint: {
      name: '장비 점검', icon: 'wrench',
      good: { hp: -4, skill: 1.0 }, quick: { hp: -1, risk: { p: 0.35, hp: -4, news: '점검을 건너뛴 장비가 한 번 멈췄습니다.' } },
      miss: { hp: -8, crew: -6 },
      titles: ['현미경 정기 점검', '진공 상태 확인', '시편 가공 장비 소모품 교체', '냉각 장치 확인', '보정 시료 확인', '조작 탁자 주변 정리']
    },
    handover: {
      name: '인수인계 일지', icon: 'note',
      good: { hp: -3, crew: 3 }, quick: { hp: -1, risk: { p: 0.4, crew: -4, news: '일지에서 한 줄이 빠져 다음 조가 헤맸습니다.' } },
      miss: { hp: -6, crew: -8 },
      titles: ['오늘 찍은 시료와 남은 시료 정리', '장비 상태 기록', '다음 조가 알아야 할 의뢰 메모', '홀더 사용 기록', '미완료 보고서 목록']
    },
    remeasure: {
      name: '치수 다시 재기 요청', icon: 'ruler',
      good: { hp: -4, req: 2, skill: 0.6 }, quick: { hp: -1, risk: { p: 0.35, req: -3, news: '측정 위치가 다르다며 한 번 더 요청이 왔습니다.' } },
      miss: { hp: -8, req: -6 },
      titles: ['측정 위치 변경 요청', '기준선 다시 잡아 달라는 요청', '같은 사진에서 다른 층 재기', '이전 사진과 같은 방식으로 재기', '측정 개수를 늘려 달라는 요청']
    },
    safety: {
      name: '안전 교육', icon: 'shield',
      good: { hp: -3, skill: 0.3, crew: 1 }, quick: { hp: -0.5, risk: { p: 0.3, hp: -6, crew: -3, news: '점검에서 빠진 항목이 나왔습니다.' } },
      miss: { hp: -6, crew: -5 },
      titles: ['정기 안전 교육 이수', '방진복 착용 점검', '비상 대응 훈련', '장비 사용 교육 갱신', '작업 전 확인 항목 점검']
    }
  };

  /* ---------- 첫 안내 8단계 (1년차 1월) ---------- */
  D.TUTORIAL = [
    { id: 'intake', icon: 'inbox', scene: 'intake', name: '의뢰 받기', btn: '의뢰 받기',
      what: '개발 부서에서 온 의뢰서를 읽고 어느 위치를 왜 보고 싶은지 확인합니다.',
      why: '위치나 목적을 잘못 알면 사진을 찍고도 다시 해야 합니다.' },
    { id: 'suit', icon: 'suit', scene: 'airshower', name: '방진복 입고 들어가기', btn: '방진복 입기',
      what: '방진복을 입고 에어샤워를 거쳐 분석실로 들어갑니다.',
      why: '먼지 한 알이 시편과 사진에 남을 수 있습니다.' },
    { id: 'cut', icon: 'blade', scene: 'fib', name: '시편 얇게 깎기', btn: '시편 깎기',
      what: '의뢰받은 위치를 이온빔으로 아주 얇은 조각이 되도록 깎아 냅니다.',
      why: '전자빔이 지나갈 만큼 얇아야 사진이 나옵니다.' },
    { id: 'load', icon: 'holder', scene: 'holder', name: '시편 넣기', btn: '시편 넣기',
      what: '조각을 홀더에 고정해 현미경 기둥에 넣습니다. 옆에 액체질소 통이 놓입니다.',
      why: '단단히 고정해야 찍는 동안 시편이 흘러가지 않습니다.' },
    { id: 'axis', icon: 'axis', scene: 'column', name: '결정 방향 맞추기', btn: '방향 맞추기',
      what: '시편을 기울여 결정이 가지런히 보이는 방향, 정대축을 찾습니다.',
      why: '방향이 맞아야 층과 경계가 또렷하게 보입니다.' },
    { id: 'focus', icon: 'focus', scene: 'console', name: '초점 맞추기', btn: '초점 맞추기',
      what: '조작 탁자에서 초점과 비점수차를 맞춰 모니터의 상을 또렷하게 만듭니다.',
      why: '초점이 어긋나면 경계를 어디로 볼지부터 흔들립니다.' },
    { id: 'shoot', icon: 'ruler', scene: 'metro', name: '찍고 재기', btn: '찍고 재기',
      what: '필요한 부분을 사진으로 찍고 계측 화면에서 치수를 잽니다.',
      why: '의뢰한 사람에게 필요한 것은 사진과 함께 치수입니다.' },
    { id: 'report', icon: 'doc', scene: 'report', name: '보고서 보내기', btn: '보고서 보내기',
      what: '사진과 치수를 보고서에 담아 의뢰 부서에 보냅니다.',
      why: '보내야 시료 한 점이 의뢰한 사람의 판단에 쓰입니다.' }
  ];
  D.TUTORIAL_DONE = '첫 사진이 나갔습니다.';

  /* ---------- 분석실에 놓이는 물건 ---------- */
  D.SCENE = [
    { id: 'intake', name: '의뢰 접수대', step: 'intake' },
    { id: 'airshower', name: '에어샤워 문', step: 'suit' },
    { id: 'fib', name: '시편 가공 장비', step: 'cut' },
    { id: 'holder', name: '시편 홀더와 액체질소 통', step: 'load' },
    { id: 'column', name: '현미경 기둥', step: 'axis' },
    { id: 'console', name: '조작 탁자와 모니터', step: 'focus' },
    { id: 'metro', name: '계측 화면', step: 'shoot' },
    { id: 'report', name: '보고용 컴퓨터', step: 'report' },
    { id: 'logboard', name: '인수인계 일지 게시판', when: { task: 'handover', done: 1 } },
    { id: 'restchair', name: '휴게 의자', when: { event: 'firstNight' } },
    { id: 'shelf', name: '시편 보관함', when: { shots: 40 } },
    { id: 'certframe', name: '자격증 액자', when: { certs: 1 } },
    { id: 'juniorDesk', name: '후배 자리', when: { event: 'junior' } },
    { id: 'teamboard', name: '조 편성 보드', when: { year: 5 } },
    { id: 'scope2', name: '둘째 현미경', when: { year: 7 } },
    { id: 'autoMetro', name: '자동 계측 장비', when: { event: 'autoMetro' } },
    { id: 'lecturewall', name: '사내 강의 자리', when: { flag: 'lecturer' } },
    { id: 'plaque', name: '명장 명패', when: { fork: 'craft', year: 25 } }
  ];

  /* ---------- 대표 해 ---------- */
  D.STAGES = [
    { id: 'y1', year: 1, name: '막 들어온 사원', goal: '첫 사진을 보내고 교대 근무에 몸을 맞춥니다.',
      opens: ['안내 8단계', '교대 근무와 할 일 여섯 가지', '기능사 응시(제한 없음)'] },
    { id: 'y2', year: 2, name: '혼자 찍는 사원', goal: '첫 단독 촬영을 해내고 의뢰 부서의 이름을 익힙니다.',
      opens: ['단독 촬영', '장비·일과 조 편성 선택'] },
    { id: 'y3', year: 3, name: '손에 익은 사원', goal: '해석이 엇갈리는 자리에서 내 근거를 말할 수 있게 됩니다.',
      opens: ['산업기사 응시(해당 분야 실무 2년)', '재직자 전형 진학 길', '야간 대학·사내대학 카드'] },
    { id: 'y4', year: 4, name: '후배가 생긴 사원', goal: '내 일과 후배 가르치는 일을 함께 돌립니다.',
      opens: ['후배 배정', '후배 가르치기 카드'] },
    { id: 'y5', year: 5, name: '기사 시험을 보는 사원', goal: '시험과 교대를 겹치지 않게 짭니다.',
      opens: ['기사 응시(해당 분야 실무 4년)', '조 편성 보드'] },
    { id: 'y7', year: 7, name: '어려운 시료를 받는 사원', goal: '더 작아진 시료에 손을 맞춥니다.',
      opens: ['둘째 현미경', '조장 권유', '개선 제안 카드'] },
    { id: 'y10', year: 10, name: '분석실의 중간', goal: '자동 계측 장비 옆에서 내 자리를 찾습니다.',
      opens: ['기능장 응시(해당 분야 실무 9년)', '자동 계측 장비', '사내 강의 카드'] },
    { id: 'y15', year: 15, name: '갈림길에 선 사원', goal: '지금까지 쌓은 것을 어디에 쓸지 정합니다.',
      opens: ['현장 숙련의 길', '조를 이끄는 길', '학위를 마치고 다른 직군으로', '장비 회사나 분석 전문 업체로'] },
    { id: 'y20', year: 20, name: '고른 길의 사원', goal: '고른 길의 일을 한 해 동안 해냅니다.',
      opens: ['길마다 다른 일', '사내 강의 부탁'] },
    { id: 'y25', year: 25, name: '25년차', goal: '마지막 한 해를 마무리하고 지난 일을 정리합니다.',
      opens: ['마지막 해의 사건', '결말'] }
  ];

  /* 대표 해 사이를 건너뛰는 세월. 숫자는 그 사이에 쌓인 것입니다. */
  D.SKIPS = [
    { from: 5, to: 7, text: '6년차에는 시료 수백 점이 사진이 되어 나갔습니다.', fx: { skill: 8, hp: 0 }, shots: 40 },
    { from: 7, to: 10, text: '3년 동안 같은 조 선배 둘이 자리를 옮겼습니다.', fx: { skill: 12 }, shots: 60 },
    { from: 10, to: 15, text: '5년 동안 야간조, 오후조, 주간조를 돌았습니다.', fx: { skill: 15 }, shots: 100 },
    { from: 15, to: 20, text: '5년이 지났습니다. 처음 들어올 때 보던 장비는 이제 분석실에 없습니다.', fx: { skill: 12 }, shots: 100 },
    { from: 20, to: 25, text: '5년 동안 후배가 여럿 들어왔다 나갔습니다. 시료는 더 작아졌고 계측은 더 자동으로 돕니다.', fx: { skill: 10 }, shots: 90 }
  ];

  /* ---------- 학기 카드(반기 카드, 1월·7월) ---------- */
  D.CARDS = [
    { id: 'equip', name: '장비 공부', icon: 'book', cost: 1.4, from: 1,
      gain: { skill: 0.8 }, eff: '숙련 주마다 +0.8',
      risk: '야간조 주에는 체력이 더 듭니다' },
    { id: 'certstudy', name: '자격증 공부', icon: 'cert', cost: 1.3, from: 1,
      gain: { skill: 0.3 }, eff: '응시 요건을 채운 시험의 합격 확률이 오릅니다', certBonus: 0.2,
      risk: '시험 주와 근무조가 겹치면 공부 시간이 줄어듭니다' },
    { id: 'night', name: '야간 대학·사내대학 수업', icon: 'cap', cost: 1.7, from: 3,
      gain: { skill: 0.3, edu: 1 }, eff: '학업 진도가 쌓여 학력 한 단계가 오릅니다',
      risk: '수업 날과 야간조가 겹치는 주가 생깁니다' },
    { id: 'mentor', name: '후배 가르치기', icon: 'team', cost: 1.0, from: 4,
      gain: { crew: 0.5, skill: 0.2 }, eff: '조원 신뢰 주마다 +0.5',
      risk: '내 시료 작업 시간이 줄어 마감이 밀릴 수 있습니다' },
    { id: 'sport', name: '운동', icon: 'run', cost: 0.6, from: 1,
      gain: { crew: 0.1 }, eff: '야간조 주 체력 회복이 0.5 늘어납니다',
      risk: '쉬는 날 몸이 먼저 피곤할 수 있습니다' },
    { id: 'sleep', name: '잠', icon: 'rest', cost: -1.8, from: 1, rest: true,
      gain: { skill: -0.1 }, eff: '체력 주마다 +1.8',
      risk: '배우는 시간이 줄어 숙련이 더디게 오릅니다' },
    { id: 'improve', name: '개선 제안 활동', icon: 'bulb', cost: 1.0, from: 7,
      gain: { req: 0.2, skill: 0.2 }, eff: '반기 끝에 제안이 채택되면 의뢰 부서 신뢰가 오릅니다',
      risk: '채택되지 않으면 쓴 시간이 남지 않습니다' },
    { id: 'lecture', name: '사내 강의', icon: 'board', cost: 1.2, from: 10,
      gain: { crew: 0.3, skill: 0.1 }, eff: '조원 신뢰 주마다 +0.3',
      risk: '강의 준비로 쉬는 시간이 줄어듭니다' }
  ];

  /* ---------- 올해 맡을 장비·일, 조 편성 (위험 예고) ---------- */
  D.ROLES = [
    { id: 'prep', name: '시편 가공 위주', warn: '시편을 다시 깎는 일이 늘고 숙련이 깎는 쪽으로 쌓입니다', mod: { redo: 1.6, remeasure: 0.9 } },
    { id: 'shoot', name: '촬영 위주', warn: '치수 다시 재기 요청이 늘고 장비 점검이 자주 돌아옵니다', mod: { remeasure: 1.5, maint: 1.2 } },
    { id: 'rush', name: '급한 의뢰 전담', warn: '급한 의뢰가 잦고 인수인계 일지가 길어집니다', mod: { urgent: 1.7, handover: 1.3 } }
  ];
  D.CREWS = [
    { id: 'fast', name: '손이 빠른 조', warn: '의뢰가 빨리 나가지만 확인 항목을 건너뛰기 쉽습니다', mod: { urgent: 0.9, safety: 1.2 }, teamHelp: 0.05 },
    { id: 'rookie', name: '신입이 많은 조', warn: '가르칠 일이 많고 시편 다시 깎기가 늘어납니다', mod: { redo: 1.4, safety: 1.3 } }
  ];

  /* 예고했던 일이 실제로 올 때 (week 는 그해 1~48주) */
  D.WARN_EVENTS = [
    { id: 'prep_thick', when: { role: 'prep', week: 6 }, text: '시편 가공 장비 앞에 시편이 줄줄이 쌓였습니다. 두께가 고르지 않은 것이 여럿입니다.', spawn: ['redo', 'redo', 'redo'] },
    { id: 'prep_ion', when: { role: 'prep', week: 27 }, p: 0.5, text: '가공 중 시편 한 점이 찢어졌습니다. 같은 위치를 다시 찾아야 합니다.', spawn: ['redo', 'urgent'], fx: { hp: -4, req: -2 }, okText: '올해 첫 가공 시편이 한 번에 잘 나왔습니다.' },
    { id: 'shoot_ruler', when: { role: 'shoot', week: 10 }, text: '의뢰 부서가 측정 위치를 바꿔 달라는 요청을 한꺼번에 보내왔습니다.', spawn: ['remeasure', 'remeasure', 'remeasure'] },
    { id: 'shoot_col', when: { role: 'shoot', week: 30 }, p: 0.6, text: '현미경에서 시편이 계속 흘러갑니다. 장비를 점검해야 합니다.', spawn: ['maint', 'urgent'], fx: { hp: -5 }, okText: '올해는 큰 장비 문제 없이 지나갔습니다.' },
    { id: 'rush_wk', when: { role: 'rush', week: 8 }, text: '개발 회의 전날 급한 의뢰 세 건이 한꺼번에 들어옵니다.', spawn: ['urgent', 'urgent', 'urgent'], fx: { hp: -4 } },
    { id: 'rush_note', when: { role: 'rush', week: 36 }, p: 0.6, text: '급한 일이 겹쳐 일지에 적을 것이 길어졌습니다.', spawn: ['handover', 'handover'], fx: { crew: -2 }, okText: '일지를 밀리지 않고 적었습니다.' },
    { id: 'fast_skip', when: { crew: 'fast', week: 19 }, p: 0.5, text: '빨리 나가던 조에서 확인 항목 하나를 건너뛴 일이 드러났습니다.', spawn: ['safety'], fx: { hp: -4, crew: -3 }, okText: '빠른 조답게 안전 확인까지 제때 마쳤습니다.' },
    { id: 'fast_peak', when: { crew: 'fast', week: 41 }, text: '손이 빠르다는 소문에 다른 조의 의뢰까지 넘어옵니다.', spawn: ['urgent', 'urgent'] },
    { id: 'rookie_start', when: { crew: 'rookie', week: 3 }, text: '신입이 들어와 장비 사용부터 알려 줘야 합니다.', spawn: ['safety', 'redo'], fx: { hp: -3 } },
    { id: 'rookie_drop', when: { crew: 'rookie', week: 25 }, p: 0.5, text: '신입이 만든 시편이 줄줄이 다시 들어옵니다.', spawn: ['redo', 'redo', 'handover'], fx: { hp: -4 }, okText: '신입의 시편이 올해는 쓸 만하게 늘었습니다.' }
  ];

  /* ---------- 노하우 ---------- */
  D.KNOWHOW = [
    { id: 'handline', name: '인수인계 한 줄', icon: 'note', text: '인수인계 일지에 드는 체력이 30% 줄고 한 줄 빠지는 일이 절반이 됩니다.' },
    { id: 'eyethick', name: '두께 눈대중', icon: 'blade', text: '시편 다시 깎기가 25% 덜 생깁니다.' },
    { id: 'focusfirst', name: '낮은 배율에서 초점부터', icon: 'focus', text: '치수 다시 재기 요청이 25% 덜 생깁니다.' },
    { id: 'beamrest', name: '빔 쉬어 가기', icon: 'bolt', text: '빨리 넘길 때 생기는 위험이 절반이 됩니다.' },
    { id: 'nap', name: '야간 앞 낮잠', icon: 'rest', text: '야간조 주마다 체력이 0.8 더 돌아옵니다.' },
    { id: 'askthree', name: '접수 때 질문 세 개', icon: 'inbox', text: '해마다 의뢰 부서 신뢰가 5 높게 시작합니다.' },
    { id: 'hearcolumn', name: '장비 소리 듣기', icon: 'wrench', text: '장비 점검에 드는 체력이 30% 줄어듭니다.' },
    { id: 'offplan', name: '휴무 주 계획', icon: 'sun', text: '휴무 주 회복이 3 늘어납니다.' },
    { id: 'crewchat', name: '조 단톡방', icon: 'team', text: '할 일 마감이 1주 늘어납니다.' },
    { id: 'nametag', name: '시편 통 이름표', icon: 'tag', text: '시편 분실과 파손 사건이 일어날 확률이 절반이 됩니다.' },
    { id: 'checkcard', name: '체크리스트 카드', icon: 'shield', text: '안전 교육에 드는 체력이 30% 줄고 점검 누락 위험이 절반이 됩니다.' },
    { id: 'lunch', name: '점심 같이 먹기', icon: 'heart', text: '조원 신뢰가 주마다 0.2씩 올라갑니다.' }
  ];

  /* ---------- 현장의 딜레마 16개 ---------- */
  /* fx: 바로 적용, out: 확률 갈래 [{p, fx, news, flag}], note: 결과 미리보기 끝에 붙는 한 줄 */
  D.DILEMMAS = [
    { id: 'thick', year: 1, week: 10, tag: '시편 가공',
      title: '조금 두꺼운 시편',
      text: '오후 네 시, 개발 부서에서 오늘 안에 사진이 필요하다고 합니다. 깎아 둔 시편을 보니 한쪽이 조금 두껍습니다. 다시 깎으면 한 시간 반이 더 듭니다.',
      choices: [
        { label: '다시 깎는다', fx: { hp: -6 },
          out: [{ p: 0.8, fx: { req: 4, skill: 2 }, news: '늦게 나갔지만 사진이 선명했습니다.' }, { p: 0.2, fx: { req: -3 }, news: '퇴근 시간을 넘겨 기다리던 부서에서 재촉 전화가 왔습니다.' }] },
        { label: '그대로 찍는다', fx: { hp: -2 },
          out: [{ p: 0.5, fx: { req: 2 }, news: '쓸 만한 사진이 나왔습니다.' }, { p: 0.5, fx: { req: -6, hp: -5 }, news: '초점이 끝까지 맞지 않아 결국 다시 깎았습니다. 일을 두 번 했습니다.' }] },
        { label: '두꺼운 상태를 알리고 필요한 부분만 읽자고 제안한다', fx: { hp: -3 }, lean: 'rule',
          out: [{ p: 0.6, fx: { req: 4 }, news: '필요한 부분만 읽는 것으로 합의했습니다.' }, { p: 0.4, fx: { req: -2 }, news: '꼭 다시 깎아 찍어 달라는 답이 왔습니다.' }] }
      ] },
    { id: 'nightclass', year: 2, week: 23, tag: '자격증 공부',
      title: '야간조 끝난 아침',
      text: '야간조를 마치고 나오니 아침 일곱 시입니다. 오늘이 자격증 학원 특강 첫날입니다. 집에 가서 자고 싶은 마음이 큽니다.',
      choices: [
        { label: '학원에 간다', fx: { hp: -10, coin: -2 },
          out: [{ p: 0.6, fx: { skill: 4 }, news: '핵심 단원을 들었습니다.' }, { p: 0.4, fx: { hp: -6 }, news: '중간에 졸아서 절반은 놓쳤습니다.' }] },
        { label: '집에 가서 자고 강의는 영상으로 본다', fx: { hp: 3, skill: -0.5 }, note: '이번 반기 자격증 합격 확률이 조금 낮아짐', flag: 'studyLag' },
        { label: '이번 특강은 건너뛰고 다음 기수를 기다린다', fx: { hp: 2 },
          out: [{ p: 0.7, fx: { hp: 3 }, news: '다음 기수는 휴무 주와 맞아 쉬는 날 안에 들었습니다.' }, { p: 0.3, fx: { skill: -2 }, news: '다음 기수는 정원이 차서 한참 뒤로 밀렸습니다.' }] }
      ] },
    { id: 'handgap', year: 1, week: 30, tag: '인수인계',
      title: '빠뜨린 한 줄',
      text: '퇴근길 지하철에서 문득 생각났습니다. 오늘 쓴 일지에 시편 홀더 한 개에 흠이 있다는 한 줄을 빼먹었습니다. 다음 조가 곧 그 홀더를 쓸 시간입니다.',
      choices: [
        { label: '다음 조장에게 바로 전화한다', fx: { hp: -3 }, lean: 'rule',
          out: [{ p: 0.8, fx: { crew: 3 }, news: '다음 조가 홀더를 바꿔 썼습니다. 고맙다는 말을 들었습니다.' }, { p: 0.2, fx: { crew: -2 }, news: '이미 쓰고 있어서 시료 한 점을 다시 준비하게 되었습니다.' }] },
        { label: '단톡방에 한 줄 남긴다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { crew: 1 }, news: '다음 조가 메시지를 읽고 홀더를 피했습니다.' }, { p: 0.4, fx: { crew: -5, req: -2 }, news: '메시지를 늦게 봐서 시료 한 점이 상했습니다.' }] },
        { label: '내일 출근해서 말한다', fx: {},
          out: [{ p: 0.5, fx: {}, news: '다음 조가 먼저 흠을 발견했습니다.' }, { p: 0.5, fx: { crew: -8, req: -3 }, news: '그 홀더에 올린 시료가 상했습니다. 일지의 빈 줄이 문제가 되었습니다.' }] }
      ] },
    { id: 'expect', year: 2, week: 9, tag: '보고',
      title: '기대와 다른 사진',
      text: '박지훈 대리가 기대한 경계면 모양이 사진에 나오지 않았습니다. 시편의 다른 시야에는 기대와 비슷한 모양이 있습니다. 보고서는 오늘 보내야 합니다.',
      choices: [
        { label: '찍은 그대로 보내고 위치를 설명한다', fx: { hp: -2 }, lean: 'rule',
          out: [{ p: 0.6, fx: { req: 1 }, news: '의뢰한 사람이 이해했습니다.' }, { p: 0.4, fx: { req: -5 }, news: '다른 위치를 다시 보고 싶다는 요청이 왔습니다.' }] },
        { label: '기대와 닮은 시야만 골라 보낸다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { req: 4 }, news: '아무 말 없이 넘어갔습니다.' }, { p: 0.4, fx: { req: -12, crew: -6 }, news: '뒤의 분석에서 어긋남이 드러나 보고 방식이 문제가 되었습니다.', flag: 'pickedView' }] },
        { label: '전화해서 같이 사진을 보며 이유를 찾는다', fx: { hp: -5 },
          out: [{ p: 0.7, fx: { req: 5, skill: 2 }, news: '공정 쪽에서 원인을 짚어 냈습니다.' }, { p: 0.3, fx: { req: -1 }, news: '통화가 길어졌지만 결론이 나지 않았습니다.' }] }
      ] },
    { id: 'dropped', year: 4, week: 17, tag: '후배',
      title: '말하지 않은 사고',
      text: '후배 정민수 씨가 시편 한 점을 떨어뜨리고 말하지 않았습니다. 바닥에서 부서진 조각을 발견했습니다. 그 시료는 다른 부서가 맡긴 것입니다.',
      choices: [
        { label: '일지에 적고 조장에게 알린다', fx: { hp: -4 }, lean: 'rule',
          out: [{ p: 0.8, fx: { crew: 1, req: 1 }, news: '의뢰 부서에 먼저 알려서 다시 준비할 시간을 얻었습니다.' }, { p: 0.2, fx: { crew: -5 }, news: '후배가 사람들 앞에서 낯을 붉혔고 거리를 두었습니다.' }] },
        { label: '후배와 먼저 이야기하고 둘이 함께 보고한다', fx: { hp: -5 },
          out: [{ p: 0.7, fx: { crew: 4, skill: 1 }, news: '후배가 앞으로는 바로 말하겠다고 했습니다.', flag: 'minsuTalk' }, { p: 0.3, fx: { crew: -2 }, news: '보고가 반나절 늦어진 것을 조장이 지적했습니다.' }] },
        { label: '조용히 덮는다', fx: {},
          out: [{ p: 0.5, fx: {}, news: '아무 일 없이 지나갔습니다.' }, { p: 0.5, fx: { req: -10, crew: -8 }, news: '시료가 없어졌다는 문의가 들어와 경위를 설명해야 했습니다.' }] }
      ] },
    { id: 'engineer', year: 3, week: 14, tag: '해석',
      title: '엇갈린 해석',
      alt: [{ when: function (S) { return !!S.flags.pickedView; }, text: '대졸 엔지니어 이서연 님과 사진 속 무늬를 두고 해석이 갈렸습니다. 지난번 보고서 일 때문에 이서연 님은 어느 위치에서 찍었는지부터 묻습니다. 저는 빔에 시편이 상해서 생긴 것 같고 이서연 님은 실제 구조라고 봅니다. 회의는 내일입니다.' }],
      text: '대졸 엔지니어 이서연 님과 사진 속 무늬를 두고 해석이 갈렸습니다. 저는 빔에 시편이 상해서 생긴 것 같고 이서연 님은 실제 구조라고 봅니다. 회의는 내일입니다.',
      choices: [
        { label: '빔을 쏜 시간 기록을 근거로 다른 위치를 다시 찍자고 한다', fx: { hp: -6 },
          out: [{ p: 0.6, fx: { skill: 4, req: 3 }, news: '다른 위치에서는 무늬가 보이지 않았습니다. 의견이 받아들여졌습니다.' }, { p: 0.4, fx: { req: -2, crew: -2 }, news: '다시 찍을 시간이 없다며 의견이 받아들여지지 않았습니다.' }] },
        { label: '엔지니어의 해석대로 보고서에 쓴다', fx: { hp: -1 },
          out: [{ p: 0.7, fx: { req: 1 }, news: '회의가 조용히 넘어갔습니다.' }, { p: 0.3, fx: { req: -5, skill: -1 }, news: '뒤에 찍은 다른 사진에서 같은 무늬가 상한 자국으로 드러났습니다.' }] },
        { label: '두 해석을 나란히 보고서에 적는다', fx: { hp: -3 },
          out: [{ p: 0.5, fx: { req: 2 }, news: '두 가지를 모두 검토하겠다는 답이 왔습니다.' }, { p: 0.5, fx: { req: -2 }, news: '결론을 달라는 답이 왔습니다.' }] }
      ] },
    { id: 'offsub', year: 2, week: 36, tag: '교대',
      title: '휴무 주의 전화',
      text: '휴무 주 수요일 오전, 같은 조 윤 선배에게서 전화가 옵니다. 아이가 열이 나서 오늘 주간조에 못 나간다고 하며 대신 나와 줄 수 있냐고 묻습니다.',
      choices: [
        { label: '나간다', fx: { hp: -12, crew: 6 }, flag: 'coverYoon', note: '다음 휴무 주 회복이 줄어듦' },
        { label: '쉰다고 답한다', fx: {},
          out: [{ p: 0.7, fx: { crew: -1 }, news: '윤 선배가 다른 사람을 구했습니다.' }, { p: 0.3, fx: { req: -4, crew: -4 }, news: '대신 나올 사람이 없어 의뢰 한 건이 밀렸습니다.' }] },
        { label: '반나절만 나간다', fx: { hp: -6, crew: 3 },
          out: [{ p: 0.8, fx: {}, news: '반나절로 마무리했습니다.' }, { p: 0.2, fx: { hp: -6 }, news: '일이 길어져 하루를 다 썼습니다.' }] }
      ] },
    { id: 'drift', year: 3, week: 30, tag: '촬영',
      title: '흘러가는 시편',
      text: '현미경에서 시편이 계속 흘러갑니다. 장비 상태가 이상한 것 같습니다. 그런데 의뢰한 사람은 납기가 오늘이라고 합니다.',
      choices: [
        { label: '장비 담당에게 점검을 요청하고 납기를 미룬다', fx: { hp: -3, req: -4 }, lean: 'rule',
          out: [{ p: 0.7, fx: { skill: 2, crew: 5 }, news: '점검에서 원인이 나왔고 다음 날 사진이 제대로 나갔습니다. 다음 조도 같은 장비를 믿고 썼습니다.' }, { p: 0.3, fx: { req: -3 }, news: '납기를 미룬 것에 의뢰 부서가 불편해했습니다.' }] },
        { label: '짧게 여러 장 찍어 쓸 만한 것을 고른다', fx: { hp: -6 }, lean: 'craft',
          out: [{ p: 0.5, fx: { req: 5, skill: 1 }, news: '한 장이 쓸 만해서 시간에 맞췄습니다.' }, { p: 0.5, fx: { req: -6 }, news: '사진이 흐려 쓸 수 없었습니다.' }] },
        { label: '의뢰한 사람에게 사정을 알리고 내일 오전으로 약속한다', fx: { hp: -2 }, lean: 'rule',
          out: [{ p: 0.6, fx: { req: 1 }, news: '내일 오전이면 괜찮다는 답을 받았습니다.' }, { p: 0.4, fx: { req: -5, crew: -3 }, news: '오늘 꼭 필요하다며 윗선에 전화가 갔고 조장님이 대신 불려 갔습니다.' }] }
      ] },
    { id: 'phone', year: 2, week: 41, tag: '보안',
      title: '모니터 속 사진',
      text: '오늘 찍은 사진은 지금까지 본 것 가운데 가장 깨끗합니다. 개인 휴대폰으로 모니터를 찍어 두고 싶습니다. 주머니에는 휴대폰이 있습니다.',
      choices: [
        { label: '찍는다', fx: { crew: 1 },
          out: [{ p: 0.6, fx: {}, news: '아무 일 없이 지나갔습니다.' }, { p: 0.4, fx: { hp: -15, crew: -10, req: -8 }, news: '보안 점검에서 사진이 드러나 경위서를 썼습니다.', flag: 'securityWarn' }] },
        { label: '찍지 않는다', fx: { hp: -1, req: 1 }, flag: 'noPhoto', lean: 'rule', note: '나눌 곳이 없어 조금 허전함' },
        { label: '사진 대신 작업 일지에 어떤 시료였는지만 적어 둔다', fx: { hp: -2, skill: 1 }, flag: 'noPhoto', lean: 'rule' }
      ] },
    { id: 'admit', year: 3, week: 44, tag: '진학',
      real: '재직자 특별전형의 요건은 대학마다 다릅니다. 한 보도는 졸업 직후 3년 경력을 요건으로 소개했습니다.',
      title: '원서 마감 다음 주',
      text: '재직자 전형 원서 마감이 다음 주입니다. 붙으면 수업은 저녁이나 주말에 있을 것입니다. 야간조와 겹치는 주가 어떻게 될지는 알 수 없습니다.',
      choices: [
        { label: '원서를 낸다', fx: { hp: -4, edu: 1 }, note: '학업 진도가 쌓이고 야간 대학 카드가 열림, 수업과 야간조가 겹치는 주가 생김', flag: 'enrolled' },
        { label: '올해는 자격증을 먼저 하고 내년에 낸다', fx: { hp: -3, skill: 1 } },
        { label: '사내대학이 있는지 먼저 알아본다', fx: { hp: -2 },
          out: [{ p: 0.5, fx: {}, news: '추천을 받아 지원할 수 있다는 답을 들었습니다.', flag: 'inhouse' }, { p: 0.5, fx: {}, news: '내 직군은 대상에 들지 않는다는 답을 들었습니다. 회사마다 다릅니다.' }] }
      ] },
    { id: 'classclash', year: 4, week: 20, tag: '진학',
      title: '수업 날과 겹친 야간조',
      text: '이번 달 수요일 저녁 수업이 야간조 주와 겹칩니다. 중간고사도 그 주입니다. 조장님은 조 편성을 바꾸기 어렵다고 합니다.',
      choices: [
        { label: '조원에게 조 교환을 부탁한다', fx: { hp: -2 }, lean: 'people',
          out: [{ p: 0.5, fx: { crew: 2, edu: 1 }, news: '동료가 바꿔 주었습니다. 다음에는 제가 대신 서기로 했습니다.' }, { p: 0.5, fx: { crew: -3 }, news: '부탁이 부담스러웠는지 분위기가 어색해졌습니다.' }] },
        { label: '이번 수업은 빠지고 일한다', fx: { edu: -1, hp: -2, coin: 2 }, note: '출석이 모자라 학점이 위태롭고 야간 수당이 들어옴' },
        { label: '한 학기 쉬고 다시 다닌다', fx: { hp: 4, edu: -0.5, coin: -2 }, note: '낸 등록금의 일부는 돌려받지 못함', flag: 'pauseSchool', lean: 'self' }
      ] },
    { id: 'headhunt', year: 10, week: 20, tag: '이직',
      real: '장비 제조사나 분석 전문 업체로 옮기는 길은 공개된 자료가 적고 회사마다 다릅니다.',
      title: '장비 회사의 연락',
      text: '장비 회사에서 일하는 응용 담당자가 연락을 해 왔습니다. 현장 경험이 있는 사람을 찾는다고 합니다. 조건은 만나서 이야기하자고 합니다.',
      choices: [
        { label: '만나서 이야기만 들어 본다', fx: { hp: -3 },
          out: [{ p: 0.6, fx: { skill: 2 }, news: '장비 회사의 일이 어떤 모양인지 들었습니다.', flag: 'headhuntTalk' }, { p: 0.4, fx: { crew: -5, req: -3 }, news: '약속 장소에서 아는 얼굴을 만났고 소문이 퍼졌습니다.' }] },
        { label: '정중히 거절한다', fx: { hp: 1, req: 3 }, note: '그쪽 조건은 알 수 없게 되고 분석실에 남을 사람으로 보임' },
        { label: '지금은 어렵고 몇 년 뒤에 다시 이야기하자고 답한다', fx: { hp: -1 }, flag: 'keepDoor',
          out: [{ p: 0.5, fx: {}, news: '담당자가 몇 년 뒤에 다시 연락하겠다고 했습니다.' }, { p: 0.5, fx: { req: -3 }, news: '답을 미룬다는 말이 팀장에게까지 들어갔습니다.' }] }
      ] },
    { id: 'autoday', year: 10, week: 40, tag: '자동 계측',
      real: '자동화로 사람이 하는 일이 어떻게 바뀌는지는 공개된 설명이 없고 회사마다 다릅니다.',
      title: '자동 계측 장비가 들어온 날',
      text: '분석실 한쪽에 새 장비가 놓였습니다. 시편을 올리면 정렬과 측정을 자동으로 이어 준다고 합니다. 설명하러 온 담당자가 한 시간 뒤에 갑니다.',
      choices: [
        { label: '직접 써 보며 내 손으로 잰 값과 비교한다', fx: { hp: -8, skill: 3 },
          out: [{ p: 0.7, fx: { crew: 2, req: 3 }, news: '두 값이 같은 범위에 들어왔고 비교표를 조원과 의뢰 부서에 나눴습니다.', flag: 'handsOn' }, { p: 0.3, fx: { hp: -4 }, news: '두 값이 달라 원인을 찾느라 며칠이 갔습니다.' }] },
        { label: '후배에게 맡기고 나는 어려운 시료에 집중한다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: { crew: 3 }, news: '후배가 새 장비 담당이 되었습니다.' }, { p: 0.4, fx: { skill: -2 }, news: '장비에 문제가 났을 때 제가 상황을 몰라 도울 수 없었습니다.' }] },
        { label: '당분간 하던 방식을 유지한다', fx: { hp: -3 },
          out: [{ p: 0.5, fx: {}, news: '아직은 두 방식이 나란히 돕니다.' }, { p: 0.5, fx: { req: -6 }, news: '자동 측정 값이 먼저 나오는 의뢰 부서는 저를 기다리지 않게 되었습니다.' }] }
      ] },
    { id: 'leader', year: 7, week: 18, tag: '조장',
      real: '조장이나 파트 리더 체계는 회사마다 다릅니다.',
      title: '조장 권유',
      text: '조장님이 다음 달 자리를 옮긴다고 합니다. 그 자리를 맡아 보지 않겠느냐고 물으십니다. 지금 조에서 가장 오래 일한 사람이 저입니다.',
      choices: [
        { label: '맡는다', fx: { hp: -4, crew: 3, skill: -1.5 }, note: '조원 신뢰가 쌓이기 쉬워지고 내가 찍는 시료는 줄어듦', flag: 'leaderOffer' },
        { label: '정중히 거절한다', fx: {},
          out: [{ p: 0.7, fx: { skill: 2 }, news: '다른 사람이 맡았습니다. 저는 어려운 시료에 시간을 더 썼습니다.' }, { p: 0.3, fx: { crew: -3 }, news: '조에서 왜 안 하느냐는 시선을 한동안 받았습니다.' }] },
        { label: '반년 뒤에 답하겠다고 한다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: {}, news: '그때까지 기다려 주기로 했습니다.' }, { p: 0.5, fx: { crew: -2 }, news: '자리는 다른 사람에게 갔습니다.' }] }
      ] },
    { id: 'sleep', year: 5, week: 30, tag: '건강',
      real: '국제암연구소는 2019년 야간 교대근무를 발암 가능성이 높음(2A)으로 분류했습니다. 사람에 대한 근거는 제한적이고 분류가 위험의 크기를 말해 주지는 않습니다.',
      title: '건강검진의 한 줄',
      text: '건강검진에서 수면 문제를 들었습니다. 의사는 야간조가 이어지면 더 나빠질 수 있다고 합니다. 야간조 수당이 생활비의 한 부분이 되어 있습니다.',
      choices: [
        { label: '진료를 받고 야간조 횟수를 줄여 달라고 요청한다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: { hp: 8 }, news: '조 조정이 받아들여졌고 잠이 나아졌습니다.', flag: 'sleepFixed' }, { p: 0.4, fx: { crew: -2 }, news: '조 조정은 어렵다는 답을 받았습니다.' }] },
        { label: '일단 지켜본다', fx: {},
          out: [{ p: 0.6, fx: {}, news: '몇 달은 별일 없이 지나갔습니다.' }, { p: 0.4, fx: { hp: -10, skill: -2 }, news: '야간조 뒤 졸음 속에서 시료 한 점을 잘못 다뤘습니다.' }] },
        { label: '잠자는 습관만 바꿔 본다', fx: { hp: -1 },
          out: [{ p: 0.7, fx: { hp: 3 }, news: '자기 전 휴대폰을 끄니 잠이 조금 깊어졌습니다.' }, { p: 0.3, fx: { hp: -4 }, news: '야간조 주에는 소용이 없었습니다.' }] }
      ] },
    { id: 'lecture', year: 20, week: 12, tag: '사내 강의',
      real: '사내 강사 성격의 역할을 맡는 사람이 있지만 운영 방식은 회사마다 다릅니다.',
      title: '사내 강의 부탁',
      alt: [{ when: function (S) { return !!S.flags.handsOn; }, text: '교육 담당 부서에서 분석실 신입 교육의 한 시간을 맡아 달라고 합니다. 자동 계측 장비와 손으로 잰 값을 비교한 표를 보고 한 부탁입니다. 준비하려면 쉬는 날 시간을 써야 합니다. 후배 중에도 할 수 있는 사람이 있습니다.' }],
      text: '교육 담당 부서에서 분석실 신입 교육의 한 시간을 맡아 달라고 합니다. 준비하려면 쉬는 날 시간을 써야 합니다. 후배 중에도 할 수 있는 사람이 있습니다.',
      choices: [
        { label: '직접 맡는다', fx: { hp: -8, crew: 5 },
          out: [{ p: 0.8, fx: { skill: 2 }, news: '강의가 끝나고 질문이 이어졌습니다.', flag: 'lecturer' }, { p: 0.2, fx: { hp: -6 }, news: '준비가 길어져 쉬는 날이 다 사라졌습니다.', flag: 'lecturer' }] },
        { label: '후배를 추천한다', fx: {},
          out: [{ p: 0.7, fx: { crew: 3 }, news: '후배가 첫 강의를 해냈습니다.' }, { p: 0.3, fx: { crew: -2 }, news: '후배가 준비를 부담스러워했습니다.' }] },
        { label: '다음 기수 때 맡겠다고 한다', fx: { hp: -1 } }
      ] },

    /* ---------- 뒤 해 딜레마(6단계) ---------- */
    { id: 'newscope', year: 15, week: 18, tag: '신형 장비',
      cond: function (S) { return S.path !== 'move'; },
      title: '새 현미경 교육 사흘',
      alt: [{ when: function (S) { return !!S.flags.handsOn; }, text: '분석실에 새 현미경이 들어옵니다. 제조사 교육이 사흘이고 그동안 제 의뢰는 밀립니다. 자동 계측 장비 때 나눈 비교표가 책상 서랍에 있습니다. 그 표로 이미 아는 설정을 짚어 보이고 모르는 부분만 교육을 받겠다고 말해 볼 수 있습니다.' }],
      text: '분석실에 새 현미경이 들어옵니다. 제조사 교육이 사흘이고 그동안 제 의뢰는 밀립니다. 조원 중에는 설명서만 읽어도 된다는 사람이 있습니다.',
      choices: [
        { label: '사흘을 모두 받는다', fx: { hp: -8, skill: 3 },
          out: [{ p: 0.7, fx: { crew: 2 }, news: '교육에서 배운 설정을 조원들에게 한 장으로 정리해 나눴습니다.' }, { p: 0.3, fx: { req: -4 }, news: '밀린 의뢰 두 건이 일정을 넘겼습니다.' }] },
        { label: '필요한 부분만 하루 받고 의뢰를 이어 간다', fx: { hp: -4, skill: 1 },
          out: [{ p: 0.6, fx: { req: 2 }, news: '의뢰는 제때 나갔고 새 장비는 설명서로 익혔습니다.' }, { p: 0.4, fx: { skill: -1, req: -3 }, news: '빠뜨린 설정 때문에 첫 사진을 다시 찍었습니다.' }] },
        { label: '후배를 보내고 나는 설명서만 읽는다', fx: { hp: -2, crew: 3, skill: -1 } },
        { label: '비교표를 꺼내 필요한 교육만 받는다', fx: { hp: -5, skill: 2 }, when: function (S) { return !!S.flags.handsOn; },
          out: [{ p: 0.65, fx: { req: 1, crew: 1 }, news: '비교표 덕에 모르는 부분만 골라 받았고 의뢰도 크게 밀리지 않았습니다.' }, { p: 0.35, fx: { req: -3, skill: -1 }, news: '표에 없는 설정을 놓쳐 첫 사진을 다시 찍었습니다.' }] }
      ] },
    { id: 'oldrecord', year: 15, week: 28, tag: '기록',
      cond: function (S) { return S.path !== 'move'; },
      title: '삼 년 전 사진의 원본',
      alt: [{ when: function (S) { return !!S.flags.gaNote; }, text: '품질 부서가 삼 년 전에 나간 사진 한 장의 원본과 촬영 조건 기록을 요청했습니다. 조건 기록의 한 칸이 비어 있습니다. 첫 해 갈륨 보고서 때부터 사진마다 메모를 남기는 버릇이 있었습니다. 그 사진의 메모도 서랍에 남아 있는데 날짜만 있고 조건은 없습니다.' }],
      text: '품질 부서가 삼 년 전에 나간 사진 한 장의 원본과 촬영 조건 기록을 요청했습니다. 조건 기록의 한 칸이 비어 있습니다. 같은 시편이 보관함에 남아 있는지도 확실하지 않습니다.',
      choices: [
        { label: '비어 있다고 적고 있는 기록만 보낸다', fx: { hp: -3, req: -3 }, lean: 'rule',
          out: [{ p: 0.7, fx: { crew: 2 }, news: '기록이 비었다는 점을 인정하는 답이 왔고 조원들이 일지 작성에 더 신경을 쓰게 되었습니다.' }, { p: 0.3, fx: { req: -3 }, news: '품질 부서가 비어 있는 이유를 서면으로 다시 물었습니다.' }] },
        { label: '기억나는 대로 조건을 채워 보낸다', fx: { hp: -1, req: 3 },
          out: [{ p: 0.6, fx: {}, news: '더 묻지 않고 넘어갔습니다.' }, { p: 0.4, delay: 8, fx: { req: -9, crew: -4 }, news: '다른 기록과 값이 맞지 않아 어느 쪽이 맞는지 소명해야 했습니다.' }] },
        { label: '시편을 찾아 같은 조건으로 다시 찍어 비교한다', fx: { hp: -9, skill: 2, req: 2 },
          out: [{ p: 0.6, fx: { req: 3 }, news: '같은 시편에서 같은 모양이 나와 원본이 틀리지 않았다는 근거는 되었습니다.' }, { p: 0.4, fx: { hp: -3 }, news: '시편이 이미 폐기되어 이틀을 헛되이 썼습니다.' }] },
        { label: '그때 적어 둔 메모를 날짜와 함께 첨부한다', fx: { hp: -3, crew: -1 }, lean: 'rule', when: function (S) { return !!S.flags.gaNote; },
          out: [{ p: 0.6, fx: { req: 3 }, news: '날짜가 적힌 메모가 당시 작업을 보여 주는 자료로 받아들여졌습니다.' }, { p: 0.4, fx: { req: -2 }, news: '조건이 없는 메모라 조건 기록으로는 인정되지 않았습니다.' }] }
      ] },
    { id: 'nightswap', year: 20, week: 22, tag: '교대',
      cond: function (S) { return S.path !== 'move'; },
      title: '야간조에서 빼 달라는 부탁',
      alt: [{ when: function (S) { return !!S.flags.coverYoon; }, text: '조원 오지우 씨가 아이가 생겨 야간조에서 빼 달라고 합니다. 야간조는 이미 한 사람이 모자랍니다. 예전에 윤 선배 대신 나갔던 밤이 생각납니다. 그때는 제가 도와주는 쪽이었고 이번에는 제가 의견을 내는 쪽입니다.' }],
      text: '조원 오지우 씨가 아이가 생겨 야간조에서 빼 달라고 합니다. 야간조는 이미 한 사람이 모자랍니다. 조장님은 제 의견을 듣고 정하겠다고 합니다.',
      choices: [
        { label: '이번 분기 야간조를 내가 대신 선다', fx: { hp: -11, crew: 8 },
          out: [{ p: 0.7, fx: { skill: 1 }, news: '오지우 씨가 주간조 일에 적응했습니다.' }, { p: 0.3, fx: { hp: -5, req: -2 }, news: '야간조가 길어져 낮 의뢰가 한 건 밀렸습니다.' }] },
        { label: '조장님과 조 편성을 다시 짜서 모두 조금씩 나눈다', fx: { hp: -4, crew: 3, req: -2 },
          out: [{ p: 0.6, fx: { crew: 3 }, news: '새 순번표가 받아들여졌습니다.' }, { p: 0.4, fx: { crew: -4 }, news: '야간이 늘어난 조원이 불만을 말했습니다.' }] },
        { label: '순번 규정대로 하고 다른 방법을 같이 찾아본다', fx: { hp: -1, crew: -5, req: 1 }, lean: 'rule',
          out: [{ p: 0.6, fx: {}, news: '규정대로 순번이 짜였고 오지우 씨는 다른 방법을 찾는 동안 한 분기를 더 야간조에 있었습니다.' }, { p: 0.4, fx: { crew: 2 }, news: '조장님이 야간 수당과 휴무를 조정해 주어 불만이 가라앉았습니다.' }] },
        { label: '조장 때 짜 본 방식으로 순번표를 직접 만든다', fx: { hp: -6, crew: 4, req: -2 }, when: function (S) { return !!S.flags.leaderOffer; },
          out: [{ p: 0.7, fx: { crew: 3 }, news: '새 순번표를 조원들이 받아들였고 오지우 씨는 주간조로 옮겼습니다.' }, { p: 0.3, fx: { crew: -3, hp: -3 }, news: '새 순번표에서 제 야간이 늘어 조원 몇 명이 불평했습니다.' }] }
      ] },
    { id: 'oldscope', year: 25, week: 24, tag: '장비',
      cond: function (S) { return S.path !== 'move'; },
      title: '옛 현미경의 마지막 데이터',
      alt: [{ when: function (S) { return !!S.flags.handsOn; }, text: '개발 부서가 옛 현미경을 내리기 전에 기준 데이터를 마지막으로 찍어 달라고 합니다. 시료는 서른 점이고 일정은 이번 달입니다. 자동 계측 장비 때처럼 두 장비 값을 비교해 둔 표가 있어 환산 방법을 설명할 수 있습니다.' }],
      text: '개발 부서가 옛 현미경을 내리기 전에 기준 데이터를 마지막으로 찍어 달라고 합니다. 시료는 서른 점이고 일정은 이번 달입니다. 신형 장비로 다시 찍으면 값이 조금 달라질 수 있습니다.',
      choices: [
        { label: '쉬는 날까지 써서 서른 점을 모두 찍는다', fx: { hp: -11, req: 7 },
          out: [{ p: 0.7, fx: { skill: 1 }, news: '서른 점이 일정 안에 나갔습니다.' }, { p: 0.3, fx: { hp: -5 }, news: '막바지에 장비가 한 번 멈춰 이틀을 더 썼습니다.' }] },
        { label: '핵심 열 점만 찍고 나머지는 신형으로 다시 정하자고 설명한다', fx: { hp: -3, req: 1 },
          out: [{ p: 0.6, fx: { req: 2 }, news: '개발 부서가 신형 기준으로 다시 정하는 데 동의했습니다.' }, { p: 0.4, fx: { req: -6 }, news: '기준이 둘로 나뉘는 것은 곤란하다는 답이 왔습니다.' }] },
        { label: '후배에게 절차를 알려 주고 찍는 일을 맡긴다', fx: { hp: -2, crew: 4, req: -3 }, lean: 'people',
          out: [{ p: 0.7, fx: {}, news: '후배가 절차대로 찍어 서른 점이 일정 안에 나갔습니다.' }, { p: 0.3, fx: { req: -2 }, news: '후배가 찍은 몇 점은 다시 확인해야 했습니다.' }] },
        { label: '비교표로 신형 값 환산 방법을 제안한다', fx: { hp: -5, crew: -1 }, when: function (S) { return !!S.flags.handsOn; },
          out: [{ p: 0.6, fx: { req: 4 }, news: '개발 부서가 환산표를 받아들여 신형 기준으로 옮기는 일이 빨라졌습니다.' }, { p: 0.4, fx: { req: -3 }, news: '개발 부서가 환산식을 믿지 않아 설명하러 두 번 갔습니다.' }] }
      ] },
    { id: 'orderlog', year: 25, week: 32, tag: '접수 순서',
      cond: function (S) { return S.path !== 'move'; },
      title: '접수 시스템에 넣을 예외',
      alt: [{ when: function (S) { return !!S.flags.cutLine; }, text: '새 접수 시스템에 순서 규칙을 넣게 됩니다. 지금까지는 급한 의뢰를 말로 먼저 받아 주는 일이 많았습니다. 예전에 제가 순서를 바꾸고 이유를 해명한 일이 접수 기록에 남아 있습니다. 예외를 넣을지, 넣는다면 어떻게 넣을지 제 의견을 묻습니다.' }],
      text: '새 접수 시스템에 순서 규칙을 넣게 됩니다. 지금까지는 급한 의뢰를 말로 먼저 받아 주는 일이 많았습니다. 예외를 넣을지, 넣는다면 어떻게 넣을지 제 의견을 묻습니다.',
      choices: [
        { label: '예외 없이 들어온 순서만 시스템에 넣는다', fx: { hp: -2, req: -4, crew: 2 }, lean: 'rule',
          out: [{ p: 0.6, fx: { req: 2 }, news: '순서가 기록으로 남아 부서 사이 다툼이 줄었습니다.' }, { p: 0.4, fx: { req: -2 }, news: '급한 의뢰를 가진 부서가 융통성이 없다고 말했습니다.' }] },
        { label: '급한 의뢰는 먼저 찍는 규칙을 넣는다', fx: { hp: -3, req: 5, crew: -4 },
          out: [{ p: 0.6, fx: { req: 2 }, news: '급한 의뢰를 가진 부서가 환영했습니다.' }, { p: 0.4, fx: { req: -5 }, news: '모든 부서가 자기 의뢰를 급하다고 표시해 순서가 무너졌습니다.' }] },
        { label: '예외는 팀장 서명이 있을 때만 넣는다', fx: { hp: -5, req: 2, crew: -1 },
          out: [{ p: 0.6, fx: {}, news: '서명 요청이 월 몇 건에 그쳤습니다.' }, { p: 0.4, fx: { crew: -3 }, news: '서명을 받는 일이 조원 몫이 되어 불만이 나왔습니다.' }] },
        { label: '순서를 바꿀 때 이유를 적는 칸을 넣자고 제안한다', fx: { hp: -6 }, lean: 'rule', when: function (S) { return !!S.flags.cutLine; },
          out: [{ p: 0.6, fx: { req: 3, crew: 1 }, news: '이유 칸이 생겨 순서를 바꾼 일을 설명하기 쉬워졌습니다.' }, { p: 0.4, fx: { crew: -2 }, news: '예외마다 이유를 적는 일이 번거롭다는 불만이 나왔습니다.' }] }
      ] },

    /* ---------- 7차: 값을 치르는 고르기와 이어지는 일 ---------- */
    { id: 'eds', year: 1, week: 20, tag: '성분 분석',
      title: '의뢰서에 없는 원소',
      text: 'TEM 의뢰의 성분을 보는 EDS 그래프에 의뢰서에 없는 갈륨 봉우리가 작게 나왔습니다. 시편을 깎는 FIB는 갈륨 이온 빔을 쓰니 가공 중에 묻었을 수도 있습니다. 박지훈 대리는 그 원소는 공정에 없다고 합니다. 보고서는 내일 아침까지입니다.',
      choices: [
        { label: '그래프를 그대로 싣고 가공에서 묻었을 가능성을 한 줄 적는다', fx: { hp: -2 }, flag: 'gaNote', lean: 'rule',
          out: [{ p: 0.7, fx: { req: 2 }, news: '의뢰 부서가 가공 기록을 확인해 보겠다고 했습니다.' },
                { p: 0.3, fx: { req: -3 }, news: '변명처럼 읽힌다는 말을 들었습니다.' }] },
        { label: '의뢰서에 있는 원소만 표에 넣는다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { req: 2 }, news: '표가 깔끔하다는 답이 왔습니다.' },
                { p: 0.4, delay: 8, fx: { req: -10, crew: -4 }, news: '다른 분석에서 갈륨이 나와 지난 보고서에서 뺀 이유를 설명해야 했습니다.' }] },
        { label: '시편 옆 빈 곳에서도 재어 바탕값과 비교한다', fx: { hp: -6 },
          out: [{ p: 0.6, fx: { skill: 3, req: 5 }, news: '바탕과 비교하니 갈륨이 시편 쪽에서만 나온다는 것을 확인했습니다.' },
                { p: 0.4, fx: { req: -3 }, news: '시간이 더 걸려 보고서가 아침을 넘겼습니다.' }] }
      ] },
    { id: 'edsAsk', year: 4, week: 8, tag: '성분 분석',
      cond: function (S) { return !!S.flags.gaNote; },
      title: '그 갈륨은 어디서 왔나',
      text: '이서연 님이 첫 해 보고서의 갈륨 봉우리를 다시 꺼냅니다. 공정에서 온 오염인지 가공 흔적인지 알아야 한다고 합니다. 같은 조건으로 가공한 시편이 보관함에 한 점 남아 있습니다.',
      choices: [
        { label: '보관함의 시편을 EDS로 재서 비교한다', fx: { hp: -5 },
          out: [{ p: 0.7, fx: { skill: 3, req: 4 }, news: '같은 조건의 시편에서도 갈륨이 나와 가공에서 온 것이라는 근거가 되었습니다.' },
                { p: 0.3, fx: { req: -1 }, news: '시편이 오래되어 비교가 되지 않았습니다.' }] },
        { label: '가공 조건 기록을 보여 주고 의견만 말한다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { req: 1 }, news: '기록으로 충분하다는 답이 왔습니다.' },
                { p: 0.5, fx: { req: -4 }, news: '짐작일 뿐이라는 말을 들었습니다.' }] },
        { label: '공정 쪽 확인이 먼저라고 넘긴다', fx: {},
          out: [{ p: 0.5, fx: {}, news: '공정 쪽에서 확인했고 문제없다는 답이 왔습니다.' },
                { p: 0.5, delay: 6, fx: { req: -5 }, news: '가공 흔적이라는 기록이 없어 의심이 공정에 남았습니다.' }] }
      ] },
    { id: 'maintday', year: 3, week: 22, tag: '장비 점검',
      title: '점검 날의 급한 의뢰',
      text: '내일 오전은 현미경 진공 계통 정기 점검이 잡힌 날입니다. 오늘 저녁 개발 부서가 급한 의뢰를 넣었습니다. 점검을 하면 그날 장비 가동률이 낮게 잡힙니다.',
      choices: [
        { label: '점검을 미루고 의뢰를 찍는다', fx: { hp: -3, req: 2 }, flag: 'skipMaint', note: '점검 없이 장비를 계속 씀',
          out: [{ p: 0.5, fx: {}, news: '의뢰는 제때 나갔습니다.' }, { p: 0.5, fx: { crew: -5 }, news: '다음 조가 점검이 밀린 장비를 인수받고 불만을 말했습니다.' }] },
        { label: '점검을 하고 의뢰는 모레로 미룬다', fx: { hp: -2, req: -4 }, lean: 'rule',
          out: [{ p: 0.7, fx: { skill: 1, crew: 3 }, news: '점검에서 펌프 소모품이 바꿀 때가 되었다는 것이 나왔고 다음 조에 그대로 알렸습니다.' },
                { p: 0.3, fx: { req: -2 }, news: '이상은 없었고 의뢰 부서만 하루 더 기다렸습니다.' }] },
        { label: '점검을 반나절로 줄이고 오후에 찍는다', fx: { hp: -5 }, lean: 'people',
          out: [{ p: 0.6, fx: { req: 2, skill: 1 }, news: '오후에 사진이 나갔습니다.' },
                { p: 0.4, fx: { crew: -2 }, flag: 'skipMaint', news: '줄인 점검에서 확인 항목 하나가 빠졌습니다.' }] }
      ] },
    { id: 'vacwarn', year: 5, week: 12, tag: '진공',
      cond: function (S) { return !!S.flags.skipMaint; },
      title: '올라가는 진공 수치',
      text: '아침부터 현미경 진공 수치가 평소보다 올라갑니다. 압력이 높다는 것은 진공이 나빠졌다는 뜻입니다. 지난번 미룬 점검이 떠오릅니다. 한 시간 뒤에 찍을 시편은 이미 홀더에 올려 두었습니다.',
      choices: [
        { label: '촬영을 멈추고 장비 담당에게 점검을 요청한다', fx: { hp: -3, req: -5 }, lean: 'rule',
          out: [{ p: 0.8, fx: { skill: 2, crew: 2 }, news: '원인은 펌프 소모품이었고 반나절 만에 돌아왔습니다.' },
                { p: 0.2, fx: { req: -3 }, news: '부품이 없어 이틀 멈췄습니다.' }] },
        { label: '수치가 내려가기를 기다렸다가 찍는다', fx: { hp: -2 },
          out: [{ p: 0.5, fx: {}, news: '수치가 내려가 평소처럼 찍었습니다.' },
                { p: 0.5, delay: 2, fx: { hp: -6, req: -6 }, news: '진공이 나쁜 채로 찍어 사진이 흐렸고 시편 한 점을 다시 가공했습니다.' }] },
        { label: '급한 사진만 짧게 찍고 점검은 그다음에 요청한다', fx: { hp: -4 }, lean: 'people',
          out: [{ p: 0.5, fx: { req: 2 }, news: '사진은 나갔고 점검은 다음 날 했습니다.' },
                { p: 0.5, fx: { hp: -4, req: -3 }, news: '찍는 도중 장비가 멈췄습니다.' }] }
      ] },
    { id: 'hole', year: 4, week: 32, tag: '시편 가공',
      title: '구멍이 난 라멜라',
      text: '라멜라를 얇게 깎다가 보려는 위치 바로 옆에 작은 구멍이 났습니다. 구멍 가장자리는 얇아서 쓸 만합니다. 같은 위치를 다시 떠내려면 하루가 더 걸립니다. 이서연 님은 내일 회의에서 쓰겠다고 합니다.',
      choices: [
        { label: '가장자리를 찍어 보내고 상태를 적는다', fx: { hp: -2 }, lean: 'rule',
          out: [{ p: 0.6, fx: { req: 3 }, news: '가장자리로도 필요한 층은 볼 수 있었습니다.' },
                { p: 0.4, fx: { req: -5 }, news: '필요한 층이 구멍 쪽에 있어 쓸 수 없었습니다.' }] },
        { label: '먼저 전화해서 어느 층이 꼭 필요한지 묻는다', fx: { hp: -4 },
          out: [{ p: 0.7, fx: { req: 4, skill: 1 }, news: '필요한 층이 가장자리에 있어 그대로 찍기로 했습니다.' },
                { p: 0.3, fx: { req: -1 }, news: '꼭 그 층이어야 해서 다시 떠내기로 했고 회의가 미뤄졌습니다.' }] },
        { label: '밤을 넘겨 같은 위치를 다시 떠낸다', fx: { hp: -9 },
          out: [{ p: 0.6, fx: { skill: 3, req: 3 }, news: '다시 떠낸 라멜라로 필요한 층을 모두 찍었습니다.' },
                { p: 0.4, fx: { req: -3 }, news: '다시 떠낸 라멜라도 두꺼워 회의에 맞추지 못했습니다.' }] }
      ] },
    { id: 'queue', year: 7, week: 26, tag: '접수 순서',
      title: '앞당겨 달라는 전화',
      text: '접수대에는 의뢰가 들어온 순서대로 시료가 놓여 있습니다. 개발 팀장이 전화로 자기 부서 시료를 오늘 안에 먼저 찍어 달라고 합니다. 앞에는 품질 부서 의뢰가 사흘째 기다리고 있습니다.',
      choices: [
        { label: '순서를 지키고 팀장에게 대기 상황을 설명한다', fx: { hp: -2 }, lean: 'rule',
          out: [{ p: 0.6, fx: { crew: 2 }, news: '조원들이 순서를 지킨 일을 좋게 말해 주었습니다.' },
                { p: 0.4, fx: { req: -6 }, news: '팀장이 조장에게 항의했습니다.' }] },
        { label: '팀장 시료를 먼저 찍는다', fx: { hp: -4, req: 3 }, flag: 'cutLine', note: '앞에 기다리던 의뢰는 그대로 뒤로 밀림' },
        { label: '조장에게 순서 조정을 맡긴다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: {}, news: '조장이 두 건 모두 이틀 안에 나가도록 일정을 짰습니다.' },
                { p: 0.4, fx: { req: -3, crew: -3 }, news: '조정이 길어져 두 부서 모두 기다렸습니다.' }] }
      ] },
    { id: 'queueBack', year: 10, week: 8, tag: '접수 순서',
      cond: function (S) { return !!S.flags.cutLine; },
      title: '밀려난 의뢰의 담당자',
      text: '최민재 과장님이 접수 기록을 들고 왔습니다. 사흘 기다린 의뢰가 뒤에 들어온 의뢰보다 늦게 나간 이유를 묻습니다. 그때 순서를 바꾼 사람이 저입니다.',
      choices: [
        { label: '사정을 그대로 말하고 사과한다', fx: { hp: -3 }, lean: 'rule',
          out: [{ p: 0.7, fx: { req: 1 }, news: '다음부터 급한 일은 먼저 말해 달라는 답을 들었습니다.' },
                { p: 0.3, fx: { req: -4 }, news: '기록에 남은 일이라 보고하겠다고 했습니다.' }] },
        { label: '급한 의뢰였다고만 답한다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: {}, news: '더 묻지 않고 돌아갔습니다.' },
                { p: 0.5, delay: 6, fx: { req: -8, crew: -3 }, news: '다른 부서들도 접수 순서를 믿지 못하겠다고 말하기 시작했습니다.' }] },
        { label: '이번 의뢰를 가장 먼저 찍어 준다', fx: { hp: -6 },
          out: [{ p: 0.8, fx: { req: 3 }, news: '그날 안에 사진이 나갔습니다.' },
                { p: 0.2, fx: { crew: -3 }, news: '같은 조원이 왜 또 순서를 바꾸느냐고 물었습니다.' }] }
      ] },
    { id: 'uptime', year: 7, week: 42, tag: '가동률',
      title: '가동률 숫자',
      text: '분기 보고에 들어갈 장비 가동률을 정리하고 있습니다. 현미경 한 대는 점검과 시편 교체로 멈춘 시간이 길어 숫자가 낮게 나옵니다. 팀장은 점검 시간을 빼고 계산하면 안 되겠느냐고 합니다.',
      choices: [
        { label: '점검을 뺀 숫자와 포함한 숫자를 함께 올린다', fx: { hp: -3 }, lean: 'rule',
          out: [{ p: 0.6, fx: { req: 2, crew: 1 }, news: '팀장이 두 숫자를 같이 보고했습니다.' },
                { p: 0.4, fx: { req: -2 }, news: '숫자가 두 개라 헷갈린다는 말을 들었습니다.' }] },
        { label: '점검을 포함한 숫자만 올린다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { crew: 2 }, news: '낮은 숫자가 장비 보강을 요청하는 근거가 되었습니다.' },
                { p: 0.5, delay: 6, fx: { req: -3, crew: -3 }, news: '다른 장비와 비교되며 이 장비만 낮다는 말을 들었습니다.' }] },
        { label: '점검 간격을 늘려 가동률을 올린다', fx: { hp: -4 },
          out: [{ p: 0.6, fx: { req: 2 }, news: '숫자가 올라 보고가 조용히 지나갔습니다.' },
                { p: 0.4, delay: 10, fx: { hp: -8, crew: -4 }, news: '점검 간격이 길어져 장비가 한 번 멈췄습니다.' }] }
      ] },
    { id: 'diffpat', year: 5, week: 42, tag: '회절',
      title: '점과 고리가 섞인 무늬',
      text: '후배 정민수 씨가 회절 패턴을 보고 이 층이 결정이라고 판단했습니다. 제 눈에는 점이 흐리고 고리 모양이 섞여 있어 비정질이 섞였을 수도 있어 보입니다. 암시야 상을 찍으면 가려낼 수 있지만 같은 곳에 빔을 오래 비춰야 해서 전자빔 손상이 걱정됩니다.',
      choices: [
        { label: '암시야 상을 찍어 명시야 상과 나란히 놓고 함께 본다', fx: { hp: -5 },
          out: [{ p: 0.7, fx: { crew: 3, skill: 3 }, news: '결정인 부분과 아닌 부분이 갈려 두 사람의 판단이 일부씩 맞았습니다.' },
                { p: 0.3, fx: { hp: -3 }, news: '시간만 쓰고 결론이 흐릿했습니다.' }] },
        { label: '후배의 판단을 그대로 보고서에 쓰게 둔다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { crew: 3 }, news: '후배가 자기 판독에 자신을 얻었습니다.' },
                { p: 0.4, delay: 8, fx: { req: -8, crew: -2 }, news: '의뢰 부서 검증에서 비정질이 섞여 있다고 나와 보고서를 고쳐야 했습니다.' }] },
        { label: '제 판단으로 고쳐 쓰고 이유는 말하지 않는다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { req: 1 }, news: '보고서는 그대로 받아들여졌습니다.' },
                { p: 0.5, fx: { crew: -6 }, news: '후배는 자기 판독이 틀렸다는 것만 알았습니다.' }] }
      ] }
  ];

  /* ---------- 자격증 ---------- */
  D.CERTS = [
    { id: 'gisa1', name: '기능사', needYears: 0, need: '응시 제한이 없습니다.', exams: [20, 44], pass: { base: 0.5, skill: 0.003 }, gives: { skill: 3 } },
    { id: 'sanup', name: '산업기사', needYears: 2, need: '기능사를 딴 뒤 1년이거나 해당 분야 실무 2년입니다.', exams: [20, 44], pass: { base: 0.4, skill: 0.003 }, gives: { skill: 5 } },
    { id: 'gisa', name: '기사', needYears: 4, need: '산업기사 뒤 1년, 기능사 뒤 3년, 또는 해당 분야 실무 4년입니다.', exams: [20, 44], pass: { base: 0.3, skill: 0.003 }, gives: { skill: 8 } },
    { id: 'master', name: '기능장', needYears: 9, need: '산업기사 뒤 5년, 기능사 뒤 7년, 또는 해당 분야 실무 9년입니다.', exams: [44], pass: { base: 0.2, skill: 0.003 }, gives: { skill: 12 },
      real: '기능장은 국가기술자격의 가장 위 등급 가운데 하나입니다. 합격률은 확인하지 못했습니다.' }
  ];
  D.CERT_REAL = '응시 요건은 국가기술자격법 시행령에 정해져 있고 종목마다 따로 정한 요건이 있을 수 있습니다.';

  D.DEGREES = ['고졸', '전문학사', '학사', '석사'];

  /* ---------- 연차 사건 ---------- */
  D.EVENTS = [
    /* 앞 선택이 돌아오는 소식(읽기 창) */
    { id: 'echoSecWarn', year: 3, week: 6, echo: true, cond: function (S) { return !!S.flags.securityWarn; }, title: '보안 교육',
      text: '분기 보안 교육에서 지난 경위서 사례가 이름 없이 소개되었습니다. 조원들이 저를 알아보는 눈치였습니다.', fx: { crew: -2, hp: -1 } },
    { id: 'echoNoPhoto', year: 3, week: 8, echo: true, cond: function (S) { return !!S.flags.noPhoto; }, title: '보안 점검',
      text: '분기 보안 점검에서 제 자리는 지적 사항이 없었습니다. 의뢰 부서가 민감한 시료를 맡기기 시작합니다.', fx: { req: 2 } },
    { id: 'echoYoon', year: 3, week: 12, echo: true, cond: function (S) { return !!S.flags.coverYoon; }, title: '윤 선배의 답례',
      text: '윤 선배가 지난 휴무 주에 제가 나간 일을 기억하고 야간조 한 번을 대신 서 주었습니다.', fx: { hp: 5, crew: 2 } },
    { id: 'echoLeaderJob', year: 10, week: 6, echo: true, cond: function (S) { return !!S.flags.leaderOffer; }, title: '조장 일',
      text: '조장 일을 맡은 뒤로 조원들이 휴무와 교대를 먼저 저에게 묻습니다. 제 시료는 그만큼 늦게 찍습니다.', fx: { crew: 2, hp: -1 } },
    { id: 'echoHeadTalk', year: 20, week: 6, echo: true, cond: function (S) { return S.path !== 'move' && !!S.flags.headhuntTalk; }, title: '장비 회사에서 들은 이야기',
      text: '예전에 장비 회사 담당자에게 들은 이야기가 신입 교육 자료에 들어갑니다. 신입들이 장비 쪽 일을 궁금해합니다.', fx: { crew: 1, skill: 1 } },
    { id: 'echoKeepDoor', year: 20, week: 8, echo: true, cond: function (S) { return S.path !== 'move' && !!S.flags.keepDoor; }, title: '장비 회사의 안부',
      text: '몇 년 뒤에 이야기하자고 답했던 장비 회사 담당자가 안부 메일을 보냈습니다. 저는 지금 자리에서 할 일을 다시 정합니다.', fx: { skill: 1 } },
    { id: 'firstNight', year: 1, week: 3, text: '첫 야간조입니다. 새벽 세 시가 가장 길다는 말을 조장님에게 들었습니다.', fx: { hp: -6 }, spawn: ['handover'] },
    { id: 'firstSolo', year: 2, week: 5, text: '오늘은 옆에 선배가 없습니다. 의뢰서를 받아 시편을 깎고 사진까지 혼자 찍습니다.', fx: { hp: -5, skill: 2 }, spawn: ['urgent'] },
    { id: 'junior', year: 4, week: 5, text: '신입 사원 정민수 씨가 같은 조에 배정되었습니다. 첫 주 사수가 저입니다.', fx: { hp: -3 }, spawn: ['safety', 'handover'] },
    { id: 'newgen', year: 7, week: 10,
      real: '구조가 작아지고 3차원으로 복잡해질수록 시편을 얼마나 잘 깎느냐가 측정값의 정확도를 좌우합니다.',
      text: '새 세대 제품의 의뢰가 들어옵니다. 보아야 할 구조가 이전보다 작고 시편을 깎을 때 조금만 어긋나도 못 씁니다.', fx: { hp: -4 }, spawn: ['redo', 'redo', 'remeasure'] },
    { id: 'autoMetro', year: 10, week: 36, text: '분석실 한쪽에 자동 계측 장비가 들어옵니다.', fx: {}, spawn: ['maint'] }
  ];

  /* ---------- 15년차 갈림길 ---------- */
  D.FORK = {
    year: 15,
    paths: [
      { id: 'craft', name: '현장 숙련의 길', icon: 'star',
        gain: '어려운 시료가 먼저 내게 옵니다. 숙련이 한 해 동안 빨리 쌓입니다.',
        eff: '숙련 쌓임 +50%, 어려운 시료 의뢰가 늘어남',
        risk: '직책은 그대로이고 새 장비에 맞춰 계속 배워야 합니다. 명장 후보가 되는 연한과 선발 방식은 회사마다 다르고 선발되는 사람은 많지 않습니다.',
        real: '국내 대기업 가운데에는 근속 15년 이상이나 20년 이상 같은 연한을 두고 오래 일한 생산직을 명장으로 뽑는 곳이 있습니다.',
        mod: { skillRate: 1.5, urgent: 1.2, redo: 1.1 },
        events: [
          { id: 'craft_hard', year: 25, week: 15, text: '아무도 읽어 내지 못한 시료가 내게 넘어옵니다. 하루를 꼬박 들여도 답이 나오지 않을 수 있습니다.',
            out: [{ p: 0.6, fx: { skill: 8, req: 6 }, news: '이틀 뒤 구조가 보였습니다. 의뢰한 사람이 직접 찾아와 인사했습니다.' }, { p: 0.4, fx: { hp: -10, req: -2 }, news: '끝내 읽지 못하고 다른 분석 방법을 권했습니다.' }] },
          { id: 'craft_candid', year: 25, week: 40, text: '명장 후보 추천 이야기가 나옵니다. 서류에는 자격증, 개선 제안, 강의, 후배 지도가 들어갑니다.',
            out: [{ p: 0.4, fx: { crew: 6, skill: 5 }, news: '심사를 통과했습니다.', flag: 'masterBadge' }, { p: 0.6, fx: { hp: -2 }, news: '이번에는 뽑히지 않았습니다. 다음 해 서류를 다시 정리합니다.' }] }
        ],
        ending: '25년차, 분석실에서 가장 오래 모니터 앞에 앉은 사람이 되었습니다. 후배들은 어려운 사진을 먼저 이 자리로 가져옵니다. 매일 조작 탁자에 앉아 사진을 찍습니다.' },
      { id: 'lead', name: '조를 이끄는 길', icon: 'team',
        gain: '조 전체의 일을 조정합니다. 조원 신뢰가 쌓이기 쉽습니다.',
        eff: '조원 신뢰 쌓임 +50%, 내가 찍는 시료는 줄어듦',
        risk: '내 손으로 찍는 시간이 줄어 숙련이 더디게 오릅니다. 조원과 윗선 사이에서 끼는 일이 생깁니다. 조장 체계는 회사마다 다릅니다.',
        real: '조장이나 파트 리더 체계는 회사마다 다릅니다.',
        mod: { crewRate: 1.5, shotsMul: 0.6, skillRate: 0.7 },
        events: [
          { id: 'lead_sched', year: 25, week: 12, text: '조원 둘이 같은 주에 휴가를 신청했습니다. 의뢰는 그 주에 몰려 있습니다.',
            out: [{ p: 0.6, fx: { crew: 5 }, news: '한 사람은 날짜를 옮겼고 다른 사람은 그대로 쉬었습니다. 둘 다 이해했습니다.' }, { p: 0.4, fx: { crew: -5, hp: -6 }, news: '결정이 늦어져 두 사람 모두 불만이 남았습니다.' }] },
          { id: 'lead_press', year: 25, week: 38, text: '윗선에서 의뢰 처리 기간을 줄이라고 합니다. 조원들은 이미 한계라고 말합니다.',
            out: [{ p: 0.5, fx: { req: 4, crew: -3 }, news: '일정을 줄였고 조원들은 힘들어했습니다.' }, { p: 0.5, fx: { req: -3, crew: 4 }, news: '현실을 설명해 일정이 조금만 줄었습니다. 의뢰 부서는 아쉬워했습니다.' }] }
        ],
        ending: '25년차 겨울, 조 전체가 오늘의 일을 알고 있는 분석실을 만들었습니다. 현미경 앞에 앉는 시간은 줄었지만 후배의 사진을 보면 어디를 고쳐야 할지 보입니다. 조 일지는 직접 확인합니다.' },
      { id: 'degree', name: '학위를 마치고 다른 직군에 도전', icon: 'cap',
        gain: '학위를 쥐고 기술사무직 같은 다른 직군의 문을 두드릴 수 있습니다.',
        eff: '학업 진도가 크게 오르고 학력이 한 단계 오름',
        risk: '학위를 마쳐도 직군 전환이 가능한지는 회사마다 다르고 문이 좁다는 이야기가 많습니다. 공부하는 동안 숙련은 더디게 오릅니다.',
        real: '학위를 마친 뒤 다른 직군으로 전환하는 제도는 공개 자료로 확인하지 못했습니다. 회사마다 다릅니다.',
        mod: { eduRate: 2.0, skillRate: 0.6 },
        events: [
          { id: 'degree_thesis', year: 25, week: 20, text: '졸업 논문 심사가 코앞입니다. 같은 주에 의뢰 두 건이 마감입니다.',
            out: [{ p: 0.6, fx: { edu: 10, hp: -8 }, news: '심사를 마치고 의뢰도 밀리지 않게 보냈습니다.' }, { p: 0.4, fx: { hp: -12, req: -4 }, news: '심사는 통과했지만 의뢰 한 건이 하루 늦었습니다.' }] },
          { id: 'degree_door', year: 25, week: 40, text: '학위를 들고 직군 전환 상담을 신청합니다. 담당자는 내부 공고가 날 때 알려 주겠다고 합니다.',
            out: [{ p: 0.3, fx: { skill: 4, req: 3 }, news: '공고가 났고 서류 심사를 통과했습니다.', flag: 'switched' }, { p: 0.7, fx: {}, news: '아직 공고가 없습니다. 지금 자리에서 학위를 쓸 길을 찾아봅니다.' }] }
        ],
        ending: '25년차, 학위 과정을 거치는 동안에도 분석실로 출근했습니다. 새 직군으로 옮긴 사람도 있고 지금 자리에서 학위를 쓰는 방법을 찾은 사람도 있습니다. 기록에는 둘 다 같은 사원의 경력으로 적힙니다.' },
      { id: 'move', name: '장비 회사나 분석 전문 업체로', icon: 'door',
        gain: '장비를 만드는 쪽이나 분석을 맡아 하는 업체에서 일합니다. 보는 시료의 종류가 넓어집니다.',
        eff: '새 환경에서 숙련이 다시 오르지만 처음 몇 달은 신뢰가 초기화됨',
        risk: '공개된 자료가 적어 조건을 미리 알기 어렵습니다. 새 조직에 적응해야 하고 익숙한 사람들과 떨어집니다.',
        real: '장비 제조사나 분석 전문 업체로 옮기는 길은 공개된 자료가 적고 회사마다 다릅니다.',
        mod: { reqReset: 25, crewReset: 25, skillRate: 1.2 },
        events: [
          { id: 'move_first', year: 25, week: 8, text: '새 직장에서 첫 고객 방문입니다. 고객 분석실의 장비는 제가 쓰던 것과 달라 낯섭니다.',
            out: [{ p: 0.6, fx: { skill: 5, req: 5 }, news: '고객이 설명을 끝까지 듣고 다음 방문을 요청했습니다.' }, { p: 0.4, fx: { hp: -8, req: -3 }, news: '낯선 장비에서 헤매는 모습을 고객이 보았습니다.' }] },
          { id: 'move_back', year: 25, week: 36, text: '옛 직장 동료에게서 연락이 옵니다. 그쪽 분석실에 사람이 부족하다고 합니다.',
            out: [{ p: 0.5, fx: { crew: 4 }, news: '옛 동료와 점심을 먹고 서로의 일을 나눴습니다.' }, { p: 0.5, fx: {}, news: '지금 자리에서 할 일에 마음을 다시 정했습니다.' }] }
        ],
        ending: '25년차에는 다른 회사 분석실에서 일합니다. 고객의 시료를 받아 현미경 앞에 앉는 일은 같습니다. 처음 보는 장비는 설명서부터 읽고 씁니다.' }
    ]
  };

  /* ---------- 몸이 먼저 멈췄을 때 ---------- */
  D.COLLAPSE = {
    sickWeeks: 2,
    leaveYearNote: '쉬어 간 해로 기록에 남습니다. 복귀할 때 자리는 그대로 있습니다.',
    backNews: '조장님이 복귀 첫 주 일을 줄여 주었습니다.'
  };

  /* ---------- 한 해 정리에 뜨는 한 줄 ---------- */
  D.LETTERS = {
    req: {
      high: ['이번 사진은 설명 없이도 읽힙니다. 이번 건도 고맙습니다. (박지훈 대리)'],
      mid: ['보내 주신 단면으로 회의가 한 시간 줄었습니다. (김수빈 책임)', '위치 다시 확인해 주셔서 도움이 됐습니다. (이도현 사원)'],
      low: ['사진은 받았습니다. 다음에는 조금 더 일찍 부탁드립니다. (최민재 과장)']
    },
    lead: {
      high: ['올해 한 번도 빠짐없이 일지를 써 주셨네요. 다음 조가 편했습니다. (조장 한정호)'],
      mid: ['장비 점검은 꼼꼼히 했고 시편 쪽은 더 보자. (조장 한정호)', '야간조 뒤에는 꼭 자고 가라. 사진은 내일도 있다. (조장 한정호)'],
      low: ['요즘 얼굴이 많이 상했다. 이번 달은 일을 줄여 보자. (조장 한정호)']
    },
    junior: {
      high: ['선배가 알려 주신 순서대로 하니 첫 사진이 나왔습니다. (정민수)'],
      mid: ['시편 두께 보는 법이 아직 어렵습니다. 다음에 또 봐 주세요. (정민수)', '야간조 첫 주에 선배 덕에 버텼습니다. (오지우)'],
      low: ['선배가 바쁘셔서 물어보기 어려웠어요. 그래도 일지는 열심히 읽었습니다. (오지우)']
    }
  };

  /* ---------- 마지막 칭호 ---------- */
  D.TITLES = {
    skill: '손끝으로 말하는 25년차',
    req: '의뢰 부서가 먼저 찾는 분석 사원',
    crew: '조원들이 따르는 사람',
    cert: '자격증을 차곡차곡 쌓은 사원',
    rest: '쉬어 가며 25년을 채운 사원',
    even: '분석실을 지켜 온 든든한 사원',
    craft: '시료 한 점을 끝까지 읽어 낸 사람',
    lead: '조 전체가 아는 사람',
    degree: '학위와 현장을 둘 다 가진 사람',
    move: '새 직장에서 다시 시작한 사람'
  };

  /* ---------- 제도 도감 (확인된 것만) ---------- */
  D.BOOK = [
    { id: 'shot', title: '시료 한 점이 사진이 되기까지', body: '의뢰가 들어오면 어느 위치를 왜 보고 싶은지 먼저 확인합니다. 그 위치를 이온빔 장비로 아주 얇은 조각(라멜라)이 되도록 깎습니다. 조각이 너무 두껍거나 두께가 고르지 않으면 현미경에서 좋은 사진이 나오지 않고 깎는 과정에서 표면이 상하기도 합니다. 현미경에서는 정렬과 초점을 맞춰 찍고 치수를 잰 뒤 보고서로 보냅니다. 세부 요령은 회사와 장비마다 다릅니다.' },
    { id: 'shift', title: '교대 근무', body: '반도체 공장에서 4조 3교대를 유지하는 곳이 있다는 보도가 있습니다. 한 조가 주간, 오후, 야간을 돌고 쉬는 날을 갖는 식입니다. 이 게임은 달마다 4주가 주간조, 오후조, 야간조, 휴무로 도는 것으로 단순하게 줄였습니다. 분석실이 실제로 어떻게 도는지는 회사와 부서마다 다릅니다.' },
    { id: 'night', title: '야간 근무와 몸', body: '국제암연구소(IARC)는 2019년 야간 교대근무를 발암 가능성이 높음(2A)으로 분류했습니다. 다만 사람에 대한 근거는 제한적이고, 이 분류가 위험이 얼마나 큰지를 말해 주지는 않습니다. 국내 연구에서도 교대와 장시간 노동이 심뇌혈관질환과 이어진다는 근거가 여럿 모였습니다. 야간작업 근로자는 법에 따라 특수건강진단을 받는 경우가 있지만 기준 시간은 확인하지 못했습니다.' },
    { id: 'cert', title: '국가기술자격 사다리', body: '기능사, 산업기사, 기사, 기능장 순으로 올라갑니다. 기능사는 응시 제한이 없습니다. 산업기사는 기능사를 딴 뒤 1년이거나 해당 분야 실무 2년, 기사는 산업기사 뒤 1년, 기능사 뒤 3년, 또는 실무 4년이 필요합니다. 기능장은 산업기사 뒤 5년, 기능사 뒤 7년, 또는 실무 9년입니다. 종목마다 따로 정한 요건이 있을 수 있어 접수 때 확인해야 합니다.' },
    { id: 'master', title: '명장 제도', body: '국내 대기업 가운데에는 오래 일한 생산직을 명장으로 뽑는 제도를 둔 곳이 있습니다. 근속 15년 이상이나 20년 이상 같은 연한을 두고, 자격증, 특허, 사내 강의, 봉사 같은 것을 종합해서 봅니다. 명장은 사내 강의나 프로젝트에서 역할을 맡기도 합니다. 연한과 혜택은 회사마다 다르고 선발되는 사람은 많지 않습니다.' },
    { id: 'scale', title: '미세화와 분석', body: '전자현미경은 선단 반도체 공정에서 핵심 도구로 쓰입니다. 장비 제조사의 공개 글에 따르면 큰 공장에서는 TEM 자료가 한 달에 수만 건 쌓입니다. 3차원 낸드는 층이 쌓일수록 층마다 치수를 관리해야 하고, 디램도 3차원 구조로 가면서 재야 할 곳이 늘었습니다. 구조가 작고 복잡해질수록 시편이 얼마나 잘 깎였는지가 측정값의 정확도를 좌우합니다.' },
    { id: 'study', title: '일하며 배우는 길', body: '재직자 특별전형처럼 일하면서 대학에 가는 길이 있습니다. 한 보도는 졸업 직후 3년 경력을 요건으로 소개했고, 대학마다 요건이 다릅니다. 사내대학이나 재직자 석사 과정을 운영하는 회사도 있지만 입학 대상 직군은 회사마다 다릅니다. 학위를 마친 뒤 기술사무직 같은 다른 직군으로 옮길 수 있는지도 회사마다 다릅니다.' },
    { id: 'auto', title: '자동화와 분석 일', body: '장비 제조사는 시편 가공 장비 사이의 이송, 현미경 촬영, 계측, 분석을 자동으로 이어 주는 장비를 공개해 왔습니다. 이런 장비가 들어오면 사람이 하는 일이 어떻게 달라지는지는 공개된 설명이 없습니다. 분석실마다 다르게 쓰입니다.' }
  ];

  /* ---------- 7차: 용어 도감(창 글에 낱말이 나오면 모임. 뜻은 한두 줄, 확실한 것만) ---------- */
  D.TERMS = [
    { id: 'tem', name: '투과전자현미경', match: ['TEM'], text: '아주 얇은 시편에 전자빔을 통과시켜 안쪽 모양을 보는 현미경입니다. 빛 대신 전자를 쓰기 때문에 훨씬 작은 구조까지 볼 수 있습니다.' },
    { id: 'sample', name: '시편', text: '분석할 재료에서 장비에 넣을 수 있게 가공해 떼어 낸 조각입니다. 투과전자현미경용 시편은 전자빔이 통과할 만큼 얇아야 합니다.' },
    { id: 'fib', name: 'FIB', match: ['집속 이온빔'], text: '집속 이온빔 장비입니다. 이온을 가늘게 모아 쏘아 원하는 위치의 재료를 깎아 내며, 시편 가공에 많이 쓰입니다.' },
    { id: 'lamella', name: '라멜라', text: 'FIB로 원하는 위치에서 떠낸 얇은 판 모양의 시편입니다. 전자빔이 통과하도록 두께를 아주 얇게 만듭니다.' },
    { id: 'ga', name: '갈륨', text: '집속 이온빔 장비에서 가장 흔히 쓰는 이온의 원소입니다. 시편을 깎는 동안 표면에 조금 남을 수 있습니다.' },
    { id: 'eds', name: 'EDS', match: ['성분 분석'], text: '전자빔을 맞은 시편이 내는 X선의 에너지를 재어 어떤 원소가 들어 있는지 알아보는 방법입니다.' },
    { id: 'diff', name: '회절 패턴', match: ['회절'], text: '전자가 결정 속 원자 배열에 부딪혀 퍼지며 만드는 점이나 고리 무늬입니다. 결정인지, 어느 방향으로 놓였는지 알 수 있습니다.' },
    { id: 'amorph', name: '비정질', text: '원자가 규칙적인 배열 없이 놓인 상태입니다. 회절 패턴에서는 점 대신 흐린 고리로 나타납니다.' },
    { id: 'bf', name: '명시야 상', text: '시편을 곧바로 지나온 전자빔으로 만든 사진입니다. 두껍거나 무거운 원소가 있는 곳이 어둡게 보입니다.' },
    { id: 'df', name: '암시야 상', text: '회절된 전자빔의 일부만 골라 만든 사진입니다. 그 방향으로 전자를 보내는 결정 부분이 밝게 보입니다.' },
    { id: 'damage', name: '전자빔 손상', text: '전자빔을 오래 비추면 시편의 구조가 바뀌거나 상하는 일입니다. 같은 곳을 오래 찍을수록 커질 수 있습니다.' },
    { id: 'vac', name: '진공', text: '현미경 기둥 안은 전자가 공기 분자에 부딪히지 않도록 공기를 거의 다 뺀 상태로 유지합니다. 진공이 나빠지면 사진이 흐려지거나 장비를 멈춰야 합니다.' },
    { id: 'ln2', name: '액체질소', text: '질소를 영하 196도 안팎으로 식혀 액체로 만든 것입니다. 장비의 냉각과 시료 보관에 씁니다.' },
    { id: 'uptime', name: '가동률', text: '장비를 쓸 수 있는 시간 가운데 실제로 돌아간 시간의 비율입니다. 점검 시간을 계산에 넣을지는 회사마다 다릅니다.' },
    { id: 'shift', name: '교대 근무', match: ['교대'], text: '하루를 여러 조로 나누어 돌아가며 일하는 방식입니다. 조가 바뀔 때 일의 상태를 일지로 넘겨 줍니다.' },
    { id: 'std', name: '보정 시료', text: '배율과 길이 측정이 맞는지 확인할 때 쓰는 기준 시료입니다. 값을 알고 있는 구조를 찍어 장비의 눈금을 맞춥니다.' },
    { id: 'xsec', name: '단면', text: '웨이퍼를 수직으로 잘라 층이 쌓인 모양을 옆에서 본 면입니다. 층 두께와 모양을 확인할 때 씁니다.' },
    { id: 'wafer', name: '웨이퍼', text: '반도체 소자를 만드는 얇고 둥근 원판입니다. 불량 분석에서는 그 일부를 떼어 시료로 씁니다.' }
  ];

  root.TEM_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
