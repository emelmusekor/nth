/* N년차 · 첫 투고(직장 병행 연구자) · 게임 문구와 숫자는 모두 이 파일에서 고칩니다.
 *
 * 전역 이름: FP_RESEARCHER (교사 파일은 FP_DATA)
 *
 * 교사 파일과 다른 키
 *  - 자원 이름: hp 체력, rs 연구력(교사의 skill), job 본업 신뢰(kid), adv 지도교수 신뢰(par)
 *    따로 쌓이는 기록: pub 게재 논문 편수, ms 원고 진도(카드 gain 에서만 씀), degree 학위 단계
 *  - D.STAGES        대표 해 10개(교사의 "년차" 대신). 딜레마·연차 사건은 year 대신 stage(id)와 week 로 건 다
 *  - D.PLANS         해마다 초 "올해 논문 계획"(교사의 D.GRADES 자리)
 *  - D.ADVISOR_ASKS  해마다 초 "지도교수가 권하는 일"(교사의 D.DUTIES 자리)
 *  - D.EVENTS        연차 사건(종합시험·수료·연구계획서·학위논문 심사·학위 수여, 교사의 D.QUAL 자리)
 *  - D.CROSSROAD     학위 뒤 5년 갈림길 4개와 마지막 해 사건, 결말(교사에는 없음)
 *  - D.YEARSKIP      해와 해 사이 "세월" 요약 문구
 *  - D.JUDGE         심사 판정 문구(투고 결과 한 번 열릴 때 쓰는 말)
 *  - D.LETTERS       아이의 편지 대신 심사자의 한 줄·지도교수의 한 마디·동료의 한 마디
 *  - D.PROMO, D.SCHOOLS, D.BONUS_GRADE, D.GRADES, D.DUTIES 는 없음
 *  - 카드에 course:true(과정 중에만), needStage(해당 단계부터 열림)
 *  - 딜레마 선택지에 pub 가 쓰일 수 있음(게재 편수 증감), out 갈래의 flag 로 철회·조사 같은 기록을 남김
 *
 * 방에 놓일 물건(scene 키, 이름)
 *  안내 8단계 순서대로
 *   books     책 더미            (주제 잡기)
 *   lamp      스탠드             (선행연구 읽기)
 *   laptop    노트북             (연구 설계)
 *   postit    포스트잇 벽        (자료 모으기)
 *   stats     통계 화면          (분석)
 *   ms        원고 뭉치          (원고 쓰기)
 *   mail      메일 화면          (투고)
 *   review    빨간 줄 그어진 심사서 (심사 답변)
 *  성장하며 늘어나는 것(D.ROOM_GROW)
 *   shelf 책장(차오름), badge 학회 명찰, poster 학회 포스터, offprints 별쇄본 더미,
 *   whiteboard 연구 모임 화이트보드, thermos 보온병과 머그컵, plant 화분(쉼), calendar 학기 달력,
 *   diploma 학위기 액자, nameplate 명패(갈림길 뒤)
 */
