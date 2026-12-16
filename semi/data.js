/* 첫 웨이퍼 · 반도체 모드의 문구와 숫자는 이 파일과 dilemmas.js 에서 고칩니다. 전역 이름은 SEMI_DATA 입니다.

   다른 모드와 같은 키
     T, MONTHS, BAL, TASKS, TUTORIAL, TUTORIAL_DONE, SCENE, STAGES, SKIPS, CARDS, KNOWHOW, FLAGS, GOALS, FORK, LEAN, LOW,
     LETTERS, LETTER_TAGS, TITLES, END, TERMS, BOOK
   이 모드에만 있는 키
     JOBS        직군 넷(op 팹 오퍼레이터, eq 설비 엔지니어, pe 공정 엔지니어, cs 장비 회사 CS 엔지니어). 처음에 하나를 고른다.
     SHIFT       직군마다 근무 주기(한 주 = 한 칸)
     JOB_TASKS   직군마다 생기는 일과 그 확률
     TITLES_BY_JOB  일 카드 제목(직군·일마다 [1~6년차, 9년차부터])
     TUT_BY_JOB  안내 8단계 글(직군마다)
   dilemmas.js 가 붙이는 키: DILEMMAS, EVENTS, BLAME(「라인이 섰다」 창), DUAL(직군마다 「두 일」 창)

   수치 키: hp 체력, skill 숙련(성장 단계), out 생산(화면 이름은 직군마다), safe 품질, team 신뢰(조·파트·팀·고객).
   기록: edu 교육 이수, imp 개선 제안, chk 품질 시험, eng 영어 공부, down 고객 다운타임(시간), stop 세운 횟수.
   선택지 꼬리표
     lean: 'safe' 멈추고 확인 | 'line' 생산·일정 먼저 | 'team' 동료·조 먼저 | 'learn' 배우고 파고들기 | 'self' 내 몸·가족 먼저
     pass: {what, p}  위험을 다음 공정·다음 조·고객에게 넘긴 선택. 해마다 40주 품질 점검에서 p 확률로 드러남(품질 −6, 신뢰 −3).
                      12년차부터 드러난 일이 네 건이면 그해 끝에 결말(20년차부터).
     stop: true       멈추고 확인한 선택. 품질 점검 때 품질 +2 로 돌아옴(한 해 두 건까지).
     end: 'quit'|'burn'  그해 끝에 결말.
   주 번호는 이 파일에서 모두 1부터(한 해 48주, 2월 첫 주 = 1). 회사·사람 이름은 쓰지 않거나 지어낸 성만 씁니다. 확률·문턱 숫자는 게임용 값입니다.
*/
(function (root) {
  var D = {};

  /* ---------- 화면 문구 ---------- */
  D.T = {
    title: '첫 웨이퍼',
    sub: '반도체 회사 1~25년차',
    question: '2월 첫 출근입니다. 어느 자리로 들어갈지 먼저 고릅니다.',
    start: '시작하기', cont: '이어 하기', records: '지난 기록', noRecord: '',
    year: '년차', termNews: '용어 도감',
    hp: '체력', skill: '숙련', out: '생산', safe: '품질', team: '신뢰',
    edu: '교육 이수', imp: '개선 제안', chk: '품질 시험', eng: '영어 공부', down: '고객 다운타임', stop: '세운 횟수',
    speedPause: 'Ⅱ',
    nav: { room: '일터', tasks: '할 일', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    navShort: { growth: '성장' },
    taskGood: '제대로', taskQuick: '빨리',
    goodHint: '확인할 것을 다 확인합니다. 체력이 더 들고 숙련·품질·신뢰가 오릅니다.',
    quickHint: '필요한 것만 하고 넘깁니다. 체력이 덜 들지만 가끔 더 큰 일이 되어 돌아옵니다.',
    weeksLeft: '주 남음', overdue: '늦음',
    semHead: '이번 반기에 시간을 어디에 쓸까요',
    semBody: '많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다', semCost: '이번 반기 주마다 체력', semOverlap: '겹침', semNow: '이번 반기', semNone: '고른 것 없음',
    firstHead: '첫 달을 마쳤습니다',
    firstBody: '이제 일이 정해진 날 없이 들어옵니다. 근무 주에 따라 일의 양과 체력이 달라집니다.',
    ok: '계속', next: '다음', offWeek: '쉬는 주',
    collapseHead: '몸이 먼저 멈췄습니다',
    collapseBody: '퇴근길 통근 버스에서 정류장을 두 번 지나쳤습니다. 다음 날 아침 일어나지 못했습니다.',
    sick: '병가 3주',
    sickNote: '3주 동안 쉬며 회복합니다. 손에 있던 일은 동료가 나눠 맡고 신뢰가 조금 깎입니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 병가를 썼습니다.',
    sickNews: '병가를 냈습니다. 동료들이 내 일을 나눠 맡았습니다.',
    leave: '반기 동안 휴직',
    leaveNote: '이번 반기 남은 기간 휴직하고 치료를 받습니다. 그해 목표에 불리합니다.',
    leaveNews: '이번 반기는 휴직하고 치료를 받습니다.',
    backFromSick: '다시 출근했습니다.',
    yearEndHead: '년차를 마쳤습니다',
    letter: '올해 들은 한마디', knowHead: '올해 얻은 노하우', knowBody: '한 장을 고릅니다.',
    skipHead: '세월', skipGo: '다음 해로',
    forkHead: '9년차 6월, 갈림길',
    forkBody: '파트장이 앞으로 맡고 싶은 일을 묻습니다. 깊게 팔지, 이끌지, 옮길지 정합니다.',
    forkGo: '이 길로 갑니다',
    endHead: '회사 생활을 마쳤습니다',
    newGame: '새 게임', restYears: '쉬어 간 해', sickCount: '쉬어 간 횟수',
    stage: '단계', realTag: '실제 제도', warnTag: '예고했던 일', dilemmaPrefix: '', none: '없음',
    restYearMark: '휴직한 해', lockedTip: '',
    bookHead: '제도 도감', growthHead: '성장', tasksHead: '할 일', deepHead: '깊게 보기',
    taskDone: '제대로 마침', taskPassed: '빨리 마침', taskMissed: '놓침', missed: '놓침', riskHit: '뒤탈이 생겼습니다',
    knowOwned: '가진 노하우', roomItems: '일터에 생긴 것', nextStage: '다음 단계까지',
    stars: '일한 기록', tutDone: '마쳤습니다', laterWord: '나중에', nothing: '',
    lateTask: '빨리 넘긴 일이 다시 돌아왔습니다.',
    jobNow: '직군', jobFirst: '처음 직군', pathNow: '길',
    /* 품질 점검 */
    auditHead: '품질 점검',
    auditFound: '품질 점검에서 {what} 일이 드러났습니다. 품질 평가가 깎이고 경위서를 썼습니다.',
    auditStop: '그동안 멈추고 확인한 기록이 남아 있어 점검이 짧게 끝났습니다.',
    auditClean: '올해 품질 점검은 지적 없이 끝났습니다.',
    passNote: '넘긴 일로 남음', stopNote: '멈춘 기록으로 남음',
    yearDone: '제대로 마친 일', yearStop: '올해 세운 횟수', yearPass: '올해 넘긴 일',
    passN: '넘긴 일', foundN: '드러난 일', pmDebt: '미룬 정기 점검', evalWait: '기다리는 평가', downNow: '올해 고객 다운타임',
    pmNews: '미룬 정기 점검이 쌓인 장비가 멈췄습니다.',
    evalOk: '석 달 전 넣은 평가 결과가 나왔습니다. 조건을 나눈 덕에 어느 쪽이 나은지 분명했습니다.',
    evalFlip: '일부 데이터로 정했던 조건이 전체 결과에서 뒤집혔습니다. 조건을 다시 바꿉니다.',
    downAdd: '고객 장비가 멈춘 시간이 {h}시간 늘었습니다.',
    moveNews: '{job}{으로} 자리를 옮겼습니다.',
    yearNum: '년차'
  };

  /* ---------- 달력: 2월 입사 ---------- */
  D.MONTHS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1];

  /* ---------- 직군 ---------- */
  D.JOB_ORDER = ['op', 'eq', 'pe', 'cs'];
  D.JOBS = {
    op: { name: '팹 오퍼레이터', short: '오퍼레이터', place: '3라인 클린룸', outName: '생산', teamName: '조 신뢰', boss: '조장', crew: '조원',
      pick: '4조 3교대로 클린룸 장비를 돌리고 품질 시험을 합니다. 야간조가 네 주에 한 번 옵니다.',
      intro: '방진복을 입고 클린룸 3라인에 들어갑니다. 첫 주는 주간조입니다.' },
    eq: { name: '설비 엔지니어', short: '설비 엔지니어', place: '설비 파트', outName: '가동', teamName: '파트 신뢰', boss: '파트장', crew: '파트원',
      pick: '장비를 점검하고 고장을 고칩니다. 네 주에 한 번 야간 당직이 있습니다.',
      intro: '설비 파트에 자리를 받았습니다. 첫 달은 선배를 따라다니며 장비를 익힙니다.' },
    pe: { name: '공정 엔지니어', short: '공정 엔지니어', place: '식각 공정 팀', outName: '생산', teamName: '팀 신뢰', boss: '팀장', crew: '팀원',
      pick: '공정 조건을 정하고 평가 결과를 봅니다. 교대는 없지만 결과가 몇 달 뒤에 나옵니다.',
      intro: '식각 공정 팀 책상에 앉았습니다. 선배가 지난 평가 기록 묶음을 건넵니다.' },
    cs: { name: 'CS 엔지니어', short: 'CS 엔지니어', place: '장비 회사 서비스팀', outName: '실적', teamName: '고객 신뢰', boss: '서비스팀장', crew: '팀원',
      pick: '장비 회사 소속으로 고객사 팹에 가서 장비를 설치하고 고칩니다. 출장과 온콜이 있습니다.',
      intro: '장비 회사 서비스팀에 들어왔습니다. 고객사 출입 교육부터 받습니다.' }
  };
  /* 9년차 '옮기는 길'로 가면 바뀌는 직군 */
  D.MOVE_TO = { op: 'eq', eq: 'pe', pe: 'eq', cs: 'eq' };

  /* 근무 주기: 한 주 = 한 칸 [설계] */
  D.SHIFT = {
    op: { cycle: ['day', 'eve', 'night', 'rest'], weeks: {
      day: { name: '주간조', cost: 1.0, regen: 1.8 }, eve: { name: '오후조', cost: 1.05, regen: 1.55 },
      night: { name: '야간조', cost: 1.3, regen: 1, night: true }, rest: { name: '휴무', cost: 0.0, regen: 4.9 } } },
    eq: { cycle: ['day', 'day', 'duty', 'day'], weeks: {
      day: { name: '주간 근무', cost: 1.0, regen: 2.8 }, duty: { name: '야간 당직', cost: 1.2, regen: 1.3, night: true } } },
    pe: { cycle: ['day', 'day', 'day', 'flex'], weeks: {
      day: { name: '주간 근무', cost: 1.0, regen: 2.25 }, flex: { name: '유연근무 주', cost: 0.85, regen: 3.1 } } },
    cs: { cycle: ['site', 'site', 'oncall', 'trip'], weeks: {
      site: { name: '고객사 상주', cost: 0.95, regen: 2.9 }, oncall: { name: '온콜 주', cost: 1.1, regen: 1.8, night: true },
      trip: { name: '설치 출장', cost: 1.1, regen: 2.4 } } }
  };

  /* ---------- 숫자 균형 [설계] ---------- */
  D.BAL = {
    weeksPerMonth: 4,
    stageRegen: 0.1,
    pendingStress: 0.4,
    outCarry: 0.3, outBase: 55,
    sickHp: 55, leaveHp: 100,
    stages: [0, 40, 110, 220, 370, 560],
    monthBusy: { 2: 0.9, 3: 1.05, 4: 1.0, 5: 1.0, 6: 1.1, 7: 1.0, 8: 1.0, 9: 1.1, 10: 1.0, 11: 1.05, 12: 1.15, 1: 1.0 },
    eduWeeks: [5, 13, 21, 29, 37],        // 1년차 교육이 잡힌 주(0부터)
    auditWeek: 40, auditFrom: 2, stopSafe: 2, passSafe: -6, passTeam: -3, endFrom: 20, lateFrom: 12, foundEnd: 4, // 12년차부터 점검에서 드러난 일이 네 건이면 20년차부터 결말
    pmBreak: 0.012,                       // 설비: 미룬 정기 점검 하나마다 주마다 장비 정지 확률
    evalMin: 8, evalMax: 14, flipP: 0.35, // 공정: 평가 결과가 오는 주, 일부 데이터로 정했을 때 뒤집힐 확률
    downQuick: 2, downMiss: 6,            // CS: 고객 호출을 빨리 넘기거나 놓쳤을 때 쌓이는 다운타임(시간)
    dualMax: 1, dualGap: 10, blameFrom: 2,
    skipCoin: 0.6
  };
  D.COLLAPSE = { sickWeeks: 3 };
  D.COLLAPSE_TEXT = {
    op: ['야간조 셋째 날 아침, 방진복을 벗다가 탈의실 의자에서 잠이 들었습니다. 조장이 집으로 보냈습니다.',
      '휴무 주에도 잠이 오지 않았습니다. 병원에서 몇 주 쉬라는 말을 들었습니다.',
      '같은 증상으로 다시 병원에 왔습니다. 의사가 야간 근무 횟수를 묻습니다.'],
    eq: ['당직 밤에 장비 두 대가 연달아 멈췄고, 다음 날 오후 책상에서 일어나지 못했습니다.',
      '허리를 굽혀 장비 뒤를 들여다보다 허리를 펴지 못했습니다. 몇 주 쉬라는 말을 들었습니다.',
      '같은 허리 통증으로 다시 병원에 왔습니다. 의사가 당직 횟수를 묻습니다.'],
    pe: ['평가 결과 회의를 마치고 나오다 계단에서 어지러워 주저앉았습니다. 팀장이 집으로 보냈습니다.',
      '몇 주째 새벽에 결과 화면을 보다 잠이 들었습니다. 병원에서 쉬라는 말을 들었습니다.',
      '같은 증상으로 다시 병원에 왔습니다. 의사가 퇴근 시각을 묻습니다.'],
    cs: ['출장지 숙소에서 알람을 듣지 못했습니다. 고객사 출입 시간을 넘겨 서비스팀장이 일정을 바꿨습니다.',
      '온콜 주에 밤 호출이 사흘 이어졌습니다. 병원에서 몇 주 쉬라는 말을 들었습니다.',
      '같은 증상으로 다시 병원에 왔습니다. 의사가 한 달 출장 일수를 묻습니다.']
  };

  /* ---------- 일 카드 ----------
     빨리 처리의 뒤탈은 risk. 오퍼레이터 설비 알람을 빨리 넘기면 넘긴 일(pass), 설비 정기 점검을 빨리 넘기면 미룬 점검,
     공정 평가 로트를 빨리 정하면 뒤집힐 확률, CS 고객 호출을 빨리 넘기면 다운타임이 pack 에서 붙는다. */
  D.TASKS = {
    /* 오퍼레이터 */
    lot: { name: '로트 운영', icon: 'box', good: { hp: -5, out: 2, skill: 1.5 }, quick: { hp: -2, out: 1, risk: { p: 0.2, safe: -3, news: '확인을 줄인 로트 하나가 다음 공정에서 보류되었습니다.' } }, miss: { hp: -7, out: -6 } },
    check: { name: '품질 시험', icon: 'check', good: { hp: -5, safe: 2, skill: 1.3, chk: 1 }, quick: { hp: -2, chk: 1, risk: { p: 0.3, safe: -4, spawn: 'defect', news: '빨리 넘긴 시험 결과가 다시 확인 대상에 올랐습니다.' } }, miss: { hp: -6, safe: -6 } },
    defect: { name: '불량 요인 검사', icon: 'focus', good: { hp: -6, safe: 2, skill: 1.8 }, quick: { hp: -2, risk: { p: 0.3, safe: -4, out: -2, news: '놓친 불량 요인이 같은 장비에서 다시 나왔습니다.' } }, miss: { hp: -7, safe: -5, out: -3 } },
    alarm: { name: '설비 알람', icon: 'bell', good: { hp: -4, safe: 2, team: 1, out: -1, skill: 0.8 }, quick: { hp: -1, out: 1 }, miss: { hp: -8, out: -6, safe: -4 } },
    log: { name: '실적 입력·일지', icon: 'note', good: { hp: -3, out: 2, team: 1 }, quick: { hp: -1, risk: { p: 0.25, out: -3, spawn: 'log', news: '빠진 실적 줄이 있어 다음 조가 다시 물었습니다.' } }, miss: { hp: -4, out: -4 } },
    /* 설비 엔지니어 */
    trouble: { name: '장비 이상 대응', icon: 'bolt', good: { hp: -7, out: 2, skill: 2 }, quick: { hp: -3, out: 1, risk: { p: 0.3, out: -4, spawn: 'trouble', news: '임시로 넘긴 장비가 같은 증상으로 다시 멈췄습니다.' } }, miss: { hp: -9, out: -8, team: -3 } },
    pm: { name: '정기 점검(PM)', icon: 'gear', good: { hp: -6, safe: 2, skill: 1 }, quick: { hp: -1, out: 1 }, miss: { hp: -6, safe: -5 } },
    part: { name: '부품 수급', icon: 'box', good: { hp: -3, out: 1 }, quick: { hp: -1, risk: { p: 0.25, out: -3, spawn: 'trouble', news: '맞지 않는 부품이 들어와 장비가 하루 더 섰습니다.' } }, miss: { hp: -4, out: -4 } },
    vend: { name: '장비사 협의', icon: 'team', good: { hp: -4, skill: 1.2, team: 1 }, quick: { hp: -1, risk: { p: 0.25, team: -3, news: '협의 내용이 엇갈려 장비 회사가 다시 연락했습니다.' } }, miss: { hp: -5, team: -4 } },
    hist: { name: '장비 이력 정리', icon: 'doc', good: { hp: -3, safe: 1, skill: 1 }, quick: { hp: -1, risk: { p: 0.3, safe: -3, news: '빈칸이 있는 이력 때문에 같은 고장을 처음부터 다시 봤습니다.' } }, miss: { hp: -4, safe: -3 } },
    preq: { name: '공정 요청 대응', icon: 'mail', good: { hp: -5, team: 2, out: 1 }, quick: { hp: -2, risk: { p: 0.3, team: -4, news: '공정 쪽이 요청한 확인이 빠졌다며 다시 메일을 보냈습니다.' } }, miss: { hp: -6, team: -6 } },
    down: { name: '장비 정지', icon: 'bolt', good: { hp: -9, out: 2, safe: 2, skill: 2 }, quick: { hp: -4, risk: { p: 0.4, out: -5, news: '급히 살린 장비가 이틀 뒤 다시 섰습니다.' } }, miss: { hp: -10, out: -10, safe: -4 } },
    /* 공정 엔지니어 */
    res: { name: '결과값 확인', icon: 'chart', good: { hp: -4, safe: 2, skill: 1 }, quick: { hp: -1, risk: { p: 0.25, safe: -3, news: '흘려 본 결과값에 산포가 커진 장비가 있었습니다.' } }, miss: { hp: -5, safe: -4 } },
    split: { name: '평가 로트 계획', icon: 'flask', good: { hp: -6, skill: 1.5 }, quick: { hp: -2, out: 1 }, miss: { hp: -6, out: -4 } },
    meet: { name: '연계 공정 회의', icon: 'team', good: { hp: -4, team: 2 }, quick: { hp: -1, risk: { p: 0.3, team: -3, news: '회의에서 넘긴 이야기가 다른 공정의 문제로 돌아왔습니다.' } }, miss: { hp: -5, team: -5 } },
    cond: { name: '조건 변경안', icon: 'gear', good: { hp: -6, out: 2, skill: 1.4 }, quick: { hp: -2, out: 1, risk: { p: 0.3, safe: -4, spawn: 'cond', news: '서둘러 바꾼 조건에서 산포가 커져 다시 고칩니다.' } }, miss: { hp: -7, out: -6 } },
    ana: { name: '분석 의뢰', icon: 'focus', good: { hp: -3, safe: 1, skill: 1 }, quick: { hp: -1, risk: { p: 0.3, safe: -2, spawn: 'res', news: '의뢰서에 위치가 빠져 분석실에서 다시 물어 왔습니다.' } }, miss: { hp: -4, safe: -3 } },
    rep: { name: '양산 보고', icon: 'doc', good: { hp: -4, out: 2, team: 1 }, quick: { hp: -1, risk: { p: 0.3, out: -3, spawn: 'rep', news: '보고 숫자가 다른 팀 자료와 달라 다시 맞췄습니다.' } }, miss: { hp: -5, out: -5 } },
    /* CS 엔지니어 */
    call: { name: '고객 장비 호출', icon: 'bell', good: { hp: -7, team: 2, skill: 1.8 }, quick: { hp: -3, team: 1, risk: { p: 0.3, team: -4, spawn: 'call', news: '임시조치한 장비에서 같은 에러가 다시 떴다는 연락이 왔습니다.' } }, miss: { hp: -9, team: -8 } },
    cpm: { name: '고객사 정기 점검', icon: 'gear', good: { hp: -5, safe: 2, skill: 1 }, quick: { hp: -2, risk: { p: 0.3, safe: -3, spawn: 'call', news: '줄여 한 점검 항목에서 고장이 났습니다.' } }, miss: { hp: -6, safe: -4, team: -3 } },
    srep: { name: '서비스 리포트', icon: 'doc', good: { hp: -3, team: 1, out: 1 }, quick: { hp: -1, risk: { p: 0.3, team: -2, news: '리포트가 짧다며 고객사가 내용을 더 달라고 했습니다.' } }, miss: { hp: -4, team: -4 } },
    stock: { name: '부품·공구 관리', icon: 'box', good: { hp: -3, out: 2 }, quick: { hp: -1, risk: { p: 0.3, out: -3, news: '재고표와 선반이 맞지 않아 부품을 다시 주문했습니다.' } }, miss: { hp: -4, out: -4 } },
    hq: { name: '본사 기술 문의', icon: 'mail', good: { hp: -4, skill: 1.5 }, quick: { hp: -1, risk: { p: 0.25, team: -2, news: '본사 답을 다 읽지 않고 적용했다가 한 단계를 다시 했습니다.' } }, miss: { hp: -4, team: -3 } },
    inst: { name: '신규 장비 설치', icon: 'box', good: { hp: -7, out: 3, skill: 1.5 }, quick: { hp: -3, out: 1, risk: { p: 0.3, safe: -4, spawn: 'call', news: '설치 뒤 첫 주에 에러가 떠서 다시 갔습니다.' } }, miss: { hp: -8, out: -7, team: -3 } },
    /* 모두 */
    edu: { name: '교육', icon: 'cap', good: { hp: -3, skill: 1.5, edu: 1 }, quick: { hp: -1, risk: { p: 0.4, safe: -2, news: '교육 시간이 이수 기준에 모자랐습니다.' } }, miss: { hp: -4, safe: -3 } },
    teach: { name: '후배 가르치기', icon: 'kid', good: { hp: -4, team: 2, skill: 1 }, quick: { hp: -1, risk: { p: 0.3, team: -3, news: '설명을 건너뛴 부분에서 후배가 같은 실수를 했습니다.' } }, miss: { hp: -5, team: -4 } }
  };
  /* 직군마다 생기는 일과 확률(한 주에 하나까지) */
  D.JOB_TASKS = {
    op: { check: 0.11, lot: 0.13, alarm: 0.09, defect: 0.08, log: 0.07, edu: 0.06, teach: 0.05 },
    eq: { trouble: 0.11, pm: 0.10, preq: 0.09, part: 0.07, vend: 0.07, hist: 0.06, edu: 0.05, teach: 0.05 },
    pe: { split: 0.08, res: 0.10, meet: 0.09, cond: 0.08, rep: 0.08, ana: 0.07, edu: 0.05, teach: 0.05 },
    cs: { call: 0.12, cpm: 0.09, srep: 0.08, hq: 0.07, stock: 0.06, inst: 0.05, edu: 0.05, teach: 0.05 }
  };
  /* 일 카드 제목: [1~6년차, 9년차부터]. 휴대폰에서 줄임표가 안 나게 14자 안쪽 */
  D.TITLES = {
    lot: [['급한 로트 올리기', 'FOUP 내리고 올리기', '대기 로트 순서 확인', '장비 투입 확인', '다음 공정 넘기기'], ['조 로트 배분', '긴급 로트 조율', '야간 투입 계획', '대기 물량 점검']],
    check: [['막 두께 측정', '표면 입자 시험', '시험 웨이퍼 확인', '측정값 기록', '기준 넘은 값 재측정'], ['조 시험 결과 검토', '시험 기준 교육', '재측정 판정', '측정 장비 비교']],
    alarm: [['인터락 정지', '경광 램프 빨강', '반송 멈춤', '압력 경고', '온도 경고'], ['조 알람 기록 검토', '반복 알람 보고', '알람 대응표 고치기', '엔지니어 호출 정리']],
    defect: [['입자 많은 웨이퍼', '긁힌 자국 검사', '가장자리 불량', '얼룩 웨이퍼', '같은 위치 결함'], ['불량 모양 묶기', '반복 결함 보고', '불량 사진 정리', '검사 기준 교육']],
    log: [['교대 일지', '생산 실적 입력', '장비 상태 메모', '보류 로트 기록', '인수인계 표'], ['조 실적 보고', '월간 일지 정리', '실적 숫자 맞추기', '개선 제안 정리']],
    trouble: [['진공 이상', '반송 로봇 멈춤', '압력 흔들림', '에러 코드 반복', '챔버 온도 이상'], ['고질 고장 분석', '두 대 동시 이상', '야간 긴급 호출', '장비 간 편차 이상']],
    pm: [['식각 장비 PM', '챔버 세정', '소모품 교체', '밸브 점검', 'PM 뒤 시험 가동'], ['파트 PM 계획', 'PM 주기 검토', 'PM 표준 고치기', '대규모 PM 일정']],
    preq: [['공정 쪽 확인 요청', '조건 바꾼 뒤 점검', '장비 데이터 요청', '평가 로트 지원', '레시피 반영 확인'], ['공정 팀 정기 회의', '요청 우선순위 정리', '공정 이슈 공동 분석']],
    part: [['부품 재고 확인', '긴급 부품 요청', '대체 부품 검토', '소모품 주문', '부품 반납'], ['부품 예산 검토', '공급처 비교', '재고 기준 정하기']],
    vend: [['장비사 엔지니어 협의', '에러 로그 전달', '방문 일정 잡기', '개조 범위 확인'], ['장비사 정기 회의', '개조 계약 검토', '장비사 교육 요청']],
    hist: [['장비 이력 정리', '고장 기록 쓰기', 'PM 기록 맞추기', '부품 교체 기록'], ['파트 이력 검토', '고장 통계', '이력 양식 고치기']],
    down: [['장비 정지'], ['장비 정지']],
    res: [['어제 결과값 보기', '장비별 산포 비교', '측정값 이상 확인', '불량 데이터 보기', '추세 그래프 보기'], ['팀 결과 검토', '팹 간 차이 보기', '수율 팀 자료 확인']],
    meet: [['연계 공정 회의', '장비 파트 회의', '수율 팀 회의', '목요일 강의', '선배 레시피 설명'], ['공정 표준 회의', '팹 간 회의', '팀 주간 회의']],
    cond: [['조건 변경안 쓰기', '온도 조건 검토', '시간 조건 검토', '가스 비율 검토', '인터락 조건 요청'], ['변경 승인 검토', '세대 전환 조건', '표준 조건 정리']],
    split: [['평가 로트 계획', '조건 나누기', '평가 웨이퍼 요청', '다른 팹 백업 평가'], ['팀 평가 계획', '세대 평가 설계', '평가 우선순위 정리']],
    rep: [['양산 보고', '주간 품질 보고', '개선 사례 정리', '이슈 경과 보고'], ['팀 양산 보고', '월간 품질 회의', '경영 보고 자료']],
    ana: [['분석 의뢰서', '단면 분석 요청', '성분 분석 요청', '분석 결과 받기'], ['분석 우선순위 협의', '분석실 회의']],
    call: [['에러로 멈춘 장비', '반송 이상 호출', '압력 경고 호출', '야간 긴급 호출', '반복 에러 호출'], ['고객사 두 곳 호출', '고질 고장 대응', '고객 불만 대응', '긴급 지원 지휘']],
    cpm: [['고객사 PM', '소모품 교체', '정기 교정', 'PM 뒤 시험 가동'], ['고객 PM 계획', 'PM 범위 협의', '대규모 PM']],
    srep: [['서비스 리포트', '작업 기록 쓰기', '고객 확인 서명', '비용 보고서'], ['팀 리포트 검토', '분기 서비스 보고', '고객 보고 자료']],
    stock: [['공구 재고 확인', '부품 반납 처리', '창고 정리', '긴급 부품 배송'], ['지역 재고 기준', '부품 예산 검토']],
    hq: [['본사 기술 문의', '로그 분석 요청', '매뉴얼 개정 확인', '원격 지원 요청'], ['본사 기술 회의', '현장 사례 보고', '신규 기능 검토']],
    inst: [['신규 장비 반입', '배관 연결 확인', '첫 가동 시험', '설치 검수'], ['설치 일정 총괄', '해외 설치 지원', '설치 팀 배치']],
    edu: [['안전 교육', '장비 기초 교육', '사내 온라인 강의', '화학물질 교육', '비상 대피 훈련'], ['리더 교육', '신규 장비 교육', '안전 강사 교육']],
    teach: [['후배 질문 받기'], ['후배 장비 교육', '신입 현장 교육', '후배 보고서 봐 주기', '사내 강의 준비']]
  };

  /* ---------- 첫 안내 8단계(직군마다 글이 다름, id 는 같음) ---------- */
  D.TUTORIAL_IDS = [
    { id: 'badge', icon: 'room', name: '출입증 받기', btn: '받기' },
    { id: 'gown', icon: 'kid', name: '방진복 입기', btn: '입기' },
    { id: 'desk', icon: 'doc', name: '자리 받기', btn: '앉기' },
    { id: 'tool', icon: 'gear', name: '장비 익히기', btn: '익히기' },
    { id: 'first', icon: 'bolt', name: '첫 일', btn: '해 보기' },
    { id: 'log', icon: 'note', name: '기록하기', btn: '적기' },
    { id: 'safety', icon: 'check', name: '안전 교육', btn: '듣기' },
    { id: 'hand', icon: 'team', name: '인수인계', btn: '넘기기' }
  ];
  D.TUT_BY_JOB = {
    op: {
      badge: ['출입증을 받고 생산 라인 출입 등록을 합니다.', '등록된 사람만 클린룸 문이 열립니다.'],
      gown: ['방진복·두건·덧신을 순서대로 입고 에어샤워를 지납니다.', '사람 몸에서 나오는 먼지가 웨이퍼에 붙지 않게 막습니다.'],
      desk: ['조장이 근무표 판에서 내 이름 자석을 주간조 칸에 붙입니다.', '네 조가 주간·오후·야간·휴무를 돌아가며 맡습니다.'],
      tool: ['담당 장비 앞에서 화면과 경광 램프 색을 익힙니다.', '초록은 정상, 노랑은 확인, 빨강은 멈춤입니다.'],
      first: ['웨이퍼 용기(FOUP)를 장비에 올리고 공정 진행을 지켜봅니다.', '천장 레일로 온 용기를 받아 장비에 넣는 것이 첫 일입니다.'],
      log: ['측정값과 장비 상태를 교대 일지에 적습니다.', '다음 조가 내가 본 것을 그대로 이어 봅니다.'],
      safety: ['인터락이 걸리면 엔지니어를 부르고 기다리는 절차를 배웁니다.', '오퍼레이터가 인터락을 임의로 풀면 안 됩니다.'],
      hand: ['교대 때 보류된 로트와 지켜볼 장비를 다음 조에 넘깁니다.', '교대에서 빠진 말은 다음 조의 시간을 잡아먹습니다.']
    },
    eq: {
      badge: ['출입증과 함께 설비 파트 공구함 열쇠를 받습니다.', '장비 뒤편 서비스 구역은 허가받은 사람만 들어갑니다.'],
      gown: ['방진복을 입고 에어샤워를 지나 장비 뒤편으로 갑니다.', '장비를 열 때도 클린룸 안이라 같은 옷을 입습니다.'],
      desk: ['책상 모니터에 담당 장비 목록과 PM 달력을 띄웁니다.', '어느 장비가 언제 점검을 받아야 하는지 한눈에 봅니다.'],
      tool: ['선배를 따라 담당 식각 장비의 덮개를 열어 봅니다.', '안쪽 밸브와 배관이 어디로 이어지는지 익힙니다.'],
      first: ['선배 옆에서 첫 정기 점검(PM)을 거듭니다.', '정해진 주기마다 부품을 갈고 상태를 재면 큰 고장이 줄어듭니다.'],
      log: ['오늘 바꾼 부품과 잰 값을 장비 이력에 적습니다.', '이력이 있어야 같은 고장을 다음에 빨리 찾습니다.'],
      safety: ['장비를 열기 전 전원과 가스를 잠그는 절차를 배웁니다.', '잠금 표를 걸어 두면 다른 사람이 실수로 켜지 않습니다.'],
      hand: ['당직 전에 오늘 손본 장비와 지켜볼 장비를 넘깁니다.', '밤에 같은 장비가 멈추면 당직자가 이 메모부터 봅니다.']
    },
    pe: {
      badge: ['출입증을 받고 사무동과 클린룸 출입 등록을 합니다.', '공정 엔지니어도 평가 때는 클린룸에 들어갑니다.'],
      gown: ['방진복을 입고 처음으로 담당 공정 장비를 보러 갑니다.', '책상에서 보던 숫자가 어느 장비에서 나오는지 봅니다.'],
      desk: ['책상에 앉아 결과값 화면과 선배 레시피 묶음을 받습니다.', '레시피는 공정을 진행하는 조건들의 묶음입니다.'],
      tool: ['장비별 결과값을 그래프로 띄워 산포를 봅니다.', '같은 조건인데도 장비마다 값이 조금씩 다릅니다.'],
      first: ['선배와 첫 평가 로트 계획을 세웁니다.', '조건을 나눠 넣고 어느 쪽이 나은지 결과로 가립니다.'],
      log: ['평가 계획과 까닭을 기록에 남깁니다.', '결과는 몇 달 뒤에 나와서 그때 왜 그렇게 했는지 기억이 흐려집니다.'],
      safety: ['공정 가스와 화학물질 안전 교육을 듣습니다.', '조건을 바꿀 때 안전 기준도 같이 봐야 합니다.'],
      hand: ['목요일 팀 강의에서 오늘 본 것을 짧게 나눕니다.', '다른 사람이 같은 문제를 처음부터 보지 않게 합니다.']
    },
    cs: {
      badge: ['장비 회사 사원증과 고객사 방문 출입증을 따로 받습니다.', '고객사 팹은 출입 교육을 마쳐야 들어갈 수 있습니다.'],
      gown: ['고객사 탈의실에서 방진복을 입고 에어샤워를 지납니다.', '남의 회사 클린룸이라 그곳 규칙을 그대로 따릅니다.'],
      desk: ['서비스 사무소 노트북에 담당 고객사와 장비 목록을 띄웁니다.', '한 사람이 여러 고객사 장비를 맡습니다.'],
      tool: ['선임을 따라 고객사에 설치된 우리 회사 장비를 봅니다.', '같은 모델이어도 고객사마다 쓰는 방식이 다릅니다.'],
      first: ['선임 옆에서 첫 고객 호출에 나갑니다.', '에러 로그를 읽고 고객 엔지니어에게 상황을 듣습니다.'],
      log: ['한 일과 바꾼 부품을 서비스 리포트에 씁니다.', '고객사는 리포트를 보고 장비를 다시 믿을지 정합니다.'],
      safety: ['고객사 안전 교육과 우리 회사 안전 교육을 함께 듣습니다.', '두 회사의 규칙이 다르면 더 엄한 쪽을 따릅니다.'],
      hand: ['출장 전에 다른 엔지니어에게 진행 중인 호출을 넘깁니다.', '고객은 사람이 바뀌어도 같은 설명을 듣고 싶어 합니다.']
    }
  };
  D.TUTORIAL_DONE = '첫 달을 마쳤습니다.';

  /* ---------- 일터에 놓이는 물건(장면 키) ---------- */
  D.SCENE = [
    { id: 'badge', name: '출입증', step: 'badge' }, { id: 'gown', name: '방진복 사물함', step: 'gown' },
    { id: 'desk', name: '내 자리', step: 'desk' }, { id: 'tool', name: '담당 장비 이름표', step: 'tool' },
    { id: 'first', name: '첫 일', step: 'first' }, { id: 'log', name: '기록 파일철', step: 'log' },
    { id: 'safety', name: '안전 수칙 판', step: 'safety' }, { id: 'hand', name: '인수인계 메모판', step: 'hand' },
    { id: 'cert', name: '교육 수료 액자', when: { edu: 10 } }, { id: 'trophy', name: '개선 사례 상패', when: { imp: 4 } },
    { id: 'letter', name: '감사 카드', when: { flag: 'thanks' } }, { id: 'books', name: '전공 책장', when: { lv: 4 } }
  ];

  /* ---------- 대표 해 ---------- */
  D.STAGES = [
    { id: 'y1', year: 1, short: '1', goal: '혼자 맡을 수 있게 됩니다.', opens: ['안내 8단계', '직군마다 다른 일 카드', '「두 일」 창'] },
    { id: 'y2', year: 2, short: '2', goal: '내 몫의 일을 한 해 동안 버팁니다.', opens: ['「라인이 섰다」 창', '품질 점검'] },
    { id: 'y4', year: 4, short: '4', goal: '같이 일하는 사람들의 신뢰를 얻습니다.', opens: ['사는 곳 고르기', '데이터 공부 카드'] },
    { id: 'y6', year: 6, short: '6', goal: '스스로 세울지 넘길지 정할 만큼 익힙니다.', opens: ['로테이션 제안'] },
    { id: 'y9', year: 9, short: '9', goal: '선임으로 후배를 받고 갈 길을 정합니다.', opens: ['후배', '갈림길'] },
    { id: 'y12', year: 12, short: '12', goal: '고른 길에서 한 해를 버팁니다.', opens: ['길마다 다른 목표'] },
    { id: 'y16', year: 16, short: '16', goal: '조와 파트 전체의 품질을 지킵니다.', opens: ['리더의 창'] },
    { id: 'y20', year: 20, short: '20', goal: '생산 계획과 사람 사이에서 버팁니다.', opens: ['큰 사고가 날 뻔한 날'] },
    { id: 'y25', year: 25, short: '25', goal: '다음 세대에 기록을 넘깁니다.', opens: ['결말'] }
  ];
  /* 건너뛴 해(한 문장, 직군마다) */
  D.SKIPS = [
    { from: 2, to: 4, fx: { skill: 15 }, text: { op: '3년차에는 같은 조에서 야간조를 돌며 담당 장비가 셋으로 늘었습니다.', eq: '3년차에는 혼자 당직을 서며 담당 장비 고장 기록을 다 외웠습니다.', pe: '3년차에는 평가 결과 넷을 받아 처음으로 조건 하나를 양산에 넣었습니다.', cs: '3년차에는 고객사 두 곳을 오가며 설치 출장을 여섯 번 다녀왔습니다.' } },
    { from: 4, to: 6, fx: { skill: 24 }, text: { op: '5년차에는 신입 둘이 조에 들어와 처음으로 인수인계를 맡았습니다.', eq: '5년차에는 신규 장비 셋업에 처음 들어갔습니다.', pe: '5년차에는 다른 팹 백업 평가를 맡아 한 달을 오갔습니다.', cs: '5년차에는 고객사 한 곳을 혼자 맡았습니다.' } },
    { from: 6, to: 9, fx: { skill: 27 }, text: { op: '7~8년차에는 장비 한 구역을 맡아 개선 제안을 냈습니다.', eq: '7~8년차에는 장비 개조 과제를 두 번 맡았습니다.', pe: '7~8년차에는 불량 이슈 원인을 쫓으며 분석실을 자주 오갔습니다.', cs: '7~8년차에는 신규 장비 설치 현장을 혼자 책임졌습니다.' } },
    { from: 9, to: 12, fx: { skill: 24 }, text: { op: '10~11년차에는 후배 셋의 일지를 봐 주며 지냈습니다.', eq: '10~11년차에는 후배 둘의 PM 기록을 봐 주며 지냈습니다.', pe: '10~11년차에는 신제품 세대 양산을 맡아 결과 화면을 밤에도 열었습니다.', cs: '10~11년차에는 고객사 두 곳과 후배 하나를 맡았습니다.' } },
    { from: 12, to: 16, fx: { skill: 36 }, text: { op: '13~15년차에는 고른 길에서 일했습니다. 근무표가 내 손을 거쳐 나갔습니다.', eq: '13~15년차에는 고른 길에서 일했습니다. 파트 표준 문서에 내 이름이 들어갔습니다.', pe: '13~15년차에는 고른 길에서 일했습니다. 팹 간 기준 회의에 자주 불려 갔습니다.', cs: '13~15년차에는 고른 길에서 일했습니다. 고객 교육을 맡는 날이 늘었습니다.' } },
    { from: 16, to: 20, fx: { skill: 33 }, text: { op: '17~19년차에는 조 사람들의 근무와 교육을 맡았습니다.', eq: '17~19년차에는 파트의 PM 계획과 부품 예산을 맡았습니다.', pe: '17~19년차에는 팀 평가 계획을 정하고 결과를 설명했습니다.', cs: '17~19년차에는 지역 서비스 인원과 출장 일정을 짰습니다.' } },
    { from: 20, to: 25, fx: { skill: 40 }, text: { op: '21~24년차에는 새 라인 셋업과 신입 교육을 오갔습니다.', eq: '21~24년차에는 새 팹 장비 셋업 회의에 파트 자료를 들고 다녔습니다.', pe: '21~24년차에는 다음 세대 공정 회의에 팀 자료를 들고 다녔습니다.', cs: '21~24년차에는 새로 생긴 고객사 팹의 설치 일정을 맡았습니다.' } }
  ];

  /* ---------- 반기 카드(2월·8월) ---------- */
  D.CARDS = [
    { id: 'rest', name: '연차 나눠 쓰기', icon: 'rest', cost: -1, from: 1, rest: true, gain: { out: -0.04 }, eff: '한 달에 체력 +4', risk: '자리를 비우는 날이 늘어 생산 평가가 조금 깎입니다' },
    { id: 'gym', name: '운동 습관', icon: 'run', cost: -0.5, from: 1, gain: { skill: 0.05 }, eff: '한 달에 체력 +2', risk: '쉬는 날 아침 두 시간이 사라집니다' },
    { id: 'study', name: '사내 교육 과정', icon: 'cap', cost: 0.3, from: 1, gain: { edu: 0.08, skill: 0.15 }, eff: '교육 이수가 쌓이고 숙련이 조금씩 오름', risk: '퇴근 뒤 온라인 강의를 듣습니다' },
    { id: 'qual', name: '품질 회의 고정', icon: 'check', cost: 0.3, from: 1, gain: { safe: 0.25 }, mod: { rate: { log: 1.15, rep: 1.15, srep: 1.15, hist: 1.15 } }, eff: '한 달에 품질 +1', risk: '기록 일이 15% 늘어납니다' },
    { id: 'crew', name: '동료와 점심 모임', icon: 'team', cost: 0.25, from: 1, gain: { team: 0.25 }, eff: '한 달에 신뢰 +1', risk: '점심시간에 쉬지 못합니다' },
    { id: 'sleep', name: '교대 잠 규칙', icon: 'moon', cost: 0.15, from: 1, job: 'op', mod: { shiftRegen: { night: 1 } }, eff: '야간조 주 회복 +1', risk: '휴무 날에도 잠자는 시각을 지킵니다' },
    { id: 'eng', name: '영어 공부', icon: 'book', cost: 0.3, from: 2, job: 'cs', gain: { eng: 1, skill: 0.1 }, eff: '영어 공부가 쌓임(해외 설치 선발에 들어감)', risk: '출장지 숙소에서도 책을 폅니다' },
    { id: 'imp', name: '개선 과제', icon: 'star', cost: 0.4, from: 2, gain: { imp: 0.06, out: 0.25 }, eff: '개선 제안이 쌓이고 한 달에 생산 +1', risk: '퇴근 전 한 시간을 자료 정리에 씁니다' },
    { id: 'data', name: '데이터 분석 공부', icon: 'chart', cost: 0.4, from: 4, gain: { skill: 0.25, edu: 0.05 }, eff: '한 달에 숙련 +1, 교육 이수 조금', risk: '주말에 강의를 듣습니다' },
    { id: 'mentor', name: '후배 챙기기', icon: 'kid', cost: 0.4, from: 9, gain: { team: 0.25, skill: 0.15 }, mod: { rate: { teach: 1.4 } }, eff: '한 달에 신뢰 +1', risk: '후배 질문이 늘어 가르치는 일이 40% 늘어납니다' }
  ];

  /* ---------- 노하우 ---------- */
  D.KNOWHOW = [
    { id: 'nightSleep', name: '야간 뒤 잠 규칙', icon: 'moon', text: '야간·당직·온콜 주에 체력이 1 더 돌아옵니다.', mod: { shiftRegen: { night: 1, duty: 1, oncall: 1 } } },
    { id: 'logTpl', name: '기록 틀', icon: 'doc', text: '기록 일(일지·이력·보고·리포트)에 드는 체력이 30% 줄어듭니다.', mod: { cost: { log: 0.7, hist: 0.7, rep: 0.7, srep: 0.7 } } },
    { id: 'alarmFirst', name: '알람 먼저', icon: 'bell', text: '급한 일(알람·장비 이상·결과값·고객 호출) 마감이 1주 늘어납니다.', mod: { dueTask: { alarm: 1, trouble: 1, res: 1, call: 1 } } },
    { id: 'checkList', name: '점검표', icon: 'check', text: '점검 일(품질 시험·정기 점검·고객사 점검)에 드는 체력이 25% 줄어듭니다.', mod: { cost: { check: 0.75, pm: 0.75, cpm: 0.75 } } },
    { id: 'askFirst', name: '먼저 묻기', icon: 'team', text: '신뢰가 한 달에 1씩 오릅니다.', mod: { gain: { team: 0.25 } } },
    { id: 'memo', name: '인계 메모', icon: 'note', text: '빨리 처리한 일의 뒤탈이 25% 줄어듭니다.', mod: { risk: 0.75 } },
    { id: 'restWhole', name: '쉬는 주는 통째로', icon: 'sun', text: '쉬는 주(휴무·유연근무)에 체력이 1 더, 상주 주에는 조금 더 돌아옵니다.', mod: { shiftRegen: { rest: 1, flex: 1, site: 0.5 } } },
    { id: 'eduPlan', name: '교육 일정 묶기', icon: 'cap', text: '교육 마감이 1주 늘어납니다.', mod: { dueTask: { edu: 1 } } },
    { id: 'dataEye', name: '그래프 먼저 보기', icon: 'chart', text: '분석 일(불량 검사·결과값·분석 의뢰·본사 문의)에 드는 체력이 25% 줄어듭니다.', mod: { cost: { defect: 0.75, res: 0.75, ana: 0.75, hq: 0.75 } } },
    { id: 'meetShort', name: '회의는 짧게', icon: 'team', text: '협의 일(장비사·연계 공정·공정 요청)에 드는 체력이 25% 줄어듭니다.', mod: { cost: { vend: 0.75, meet: 0.75, preq: 0.75 } } },
    { id: 'partShelf', name: '부품 선반 정리', icon: 'box', text: '부품 일과 로트 운영에 드는 체력이 25% 줄어듭니다.', mod: { cost: { part: 0.75, stock: 0.75, lot: 0.75 } } },
    { id: 'tripBag', name: '출장 가방 꾸리기', icon: 'box', text: '체력이 한 달에 1 더 돌아옵니다.', mod: { regen: 0.25 } }
  ];

  /* 고른 선택이 남기는 지속 효과 */
  D.FLAGS = {
    /* 단계(pack 이 해마다 하나만 켬) */
    st0: { gainMul: { skill: 1.3 }, rate: { edu: 2.2, teach: 0.001 } },
    st1: { gainMul: { skill: 1.05 }, rate: { teach: 0.001 } },
    st2: { cost: { all: 1.2 }, rate: { edu: 0.8 } },
    st3: { cost: { all: 1.35 }, rate: { edu: 0.7, teach: 1.3 } },
    st4: { cost: { all: 1.45 }, rate: { edu: 0.6, teach: 1.5 } },
    /* 다음 주 근무(pack 이 켬) */
    w_night: { rate: { lot: 1.25, alarm: 1.5, trouble: 1.5, call: 1.4, log: 0.7, edu: 0.3, meet: 0.5, vend: 0.5 } },
    w_trip: { rate: { inst: 4.0, call: 0.5, cpm: 0.4, stock: 1.3, srep: 0.7 } },
    w_flex: { rate: { meet: 0.5, rep: 0.7 } },
    /* 안내 뒤 13주는 쉬는 주 회복이 절반(손 뗀 사람에게 덤이 되지 않게) */
    calm: { shiftRegen: { rest: -1.3, flex: -0.6, site: -0.4, day: -0.3 } },
    /* 딜레마가 남기는 것 */
    y_shortCrew: { rate: { lot: 1.15, alarm: 1.1 } },     // o_leadNight: 인원이 모자란 해
    y_planCut: { rate: { lot: 0.85, trouble: 0.9, cond: 0.9, call: 0.9 } }, // x_teamPlan: 계획을 줄인 해
    y_newFab: { regen: -0.25 },                             // x_newFab: 새 팹 셋업에 간 해
    y_abroad: { regen: -0.25 },                            // e_abroad·c_trip: 해외 일
    nightLess: { shiftRegen: { night: 1, duty: 1, oncall: 1 } }, // x_body: 야간·당직을 줄인 뒤
    dayLess: { regen: 0.25 },                               // x_body(공정): 퇴근 시각을 지키는 근무로 바꾼 뒤
    y_fullCheck: { rate: { check: 1.2 } },                  // o_skipCheck: 점검표를 끝까지 지킨 해, 시험 일이 늘어남
    y_holdChange: { rate: { meet: 1.3, rep: 1.2 } }         // p_irreversible: 변경을 보류한 해, 회의·보고가 늘어남
  };

  /* ---------- 올해 목표 ----------
     kind: res | lv | yr(올해 쌓인 기록) | max(올해 기록 n 이하, 해 끝 판정) | debt(미룬 점검 n 이하, 해 끝) | evals(올해 받은 평가 결과) | solo(교육 n건 + 품질 40) | path */
  D.GOALS = {
    y1: { op: { text: '혼자 장비 맡기: 교육 3건(품질 40 이상)', kind: 'solo', target: 3 }, eq: { text: 'PM 혼자 맡기: 교육 3건(품질 40 이상)', kind: 'solo', target: 3 },
      pe: { text: '공정 단계 맡기: 교육 3건(품질 40 이상)', kind: 'solo', target: 3 }, cs: { text: '혼자 현장 나가기: 교육 3건(품질 40 이상)', kind: 'solo', target: 3 } },
    y2: { op: { text: '품질 시험 4건', kind: 'yr', id: 'chk', target: 4 }, eq: { text: '미룬 정기 점검 1건 이하로 한 해', kind: 'debt', max: 1, target: 1 },
      pe: { text: '평가 결과 2건 받기', kind: 'evals', target: 2 }, cs: { text: '고객 다운타임 12시간 이하로 한 해', kind: 'max', id: 'down', max: 12, target: 1 } },
    y4: { op: { text: '{team} 78', kind: 'res', id: 'team', target: 78 }, eq: { text: '{team} 82', kind: 'res', id: 'team', target: 82 }, pe: { text: '{team} 80', kind: 'res', id: 'team', target: 80 }, cs: { text: '{team} 84', kind: 'res', id: 'team', target: 84 } },
    y6: { all: { text: '숙련 4단계', kind: 'lv', target: 4 } },
    y9: { op: { text: '개선 제안 3건', kind: 'cnt', id: 'imp', target: 3 }, eq: { text: '장비 정지 1건 이하로 한 해', kind: 'max', id: 'downs', max: 1, target: 1 },
      pe: { text: '품질 82', kind: 'res', id: 'safe', target: 82 }, cs: { text: '고객 신뢰 90', kind: 'res', id: 'team', target: 90 } },
    y12: { deep: { text: '숙련 5단계', kind: 'lv', target: 5 }, lead: { text: '{team} 86', kind: 'res', id: 'team', target: 86 }, move: { text: '올해 교육 3건', kind: 'yr', id: 'edu', target: 3 } },
    y16: { op: { text: '품질 76', kind: 'res', id: 'safe', target: 76 }, eq: { text: '품질 76', kind: 'res', id: 'safe', target: 76 }, pe: { text: '품질 78', kind: 'res', id: 'safe', target: 78 }, cs: { text: '품질 72', kind: 'res', id: 'safe', target: 72 } },
    y20: { op: { text: '{out} 65', kind: 'res', id: 'out', target: 65 }, eq: { text: '{out} 71', kind: 'res', id: 'out', target: 71 }, pe: { text: '평가 결과 4건 받기', kind: 'evals', target: 4 }, cs: { text: '{out} 68', kind: 'res', id: 'out', target: 68 } },
    y25: { op: { text: '{team} 85', kind: 'res', id: 'team', target: 85 }, eq: { text: '{team} 88', kind: 'res', id: 'team', target: 88 }, pe: { text: '{team} 85', kind: 'res', id: 'team', target: 85 }, cs: { text: '{team} 90', kind: 'res', id: 'team', target: 90 } }
  };

  /* v28: 새 판(S.gv 2) 목표. 고르는 창이 가르는 품질·신뢰·숙련으로 바꾼 해만 적고, 나머지 해(1·12년차)는 D.GOALS. 정책 8 × 100판으로 맞춤 */
  D.GOALS2 = {
    y2: { op: { text: '품질 68', kind: 'res', id: 'safe', target: 68 }, eq: { text: '품질 66', kind: 'res', id: 'safe', target: 66 }, pe: { text: '품질 68', kind: 'res', id: 'safe', target: 68 }, cs: { text: '품질 63', kind: 'res', id: 'safe', target: 63 } },
    y4: { op: { text: '숙련 176', kind: 'res', id: 'skill', target: 176 }, eq: { text: '숙련 176', kind: 'res', id: 'skill', target: 176 }, pe: { text: '숙련 170', kind: 'res', id: 'skill', target: 170 }, cs: { text: '숙련 184', kind: 'res', id: 'skill', target: 184 } },
    y6: { op: { text: '품질 89', kind: 'res', id: 'safe', target: 89 }, eq: { text: '품질 79', kind: 'res', id: 'safe', target: 79 }, pe: { text: '품질 84', kind: 'res', id: 'safe', target: 84 }, cs: { text: '품질 70', kind: 'res', id: 'safe', target: 70 } },
    y9: { op: { text: '숙련 351', kind: 'res', id: 'skill', target: 351 }, eq: { text: '숙련 364', kind: 'res', id: 'skill', target: 364 }, pe: { text: '숙련 375', kind: 'res', id: 'skill', target: 375 }, cs: { text: '숙련 373', kind: 'res', id: 'skill', target: 373 } },
    y16: { op: { text: '품질 80', kind: 'res', id: 'safe', target: 80 }, eq: { text: '품질 78', kind: 'res', id: 'safe', target: 78 }, pe: { text: '품질 83', kind: 'res', id: 'safe', target: 83 }, cs: { text: '품질 73', kind: 'res', id: 'safe', target: 73 } },
    y20: { op: { text: '숙련 684', kind: 'res', id: 'skill', target: 684 }, eq: { text: '숙련 740', kind: 'res', id: 'skill', target: 740 }, pe: { text: '숙련 739', kind: 'res', id: 'skill', target: 739 }, cs: { text: '숙련 752', kind: 'res', id: 'skill', target: 752 } },
    y25: { op: { text: '품질 77', kind: 'res', id: 'safe', target: 77 }, eq: { text: '{team} 86', kind: 'res', id: 'team', target: 86 }, pe: { text: '품질 76', kind: 'res', id: 'safe', target: 76 }, cs: { text: '품질 67', kind: 'res', id: 'safe', target: 67 } }
  };

  /* v23: 체력을 아끼는 선택(지금 체력 +1 이상)은 그해 목표 수치를 조금 내려놓는다(6년차 목표는 숙련 단계라 숙련 −8). 대표 해 id: 수치(직군마다면 객체). pack 이 딜레마·이야기 선택지 fx 에 더함 */
  D.GOAL_REST = { amt: -3, y4: 'team', y6: { k: 'skill', amt: -8 }, y9: { pe: 'safe', cs: 'team' }, y16: 'safe', y20: 'out', y25: 'team' };
  /* v36: 새 판(S.gv)의 목표(D.GOALS2)에 맞춘 것. 옛 저장본은 위 D.GOAL_REST. 숙련 목표 해는 숙련 −5, 품질·신뢰 해는 −3 */
  D.GOAL_REST2 = { amt: -3, y2: 'safe', y4: { k: 'skill', amt: -5 }, y6: 'safe', y9: { k: 'skill', amt: -5 }, y16: 'safe', y20: { k: 'skill', amt: -5 }, y25: { op: 'safe', eq: 'team', pe: 'safe', cs: 'safe' } };

  /* ---------- 9년차 갈림길(6월) ---------- */
  D.FORK = {
    year: 9, week: 18,
    paths: [
      { id: 'deep', icon: 'star', names: { op: '현장 숙련의 길', eq: '장비 전문가의 길', pe: '공정 기술의 길', cs: '설치 전문의 길' },
        gain: { op: '장비 한 구역을 오래 맡아 명장 후보를 바라봅니다.', eq: '한 장비군을 깊게 팝니다. 이상 징후를 먼저 알아챕니다.', pe: '조건을 깊게 파서 공정 기술 리더를 바라봅니다.', cs: '설치 전문으로 해외 설치 현장을 많이 다닙니다.' },
        eff: '숙련 쌓임 +25%', risk: '손이 가는 일이 줄지 않고, 회복이 한 달에 1 줄어듭니다',
        need: { text: '숙련 4단계', lv: 4 }, mod: { gainMul: { skill: 1.25 }, regen: -0.25 } },
      { id: 'lead', icon: 'team', names: { op: '조를 이끄는 길', eq: '파트를 이끄는 길', pe: '팀을 이끄는 길', cs: '지역 서비스를 이끄는 길' },
        gain: { op: '조장 쪽으로 갑니다. 근무표와 조원의 일을 맡습니다.', eq: '파트장 쪽으로 갑니다. PM 계획과 사람을 맡습니다.', pe: '팀 리더 쪽으로 갑니다. 평가 계획과 사람을 맡습니다.', cs: '지역 서비스 책임 쪽으로 갑니다. 출장 일정과 사람을 맡습니다.' },
        eff: '신뢰 15% 더 오름', risk: '숙련이 덜 쌓이고 사람 사이 일이 늘어납니다',
        need: { text: '신뢰 60', team: 60 }, mod: { gainMul: { team: 1.15, skill: 0.85 } } },
      { id: 'move', icon: 'door', names: { op: '설비 쪽으로 옮기는 길', eq: '공정 쪽으로 옮기는 길', pe: '설비 쪽으로 옮기는 길', cs: '고객사로 옮기는 길' },
        gain: { op: '장비를 고치는 직무로 옮깁니다.', eq: '공정 파트로 옮깁니다.', pe: '장비 파트로 옮깁니다.', cs: '고객사 설비 엔지니어로 이직합니다.' },
        eff: '일 카드가 바뀜, 두 쪽을 아는 사람이 됨', risk: '첫해 교육이 많고 새 일에서 숙련이 느립니다',
        need: { text: '교육 이수 8건', edu: 8 }, mod: { gainMul: { skill: 1.1 }, regen: -0.1 } }
    ]
  };

  /* ---------- 성향(결말 앞말) ---------- */
  D.LEAN = {
    row: '올해 고른 쪽', evenBelow: 0.42,
    safe: { name: '멈추고 확인', pre: '멈출 줄 아는', line: '어려운 자리에서 라인을 세우고 확인하는 쪽을 골랐습니다.' },
    line: { name: '생산·일정', pre: '일정을 지켜 낸', line: '어려운 자리에서 생산과 일정을 먼저 지켰습니다.' },
    team: { name: '동료', pre: '동료를 먼저 챙긴', line: '어려운 자리에서 같이 일하는 사람을 먼저 챙겼습니다.' },
    learn: { name: '파고들기', pre: '끝까지 파고든', line: '어려운 자리에서 원인을 끝까지 찾는 쪽을 골랐습니다.' },
    self: { name: '내 몸과 생활', pre: '자기 삶을 지킨', line: '어려운 자리에서 내 몸과 생활을 먼저 챙겼습니다.' },
    even: { name: '두루', pre: '', line: '' }
  };
  /* v18: 앞말과 칭호가 부딪치는 조합은 앞말을 빼거나 바꾼다(멈출 줄 아는 · 사고 조사 뒤…, 자기 삶을 지킨 · 몸을 먼저 챙긴…) */
  D.LEAN.fix = {};
  ['팹 오퍼레이터', '설비 엔지니어', '공정 엔지니어', 'CS 엔지니어'].forEach(function (j) {
    D.LEAN.fix['safe|사고 조사 뒤 현장을 떠난 ' + j] = '';
    for (var y = 1; y <= 25; y++) D.LEAN.fix['self|' + y + '년차에 몸을 먼저 챙긴 ' + j] = '';
  });

  /* ---------- 바닥에 닿으면 오는 면담(한 해에 한 번씩) ---------- */
  D.LOW = [
    { res: 'out', below: 25, title: '생산 회의', titleBy: { eq: '가동 회의', cs: '실적 회의' },
      textsBy: { eq: ['가동 회의에서 우리 파트 장비 가동률이 맨 아래 줄에 있습니다. 회의 뒤 남으라는 말을 들었습니다.', '월간 회의에서 장비가 선 시간을 한 줄씩 설명하라고 합니다.', '윗선이 이번 분기 가동률을 두고 따로 시간을 잡았습니다.'], cs: ['실적 회의에서 내 고객사 숫자가 맨 아래 줄에 있습니다. 회의 뒤 남으라는 말을 들었습니다.', '월간 회의에서 목표에 못 미친 까닭을 한 줄씩 설명하라고 합니다.', '서비스팀장이 이번 분기 실적을 두고 따로 시간을 잡았습니다.'] },
      texts: ['생산 회의에서 우리 쪽 숫자가 맨 아래 줄에 있습니다. 회의 뒤 남으라는 말을 들었습니다.', '월간 회의에서 목표에 못 미친 까닭을 한 줄씩 설명하라고 합니다.', '윗선이 이번 분기 숫자를 두고 따로 시간을 잡았습니다.'],
      choices: [{ label: '쉬는 날을 반납해 밀린 일을 메운다', fx: { hp: -8, out: 14 }, lean: 'line' }, { label: '까닭을 정리해 계획을 다시 세운다', fx: { out: 8, team: -3 }, lean: 'safe' }] },
    { res: 'safe', below: 25, title: '품질 면담',
      texts: ['품질 담당이 이번 달 보류된 로트 목록을 펼쳐 놓고 내 이름이 있는 줄을 짚습니다.', '고객 품질 회의에 우리 쪽 이슈가 셋 올라갔습니다.', '품질 점검에서 같은 지적이 두 해 이어졌다며 면담이 잡혔습니다.'],
      textsBy: { cs: ['고객사 품질 담당이 이번 달 우리 장비 때문에 보류된 로트 목록을 보냈습니다.', '고객 품질 회의에 우리 쪽 이슈가 셋 올라갔습니다.', '서비스 품질 점검에서 같은 지적이 두 해 이어졌다며 면담이 잡혔습니다.'] },
      choices: [{ label: '지적된 항목을 휴무에 다시 본다', fx: { hp: -8, safe: 14 }, lean: 'safe' }, { label: '생산을 줄여 확인 시간을 만든다', fx: { safe: 9, out: -4 }, lean: 'learn' }] },
    { res: 'team', below: 25, title: '동료 면담',
      texts: ['동료 셋이 이번 달 근무를 바꿔 줄 수 없다고 했습니다.', '회의에서 내 의견에만 아무도 답하지 않았습니다.', '후배 둘이 다른 선임에게 먼저 묻습니다.'],
      choices: [{ label: '쉬는 날 하루를 동료 일을 메우는 데 쓴다', fx: { hp: -7, team: 14 }, lean: 'team' }, { label: '회의에서 먼저 사과한다', fx: { team: 9, out: -3 }, lean: 'self' }] }
  ];

  /* ---------- 한 해 정리에 뜨는 한 줄. y: [첫 연차, 끝 연차], j: 직군(없으면 모두) ---------- */
  D.LETTERS = {
    team: {
      high: [{ t: '너랑 같은 조면 야간이 덜 길다. (한 선배)', y: [1, 4], j: 'op' }, { t: '네가 손본 장비는 밤에 안 서더라. (한 선배)', y: [1, 6], j: 'eq' },
        { t: '평가 계획서는 네 것부터 읽는다. (한 선배)', y: [1, 6], j: 'pe' }, { t: '다음 호출도 그분이 와 주세요. (고객사 엔지니어)', y: [1, 12], j: 'cs' },
        { t: '선배님 메모 보고 처음으로 인계가 안 꼬였습니다. (후배 진)', y: [9, 25] }, { t: '이번 달 근무표는 불만이 없었습니다. (팀원 한 명)', y: [12, 25], j: ['op', 'eq', 'cs'] }],
      mid: [{ t: '보고는 좋은데 말이 길다. 한 줄로 줄여 봐. (한 선배)', y: [2, 9] }, { t: '회의 끝나고 질문 받아 주셔서 고맙습니다. (팀원)', y: [12, 25] }],
      low: [{ t: '요즘 다들 말을 아낀다. 한번 들어 봐. (한 선배)', y: [2, 12] }, { t: '요즘 선배님한테 묻기가 어렵다는 말이 있습니다. (후배 진)', y: [9, 25] }]
    },
    safe: {
      high: [{ t: '네가 세운 날 덕에 큰 불량을 하나 막았다. (품질 담당)', y: [2, 25], j: ['op', 'eq', 'pe'] }, { t: '측정값 기록이 깨끗해서 점검이 짧았습니다. (품질 담당)', y: [1, 12], j: ['op', 'eq', 'pe'] },
        { t: '하루 더 세워 찾은 원인 덕에 같은 고장이 줄었습니다. (고객사 품질 담당)', y: [2, 25], j: 'cs' }, { t: '서비스 기록이 깨끗해서 고객 감사가 짧았습니다. (고객사 품질 담당)', y: [1, 12], j: 'cs' }],
      mid: [{ t: '확인은 좋은데 기록이 한 줄씩 짧다. (품질 담당)', y: [1, 25] }],
      low: [{ t: '다음 점검 전에 나랑 한번 보자. (품질 담당)', y: [2, 25] }, { t: '요즘 보류 목록에 너희 쪽이 자주 보인다. (품질 담당)', y: [4, 25], j: ['op', 'eq', 'pe'] },
        { t: '요즘 고객사 불만 목록에 우리 장비가 자주 올라온다. (서비스팀장)', y: [4, 25], j: 'cs' }]
    },
    out: {
      high: [{ t: '이번 분기 숫자는 너희 쪽이 끌었다. (윗선)', y: [4, 25] }, { t: '목표 맞춘 달이 이어지네. (한 선배)', y: [1, 9] }],
      mid: [{ t: '숫자 설명을 한 줄만 더 써라. (윗선)', y: [2, 25] }],
      low: [{ t: '이번 달 목표는 어떻게 맞출 거야. (윗선)', y: [2, 25] }]
    }
  };
  D.LETTER_TAGS = {
    tired: [{ t: '얼굴이 많이 상했다. 끝나면 바로 자. (한 선배)', y: [1, 6] }, { t: '어제 교육 때 조시던데 괜찮아요? (동기 서)', y: [1, 6] },
      { t: '검진 날짜는 잡았어? 미루지 마. (한 선배)', y: [9, 25] }],
    late: [{ t: '처음 방진복 입던 날 이야기를 신입들한테 해 줬어. (한 선배)', y: [16, 20], j: 'op' }, { t: '저도 이제 신입을 받습니다. 선배님 생각이 납니다. (후배 진)', y: [16, 25] }],
    pass: [{ t: '그때 넘긴 건 기록에 남았다. 다음엔 나한테 먼저 말해. (한 선배)', y: [2, 25] }]
  };

  /* ---------- 결말 ----------
     칭호: 직군 이름이 {job} 자리에 들어감. 성향 앞말은 엔진이 앞에 붙임 */
  D.ENDT = {
    master: { op: '현장 명장 후보', eq: '장비 전문가', pe: '공정 기술 리더', cs: '설치 책임 엔지니어' },
    lead: { op: '3라인 조장', eq: '설비 파트장', pe: '식각 공정 팀장', cs: '지역 서비스 책임' },
    move: '{job0}에서 {job}{으로} 옮긴 사람', stay: '오래 남은 {job}',
    quit: '{y}년차에 회사를 옮긴 {job}', accident: '사고 조사 뒤 현장을 떠난 {job}', burn: '{y}년차에 몸을 먼저 챙긴 {job}'
  };
  D.END = {
    master: { op: '25년차에 3라인에서 장비 한 구역을 맡고 있습니다. 명장 후보 명단에 이름이 올랐습니다. 처음 방진복을 입던 날 순서를 지금도 신입에게 그대로 가르칩니다.',
      eq: '25년차에 한 장비군을 맡은 전문가가 되었습니다. 소리만 듣고 세울 장비를 고르는 날이 많아졌습니다. 처음 손으로 쓴 장비 이력은 아직 책상 서랍에 있습니다.',
      pe: '25년차에 공정 기술을 책임지는 자리에 있습니다. 결과가 몇 달 뒤에 나오는 일을 기다리는 법을 신입에게 먼저 가르칩니다.',
      cs: '25년차에 설치 책임 엔지니어로 여러 나라 고객사 팹을 다녔습니다. 처음 설치한 장비의 고객사에서 아직도 연락이 옵니다.' },
    lead: { op: '3라인 조장으로 25년차를 마쳤습니다. 근무표 판의 이름 자석을 마지막으로 정리했습니다.',
      eq: '설비 파트장으로 25년차를 마쳤습니다. 파트의 PM 달력은 후배가 이어받았습니다.',
      pe: '식각 공정 팀장으로 25년차를 마쳤습니다. 팀 평가 기록 묶음을 다음 팀장에게 넘겼습니다.',
      cs: '지역 서비스 책임으로 25년차를 마쳤습니다. 출장 일정표는 후배가 이어받았습니다.' },
    move: '9년차에 {job0}에서 {job}{으로} 옮겼습니다. 두 쪽 말을 다 아는 사람이라 회의 때 자주 불려 갔습니다.',
    stay: '{job}{으로} 25년차를 마쳤습니다. 같은 자리에서 오래 일한 사람에게 신입들이 먼저 길을 묻습니다.',
    quit: { op: '{y}년차에 다른 회사로 옮겼습니다. 마지막 날 출입증을 반납하고 탈의실 사물함을 비웠습니다.', eq: '{y}년차에 다른 회사로 옮겼습니다. 마지막 날 담당 장비 이력을 후배에게 넘겼습니다.',
      pe: '{y}년차에 다른 회사로 옮겼습니다. 마지막 날 진행 중인 평가 목록을 팀에 넘겼습니다.', cs: '{y}년차에 다른 회사로 옮겼습니다. 마지막 날 고객사 출입증과 공구 가방을 반납했습니다.' },
    accident: '넘긴 일 {n}건이 품질 점검에서 드러난 뒤 현장을 떠났습니다. 사고 조사 보고서에 내 이름이 남았습니다.',
    burn: { op: '{y}년차에 휴직하고 일을 바꾸기로 했습니다. 교대 근무 없이 밤에 잠을 자는 날이 늘었습니다.', eq: '{y}년차에 휴직하고 일을 바꾸기로 했습니다. 당직 호출 없이 밤에 잠을 자는 날이 늘었습니다.',
      pe: '{y}년차에 휴직하고 일을 바꾸기로 했습니다. 퇴근 뒤 결과 화면을 열지 않는 날이 늘었습니다.', cs: '{y}년차에 휴직하고 일을 바꾸기로 했습니다. 온콜과 출장 없이 집에서 자는 날이 늘었습니다.' },
    lastStop: '마지막 해 분기 마감 주에도 흔들리는 장비를 세웠습니다.',
    stopN: '내가 세우자고 한 날은 모두 {n}번이었습니다.', stop0: '내가 먼저 세우자고 한 날은 없었습니다.',
    passN: '다음으로 넘긴 일은 {n}건이었습니다.',
    rest1: '한 반기는 휴직하고 치료를 받았습니다.', restN: '{n}번 휴직하고 치료를 받았습니다.'
  };

  /* ---------- 용어 도감 ---------- */
  D.TERMS = [
    { id: 'fab', name: '팹', match: ['FAB', 'Fab'], text: '반도체를 만드는 공장 시설입니다.' },
    { id: 'clean', name: '클린룸', text: '바깥보다 먼지를 훨씬 적게 유지하는 생산 라인 안쪽 공간입니다.' },
    { id: 'gown', name: '방진복', text: '먼지가 나가지 않게 막고 정전기를 막는 클린룸 작업복입니다.' },
    { id: 'shower', name: '에어샤워', text: '클린룸에 들어가기 전 방진복에 붙은 먼지를 바람으로 털어 내는 곳입니다.' },
    { id: 'foup', name: 'FOUP', text: '웨이퍼를 담아 옮기는 전용 용기입니다.' },
    { id: 'oht', name: 'OHT', text: '천장 레일을 따라 웨이퍼 용기를 장비로 옮기는 장치입니다.' },
    { id: 'interlock', name: '인터락', match: ['인터록'], text: '장비가 정상 상태를 벗어나면 멈추게 하는 장치입니다. 작업자 안전을 지키는 인터락은 정한 절차에 따라 엔지니어가 풀고, 공정 기준을 못 맞추면 멈추는 인터락은 불량이 다음 단계로 가는 것을 막습니다.' },
    { id: 'yield', name: '수율', text: '만든 제품 가운데 정상 제품의 비율입니다.' },
    { id: 'recipe', name: '레시피', text: '공정을 진행하는 조건들의 묶음입니다.' },
    { id: 'pm', name: 'PM', match: ['정기 점검'], text: '장비를 정해진 주기마다 점검하고 관리하는 일입니다. 고장이 나기 전에 막는 정비입니다.' },
    { id: 'trouble', name: '트러블슈팅', text: '장비에 문제가 생겼을 때 원인을 빨리 찾아 고치는 일입니다.' },
    { id: 'setup', name: '셋업', text: '장비를 설치하거나 생산에 맞게 준비하는 일입니다.' },
    { id: 'spread', name: '산포', text: '공정 결과가 흩어진 정도입니다. 같은 조건에서도 장비나 웨이퍼마다 값이 조금씩 다릅니다.' },
    { id: 'defect', name: '결함', match: ['불량 요인'], text: '웨이퍼 위에서 불량을 만드는 원인 요소입니다.' },
    { id: 'split', name: 'Split 평가', match: ['평가 로트'], text: '조건을 나눠 여러 연계 공정을 함께 검증하는 평가입니다.' },
    { id: 'backup', name: '백업 평가', text: '다른 팹에서 대신 진행하는 평가입니다.' },
    { id: 'fabout', name: 'FAB Out', text: '웨이퍼가 모든 공정을 마치고 팹을 떠나는 때입니다. 웨이퍼를 넣고 이때까지 몇 달이 걸리기도 합니다.' },
    { id: 'chamber', name: '챔버', text: '공정이 진행되는 장비 안쪽 공간입니다. 공정 중에는 안을 직접 볼 수 없습니다.' },
    { id: 'wip', name: 'WIP', match: ['대기 물량'], text: '공정 중이거나 공정 사이에서 기다리는 반제품 물량입니다.' },
    { id: 'sop', name: 'SOP', match: ['표준 문서'], text: '표준 업무 절차입니다.' },
    { id: 'shift', name: '4조 3교대', match: ['교대'], text: '네 조가 주간·오후·야간을 나눠 맡고 한 조는 쉬는 근무 방식입니다. 반도체 생산직 채용 공고에 이 근무가 적혀 있습니다.' },
    { id: 'cs', name: 'CS 엔지니어', match: ['필드서비스', '서비스 리포트'], text: '장비 회사 소속으로 고객사에 장비를 설치하고 고치는 엔지니어입니다. 설치를 맡는 팀과 설치 뒤를 맡는 필드서비스 팀이 나뉘기도 합니다.' },
    { id: 'oncall', name: '온콜', text: '근무 시간 밖에도 호출을 받으면 대응하도록 대기하는 것입니다.' },
    { id: 'tttm', name: 'TTTM', match: ['장비 간 편차'], text: '여러 장비의 성능을 같게 맞추는 관리입니다.' },
    { id: 'rotation', name: '로테이션', text: '일정 기간 다른 파트나 직무로 옮겨 일해 보는 것입니다. 공정 파트와 장비 파트를 오가는 사례가 소개되어 있습니다.' },
    { id: 'apc', name: 'APC', text: '데이터를 보고 공정 조건을 자동으로 조정하는 프로그램입니다.' }
  ];

  /* ---------- 제도 도감 (확인된 것만, 출처 종류를 밝힘) ---------- */
  D.BOOK = [
    { id: 'fab', src: '공식', title: '팹과 클린룸', body: '반도체는 팹이라 부르는 공장 안의 클린룸에서 만듭니다. 클린룸은 공기 속 먼지 수로 깨끗한 정도를 관리합니다. 들어가는 사람은 방진복을 입고 에어샤워를 지납니다. 웨이퍼는 FOUP이라는 용기에 담겨 천장 레일의 OHT로 장비 사이를 옮겨 다닙니다.' },
    { id: 'shift', src: '보도', title: '4조 3교대', body: '반도체 생산직 채용 공고에는 4조 3교대 근무와 방진복 착용 가능 여부가 조건으로 적혀 있습니다. 이 게임은 네 주를 주간조·오후조·야간조·휴무로 단순하게 줄였습니다. 실제 순환 순서와 시간표는 회사와 부서마다 다릅니다.' },
    { id: 'hire', src: '보도', title: '채용의 변화', body: '2026년 보도에 따르면 한 반도체 회사는 생산직 채용에서 학력 제한을 없앴고, 엔지니어 신입 수시채용도 학력과 관계없이 지원받았습니다. 서류 양식에 AI 활용 역량을 묻는 칸이 들어가고 반나절 심층 면접을 도입했다는 보도도 있습니다.' },
    { id: 'interlock', src: '공식', title: '인터락', body: '인터락은 장비가 정상 상태를 벗어나면 멈추게 하는 장치입니다. 작업자를 지키는 인터락은 작업자가 임의로 풀 수 없고 정한 절차에 따라 엔지니어가 복구합니다. 공정 기준을 못 맞추면 장비를 멈춰 불량이 다음 단계로 가지 않게 하는 인터락도 있습니다.' },
    { id: 'eq', src: '공식', title: '설비 엔지니어의 일', body: '설비 엔지니어는 장비를 셋업하고 정기 유지관리(PM)를 하며, 이상이 생기면 원인을 찾아 고칩니다. 부품 수급과 장비 회사 엔지니어와의 협의도 맡습니다. 회사 소개 글에서 엔지니어들은 일의 우선순위를 정하는 것이 가장 어렵다고 말합니다. 설비가 24시간 돌아서 교대 근무를 하는 팀도 있습니다.' },
    { id: 'pe', src: '공식', title: '공정 엔지니어의 일', body: '공정 엔지니어는 공정 조건을 맞추고 결과값과 불량 데이터를 보며 산포를 줄입니다. 조건을 나눈 평가는 웨이퍼를 넣고 FAB Out까지 몇 달이 걸려 결과를 늦게 압니다. 공정 파트와 장비 파트를 오가는 로테이션을 소개한 회사 글이 있습니다.' },
    { id: 'cs', src: '공식', title: '장비 회사 CS 엔지니어', body: '한 장비 회사의 2026년 한국 채용 공고는 장비 설치, 고객과 소통하며 결함 해결, 예방 정비, 디지털 도구를 쓴 트러블슈팅을 일로 적었습니다. 설치팀과 필드서비스팀이 나뉘고, 출장 비율은 설치팀이 더 높게 적혀 있습니다. 영어 의사소통과 영어 시험이 전형에 들어 있습니다.' },
    { id: 'master', src: '공식', title: '기술명장', body: '한 반도체 회사는 오래 현장에서 일한 사람 가운데 기술명장을 뽑습니다. 소개 글에 나온 사례는 현장에서 약 15년 일한 뒤 사무실로 옮겼고, 입사 24년 차에 명장이 되었습니다. 명장은 어려운 문제 해결, 자기 개발, 후배 양성을 과제로 받습니다.' },
    { id: 'secret', src: '일반', title: '기술 정보와 책임', body: '반도체 회사는 공정 조건과 장비 설정 같은 기술 정보를 회사 밖으로 가져가지 못하게 규정으로 막습니다. 회사를 옮길 때도 이 의무는 남습니다. 의심되는 일을 보면 회사의 보안 담당에게 알리는 절차가 있습니다.' }
  ];

  root.SEMI_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