(function (root) {
  var D = {};

  /* ---------- 화면 문구 ---------- */
  D.T = {
    title: '첫 투고',
    sub: '직장을 다니며 연구하는 사람',
    question: '3월 2일, 퇴근 뒤 첫 수업에 앉았습니다. 낮의 일과 밤의 논문을 함께 끌고 갈 수 있을까요?',
    start: '시작하기',
    cont: '이어 하기',
    records: '지난 기록',
    noRecord: '',
    year: '년차',
    termNews: '용어 도감',
    hp: '체력', rs: '연구력', job: '본업 신뢰', adv: '지도교수 신뢰', pub: '게재 논문', degree: '학위 단계',
    speedPause: 'Ⅱ',
    nav: { room: '연구실', tasks: '할 일', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    taskGood: '제대로', taskQuick: '빨리',
    weeksLeft: '주 남음', overdue: '마감 지남',
    semHead: '퇴근 뒤 남는 힘을 어디에 쓸까요',
    semBody: '이번 학기에 할 일을 고릅니다. 많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다',
    semCost: '이번 학기 주마다 체력',
    semOverlap: '겹침',
    semNow: '이번 학기',
    semNone: '고른 것 없음',
    firstSemHead: '첫 학기를 마쳤습니다',
    firstSemBody: '논문 한 편의 여덟 단계를 한 바퀴 돌았습니다. 여름방학 동안 체력이 조금 돌아옵니다. 본업은 계속됩니다.',
    ok: '계속',
    next: '다음',
    vacation: '방학',
    collapseHead: '몸이 먼저 멈췄습니다',
    collapseBody: '알람을 끄고 다시 누웠습니다. 팀장님께 연락을 드려야 하고, 지도교수님께도 메일을 써야 합니다.',
    collapseBodies: ['알람을 끄고 다시 누웠습니다. 팀장님께 연락을 드려야 하고, 지도교수님께도 메일을 써야 합니다.', '새벽까지 원고를 고치다 아침에 열이 올랐습니다. 오늘 세미나는 빠져야 합니다.', '출근길 지하철에서 식은땀이 났습니다. 중간역에서 내려 회사에 연락했습니다.', '또 병원입니다. 지도교수님께 이번 학기 일정을 줄이겠다고 메일을 써야 합니다.'],
    sick: '한 달 쉬기', sickNote: '본업과 수업 모두 한 달을 내려놓고 돌아옵니다. 이번 학기 계획은 접습니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 한 달을 쉬었습니다.',
    leave: '한 학기 휴학', leaveNote: '한 학기를 쉬고 체력을 채워 돌아옵니다. 그 학기 진도는 멈춥니다.',
    yearEndHead: '년차를 마쳤습니다',
    taught: '올해 쓴 원고', taughtSum: '지금까지 투고한 원고',
    letter: '올해의 한 줄',
    knowHead: '올해 얻은 노하우',
    knowBody: '한 장을 고릅니다.',
    assignHead: '올해 계획을 세웁니다',
    assignBody: '새 학년도 첫 주입니다.',
    plan: '논문 계획', ask: '지도교수가 권하는 일',
    fixedDuty: '이미 정해졌습니다',
    assignGo: '이렇게 정합니다',
    crossHead: '학위를 받은 지 5년이 되었습니다',
    crossBody: '앞으로의 방향을 정합니다. 어느 쪽이든 얻는 것과 잃는 것이 있습니다.',
    endHead: '학위를 받은 지 10년이 지났습니다',
    endMore: '',
    newGame: '새 게임',
    restYears: '쉬어 간 학기',
    sickCount: '한 달 쉼',
    stage: '단계',
    realTag: '실제 제도',
    warnTag: '예고했던 일',
    dilemmaPrefix: '',
    none: '없음',
    restYearMark: '쉬어 간 학기',
    lockedTip: '',
    bookHead: '제도 도감',
    growthHead: '성장',
    tasksHead: '할 일',
    deepHead: '깊게 보기',
    taskDone: '제대로 처리', taskPassed: '빨리 넘김', taskMissed: '마감 놓침',
    knowOwned: '가진 노하우',
    roomItems: '연구실에 생긴 것',
    nextStage: '다음 단계까지',
    pathNow: '지금 가는 길',
    planNow: '올해 논문 계획', askNow: '맡은 일',
    firstPaper: '첫 논문이 실렸습니다',
    papers: '게재 논문 편수',
    degrees: ['입학 전', '석사 과정', '석사 수료', '박사 과정', '박사 수료', '박사 학위']
  };

  /* ---------- 달력 ---------- */
  D.MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];

  /* ---------- 숫자 균형 (교사 파일의 값 그대로, 이름만 맞춤) ---------- */
  D.BAL = {
    weekMs: { 1: 1200, 3: 400, 8: 150 },
    hpStart: 100,
    schoolRegen: 2.4,        // 학기 중 주마다 저절로 돌아오는 체력
    stageRegen: 0.25,        // 연구력 단계마다 더해지는 회복
    vacRegen: 13,            // 방학 주마다 회복(본업은 계속되므로 뒤에 엔진 쪽에서 낮출 수 있음)
    taskDue: 5,              // 할 일 마감(주)
    pendingStress: 0.35,     // 쌓인 할 일 하나당 주마다 체력
    chaosAt: 30,             // 본업 신뢰가 이보다 낮으면 본업 쪽 일이 불어남
    chaosRate: 0.14,
    complainAt: 30,          // 지도교수 신뢰가 이보다 낮으면 면담이 어색해지고 메일이 늘어남
    overlapFrom: 3,
    overlapRate: 0.4,
    jobCarry: 0.3, jobBase: 45,
    advCarry: 0.5, advBase: 45,
    sickWeeks: 3, sickHp: 60,   // 한 달 쉬기(약 4주로 쓰려면 엔진 쪽에서 맞춤)
    leaveHp: 100,
    stages: [0, 25, 60, 110, 180, 270],
    rates: { report: 0.20, mail: 0.17, survey: 0.17, seminar: 0.15 },
    monthBusy: { 3: 1.5, 4: 1.1, 5: 1.0, 6: 1.0, 7: 1.0, 8: 0.15, 9: 1.3, 10: 1.0, 11: 1.0, 12: 1.0, 1: 0.15, 2: 1.2 }
  };

  /* ---------- 대표 해 10개 ---------- */
  D.STAGES = [
    { id: 'm1', name: '석사 1년차', degree: 1, goal: '수업을 따라가며 첫 논문의 여덟 단계를 한 바퀴 돕니다.',
      opens: ['논문 읽기', '원고 쓰기', '수업 듣기', '본업 챙기기', '쉼'] },
    { id: 'm2', name: '석사 2년차', degree: 1, goal: '석사 학위논문의 주제를 정하고 자료를 모읍니다.',
      opens: ['학회 발표', '연구 모임', '올해 논문 계획', '지도교수가 권하는 일'] },
    { id: 'd1', name: '박사 1년차', degree: 3, goal: '종합시험과 외국어시험을 넘기고 첫 학술지 투고를 합니다.',
      opens: ['종합시험·외국어시험', '학술지 심사 답변'] },
    { id: 'd2', name: '박사 2년차', degree: 3, goal: '학술지 논문을 쌓고 연구주제를 좁힙니다.',
      opens: ['국제 학술지 도전'] },
    { id: 'comp', name: '수료 1년차', degree: 4, goal: '수료 뒤에도 논문을 놓지 않고 연구계획서를 발표합니다.',
      opens: ['연구계획서 발표', '연구비 지원서'] },
    { id: 'thesis', name: '학위논문 해', degree: 4, goal: '학위논문을 쓰고 심사를 받습니다.',
      opens: ['학위논문 심사', '학위 수여'] },
    { id: 'a1', name: '학위 뒤 1년', degree: 5, goal: '학위 뒤 1년을 일과 연구로 나눠 씁니다.',
      opens: ['강의 맡기', '학술지 심사 맡기'] },
    { id: 'a3', name: '학위 뒤 3년', degree: 5, goal: '내 이름으로 연구를 이어 가는 방식을 찾습니다.',
      opens: ['후배와 공동연구'] },
    { id: 'a5', name: '학위 뒤 5년', degree: 5, goal: '앞으로의 방향을 정합니다.',
      opens: ['갈림길 네 가지'] },
    { id: 'a10', name: '학위 뒤 10년', degree: 5, goal: '고른 방향으로 10년을 정리합니다.',
      opens: ['결말'] }
  ];

  D.YEARSKIP = {
    m1_m2: '1년이 지났습니다. 석사 2년차가 시작됩니다.',
    m2_d1: '석사 학위를 받고 박사 과정에 들어갔습니다. 본업은 그대로입니다.',
    d1_d2: '종합시험을 통과하고 박사 2년차가 시작됩니다.',
    d2_comp: '수업 학점을 모두 채웠습니다. 수료는 졸업이 아니어서 논문이 남았습니다.',
    comp_thesis: '연구계획서 발표를 마치고 학위논문을 쓰는 해가 왔습니다.',
    thesis_a1: '학위기를 받았습니다. 1년은 예상보다 별일 없이 지나갔습니다.',
    a1_a3: '2년이 지났습니다. 강의 요청과 논문 심사 요청이 해마다 한두 통씩 옵니다.',
    a3_a5: '다시 2년이 지났습니다. 같이 입학한 사람들의 소식이 하나둘 달라졌습니다.',
    a5_a10: '5년이 지났습니다. 고른 방향대로 일상이 자리를 잡았습니다.'
  };

  /* ---------- 할 일 ---------- */
  D.TASKS = {
    report: {
      name: '본업 보고서', icon: 'doc',
      good: { hp: -5, job: 2 }, quick: { hp: -1.5, risk: { p: 0.3, spawn: 'report', news: '팀장님이 숫자를 다시 맞춰 달라고 하셨습니다.' } },
      miss: { hp: -10, job: -6 },
      titles: ['분기 실적 정리', '회의 자료 취합', '월간 보고서', '사업 계획서 수정', '거래처 회신 문서', '주간 업무 보고', '예산 집행 내역 정리', '부서 평가 자료 제출']
    },
    seminar: {
      name: '수업 발제', icon: 'book',
      good: { hp: -5, rs: 1.5, adv: 1 }, quick: { hp: -1.5, risk: { p: 0.4, adv: -3 } },
      miss: { hp: -8, rs: -1, adv: -4 },
      titles: ['연구방법론 발제', '질적 연구 읽기 발제', '교육과정 이론 발제', '통계 수업 과제', '선행연구 비교 표', '학기말 보고서 초안', '토론 질문 만들기', '논문 비평 과제']
    },
    mail: {
      name: '지도교수 메일', icon: 'phone',
      good: { hp: -4, adv: 3 }, quick: { hp: -1.5, risk: { p: 0.4, adv: -4 } },
      miss: { hp: -8, adv: -8 },
      titles: ['연구 진행 상황 보고', '면담 일정 확인', '수정 원고 첨부 회신', '학회 참가 여부 문의', '심사위원 후보 의논', '연구비 서류 확인', '논문 주제 변경 문의', '추천서 요청']
    },
    reply: {
      name: '심사 답변서', icon: 'check',
      good: { hp: -8, rs: 2 }, quick: { hp: -3, risk: { p: 0.5, spawn: 'reply', news: '심사자가 답변이 부족하다고 다시 보내 왔습니다.' } },
      miss: { hp: -12, adv: -4, rs: -3 },
      titles: ['심사자 1의 수정 요구에 답변', '심사자 2의 방법 질문에 답변', '표 수정과 재분석', '선행연구 추가 요구', '문장 수정과 재투고', '참고문헌 형식 정리']
    },
    abstract: {
      name: '학회 초록', icon: 'cert',
      good: { hp: -5, rs: 1.5 }, quick: { hp: -1.5, risk: { p: 0.4, rs: -2 } },
      miss: { hp: -6, adv: -3 },
      titles: ['춘계학술대회 초록', '추계학술대회 초록', '발표 요약문 수정', '포스터 발표 신청', '세션 발표 자료 제출']
    },
    survey: {
      name: '설문·면담 자료 수집', icon: 'team',
      good: { hp: -6, rs: 2.5 }, quick: { hp: -2, risk: { p: 0.4, rs: -3 } },
      miss: { hp: -10, rs: -4 },
      titles: ['설문 링크 보내기', '응답 독촉 문자', '면담 일정 잡기', '면담 녹음 풀기', '응답 자료 정리', '결측값 확인', '동의서 회수']
    }
  };

  /* ---------- 첫 안내 8단계 (석사 1년차 3월, 논문 한 편의 한 단계) ---------- */
  D.TUTORIAL = [
    { id: 'topic', icon: 'book', scene: 'books', name: '주제 잡기', btn: '주제 정하기',
      what: '일하며 궁금했던 것 중 하나를 연구 질문으로 바꿔 한 줄로 적습니다.',
      why: '질문이 한 줄로 정해져야 무엇을 읽고 무엇을 모을지 기준이 섭니다.' },
    { id: 'read', icon: 'book', scene: 'lamp', name: '선행연구 읽기', btn: '논문 읽기',
      what: '같은 질문을 먼저 다룬 논문을 찾아 읽고 정리합니다.',
      why: '이미 나온 것을 알아야 내 연구가 무엇을 더하는지 말할 수 있습니다.' },
    { id: 'design', icon: 'board', scene: 'laptop', name: '연구 설계', btn: '설계하기',
      what: '누구에게 무엇을 어떻게 물을지 방법을 정합니다.',
      why: '설계가 질문과 맞지 않으면 자료를 아무리 모아도 답이 나오지 않습니다.' },
    { id: 'collect', icon: 'team', scene: 'postit', name: '자료 모으기', btn: '자료 모으기',
      what: '설문을 돌리거나 면담을 하며 자료를 모읍니다.',
      why: '분석은 모은 자료만큼만 할 수 있어서 이 단계에서 시간이 가장 많이 듭니다.' },
    { id: 'analyze', icon: 'check', scene: 'stats', name: '분석', btn: '분석하기',
      what: '모은 자료를 정리하고 질문에 맞는 방법으로 분석합니다.',
      why: '분석 결과가 있어야 원고에 쓸 주장이 생깁니다.' },
    { id: 'write', icon: 'doc', scene: 'ms', name: '원고 쓰기', btn: '원고 쓰기',
      what: '서론부터 결론까지 한 편의 글로 이어 씁니다.',
      why: '읽는 사람은 원고만 봅니다. 연구가 아무리 좋아도 글로 닿지 않으면 없는 것과 같습니다.' },
    { id: 'submit', icon: 'phone', scene: 'mail', name: '투고', btn: '투고하기',
      what: '학술지의 투고 규정에 맞춰 원고를 올립니다.',
      why: '형식이 틀리면 내용을 보기 전에 돌려보내는 학술지가 있습니다.' },
    { id: 'respond', icon: 'cert', scene: 'review', name: '심사 답변', btn: '답변서 쓰기',
      what: '심사자의 지적마다 고친 곳과 이유를 적어 답변서를 냅니다.',
      why: '고치지 않은 지적에도 이유를 적어야 심사자가 판단할 수 있습니다.' }
  ];

  /* ---------- 방에 성장하며 놓이는 것 ---------- */
  D.ROOM_GROW = [
    { id: 'shelf', name: '책장', note: '읽은 논문이 쌓일수록 칸이 찹니다.' },
    { id: 'thermos', name: '보온병과 머그컵', note: '밤 수업이 이어지면 늘어납니다.' },
    { id: 'whiteboard', name: '연구 모임 화이트보드', note: '연구 모임에 나가면 놓입니다.' },
    { id: 'poster', name: '학회 포스터', note: '처음 학회에서 발표한 뒤에 걸립니다.' },
    { id: 'badge', name: '학회 명찰', note: '학회에 갈 때마다 하나씩 걸립니다.' },
    { id: 'calendar', name: '학기 달력', note: '두 번째 학기부터 마감이 표시됩니다.' },
    { id: 'plant', name: '화분', note: '쉬어 간 학기가 있으면 놓입니다.' },
    { id: 'offprints', name: '별쇄본 더미', note: '논문이 실릴 때마다 높아집니다.' },
    { id: 'diploma', name: '학위기 액자', note: '학위를 받은 해에 걸립니다.' },
    { id: 'nameplate', name: '명패', note: '갈림길에서 길을 고른 뒤 바뀝니다.' }
  ];

  /* ---------- 학기 카드 ---------- */
  D.CARDS = [
    { id: 'read', name: '논문 읽기', icon: 'book', cost: 1.2, from: 1,
      gain: { rs: 0.7 }, eff: '연구력 주마다 +0.7',
      risk: '읽기만 길어지면 원고가 늦어집니다' },
    { id: 'write', name: '원고 쓰기', icon: 'doc', cost: 1.6, from: 1,
      gain: { rs: 0.4, ms: 1 }, eff: '원고 진도 주마다 +1, 연구력 +0.4',
      risk: '쓰는 동안 본업 마감과 부딪히면 체력이 더 듭니다' },
    { id: 'class', name: '수업 듣기', icon: 'cap', cost: 1.4, from: 1, course: true,
      gain: { rs: 0.5, adv: 0.1 }, eff: '연구력 주마다 +0.5, 학점이 쌓입니다',
      risk: '발제 과제가 학기 중간에 하나씩 생깁니다' },
    { id: 'conf', name: '학회 발표', icon: 'medal', cost: 1.5, from: 2, sem: 2,
      gain: { rs: 0.4, adv: 0.2 }, eff: '학기 끝에 발표 한 건, 초록 마감이 생깁니다',
      risk: '발표 날이 본업 일정과 겹칠 수 있습니다' },
    { id: 'group', name: '연구 모임', icon: 'team', cost: 0.7, from: 2,
      gain: { rs: 0.15, adv: 0.1 }, eff: '심사 답변서와 할 일에 드는 체력이 15% 줄어듭니다',
      risk: '모임이 잦으면 퇴근이 늦어집니다' },
    { id: 'work', name: '본업 챙기기', icon: 'flag', cost: 1.0, from: 1,
      gain: { job: 0.5 }, eff: '본업 신뢰 주마다 +0.5',
      risk: '그만큼 논문 쪽 시간은 줄어듭니다' },
    { id: 'rest', name: '쉼', icon: 'rest', cost: -1.6, from: 1, rest: true,
      gain: { rs: -0.1 }, eff: '체력 주마다 +1.6',
      risk: '쉬는 동안 연구가 조금 뒤처집니다' },
    { id: 'grant', name: '연구비 지원서', icon: 'cert', cost: 1.3, from: 5, sem: 1,
      gain: { rs: 0.3 }, eff: '선정되면 연구력이 한 번에 오르고 자료 수집 부담이 줄어듭니다',
      risk: '떨어지면 쓴 힘이 그대로 사라집니다' },
    { id: 'teach', name: '강의 맡기', icon: 'board', cost: 1.5, from: 7,
      gain: { rs: 0.2, job: -0.1 }, eff: '강의 경력이 쌓이고 학과에서 얼굴이 알려집니다',
      risk: '직장이 겸직을 허락하지 않으면 시작할 수 없습니다(직장마다 다릅니다)' },
    { id: 'reviewer', name: '학술지 심사 맡기', icon: 'check', cost: 0.9, from: 7,
      gain: { rs: 0.4 }, eff: '다른 연구를 읽으며 연구력이 오릅니다',
      risk: '심사 기한을 넘기면 편집위원의 신뢰가 줄어듭니다' }
  ];

  /* ---------- 올해 논문 계획 (해마다 초, 위험 예고) ---------- */
  D.PLANS = [
    { id: 'dom', name: '국내 학술지 한 편', from: 2,
      warn: '심사 기간이 비교적 짧지만 수정 요구가 한꺼번에 오는 때가 있습니다', mod: { reply: 1.2 } },
    { id: 'intl', name: '국제 학술지 도전', from: 3,
      warn: '첫 결정까지 몇 달이 걸리고 게재 불가가 흔합니다. 영어 원고 점검에 힘이 더 듭니다', mod: { seminar: 1.0, reply: 1.5 } },
    { id: 'thesisfocus', name: '학위논문에 집중', from: 2,
      warn: '학술지 실적이 늘지 않습니다. 졸업 요건이 있는 학과에서는 뒤에 쫓길 수 있습니다', mod: { survey: 1.3 } }
  ];

  /* ---------- 지도교수가 권하는 일 (해마다 초, 위험 예고) ---------- */
  D.ADVISOR_ASKS = [
    { id: 'proj', name: '연구 과제 보조', from: 2,
      warn: '지도교수 신뢰가 오르지만 자료 정리와 보고서가 따라옵니다', mod: { mail: 1.3, report: 1.0 }, gain: { adv: 4 } },
    { id: 'sec', name: '학회 간사', from: 2,
      warn: '학회 사람들과 알게 됩니다. 행사 철에는 연락과 서류가 몰립니다', mod: { mail: 1.2, seminar: 1.0 }, gain: { rs: 2 } },
    { id: 'none', name: '정중히 사양', from: 2,
      warn: '시간은 지키지만 지도교수가 조금 서운해할 수 있습니다', mod: {}, gain: {} }
  ];

  /* 예고했던 일이 실제로 올 때. when 에는 plan 또는 ask 와 week */
  D.WARN_EVENTS = [
    { id: 'dom_q', when: { plan: 'dom', week: 18 }, p: 0.6, text: '국내 학술지에서 수정 후 게재 판정이 왔습니다. 심사자 둘의 지적이 서로 다릅니다.', spawn: ['reply', 'reply'], fx: { hp: -3 } },
    { id: 'intl_rej', when: { plan: 'intl', week: 24 }, p: 0.55, text: '국제 학술지에서 심사 없이 돌려보낸다는 메일이 왔습니다. 이 학술지의 범위와 맞지 않는다고 합니다.', fx: { hp: -6, rs: -2 }, okText: '국제 학술지에서 심사에 들어간다는 연락이 왔습니다.' },
    { id: 'intl_lang', when: { plan: 'intl', week: 8 }, text: '영어 원고의 문장을 다듬는 데 생각보다 오래 걸립니다.', spawn: ['survey', 'seminar'], fx: { hp: -4 } },
    { id: 'thesis_stall', when: { plan: 'thesisfocus', week: 30 }, p: 0.5, text: '자료 분석이 한 번에 맞지 않아 학위논문 장 하나를 다시 씁니다.', spawn: ['survey', 'survey'], fx: { hp: -6, rs: -2 }, okText: '학위논문 장 하나가 한 번에 정리되었습니다.' },
    { id: 'proj_report', when: { ask: 'proj', week: 20 }, text: '지도교수님 과제의 중간 보고 기한이 앞당겨졌습니다.', spawn: ['mail', 'report', 'seminar'], fx: { hp: -5, adv: 2 } },
    { id: 'proj_data', when: { ask: 'proj', week: 38 }, p: 0.5, text: '과제 자료 정리를 맡았는데 파일 형식이 팀마다 달라 하나씩 맞추고 있습니다.', spawn: ['survey', 'survey'], fx: { hp: -4 } },
    { id: 'sec_event', when: { ask: 'sec', week: 25 }, text: '학회 학술대회 준비가 겹쳤습니다. 발표 신청 접수와 명단 정리를 맡았습니다.', spawn: ['mail', 'mail', 'abstract'], fx: { hp: -6, rs: 2 } },
    { id: 'sec_no', when: { ask: 'sec', week: 40 }, p: 0.4, text: '간사 일로 본업 퇴근이 늦다는 이야기가 팀에 퍼졌습니다.', fx: { job: -4 }, okText: '간사 일을 하며 퇴근 시간을 지켰습니다.' },
    { id: 'none_cold', when: { ask: 'none', week: 12 }, p: 0.5, text: '면담에서 지도교수님이 일이 많을 때 힘이 되어 줄 사람이 필요했다고 하십니다.', fx: { adv: -4 }, okText: '지도교수님이 사정을 이해해 주셨습니다.' }
  ];

  /* ---------- 노하우 (해마다 3장 중 1장) ---------- */
  D.KNOWHOW = [
    { id: 'zotero', name: '참고문헌 관리 도구', icon: 'book', text: '심사 답변서에 드는 체력이 30% 줄어듭니다.' },
    { id: 'abstract5', name: '초록 먼저 쓰기', icon: 'doc', text: '학회 초록에 드는 체력이 30% 줄어듭니다.' },
    { id: 'oneliner', name: '질문 한 줄 카드', icon: 'flag', text: '연구력이 주마다 0.2 더 오릅니다.' },
    { id: 'early', name: '메일은 미리 보고', icon: 'phone', text: '지도교수 메일의 마감이 1주 늘어납니다.' },
    { id: 'clockout', name: '퇴근 후 90분만', icon: 'rest', text: '학기 중 주마다 체력이 0.6 더 돌아옵니다.' },
    { id: 'pilot', name: '예비 조사 먼저', icon: 'team', text: '설문·면담 자료 수집에서 빨리 넘길 때 생기는 위험이 절반이 됩니다.' },
    { id: 'logbook', name: '분석 기록장', icon: 'check', text: '재분석이 필요한 사건이 25% 덜 생깁니다.' },
    { id: 'vacplan', name: '방학 원고 계획', icon: 'sun', text: '방학 회복이 주마다 3 늘어납니다.' },
    { id: 'peer', name: '동료 읽기 모임', icon: 'team', text: '심사 판정에서 수정 후 게재가 나올 확률이 조금 오릅니다.' },
    { id: 'bossbrief', name: '팀장님께 먼저 말하기', icon: 'cert', text: '본업 마감이 겹칠 때 본업 신뢰가 덜 깎입니다.' },
    { id: 'template', name: '답변서 양식', icon: 'doc', text: '심사 답변서 마감이 1주 늘어납니다.' },
    { id: 'walk', name: '점심 산책 20분', icon: 'star', text: '학기 중 주마다 체력이 0.4 더 돌아오고 본업 신뢰가 천천히 오릅니다.' }
  ];

  /* ---------- 심사 판정 문구 ---------- */
  D.JUDGE = [
    { id: 'accept', name: '게재 가', text: '고칠 곳 없이 실립니다.', fx: { pub: 1 } },
    { id: 'minor', name: '수정 후 게재', text: '지적에 답하고 고치면 실립니다.', fx: { pub: 1 }, spawn: ['reply'] },
    { id: 'major', name: '수정 후 재심', text: '고친 원고를 다시 심사합니다.', spawn: ['reply', 'reply'] },
    { id: 'reject', name: '게재 불가', text: '이 학술지에는 싣지 않습니다.', fx: { hp: -6, rs: -2 } }
  ];

  /* ---------- 연차 사건 ---------- */
  D.EVENTS = [
    { id: 'exam', stage: 'd1', week: 20, title: '종합시험과 외국어시험',
      real: '박사 과정의 논문제출자격시험은 외국어와 종합시험으로 나눈 학교가 있습니다. 시험의 종류와 면제 조건은 학교마다 다릅니다.',
      text: '수업이 끝난 학기의 시험 주간입니다. 외국어시험과 종합시험이 같은 주에 있고 본업 마감도 같은 주입니다.',
      choices: [
        { label: '휴가를 내고 시험에만 집중한다', fx: { hp: -6, job: -3 },
          out: [{ p: 0.75, fx: { rs: 6 }, news: '두 시험을 모두 넘겼습니다.' }, { p: 0.25, fx: { rs: -2, hp: -6 }, news: '종합시험 한 과목을 다시 봐야 합니다.' }] },
        { label: '본업 마감을 먼저 끝내고 밤에 공부한다', fx: { hp: -14 },
          out: [{ p: 0.55, fx: { rs: 6, job: 2 }, news: '둘 다 해냈습니다. 몸이 많이 지쳤습니다.' }, { p: 0.45, fx: { rs: -3, hp: -6 }, news: '종합시험을 다시 봐야 합니다. 다음 학기에 시험이 다시 열립니다.' }] },
        { label: '팀장님께 마감 일부를 동료에게 나눠 달라고 부탁한다', fx: { hp: -8, job: -2 }, lean: 'people',
          out: [{ p: 0.65, fx: { rs: 6, job: 1 }, news: '동료가 마감 일부를 맡아 주어 시험 주간을 비웠습니다. 두 시험을 모두 넘겼습니다.', flag: 'examShared' }, { p: 0.35, fx: { rs: -2, job: -3 }, news: '나눌 사람이 없다는 답이었습니다. 밤에 두 가지를 다 하다 종합시험 한 과목을 다시 봐야 합니다.' }] }
      ] },
    { id: 'complete', stage: 'comp', week: 3, title: '수료',
      real: '수료는 수업 학점과 등록 학기를 채운 것이고 졸업은 아닙니다. 학위논문을 내고 심사를 통과해야 학위를 받습니다.',
      text: '수료증을 받았습니다. 등록금은 이제 연구생 등록으로 바뀌고 수업은 없습니다. 정해진 일정이 없어졌습니다.',
      choices: [
        { label: '논문 일정을 한 달 단위로 직접 짠다', fx: { hp: -6, rs: 3, job: -2 } },
        { label: '직장 일이 잠잠해질 때까지 기다린다', fx: { hp: 4, job: 3 },
          out: [{ p: 0.5, fx: {}, news: '석 달이 지났습니다. 원고는 그대로입니다.' }, { p: 0.5, fx: { rs: -3, adv: -3 }, news: '반년이 지났습니다. 지도교수님이 안부를 물으십니다.' }] },
        { label: '지도교수님께 석 달마다 진도 면담을 잡아 달라고 한다', fx: { hp: -3, adv: 1 }, lean: 'people',
          out: [{ p: 0.7, fx: { rs: 2, adv: 2 }, news: '지도교수님이 석 달마다 면담 날짜를 잡아 주셨습니다.', flag: 'advCheck' }, { p: 0.3, fx: { adv: -2 }, news: '일정이 맞지 않아 필요할 때 연락하라고만 하셨습니다.' }] }
      ] },
    { id: 'proposal', stage: 'comp', week: 36, title: '연구계획서 발표',
      real: '연구계획서 발표는 종합시험 합격을 전제로 한 학교가 있습니다. 상세한 절차는 학교마다 다릅니다.',
      text: '학위논문 연구계획서를 학과 앞에서 발표합니다. 질문 하나가 설계의 약한 곳을 정확히 짚었습니다.',
      choices: [
        { label: '지적을 받아 적고 설계를 바꾼다', fx: { hp: -8, rs: 4, adv: 2 }, flag: 'redesign' },
        { label: '설계는 유지하고 이유를 보강해 답한다', fx: { hp: -3 },
          out: [{ p: 0.6, fx: { rs: 3 }, news: '발표가 통과되었습니다.' }, { p: 0.4, fx: { adv: -4, rs: -1 }, news: '같은 지적이 학위논문 심사에서도 나올 것 같다는 말을 들었습니다.', flag: 'sameFlag' }] },
        { label: '질문하신 분께 따로 시간을 부탁해 설계를 같이 본다', fx: { hp: -6, rs: 1 }, lean: 'people',
          out: [{ p: 0.65, fx: { rs: 3, adv: 1 }, news: '그분이 설계 문서를 읽고 약한 곳을 하나씩 짚어 주셨습니다.', flag: 'askedAsker' }, { p: 0.35, fx: { adv: -1 }, news: '그분이 바빠서 이번 학기에는 시간을 내기 어렵다고 하셨습니다.' }] }
      ] },
    { id: 'defense', stage: 'thesis', week: 44, title: '학위논문 심사',
      real: '심사위원은 지도교수를 포함해 5인 이상으로 정한 학교가 있습니다. 예비심사와 본심사의 방식은 학교마다 다릅니다.',
      text: '심사위원이 모두 모였습니다. 지도교수를 포함해 다섯 분이 앉아 계십니다. 마지막 질문은 외부 심사위원이 하십니다.',
      alt: [
        { when: function (S) { return S.flags.honestResult; }, text: '심사위원이 모두 모였습니다. 지도교수를 포함해 다섯 분이 앉아 계십니다. 가설이 지지되지 않은 결과를 그대로 쓴 장부터 질문이 나옵니다. 마지막 질문은 외부 심사위원이 하십니다.' },
        { when: function (S) { return S.flags.sameFlag; }, text: '심사위원이 모두 모였습니다. 지도교수를 포함해 다섯 분이 앉아 계십니다. 연구계획서 발표 때 들었던 지적이 다시 나옵니다. 마지막 질문은 외부 심사위원이 하십니다.' },
        { when: function (S) { return S.flags.redesign; }, text: '심사위원이 모두 모였습니다. 지도교수를 포함해 다섯 분이 앉아 계십니다. 연구계획서 발표 때 지적받아 바꾼 설계부터 질문이 나옵니다. 마지막 질문은 외부 심사위원이 하십니다.' },
        { when: function (S) { return S.flags.askedAsker; }, text: '심사위원이 모두 모였습니다. 지도교수를 포함해 다섯 분이 앉아 계십니다. 연구계획서 발표 때 질문하셨던 분이 설계를 어떻게 보강했는지부터 묻습니다. 마지막 질문은 외부 심사위원이 하십니다.' }
      ],
      choices: [
        { label: '가장 자신 있는 장부터 설명한다', fx: { hp: -6 },
          out: [{ p: 0.65, fx: { rs: 9, adv: 3 }, news: '조건 없이 통과했습니다.' }, { p: 0.35, fx: { rs: 4, hp: -8 }, news: '수정 후 통과 판정이 났습니다. 석 달 안에 고쳐 제출합니다.' }] },
        { label: '약한 장을 먼저 짚어 스스로 한계를 말한다', fx: { hp: -8 },
          out: [{ p: 0.6, fx: { rs: 6, adv: 7 }, news: '한계를 짚은 방식이 도리어 신뢰를 샀습니다. 통과했습니다.' }, { p: 0.4, fx: { rs: 3, hp: -10 }, news: '수정 후 통과 판정이 났습니다. 여섯 곳을 고쳐야 합니다.' }] }
      ] },
    { id: 'degree', stage: 'a1', week: 2, title: '학위 수여',
      real: '학위 수여는 학위논문 심사를 통과하고 정해진 서류를 마친 뒤 학교가 합니다. 시기는 학교마다 다릅니다.',
      text: '학위기를 받았습니다. 학과 사무실 직원이 사진을 찍어 주었습니다. 직장에서는 오전 회의가 평소처럼 이어지고 있습니다.',
      choices: [
        { label: '가족과 점심을 먹고 하루를 쉰다', fx: { hp: 10, job: -2 } },
        { label: '회사로 돌아가 오후 일을 이어서 한다', fx: { job: 2, hp: -2 } }
      ] },

    /* ---------- 10차: 앞 선택이 돌아오는 소식(고를 것 없이 읽기 창) ---------- */
    { id: 'echo_author', stage: 'd1', week: 12, echo: true, cond: function (S) { return !!S.flags.authorClean; }, title: '저자 기여 확인',
      text: '투고한 논문에 학술지가 저자별 기여 내용을 물어 왔습니다. 저자 표시를 분명히 해 둔 덕분에 바로 답하고 끝났습니다.', fx: { adv: 2, hp: 2 } },
    { id: 'echo_irb', stage: 'd1', week: 26, echo: true, cond: function (S) { return !!S.flags.irbOK; }, title: '승인번호 칸',
      text: '투고 규정의 승인번호 칸에 받아 둔 승인번호나 면제 확인서를 그대로 적었습니다. 서류를 다시 찾지 않아도 됐습니다.', fx: { hp: 3, rs: 1 } },
    { id: 'echo_journal', stage: 'd1', week: 29, echo: true, cond: function (S) { return !!S.flags.journalAsked; }, title: '추천받은 학술지',
      text: '지도교수님이 추천해 주신 인정 학술지 목록에서 다음 투고처를 바로 골랐습니다.', fx: { hp: 3, rs: 2 } },
    { id: 'echo_draft', stage: 'thesis', week: 3, echo: true, cond: function (S) { return !!S.flags.weeklyDraft; }, title: '쌓아 둔 원고',
      text: '토요일 오전마다 써 온 원고가 쌓여 있어서 심사 준비에 쓸 시간이 그만큼 남습니다.', fx: { rs: 3, hp: 2 } },
    { id: 'echo_dupclean', stage: 'thesis', week: 17, echo: true, cond: function (S) { return !!S.flags.dupClean; }, title: '이전 논문과의 관계',
      text: '학위논문 장으로 쓴 부분에서 학과가 이전 논문과의 관계를 물었습니다. 인용하고 다른 분석을 한 기록을 보이자 바로 끝났습니다.', fx: { hp: 2, adv: 2 } },
    { id: 'echo_cited', stage: 'thesis', week: 40, echo: true, cond: function (S) { return !!S.flags.plagCited; }, title: '서류 점검',
      text: '심사 전 서류 점검에서 이전 논문 활용 표를 그대로 인정받았습니다. 보완 요청은 없었습니다.', fx: { hp: 2, adv: 2 } },
    { id: 'echo_assist', stage: 'a1', week: 4, echo: true, cond: function (S) { return !!S.flags.advAssist; }, title: '과제 보고서',
      text: '지도교수님이 과제 보고서에 내 이름을 넣어 주셨습니다. 앞으로도 공동연구원으로 같이 하자고 하십니다.', fx: { adv: 3 } },
    { id: 'echo_promo', stage: 'a1', week: 12, echo: true, cond: function (S) { return !!S.flags.declinedPromo; }, title: '팀장님의 제안',
      text: '팀장님이 학위를 받았으니 연구 기획 업무를 먼저 맡겨 주겠다고 하셨습니다. 승진을 사양했던 일을 기억하고 계십니다.', fx: { job: 4 } },
    { id: 'echo_ai', stage: 'a1', week: 18, echo: true, cond: function (S) { return !!S.flags.aiOpen; }, title: 'AI 사용 선언',
      text: '새 투고처의 AI 사용 선언 칸에도 쓴 범위를 같은 방식으로 적었습니다. 이번에도 편집위원회가 따로 묻지 않았습니다.', fx: { hp: 2, adv: 1 } },
    { id: 'echo_editor', stage: 'a3', week: 10, echo: true, cond: function (S) { return !!S.flags.askedEditor; }, title: '투고 이력',
      text: '다른 학술지에 투고할 때 이전 투고 이력을 적는 칸이 있었습니다. 문의하고 정리해 둔 기록이 있어 바로 적었습니다.', fx: { hp: 2, rs: 1 } },
    { id: 'echo_note', stage: 'a3', week: 26, echo: true, cond: function (S) { return !!S.flags.noteKept; }, title: '정산 점검',
      text: '정산 점검에서 연구노트를 요청받았습니다. 날짜별로 쓴 기록을 그대로 내고 보완 의견 없이 끝났습니다.', fx: { hp: 2, job: 3 } }
  ];

  /* ---------- 갈림길: 학위 뒤 5년 ---------- */
  D.CROSSROAD = {
    stage: 'a5', week: 6,
    paths: [
      { id: 'field', name: '본업에 남는 현장 연구자', icon: 'flag', cost: 1.0,
        gain: { job: 0.4, rs: 0.2 }, eff: '직장 일 속에서 연구 질문을 찾고 이름으로 논문을 씁니다',
        risk: '직장이 연구 시간을 주지 않으면 논문은 주말과 밤에 씁니다',
        finals: [
          { id: 'field1', text: '팀에서 현장 사례를 정리해 달라는 요청이 옵니다. 논문 주제와 닿아 있습니다.',
            choices: [
              { label: '맡아서 논문 자료로도 쓴다', fx: { hp: -6, rs: 3 },
                out: [{ p: 0.7, fx: { pub: 1 }, news: '사례가 한 편의 논문이 되었습니다.', flag: 'fieldData' }, { p: 0.3, fx: { rs: -2 }, news: '기관 사정으로 자료를 쓸 수 없게 되었습니다.' }] },
              { label: '업무로만 하고 논문은 따로 쓴다', fx: { hp: -3, job: 4 } },
              { label: '팀장님과 연구 시간을 먼저 협의하고 맡는다', fx: { hp: -4, job: -1 }, lean: 'people',
                out: [{ p: 0.6, fx: { rs: 2, job: 2 }, news: '반나절을 연구 시간으로 인정받고 사례 정리를 맡았습니다.', flag: 'fieldTime' }, { p: 0.4, fx: { job: -3 }, news: '지금은 사람이 부족해 연구 시간은 어렵다고 합니다. 정리 요청은 그대로 맡았습니다.' }] }
            ] },
          { id: 'field2', alt: [{ when: function (S) { return S.flags.fieldTime; }, text: '새 팀장님이 지난번 합의한 연구 시간이 일정표에 있는 것을 보았다며 한 주에 하루로 늘려 보자고 하십니다. 조건은 결과물을 사내 보고서로도 내는 것입니다.' }, { when: function (S) { return S.flags.fieldData; }, text: '새 팀장님이 지난번 현장 사례 정리를 보았다며 연구 시간을 한 주에 반나절 내 보자고 하십니다. 조건은 결과물을 사내 보고서로도 내는 것입니다.' }],
            text: '새 팀장님이 학위 이야기를 처음 들었다며 연구 시간을 한 주에 반나절 내 보자고 하십니다. 조건은 결과물을 사내 보고서로도 내는 것입니다.',
            choices: [
              { label: '조건을 받아들인다', fx: { job: 3, hp: -4 } },
              { label: '시간만 받고 보고서는 따로 정한다', fx: {},
                out: [{ p: 0.5, fx: { job: 1 }, news: '합의가 이루어졌습니다.' }, { p: 0.5, fx: { job: -5 }, news: '없던 이야기로 돌아갔습니다.' }] },
              { label: '보고서 초안은 후배에게 맡기겠다고 제안한다', fx: { job: 2, hp: -3 }, lean: 'people',
                out: [{ p: 0.6, fx: { job: 2 }, news: '후배가 초안을 맡았고 팀장님이 받아들이셨습니다.' }, { p: 0.4, fx: { job: -2, hp: -3 }, news: '초안이 부실해 내가 다시 써야 했습니다.' }] }
            ] }
        ],
        ending: '직장과 연구실 어느 쪽에도 속하고 어느 쪽에서도 손님 같은 자리에 10년을 있었습니다. 현장 사례를 연구로 옮기는 일을 계속했습니다.' },
      { id: 'lecture', name: '강의를 병행(강사·겸임)', icon: 'board', cost: 1.5,
        gain: { rs: 0.4, job: -0.1 }, eff: '대학에서 강의를 맡으며 학계와 연결을 유지합니다',
        risk: '강의 준비가 밤을 차지하고 직장은 겸직 허가를 따로 봅니다',
        finals: [
          { id: 'lec1', text: '학과에서 다음 학기 강좌를 하나 더 맡아 달라고 합니다. 이번 학기 직장 일은 연말 결산입니다.',
            alt: [{ when: function (S) { return S.flags.sideJob; }, text: '학과에서 다음 학기 강좌를 하나 더 맡아 달라고 합니다. 겸직 신청 서류는 한 번 내 본 터라 절차는 익숙합니다. 이번 학기 직장 일은 연말 결산입니다.' }],
            choices: [
              { label: '맡는다', fx: { hp: -14, rs: 3, job: -2 }, flag: 'tookLec',
                out: [{ p: 0.6, fx: { adv: 2 }, news: '강의평가가 좋았습니다. 다음 학기도 부탁한다는 말을 들었습니다.' }, { p: 0.4, fx: { job: -6 }, news: '결산 기간에 두 번 자리를 비워 팀장님이 불편해하셨습니다.' }] },
              { label: '이번 학기는 사양한다', fx: {},
                out: [{ p: 0.5, fx: {}, news: '다음 학기에 다시 연락이 왔습니다.' }, { p: 0.5, fx: { rs: -2 }, news: '그 강좌는 다른 사람에게 갔습니다.' }] },
              { label: '이번 학기는 후배를 대신 추천한다', fx: { hp: -1, adv: 1 }, lean: 'people',
                out: [{ p: 0.6, fx: { adv: 2, rs: 1 }, news: '후배가 강좌를 맡았고 학과가 고마워했습니다.', flag: 'recLec' }, { p: 0.4, fx: {}, news: '학과는 이미 다른 분을 정해 두었다고 합니다.' }] }
            ] },
          { id: 'lec2', text: '강사의 재임용 시기가 왔습니다. 학과는 최근 논문 실적을 묻습니다.',
            alt: [{ when: function (S) { return S.flags.tookLec; }, text: '강좌를 하나 더 맡은 뒤 강사의 재임용 시기가 왔습니다. 학과는 최근 논문 실적을 묻습니다.' }, { when: function (S) { return S.flags.recLec; }, text: '후배에게 강좌를 넘긴 뒤 강사의 재임용 시기가 왔습니다. 학과는 최근 논문 실적을 묻습니다. 강의 시간이 줄어 실적을 정리할 시간은 있습니다.' }],
            real: '1년 이상 임용한 강사에게 3년 재임용 절차를 보장하도록 한 제도가 2019년에 시행되었습니다.',
            choices: [
              { label: '실적을 정리해 제출한다', fx: { hp: -4, job: -2 },
                out: [{ p: 0.7, fx: { rs: 2 }, news: '재임용되었습니다.' }, { p: 0.3, fx: { rs: -3 }, news: '이번에는 다른 분이 임용되었습니다.' }] },
              { label: '강의만 이어 가고 실적은 천천히 쌓는다', fx: { job: 2 },
                out: [{ p: 0.5, fx: {}, news: '그대로 한 학기가 더 갔습니다.' }, { p: 0.5, fx: { rs: -5 }, news: '내년 강좌 수가 줄었습니다.' }] }
            ] }
        ],
        ending: '평일 낮에는 사무실, 저녁에는 강의실에 있는 날들이 이어졌습니다. 이름이 학과 명단에 올라 있는 동안 강의 노트가 한 권씩 쌓였습니다.' },
      { id: 'tenure', name: '전임 교원에 도전', icon: 'cap', cost: 1.8,
        gain: { rs: 0.6, job: -0.2 }, eff: '공고마다 지원하며 실적을 만듭니다',
        risk: '공고가 드물고 실적 기준이 학교마다 높게 정해져 있습니다',
        finals: [
          { id: 'ten1', text: '면접 날이 본업 분기 결산일과 같습니다.',
            choices: [
              { label: '휴가를 내고 면접을 본다', fx: { hp: -6, job: -5 }, flag: 'interviewed',
                out: [{ p: 0.25, fx: { rs: 10 }, news: '최종 후보 두 명 안에 들었습니다.' }, { p: 0.75, fx: { rs: 2 }, news: '이번에는 다른 분이 뽑혔습니다. 면접 경험이 남았습니다.' }] },
              { label: '일정을 바꿔 달라고 요청한다', fx: {},
                out: [{ p: 0.3, fx: {}, news: '일정이 조정되었습니다.' }, { p: 0.7, fx: { rs: -3 }, news: '그 학교는 일정을 바꾸지 않았습니다.' }] },
              { label: '지도교수님께 학교에 일정 조정을 부탁해 달라고 한다', fx: { hp: -2, adv: -1 }, lean: 'people',
                out: [{ p: 0.4, fx: { rs: 3 }, news: '지도교수님이 학교에 연락해 면접 일정이 하루 옮겨졌습니다.', flag: 'advCalled' }, { p: 0.6, fx: { adv: -2 }, news: '학교는 일정을 바꾸지 않았고 지도교수님께 괜히 부탁드린 일이 되었습니다.' }] }
            ] },
          { id: 'ten2', alt: [{ when: function (S) { return S.flags.advCalled; }, text: '지도교수님께 면접 일정을 부탁드렸던 일 뒤에 최근 5년 안에 제1저자나 교신저자로 낸 논문 편수를 다시 세어 보니 공고가 정한 기준에 한 편이 모자랍니다.' }, { when: function (S) { return S.flags.interviewed; }, text: '면접을 한 번 본 뒤 최근 5년 안에 제1저자나 교신저자로 낸 논문 편수를 다시 세어 보니 공고가 정한 기준에 한 편이 모자랍니다.' }],
            text: '최근 5년 안에 제1저자나 교신저자로 낸 논문 편수를 세어 보니 공고가 정한 기준에 한 편이 모자랍니다.',
            real: '전임 초빙 공고의 업적 기준은 학교마다 다르고 저자 수에 따라 인정 비율을 나누는 학교가 있습니다.',
            choices: [
              { label: '논문을 한 편 더 내고 다음 공고를 본다', fx: { hp: -12, rs: 4, job: -4 }, note: '논문을 쓰는 동안 본업 일정이 밀림' },
              { label: '지금 낼 수 있는 공고에 먼저 낸다', fx: { hp: -2 },
                out: [{ p: 0.2, fx: { rs: 8 }, news: '서류 심사를 통과했습니다.' }, { p: 0.8, fx: { rs: -1 }, news: '서류 단계에서 끝났습니다.' }] }
            ] }
        ],
        ending: '공고가 날 때마다 서류를 새로 썼습니다. 붙은 곳도 떨어진 곳도 있었고 어느 해에는 그만둘 생각도 했습니다. 10년째 공고를 찾아 서류를 냅니다.' },
      { id: 'institute', name: '연구소로 옮김', icon: 'cert', cost: 1.4,
        gain: { rs: 0.5, job: -0.3 }, eff: '연구 일을 직업으로 삼고 연구 과제를 이어 갑니다',
        risk: '과제 기간이 끝나면 계약도 끝나고 월급은 직장보다 불안정할 수 있습니다',
        finals: [
          { id: 'inst1', text: '연구소 첫 과제의 마지막 해입니다. 과제 종료 뒤 계약이 이어질지는 아직 모릅니다.',
            choices: [
              { label: '다음 과제 제안서를 먼저 낸다', fx: { hp: -10, rs: 2, job: -3 }, flag: 'proposalFirst',
                out: [{ p: 0.5, fx: { rs: 5 }, news: '다음 과제가 선정되었습니다.' }, { p: 0.5, fx: { hp: -4 }, news: '이번에는 선정되지 않았습니다. 계약이 석 달 남았습니다.' }] },
              { label: '지금 과제의 보고서를 끝까지 잘 마무리한다', fx: { hp: -6, rs: 2, job: 2 },
                out: [{ p: 0.6, fx: { adv: 2 }, news: '보고서가 좋은 평가를 받았습니다.' }, { p: 0.4, fx: {}, news: '평가는 무난했습니다.' }] },
              { label: '책임자에게 계약이 이어질 수 있는지 먼저 묻는다', fx: { hp: -3 }, lean: 'people',
                out: [{ p: 0.6, fx: { rs: 1, job: 1 }, news: '책임자가 다음 과제 참여 명단에 내 이름을 넣겠다고 했습니다.', flag: 'extAsked' }, { p: 0.4, fx: {}, news: '책임자도 다음 과제 일정을 아직 확정하지 못했다고 합니다.' }] }
            ] },
          { id: 'inst2', text: '전 직장에서 같은 일을 하던 후임이 이직을 고민하며 연락해 왔습니다.',
            alt: [{ when: function (S) { return S.flags.proposalFirst; }, text: '다음 과제 제안서를 먼저 낸 뒤, 전 직장에서 같은 일을 하던 후임이 이직을 고민하며 연락해 왔습니다.' }, { when: function (S) { return S.flags.extAsked; }, text: '책임자와 계약 이야기를 나눈 뒤, 전 직장에서 같은 일을 하던 후임이 이직을 고민하며 연락해 왔습니다.' }],
            choices: [
              { label: '연구소 일의 좋은 점과 어려운 점을 같이 말해 준다', fx: { hp: -2, job: 3 } },
              { label: '지금 자리에서 먼저 더 해 보라고 권한다', fx: { hp: 1, job: -1 },
                out: [{ p: 0.5, fx: { hp: 1 }, news: '후임이 고개를 끄덕였습니다.' }, { p: 0.5, fx: { hp: -1, job: -3 }, news: '후임이 서운해하며 대화가 짧게 끝났습니다.' }] },
              { label: '연구소 연구원 한 명을 소개해 직접 들어 보게 한다', fx: { hp: -1, job: 1 }, lean: 'people',
                out: [{ p: 0.7, fx: { job: 2 }, news: '후임이 소개받은 연구원을 만나 보고 고맙다고 했습니다.' }, { p: 0.3, fx: {}, news: '서로 시간이 맞지 않아 만남이 미뤄졌습니다.' }] }
            ] }
        ],
        ending: '연구소에서 과제 하나를 마칠 때마다 보고서가 한 권씩 쌓였습니다. 계약이 이어지는 해가 있고 끊기는 해가 있었습니다. 지금은 세 번째 과제를 하고 있습니다.' }
    ],
    endingNote: '어느 길이 맞는지는 이 게임이 정하지 않습니다.'
  };

  /* ---------- 현장의 딜레마 16개 ---------- */
  /* fx: 바로 적용, out: 확률 갈래 [{p, fx, news}], note: 결과 미리보기 끝에 붙는 한 줄 */
  D.DILEMMAS = [
    { id: 'dinner', stage: 'm1', week: 9, tag: '본업',
      title: '회식과 수업이 겹친 날',
      text: '목요일 저녁 7시는 수업이고 같은 날 6시에 팀 회식이 잡혔습니다. 팀장님이 오늘 신입 환영이라며 꼭 오라고 하셨습니다. 수업 발제는 내 차례입니다.',
      choices: [
        { label: '수업에 가고 회식은 사정을 말씀드린다', fx: { rs: 2, adv: 1 }, flag: 'classFirst',
          out: [{ p: 0.6, fx: { job: -2 }, news: '팀장님이 아쉬워하셨지만 넘어갔습니다.' }, { p: 0.4, fx: { job: -6 }, news: '회식 자리에서 내 이야기가 나왔다고 합니다.' }] },
        { label: '1시간만 회식에 있다 수업에 간다', fx: { hp: -8 },
          out: [{ p: 0.5, fx: { job: 2, adv: -2 }, news: '발제 자료는 냈지만 수업에 15분 늦었습니다.' }, { p: 0.5, fx: { job: 1, adv: -5 }, news: '수업에 30분 늦어 발제 순서를 뒤로 미뤘습니다.' }] },
        { label: '회식에 끝까지 있고 발제는 다음 주로 미룬다', fx: { job: 3, hp: -3, adv: -3 }, note: '다음 주 발제와 이번 주 발제가 겹침' }
      ] },
    { id: 'tellboss', stage: 'm1', week: 30, tag: '본업',
      title: '대학원에 다니는 것을 알릴까',
      text: '수업이 퇴근 시간과 겹치는 날이 늘었습니다. 지금까지는 개인 일정이라고만 말해 왔습니다. 팀장님이 오늘 조심스럽게 묻습니다. 요즘 일찍 가는 날이 있던데 무슨 일이냐고요.',
      alt: [{ when: function (S) { return S.flags.classFirst; }, text: '수업이 퇴근 시간과 겹치는 날이 늘었습니다. 지난 회식 대신 수업에 갔던 일이 있은 뒤입니다. 팀장님이 오늘 조심스럽게 묻습니다. 요즘 일찍 가는 날이 늘었는데 수업 때문이 맞느냐고요.' }],
      choices: [
        { label: '대학원에 다닌다고 말씀드린다', fx: {}, lean: 'rule',
          out: [{ p: 0.55, fx: { job: 4 }, news: '팀장님이 응원한다고 하셨습니다. 일정도 조금 맞춰 주십니다.', flag: 'bossKnows' }, { p: 0.45, fx: { job: -5 }, news: '팀에서 본업에 집중하는지 궁금해한다는 말이 돌았습니다.' }] },
        { label: '개인 일정이라고만 말한다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: {}, news: '더 묻지 않으셨습니다.' }, { p: 0.4, fx: { job: -4 }, news: '다른 사람을 통해 알게 되어 팀장님이 서운해하셨습니다.' }] },
        { label: '팀장님께만 따로 말씀드리고 팀원에게는 비밀로 부탁한다', fx: { hp: -1 },
          out: [{ p: 0.7, fx: { job: 2 }, news: '팀장님이 일정을 배려해 주셨습니다.' }, { p: 0.3, fx: { job: -3 }, news: '비밀이 오래 가지 않았습니다.' }] }
      ] },
    { id: 'author', stage: 'm2', week: 14, tag: '연구윤리',
      title: '이름을 넣어 달라는 부탁',
      real: '교육부 연구윤리 지침은 기여 없는 사람에게 저자 자격을 주는 것도, 기여한 사람에게 주지 않는 것도 부당한 저자 표시로 연구부정행위에 둡니다.',
      text: '투고를 앞둔 원고를 본 팀장님이 자료 접근을 허락했으니 공저자로 이름을 넣으면 좋겠다고 하십니다. 논문 작성에는 참여하지 않으셨습니다. 직장에서 계속 일해야 합니다.',
      choices: [
        { label: '공저자로 넣는다', fx: { job: 5 },
          out: [{ p: 0.65, fx: { pub: 0 }, news: '그대로 지나갔습니다.' }, { p: 0.35, fx: { adv: -15, pub: -1, hp: -12 }, news: '학술지 편집위원회가 저자별 기여 내용을 요구했습니다. 투고를 철회했습니다.', flag: 'authorshipFlag' }] },
        { label: '감사의 글에 이름과 도움 내용을 적자고 제안한다', fx: { hp: -3 }, lean: 'rule',
          out: [{ p: 0.6, fx: { job: 1 }, news: '팀장님이 받아들이셨습니다.', flag: 'authorClean' }, { p: 0.4, fx: { job: -6 }, news: '팀장님이 서운하다고 하셨습니다. 이후 자료 접근이 까다로워졌습니다.' }] },
        { label: '지도교수님께 상의드리고 그 말씀대로 한다', fx: { hp: -2, adv: 2 }, lean: 'people',
          out: [{ p: 0.7, fx: { job: 0 }, news: '지도교수님이 팀장님께 직접 설명하는 자리를 만들어 주셨습니다.', flag: 'authorClean' }, { p: 0.3, fx: { adv: -2 }, news: '직장 일을 지도교수님께 맡겼다는 인상이 남았습니다.' }] }
      ] },
    { id: 'dup', stage: 'd1', week: 20, tag: '연구윤리',
      title: '같은 자료로 두 편',
      real: '교육부 연구윤리 지침은 이전 결과와 동일하거나 실질적으로 유사한 글을 출처 표시 없이 다시 싣는 것을 부당한 중복게재로 보고 연구부정행위에 둡니다.',
      text: '학위논문용으로 모은 설문 자료로 이미 한 편을 실었습니다. 같은 자료를 표현만 바꾸면 한 편 더 낼 수 있겠다는 생각이 듭니다. 졸업 요건 편수가 아직 모자랍니다.',
      choices: [
        { label: '표현만 바꿔 다른 학술지에 낸다', fx: { hp: -3 },
          out: [{ p: 0.5, fx: { pub: 1, rs: 2 }, news: '심사를 통과해 한 편이 더 실렸습니다.' }, { p: 0.5, fx: { pub: -1, adv: -20, hp: -14 }, news: '유사도 검사에서 먼저 실린 논문과 겹친다는 지적이 나왔습니다. 조사 절차가 시작되었습니다.', flag: 'dupFlag' }] },
        { label: '먼저 낸 논문을 인용하고 새 변수와 새 질문으로 다른 분석을 한다', fx: { hp: -14, rs: 3 }, lean: 'rule', flag: 'dupClean',
          out: [{ p: 0.55, fx: { pub: 1 }, news: '새 분석이 인정되어 게재되었습니다.' }, { p: 0.45, fx: { hp: -5 }, news: '심사자가 이전 논문과 새로움이 부족하다고 판정했습니다.' }] },
        { label: '학위논문 장으로만 쓰고 학술지에는 내지 않는다', fx: { hp: -1 }, note: '졸업 요건 편수가 모자란 채로 남음' }
      ] },
    { id: 'predatory', stage: 'm2', week: 33, tag: '투고',
      title: '빨리 실어 준다는 메일',
      real: '한국연구재단은 건전한 학술지에 논문을 싣도록 권고합니다.',
      text: '모르는 학술지에서 이름을 불러 초청 메일이 왔습니다. 2주 안에 심사하고 한 달 안에 게재한다고 합니다. 게재료는 70만 원입니다. 다음 달이 졸업 요건 확인입니다.',
      choices: [
        { label: '게재료를 내고 투고한다', fx: { hp: -3 },
          out: [{ p: 0.4, fx: { pub: 1 }, news: '실렸습니다. 학과에서 인정 학술지가 아니라고 합니다.', flag: 'weakJournal' }, { p: 0.6, fx: { pub: 1, adv: -8, rs: -4 }, news: '실렸지만 지도교수님이 학술지 목록을 보고 철회를 권하셨습니다.', flag: 'weakJournal' }] },
        { label: '지도교수님께 이 학술지를 아시는지 여쭌다', fx: { hp: -2 }, lean: 'rule', note: '이번 학기에는 심사 중인 논문이 없음',
          out: [{ p: 0.8, fx: { adv: 1, rs: -1.5 }, news: '지도교수님이 인정 학술지 몇 곳을 추천해 주셨습니다. 원고를 그 양식에 다시 맞춰야 합니다.', flag: 'journalAsked' }, { p: 0.2, fx: { adv: -2, rs: -1.5 }, news: '이런 것까지 물어야 하느냐는 표정이셨습니다.' }] },
        { label: '답하지 않고 준비하던 학술지에 투고한다', fx: { hp: -6 },
          out: [{ p: 0.6, fx: { rs: 2 }, news: '심사가 시작되었습니다. 결과까지는 몇 달이 걸립니다.' }, { p: 0.4, fx: { hp: -4 }, news: '심사 시작 뒤 한 달이 지나도 소식이 없습니다.' }] }
      ] },
    { id: 'reject', stage: 'd1', week: 38, tag: '심사',
      title: '게재 불가 통보를 받은 밤',
      real: '심사 판정은 보통 가·수정 후 게재·수정 후 재심·불가로 나뉘지만 용어와 단계는 학술지마다 다릅니다.',
      text: '밤 11시에 메일이 왔습니다. 석 달을 기다린 논문의 판정이 게재 불가입니다. 심사자는 표본 대표성과 이론적 근거를 문제 삼았습니다.',
      choices: [
        { label: '오늘은 닫고 자고 일주일 뒤에 읽는다', fx: { hp: 6 },
          out: [{ p: 0.6, fx: { rs: 2 }, news: '일주일 뒤에 읽으니 지적이 구체적이었습니다.' }, { p: 0.4, fx: { rs: -2 }, news: '일주일이 한 달이 되어 원고를 열지 못하고 있습니다.' }] },
        { label: '밤새 지적 사항을 표로 정리한다', fx: { hp: -12, rs: 3 },
          out: [{ p: 0.6, fx: { rs: 2 }, news: '다음 학술지에 낼 원고의 약한 곳이 보였습니다.' }, { p: 0.4, fx: { hp: -6 }, news: '다음 날 본업에서 졸음이 쏟아졌습니다.' }] },
        { label: '지도교수님께 메일을 드려 다음 학술지를 의논한다', fx: { hp: -2, adv: 2 },
          out: [{ p: 0.7, fx: { rs: 3 }, news: '지도교수님이 심사평을 같이 읽어 주셨습니다.', flag: 'sharedReview' }, { p: 0.3, fx: {}, news: '일정이 바쁘다는 답장이 석 주 뒤에 왔습니다.' }] }
      ] },
    { id: 'harshrev', stage: 'd2', week: 12, tag: '심사',
      title: '심사자의 무리한 수정 요구',
      alt: [{ when: function (S) { return S.flags.sharedReview; }, text: '수정 후 재심 판정이 왔습니다. 지난번 심사평을 지도교수님과 같이 읽어 둔 터라 요구가 어디서 나왔는지는 짐작이 갑니다. 심사자 2가 지금까지의 분석을 모두 버리고 다른 방법으로 다시 하라고 합니다. 표본을 새로 모으는 것에 가깝습니다.' }],
      text: '수정 후 재심 판정이 왔습니다. 심사자 2가 지금까지의 분석을 모두 버리고 다른 방법으로 다시 하라고 합니다. 표본을 새로 모으는 것에 가깝습니다.',
      choices: [
        { label: '요구대로 재분석한다', fx: { hp: -14, rs: 3 },
          out: [{ p: 0.65, fx: { pub: 1 }, news: '재심에서 통과했습니다.' }, { p: 0.35, fx: { hp: -6 }, news: '새 분석이 첫 분석과 달라져 심사자 1이 이의를 제기했습니다.' }] },
        { label: '답변서에 정중하게 이유를 들어 거절한다', fx: { hp: -6 },
          out: [{ p: 0.4, fx: { pub: 1 }, news: '편집위원장이 설명을 받아들여 게재를 결정했습니다.' }, { p: 0.6, fx: { rs: -3 }, news: '재심에서 게재 불가가 났습니다.' }] },
        { label: '이 학술지는 접고 다른 곳에 낸다', fx: { hp: -4 },
          out: [{ p: 0.5, fx: { pub: 1 }, news: '다른 학술지에서 한 번에 통과했습니다.' }, { p: 0.5, fx: { rs: -2 }, news: '새 학술지의 심사가 다시 석 달째입니다.' }] }
      ] },
    { id: 'aiuse', stage: 'd2', week: 30, tag: '연구윤리',
      title: '원고에 AI를 쓴 것을 밝힐까',
      real: '한 해외 출판사는 생성형 AI를 쓴 경우 투고 때 선언문을 따로 내게 하고 맞춤법 점검 같은 도구는 밝히지 않아도 된다고 합니다. 학술지마다 규정이 다릅니다.',
      text: '문헌 정리 초안과 영어 초록 문장 다듬기에 AI를 썼습니다. 투고 양식에 AI 사용 선언 칸이 있습니다. 칸을 비워 두면 그냥 넘어갈 수도 있어 보입니다.',
      choices: [
        { label: '쓴 범위와 도구를 그대로 적는다', fx: { hp: -1 }, lean: 'rule',
          out: [{ p: 0.7, fx: {}, news: '편집위원회가 문제 삼지 않았습니다.', flag: 'aiOpen' }, { p: 0.3, fx: { rs: -2, hp: -4 }, news: '심사자가 AI가 쓴 문장이 있는지 따로 확인하겠다고 했습니다.' }] },
        { label: '문장 다듬기만 했다며 선언 칸은 비워 둔다', fx: {},
          out: [{ p: 0.6, fx: {}, news: '그대로 심사에 들어갔습니다.' }, { p: 0.4, fx: { adv: -8, rs: -3, hp: -8 }, news: '학술지가 AI 사용 기록을 다시 확인해 정정 요구를 보냈습니다.', flag: 'aiFlag' }] },
        { label: '지도교수님께 먼저 보여 드리고 정한다', fx: { hp: -3, adv: 1 }, lean: 'people',
          out: [{ p: 0.6, fx: { rs: 1 }, news: '지도교수님이 학과 기준도 같이 알려 주셨습니다.' }, { p: 0.4, fx: {}, news: '지도교수님도 정확한 기준은 모르신다고 하십니다.' }] }
      ] },
    { id: 'lowresp', stage: 'm2', week: 22, tag: '자료 수집',
      title: '설문 응답이 모자랄 때',
      real: '익명 온라인 설문도 인간대상연구라 연구윤리 심의를 받거나 면제 여부를 확인해야 하고, 사후에는 심의를 받을 수 없다고 안내하는 대학이 있습니다.',
      text: '목표 응답 200건 중 124건입니다. 응답 기한은 일주일 남았습니다. 동료 몇 명이 이름을 바꿔 한 번 더 응답해 주겠다고 합니다.',
      choices: [
        { label: '응답 기간을 2주 연장하고 독촉을 다시 한다', fx: { hp: -8 },
          out: [{ p: 0.6, fx: { rs: 2 }, news: '171건까지 모였습니다. 분석에는 충분합니다.' }, { p: 0.4, fx: { hp: -4 }, news: '독촉 뒤에도 140건에서 멈췄습니다.' }] },
        { label: '124건으로 분석 방법을 바꿔 진행한다', fx: { hp: -6, rs: 1 },
          out: [{ p: 0.5, fx: {}, news: '표본이 작지만 가능한 분석을 찾았습니다.' }, { p: 0.5, fx: { rs: -2 }, news: '지도교수님이 표본 크기를 가장 먼저 지적하셨습니다.' }] },
        { label: '동료들의 중복 응답을 받는다', fx: {},
          out: [{ p: 0.3, fx: { pub: 0 }, news: '200건이 채워졌습니다.' }, { p: 0.7, fx: { adv: -12, rs: -4, hp: -10 }, news: '응답 기록이 겹쳐 연구윤리 문제로 번졌습니다. 자료를 쓸 수 없게 되었습니다.', flag: 'dataFlag' }] }
      ] },
    { id: 'afterdone', stage: 'comp', week: 14, tag: '학위',
      title: '수료하고 손을 놓게 되는 해',
      real: '수료 뒤에는 수업이 없고 학위논문 제출 기한은 수료 뒤 일정 연한 안으로 정한 학교가 있습니다. 연한은 학교마다 다릅니다.',
      text: '수료한 지 석 달이 지났습니다. 수업도 학점도 마감도 없고, 논문을 쓰지 않아도 아무도 확인하지 않습니다. 본업이 바쁜 시기입니다.',
      alt: [{ when: function (S) { return !!S.flags.advCheck; }, text: '수료한 지 석 달이 지났습니다. 수업도 학점도 마감도 없지만 이번 주에 지도교수님과 잡아 둔 진도 면담이 있습니다. 가져갈 원고가 아직 없습니다. 본업이 바쁜 시기입니다.' }],
      choices: [
        { label: '매주 토요일 오전을 논문 시간으로 정한다', fx: { hp: -5, rs: 3 },
          out: [{ p: 0.6, fx: { rs: 2 }, news: '석 달째 지키고 있습니다.', flag: 'weeklyDraft' }, { p: 0.4, fx: { hp: -4 }, news: '네 번째 토요일에 가족 일이 겹쳐 흐름이 끊겼습니다.' }] },
        { label: '연구 모임에 다시 나간다', fx: { hp: -3, adv: 2, rs: 2 } },
        { label: '이번 해는 본업에 집중하고 내년으로 미룬다', fx: { job: 5 },
          out: [{ p: 0.5, fx: { rs: -3 }, news: '내년이 되자 처음부터 다시 읽어야 했습니다.' }, { p: 0.5, fx: { rs: -6, adv: -4 }, news: '지도교수님과 연락이 석 달째 끊겼습니다.' }] }
      ] },
    { id: 'promotion', stage: 'thesis', week: 6, tag: '본업',
      title: '승진 기회와 학위논문 학기',
      text: '팀장님이 다음 분기에 승진 대상자로 이름을 올리겠다고 하십니다. 해외 출장 프로젝트를 맡아야 합니다. 일정이 학위논문 심사 준비 기간과 겹칩니다.',
      choices: [
        { label: '프로젝트를 맡는다', fx: { job: 8, hp: -12 },
          out: [{ p: 0.5, fx: { rs: -4, adv: -4 }, news: '논문 수정 일정이 한 학기 밀렸습니다.' }, { p: 0.5, fx: { rs: -2 }, news: '출장 중에도 밤마다 원고를 열었습니다. 일정은 지켰습니다.' }] },
        { label: '이번에는 사양하고 논문에 집중한다', fx: { rs: 4, hp: -4 }, flag: 'declinedPromo', lean: 'craft',
          out: [{ p: 0.6, fx: { job: -3 }, news: '팀장님이 다음 기회를 약속하셨습니다.' }, { p: 0.4, fx: { job: -8 }, news: '그 자리에는 다른 사람이 올라갔습니다.' }] },
        { label: '프로젝트는 맡고 논문 심사를 한 학기 미룬다', fx: { job: 6, rs: -3, adv: -3 }, note: '졸업이 한 학기 늦어짐' }
      ] },
    { id: 'family', stage: 'd2', week: 20, tag: '가족',
      title: '가족 행사와 학회 발표',
      text: '학회 발표 날짜가 아버지 칠순 잔치와 같은 토요일입니다. 발표는 오전 10시고 잔치는 오후 1시입니다. 두 곳은 차로 세 시간 떨어져 있습니다.',
      choices: [
        { label: '발표를 마치고 서둘러 간다', fx: { hp: -12, adv: 1 },
          out: [{ p: 0.5, fx: { rs: 3 }, news: '잔치 끝자락에 도착해 케이크를 같이 잘랐습니다.' }, { p: 0.5, fx: { hp: -4 }, news: '교통이 막혀 식사 자리에는 못 갔습니다.' }] },
        { label: '발표를 다른 사람에게 맡기거나 서면으로 대신한다', fx: { rs: -2, adv: -2, hp: 4 },
          out: [{ p: 0.7, fx: {}, news: '잔치에서 오랜만에 가족과 한참 이야기했습니다.' }, { p: 0.3, fx: {}, news: '발표를 대신해 준 분께 연락을 드려야 합니다.' }] },
        { label: '발표 일정을 바꿔 달라고 학회에 요청한다', fx: { hp: -3 },
          out: [{ p: 0.4, fx: { rs: 1 }, news: '오후 세션으로 옮겨졌습니다.' }, { p: 0.6, fx: { adv: -2 }, news: '일정을 바꿀 수 없다는 답이 왔습니다.' }] }
      ] },
    { id: 'advassist', stage: 'd2', week: 6, tag: '지도교수',
      title: '지도교수의 과제 보조 부탁',
      text: '지도교수님이 새 연구 과제의 자료 정리를 맡아 달라고 하십니다. 시급은 따로 없고 보고서에 이름을 올려 주시겠다고 합니다. 이번 학기에는 학위논문 설계가 남았습니다.',
      choices: [
        { label: '맡는다', fx: { adv: 6, hp: -8 }, flag: 'advAssist', note: '학위논문 설계가 한 달 늦어질 수 있음',
          out: [{ p: 0.6, fx: { rs: 1 }, news: '과제 자료가 내 논문에도 도움이 되었습니다.' }, { p: 0.4, fx: { rs: -3 }, news: '과제 마감이 내 논문 일정과 겹쳤습니다.' }] },
        { label: '이번 학기는 어렵다고 말씀드린다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: { adv: -1 }, news: '지도교수님이 이해한다고 하셨습니다.' }, { p: 0.4, fx: { adv: -6 }, news: '지도교수님이 말없이 다른 후배에게 부탁하셨습니다.' }] },
        { label: '절반만 맡겠다고 제안한다', fx: { hp: -4 },
          out: [{ p: 0.6, fx: { adv: 2 }, news: '지도교수님이 그 정도로 하자고 하셨습니다.' }, { p: 0.4, fx: { adv: -2 }, news: '반쪽짜리 도움이라 일정이 어긋났습니다.' }] }
      ] },
    { id: 'firstclass', stage: 'a1', week: 10, tag: '강의',
      title: '학위 뒤 첫 강의 제안',
      real: '교육공무원이 대학 강의를 하려면 보수와 횟수에 관계없이 학교장의 사전 허가가 필요하다고 설명하는 교육 전문지가 있습니다. 직장마다 규정이 다릅니다.',
      text: '학과 사무실에서 다음 학기 교양 강좌 하나를 맡아 달라고 연락이 왔습니다. 강의료는 적고 수강생은 60명입니다. 직장에 겸직 가능 여부를 먼저 확인해야 합니다.',
      choices: [
        { label: '직장에 겸직을 신청하고 맡는다', fx: { hp: -8, rs: 3 }, flag: 'sideJob',
          out: [{ p: 0.6, fx: { adv: 2 }, news: '허락을 받았습니다. 첫 강의 평가는 무난했습니다.' }, { p: 0.4, fx: { job: -6 }, news: '직장에서 겸직 신청이 곱게 보이지 않았습니다.' }] },
        { label: '이번 학기는 사양한다', fx: {},
          out: [{ p: 0.5, fx: {}, news: '다음 학기에 다시 연락이 왔습니다.' }, { p: 0.5, fx: { rs: -2 }, news: '그 강좌는 다른 사람에게 갔습니다.' }] },
        { label: '직장 규정부터 확인하고 답을 한 주 미룬다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: {}, news: '학과가 한 주 기다려 주었습니다.' }, { p: 0.4, fx: { rs: -1 }, news: '학과가 다른 분께 먼저 부탁했습니다.' }] }
      ] },
    { id: 'junior', stage: 'a3', week: 16, tag: '연구',
      title: '후배의 공동연구 제안',
      real: '공저 논문의 실적 인정 비율은 저자 수와 순서에 따라 학교마다 다르게 정합니다.',
      text: '대학원 후배이면서 같은 팀에 있는 후배가 연구 아이디어를 가지고 찾아왔습니다. 자료는 후배가 갖고 있고 분석은 내가 도울 수 있습니다. 제1저자는 누구로 할지 정하지 않았습니다.',
      alt: [{ when: function (S) { return S.flags.authorshipFlag; }, text: '대학원 후배이면서 같은 팀에 있는 후배가 연구 아이디어를 가지고 찾아왔습니다. 자료는 후배가 갖고 있고 분석은 내가 도울 수 있습니다. 예전에 저자 기여 확인 요구를 받고 투고를 철회한 일이 있어서 순서는 먼저 정하고 싶습니다.' }],
      choices: [
        { label: '후배를 제1저자로 하고 교신저자를 맡는다', fx: { hp: -8, adv: 1, job: 3 },
          out: [{ p: 0.65, fx: { pub: 1, rs: 2 }, news: '논문이 실렸습니다. 후배가 고맙다고 했습니다.' }, { p: 0.35, fx: { hp: -6 }, news: '후배의 원고를 몇 차례 다시 고쳐 주었는데 심사에서 떨어졌습니다.' }] },
        { label: '기여한 만큼 나눠 저자 순서를 처음에 문서로 적어 둔다', fx: { hp: -4, job: 1 }, lean: 'rule',
          out: [{ p: 0.7, fx: { pub: 1 }, news: '순서가 분명해 작업이 순조로웠습니다.' }, { p: 0.3, fx: {}, news: '후배가 순서에 서운해해 공동연구가 중단되었습니다.' }] },
        { label: '이번에는 어렵다고 말하고 조언만 한다', fx: { job: -3 },
          out: [{ p: 0.6, fx: { rs: -1 }, news: '후배가 이해했습니다.' }, { p: 0.4, fx: { rs: -2 }, news: '후배가 다른 연구자와 이 연구를 시작했습니다.' }] }
      ] },
    { id: 'lastday', stage: 'a5', week: 40, tag: '전임',
      title: '전임 공고 마감 전날',
      real: '전임 초빙 공고의 지원 자격과 업적 기준은 학교마다 다릅니다.',
      text: '관심 있던 학교의 전임 공고가 내일 정오에 마감됩니다. 서류는 이틀 전부터 쓰고 있었는데 연구계획서가 아직 두 쪽 모자랍니다. 내일은 본업의 중요한 회의가 아침에 있습니다.',
      choices: [
        { label: '밤을 새워 제출한다', fx: { hp: -16, rs: 2 }, lean: 'craft',
          out: [{ p: 0.2, fx: { rs: 8 }, news: '서류 심사를 통과했습니다.' }, { p: 0.8, fx: { rs: 1 }, news: '서류 단계에서 끝났습니다. 서류 준비 경험이 남았습니다.' }] },
        { label: '이번 공고는 접고 다음을 준비한다', fx: { hp: 4 },
          out: [{ p: 0.5, fx: { rs: 1 }, news: '다음 공고를 위해 서류 틀을 미리 만들었습니다.' }, { p: 0.5, fx: { rs: -2 }, news: '다음 공고가 올해는 나오지 않았습니다.' }] },
        { label: '연구계획서를 줄여 오늘 밤 제출하고 내일 회의에 간다', fx: { hp: -8 },
          out: [{ p: 0.25, fx: { rs: 5 }, news: '줄인 계획서도 통과했습니다.' }, { p: 0.75, fx: { rs: 0 }, news: '서류에서 떨어졌지만 회의는 무사히 마쳤습니다.' }] }
      ] },

    /* ---------- 7차: 값을 치르는 고르기와 이어지는 일 ---------- */
    { id: 'irb', stage: 'm2', week: 6, tag: '연구윤리',
      title: '설문을 돌리기 전에',
      text: '석사 학위논문용 설문을 다음 주에 직장 동료들에게 돌리려 합니다. 대학 IRB는 심의에 몇 주가 걸린다고 안내합니다. 익명 설문이라 면제일 수도 있다는 말을 선배에게 들었습니다.',
      choices: [
        { label: 'IRB에 심의를 신청하고 배포를 미룬다', fx: { hp: -1, rs: -1 }, flag: 'irbOK', lean: 'rule',
          out: [{ p: 0.7, fx: { rs: 2, adv: 1 }, news: '3주 뒤 승인되었습니다. 승인번호를 받아 두었습니다.' },
                { p: 0.3, fx: { rs: -1, hp: -2 }, news: '보완 요청이 한 번 오고 배포가 한 달 밀렸습니다.' }] },
        { label: '면제 대상인지 IRB 사무국에 먼저 문의한다', fx: { hp: -1 }, lean: 'rule',
          out: [{ p: 0.6, fx: { rs: 1 }, news: '면제 확인서를 받고 바로 배포했습니다.', flag: 'irbOK' },
                { p: 0.4, fx: { rs: -1 }, news: '심의 대상이라는 답이 왔고 문의에 한 주를 썼습니다.' }] },
        { label: '면제일 것으로 보고 일단 배포한다', fx: { rs: 2 }, flag: 'noIrb', note: '투고 때 승인번호 칸이 빈 자료가 됨',
          out: [{ p: 0.3, fx: { adv: -3 }, news: '지도교수님이 승인번호를 물으셨습니다. 아직 없다고 답했습니다.' },
                { p: 0.7, fx: {}, news: '설문이 이틀 만에 모였습니다.' }] }
      ] },
    { id: 'firstauthor', stage: 'd1', week: 8, tag: '저자',
      title: '제1저자 자리',
      text: '같은 연구실 선배가 내 설문 자료로 논문을 쓰자고 합니다. 설계와 자료 수집, 분석은 내가 했고 선배는 서론 초안을 맡겠다고 합니다. 선배는 졸업 요건에 제1저자 실적이 필요하다며 그 자리를 부탁합니다. 교신저자는 지도교수님입니다.',
      choices: [
        { label: '제1저자를 양보한다', fx: { adv: 2, rs: -3 }, flag: 'ceded', lean: 'people', note: '내 이름은 공저자 자리로 가고 졸업 요건의 제1저자 칸은 비게 됨',
          out: [{ p: 0.6, fx: { pub: 1 }, news: '논문이 실렸습니다. 내 이름은 두 번째 자리입니다.' },
                { p: 0.4, fx: {}, news: '선배의 원고 수정이 길어져 아직 심사 중입니다.' }] },
        { label: '기여 내용을 표로 정리해 지도교수님께 순서를 정해 달라 한다', fx: { hp: -2, rs: 2 }, lean: 'rule',
          out: [{ p: 0.6, fx: { adv: 1, pub: 1 }, news: '지도교수님이 분석을 한 사람이 제1저자라고 정리해 주셨습니다. 선배는 서운해했습니다.' },
                { p: 0.4, fx: { adv: -2 }, news: '지도교수님이 둘이 먼저 합의하라고 하셨습니다. 선배와 어색해졌습니다.' }] },
        { label: '내가 제1저자를 맡고 선배에게는 다음 논문 제1저자를 제안한다', fx: { hp: -1, rs: 3 },
          out: [{ p: 0.5, fx: { pub: 1 }, news: '선배가 받아들였습니다. 다음 논문 계획도 적어 두었습니다.' },
                { p: 0.5, fx: { adv: -2, hp: -2 }, news: '선배가 다음 약속은 믿기 어렵다며 연구실에서 말을 아낍니다.' }] }
      ] },
    { id: 'irbNumber', stage: 'd1', week: 30, tag: '투고',
      cond: function (S) { return !!S.flags.noIrb; },
      title: '승인번호를 적는 칸',
      text: '투고 규정에 사람을 대상으로 한 연구는 IRB 승인번호나 면제 확인서를 적으라고 되어 있습니다. 석사 때 모은 설문 자료에는 둘 다 없습니다. 지도교수님께는 말씀드리지 않았습니다.',
      choices: [
        { label: '대학 IRB에 지금이라도 확인이 되는지 문의한다', fx: { hp: -3 },
          out: [{ p: 0.5, fx: { rs: 1 }, news: '사후 승인은 없고, 모은 자료를 다시 쓰는 연구로 새로 심의를 받으라는 안내를 받았습니다.' },
                { p: 0.5, fx: { adv: -3, rs: -3 }, news: '이미 모은 자료는 심의를 받을 수 없다고 합니다. 그 자료는 투고에 쓰지 못합니다.' }] },
        { label: '지도교수님께 사실대로 말씀드리고 방법을 여쭌다', fx: { hp: -2, adv: -2 }, lean: 'rule',
          out: [{ p: 0.7, fx: { rs: 1 }, news: '지도교수님이 IRB와 통화해 같은 주제로 승인받고 새로 모으는 계획을 세워 주셨습니다.' },
                { p: 0.3, fx: { adv: -4 }, news: '지도교수님이 처음부터 확인하지 않았느냐고 하셨습니다.' }] },
        { label: '승인번호 칸은 비워 두고 투고한다', fx: {},
          out: [{ p: 0.5, fx: {}, news: '접수가 되어 심사에 들어갔습니다.' },
                { p: 0.5, delay: 6, fx: { rs: -3, adv: -8, hp: -6 }, news: '편집위원회가 승인 서류를 요구했고 내지 못해 투고가 반려되었습니다.' }] }
      ] },
    { id: 'nullresult', stage: 'thesis', week: 12, tag: '분석',
      title: '가설이 맞지 않게 나온 분석',
      text: '학위논문의 핵심 가설이 분석에서 유의하지 않게 나왔습니다. 처음 생각하지 않았던 변수 하나에서는 뚜렷한 차이가 보입니다. 연구실 선배는 결과를 보고 가설을 고쳐 쓰는 것을 HARKing이라 부른다며 조심하라고 합니다.',
      choices: [
        { label: '새 변수에 맞춰 가설을 다시 쓰고 처음부터 그런 연구였던 것으로 적는다', fx: { rs: 1 },
          out: [{ p: 0.5, fx: {}, news: '심사 전까지는 아무도 묻지 않았습니다.' },
                { p: 0.5, delay: 10, fx: { adv: -6, rs: -4 }, news: '심사위원이 연구계획서의 가설과 다르다는 점을 짚었습니다.' }] },
        { label: '가설이 지지되지 않았다고 그대로 쓰고 이유를 논의에 쓴다', fx: { hp: -3, rs: 2 }, lean: 'rule', flag: 'honestResult',
          out: [{ p: 0.6, fx: { adv: 2 }, news: '지도교수님이 지지되지 않은 결과도 논문이 된다고 하셨습니다.' },
                { p: 0.4, fx: { hp: -3 }, news: '논의 부분을 두 번 다시 썼습니다.' }] },
        { label: '새 변수는 탐색 결과로 따로 적고 가설 검증과 나눠 쓴다', fx: { hp: -4, rs: 3 }, lean: 'rule', flag: 'honestResult',
          out: [{ p: 0.6, fx: { rs: 2, adv: 2 }, news: '심사위원이 탐색 결과를 따로 적은 점을 좋게 봤습니다.' },
                { p: 0.4, fx: { hp: -3 }, news: '분량이 늘어 장 구성을 다시 짰습니다.' }] }
      ] },
    { id: 'plagcheck', stage: 'thesis', week: 20, tag: '연구윤리',
      title: '표절 검사에 나온 내 문장',
      alt: [{ when: function (S) { return S.flags.dupFlag; }, text: '학위논문 표절 검사를 돌렸더니 서론 일부가 내가 먼저 실은 논문과 겹친다고 나옵니다. 예전에 중복게재 지적을 받은 일이 있어 학과가 이번 결과를 더 자세히 본다고 합니다. 이전 논문을 학위논문에 활용하는 규정은 아직 읽지 않았습니다. 제출까지 3주가 남았습니다.' }],
      text: '학위논문 표절 검사를 돌렸더니 서론 일부가 내가 먼저 실은 논문과 겹친다고 나옵니다. 수치가 학교 기준보다 높으면 연구부정행위 점검 대상이 될 수 있다고 학과 안내문에 적혀 있습니다. 이전 논문을 학위논문에 활용하는 규정은 아직 읽지 않았습니다. 제출까지 3주가 남았습니다.',
      choices: [
        { label: '겹치는 문장을 새로 써서 줄인다', fx: { hp: -6, rs: 2 },
          out: [{ p: 0.7, fx: {}, news: '다시 돌린 검사에서 기준 아래로 내려왔습니다.' },
                { p: 0.3, fx: { hp: -3 }, news: '문장을 바꾸자 논리 연결이 어색해져 장 하나를 다시 읽어야 했습니다.' }] },
        { label: '이전 논문에서 가져온 부분임을 밝히고 학과 규정에 맞게 출처를 적는다', fx: { hp: -2, rs: -1 }, lean: 'rule',
          out: [{ p: 0.7, fx: { adv: 1 }, news: '규정대로 출처를 적자 문제없이 넘어갔습니다.', flag: 'plagCited' },
                { p: 0.3, fx: { hp: -2, adv: -1 }, news: '학과에서 이전 논문 활용 부분을 표로 정리해 내라고 했습니다.' }] },
        { label: '검사 결과는 그대로 두고 제출한다', fx: { hp: 2 },
          out: [{ p: 0.4, fx: {}, news: '심사에서 지적이 없었습니다.' },
                { p: 0.6, delay: 6, fx: { adv: -10, rs: -4, hp: -6 }, news: '심사위원이 검사 결과를 요구했고 점검 절차가 시작되었습니다.' }] }
      ] },
    { id: 'needfirst', stage: 'comp', week: 30, tag: '졸업 요건',
      cond: function (S) { return !!S.flags.ceded; },
      title: '비어 있는 제1저자 칸',
      text: '학과 졸업 요건 점검표에 KCI 등재지 제1저자 논문 한 편이 적혀 있습니다. 내 논문은 모두 공저자 자리입니다. 선배는 이미 졸업해 연락이 뜸합니다. 학위논문 해가 곧 시작됩니다.',
      choices: [
        { label: '새 논문을 혼자 서둘러 쓴다', fx: { hp: -4, rs: 2 },
          out: [{ p: 0.5, fx: { pub: 1 }, delay: 12, news: 'KCI 등재지에 실렸고 제1저자 요건을 채웠습니다.' },
                { p: 0.5, fx: { rs: -2 }, news: '수정 후 재심 판정이 나와 학위논문 일정과 겹쳤습니다.' }] },
        { label: '공저 논문의 기여도를 소명할 수 있는지 학과에 문의한다', fx: { hp: -2 },
          out: [{ p: 0.4, fx: { rs: 1 }, news: '기여 내용을 적은 확인서를 내면 인정하는 길이 있다는 답을 받았습니다.' },
                { p: 0.6, fx: { adv: -1 }, news: '학과 요건은 저자 순서로만 본다는 답이었습니다.' }] },
        { label: '지도교수님께 제1저자로 쓸 공동 논문 한 편을 부탁한다', fx: { adv: -2 },
          out: [{ p: 0.6, fx: { pub: 1, adv: 1 }, delay: 10, news: '지도교수님이 내가 제1저자인 논문을 같이 쓰자고 하셨습니다.' },
                { p: 0.4, fx: { adv: -3 }, news: '지도교수님이 스스로 해결할 문제라고 하셨습니다.' }] }
      ] },
    { id: 'labnote', stage: 'a1', week: 22, tag: '연구비',
      title: '협약서에 적힌 연구노트',
      text: '연구과제에 공동연구원으로 참여하게 되었습니다. 과제 협약서에는 연구노트를 작성해 보관하라는 조항이 있습니다. 내 분석 기록은 컴퓨터 파일 이름에만 남아 있고 날짜별 기록은 없습니다. 이번 주에 책임자 회의가 있습니다.',
      choices: [
        { label: '오늘부터 날짜별로 쓰고 지난 기록은 파일 기록을 보고 복원해 둔다', fx: { hp: -4 }, lean: 'rule',
          out: [{ p: 0.7, fx: { adv: 4 }, news: '책임자가 내 기록 방식을 다른 연구원에게도 소개했습니다.', flag: 'noteKept' },
                { p: 0.3, fx: {}, news: '복원한 기록은 날짜가 흐릿하지만 쓸 수는 있었습니다.' }] },
        { label: '책임자에게 양식을 먼저 묻고 정해지면 쓴다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { adv: 1 }, news: '책임자가 양식을 보내 주었고 그날부터 썼습니다.' },
                { p: 0.5, fx: { adv: -1 }, news: '양식이 오지 않은 채 몇 달이 갔습니다.', flag: 'noNote' }] },
        { label: '분석이 끝난 뒤 한꺼번에 정리한다', fx: { rs: 2, adv: -2 }, flag: 'noNote', note: '그동안의 날짜별 기록은 비어 있게 됨' }
      ] },
    { id: 'twosubmit', stage: 'a1', week: 34, tag: '투고',
      title: '석 달째 소식 없는 투고',
      alt: [{ when: function (S) { return S.flags.aiFlag || S.flags.dupFlag; }, text: 'KCI 등재지에 낸 원고가 심사 석 달째입니다. 심사 의견은 한 줄도 오지 않았습니다. 이번 학기 안에 실적이 필요합니다. 예전에 정정과 조사 요구를 받은 뒤라 이번에는 투고 규정을 끝까지 읽었습니다. 영어로 바꿔 SSCI 학술지에도 내고 싶지만 두 학술지 규정에는 다른 곳에서 심사 중인 원고는 낼 수 없다고 적혀 있습니다.' }],
      text: 'KCI 등재지에 낸 원고가 심사 석 달째입니다. 심사 의견은 한 줄도 오지 않았습니다. 이번 학기 안에 실적이 필요합니다. 같은 원고를 영어로 바꿔 SSCI 학술지에도 내고 먼저 되는 곳에 싣고 싶습니다. 두 학술지 투고 규정에는 다른 곳에서 심사 중인 원고는 낼 수 없다고 적혀 있습니다.',
      choices: [
        { label: '두 곳에 동시에 투고한다', fx: {},
          out: [{ p: 0.4, fx: { pub: 1, rs: 3 }, delay: 8, news: '한 곳에서만 결과가 와 그대로 실렸습니다.' },
                { p: 0.6, delay: 8, fx: { rs: -4, adv: -8, hp: -6 }, news: '두 학술지 편집위원회가 같은 원고라는 것을 확인했습니다. 한 곳은 이후 투고를 받지 않겠다고 했습니다.' }] },
        { label: '편집위원회에 심사 진행 상황을 문의한다', fx: { hp: -1, rs: -1.5 }, flag: 'askedEditor', lean: 'rule', note: '이번 학기 안에 실적이 생기지 않을 수 있음',
          out: [{ p: 0.6, fx: { rs: 2.5 }, news: '심사자 한 명이 늦어지고 있었고 편집위원회가 다음 주까지 결과를 주기로 했습니다.' },
                { p: 0.4, fx: {}, news: '정해진 심사 기간 안이라며 기다려 달라는 답이 왔습니다.' }] },
        { label: '철회서를 내고 다른 학술지에 투고한다', fx: { hp: -3, rs: -1 }, lean: 'rule',
          out: [{ p: 0.5, fx: { pub: 1 }, delay: 10, news: '다른 학술지에서 수정 후 게재 판정을 받았습니다.' },
                { p: 0.5, fx: { rs: -1 }, news: '철회 전날 처음 학술지에서 수정 후 게재 판정을 냈다는 것을 나중에 알았습니다.' }] }
      ] },
    { id: 'audit', stage: 'a3', week: 28, tag: '정산',
      cond: function (S) { return !!S.flags.noNote; },
      title: '정산 점검에 나온 연구노트',
      text: '과제가 끝나 연구비 정산 점검을 받습니다. 점검 담당자가 협약서대로 연구노트를 내 달라고 합니다. 인건비를 받은 달의 연구 기록이 필요하다고 합니다. 점검 결과는 소속 기관에도 통보됩니다. 내 기록은 몇 달 치가 비어 있습니다.',
      choices: [
        { label: '남은 파일과 메일을 보고 날짜를 맞춰 새로 쓰고 작성 시점을 적어 낸다', fx: { hp: -4 }, lean: 'rule',
          out: [{ p: 0.6, fx: { adv: -1, job: 1 }, news: '작성 시점을 밝힌 기록이라 보완 의견만 받았습니다.' },
                { p: 0.4, fx: { adv: -3, rs: -1, job: -5 }, news: '나중에 쓴 기록이라 증빙으로 인정하기 어렵다는 말을 들었습니다.' }] },
        { label: '책임자에게 사정을 말하고 정산 담당 부서와 함께 방법을 찾는다', fx: { hp: -2, adv: -3, job: -2 }, lean: 'people',
          out: [{ p: 0.6, fx: {}, news: '보완 서류로 처리하기로 했습니다.' },
                { p: 0.4, delay: 6, fx: { adv: -4, job: -4 }, news: '책임자가 과제 평가에 감점이 있었다고 알려 왔습니다.' }] },
        { label: '그해 받은 인건비 일부를 돌려내겠다고 한다', fx: { hp: -2, rs: -3, adv: 1, coin: -6 }, lean: 'rule',
          out: [{ p: 0.7, fx: { adv: 1, job: 3 }, news: '감점 없이 정리되었습니다. 그해 인건비 일부를 반납했습니다.' },
                { p: 0.3, fx: {}, news: '반납했는데도 기록이 부족하다는 지적은 남았습니다.' }] }
      ] },

    /* ---------- v13 6단계: 학위 뒤 5년·10년 ---------- */
    { id: 'grantlead', stage: 'a5', week: 22, tag: '연구비',
      title: '연구과제 책임자로 신청할까',
      real: '연구과제 공모는 책임자의 최근 논문 실적과 연구비 관리 경력을 심사 항목으로 두는 경우가 많습니다.',
      text: '소규모 연구과제 공모가 나왔습니다. 책임자로 신청하려면 연구계획서와 예산 계획서를 한 달 안에 써야 합니다. 책임자가 되면 연구 성과뿐 아니라 정산과 보고도 내가 맡습니다. 본업 일정은 줄지 않습니다.',
      alt: [{ when: function (S) { return !!S.flags.noteKept; }, text: '소규모 연구과제 공모가 나왔습니다. 책임자로 신청하려면 연구계획서와 예산 계획서를 한 달 안에 써야 합니다. 예전 과제에서 연구노트를 날짜별로 쓰던 습관이 남아 있어 정산 준비가 겁나지는 않습니다. 본업 일정은 줄지 않습니다.' }],
      choices: [
        { label: '책임자로 신청한다', fx: { hp: -14, rs: 4 },
          out: [{ p: 0.35, fx: { rs: 10, job: 2 }, news: '과제에 선정되었습니다. 팀에서도 소식이 퍼졌습니다.' }, { p: 0.65, fx: { rs: 1 }, news: '선정되지 못했지만 계획서는 다음 공모에 쓸 수 있습니다.' }] },
        { label: '연구노트와 정산 계획을 구체적으로 적어 책임자로 신청한다', fx: { hp: -13, rs: 3 }, lean: 'rule',
          when: function (S) { return !!S.flags.noteKept; },
          out: [{ p: 0.45, fx: { rs: 9, job: 2 }, news: '기록 관리 계획이 구체적이라는 평을 받으며 선정되었습니다.' }, { p: 0.55, fx: { rs: 1 }, news: '선정되지 못했지만 기록 관리 계획은 좋은 평을 받았습니다.' }] },
        { label: '아는 교수님 과제에 공동연구원으로만 들어간다', fx: { hp: -5, rs: 2 },
          out: [{ p: 0.7, fx: { rs: 3 }, news: '맡은 분석 부분은 무리 없이 끝났습니다.' }, { p: 0.3, fx: { job: -2 }, news: '과제 회의가 본업 시간과 겹치는 날이 있었습니다.' }] },
        { label: '이번 공모는 넘기고 본업과 논문에 집중한다', fx: { hp: 5, rs: -3 }, lean: 'self' }
      ] },
    { id: 'reviewreq', stage: 'a5', week: 30, tag: '심사',
      title: '내 주제와 겹치는 원고의 심사 요청',
      real: '학술지는 심사 중인 원고의 내용을 외부에 쓰지 않고 이해상충이 있으면 알리도록 요구합니다.',
      text: '학술지 편집위원회에서 심사를 맡아 달라는 메일이 왔습니다. 원고는 내가 지금 쓰는 논문과 연구 질문이 거의 같습니다. 답은 사흘 안에 줘야 합니다. 심사를 맡으면 상대 원고의 방법을 알게 됩니다.',
      alt: [{ when: function (S) { return !!S.flags.askedEditor; }, text: '학술지 편집위원회에서 심사를 맡아 달라는 메일이 왔습니다. 예전에 편집위원회에 문의하고 답을 받아 본 적이 있어 어디에 물으면 되는지는 압니다. 원고는 내가 지금 쓰는 논문과 연구 질문이 거의 같습니다. 답은 사흘 안에 줘야 합니다. 심사를 맡으면 상대 원고의 방법을 알게 됩니다.' }],
      choices: [
        { label: '겹치는 점을 편집위원회에 알리고 맡을지 판단을 부탁한다', fx: { hp: -3, rs: -1 }, lean: 'rule',
          out: [{ p: 0.6, fx: { job: 1 }, news: '편집위원회가 다른 심사자를 찾겠다고 했습니다. 내 논문 일정은 그대로입니다.' }, { p: 0.4, fx: { rs: 2 }, news: '편집위원회가 이 연구에 관여하지 않은 형태로 심사를 맡겨 주었습니다.' }] },
        { label: '이해상충이 없다고 보고 맡아서 심사한다', fx: { hp: -9, rs: 3 },
          out: [{ p: 0.6, fx: { rs: 2 }, news: '심사 의견을 냈고 내 논문 서론의 설명도 정리되었습니다.' }, { p: 0.4, fx: { rs: -5, adv: -4 }, delay: 12, news: '나중에 두 논문의 방법이 비슷하다는 말이 나왔고 내 논문 투고 때 해명을 요구받았습니다.' }] },
        { label: '바쁘다고 사양한다', fx: { hp: 3, rs: -2 }, lean: 'self' }
      ] },
    { id: 'evalrule', stage: 'a10', week: 5, tag: '평가',
      title: '인사 평가 항목 의견 수렴',
      text: '인사팀이 내년 평가 항목에 대한 의견을 모으고 있습니다. 지금 항목에는 논문이나 학술 활동이 들어 있지 않습니다. 논문 실적을 항목에 넣자고 하면 팀 안에서 나만 유리하다는 말이 나올 수 있습니다. 의견 제출은 이번 주까지입니다.',
      alt: [{ when: function (S) { return !!S.flags.declinedPromo; }, text: '인사팀이 내년 평가 항목에 대한 의견을 모으고 있습니다. 지금 항목에는 논문이나 학술 활동이 들어 있지 않습니다. 예전에 승진 제안을 사양한 일이 인사 기록에 아직 남아 있어, 연구 실적을 내세우면 본업에 소극적이라는 인상이 굳을 수 있습니다. 의견 제출은 이번 주까지입니다.' }],
      choices: [
        { label: '논문과 학술 활동을 평가 항목에 넣자고 제안한다', fx: { hp: -4, rs: 3, job: -5 },
          out: [{ p: 0.4, fx: { job: 6 }, news: '인사팀이 학술 활동을 가점 항목으로 넣겠다고 했습니다.' }, { p: 0.6, fx: { job: -2 }, news: '제안은 받아들여지지 않았고 팀에서 말이 돌았습니다.' }] },
        { label: '본업 성과를 구체적으로 설명하는 항목 개선안을 낸다', fx: { hp: -3, job: 4 }, lean: 'people',
          out: [{ p: 0.6, fx: { job: 3 }, news: '인사팀이 개선안을 반영했고 팀원들도 환영했습니다.' }, { p: 0.4, fx: {}, news: '다음 평가 때 다시 검토하겠다는 답을 받았습니다.' }] },
        { label: '의견을 내지 않는다', fx: { hp: 2, job: -1 }, lean: 'self' }
      ] },
    { id: 'juniordata', stage: 'a10', week: 22, tag: '연구윤리',
      title: '후배 분석 표의 이상한 숫자',
      real: '자료를 연구자 임의로 고치거나 지우는 것은 연구부정행위에 해당한다고 연구윤리 지침에 적혀 있습니다.',
      text: '같은 팀 후배가 발표 자료의 분석 표를 봐 달라고 합니다. 대조 집단의 값이 모두 비슷하게 맞춰져 있습니다. 후배는 이상치를 빼서 정리했다고만 말합니다. 발표는 다음 주 팀 보고회이고 팀장님도 참석하십니다.',
      alt: [{ when: function (S) { return !!S.flags.authorClean; }, text: '같은 팀 후배가 발표 자료의 분석 표를 봐 달라고 합니다. 예전에 저자 표시를 분명히 해 둔 경험이 있어 후배에게도 자료 처리 기록을 남기자는 말은 꺼내기 쉽습니다. 대조 집단의 값이 모두 비슷하게 맞춰져 있고 후배는 이상치를 뺐다고만 말합니다. 발표는 다음 주 팀 보고회입니다.' }],
      choices: [
        { label: '원자료와 처리 기록을 같이 보고 빼낸 값을 표에 밝히도록 돕는다', fx: { hp: -10, job: 2 }, lean: 'rule',
          out: [{ p: 0.6, fx: { job: 3 }, news: '후배가 처리 기록을 표 아래에 적고 발표했습니다. 팀장님이 기록 방식을 칭찬했습니다.' }, { p: 0.4, fx: { job: -2 }, news: '후배가 자기를 의심한다며 한동안 말을 줄였습니다.' }] },
        { label: '팀장님께 먼저 상황을 알린다', fx: { hp: -3, job: -4 }, lean: 'people',
          out: [{ p: 0.5, fx: { job: 4 }, news: '팀장님이 발표를 한 주 미루고 후배와 같이 자료를 보게 했습니다.' }, { p: 0.5, fx: { job: -3 }, news: '후배와의 관계가 서먹해졌고 팀에서도 말이 돌았습니다.' }] },
        { label: '내 이름이 들어가지 않은 발표라 말없이 넘긴다', fx: { hp: 2, job: 1 },
          out: [{ p: 0.5, fx: {}, news: '발표는 아무 일 없이 끝났습니다.' }, { p: 0.5, delay: 12, fx: { job: -8, hp: -4 }, news: '보고회 뒤 표의 값이 맞지 않는다는 문의가 왔고 팀 전체가 점검을 받았습니다.' }] }
      ] },
    { id: 'keynote', stage: 'a10', week: 38, tag: '학회',
      title: '팀 마감 주간의 학회 발표 초청',
      text: '학회에서 기획 세션 발표를 맡아 달라는 초청이 왔습니다. 날짜가 우리 팀 연말 보고서 마감 주간과 겹칩니다. 발표를 하려면 연차를 이틀 써야 하고 자료도 새로 만들어야 합니다. 팀은 마감 때 인원이 꼭 필요합니다.',
      alt: [{ when: function (S) { return !!S.flags.fieldData; }, text: '학회에서 기획 세션 발표를 맡아 달라는 초청이 왔습니다. 예전에 현장 사례를 논문으로 낸 것이 초청 이유라고 합니다. 날짜가 우리 팀 연말 보고서 마감 주간과 겹칩니다. 발표를 하려면 연차를 이틀 써야 합니다.' },
        { when: function (S) { return !!S.flags.examShared; }, text: '학회에서 기획 세션 발표를 맡아 달라는 초청이 왔습니다. 날짜가 우리 팀 연말 보고서 마감 주간과 겹칩니다. 예전 시험 주간에 마감을 나눠 맡아 준 동료들에게 빚이 있어 이번에 자리를 비우기가 마음에 걸립니다. 발표를 하려면 연차를 이틀 써야 합니다.' }],
      choices: [
        { label: '연차를 내고 발표한다', fx: { hp: -10, rs: 5, job: -6 },
          out: [{ p: 0.6, fx: { rs: 3, adv: 2 }, news: '발표 뒤 공동연구 제안이 한 건 들어왔습니다.' }, { p: 0.4, fx: { job: -4 }, news: '마감 주간에 자리를 비운 것을 팀원들이 기억합니다.' }] },
        { label: '마감 업무를 미리 나눠 맡기고 발표한다', fx: { hp: -14, rs: 4, job: -2 }, lean: 'people',
          out: [{ p: 0.6, fx: { job: 3 }, news: '팀원들이 일을 나눠 받아 마감을 맞췄습니다.' }, { p: 0.4, fx: { job: -5 }, news: '나눈 일이 제대로 끝나지 않아 마감 뒤 내가 다시 손봤습니다.' }] },
        { label: '이번에는 사양하고 팀 마감을 맡는다', fx: { hp: -3, job: 6, rs: -3 }, lean: 'people' }
      ] }
  ];

  /* ---------- 7차: 용어 도감(창 글에 낱말이 나오면 모임. 뜻은 한두 줄, 확실한 것만) ---------- */
  D.TERMS = [
    { id: 'irb', name: 'IRB', match: ['기관생명윤리위원회', '연구윤리 심의'], text: '사람을 대상으로 하는 연구가 참여자를 보호하는지 자료를 모으기 전에 심의하는 위원회입니다. 심의를 받을지 면제일지도 이곳에서 확인합니다.' },
    { id: 'first', name: '제1저자', text: '논문에 가장 앞에 이름을 올리는 저자로, 보통 연구를 가장 많이 한 사람이 맡습니다. 저자 순서의 관례는 분야와 학교마다 다릅니다.' },
    { id: 'corr', name: '교신저자', text: '투고와 심사 과정에서 학술지와 연락하고 논문 전체에 책임을 지는 저자입니다. 분야에 따라 지도교수가 맡는 일이 많습니다.' },
    { id: 'rule', name: '투고 규정', match: ['투고 양식'], text: '학술지가 원고의 분량과 형식, 윤리 서약, 중복 투고 금지 같은 조건을 적어 둔 규정입니다. 학술지마다 다릅니다.' },
    { id: 'opinion', name: '심사 의견', match: ['심사평'], text: '심사자가 판정과 함께 보내는 평가와 수정 요구입니다. 답변서에서 항목마다 어떻게 고쳤는지 답합니다.' },
    { id: 'minor', name: '수정 후 게재', text: '지적에 답하고 고치면 싣는다는 판정입니다. 고친 원고를 편집위원회가 확인합니다.' },
    { id: 'major', name: '수정 후 재심', text: '크게 고친 원고를 다시 심사하겠다는 판정입니다. 아직 실린다는 뜻은 아닙니다.' },
    { id: 'reject', name: '게재 불가', text: '이 학술지에는 싣지 않겠다는 판정입니다. 다른 학술지에 낼 수 있습니다.' },
    { id: 'kci', name: 'KCI 등재지', match: ['KCI', '등재지'], text: '한국연구재단이 학술지를 평가해 등재한 국내 학술지입니다. 졸업 요건이나 업적 평가에서 KCI 등재지 논문을 기준으로 삼는 학교가 많습니다.' },
    { id: 'ssci', name: 'SSCI', text: '사회과학 분야 국제 학술지를 모은 인용 색인입니다. 클래리베이트의 Web of Science에 들어 있습니다.' },
    { id: 'dupsub', name: '중복 투고', match: ['중복 게재', '동시에 투고', '동시 투고'], text: '같은 원고를 둘 이상의 학술지에 동시에 내는 것입니다. 대부분의 학술지가 투고 규정으로 금지하고, 이미 실린 결과를 출처 없이 다시 싣는 중복 게재도 연구부정행위로 봅니다.' },
    { id: 'plag', name: '표절 검사', match: ['유사도 검사'], text: '원고를 기존 문헌과 견주어 겹치는 부분을 찾는 검사입니다. 수치만으로 표절을 정하지 않고 어디가 겹치는지 사람이 봅니다. 기준은 학교와 학술지가 정합니다.' },
    { id: 'misconduct', name: '연구부정행위', text: '위조, 변조, 표절, 부당한 저자 표시처럼 연구 과정의 진실성을 해치는 행위입니다. 기관이 조사 절차를 둡니다.' },
    { id: 'harking', name: 'HARKing', text: '결과를 본 뒤에 가설을 세우고 처음부터 그 가설이었던 것처럼 쓰는 일입니다. 탐색으로 얻은 결과는 탐색이라고 밝혀 쓰는 것이 권해집니다.' },
    { id: 'note', name: '연구노트', text: '연구 과정과 결과를 날짜 순서로 기록해 두는 노트입니다. 쓴 사람과 시점이 남아 연구를 했다는 증빙이 됩니다. 과제 협약에서 작성을 요구하기도 합니다.' },
    { id: 'agree', name: '과제 협약', match: ['협약서', '협약'], text: '연구비를 지원하는 기관과 연구를 하는 기관이 목표, 기간, 연구비 사용 조건을 정해 맺는 계약입니다.' },
    { id: 'settle', name: '연구비 정산', match: ['정산'], text: '쓴 연구비를 증빙과 함께 보고하고 규정대로 썼는지 확인받는 절차입니다. 규정에 맞지 않게 쓴 돈은 돌려내야 할 수 있습니다.' },
    { id: 'labor', name: '인건비', text: '과제에 참여한 연구원에게 지급하는 연구비 항목입니다. 받은 기간의 연구 수행 기록을 요구받을 수 있습니다.' },
    { id: 'defense', name: '학위논문 심사', text: '심사위원 앞에서 학위논문을 발표하고 질문을 받아 통과 여부를 정하는 절차입니다. 위원 구성과 횟수는 학교 규정을 따릅니다.' },
    { id: 'thanks', name: '감사의 글', text: '저자는 아니지만 도움을 준 사람이나 연구비를 지원한 기관을 밝히는 글입니다.' }
  ];

  /* ---------- 한 해 정리에 뜨는 한 줄 ---------- */
  D.LETTERS = {
    high: [
      '참고문헌의 순서가 정확했습니다. 읽는 내내 길을 잃지 않았습니다. (심사자 1)',
      '이번 학기 발제가 가장 좋았습니다. 다음 학기에도 부탁합니다. (지도교수)',
      '일하면서 이 정도 속도로 쓴다는 게 대단합니다. 저는 한 학기 쉬었는데요. (동료 승현)',
      '표 3이 제일 깔끔했습니다. 다른 연구자에게 소개하고 싶습니다. (심사자 2)'
    ],
    mid: [
      '방법 설명이 조금 더 필요합니다. 그래도 방향은 맞습니다. (심사자 1)',
      '이번 학기는 무난했습니다. 한 번 더 읽고 보내 주세요. (지도교수)',
      '저도 어젯밤 늦게까지 썼어요. 같이 쓰고 있다는 게 힘이 됩니다. (동료 지민)',
      '이 부분은 한 문단으로 합쳐도 됩니다. 나머지는 읽기 쉬웠습니다. (심사자 3)'
    ],
    low: [
      '안색이 좋지 않아 보입니다. 이번 달은 메일 답이 늦어도 괜찮습니다. (지도교수)',
      '혼자 다 하려고 하지 마세요. 저한테 한 번 넘겨도 됩니다. (동료 서연)',
      '표본 크기가 이 결론을 받치기에는 작아 보입니다. 다시 한번 살펴보세요. (심사자 2)',
      '지난달에 말씀하신 마감, 아직 하고 계신 거죠? (팀장)'
    ]
  };

  /* ---------- 마지막 칭호 ---------- */
  D.TITLES = {
    pub: '논문을 차곡차곡 쌓은 연구자',
    rest: '쉬어 가며 끝까지 마친 사람',
    job: '직장에서도 믿음을 지킨 연구자',
    adv: '지도교수의 신뢰를 얻은 제자',
    even: '낮과 밤을 고르게 쓴 사람',
    field: '현장에서 연구를 쓰는 사람',
    lecture: '사무실과 강의실을 오가는 사람',
    tenure: '공고마다 서류를 쓴 사람',
    institute: '과제마다 보고서를 쓴 연구원'
  };

  /* ---------- 제도 도감 (확인된 사실만) ---------- */
  D.BOOK = [
    { id: 'path', title: '논문 한 편의 길',
      body: '주제를 잡고 선행연구를 읽은 뒤 연구를 설계하고 자료를 모읍니다. 분석한 결과로 원고를 쓰고 학술지에 투고하면 심사를 받습니다. 판정에 따라 답변서를 쓰고 고친 원고를 다시 냅니다. 한 편에 걸리는 기간은 학술지와 분야마다 다릅니다.' },
    { id: 'judge', title: '심사 판정의 종류',
      body: '흔히 게재 가, 수정 후 게재, 수정 후 재심, 게재 불가로 나뉩니다. 용어와 단계는 학술지마다 다릅니다. 어느 학회는 수정 권고 조건부 채택 같은 말을 쓰기도 합니다. 판정과 함께 오는 심사평에 답변서로 답합니다.' },
    { id: 'misconduct', title: '연구부정행위 세 가지',
      body: '교육부 연구윤리 지침에 연구부정행위로 적힌 것 가운데 표절, 부당한 저자 표시, 부당한 중복게재가 있습니다. 부당한 저자 표시에는 기여 없는 사람에게 저자 자격을 주는 일과 기여한 사람에게 주지 않는 일이 둘 다 들어갑니다. 부당한 중복게재는 이전 결과와 같거나 실질적으로 비슷한 글을 출처 표시 없이 다시 싣는 일입니다.' },
    { id: 'degree', title: '수료와 졸업',
      body: '수료는 수업 학점과 등록 학기를 채운 것이고 졸업은 학위논문 심사를 통과해 학위를 받는 것입니다. 수료 뒤에는 연구생 등록을 하고 논문을 씁니다. 논문 제출 기한과 졸업 게재 요건은 학교마다 다릅니다. 박사 과정은 외국어와 종합시험을 따로 두는 학교가 있습니다.' },
    { id: 'committee', title: '학위논문 심사',
      body: '심사위원은 지도교수를 포함해 5인 이상으로 정한 학교가 있습니다. 통과 기준은 재적 위원의 일정 비율 이상 찬성으로 정한 학교가 있고 비율은 학교마다 다릅니다. 예비심사와 본심사의 방식도 학교마다 다릅니다.' },
    { id: 'fee', title: '심사료와 게재료',
      body: '학술지마다 다릅니다. 교육 분야의 한 국내 학술지는 심사료 10만 원, 게재료 10만 원이고 쪽수를 넘기면 쪽당 추가 금액이 붙습니다. 연구비를 받았으면 게재료가 올라가는 학술지가 있습니다. 해외 학술지의 논문 처리 비용은 출판사와 학술지마다 다릅니다.' },
    { id: 'irb', title: '연구윤리 심의',
      body: '익명 온라인 설문도 사람을 대상으로 한 연구여서 심의를 받거나 면제 여부를 확인해야 합니다. 자료를 모은 뒤에는 심의를 받을 수 없다고 안내하는 대학이 있습니다. 연구윤리 교육 이수증을 내게 하는 기관도 있습니다.' },
    { id: 'journal', title: '학술지 고르기',
      body: '한국연구재단은 건전한 학술지에 논문을 싣도록 권고합니다. 한 연구는 2018년 한국 논문의 7.3%가 이런 학술지에 실렸다고 봤습니다. 학과가 인정하는 학술지 목록은 학교마다 따로 있습니다.' }
  ];

  root.FP_RESEARCHER = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
