/* 첫 출강 · 게임 문구와 숫자는 모두 이 파일에서 고칩니다. 전역 이름은 LECTURER_DATA 입니다.

   현미경 파일(tem/data.js)과 같은 키
     T, MONTHS, BAL, TASKS, TUTORIAL, TUTORIAL_DONE, SCENE, STAGES, SKIPS, CARDS, ROLES, WARN_EVENTS, KNOWHOW,
     DILEMMAS, EVENTS, FORK, COLLAPSE, LETTERS, TITLES, BOOK
   이 모드에서 빠진 키
     SHIFT(교대 근무), CREWS(조 편성), CERTS, DEGREES(자격증·학력)
   이 모드에서 바뀐 키
     CREWS -> PAYMODES   올해 수입 방식(수강료 방식 / 시급 방식). WARN_EVENTS 의 when 키는 role, pay
   이 모드에만 있는 키
     SEASON   성수기·비수기 달 이름표 (BAL.monthBusy 와 CAL.vac 은 pack 이 이 값을 씀)
     PAY      통장: 달마다 강사료가 들어오고(성수기 많음, 비수기 거의 없음), 3.3%가 떼이고, 고정 지출이 나감
     ASSIGN_META  올해 일감 짜임·수입 방식을 고르기 시작하는 연차와 처음 값
     GOALS    해마다 올해 목표(데이터만. 판정은 pack)
     FLAGS    고른 선택이 남기는 지속 효과(mod 낱말은 engine/PACK.md)
     LOW      바닥에 닿으면 오는 면담(신뢰 둘 + 통장)
   tem 과 모양이 다른 곳
     KNOWHOW[].mod, CARDS[].mod 를 이 파일에 적어 둠(tem 은 pack 안에 있음)
     FORK.paths[].need = { text, skillStage|req|stu|coin|venues } (판정 값만, 함수는 pack 이 만듦)
     ROLES[].venues(그 짜임일 때 출강하는 곳 수), ROLES[].payMul·fee, PAYMODES[].payMul

   수치 키 이름
     hp 체력, skill 강의력, req 담당자 신뢰, stu 수강생 반응, 기록 classes 진행한 수업, venues 출강한 곳, 통장은 S.coin(fx 키 coin, 만 원)

   주 번호는 이 파일에서 모두 1부터(한 해 48주, 3월 첫 주 = 1). 방학 달은 8월(21~24주)과 2월(45~48주).
   성수기 3~6월, 9~11월. 비수기 1~2월, 7~8월. 12월은 중간.
   회사·학교·사람 이름은 모두 지어낸 것입니다.
*/
(function (root) {
  var D = {};

  /* ---------- 화면 문구 ---------- */
  D.T = {
    title: '첫 출강',
    sub: '프리랜서 강사 1~20년차',
    question: '3월 첫 주, 처음 출강한 학교에서 1년차부터 20년차까지 일해 봅니다.',
    start: '시작하기',
    cont: '이어 하기',
    records: '지난 기록',
    noRecord: '',
    year: '년차',
    termNews: '용어 도감',
    hp: '체력', skill: '강의력', req: '담당자 신뢰', stu: '수강생 반응',
    classes: '진행한 수업', venues: '출강한 곳', coin: '통장',
    speedPause: 'Ⅱ',
    nav: { room: '작업실', tasks: '할 일', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    taskGood: '제대로', taskQuick: '빨리',
    weeksLeft: '주 남음', overdue: '마감 지남',
    semHead: '이번 학기에 시간을 어디에 쓸까요',
    semBody: '이번 반기에 할 일을 고릅니다. 많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다',
    semCost: '이번 반기 주마다 체력',
    semOverlap: '겹침',
    semNow: '이번 반기',
    semNone: '고른 것 없음',
    firstHead: '첫 수업이 끝났습니다',
    firstBody: '공고에서 재계약까지 프리랜서 강사의 한 바퀴를 돌았습니다. 이제 일이 줄줄이 들어옵니다.',
    ok: '계속',
    next: '다음',
    offWeek: '방학',
    collapseHead: '목이 먼저 멈췄습니다',
    collapseBody: '수업 전날 밤, 목소리가 나오지 않습니다. 담당 선생님께 연락을 드려야 합니다.',
    collapseBodies: ['수업 전날 밤, 목소리가 나오지 않습니다. 담당 선생님께 연락을 드려야 합니다.', '이동하는 차 안에서 어지러워 갓길에 차를 세웠습니다. 오늘 수업은 취소해야 합니다.', '열이 올라 아침에 일어나지 못했습니다. 기관 담당자에게 대강 강사를 부탁해야 합니다.', '또 수업을 빠지게 되었습니다. 담당 선생님이 다음 학기 일정을 다시 이야기하자고 합니다.'],
    sick: '대체 강사 구하고 쉬기', sickNote: '수업을 대신 맡아 줄 사람을 구하고 3주 쉽니다. 대체 강사에게 줄 돈이 통장에서 나갑니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 쉬었습니다.',
    leave: '한 학기 일감 내려놓기', leaveNote: '남은 한 해 동안 일감을 내려놓고 체력을 채워 돌아옵니다. 그해 경력은 멈추고 통장에서 고정 지출만 나갑니다.',
    yearEndHead: '년차를 마쳤습니다',
    classesYear: '올해 진행한 수업', classesSum: '진행한 수업 누계',
    letter: '올해 받은 한마디',
    knowHead: '올해 얻은 노하우',
    knowBody: '한 장을 고릅니다.',
    assignHead: '올해 일감을 어떻게 짤까요',
    assignBody: '3월 첫 주입니다.',
    role: '일감 짜임', payLabel: '수입 방식',
    fixedDuty: '이미 정해졌습니다',
    assignGo: '이렇게 짭니다',
    skipHead: '세월',
    skipGo: '다음 해로',
    forkHead: '10년차, 갈림길',
    forkBody: '지금까지 쌓은 것을 어디에 쓸지 정합니다. 어느 길이든 얻는 것과 치르는 것이 있습니다.',
    forkGo: '이 길로 갑니다',
    endHead: '20년차를 마쳤습니다',
    newGame: '새 게임',
    restYears: '쉬어 간 해',
    sickCount: '대체 강사를 구한 횟수',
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
    roleNow: '올해 일감 짜임', payNow: '올해 수입 방식',
    stars: '20년 기록',
    /* 통장 */
    bank: '통장', bankUnit: '만 원',
    bankIn: '강사료가 들어왔습니다', bankTax: '세금 3.3% 뗀 금액', bankOut: '고정 지출',
    bankLine: '{m}월 강사료 {gross}만 원, 3.3%를 뗀 {net}만 원이 들어왔습니다. 고정 지출 {fixed}만 원이 나갑니다.',
    bankLowLine: '이번 달은 수업이 거의 없어 들어온 돈이 얼마 되지 않습니다.',
    peak: '성수기', off: '비수기', mid: '보통',
    seasonNow: '이번 달',
    yearBank: '올해 통장', yearIn: '올해 들어온 돈', yearOut: '올해 나간 돈'
  };

  /* ---------- 달력 ---------- */
  D.MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];

  /* ---------- 성수기와 비수기 ---------- */
  D.SEASON = {
    peak: [3, 4, 5, 6, 9, 10, 11],
    off: [1, 2, 7, 8],
    vac: [8, 2],   // 일이 생기지 않는 달(CAL.vac)
    note: '학기 중에는 수업이 많고 방학에는 거의 없습니다. 방학에도 월세와 보험료는 나갑니다.'
  };

  /* ---------- 통장(만 원) ----------
     달마다: 세전 강사료 = base[대표 해] × months[달] × (담당자 신뢰 계수) × (올해 일감 짜임 payMul) × (올해 수입 방식 payMul)
             업체를 끼면 수수료 fee 만큼 덜 들어오고, 3.3%를 뗀 금액이 통장에 들어옵니다.
             고정 지출 fixed[대표 해]는 방학 달에도 같습니다. 신뢰 계수 = trustMul[0] + (trustMul[1]-trustMul[0]) × 신뢰/100 */
  D.PAY = {
    tax: 0.033,
    start: 30,
    months: { 3: 1, 4: 1, 5: 1, 6: 1, 7: 0.5, 8: 0.1, 9: 1, 10: 1, 11: 1, 12: 0.7, 1: 0.3, 2: 0.1 },
    trustMul: [0.9, 1.1],
    base:  { y1: 58, y2: 63, y3: 68, y4: 73, y5: 77, y7: 83, y10: 90, y15: 95, y20: 97 },
    fixed: { y1: 39, y2: 41, y3: 45, y4: 49, y5: 51, y7: 56, y10: 61, y15: 64, y20: 66 },
    fixedNote: '월세 몫, 교통비, 통신비, 건강보험료, 국민연금을 합친 돈입니다.',
    gross: function (stageId, month, trust, payMul, fee) {
      var P = D.PAY, t = P.trustMul[0] + (P.trustMul[1] - P.trustMul[0]) * Math.max(0, Math.min(100, trust)) / 100;
      return P.base[stageId] * P.months[month] * t * (payMul || 1) * (1 - (fee || 0));
    },
    net: function (stageId, month, trust, payMul, fee) { return D.PAY.gross(stageId, month, trust, payMul, fee) * (1 - D.PAY.tax); }
  };

  /* ---------- 숫자 균형 ---------- */
  D.BAL = {
    weekMs: { 1: 1200, 3: 400, 8: 150 },
    weeksPerMonth: 4,
    hpStart: 100,
    regen: 2.4,              // 수업 있는 달 주마다 저절로 돌아오는 체력
    vacRegen: 13,            // 방학 주마다 회복
    stageRegen: 0.25,
    taskDue: 5,
    pendingStress: 0.35,
    lowReqAt: 30,            // 담당자 신뢰가 이보다 낮으면 문의·재요청이 늘어남
    lowReqRate: 0.14,
    lowStuAt: 30,            // 수강생 반응이 이보다 낮으면 학부모·수강생 문의가 늘어남
    overlapFrom: 3,
    overlapRate: 0.4,
    reqCarry: 0.3, reqBase: 45,
    stuCarry: 0.5, stuBase: 50,
    classesPerYear: [30, 52],
    sickWeeks: 3, sickHp: 50,
    leaveHp: 100,
    stages: [0, 40, 110, 220, 370, 560],
    rates: { prep: 0.20, gear: 0.15, contact: 0.14, ask: 0.12, bill: 0.08, pitch: 0.10 },
    monthBusy: { 3: 1.3, 4: 1.1, 5: 1.0, 6: 1.1, 7: 0.6, 8: 0.3, 9: 1.3, 10: 1.1, 11: 1.0, 12: 0.7, 1: 0.5, 2: 0.3 }
  };
  D.COLLAPSE = {
    sickWeeks: 3,
    sickCoin: -6,
    leaveYearNote: '쉬어 간 해로 기록에 남습니다. 돌아올 때 담당자들은 연락처 그대로 있습니다.',
    backNews: '담당 선생님이 복귀 첫 주 시간표를 가볍게 짜 주었습니다.'
  };

  /* ---------- 할 일 ---------- */
  D.TASKS = {
    prep: {
      name: '수업 준비', icon: 'note',
      good: { hp: -6, stu: 2, skill: 0.6 }, quick: { hp: -2, risk: { p: 0.4, stu: -4, spawn: 'prep', news: '준비가 헐거워 수업 중간에 말이 막혔습니다.' } },
      miss: { hp: -9, stu: -6 },
      titles: ['이번 주 활동지 만들기', '새 단원 슬라이드 정리', '준비물 개수 세기', '지난 시간 복습 퀴즈 만들기', '결석한 아이 보충 자료', '발표 순서 정하기', '시험 기간 짧은 수업안']
    },
    gear: {
      name: '교구 챙기기·이동', icon: 'run',
      good: { hp: -5, req: 1, skill: 0.3 }, quick: { hp: -1.5, risk: { p: 0.35, hp: -4, stu: -2, news: '교구 하나를 두고 와서 수업이 십 분 늦게 시작했습니다.' } },
      miss: { hp: -8, req: -4 },
      titles: ['교구 상자 두 개 싣기', '건전지와 멀티탭 확인', '버스 환승 시간 맞추기', '노트북 충전기 챙기기', '화요일 학교 짐 정리', '비 오는 날 우산과 가방 포장']
    },
    contact: {
      name: '담당자 연락', icon: 'phone',
      good: { hp: -3, req: 3 }, quick: { hp: -1, risk: { p: 0.4, req: -4, news: '시간표를 잘못 알아 교실 문 앞에서 십 분을 서 있었습니다.' } },
      miss: { hp: -6, req: -7 },
      titles: ['다음 달 시간표 확인', '출강 확인서 제출', '교실 사용 요청', '결석 학생 명단 확인', '강사 연수 일정 문의', '행사 날 수업 변경 연락', '강사 인적 사항 서류']
    },
    ask: {
      name: '학부모·수강생 문의', icon: 'heart',
      good: { hp: -4, stu: 3 }, quick: { hp: -1, risk: { p: 0.4, stu: -4, news: '짧게 답한 것이 차갑게 읽혔다며 다시 연락이 왔습니다.' } },
      miss: { hp: -7, stu: -7 },
      titles: ['진도가 느리지 않느냐는 문의', '친구와 같은 반으로 바꿔 달라는 부탁', '준비물 가격 문의', '아이가 수업을 싫어한다는 얘기', '결석 보강 가능 여부', '수업 사진을 보내 달라는 부탁', '시험 기간 수업 단축 요청']
    },
    bill: {
      name: '청구·세금 서류', icon: 'doc',
      good: { hp: -4, coin: 2 }, quick: { hp: -1, risk: { p: 0.35, coin: -2, news: '출석부 한 칸이 비어 강사료 입금이 한 달 밀렸습니다.' } },
      miss: { hp: -7, coin: -4, req: -2 },
      titles: ['이번 달 출석부와 일지 정리', '강사료 청구서 쓰기', '입금 내역 확인', '영수증 모으기', '원천징수 영수증 요청', '업체 정산표 대조']
    },
    pitch: {
      name: '지원서·제안서', icon: 'inbox',
      good: { hp: -5, req: 1, coin: 5, skill: 0.3 }, quick: { hp: -1.5, risk: { p: 0.45, spawn: 'pitch', news: '서류가 반려되어 다시 내야 합니다.' } },
      miss: { hp: -8, req: -2, coin: -4 },
      titles: ['다음 학기 강사 모집 지원서', '프로그램 운영 제안서', '수업 계획서 한 장 요약', '새 기관에 보낼 소개 메일', '동료가 소개한 곳에 이력서 보내기', '여름 캠프 제안서', '강사 모집 공고 훑어보기']
    }
  };

  /* ---------- 첫 안내 8단계 (1년차 3월) ---------- */
  D.TUTORIAL = [
    { id: 'notice', icon: 'inbox', scene: 'notice', name: '공고 찾기', btn: '공고 찾기',
      what: '학교와 기관의 강사 모집 공고를 훑어 내가 맡을 수 있는 수업을 찾습니다.',
      why: '접수 기간이 일주일 안팎이라 놓치면 다음 학기를 기다립니다.' },
    { id: 'apply', icon: 'doc', scene: 'apply', name: '지원서와 수업 계획서', btn: '서류 내기',
      what: '이력서와 자기소개서, 프로그램 운영 계획서를 한 파일로 만들어 냅니다.',
      why: '서류를 통과해야 면접 자리에 앉을 수 있습니다.' },
    { id: 'interview', icon: 'seat', scene: 'interview', name: '면접', btn: '면접 보기',
      what: '어떤 수업을 어떻게 이끌지 말합니다. 아이들을 어떻게 대할지도 묻습니다.',
      why: '담당 선생님은 수업 실력과 함께 믿고 맡길 사람인지를 봅니다.' },
    { id: 'plan', icon: 'note', scene: 'plan', name: '교안 만들기', btn: '교안 만들기',
      what: '한 학기 수업을 주차별로 나누고 오늘 쓸 활동과 준비물을 적습니다.',
      why: '교안이 있으면 수업 중에 막혀도 다음 말이 나옵니다.' },
    { id: 'pack', icon: 'run', scene: 'pack', name: '교구 챙겨 이동', btn: '교구 챙기기',
      what: '교구와 노트북을 가방에 넣고 버스를 타고 학교까지 옮깁니다.',
      why: '하나라도 빠뜨리면 수업 한 시간이 통째로 흔들립니다.' },
    { id: 'teach', icon: 'board', scene: 'teach', name: '수업', btn: '수업하기',
      what: '출석을 부르고 준비한 활동을 이끌며 쏟아지는 질문에 답합니다.',
      why: '수업이 재미있어야 다음 주에도 자리가 찹니다.' },
    { id: 'bill', icon: 'check', scene: 'bill', name: '출석·일지와 강사료 청구', btn: '청구하기',
      what: '출석부와 수업 일지를 내고 이번 달 강사료를 청구합니다. 세금 3.3%를 뗀 돈이 통장에 들어옵니다.',
      why: '청구하지 않은 수업은 돈이 되지 않습니다.' },
    { id: 'renew', icon: 'heart', scene: 'renew', name: '만족도 조사와 재계약', btn: '재계약 받기',
      what: '학기말 만족도 조사와 수업 일지를 보고 다음 학기 계약 이야기가 오갑니다.',
      why: '재계약이 곧 다음 학기 일감입니다.' }
  ];
  D.TUTORIAL_DONE = '첫 수업이 끝났습니다.';

  /* ---------- 작업실과 강의실에 놓이는 물건 ---------- */
  D.SCENE = [
    { id: 'notice', name: '공고 보는 노트북', step: 'notice' },
    { id: 'apply', name: '서류 쌓인 책상', step: 'apply' },
    { id: 'interview', name: '면접 의자', step: 'interview' },
    { id: 'plan', name: '교안 만드는 책상', step: 'plan' },
    { id: 'pack', name: '교구 가방', step: 'pack' },
    { id: 'teach', name: '오늘의 강의실 스크린', step: 'teach' },
    { id: 'bill', name: '출석부와 청구서 서랍', step: 'bill' },
    { id: 'renew', name: '만족도 설문 판', step: 'renew' },
    { id: 'busstop', name: '버스 정류장' },
    { id: 'planboard', name: '교안 게시판', when: { task: 'prep', done: 1 } },
    { id: 'cartrack', name: '교구 수레 자리', when: { task: 'gear', done: 1 } },
    { id: 'namewall', name: '출강한 곳 명단 벽', when: { venues: 3 } },
    { id: 'shelf', name: '교재 책장', when: { classes: 60 } },
    { id: 'deskshare', name: '공유 사무실 자리', when: { year: 7 } },
    { id: 'groupboard', name: '강사 모임 보드', when: { card: 'meet' } },
    { id: 'studio', name: '작은 교육 스튜디오', when: { year: 15 } },
    { id: 'plaque', name: '우수 강사 패', when: { flag: 'awarded' } }
  ];

  /* ---------- 대표 해 ---------- */
  D.STAGES = [
    { id: 'y1', year: 1, name: '막 불려 나온 강사', goal: '첫 수업을 마치고 통장에 강사료가 들어오는 달을 맞습니다.',
      opens: ['안내 8단계', '할 일 여섯 가지와 통장', '학기 카드 네 가지'] },
    { id: 'y2', year: 2, name: '다음 학기를 받은 강사', goal: '재계약 면접을 넘고 담당 선생님의 이름을 익힙니다.',
      opens: ['올해 일감 짜임 고르기', '새 분야 공부 카드'] },
    { id: 'y3', year: 3, name: '학교가 둘이 된 강사', goal: '시간표가 겹치는 달에도 통장을 지킵니다.',
      opens: ['수입 방식 고르기', '강사 모임 카드', '5월 세금 신고'] },
    { id: 'y4', year: 4, name: '업체와 마주 앉은 강사', goal: '수수료 이야기와 교안 이야기에서 내 몫을 정합니다.',
      opens: ['업체 위탁 이야기', '교안 공유 요청'] },
    { id: 'y5', year: 5, name: '출강하는 곳이 늘어난 강사', goal: '학교 세 곳을 오가며 이동과 통장을 함께 돌립니다.',
      opens: ['시급제 전환 공문', '여름 방학 통장 지키기'] },
    { id: 'y7', year: 7, name: '이름이 불리는 강사', goal: '새 분야를 열고 보험까지 챙깁니다.',
      opens: ['콘텐츠 만들기 카드', '노무제공자 보험 안내'] },
    { id: 'y10', year: 10, name: '갈림길에 선 강사', goal: '지금까지 쌓은 것을 어디에 쓸지 정합니다.',
      opens: ['강의에 남는 길', '교재·콘텐츠를 쓰는 길', '강사를 기르는 길', '작은 교육 회사를 차리는 길'] },
    { id: 'y15', year: 15, name: '고른 길의 강사', goal: '고른 길의 일을 한 해 동안 해냅니다.',
      opens: ['길마다 다른 일', '새로 들어온 강사들'] },
    { id: 'y20', year: 20, name: '20년차 강사', goal: '마지막 한 해를 마무리하고 지난 일을 정리합니다.',
      opens: ['마지막 해의 사건', '결말'] }
  ];

  D.SKIPS = [
    { from: 5, to: 7, text: '6년차에는 공고에서 떨어진 학기를 한 번 넘겼습니다.', fx: { skill: 8, coin: 20 }, classes: 80 },
    { from: 7, to: 10, text: '3년 동안 모임 동료 둘이 다른 일을 찾아 떠났습니다.', fx: { skill: 12, coin: 40 }, classes: 110 },
    { from: 10, to: 15, text: '5년이 지났습니다. 처음 가르친 아이들이 대학에 갔습니다.', fx: { skill: 15, coin: 70 }, classes: 200 },
    { from: 15, to: 20, text: '5년이 지났습니다. 처음 쓰던 교구 상자는 이제 수업에서 쓰이지 않고 창고에 놓여 있습니다.', fx: { skill: 12, coin: 70 }, classes: 200 }
  ];

  /* ---------- 학기 카드(반기 카드, 3월·9월) ---------- */
  D.CARDS = [
    { id: 'plan', name: '교안 다듬기', icon: 'note', cost: 1.4, from: 1,
      gain: { skill: 0.8 }, eff: '강의력 5주에 +4',
      risk: '수업 있는 주에는 퇴근이 늦어집니다' },
    { id: 'reach', name: '일감 넓히기', icon: 'door', cost: 1.5, from: 1,
      gain: { req: 0.2 }, mod: { rate: { pitch: 1.5 } }, eff: '지원서·제안서 일이 늘어 새 일감이 들어올 길이 열립니다',
      risk: '서류가 반려되면 쓴 시간이 남지 않습니다' },
    { id: 'sidejob', name: '부업', icon: 'hobong', cost: 1.7, from: 1,
      gain: { coin: 1.2 }, mod: { rate: { prep: 1.1 } }, eff: '통장 주마다 +1',
      risk: '체력이 더 들고 수업 준비 시간이 줄어듭니다' },
    { id: 'rest', name: '쉼', icon: 'rest', cost: -1.8, from: 1, rest: true,
      gain: { skill: -0.1 }, eff: '체력 주마다 +2',
      risk: '일감을 따는 일이 늦어집니다' },
    { id: 'study', name: '새 분야 공부', icon: 'cap', cost: 1.6, from: 2,
      gain: { skill: 0.4 }, mod: { goodBonus: { pitch: { coin: 2 } } }, eff: '지원서·제안서가 통과될 때 통장 +2',
      risk: '연수비와 공부 시간이 듭니다' },
    { id: 'meet', name: '강사 모임', icon: 'team', cost: 1.0, from: 3,
      gain: { req: 0.3, stu: 0.1 }, eff: '담당자 신뢰 10주에 +3',
      risk: '모임 뒤풀이 날은 다음 날 몸이 무겁습니다' },
    { id: 'content', name: '콘텐츠 만들기', icon: 'bulb', cost: 1.5, from: 7,
      gain: { stu: 0.3, skill: 0.2 }, eff: '수강생 반응 10주에 +3',
      risk: '쉬는 날 밤이 영상 편집으로 사라집니다' },
    { id: 'mentor', name: '후배 강사 돕기', icon: 'star', cost: 1.1, from: 10,
      gain: { req: 0.3, skill: 0.1 }, eff: '담당자 신뢰 10주에 +3',
      risk: '내 수업 준비 시간이 줄어듭니다' }
  ];

  /* ---------- 올해 일감 짜임, 수입 방식 (위험 예고) ---------- */
  /* payMul 은 한 달 강사료 배율, fee 는 업체가 떼는 비율, venues 는 이 짜임일 때 출강하는 곳 수 */
  D.ROLES = [
    { id: 'one', name: '한 학교 여러 반', venues: 1, payMul: 0.97, fee: 0,
      warn: '이동이 가볍고 담당 선생님과 가까워지지만 그 학교 한 곳에 수입이 걸립니다',
      mod: { gear: 0.6, contact: 0.8, prep: 1.1 }, gainMod: { req: 0.1 } },
    { id: 'many', name: '여러 학교 조금씩', venues: 3, payMul: 1.08, fee: 0,
      warn: '수입은 늘지만 교구 이동과 시간표 조율 일이 크게 늘어납니다',
      mod: { gear: 1.6, contact: 1.4, bill: 1.3 } },
    { id: 'agency', name: '업체 위탁 끼기', venues: 2, payMul: 1.2, fee: 0.12,
      warn: '일감은 업체가 가져다주지만 수수료가 떼이고 업체 양식이 늘어납니다',
      mod: { prep: 1.2, bill: 0.6, pitch: 0.5 } }
  ];
  D.PAYMODES = [
    { id: 'tuition', name: '수강료 방식', payMul: 1.03,
      warn: '신청 인원이 많으면 수입이 늘고 적으면 반이 문을 닫을 수 있습니다',
      mod: { ask: 1.4, pitch: 1.2 } },
    { id: 'hourly', name: '시급 방식', payMul: 0.96,
      warn: '수입은 일정하지만 늘어날 몫이 적고 방학에는 시간표가 줄어듭니다',
      mod: { bill: 1.2, contact: 1.1 }, gainMod: { coin: 0.05 } }
  ];
  D.ASSIGN_META = { role: { from: 2, first: 'one' }, pay: { from: 3, first: 'hourly' } };

  /* 예고했던 일이 실제로 올 때 (week 는 그해 1~48주) */
  D.WARN_EVENTS = [
    { id: 'one_more', when: { role: 'one', week: 7 }, text: '담당 선생님이 반을 하나 더 열자고 합니다. 같은 교실에서 준비할 것이 두 배로 늡니다.', spawn: ['prep', 'prep'], fx: { hp: -3 } },
    { id: 'one_head', when: { role: 'one', week: 35 }, p: 0.5, text: '교장 선생님이 바뀌어 외부 강사 운영 계획을 다시 본다고 합니다.', spawn: ['contact', 'pitch'], fx: { req: -2 }, okText: '새 교장 선생님이 수업을 둘러보고 고개를 끄덕였습니다.' },
    { id: 'many_clash', when: { role: 'many', week: 4 }, text: '두 학교의 시간표가 같은 수요일 오후에 겹쳤습니다.', spawn: ['contact', 'contact', 'gear'], fx: { hp: -3 } },
    { id: 'many_box', when: { role: 'many', week: 27 }, p: 0.6, text: '학교와 학교 사이 계단에서 교구 상자 하나가 터졌습니다.', spawn: ['gear', 'gear'], fx: { hp: -4, coin: -2 }, okText: '올해는 짐이 한 번도 터지지 않고 지나갔습니다.' },
    { id: 'agency_form', when: { role: 'agency', week: 10 }, text: '업체가 새 수업안 양식을 보냈습니다. 지금까지 쓴 교안을 전부 옮겨 써야 합니다.', spawn: ['prep', 'bill'], fx: { hp: -3 } },
    { id: 'agency_table', when: { role: 'agency', week: 33 }, p: 0.5, text: '업체 정산표에 내가 아는 숫자와 다른 칸이 있습니다.', spawn: ['bill', 'bill'], fx: { coin: -2 }, okText: '정산표와 일지가 정확히 맞았습니다.' },
    { id: 'tuition_low', when: { pay: 'tuition', week: 13 }, p: 0.6, text: '신청 인원이 모자라 한 반이 폐강 위기입니다.', spawn: ['ask', 'pitch'], fx: { coin: -4 }, okText: '신청이 넉넉해 모든 반이 문을 열었습니다.' },
    { id: 'tuition_peak', when: { pay: 'tuition', week: 29 }, text: '가을 학기 신청이 몰려 문의가 한꺼번에 들어옵니다.', spawn: ['ask', 'ask', 'ask'], fx: { hp: -3 } },
    { id: 'hourly_cut', when: { pay: 'hourly', week: 16 }, p: 0.5, text: '시험 기간이라 이번 달 수업이 두 번 줄었습니다. 시급제라 그만큼 강사료가 줄어듭니다.', spawn: ['bill'], fx: { coin: -3 }, okText: '시험 기간에도 수업이 빠지지 않았습니다.' },
    { id: 'hourly_slip', when: { pay: 'hourly', week: 37 }, text: '시간표 개편으로 수업 시간이 바뀌어 담당자와 일정을 다시 맞춥니다.', spawn: ['contact', 'contact'] }
  ];

  /* ---------- 노하우 ---------- */
  D.KNOWHOW = [
    { id: 'lessonset', name: '교안 한 벌', icon: 'note', text: '수업 준비에 드는 체력이 30% 줄어듭니다.', mod: { cost: { prep: 0.7 } } },
    { id: 'twobags', name: '가방 두 개', icon: 'run', text: '교구 챙기기·이동에 드는 체력이 30% 줄어듭니다.', mod: { cost: { gear: 0.7 } } },
    { id: 'mapfirst', name: '길 미리 보기', icon: 'flag', text: '교구 챙기기·이동 일이 25% 덜 생깁니다.', mod: { rate: { gear: 0.75 } } },
    { id: 'morningcall', name: '전화는 오전에', icon: 'phone', text: '담당자 연락 마감이 1주 늘어납니다.', mod: { dueTask: { contact: 1 } } },
    { id: 'faqpage', name: '자주 묻는 질문 한 장', icon: 'doc', text: '학부모·수강생 문의가 25% 덜 생깁니다.', mod: { rate: { ask: 0.75 } } },
    { id: 'billday', name: '청구는 말일에', icon: 'check', text: '강사료 청구에 드는 체력이 30% 줄어듭니다.', mod: { cost: { bill: 0.7 } } },
    { id: 'pitchform', name: '제안서 틀', icon: 'bulb', text: '지원서·제안서가 통과되면 통장 +2를 더 받습니다.', mod: { goodBonus: { pitch: { coin: 2 } } } },
    { id: 'restday', name: '쉬는 날 지키기', icon: 'sun', text: '10주에 체력이 3 더 돌아옵니다.', mod: { regen: 0.3 } },
    { id: 'thankcard', name: '감사 카드', icon: 'heart', text: '담당자 신뢰가 5주에 1씩 올라갑니다.', mod: { gain: { req: 0.2 } } },
    { id: 'icebreak', name: '첫 오 분 놀이', icon: 'star', text: '수강생 반응이 5주에 1씩 올라갑니다.', mod: { gain: { stu: 0.2 } } },
    { id: 'offsave', name: '비수기 적금', icon: 'medal', text: '방학 주마다 체력이 3 더 돌아옵니다.', mod: { vacRegen: 3 } },
    { id: 'sidecash', name: '용돈벌이 한 줄', icon: 'hobong', text: '통장이 5주에 2씩 늘어납니다.', mod: { gain: { coin: 0.4 } } }
  ];

  /* 고른 선택이 남기는 지속 효과 */
  D.FLAGS = {
    freeFavor: { gain: { req: 0.1 } },
    taxLate: {},
    borrowed: { gain: { coin: -0.3 } },
    insured: { gain: { coin: -0.15 } },
    insUp: { gain: { coin: -0.5 } },
    sharedPlan: { gain: { req: 0.1 } },
    hourlyIn: { gain: { coin: 0.1 } },
    bookIdea: { gain: { skill: 0.1 } },
    keepDoor: {},
    peerHelp: { gain: { stu: 0.05 } },
    awarded: {},
    lowRate: { gain: { coin: 0.2 } },
    gaveRights: {}, keepRights: {}, bailed: {},
    hadSub: {}, metKid: {}, feeTalk: {}, earlyPitch: {}, mentored: {}, codingCert: {}, lastLetters: {}, showedWork: {}, ownArt: {}, ownPlan: {},
    ohKeep: {}, ohMail: {}, rateHeld: {}, rateHalf: {}, kept: {}, shortAct: { gain: { stu: 0.08 } }, sampleSheet: { gain: { req: 0.08 } }, routeMap: { gain: { coin: 0.1 } }, backupPlan: { gain: { req: 0.06 } }, seniorSeat: { gain: { skill: 0.1 } }, chatShare: { gain: { stu: 0.05 } }, hanTrain: {}, hanLead: {}, harinPaper: {}, seoBoard: {}
  };

  /* ---------- 올해 목표(판정은 pack) ----------
     kind: res(자원 값) | stage(강의력 단계) | coin(통장 잔액) | good(올해 제대로 마친 일 수) | cnt(기록 값) */
  D.GOALS = {
    y1: { text: '담당자 신뢰 60', kind: 'res', id: 'req', target: 60 },
    y2: { text: '강의력 70', kind: 'res', id: 'skill', target: 70 },
    y3: { text: '통장 40만 원 이상으로 해 넘기기', kind: 'coin', target: 40 },
    y4: { text: '제대로 마친 일 18건', kind: 'good', target: 18 },
    y5: { text: '출강한 곳 3곳', kind: 'cnt', id: 'venues', target: 3 },
    y7: { text: '수강생 반응 65', kind: 'res', id: 'stu', target: 65 },
    y10: { text: '통장 60만 원 이상으로 해 넘기기', kind: 'coin', target: 60 },
    y15: { text: '강의력 345', kind: 'res', id: 'skill', target: 345 },
    y20: { text: '담당자 신뢰 70', kind: 'res', id: 'req', target: 70 }
  };
  /* v28 새 판의 올해 목표(옛 저장본은 위 GOALS + pack 의 GOAL_FIX). 고른 창이 움직이는 담당자 신뢰·강의력·통장을 번갈아 둔다 */
  D.GOALS2 = {
    y1: { text: '담당자 신뢰 78', kind: 'res', id: 'req', target: 78 },
    y2: { text: '강의력 75', kind: 'res', id: 'skill', target: 75 },
    y3: { text: '통장 130만 원 이상으로 해 넘기기', kind: 'coin', target: 130 },
    y4: { text: '담당자 신뢰 80', kind: 'res', id: 'req', target: 80 },
    y5: { text: '강의력 180', kind: 'res', id: 'skill', target: 180 },
    y7: { text: '통장 190만 원 이상으로 해 넘기기', kind: 'coin', target: 190 },
    y10: { text: '담당자 신뢰 90', kind: 'res', id: 'req', target: 90 },
    y15: { text: '강의력 400', kind: 'res', id: 'skill', target: 400 },
    y20: { text: '담당자 신뢰 95', kind: 'res', id: 'req', target: 95 }
  };

  /* ---------- 현장의 딜레마 ---------- */
  /* fx: 바로 적용, out: 확률 갈래 [{p, fx, news, flag}], note: 결과 미리보기 끝에 붙는 한 줄 */
  D.DILEMMAS = [
    /* 1년차 */
    { id: 'freeask', year: 1, week: 14, tag: '부탁',
      title: '한 번만 무료로',
      text: '{p:manager}이 학부모 공개 수업 날 특강을 한 번만 무료로 해 줄 수 있느냐고 묻습니다. 준비에 이틀이 듭니다.',
      choices: [
        { label: '기쁘게 한다', fx: { hp: -7 },
          out: [{ p: 0.7, fx: { req: 4, stu: 1 }, news: '특강이 끝나고 교장 선생님이 이름을 기억해 주었습니다.', flag: 'freeFavor' }, { p: 0.3, fx: { req: 1 }, news: '다음에도 무료로 부탁해도 되는 분위기가 되었습니다.' }] },
        { label: '강사료를 물어본다', fx: { hp: -2 },
          out: [{ p: 0.5, fx: { coin: 4, req: 1 }, news: '예산에서 사례비가 나왔습니다. {p:manager}이 애써 주었습니다.' }, { p: 0.5, fx: { req: -2 }, news: '예산이 없다는 답을 들었습니다. 분위기가 살짝 어색해졌습니다.' }] },
        { label: '이번에는 어렵다고 한다', fx: {},
          out: [{ p: 0.6, fx: {}, news: '다음에 다시 이야기하자고 했습니다.' }, { p: 0.4, fx: { req: -4 }, news: '다른 강사에게 부탁이 갔습니다. 소식이 한동안 뜸했습니다.' }] }
      ] },
    { id: 'bag', year: 1, week: 26, tag: '교구 운반',
      title: '무거운 교구 가방',
      text: '두 학교를 오가는 날, 교구 가방이 어깨를 누릅니다. 택시를 타면 오늘 강사료의 절반이 날아갑니다.',
      choices: [
        { label: '택시를 탄다', fx: { coin: -10, hp: 2 } },
        { label: '지하철로 간다', fx: { hp: -6 },
          out: [{ p: 0.8, fx: { skill: 0.5 }, news: '짐을 끌고도 시간에 맞췄습니다.' }, { p: 0.2, fx: { req: -3 }, news: '환승을 놓쳐 수업이 오 분 늦게 시작했습니다.' }] },
        { label: '교구를 반으로 줄인다', fx: { hp: -3 },
          out: [{ p: 0.6, fx: { stu: 2 }, news: '교구 없이 말로 하는 활동이 뜻밖에 잘 먹혔습니다.' }, { p: 0.4, fx: { stu: -3 }, news: '아이들이 교구가 없다며 시큰둥해했습니다.' }] }
      ] },
    { id: 'hoarse', year: 1, week: 36, tag: '아픈 날',
      title: '목이 잠긴 아침',
      text: '수업 한 시간 전, 목소리가 나오지 않습니다. 계약서에는 못 나올 때 강사가 대신할 사람을 구한다고 적혀 있습니다.',
      choices: [
        { label: '대체 강사를 구한다', fx: { coin: -12, hp: 3 },
          out: [{ p: 0.7, fx: { req: 1 }, news: '동료 강사가 수업을 맡아 주었습니다. 저녁에 커피를 사기로 했습니다.', flag: 'hadSub' }, { p: 0.3, fx: { req: -3 }, news: '연락이 닿는 사람이 없어 휴강 문자를 보냈습니다.' }] },
        { label: '쉰 목으로 나간다', fx: { hp: -6, req: 2 }, note: '수업은 빠지지 않음',
          out: [{ p: 0.5, fx: { stu: 2 }, news: '손짓으로 하는 수업이 뜻밖에 웃겼습니다.' }, { p: 0.5, fx: { stu: -3, hp: -3 }, news: '뒷자리까지 목소리가 닿지 않았습니다.' }] },
        { label: '보강 날짜를 잡는다', fx: { hp: -3 },
          out: [{ p: 0.6, fx: { req: 1 }, news: '다음 주에 보강을 하기로 정리되었습니다.' }, { p: 0.4, fx: { req: -2, stu: -2 }, news: '보강 날짜가 서로 맞지 않아 한 주가 비었습니다.' }] }
      ] },
    /* 2년차 */
    { id: 'fullclass', year: 2, week: 15, tag: '폐강',
      title: '모자란 신청 인원',
      text: '수강료로 운영되는 수업에 신청이 여덟 명뿐입니다. 한 명만 더 있으면 반이 유지된다는 말이 나옵니다.',
      choices: [
        { label: '전단을 돌린다', fx: { hp: -6 },
          out: [{ p: 0.5, fx: { coin: 5, stu: 1 }, news: '신청이 두 명 늘어 반이 유지되었습니다.' }, { p: 0.5, fx: { coin: -2 }, news: '전단은 교실 바닥에서 발견되었습니다.' }] },
        { label: '여덟 명으로 연다', fx: { coin: -12, stu: 2 }, note: '한 명 한 명 챙기기는 쉽지만 수강료가 적음' },
        { label: '다른 반과 합친다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: { req: 1 }, news: '학년이 다른 아이들이 섞여 뜻밖에 잘 어울렸습니다.' }, { p: 0.4, fx: { stu: -3 }, news: '수준 차이가 커서 수업 진행이 어려웠습니다.' }] }
      ] },
    { id: 'latetext', year: 2, week: 26, tag: '학부모',
      title: '밤 열한 시의 문자',
      text: '한 학부모가 밤 열한 시에 문자를 보냈습니다. 아이가 수업이 재미없다고 했다는 내용입니다.',
      choices: [
        { label: '바로 답장한다', fx: { hp: -3 },
          out: [{ p: 0.6, fx: { stu: 2 }, news: '학부모가 고맙다며 이모티콘을 보냈습니다.' }, { p: 0.4, fx: { hp: -4 }, news: '답장에 답장이 이어져 자정을 넘겼습니다.' }] },
        { label: '아침에 정중히 답한다', fx: { hp: -1 },
          out: [{ p: 0.7, fx: { stu: 1 }, news: '아침 답장에 학부모가 사과까지 했습니다.' }, { p: 0.3, fx: { stu: -2, req: -1 }, news: '학부모가 담당 선생님께 먼저 전화했습니다.' }] },
        { label: '아이를 먼저 만난다', fx: { hp: -5, skill: 2 }, flag: 'metKid',
          out: [{ p: 0.7, fx: { stu: 3 }, news: '아이는 친구 자리가 멀어서 그랬다고 했습니다. 자리를 바꿨습니다.' }, { p: 0.3, fx: {}, news: '아이는 별말 없이 웃기만 했습니다.' }] }
      ] },
    { id: 'renewal', year: 2, week: 38, tag: '재계약',
      real: '학교가 외부강사를 다시 뽑을 때는 이력서와 운영 제안서 같은 서류를 받고 면접을 보는 경우가 많습니다. 계약 기간은 학교마다 다르지만 한 학년도 단위인 곳이 많습니다.',
      title: '재계약 면접 자리',
      text: '다음 학년도 공고가 났습니다. 같은 학교여도 서류와 면접을 다시 거칩니다. 면접관이 올해 한 일을 묻습니다.',
      choices: [
        { label: '수강생 수를 말한다', when: function (S) { return S.res.stu >= 65; }, fx: { hp: -2 }, note: '수강생 반응이 높아 숫자가 힘이 됨',
          out: [{ p: 0.75, fx: { req: 2, coin: 2 }, news: '신청 숫자를 보여 주자 학교가 내년에 반 하나를 더 열기로 했습니다.' }, { p: 0.25, fx: { req: -1 }, news: '숫자보다 수업 내용을 듣고 싶었다는 말이 돌아왔습니다.' }] },
        { label: '아이들 변화 말하기', fx: { hp: -3 }, note: '말한 사례는 다음 해 보고서에 자료로 내야 함',
          out: [{ p: 0.6, fx: { req: 2, stu: 2 }, news: '발표를 처음 해 본 아이 이야기에 면접관이 웃었습니다. 그 사례를 내년 보고서에 넣어 달라고 했습니다.', flag: 'proofAsk' }, { p: 0.4, fx: { req: -1 }, news: '구체적인 근거를 물었는데 대답이 막혔습니다.' }] },
        { label: '내년 계획 말하기', fx: { hp: -4, skill: 1.5 }, note: '새 단원을 약속하면 다음 해 교구비가 듦',
          out: [{ p: 0.5, fx: { req: 4 }, news: '새 단원 계획이 마음에 든다는 말을 들었습니다. 내년 시간표에 넣기로 했습니다.', flag: 'newUnit' }, { p: 0.5, fx: { req: -2 }, news: '올해 이야기를 먼저 듣고 싶었다는 말이 돌아왔습니다.' }] },
        { label: '수강생 수를 말한다', when: function (S) { return S.res.stu < 65; }, fx: { hp: -2 }, note: '수강생 반응이 낮아 숫자가 약점이 될 수 있음',
          out: [{ p: 0.35, fx: { req: 2 }, news: '숫자가 분명해서 면접관이 메모를 했습니다.' }, { p: 0.65, fx: { req: -2 }, news: '수가 적은 반 이야기에 면접관 표정이 굳었습니다.' }] }
      ] },
    /* 3년차 */
    { id: 'taxmay', year: 3, week: 11, tag: '세금',
      title: '5월의 신고 기간',
      text: '5월은 종합소득세 신고 기간입니다. 작년 강사료에서 원천징수로 미리 뗀 세금을 정산합니다. 영수증과 입금 내역이 휴대폰 사진첩에 흩어져 있습니다.',
      choices: [
        { label: '직접 신고한다', fx: { hp: -6 }, lean: 'rule',
          out: [{ p: 0.6, fx: { coin: 3, skill: 0.3 }, news: '환급이 조금 돌아왔습니다. 숫자 공부도 되었습니다.' }, { p: 0.4, fx: { hp: -3, coin: -1 }, news: '비용 항목을 빠뜨려 한 번 더 고쳤습니다.' }] },
        { label: '세무사에게 맡긴다', fx: { coin: -6, hp: -1 },
          out: [{ p: 0.8, fx: { coin: 2 }, news: '세무사가 놓칠 뻔한 항목을 찾아 주었습니다.' }, { p: 0.2, fx: {}, news: '환급액이 수수료와 비슷했습니다.' }] },
        { label: '다음 주로 미룬다', fx: {},
          out: [{ p: 0.5, fx: {}, news: '다음 주에 겨우 시간을 냈습니다.' }, { p: 0.5, fx: { coin: -5, hp: -3 }, news: '가산세 안내문이 우편함에 들어 있었습니다.', flag: 'taxLate' }] }
      ] },
    { id: 'clash', year: 3, week: 28, tag: '시간표',
      title: '겹친 수요일 세 시',
      text: '두 학교에서 같은 수요일 세 시에 수업을 달라고 합니다. 둘 다 이번 학기 가장 큰 수입원입니다.',
      choices: [
        { label: '시간 조정 부탁', fx: { hp: -3 },
          out: [{ p: 0.5, fx: { req: 2 }, news: '담당 선생님이 시간표를 한 칸 옮겨 주었습니다.' }, { p: 0.5, fx: { req: -3 }, news: '시간표 바꾸기가 어렵다는 답이 돌아왔습니다.' }] },
        { label: '빠듯하게 맞춘다', fx: { hp: -8, coin: 6 },
          out: [{ p: 0.6, fx: { req: 1 }, news: '첫 수업을 오 분 일찍 끝내고 달려 시간에 맞췄습니다.' }, { p: 0.4, fx: { req: -3, stu: -3 }, news: '둘째 학교에서 십 분 늦게 시작했습니다.' }] },
        { label: '한 곳을 내려놓는다', fx: { coin: -8, hp: 2 }, note: '다음 학기 그 학교와는 연락이 뜸해질 수 있음' }
      ] },
    { id: 'healthbill', year: 3, week: 34, tag: '보험료',
      real: '직장에 소속되지 않은 지역가입자는 건강보험료를 전액 본인이 냅니다. 보험료는 소득과 재산을 바탕으로 계산하고, 소득이 늘면 오를 수 있습니다. 정확한 금액은 공단 안내를 따릅니다.',
      title: '건강보험 고지서',
      text: '우편함에 지역가입자 건강보험료 고지서가 왔습니다. 지난달보다 두 칸 올랐습니다. 소득 신고가 늘었기 때문이라고 합니다.',
      choices: [
        { label: '그대로 납부한다', fx: { coin: -2 }, flag: 'insUp', lean: 'rule', note: '이달부터 고정 지출이 조금 늘어남' },
        { label: '공단에 묻는다', fx: { hp: -3 },
          out: [{ p: 0.5, fx: {}, news: '상담원이 계산 방법을 차근차근 설명해 주었습니다. 이유는 이해했습니다.' }, { p: 0.5, fx: { hp: -2, coin: -2 }, news: '통화 대기가 길었고 결과는 같았습니다.', flag: 'insUp' }] },
        { label: '나눠 낼 방법 찾기', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { coin: -1 }, news: '이번 달 부담이 조금 줄었습니다.', flag: 'insUp' }, { p: 0.4, fx: { coin: -2 }, news: '방법이 없다는 답을 받았습니다.', flag: 'insUp' }] }
      ] },
    /* 4년차 */
    { id: 'agencycut', year: 4, week: 8, tag: '업체',
      real: '경기도교육청은 2024년 업체위탁 실무 가이드북을 따로 펴냈습니다. 학교와 강사가 직접 계약하는 개인위탁과 학교가 업체와 계약하는 업체위탁으로 나뉩니다.',
      title: '수수료 이야기',
      text: '업체 {p:agency}이 다음 학기부터 수수료 비율을 올리겠다고 합니다. 대신 학교 한 곳을 더 소개해 준다고 합니다.',
      choices: [
        { label: '받고 새 학교를 맡는다', fx: { coin: -3, hp: -4 },
          out: [{ p: 0.6, fx: { req: 2 }, news: '새 학교는 교실이 넓고 담당 선생님이 친절했습니다.' }, { p: 0.4, fx: { hp: -3 }, news: '새 학교는 버스를 두 번 갈아타야 했습니다.' }] },
        { label: '수수료 조정을 부탁한다', fx: { hp: -2 }, flag: 'feeTalk',
          out: [{ p: 0.4, fx: { coin: 3 }, news: '비율을 조금 깎아 주었습니다.' }, { p: 0.6, fx: { req: -3 }, news: '다른 강사들은 말이 없다더라는 답이 돌아왔습니다.' }] },
        { label: '직접 계약을 찾는다', fx: { hp: -6 },
          out: [{ p: 0.5, fx: { coin: 4, req: 2 }, news: '학교 한 곳과 직접 계약을 맺었습니다.' }, { p: 0.5, fx: { coin: -4 }, news: '일감이 비어 한 달 수입이 줄었습니다.' }] }
      ] },
    { id: 'planask', year: 4, week: 26, tag: '교안',
      title: '교안을 통째로',
      text: '기관 담당자가 다음 학기 강사에게 넘기겠다며 교안 파일을 통째로 공유해 달라고 합니다. 만드는 데 두 달이 걸렸습니다.',
      choices: [
        { label: '파일을 준다', fx: { req: 3, coin: -6, hp: -2 }, lean: 'people', note: '자료 이용료를 받을 길이 없어짐',
          out: [{ p: 0.5, fx: {}, news: '교안이 새 강사의 첫 수업에 그대로 쓰였습니다.', flag: 'sharedPlan' }, { p: 0.5, fx: { req: 1 }, news: '새 강사가 고맙다는 인사를 보내왔습니다.' }] },
        { label: '요약본만 준다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: { req: 1, skill: 1 }, news: '요약본으로도 충분하다는 답을 받았습니다. 요약하며 내 교안의 빈틈도 보았습니다.' }, { p: 0.4, fx: { req: -2 }, news: '전체가 필요하다며 다시 연락이 왔습니다.' }] },
        { label: '따로 계약하자 한다', fx: { hp: -3 },
          out: [{ p: 0.4, fx: { coin: 6 }, news: '자료 이용료를 처음으로 받았습니다.' }, { p: 0.6, fx: { req: -4 }, news: '분위기가 굳었습니다. 담당자는 알아보겠다고만 했습니다.' }] }
      ] },
    { id: 'openrage', year: 4, week: 38, tag: '민원',
      title: '공개 수업 날의 목소리',
      text: '한 학부모가 공개 수업 중에 아이들이 보는 앞에서 목소리를 높였습니다. 수업 내용이 아이에게 맞지 않는다고 합니다.',
      choices: [
        { label: '아이 이야기부터 꺼낸다', when: function (S) { return S.flags.metKid; }, fx: { hp: -2 }, out: [{ p: 0.8, fx: { stu: 2, req: 2 }, news: '아이를 먼저 만나 보는 방식을 이야기하자 학부모의 목소리가 낮아졌습니다.' }, { p: 0.2, fx: { hp: -3, stu: -1 }, news: '이야기가 길어져 수업 시간이 줄었습니다.' }] },
        { label: '멈추고 들어 본다', when: function (S) { return !S.flags.metKid; }, fx: { hp: -5 },
          out: [{ p: 0.6, fx: { stu: 2, req: 2 }, news: '끝까지 듣자 학부모의 목소리가 낮아졌습니다.' }, { p: 0.4, fx: { hp: -4, stu: -2 }, news: '이야기가 길어져 수업 시간이 절반이 되었습니다.' }] },
        { label: '담당 선생님을 부른다', fx: { hp: -1, req: -1 },
          out: [{ p: 0.7, fx: { stu: 1 }, news: '담당 선생님이 학부모를 밖으로 모셨고 수업은 이어졌습니다.' }, { p: 0.3, fx: { req: -2 }, news: '담당 선생님이 곤란한 표정을 지었습니다.' }] },
        { label: '끝나고 이야기한다', fx: {},
          out: [{ p: 0.5, fx: { stu: 3 }, news: '아이들은 수업을 끝까지 즐겼습니다. 학부모도 마지막에 사과했습니다.' }, { p: 0.5, fx: { req: -3 }, news: '학부모가 수업이 끝날 때까지 서서 지켜보다가 담당 선생님을 찾아갔습니다.' }] }
      ] },
    /* 5년차 */
    { id: 'hourlyswitch', year: 5, week: 6, tag: '수강료',
      title: '시급제로 바뀐다는 공문',
      text: '학교가 방과후 수업을 시급제로 바꾼다고 알려 옵니다. 지난달 수강료 수입은 62만 원이었는데 시급 4만 원에 8시간이면 32만 원입니다.',
      choices: [
        { label: '시급제를 받아들인다', fx: { coin: -3, hp: 2, req: 1 }, flag: 'hourlyIn', note: '수입은 줄고 수강료 정산 서류가 없어짐' },
        { label: '시간을 늘려 달라 한다', fx: { hp: -2 },
          out: [{ p: 0.5, fx: { coin: 3, hp: -3 }, news: '시간이 두 시간 늘어 수입 차이가 줄었습니다. 저녁 수업이 하나 생겼습니다.' }, { p: 0.5, fx: { req: -2 }, news: '시간표가 이미 짜여 있다는 답을 받았습니다.' }] },
        { label: '수강료 방식 학교 찾기', fx: { hp: -5 }, note: '신청 인원에 따라 수입이 크게 달라짐',
          out: [{ p: 0.5, fx: { coin: 5 }, news: '수강료 방식인 학교의 공고를 찾아 다음 학기 반을 맡았습니다.', flag: 'feeSchool' }, { p: 0.5, fx: { coin: -2 }, news: '지원서만 쓰고 연락은 오지 않았습니다.' }] }
      ] },
    { id: 'summergap', year: 5, week: 20, tag: '비수기',
      title: '여름 방학 통장',
      text: '8월이 다가옵니다. 수업은 거의 없는데 월세와 보험료는 그대로 나갑니다. 통장 잔액이 얇습니다.',
      choices: [
        { label: '단기 부업을 잡는다', fx: { hp: -6, coin: 6 } },
        { label: '모아 둔 돈으로 버틴다', fx: { coin: -5, hp: 3 } },
        { label: '가을 제안서 미리 쓰기', fx: { hp: -4 }, flag: 'earlyPitch',
          out: [{ p: 0.6, fx: { coin: 2, req: 2 }, news: '가을 학기 수업 자리 하나가 일찍 확정되었습니다.' }, { p: 0.4, fx: {}, news: '쓴 제안서는 서랍에 들어갔습니다.' }] }
      ] },
    { id: 'sub', year: 5, week: 34, tag: '아픈 날',
      title: '대신 맡아 줄 사람',
      text: '수업이 세 개 겹친 주에 열이 납니다. 대체 강사를 구할 수 있는 사람은 한 명뿐인데 그 사람도 바쁩니다.',
      choices: [
        { label: '지난번 동료에게 다시 부탁한다', when: function (S) { return S.flags.hadSub; }, fx: { coin: -9, hp: 4 }, out: [{ p: 0.8, fx: { req: 1 }, news: '지난번에 맡아 준 동료가 사정을 알고 바로 수업을 이어받았습니다.', flag: 'peerHelp' }, { p: 0.2, fx: { req: -2 }, news: '동료의 일정이 겹쳐 한 수업이 휴강되었습니다.' }] },
        { label: '부탁한다', when: function (S) { return !S.flags.hadSub; }, fx: { coin: -12, hp: 4 },
          out: [{ p: 0.7, fx: { req: 1 }, news: '동료가 하루 일정을 비워 수업을 맡아 주었습니다.', flag: 'peerHelp' }, { p: 0.3, fx: { req: -2 }, news: '동료가 거절해 한 수업이 휴강되었습니다.' }] },
        { label: '이틀 쉬고 보강한다', fx: { hp: -3 },
          out: [{ p: 0.6, fx: {}, news: '보강 날짜는 학교와 잘 맞았습니다.' }, { p: 0.4, fx: { stu: -3, req: -2 }, news: '보강이 맞지 않아 두 수업이 줄었습니다.' }] },
        { label: '열을 안고 나간다', fx: { hp: -10 },
          out: [{ p: 0.4, fx: { stu: 1, req: 2 }, news: '마스크 뒤로 웃으며 수업을 마쳤고, 빠지지 않는 강사라는 말이 돌았습니다.' }, { p: 0.6, fx: { hp: -6, stu: -3 }, news: '수업 도중 어지러워 앉아서 진행했습니다.' }] }
      ] },
    /* 7년차 */
    { id: 'newfield', year: 7, week: 14, tag: '새 분야',
      title: '새 수업 분야',
      text: '코딩 수업 강사가 부족하다는 말이 돌고 있습니다. 연수 신청비는 12만 원이고 석 달이 걸립니다. 내 분야와는 거리가 있습니다.',
      choices: [
        { label: '연수를 듣는다', fx: { coin: -12, hp: -5 }, flag: 'codingCert',
          out: [{ p: 0.7, fx: { skill: 3, req: 1, stu: 3 }, news: '새 분야 수업을 맡을 자격이 생겼고 새 반에 아이들이 몰렸습니다.' }, { p: 0.3, fx: { skill: 1, stu: 1 }, news: '연수가 생각보다 입문 수준이었습니다.' }] },
        { label: '무료 영상으로 맛본다', fx: { hp: -3 },
          out: [{ p: 0.5, fx: { skill: 1 }, news: '영상 몇 개로 감을 잡았습니다.' }, { p: 0.5, fx: {}, news: '재미는 있었지만 수업 수준은 아니었습니다.' }] },
        { label: '지금 분야를 더 판다', fx: { hp: -2, skill: 1, stu: -2 }, note: '코딩 수업 신청이 다른 강사에게 감' }
      ] },
    { id: 'insurance', year: 7, week: 30, tag: '보험',
      alt: [{ when: function (S) { return S.flags.insUp; }, text: '동료가 보험 이야기를 꺼냅니다. 건강보험 고지서가 올랐던 일이 떠오릅니다. 가입하면 달마다 얼마씩 나가지만 일이 끊기거나 다쳤을 때 기댈 곳이 생긴다고 합니다.' }],
      real: '방과후학교 강사는 2021년 7월부터 시행된 노무제공자 고용보험 적용 직종에 들어갔고 산재보험도 적용됩니다. 월 보수가 80만 원 미만이면 적용에서 빠지고 계약이 둘 이상이면 합산해 신청할 수 있습니다(2022년 1월부터).',
      title: '고용보험 안내문',
      text: '동료가 보험 이야기를 꺼냅니다. 가입하면 달마다 얼마씩 나가지만 일이 끊기거나 다쳤을 때 기댈 곳이 생긴다고 합니다.',
      choices: [
        { label: '가입 신청을 한다', fx: { coin: -2, hp: -1 }, flag: 'insured', lean: 'rule', note: '고정 지출이 조금 늘고 아플 때의 부담이 줄어듦' },
        { label: '다음 학기에 본다', fx: { hp: 1 },
          out: [{ p: 0.4, delay: 6, fx: { coin: -4, hp: -2 }, news: '손목을 삐어 두 주 동안 수업을 쉬었습니다. 보험이 없어 그달 강사료가 비었습니다.' }, { p: 0.6, fx: {}, news: '서류는 서랍에 넣어 두었습니다.' }] },
        { label: '동료와 같이 알아본다', fx: { hp: -2 },
          out: [{ p: 0.6, fx: { req: 1 }, news: '모임 동료와 서류를 같이 챙겼습니다.', flag: 'insured' }, { p: 0.4, fx: {}, news: '내 월 보수는 기준에 못 미쳐 신청 대상이 되지 않았습니다.' }] }
      ] },
    { id: 'noextend', year: 7, week: 38, tag: '재계약',
      title: '점수는 좋았는데',
      text: '만족도 조사 점수는 학교에서 가장 높았다고 합니다. 그런데 다음 학년도 공고 결과에 내 이름이 없습니다.',
      choices: [
        { label: '이유를 정중히 묻는다', fx: { hp: -3 },
          out: [{ p: 0.5, fx: { req: 1, skill: 1 }, news: '새 과목 구성 때문이라는 설명과 함께 다음 기회를 약속받았습니다.' }, { p: 0.5, fx: { hp: -3 }, news: '학교 사정이라는 말만 돌아왔습니다.' }] },
        { label: '미리 쓴 제안서를 낸다', when: function (S) { return S.flags.earlyPitch; }, fx: { hp: -2 }, out: [{ p: 0.7, fx: { coin: 4, req: 1, stu: 1 }, news: '여름에 써 둔 제안서를 이웃 학교에 냈고 한 곳에서 면접 연락이 왔습니다.' }, { p: 0.3, fx: {}, news: '제안서를 냈지만 모집이 이미 끝난 학교였습니다.' }] },
        { label: '다른 학교 찾기', when: function (S) { return !S.flags.earlyPitch; }, fx: { hp: -5, coin: -1 },
          out: [{ p: 0.6, fx: { coin: 4, req: 1, stu: 1 }, news: '이웃 학교 한 곳에서 면접 연락이 왔습니다.' }, { p: 0.4, fx: {}, news: '모집이 모두 끝난 학교뿐이었습니다.' }] },
        { label: '이번 학기는 쉬어 간다', fx: { hp: 8, coin: -10, stu: -3 }, note: '쉬는 동안 반 아이들이 다른 강사에게 감' }
      ] },
    /* 10년차 */
    { id: 'bookoffer', year: 10, week: 12, tag: '출판',
      title: '교재 원고 제안',
      text: '출판사에서 수업 교안을 교재로 엮어 보지 않겠느냐고 연락이 왔습니다. 인세는 적지만 이름이 남습니다.',
      choices: [
        { label: '모아 둔 자료로 쓴다', when: function (S) { return S.flags.ownArt || S.flags.ownPlan; }, fx: { hp: -3, coin: -6 }, note: '원고를 쓰는 달에는 수업을 줄여 수입이 줄어듦',
          out: [{ p: 0.7, fx: { skill: 2, stu: 1 }, news: '모아 둔 자료로 목차를 짜자 원고가 빨리 모양을 갖췄습니다.', flag: 'bookIdea' }, { p: 0.3, fx: { hp: -2 }, news: '원고 일정이 수업과 겹쳐 밤샘이 늘었습니다.', flag: 'bookIdea' }] },
        { label: '써 보겠다고 한다', when: function (S) { return !S.flags.ownArt && !S.flags.ownPlan; }, fx: { hp: -7, coin: -6 }, note: '원고를 쓰는 달에는 수업을 줄여 수입이 줄어듦',
          out: [{ p: 0.6, fx: { skill: 2, stu: 1 }, news: '목차를 짜자 오래 한 수업이 한눈에 보였습니다.', flag: 'bookIdea' }, { p: 0.4, fx: { hp: -3 }, news: '원고 일정이 수업과 겹쳐 밤샘이 늘었습니다.', flag: 'bookIdea' }] },
        { label: '조건부터 듣는다', fx: { hp: -2 },
          out: [{ p: 0.5, fx: { skill: 1 }, news: '출판 일정과 분량을 정확히 알게 되었습니다.' }, { p: 0.5, fx: {}, news: '조건이 나와 있는 것이 거의 없었습니다.' }] },
        { label: '아직 이르다고 한다', fx: { hp: 1 } }
      ] },
    { id: 'junior', year: 10, week: 26, tag: '후배',
      title: '강사 지망생의 부탁',
      text: '같은 모임의 지망생이 수업을 한 번만 따라다니며 배우게 해 달라고 합니다. 따라다니는 날은 내 준비 시간도 더 듭니다.',
      choices: [
        { label: '흔쾌히 승낙한다', fx: { hp: -5, coin: -3 }, flag: 'mentored',
          out: [{ p: 0.7, fx: { req: 2, stu: 1 }, news: '지망생이 수업 뒤 정리한 노트를 보내왔습니다. 내 수업이 정리된 느낌이었습니다.' }, { p: 0.3, fx: { stu: -2 }, news: '지망생이 수업 중 아이들에게 말을 걸어 흐름이 끊겼습니다.' }] },
        { label: '교안만 공유한다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { req: 1 }, news: '교안을 받아 간 지망생이 고맙다는 인사를 했습니다.' }, { p: 0.4, fx: {}, news: '교안만으로는 어렵다는 답이 돌아왔습니다.' }] },
        { label: '다음 학기에 하자', fx: { hp: 1, req: -1 }, note: '지망생은 다른 강사를 따라다니게 됨' }
      ] },
    { id: 'bigfirm', year: 10, week: 36, tag: '전속',
      title: '큰 업체의 전속 제안',
      text: '이름 있는 교육 업체가 전속 강사 계약을 제안합니다. 달마다 일정한 돈이 보장되지만 다른 곳에서는 수업을 못 합니다.',
      choices: [
        { label: '전속 계약을 한다', fx: { coin: 4, hp: -3 },
          out: [{ p: 0.6, fx: { req: 2 }, news: '달마다 들어오는 돈이 일정해져 마음이 편해졌습니다.' }, { p: 0.4, fx: { stu: -3 }, news: '업체 교재만 쓰게 되어 내 방식은 접어 두어야 했습니다.' }] },
        { label: '지난 수수료 이야기를 꺼낸다', when: function (S) { return S.flags.feeTalk; }, fx: { hp: -1 }, out: [{ p: 0.7, fx: { coin: 3, req: 2 }, news: '예전에 수수료를 따져 본 이야기를 꺼내자 다른 곳 수업을 두 곳까지 허락받았습니다.' }, { p: 0.3, fx: { req: -1 }, news: '전속이 아니면 어렵다는 답이 왔습니다.' }] },
        { label: '조건을 바꿔 달라 한다', when: function (S) { return !S.flags.feeTalk; }, fx: { hp: -3 },
          out: [{ p: 0.4, fx: { coin: 3, req: 2 }, news: '다른 곳 수업을 두 곳까지 허락받았습니다.' }, { p: 0.6, fx: { req: -1 }, news: '전속이 아니면 어렵다는 답이 왔습니다.' }] },
        { label: '정중히 거절한다', fx: {},
          out: [{ p: 0.7, fx: {}, news: '업체와 인사 정도는 이어 가기로 했습니다.' }, { p: 0.3, fx: { req: -2 }, news: '업체 쪽에서 더는 연락이 오지 않았습니다.' }] }
      ] },
    /* 15년차 */
    { id: 'lostbid', year: 15, week: 14, tag: '탈락',
      title: '공개채용 면접의 결과',
      text: '십오 년 넘게 수업한 학교에서 공개채용 면접을 다시 보았습니다. 서류 점수는 좋았다는데 이름이 발표 명단에 없습니다.',
      choices: [
        { label: '이유를 묻는다', fx: { hp: -3 },
          out: [{ p: 0.5, fx: { req: 2, skill: 1 }, news: '새 사람에게 기회를 주는 방침이라는 설명을 들었습니다. 다음 면접에 쓸 점을 몇 개 적어 두었습니다.' }, { p: 0.5, fx: { hp: -3 }, news: '평가 내용은 공개할 수 없다는 답이 돌아왔습니다.' }] },
        { label: '다른 학교 찾기', fx: { hp: -8, coin: -3 },
          out: [{ p: 0.6, fx: { coin: 4, req: 1, skill: 1.5 }, news: '이웃 학교에서 경력을 높이 보며 면접에 불렀고, 새 과목 연수 자리도 열렸습니다.' }, { p: 0.4, fx: { coin: -3 }, news: '이번 학기 공고가 모두 끝나 있었습니다.' }] },
        { label: '인사로 마무리한다', fx: { hp: -2, stu: 2, coin: -4, req: -3 }, flag: 'lastLetters', note: '마지막 수업에서 아이들이 편지를 줌' }
      ] },
    { id: 'pricewar', year: 15, week: 26, tag: '단가',
      title: '더 낮은 단가',
      text: '젊은 강사가 같은 수업을 더 낮은 단가로 제안했다는 소문이 돕니다. 담당 선생님이 곤란한 얼굴로 단가 이야기를 꺼냅니다.',
      choices: [
        { label: '단가를 맞춘다', fx: { coin: -6, req: 2 } },
        { label: '차이를 보여 준다', fx: { hp: -5 }, flag: 'showedWork',
          out: [{ p: 0.6, fx: { req: 3, stu: 2, skill: 2.5 }, news: '지난 학기 수업 자료를 보여 주자 담당 선생님이 설득되었습니다.' }, { p: 0.4, fx: { req: -3 }, news: '차이를 알아보기엔 단가가 너무 컸습니다.' }] },
        { label: '그 학교는 내려놓는다', fx: { coin: -8, hp: 3 } }
      ] },
    { id: 'schoolday', year: 15, week: 34, tag: '가족',
      title: '아이 학교 행사 날',
      text: '아이의 학교 공개 수업 날과 내 수업이 겹칩니다. 소속이 없으니 쉬겠다고 해도 눈치 볼 사람은 없습니다. 그런데 그날 수업은 재계약 평가 날입니다.',
      choices: [
        { label: '수업에 간다', fx: { req: 3, hp: -4 }, lean: 'rule',
          out: [{ p: 0.6, fx: {}, news: '아이는 저녁에 사진을 보내 달라고만 했습니다.' }, { p: 0.4, fx: { hp: -3 }, news: '아이가 말없이 문을 닫고 들어갔습니다.' }] },
        { label: '아이 학교에 간다', fx: { hp: 4, req: -2 },
          out: [{ p: 0.7, fx: { stu: 1 }, news: '아이가 손을 흔드는 모습이 오래 남았습니다.' }, { p: 0.3, fx: { req: -2 }, news: '수업 평가 날 대신 온 동료가 내 이름을 말하지 못했습니다.' }] },
        { label: '평가 시간만 옮긴다', fx: { hp: -3 },
          out: [{ p: 0.5, fx: { req: 1 }, news: '평가 날이 이틀 뒤로 옮겨졌습니다.' }, { p: 0.5, fx: { req: -3 }, news: '일정을 옮기기 어렵다는 답을 들었습니다.' }] }
      ] },
    /* 20년차 */
    { id: 'lastbid', year: 20, week: 12, tag: '마지막',
      title: '새 학기 공고의 이름',
      text: '새 학기 공고에서 낯선 이름이 눈에 들어옵니다. 지난 학기 보조 강사였던 사람입니다. 내 자리를 이을 사람입니다.',
      choices: [
        { label: '정리한 자료로 추천서를 쓴다', when: function (S) { return S.flags.showedWork; }, fx: { hp: -2, req: 4 }, out: [{ p: 0.8, fx: { stu: 2 }, news: '후배가 합격했다고 전화를 걸어 왔습니다.' }, { p: 0.2, fx: {}, news: '결과는 아쉬웠지만 후배가 다시 도전하기로 했습니다.' }] },
        { label: '추천서를 써 준다', when: function (S) { return !S.flags.showedWork; }, fx: { hp: -3, req: 4 },
          out: [{ p: 0.8, fx: { stu: 2 }, news: '후배가 합격했다고 전화를 걸어 왔습니다.' }, { p: 0.2, fx: {}, news: '결과는 아쉬웠지만 후배가 다시 도전하기로 했습니다.' }] },
        { label: '나도 지원한다', fx: { hp: -5 },
          out: [{ p: 0.5, fx: { req: 3, coin: 6 }, news: '면접관이 경력을 먼저 알아보았습니다.' }, { p: 0.5, fx: { hp: -3 }, news: '결과는 다음 달에 나온다고 합니다.' }] },
        { label: '이번에는 지켜본다', fx: { hp: 3, stu: 1, req: -2 }, note: '후임 추천을 기다리던 담당자들이 섭섭해할 수 있음' }
      ] },
    { id: 'thankyou', year: 20, week: 26, tag: '인사',
      title: '졸업생이 보낸 상자',
      text: '택배 상자가 도착했습니다. 처음 맡았던 반 아이가 성인이 되어 보낸 편지와 작은 상자입니다. 수업 시작 십 분 전입니다.',
      alt: [{ when: function (S) { return S.flags.lastLetters; }, text: '택배 상자가 도착했습니다. 마지막 수업 날 편지를 건네던 아이 가운데 한 명이 성인이 되어 보낸 편지와 작은 상자입니다. 수업 시작 십 분 전입니다.' }],
      choices: [
        { label: '그 자리에서 연다', fx: { hp: 3, stu: 3, req: -2 }, note: '수업 시작이 늦어질 수 있음' },
        { label: '수업을 마치고 연다', fx: { hp: 1, stu: 2, req: 1 } },
        { label: '답장을 먼저 쓴다', fx: { hp: -2, stu: 4 } }
      ] },
    { id: 'howlong', year: 20, week: 38, tag: '앞날',
      title: '몇 학기를 더 할까',
      text: '무릎이 시큰거리는 날이 늘었습니다. 새 학기 시간표는 그대로 오고 몇 년을 더 할지는 내가 정할 수 있습니다.',
      choices: [
        { label: '줄여서 오래 간다', fx: { coin: -8, hp: 5, req: -2 }, note: '맡는 수업이 줄어 학교 몇 곳과 멀어짐' },
        { label: '지금 속도로 간다', fx: { hp: -5, coin: 3, req: 3 } },
        { label: '수업 요일을 정한다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { req: 2 }, news: '요일을 정해 두자 담당 선생님들이 시간표를 맞춰 주었습니다.' }, { p: 0.4, fx: { req: -1 }, news: '요일을 정하자 맡을 수 있는 수업이 줄었습니다.' }] }
      ] },
    /* ---------- 7차: 값을 치르는 고르기와 이어지는 일 ---------- */
    { id: 'contract', year: 1, week: 18, tag: '계약',
      title: '계약서의 한 줄',
      text: '위탁 계약서 끝에 "수업 자료의 저작권은 기관에 귀속한다"는 줄이 있습니다. 밤새 만든 교안도 여기에 들어갑니다.',
      choices: [
        { label: '그대로 서명한다', fx: { req: 2 }, flag: 'gaveRights', lean: 'people', note: '기관이 내 교안을 다른 강사 연수에도 쓸 수 있음' },
        { label: '그 줄을 고쳐 달라 한다', fx: { hp: -2, skill: 1.5 }, lean: 'rule',
          out: [{ p: 0.5, fx: { req: -1 }, news: '담당자가 위에 물어보고 "강사가 만든 자료는 강사 것"으로 고쳐 주었습니다.', flag: 'keepRights' },
                { p: 0.5, fx: { req: -3 }, news: '양식이라 고칠 수 없다는 답을 들었습니다. 첫 학기부터 깐깐한 강사로 기억됩니다.', flag: 'gaveRights' }] },
        { label: '{p:senior}에게 먼저 묻는다', fx: { hp: -1, req: -1, skill: 1 }, lean: 'people',
          out: [{ p: 0.6, fx: { skill: 0.5 }, news: '{p:senior}가 같은 줄에 단서를 붙여 서명한 적이 있다며 문구를 알려 주었습니다. 그 문구를 넣어 서명했습니다.', flag: 'keepRights' },
                { p: 0.4, fx: {}, news: '{p:senior}도 같은 줄에 그냥 서명했다는 말뿐이었습니다. 시간이 가서 그대로 서명했습니다.', flag: 'gaveRights' }] }
      ] },
    { id: 'cutrate', year: 2, week: 8, tag: '단가',
      title: '단가를 내리는 대신',
      text: '업체가 시간당 강사료를 4만 원에서 3만 5천 원으로 내리는 대신 반을 두 개 더 주겠다고 합니다. 업체 수수료는 그대로입니다.',
      choices: [
        { label: '받는다', fx: { hp: -1, coin: 2 }, flag: 'lowRate', note: '수입은 조금 늘고 깎인 단가는 소문이 남' },
        { label: '단가는 지킨다', fx: {}, flag: 'rateHeld',
          out: [{ p: 0.6, fx: { req: -4 }, news: '두 반은 다른 강사에게 갔습니다. {p:agency} 답장이 짧아졌습니다.' },
                { p: 0.4, fx: { req: 1 }, news: '업체가 단가를 그대로 두고 반 하나만 더 주었습니다.' }] },
        { label: '반 하나만 원래 단가로', fx: { hp: -1 }, flag: 'rateHalf',
          out: [{ p: 0.5, fx: { coin: 2 }, news: '반 하나를 원래 단가로 맡기로 했습니다.' },
                { p: 0.5, fx: { req: -2 }, news: '다른 강사들은 다 받았다는 말을 들었습니다.' }] }
      ] },
    { id: 'checkslip', year: 4, week: 20, tag: '서류',
      title: '빠진 서명 한 칸',
      text: '이번 달 출강 확인서에 담당 선생님 서명이 한 칸 빠졌습니다. 이대로 내면 그 달 강사료가 다음 달로 밀립니다.',
      choices: [
        { label: '오늘 다시 학교에 간다', fx: { hp: -2, req: 1 }, lean: 'rule' },
        { label: '밀리는 대로 둔다', fx: { coin: -5 },
          out: [{ p: 1, delay: 5, fx: { coin: 4 }, news: '밀렸던 강사료가 이제야 들어왔습니다. 그사이 카드값 연체 수수료가 붙었습니다.' }], note: '5주 뒤 들어옴, 그사이 카드값이 밀림' },
        { label: '사진으로 받아도 되는지 묻는다', fx: { hp: 0 }, lean: 'rule',
          out: [{ p: 0.5, fx: { req: 1 }, news: '행정실이 사진도 받아 주었습니다. 다음 학기부터 확인서를 전자 서명으로 받기로 했습니다.', flag: 'eSign' },
                { p: 0.5, fx: { req: -2, coin: -3 }, news: '원본이 있어야 한다는 답을 들었습니다. 결국 한 달 밀렸습니다.' }] }
      ] },
    { id: 'doublebook', year: 3, week: 5, tag: '섭외',
      title: '같은 날 두 곳',
      text: '다음 주 토요일은 정규 수업 보강을 약속한 날입니다. 그날 기업 연수 특강 제의가 왔습니다. 특강 강사료는 보강 세 번 몫입니다.',
      choices: [
        { label: '특강에 간다', fx: { coin: 8, req: -4, stu: -2 }, flag: 'bailed', note: '보강을 미룬 학교가 기억할 수 있음' },
        { label: '보강을 지킨다', fx: { hp: -1, req: 2 }, flag: 'kept', lean: 'rule',
          out: [{ p: 0.4, delay: 10, fx: { coin: 5 }, news: '그때 거절했던 회사에서 다음 연수를 맡아 달라고 다시 연락했습니다.' },
                { p: 0.6, fx: {}, news: '연수 담당자는 다른 강사를 찾았습니다.' }] },
        { label: '동료에게 특강을 넘긴다', fx: { hp: 0 },
          out: [{ p: 0.7, fx: { req: 1 }, news: '동료가 특강을 맡고 고맙다고 했습니다.', flag: 'peerHelp' },
                { p: 0.3, fx: { req: -1 }, news: '동료의 특강 평이 좋지 않았고 연수 담당자가 내게 섭섭해했습니다.' }] }
      ] },
    { id: 'survey', year: 3, week: 40, tag: '평가',
      title: '낮게 나온 반',
      text: '한 반의 만족도 조사 점수가 유난히 낮습니다. 자유 응답에 "설명이 빠르다"가 여러 번 적혀 있습니다.',
      choices: [
        { label: '담당자와 결과를 같이 본다', fx: { hp: -2 },
          out: [{ p: 0.7, fx: { req: 2, stu: 2 }, news: '담당자가 다음 학기 강의계획서에 복습 시간을 넣자고 했습니다.' },
                { p: 0.3, fx: { req: -2 }, news: '담당자가 점수 이야기를 길게 했습니다.' }] },
        { label: '응답이 적다고 넘긴다', fx: {},
          out: [{ p: 0.5, fx: {}, news: '다음 조사에서는 점수가 평소대로 나왔습니다.' },
                { p: 0.5, delay: 8, fx: { req: -5, coin: -3 }, news: '다음 학기 배정에서 그 반이 빠졌습니다.' }] },
        { label: '진도를 줄이고 복습을 넣는다', fx: { hp: -1, skill: 1, req: -1 }, note: '계획보다 진도가 늦어짐' }
      ] },
    { id: 'rateStuck', year: 4, week: 4, tag: '단가', vfix: true,
      cond: function (S) { return !!S.flags.lowRate; },
      title: '소문난 단가',
      text: '다른 학교 담당자가 "업체에서는 3만 5천 원에 하신다면서요" 하며 같은 강사료를 말합니다. 그 학교 강사료 기준은 더 높습니다.',
      choices: [
        { label: '그 금액에 맡는다', fx: { coin: 2, hp: -1 }, note: '일감은 지키고 단가는 더 굳어짐' },
        { label: '강사료 기준표를 보여 달라 한다', fx: { hp: -2 }, lean: 'rule',
          out: [{ p: 0.6, fx: { coin: 4 }, news: '기준표대로 경력 등급을 다시 매겨 주었습니다.' },
                { p: 0.4, fx: { req: -3 }, news: '예산이 정해져 있다는 답과 함께 분위기가 식었습니다.' }] },
        { label: '업체 실장님에게 먼저 알린다', fx: { hp: -1 }, lean: 'people',
          out: [{ p: 0.5, fx: { coin: 3, req: 1 }, news: '{p:agency}이 학교와 직접 이야기해 단가가 기준표 쪽으로 조금 올라갔습니다.' },
                { p: 0.5, fx: { req: -2 }, news: '실장님이 소문이 어디서 났느냐고 되물으며 난처해했습니다.' }] }
      ] },
    { id: 'rightsBack', year: 4, week: 32, tag: '저작권', vfix: true,
      cond: function (S) { return !!S.flags.gaveRights; },
      title: '내 교안으로 하는 연수',
      text: '기관이 내 교안으로 새 강사 연수를 연다고 합니다. 계약서에 저작권이 기관에 귀속된다고 적혀 있어 막을 수 없습니다.',
      choices: [
        { label: '연수 강사로 나서겠다 한다', fx: { hp: -4 },
          out: [{ p: 0.6, fx: { coin: 6, req: 2 }, news: '연수 강사료를 받고 내 교안을 직접 설명했습니다.' },
                { p: 0.4, fx: { req: -1 }, news: '연수 강사는 이미 정해져 있었습니다.' }] },
        { label: '새 교안을 따로 만든다', fx: { hp: -4, skill: 2 }, flag: 'ownPlan', note: '앞으로 쓸 자료는 내 이름으로 남김' },
        { label: '조용히 넘긴다', fx: { req: 1, stu: -1 } }
      ] },
    { id: 'rightsSell', year: 4, week: 32, tag: '저작권', vfix: true,
      cond: function (S) { return !!S.flags.keepRights && !S.flags.gaveRights; },
      title: '교안을 사겠다는 곳',
      text: '이웃 지역 기관이 내 교안을 사서 자기 강사들에게 쓰게 하고 싶다고 합니다. 첫 해에 계약서 한 줄을 고쳐 둔 덕입니다.',
      choices: [
        { label: '이용료를 받고 판다', fx: { coin: 8, hp: -1 }, note: '내 교안을 쓰는 강사가 이웃 지역에 늘어남' },
        { label: '연수와 묶어 판다', fx: { hp: -4 },
          out: [{ p: 0.6, fx: { coin: 12, req: 2 }, news: '교안과 연수를 함께 맡았습니다.' },
                { p: 0.4, fx: { coin: 4 }, news: '연수 예산은 없다며 교안만 샀습니다.' }] },
        { label: '다른 기관에도 알아본다', fx: { hp: -3 }, lean: 'self',
          out: [{ p: 0.5, fx: { coin: 14, req: 1 }, news: '두 기관이 서로 다른 값을 불렀고 높은 쪽과 계약했습니다.' },
                { p: 0.5, fx: { coin: 3, req: -1 }, news: '이야기가 길어지자 처음 기관이 서운해했고 이용료도 조금 깎였습니다.' }] }
      ] },
    { id: 'bailedBack', year: 5, week: 10, tag: '재계약', vfix: true,
      cond: function (S) { return !!S.flags.bailed; },
      title: '짧아진 답장',
      text: '2년 전 보강을 미뤘던 학교가 다음 학기 강사를 새로 뽑는다는 공고를 냈습니다. 담당자 답장이 짧습니다.',
      choices: [
        { label: '공고에 다시 지원한다', fx: { hp: -4 },
          out: [{ p: 0.5, fx: { req: 4 }, news: '면접에서 그때 일을 먼저 사과했고 다시 뽑혔습니다.' },
                { p: 0.5, fx: { req: -2, coin: -4 }, news: '다른 강사가 뽑혔습니다.' }] },
        { label: '그 학교는 접는다', fx: { coin: -10, hp: 2, stu: 1 } },
        { label: '담당자에게 먼저 편지를 쓴다', fx: { hp: -3 }, lean: 'people',
          out: [{ p: 0.5, fx: { req: 3 }, news: '편지를 읽은 담당자가 면접 자리를 따로 열어 주었습니다.' },
                { p: 0.5, fx: { req: -1 }, news: '답장은 오지 않았습니다.' }] }
      ] },
    { id: 'copyright', year: 5, week: 26, tag: '저작권',
      title: '인터넷에서 가져온 그림',
      text: '활동지에 인터넷에서 찾은 캐릭터 그림을 넣었습니다. 기관이 그 활동지를 누리집에 올리겠다고 합니다. 그림의 저작권은 아직 확인하지 않았습니다.',
      choices: [
        { label: '그림을 직접 다시 그린다', fx: { hp: -4, skill: 1 }, lean: 'rule', flag: 'ownArt' },
        { label: '출처만 적어 보낸다', fx: { hp: 0 },
          out: [{ p: 0.6, fx: {}, news: '활동지가 그대로 올라갔습니다.' },
                { p: 0.4, delay: 6, fx: { req: -5, coin: -3 }, news: '그림 주인 쪽에서 연락이 와 활동지를 내리고 사과문을 보냈습니다.' }], note: '출처를 적어도 허락을 받은 것은 아님' },
        { label: '누리집에는 빼 달라 한다', fx: { req: -2 } }
      ] },
    { id: 'changeContent', year: 7, week: 38, tag: '수업 내용',
      title: '남은 여섯 번',
      text: '학교 담당자가 남은 여섯 번을 대회 대비 문제 풀이로 바꿔 달라고 합니다. 강의계획서에는 만들기 활동이 적혀 있습니다.',
      choices: [
        { label: '문제 풀이로 바꾼다', fx: { req: 3, stu: -4, hp: -1 } },
        { label: '강의계획서대로 간다', fx: { req: -4, stu: 2 }, lean: 'rule' },
        { label: '반씩 섞자고 한다', fx: { hp: -4 },
          out: [{ p: 0.6, fx: { req: 1, stu: 1 }, news: '앞 세 번은 만들기, 뒤 세 번은 문제 풀이로 정했습니다.' },
                { p: 0.4, fx: { req: -1, stu: -1 }, news: '두 가지를 다 하느라 어느 쪽도 끝까지 못 했습니다.' }] }
      ] }
  ];

  /* ---------- v24: 판마다 다른 글 ----------
   * 1) 시작 조건별 첫 해 창 9개(vfix: 뽑기 밖, 그 조건일 때만)
   * 2) 갈라지는 줄기 셋: 계약서(contract) · 단가(cutrate) · 같은 날 두 곳(doublebook). 시작 창은 pack.js keep, 갈래 창은 vfix + cond
   * 3) 결말 글 조각(D.END_BITS)과 갈래 기록(D.BRANCHES). 돈 숫자는 게임용으로 지어낸 값 */
  function SW(ax, id) { return function (S) { return !!(S.vary && S.vary.starts && S.vary.starts[ax] === id); }; }
  function CH(id) { return function (S) { return !!S.chose && S.chose['d:' + id] !== undefined; }; }
  function CI(id) { return function (S) { return S.chose ? S.chose['d:' + id] : undefined; }; }
  D.DILEMMAS.push(
    /* 시작 조건: 강사가 된 길 */
    { id: 'st_teacher', year: 1, week: 37, tag: '교실 운영', vfix: true, cond: SW('way', 'teacher'),
      title: '일어나서 돌아다니는 아이들',
      text: '방과후 수업 사십 분 동안 아이들이 자꾸 일어나 돌아다닙니다. 학교 교사 때는 규칙 하나로 정리되던 일입니다. {p:manager}은 방과후는 학교 수업과 분위기가 다르다고만 말씀하십니다.',
      choices: [
        { label: '첫 시간에 교실 규칙을 정해 칠판에 붙인다', fx: { hp: -4, req: 2, stu: -1 },
          out: [{ p: 0.6, fx: { req: 1 }, news: '규칙 덕에 수업 시작이 빨라졌습니다.' }, { p: 0.4, fx: { stu: -2 }, news: '아이들이 규칙이 많다며 표정이 굳었습니다.' }] },
        { label: '활동을 십 분 단위로 잘라 자리를 옮기게 한다', fx: { hp: -5, skill: 1 }, flag: 'shortAct', note: '이후 수강생 반응이 조금씩 더 오름',
          out: [{ p: 0.7, fx: { stu: 3 }, news: '돌아다니는 시간이 활동 안으로 들어왔습니다.' }, { p: 0.3, fx: { stu: -1 }, news: '준비물을 옮기느라 진도가 더뎠습니다.' }] },
        { label: '{p:manager}께 다른 반은 어떻게 하는지 여쭤본다', fx: { hp: -1, req: 1 },
          out: [{ p: 0.6, fx: { skill: 1 }, news: '자리마다 번호표를 두는 방법을 알려 주었습니다.' }, { p: 0.4, fx: { req: -2 }, news: '그 정도는 강사가 정리해야 한다는 말을 들었습니다.' }] }
      ] },
    { id: 'st_academy', year: 1, week: 37, tag: '진도표', vfix: true, cond: SW('way', 'academy'),
      title: '학원 진도표 그대로',
      text: '학원에서 쓰던 진도표를 방과후 수업에 그대로 가져왔습니다. 진도는 잘 나가는데 {p:manager}이 아이들이 만들기 시간이 없다고 말한다며 걱정을 전합니다.',
      choices: [
        { label: '진도표는 그대로 두고 쉬는 시간에 활동을 넣는다', fx: { hp: -5, skill: 1, req: 1 },
          out: [{ p: 0.5, fx: { stu: 2 }, news: '쉬는 시간 활동이 아이들 사이에서 인기였습니다.' }, { p: 0.5, fx: { hp: -3 }, news: '쉬는 시간이 사라져 목이 계속 잠겼습니다.' }] },
        { label: '진도를 한 단원 줄이고 만들기를 넣는다', fx: { hp: -2, stu: 3 }, flag: 'cutUnit', note: '줄인 단원은 다음 해 앞쪽에 붙여야 함',
          out: [{ p: 0.6, fx: { req: 1 }, news: '만들기 시간에 아이들이 남아서 정리까지 했습니다.' }, { p: 0.4, fx: { req: -2 }, news: '진도가 늦다는 학부모 문자가 담당자에게 갔습니다.' }] },
        { label: '학부모에게 진도표를 보여 주며 이유를 설명한다', fx: { hp: -3, skill: 1 },
          out: [{ p: 0.6, fx: { req: 3 }, news: '진도를 중시하는 학부모들이 고개를 끄덕였습니다.' }, { p: 0.4, fx: { req: -2, stu: -1 }, news: '학원처럼 한다는 말이 담당자 귀에까지 들어갔습니다.' }] }
      ] },
    { id: 'st_fresh', year: 1, week: 37, tag: '수업 소개서', vfix: true, cond: SW('way', 'fresh'),
      title: '내 이름이 적힌 첫 소개서',
      text: '다음 학기 수업 소개서를 처음 직접 써 냅니다. 경력 칸은 거의 비어 있고 자격증 이름만 적혀 있습니다. 학교는 소개서와 함께 수업 장면을 볼 수 있는 자료를 바랍니다.',
      choices: [
        { label: '지난 학기 수업 장면을 정리한 한 장짜리 샘플을 붙인다', fx: { hp: -6, skill: 1 }, flag: 'sampleSheet', note: '이후 담당자 신뢰가 조금씩 더 오름',
          out: [{ p: 0.7, fx: { req: 3 }, news: '샘플을 본 {p:manager}이 이 정도면 알겠다고 했습니다.' }, { p: 0.3, fx: { req: 1 }, news: '샘플은 받았지만 질문은 많았습니다.' }] },
        { label: '자격증과 이수 시간을 먼저 적는다', fx: { hp: -1, req: 1 } },
        { label: '{p:manager}께 소개서 형식을 먼저 여쭤본다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { req: 2 }, news: '지난 강사가 낸 소개서를 참고용으로 보여 주었습니다.' }, { p: 0.4, fx: { req: -1 }, news: '형식은 자유라는 답이라 달라진 것이 없었습니다.' }] }
      ] },
    /* 시작 조건: 생활 모습 */
    { id: 'st_car', year: 1, week: 40, tag: '이동', vfix: true, cond: SW('life', 'car'),
      title: '주차장이 없는 학교',
      text: '자가용으로 가는 학교에 강사 주차 자리가 없습니다. 교구는 많이 가져갈 수 있지만 학교 앞 도로는 수업 시간에 단속이 있습니다. {p:manager}이 주차는 알아서 하라고 합니다.',
      choices: [
        { label: '근처 유료 주차장에 세우고 교구를 다 가져간다', fx: { coin: -3, stu: 2 } },
        { label: '교구를 반으로 줄이고 학교 앞 도로를 피해 멀리 세운다', fx: { hp: -3, stu: -1 } },
        { label: '{p:manager}께 학교 안 임시 주차를 요청한다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { req: 2, coin: 2 }, news: '교직원 주차장 한 칸을 쓰게 해 주었습니다.' }, { p: 0.5, fx: { req: -2 }, news: '안전 문제로 안 된다는 답을 들었습니다.' }] }
      ] },
    { id: 'st_transit', year: 1, week: 40, tag: '이동', vfix: true, cond: SW('life', 'transit'),
      title: '환승 십 분 차이',
      text: '버스에서 지하철로 갈아타는 시간이 십 분 차이로 어긋나면 수업에 늦습니다. 교구 가방은 한쪽 어깨에 걸고 갑니다. 이번 주에는 두 번 아슬아슬했습니다.',
      choices: [
        { label: '한 정거장 일찍 출발해 환승 시간표를 노트에 정리한다', fx: { hp: -4 }, flag: 'routeMap', note: '이후 이동에 드는 돈이 조금 줄어듦',
          out: [{ p: 0.7, fx: { coin: 2 }, news: '정리한 시간표 덕에 택시를 탈 일이 줄었습니다.' }, { p: 0.3, fx: {}, news: '노선이 바뀌어 시간표를 다시 고쳤습니다.' }] },
        { label: '{p:manager}께 시작 시간을 십 분 늦춰 달라고 부탁한다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { req: 1, hp: 2 }, news: '시간표를 한 칸 늦춰 주었습니다.' }, { p: 0.5, fx: { req: -3 }, news: '다른 반도 맞춰야 해서 어렵다는 답이었습니다.' }] },
        { label: '급한 날만 택시를 타기로 한다', fx: { coin: -5, hp: 2 } }
      ] },
    { id: 'st_kids', year: 1, week: 40, tag: '가족', vfix: true, cond: SW('life', 'kids'),
      title: '아이가 열이 난 날',
      text: '수업 두 시간 전에 어린이집에서 아이가 열이 난다고 연락이 왔습니다. 맡길 사람은 오후에야 올 수 있습니다. 수업 하나는 {p:manager}이 학부모 앞에서 시연하는 날입니다.',
      choices: [
        { label: '시연 시간을 오후로 옮겨 달라고 부탁한다', fx: { hp: -2 },
          out: [{ p: 0.5, fx: { req: 1 }, news: '오후로 옮기고 학부모도 이해해 주었습니다.' }, { p: 0.5, fx: { req: -3 }, news: '일정이 정해져 있어 옮길 수 없다고 했습니다.' }] },
        { label: '아이를 데리고 가서 교실 뒤에 앉혀 둔다', fx: { hp: -5, stu: 1 },
          out: [{ p: 0.5, fx: { stu: 2 }, news: '아이가 얌전히 앉아 수업은 무사히 끝났습니다.' }, { p: 0.5, fx: { req: -3, hp: -3 }, news: '학부모가 아이를 데려온 것을 불편해했습니다.' }] },
        { label: '동료 강사에게 시연을 부탁하고 아이를 돌본다', fx: { hp: 1, req: -4 }, flag: 'backupPlan', note: '이후 담당자 신뢰가 조금씩 더 오름' }
      ] },
    /* 시작 조건: 주변 강사들 */
    { id: 'st_senior', year: 1, week: 43, tag: '교안', vfix: true, cond: SW('circle', 'senior'),
      title: '선배가 건넨 교안 파일',
      text: '강사 모임 {p:senior}가 자기 교안 파일을 통째로 보내 줍니다. 그대로 쓰면 준비 시간이 반으로 줄어듭니다. 수업 순서마다 어디서 아이들이 웃는지까지 메모가 달려 있습니다.',
      choices: [
        { label: '그대로 쓰며 수업이 어떻게 흘러가는지 익힌다', fx: { hp: 1, skill: 1, stu: 1, req: -3 } },
        { label: '내 수업에 맞게 순서를 고쳐 가며 쓴다', fx: { hp: -5, skill: 2 }, flag: 'seniorSeat', note: '이후 강의력이 조금씩 더 오름',
          out: [{ p: 0.6, fx: { stu: 2 }, news: '고친 순서에서 아이들 반응이 더 좋았습니다.' }, { p: 0.4, fx: { stu: -2 }, news: '고친 부분에서 흐름이 끊겨 원래대로 돌렸습니다.' }] },
        { label: '교안은 받고 {p:senior}의 수업을 한 번 참관하게 해 달라고 한다', fx: { hp: -3, req: 1 },
          out: [{ p: 0.7, fx: { skill: 3 }, news: '교안에 없는 말투와 쉬는 타이밍을 배웠습니다.' }, { p: 0.3, fx: {}, news: '참관 날짜가 맞지 않아 다음으로 미뤘습니다.' }] }
      ] },
    { id: 'st_solo', year: 1, week: 43, tag: '모임', vfix: true, cond: SW('circle', 'solo'),
      title: '강사 모임 초대',
      text: '같은 학교에 나오는 강사가 월말 모임에 와 보라고 합니다. 모임 회비가 있고 저녁 시간이 들어갑니다. 혼자 준비하는 편이 편하지만 학교 소식은 거기서 먼저 돕니다.',
      choices: [
        { label: '이번 달만 가 보고 이야기를 듣는다', fx: { hp: -3, coin: -2, req: 2 },
          out: [{ p: 0.6, fx: { skill: 1 }, news: '다른 학교의 공고 소식을 하나 들었습니다.' }, { p: 0.4, fx: {}, news: '학교 이야기보다 수업 불만 이야기가 길었습니다.' }] },
        { label: '혼자 하겠다고 하고 대신 교안 정리에 시간을 쓴다', fx: { hp: -3, skill: 2 } },
        { label: '모임 대신 {p:manager}께 소식을 직접 여쭤본다', fx: { hp: -1, req: 1 } }
      ] },
    { id: 'st_online', year: 1, week: 43, tag: '자료', vfix: true, cond: SW('circle', 'online'),
      title: '대화방에 올라온 활동지',
      text: '온라인 강사 대화방에 누군가 활동지 파일을 올렸습니다. 수업에 바로 쓸 수 있어 보이지만 출처 표시가 없습니다. 이번 주 수업 준비가 밀려 있습니다.',
      choices: [
        { label: '받아서 그대로 쓴다', fx: { hp: 2, stu: 1 },
          out: [{ p: 0.7, fx: {}, news: '수업은 무난히 끝났습니다.' }, { p: 0.3, fx: { req: -3 }, news: '학교 담당자가 같은 활동지를 다른 곳에서 보았다고 말했습니다.' }] },
        { label: '올린 사람에게 출처를 묻고 허락을 받아 쓴다', fx: { hp: -2, req: 1 },
          out: [{ p: 0.6, fx: { skill: 1 }, news: '원본 자료 이름과 쓰는 방법을 알려 주었습니다.' }, { p: 0.4, fx: {}, news: '답이 오지 않아 쓰지 못했습니다.' }] },
        { label: '활동지 틀만 참고해 내 것으로 새로 만든다', fx: { hp: -6, skill: 2 }, flag: 'chatShare', note: '이후 수강생 반응이 조금씩 더 오름' }
      ] },

    /* 줄기 1 · 계약서(contract) — 갈래 A: 서명함(gaveRights → rightsBack → rightsCredit) */
    { id: 'rightsCredit', year: 10, week: 22, tag: '저작권', vfix: true, cond: function (S) { return !!S.flags.gaveRights; },
      title: '표지에 없는 이름',
      text: '기관이 내 교안으로 만든 강사 연수 자료집이 나왔습니다. 표지에는 기관 이름만 있고 안쪽에도 내 이름은 없습니다. 담당자는 다음 학기 자료집도 같은 교안으로 만들 거라고 합니다.',
      alt: [{ when: function (S) { return CI('rightsBack')(S) === 0; }, text: '연수 강사로 나선 일을 계기로 기관이 내 교안으로 만든 자료집이 나왔습니다. 표지에는 기관 이름만 있고 안쪽에도 내 이름은 없습니다. 담당자는 다음 학기 자료집도 같은 교안으로 만들 거라고 합니다.' }],
      choices: [
        { label: '이름을 넣어 달라고 요청한다', fx: { hp: -3 }, note: '이름이 실리면 연수 섭외로 이어질 수 있음',
          out: [{ p: 0.5, fx: { req: 1 }, news: '다음 쇄부터 안쪽 면에 이름을 넣어 주기로 했습니다.', flag: 'nameIn' }, { p: 0.5, fx: { req: -2 }, news: '계약서에 따라 기관 이름만 쓴다는 답이 돌아왔습니다.' }] },
        { label: '새 자료는 새 교안으로만 쓰고 이전 교안은 그대로 둔다', fx: { hp: -4, skill: 2, req: -1 } },
        { label: '자료집 개정 작업에 참여하고 참여비를 받는다', fx: { hp: -4, coin: 4, stu: -2 }, note: '학기 중 작업이라 수업 준비가 밀림' }
      ] },
    /* 줄기 1 · 갈래 B: 한 줄을 고쳐 둠(keepRights → rightsSell → rightsRenew) */
    { id: 'rightsRenew', year: 10, week: 22, tag: '저작권', vfix: true, cond: function (S) { return !!S.flags.keepRights && !S.flags.gaveRights; },
      title: '개정판이 필요한 교안',
      text: '교안을 사 간 기관이 새 학기에 맞춰 개정판을 달라고 합니다. 이용료는 지난번과 같은 값으로 하고 싶다고 합니다. 고칠 곳은 많지 않지만 내 수업용 교안도 같이 고쳐야 합니다.',
      alt: [{ when: function (S) { return CI('rightsSell')(S) === 2; }, text: '교안을 사 간 두 기관이 새 학기에 맞춰 개정판을 달라고 합니다. 한 곳은 지난번과 같은 값을, 다른 한 곳은 더 낮은 값을 말합니다. 내 수업용 교안도 같이 고쳐야 합니다.' }],
      choices: [
        { label: '같은 이용료로 개정판을 준다', fx: { hp: -4, req: 2 } },
        { label: '개정판 이용료를 새로 정해 계약서에 적는다', fx: { hp: -3, coin: 4 },
          out: [{ p: 0.5, fx: { coin: 2 }, news: '새 이용료로 계약이 이어졌습니다.' }, { p: 0.5, fx: { req: -3 }, news: '값을 올리자 기관 쪽이 난색을 보였습니다.' }] },
        { label: '개정은 하지 않고 기존 버전만 쓰게 한다', fx: { hp: -1, req: -2, skill: 1 } }
      ] },

    /* 줄기 2 · 단가(cutrate) — 갈래 A: 낮춘 단가를 받음(lowRate → rateStuck → rateRaise) */
    { id: 'rateRaise', year: 7, week: 10, tag: '단가', vfix: true, cond: function (S) { return !!S.flags.lowRate; },
      title: '다시 정하는 단가',
      text: '{p:agency}이 새 학기 단가를 다시 정한다고 알려 옵니다. 지금 단가가 기준이 되어 이번에도 같은 금액에서 시작한다고 합니다. 강사들 사이에서는 말을 꺼내야 하나 하는 이야기가 돕니다.',
      choices: [
        { label: '다른 강사들과 의견을 모아 함께 전한다', fx: { hp: -4 },
          out: [{ p: 0.5, fx: { coin: 4, req: 1 }, news: '단가가 조금 올랐습니다.' }, { p: 0.5, fx: { req: -3 }, news: '단체로 말한 것을 불편해하는 분위기가 되었습니다.' }] },
        { label: '내 경력 자료를 보내 따로 단가를 올려 달라고 한다', fx: { hp: -3, skill: 1 },
          out: [{ p: 0.4, fx: { coin: 5 }, news: '경력을 인정받아 내 단가만 올랐습니다.' }, { p: 0.6, fx: { req: -2 }, news: '기준표대로라는 답만 돌아왔습니다.' }] },
        { label: '그대로 두고 수업 수를 늘린다', fx: { hp: -6, coin: 3 } }
      ] },
    /* 줄기 2 · 갈래 B: 단가를 지킴(rateHeld·rateHalf → rateAsk → rateOffer) */
    { id: 'rateAsk', year: 4, week: 4, tag: '단가', vfix: true, cond: function (S) { return !!(S.flags.rateHeld || S.flags.rateHalf); },
      title: '먼 학교의 새 반',
      text: '{p:agency}이 새 학기 반 몇 개를 먼저 맡아 달라고 합니다. 단가는 그대로 두겠다고 하는데 학교가 멀어 이동이 오래 걸립니다. 다른 강사들은 아직 이야기를 듣지 못했다고 합니다.',
      alt: [{ when: function (S) { return !!S.flags.rateHalf; }, text: '{p:agency}이 새 학기 반 몇 개를 먼저 맡아 달라고 합니다. 반 하나는 예전 단가 그대로 하겠다고 했던 일을 기억하는 듯합니다. 이번에는 학교가 멀어 이동이 오래 걸립니다.' }],
      choices: [
        { label: '맡는다', fx: { hp: -5, coin: 3 } },
        { label: '이동 시간을 단가에 넣어 달라고 한다', fx: { hp: -2 },
          out: [{ p: 0.5, fx: { coin: 3 }, news: '교통비를 따로 주기로 했습니다.' }, { p: 0.5, fx: { req: -2 }, news: '교통비는 어렵다는 답을 들었습니다.' }] },
        { label: '가까운 학교 반만 맡는다', fx: { hp: -1, coin: -2 } }
      ] },
    { id: 'rateOffer', year: 7, week: 10, tag: '계약', vfix: true, cond: function (S) { return !!(S.flags.rateHeld || S.flags.rateHalf); },
      title: '학기 단위 계약 제안',
      text: '{p:agency}이 학기 단위 계약으로 바꾸자고 합니다. 시수는 정해 두고 단가는 그대로입니다. 대신 학교를 마음대로 옮길 수 없다고 합니다.',
      choices: [
        { label: '학기 단위 계약을 한다', fx: { hp: -2, coin: 3 }, flag: 'semLock', note: '다른 학교 제안이 와도 학기 중에는 옮기기 어려움' },
        { label: '시수 조건을 바꿔 달라고 한다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { hp: 4, coin: -1, req: 1 }, news: '시수를 두 시간 줄이는 조건으로 이어졌습니다. 이동이 하나 줄었습니다.' }, { p: 0.5, fx: { req: -2 }, news: '이미 정한 조건이라는 답이 돌아왔습니다.' }] },
        { label: '이번 학기도 따로 정하기로 한다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { coin: 2 }, news: '학기마다 이야기하기로 했고 집 가까운 학교 반 하나를 새로 맡았습니다.' }, { p: 0.4, fx: { coin: -4 }, news: '다음 학기에는 일감이 줄었습니다.' }] }
      ] },

    /* 줄기 3 · 같은 날 두 곳(doublebook) — 갈래 A: 특강에 감(bailed → bailedBack → bailedAgain) */
    { id: 'bailedAgain', year: 10, week: 10, tag: '특강', vfix: true, cond: function (S) { return !!S.flags.bailed; },
      title: '다시 온 특강 부탁',
      text: '예전에 보강을 미뤘던 학교에서 특강 한 번을 다시 부탁합니다. 이번에는 정규 수업 날짜와 겹치지 않는다고 합니다. 그때 이야기는 담당자가 먼저 꺼내지 않았습니다.',
      alt: [{ when: function (S) { return CI('bailedBack')(S) === 0; }, text: '다시 지원해 뽑힌 학교에서 특강 한 번을 부탁합니다. 이번에는 정규 수업 날짜와 겹치지 않는다고 합니다. 처음 지원 때 사과했던 이야기는 담당자가 다시 꺼내지 않았습니다.' }],
      choices: [
        { label: '맡는다', fx: { hp: -4, req: 2 } },
        { label: '날짜 조건을 문서로 받고 맡는다', fx: { hp: -3 },
          out: [{ p: 0.7, fx: { req: 2 }, news: '날짜와 시간을 적은 확인서를 받고 마쳤습니다.' }, { p: 0.3, fx: { req: -1 }, news: '문서까지 받는 것을 담당자가 낯설어했습니다.' }] },
        { label: '이번에는 동료에게 넘긴다', fx: { hp: 1, req: -2 } }
      ] },
    /* 줄기 3 · 갈래 B: 보강을 지킴(kept → keptTrust → keptAsk) */
    { id: 'keptTrust', year: 5, week: 10, tag: '시간표', vfix: true, cond: function (S) { return !!S.flags.kept; },
      title: '먼저 보여 준 시간표',
      text: '보강을 지켰던 학교 담당자가 다음 학기 시간표를 먼저 보여 줍니다. 시간 하나를 더 맡아 달라고 합니다. 수업이 늘면 이동도 하나 더 생깁니다.',
      choices: [
        { label: '시간을 하나 더 맡는다', fx: { hp: -5, coin: 4, req: 1 } },
        { label: '지금 시간표가 알맞다고 말한다', fx: { hp: 1, req: -1 } },
        { label: '시간 하나를 동료에게 소개한다', fx: { hp: -1, req: 2 } }
      ] },
    { id: 'keptAsk', year: 10, week: 10, tag: '추천', vfix: true, cond: function (S) { return !!S.flags.kept; },
      title: '행사 강사 한 명',
      text: '그 학교가 행사 강사 목록에 올릴 사람을 찾고 있다며 추천을 부탁합니다. 후배 지망생 한 명이 떠오르지만 경험이 적습니다.',
      choices: [
        { label: '내 이름과 강의 자료를 올린다', fx: { hp: -4, req: 1 },
          out: [{ p: 1, delay: 8, fx: { coin: 4 }, news: '행사 강사로 두 번 불려 가 강사료가 들어왔습니다.' }] },
        { label: '후배를 추천하고 첫 수업에 같이 간다', fx: { hp: -4, stu: 1 }, flag: 'mentored',
          out: [{ p: 0.6, fx: { req: 3 }, news: '후배가 무난히 마쳐 담당자가 고마워했습니다.' }, { p: 0.4, fx: { req: -2 }, news: '후배가 시간을 놓쳐 담당자에게 사과했습니다.' }] },
        { label: '경험 있는 동료를 추천한다', fx: { hp: -1, req: 1 }, note: '행사 강사 자리는 동료에게 감' }
      ] }
  );

  function REL(id) { return function (S) { return (S.rel[id] || 0) >= 4 && !(S.vary && (S.vary.offP || []).indexOf(id) >= 0); }; }
  function SEE(id, who) { return function (S) { return REL(who)(S) && !!S.chose && S.chose['a:' + id] !== undefined; }; }
  function PK(id, arr) { return function (S) { var i = CI(id)(S); return arr[i] || ''; }; }
  function FL(f) { return function (S) { return !!S.flags[f]; }; }
  D.END_BITS = [
    { g: 'start', id: 'teacher', when: SW('way', 'teacher'), text: '교사 경력을 가지고 출강을 시작해 교실 운영은 익숙했지만 방과후 아이들의 속도에는 새로 맞추어야 했습니다.' },
    { g: 'start', id: 'academy', when: SW('way', 'academy'), text: '학원 강사로 일하다 출강을 시작해 수업 준비는 빨랐지만 학교마다 다른 수업 방식을 익히는 데 시간이 걸렸습니다.' },
    { g: 'start', id: 'fresh', when: SW('way', 'fresh'), text: '자격을 따고 바로 출강을 시작해 첫 몇 학기는 소개서에 쓸 경력이 모자랐습니다.' },
    { g: 'start', id: 'kids', when: SW('life', 'kids'), text: '아이를 키우며 수업 일정을 짜서 시간표를 정할 때마다 가족의 하루를 먼저 놓고 보았습니다.' },
    { g: 'start', id: 'car', when: SW('life', 'car'), text: '자가용으로 학교를 옮겨 다녀서 교구 상자는 늘 트렁크에 실어 두었습니다.' },
    { g: 'start', id: 'transit', when: SW('life', 'transit'), text: '대중교통으로 학교를 옮겨 다녀서 교구는 접어서 들고 다닐 수 있는 것으로 골랐습니다.' },
    { g: 'start', id: 'senior', when: SW('circle', 'senior'), text: '처음 몇 해는 선배 강사가 담당자를 소개해 주어 제안서를 덜 쓰고도 수업을 받았습니다.' },
    { g: 'start', id: 'solo', when: SW('circle', 'solo'), text: '강사 모임에는 잘 나가지 않고 혼자 교안을 고치며 수업을 다듬었습니다.' },
    { g: 'start', id: 'online', when: SW('circle', 'online'), text: '온라인 강사 모임에서 교안과 청구 서류 양식을 주고받으며 일했습니다.' },
    { g: 'choice', id: 'freeFavor', when: FL('freeFavor'), text: '공개 수업 날 특강을 무료로 해 준 일을 학교가 기억해 이듬해 외부 강사 명단에 이름이 먼저 올랐습니다.' },
    { g: 'choice', id: 'taxLate', when: FL('taxLate'), text: '5월 세금 신고를 한 번 미뤄 가산세 안내문을 받은 뒤로는 영수증을 달마다 한 곳에 모았습니다.' },
    { g: 'choice', id: 'insured', when: FL('insured'), text: '고용보험에 가입해 다치거나 일이 끊길 때를 대비했습니다.' },
    { g: 'choice', id: 'sharedPlan', when: FL('sharedPlan'), text: '넘겨준 교안을 새 강사가 첫 수업에 그대로 쓴 일이 있었고 그 이야기가 모임에 퍼졌습니다.' },
    { g: 'choice', id: 'hourlyIn', when: FL('hourlyIn'), text: '학교가 시급제로 바뀐 해에는 수입이 줄었지만 달마다 들어오는 돈이 일정해졌습니다.' },
    { g: 'choice', id: 'coding', when: FL('codingCert'), text: '새 분야 연수를 듣고 수료한 일을 계기로 학교 코딩반을 맡게 되었습니다.' },
    { g: 'choice', id: 'mentored', when: FL('mentored'), text: '수업을 따라다니던 지망생이 나중에 학교 한 곳에 자리를 잡았다며 인사를 왔습니다.' },
    { g: 'choice', id: 'lastLetters', when: FL('lastLetters'), text: '탈락한 학교의 아이들에게 마지막 수업 편지를 써 보낸 일이 있었습니다.' },
    { g: 'choice', id: 'showedWork', when: FL('showedWork'), text: '단가 이야기가 나왔을 때 지난 학기 수업 자료를 보여 준 일이 있었습니다.' },
    { g: 'choice', id: 'earlyPitch', when: FL('earlyPitch'), text: '여름 방학에 가을 제안서를 미리 써 두었다가 재계약 철에 꺼내 쓴 해가 있었습니다.' },
    { g: 'stem', id: 'rightsA', when: CH('rightsCredit'), text: PK('rightsCredit', ['기관 자료집에 이름을 넣어 달라고 요청한 일이 있었고 그 뒤로 계약서의 저작권 줄은 서명 전에 꼭 읽었습니다.', '내 교안이 기관 자료집으로 나간 뒤에는 새 교안을 따로 만들어 이전 자료와 구분해 두었습니다.', '기관이 내 교안으로 자료집을 개정할 때 참여비를 받고 같이 작업한 일이 있었습니다.']) },
    { g: 'stem', id: 'rightsB', when: CH('rightsRenew'), text: PK('rightsRenew', ['첫 해에 계약서 한 줄을 고쳐 둔 덕에 교안을 사 간 기관과 개정판까지 같은 값으로 이어 갔습니다.', '교안을 사 간 기관과 개정판 이용료를 새로 정해 계약서에 적었습니다.', '교안을 사 간 기관에는 기존 버전만 쓰게 하고 내 수업용 교안을 따로 고쳤습니다.']) },
    { g: 'stem', id: 'rateA', when: CH('rateRaise'), text: PK('rateRaise', ['업체 단가를 두고 다른 강사들과 의견을 모아 함께 전한 해가 있었습니다.', '업체에 경력 자료를 보내 내 단가를 다시 정해 달라고 한 해가 있었습니다.', '업체 단가를 그대로 두고 수업 수를 늘려 버틴 해가 있었습니다.']) },
    { g: 'stem', id: 'rateB', when: CH('rateOffer'), text: PK('rateOffer', ['업체와 학기 단위 계약으로 시수를 정해 두고 일했습니다.', '업체와 학기 단위 계약의 시수 조건을 따로 맞춰 가며 일했습니다.', '업체와 학기마다 조건을 새로 정하며 일감을 받았습니다.']) },
    { g: 'stem', id: 'bailedA', when: CH('bailedAgain'), text: PK('bailedAgain', ['예전에 보강을 미뤘던 학교의 특강 부탁을 다시 맡아 관계를 이어 갔습니다.', '예전에 보강을 미뤘던 학교의 특강은 날짜 조건을 문서로 받고 맡았습니다.', '예전에 보강을 미뤘던 학교의 특강 부탁은 동료에게 넘겼습니다.']) },
    { g: 'stem', id: 'keptB', when: CH('keptAsk'), text: PK('keptAsk', ['보강을 지킨 학교의 행사 강사 목록에 내 자료를 올렸습니다.', '보강을 지킨 학교에 후배를 추천하고 첫 수업에 함께 갔습니다.', '보강을 지킨 학교의 부탁으로 경험 있는 동료를 행사 강사로 소개했습니다.']) },
    { g: 'person', id: 'manager', when: SEE('oh3', 'oh'), text: '교감이 된 {p:manager}이 복도에서 먼저 손을 흔들며 처음 열쇠를 건네던 날을 이야기했습니다.' },
    { g: 'person', id: 'mate', when: SEE('harin3', 'harin'), text: '{p:mate}과는 해마다 송년회에서 처음 낸 지원서를 꺼내 보며 웃었습니다.' },
    { g: 'person', id: 'agency', when: SEE('han3', 'han'), text: '{p:agency}이 업체를 정리하며 건넨 명함 상자에는 거래한 학교 목록이 들어 있었습니다.' },
    { g: 'person', id: 'student', when: SEE('seojun3', 'seojun'), text: '{p:student}이는 대학생이 되어 보조 강사 지원서에 첫 수업 때 맨 앞자리였다고 적었습니다.' }
  ];
  /* 갈라지는 줄기에서 본 갈래(첫 화면 회차 줄) */
  D.BRANCHES = [
    { id: 'rightsA', when: function (S) { return !!S.flags.gaveRights; } },
    { id: 'rightsB', when: function (S) { return !!S.flags.keepRights && !S.flags.gaveRights; } },
    { id: 'rateA', when: function (S) { return !!S.flags.lowRate; } },
    { id: 'rateB', when: function (S) { return !!(S.flags.rateHeld || S.flags.rateHalf); } },
    { id: 'bailedA', when: function (S) { return !!S.flags.bailed; } },
    { id: 'keptB', when: function (S) { return !!S.flags.kept; } }
  ];

  /* ---------- 7차: 용어 도감(창 글에 낱말이 나오면 모임. 뜻은 한두 줄, 확실한 것만) ---------- */
  D.TERMS = [
    { id: 'plan', name: '교안', text: '한 차시 수업의 진행 순서, 활동, 준비물을 적은 수업 설계안입니다.' },
    { id: 'syllabus', name: '강의계획서', match: ['운영 계획서', '수업 계획서'], text: '한 학기 수업의 목표, 주차별 내용, 평가 방법을 적은 문서입니다. 지원할 때 내고, 수업을 바꿀 때 기준이 됩니다.' },
    { id: 'log', name: '수업 일지', text: '날짜, 출석, 그날 한 활동을 적는 기록입니다. 강사료를 청구할 때 근거가 됩니다.' },
    { id: 'confirm', name: '출강 확인서', text: '강사가 그날 실제로 수업했음을 기관이 확인해 주는 서류입니다. 빠지거나 서명이 없으면 강사료 지급이 늦어질 수 있습니다.' },
    { id: 'wht', name: '원천징수', match: ['3.3%'], text: '돈을 주는 쪽이 세금을 먼저 떼고 나머지를 주는 방식입니다. 프리랜서 강사료는 보통 소득세 3%와 지방소득세 0.3%, 합쳐 3.3%를 뗍니다.' },
    { id: 'income', name: '종합소득세', text: '한 해 동안 번 소득을 다음 해 5월에 신고하고 내는 세금입니다. 원천징수로 미리 낸 세금이 더 많으면 돌려받고, 적으면 더 냅니다.' },
    { id: 'contract', name: '위탁 계약서', text: '기관이 수업 운영을 강사나 업체에 맡기며 쓰는 계약서입니다. 수업 시간, 강사료, 해지 조건, 자료의 권리 같은 내용이 들어갑니다.' },
    { id: 'agency', name: '업체 위탁', match: ['업체위탁'], text: '학교가 강사와 직접 계약하지 않고 업체와 계약해 업체가 강사를 보내는 방식입니다. 강사와 직접 맺으면 개인위탁이라고 부릅니다.' },
    { id: 'fee', name: '수수료', text: '업체가 일감을 이어 주고 강사료에서 떼어 가는 몫입니다. 비율은 업체와 맺은 계약에 따라 다릅니다.' },
    { id: 'rate', name: '단가', text: '수업 한 시간이나 한 회에 받는 강사료입니다. 한 번 낮춘 단가는 다음 계약의 기준이 되기 쉽습니다.' },
    { id: 'ratetable', name: '강사료 기준', text: '기관이 시간당 강사료를 정해 둔 표입니다. 경력이나 자격에 따라 등급을 나누어 두기도 합니다.' },
    { id: 'copyright', name: '저작권', text: '글, 그림, 자료를 만든 사람이 갖는 권리입니다. 남의 자료를 쓰려면 원칙적으로 허락이 필요하고, 출처만 적는다고 허락을 대신하지는 못합니다. 수업 목적 이용처럼 법이 정한 예외가 따로 있습니다.' },
    { id: 'vest', name: '귀속', text: '권리가 누구에게 속하는지를 정하는 말입니다. 계약서에 "기관에 귀속"이라 쓰면 그 자료를 쓰고 넘길 권리가 기관에 갑니다.' },
    { id: 'survey', name: '만족도 조사', text: '학기 끝에 수강생이나 학부모에게 수업이 어땠는지 묻는 설문입니다. 재계약을 정할 때 참고합니다.' },
    { id: 'renew', name: '재계약', text: '계약 기간이 끝난 뒤 같은 곳과 다시 계약하는 것입니다. 학교 강사는 같은 학교라도 공고, 서류, 면접을 다시 거치는 일이 많습니다.' },
    { id: 'makeup', name: '보강', text: '빠진 수업을 다른 날 채우는 것입니다. 날짜는 기관과 맞춰 정합니다.' },
    { id: 'sub', name: '대체 강사', text: '강사가 사정이 있어 못 나올 때 대신 수업하는 강사입니다. 누가 구하는지는 계약서에 적혀 있습니다.' },
    { id: 'cancel', name: '폐강', text: '신청 인원이 기준보다 적어 반을 열지 않거나 닫는 것입니다. 수강료로 운영하는 반에서 자주 생깁니다.' },
    { id: 'local', name: '지역가입자', text: '직장에 속하지 않은 사람이 건강보험에 드는 방식입니다. 보험료를 회사와 나누지 않고 모두 본인이 냅니다.' },
    { id: 'ei', name: '고용보험', text: '일이 끊겼을 때 구직급여 등을 받게 해 주는 보험입니다. 방과후학교 강사는 2021년 7월부터 노무제공자 고용보험 적용 직종에 들었습니다.' }
  ];

  /* ---------- 연차 사건 ---------- */
  D.EVENTS = [
    { id: 'firstSchool', year: 1, week: 3, text: '3월 첫 수업 날, 교실 문 앞에서 숨을 한 번 고릅니다. 안에서 아이들 목소리가 들립니다.', fx: { hp: -4 }, spawn: ['prep'] },
    { id: 'firstPay', year: 1, week: 8, text: '첫 강사료가 통장에 들어왔습니다. 3.3%가 떼인 금액입니다. 생각보다 작은 숫자가 따뜻합니다.', fx: {}, spawn: ['bill'] },
    { id: 'secondSchool', year: 3, week: 3, text: '두 번째 학교에서 연락이 왔습니다. 첫 학교의 수요일 수업과 시간표를 맞춰 봐야 합니다.', fx: { hp: -3 }, spawn: ['contact', 'gear'] },
    { id: 'agencyIn', year: 5, week: 3, text: '한 실장님이 새 학기 명단을 보냅니다. 내 이름 옆에 학교 두 곳이 적혀 있습니다. 한 곳은 이름이 낯섭니다.', fx: {}, spawn: ['contact', 'pitch'] },
    { id: 'monthlyPeak', year: 7, week: 12, text: '새 분야 수업이 열린 뒤 처음으로 한 달에 수업이 스무 번을 넘었습니다.', fx: { hp: -4, skill: 1 }, spawn: ['prep', 'prep', 'bill'] },
    { id: 'echoRights', year: 2, week: 12, echo: true, cond: function (S) { return S.flags.gaveRights && !S.flags.keepRights; }, title: '연수 자료가 된 교안', text: '서명한 계약서대로 기관이 내 교안을 다른 강사 연수 자료에 넣었습니다. 담당자는 고마워했지만 이웃 학교에도 같은 수업이 열렸습니다.', fx: { req: 1, stu: -2 } },
    { id: 'echoCutUnit', year: 2, week: 5, echo: true, cond: function (S) { return S.flags.cutUnit; }, title: '줄인 단원', text: '작년에 줄인 단원을 올해 앞쪽에 붙여 가르쳤습니다. 첫 달 진도가 빠듯했지만 만들기 시간을 기억하는 아이들이 다시 신청했습니다.', fx: { hp: -3, stu: 2 } },
    { id: 'echoProof', year: 3, week: 6, echo: true, cond: function (S) { return S.flags.proofAsk; }, title: '면접에서 말한 아이들', text: '작년 면접에서 말한 아이들 이야기를 학교가 운영 결과 보고서에 넣어 달라고 했습니다. 활동지와 사진을 찾느라 주말 하루를 썼습니다.', fx: { hp: -4, req: 2 } },
    { id: 'echoUnit', year: 3, week: 9, echo: true, cond: function (S) { return S.flags.newUnit; }, title: '약속한 새 단원', text: '면접에서 말한 새 단원을 올해 시간표에 넣었습니다. 교구를 새로 사느라 돈이 들었고 새 단원 반에는 신청이 몰렸습니다.', fx: { coin: -4, stu: 3 } },
    { id: 'echoSign', year: 5, week: 8, echo: true, cond: function (S) { return S.flags.eSign; }, title: '전자 서명', text: '출강 확인서를 전자 서명으로 받게 된 뒤로 서명 한 칸 때문에 학교에 다시 갈 일이 없어졌습니다.', fx: { hp: 3 } },
    { id: 'echoFee', year: 7, week: 9, echo: true, cond: function (S) { return S.flags.feeSchool; }, title: '수강료 방식 학교', text: '수강료 방식 학교는 신청 인원에 따라 수입이 달라졌습니다. 신청이 많은 학기에는 시급보다 많이 받았고 적은 학기에는 반을 홍보하러 다녔습니다.', fx: { coin: 3, hp: -2 } },
    { id: 'echoLock', year: 10, week: 8, echo: true, cond: function (S) { return S.flags.semLock; }, title: '묶인 학기', text: '학기 단위 계약이 남아 있어 집 가까운 학교의 제안을 다음 학기로 미뤘습니다. 이동이 긴 학기가 한 번 더 이어졌습니다.', fx: { hp: -4, coin: 2 } },
    { id: 'echoFeeKnow', year: 10, week: 4, echo: true, cond: function (S) { return S.flags.feeKnow; }, title: '수수료 칸', text: '동료에게 들은 정산 구조를 떠올려 새 계약서의 수수료 칸을 따져 물었습니다. 달마다 들어오는 돈이 조금 늘었습니다.', fx: { coin: 3 } },
    { id: 'echoName', year: 15, week: 9, echo: true, cond: function (S) { return S.flags.nameIn; }, title: '자료집에 실린 이름', text: '자료집 안쪽에 실린 이름을 보고 다른 지역 기관에서 연수 강사 섭외가 두 번 왔습니다.', fx: { coin: 4, req: 1 } },
    { id: 'echoFavor', year: 2, week: 6, echo: true, cond: function (S) { return S.flags.freeFavor; }, title: '지난 특강', text: '지난해 공개 수업 날 특강을 기억한 교장 선생님이 올해 외부 강사 명단에 내 이름을 먼저 올렸습니다.', fx: { req: 2 } },
    { id: 'echoPlan', year: 5, week: 14, echo: true, cond: function (S) { return S.flags.sharedPlan; }, title: '넘긴 교안', text: '교안을 넘겨받은 강사가 모임에서 그 교안 이야기를 했습니다. 몇 학교에서 내 이름을 알아보았습니다.', fx: { req: 1.5 } },
    { id: 'echoHourly', year: 7, week: 8, echo: true, cond: function (S) { return S.flags.hourlyIn; }, title: '일정한 정산일', text: '시급제로 바뀐 뒤 달마다 들어오는 돈이 일정해져 월세 날짜 걱정이 줄었습니다.', fx: { hp: 3 } },
    { id: 'echoPeer', year: 7, week: 21, echo: true, cond: function (S) { return S.flags.peerHelp; }, title: '동료 연락처', text: '서로 도와주던 동료들이 대체 강사 연락처를 돌려 보는 모임을 만들었습니다. 내 번호도 들어 있습니다.', fx: { req: 1, hp: 2 } },
    { id: 'echoCoding', year: 10, week: 18, echo: true, cond: function (S) { return S.flags.codingCert; }, title: '코딩반 문의', text: '새 분야 연수 수료증을 본 학교에서 코딩반을 열 수 있느냐고 문의했습니다.', fx: { coin: 4, stu: 1 } },
    { id: 'echoInsured', year: 10, week: 6, echo: true, cond: function (S) { return S.flags.insured; }, title: '다친 손목', text: '넘어져 손목을 다쳤는데 보험 안내를 받아 쉬는 동안 수입 걱정이 줄었습니다.', fx: { hp: 2, coin: 3 } },
    { id: 'echoBorrowed', year: 10, week: 30, echo: true, cond: function (S) { return S.flags.borrowed; }, title: '갚을 날짜', text: '가족에게 빌린 돈을 갚을 날짜를 달력에 적어 두었습니다. 통장 걱정이 조금 덜합니다.', fx: { hp: 1 } },
    { id: 'echoBook', year: 15, week: 6, echo: true, cond: function (S) { return S.flags.bookIdea; }, title: '교재 목차', text: '예전에 잡아 둔 교재 목차를 본 출판사가 계약금을 보내왔습니다.', fx: { coin: 6 } },
    { id: 'echoMentor', year: 15, week: 7, echo: true, cond: function (S) { return S.flags.mentored; }, title: '따라다니던 지망생', text: '예전에 수업을 따라다니던 지망생이 학교 한 곳에 자리를 잡았다며 인사를 왔습니다.', fx: { req: 2, stu: 1 } }
  ];

  /* ---------- 10년차 갈림길 ---------- */
  D.FORK = {
    year: 10,
    paths: [
      { id: 'stay', name: '강의에 남는 길', icon: 'board',
        gain: '지금의 수업을 더 깊게 합니다. 강의력과 수강생 반응이 빨리 쌓입니다.',
        eff: '강의력·수강생 반응 쌓임 +30%, 일감은 지금 수준을 지킴',
        risk: '새 일감은 스스로 만들어야 하고 재계약 면접은 해마다 이어집니다.',
        real: '',
        need: { text: '강의력 3단계', skillStage: 3 },
        mod: { skillRate: 1.3, stuRate: 1.3, payMul: 1.0 },
        events: [
          { id: 'stay_new', year: 20, week: 14, text: '새 교장 선생님이 수업을 참관하고 싶다고 합니다. 10년 넘게 하던 수업이라 준비할 것은 없습니다.',
            out: [{ p: 0.7, fx: { req: 4, stu: 2 }, news: '참관 뒤 교장 선생님이 다음 학년도 수업을 한 반 더 부탁했습니다.' }, { p: 0.3, fx: { hp: -3 }, news: '참관은 짧게 끝났고 별말이 없었습니다.' }] },
          { id: 'stay_kid', year: 20, week: 40, text: '처음 수업을 들었던 아이가 어른이 되어 교실 문 앞에 서 있습니다. 같은 학교에 교사로 왔다고 합니다.',
            out: [{ p: 0.7, fx: { stu: 5, hp: 3 }, news: '교무실에서 나란히 앉아 차 한 잔을 마셨습니다.', flag: 'awarded' }, { p: 0.3, fx: { stu: 2 }, news: '인사만 나누고 각자 교실로 갔습니다.' }] }
        ],
        ending: '20년차 3월에도 같은 강의실에서 수업합니다. 의자 높이를 맞추는 일은 이제 보지 않고도 합니다. 수업 첫마디는 미리 정해 둡니다.' },
      { id: 'write', name: '교재·콘텐츠를 쓰는 길', icon: 'book',
        gain: '수업을 책과 영상으로 엮습니다. 수업 밖에서도 수입이 생깁니다.',
        eff: '수강생 반응 쌓임 +20%, 통장이 주마다 조금씩 늘고 수업 준비 일이 늘어남',
        risk: '원고와 편집에 쉬는 날이 들어갑니다. 팔리는지는 나와 봐야 압니다.',
        real: '',
        need: { text: '수강생 반응 60', stu: 60 },
        mod: { skillRate: 1.2, stuRate: 1.2, prep: 1.2, gain: { coin: 0.5 }, payMul: 0.9 },
        events: [
          { id: 'write_draft', year: 20, week: 15, text: '출판사 편집자가 원고를 보더니 첫 장부터 다시 쓰자고 합니다. 이번 학기 수업과 마감이 겹칩니다.',
            out: [{ p: 0.6, fx: { skill: 4, hp: -6 }, news: '다시 쓴 첫 장이 훨씬 선명했습니다.' }, { p: 0.4, fx: { hp: -10, stu: -2 }, news: '밤샘이 이어져 수업에서 졸았습니다.' }] },
          { id: 'write_book', year: 20, week: 34, text: '책이 서점 진열대에 놓였습니다. 이름이 표지에 작게 박혀 있습니다.',
            out: [{ p: 0.5, fx: { stu: 5, coin: 6 }, news: '교실에서 책을 가져와 사인을 부탁하는 아이가 있었습니다.' }, { p: 0.5, fx: { coin: 1 }, news: '책은 조용히 서가에 꽂혔습니다. 그래도 내 이름이 있습니다.' }] }
        ],
        ending: '20년차 겨울, 책상 위에 내 책이 놓여 있습니다. 교실에서 쓰던 활동지가 책 한 권이 되었습니다. 다음 쇄에 넣을 수정 사항을 모으고 있습니다.' },
      { id: 'train', name: '강사를 기르는 길', icon: 'team',
        gain: '수업을 가르치는 사람이 됩니다. 연수와 강사단을 이끌며 담당자 신뢰가 쌓입니다.',
        eff: '담당자 신뢰 쌓임 +40%, 내 수업 시간은 줄어듦',
        risk: '내 수업이 줄어 강의력이 더디게 오르고 후배의 실수도 내 몫이 됩니다.',
        real: '',
        need: { text: '담당자 신뢰 60', req: 60 },
        mod: { reqRate: 1.4, skillRate: 0.8, payMul: 0.9 },
        events: [
          { id: 'train_first', year: 20, week: 17, text: '신입 강사 연수 첫날, 스무 명이 앞에 앉아 있습니다. 모두 내가 처음 서던 날의 얼굴입니다.',
            out: [{ p: 0.7, fx: { req: 5, skill: 2 }, news: '연수가 끝나고 사람들이 질문을 들고 줄을 섰습니다.' }, { p: 0.3, fx: { hp: -5 }, news: '준비한 자료가 많아 시간이 모자랐습니다.' }] },
          { id: 'train_mistake', year: 20, week: 32, text: '내가 소개한 신입 강사가 수업 중에 사고를 쳤습니다. 학교에서 나에게 전화가 옵니다.',
            out: [{ p: 0.5, fx: { req: 2, hp: -4 }, news: '같이 학교에 찾아가 사과했고 신입 강사는 다시 기회를 얻었습니다.' }, { p: 0.5, fx: { req: -4, hp: -6 }, news: '학교는 신입 강사와 더 일하지 않기로 했습니다.' }] }
        ],
        ending: '20년차 가을, 내가 가르친 강사들이 학교마다 흩어져 수업합니다. 나는 연수 자료를 고치고 질문 전화를 받습니다. 새로 온 강사의 첫 수업 교안은 직접 읽어 봅니다.' },
      { id: 'firm', name: '작은 교육 회사를 차리는 길', icon: 'flag',
        gain: '강사들과 교육 회사를 만들어 일감을 직접 받고 나눕니다.',
        eff: '통장이 크게 늘 수 있고 담당자 신뢰가 쌓이기 쉬움, 서류 일이 늘어남',
        risk: '고정 지출과 서류가 늘고 비수기에도 쉴 수 없습니다. 일감이 끊기면 통장이 먼저 흔들립니다.',
        real: '',
        need: { text: '통장 60만 원과 출강한 곳 3곳', coin: 60, venues: 3 },
        mod: { payMul: 1.25, bill: 1.4, pitch: 1.2, reqRate: 1.2 },
        events: [
          { id: 'firm_hire', year: 20, week: 18, text: '회사 직원으로 같이 일할 강사 세 명을 뽑아야 합니다. 월급날을 생각하면 어깨가 무겁습니다.',
            out: [{ p: 0.6, fx: { req: 3, coin: -4 }, news: '세 사람이 모두 일을 시작했고 첫 월급을 제날짜에 주었습니다.' }, { p: 0.4, fx: { coin: -8, hp: -4 }, news: '한 사람이 한 달 만에 그만두어 새로 뽑아야 합니다.' }] },
          { id: 'firm_lull', year: 20, week: 36, text: '여름이 지나고도 일감이 들어오지 않습니다. 직원들의 월급날은 돌아옵니다.',
            out: [{ p: 0.5, fx: { coin: -6, hp: -5 }, news: '모아 둔 돈에서 월급을 내고 새 제안서를 쓰기 시작했습니다.' }, { p: 0.5, fx: { coin: 5, req: 3 }, news: '오랜 담당자가 큰 수업 두 개를 먼저 맡겨 주었습니다.' }] }
        ],
        ending: '20년차에는 작은 사무실 문패에 내 이름이 있습니다. 직원들이 오가고 수업은 여러 학교에서 동시에 돕니다. 월말 정산표에서는 직원들 몫부터 확인합니다.' }
    ]
  };

  /* ---------- 신뢰가 바닥에 닿으면 오는 면담(한 해에 한 번씩) ---------- */
  D.LOW = [
    { res: 'req', below: 20, title: '담당 선생님의 전화',
      text: '담당 선생님이 시간표 확인 연락이 계속 늦는다며 전화를 했습니다. 교장 선생님도 알고 계신다고 합니다.',
      choices: [{ label: '직접 찾아가 사과한다', fx: { hp: -6, req: 18 } }, { label: '다음 달 일정표를 보낸다', fx: { req: 13, stu: -3 }, note: '수강생 쪽 연락이 늦어질 수 있음' }] },
    { res: 'stu', below: 20, title: '학부모 설명회',
      text: '수업 시간이 지루하다는 말이 여러 학부모에게서 나왔습니다. 담당 선생님이 설명회 자리를 만들어 줍니다.',
      choices: [{ label: '수업 영상을 보여 준다', fx: { hp: -5, stu: 18 } }, { label: '방식을 새로 바꾼다', fx: { stu: 14, coin: -6 }, note: '새 교구를 사야 함' }] },
    { res: 'coin', below: 0, title: '통장 잔액이 마이너스',
      text: '월말 정산 알림에 잔액이 마이너스로 찍혔습니다. 다음 달 월세 날짜가 다가옵니다.',
      alt: [
        { when: function (S) { return (S.seenN && S.seenN['low:coin']) >= 3; }, title: '또 마이너스 잔액', text: '잔액이 또 마이너스입니다. 이번 달은 어디서 돈을 메울지 정해야 합니다.' },
        { when: function (S) { return (S.seenN && S.seenN['low:coin']) >= 1 && !!S.flags.borrowed; }, title: '다시 마이너스 잔액', text: '가족에게 빌린 돈을 갚는 중인데 잔액이 다시 마이너스가 되었습니다. 이번 달 월세도 다가옵니다.' },
        { when: function (S) { return (S.seenN && S.seenN['low:coin']) >= 1; }, title: '다시 마이너스 잔액', text: '지난번에 메워 둔 통장이 또 비었습니다. 고정 지출이 수입보다 먼저 나갔습니다.' }
      ],
      choices: [{ label: '부업을 늘린다', fx: { hp: -8, coin: 12 } }, { label: '가족에게 빌린다', fx: { hp: -2, coin: 11 }, flag: 'borrowed', note: '주마다 갚는 돈이 나가 통장이 천천히 줄어듦' }, { label: '일감을 급히 받는다', fx: { hp: -6, coin: 10, req: -3, stu: -2 } }] }
  ];

  /* ---------- 한 해 정리에 뜨는 한 줄 ---------- */
  /* 문장 끝 괄호가 보낸 사람. LETTER_TAGS 에 적힌 문장은 그 조건일 때만 뜹니다(tired, poor, rich, late, many). */
  D.LETTERS = {
    req: {
      high: ['이번 학기 시간표는 선생님 수업부터 넣었습니다. 아이들이 기다려요. (오 선생님)'],
      mid: ['시간표를 하루 일찍 보내 주셔서 편했습니다. (오 선생님)', '출강 확인서는 늘 제때 들어와서 고맙습니다. (한 실장님)'],
      low: ['출석부가 조금 늦게 왔네요. 다음에는 일찍 부탁드립니다. (학교 행정실)']
    },
    stu: {
      high: ['쌤 수업이 제일 재밌어요. 다음 학기에도 해 주세요. (서준)'],
      mid: ['아이가 집에 와서 오늘 배운 걸 자랑해요. (한 학부모)', '요즘 선생님 수업 이야기만 합니다. (한 학부모)'],
      low: ['수업이 조금 어렵다고 해요. 천천히 해 주세요. (한 학부모)']
    },
    peer: {
      high: ['네 교안 덕에 우리 반 분위기가 달라졌어. 고마워. (하린)'],
      mid: ['수업 사이에 밥은 챙겨 먹고 다녀. 모임에서 보자. (하린)', '버스 환승 시간 좀 알려 줘. 같은 길 같아. (하린)'],
      low: ['요즘 연락이 뜸하네. 괜찮은 거지? (하린)']
    },
    tired: {
      high: [], mid: [],
      low: ['목소리가 가라앉았어요. 물 한 잔 드시고 하세요. (오 선생님)', '요즘 얼굴이 많이 상하셨어요. 쉬엄쉬엄 하세요. (하린)']
    },
    money: {
      high: [], mid: [],
      low: ['이번 달은 정산이 조금 늦어집니다. 죄송합니다. (한 실장님)', '비수기에 수업을 줄이는 건 어쩔 수 없네요. 다음 학기에 뵙겠습니다. (오 선생님)']
    }
  };
  D.LETTER_TAGS = {
    tired: ['목소리가 가라앉았어요. 물 한 잔 드시고 하세요. (오 선생님)', '요즘 얼굴이 많이 상하셨어요. 쉬엄쉬엄 하세요. (하린)'],
    poor: ['이번 달은 정산이 조금 늦어집니다. 죄송합니다. (한 실장님)', '비수기에 수업을 줄이는 건 어쩔 수 없네요. 다음 학기에 뵙겠습니다. (오 선생님)'],
    late: ['처음 맡으셨던 반 아이가 대학에 갔다고 해요. 선생님 얘기를 하더라고요. (오 선생님)'],
    many: ['학교마다 선생님 이름을 아는 아이가 있다는 게 신기합니다. (한 실장님)']
  };
  D.LETTERS.req.mid.push('처음 맡으셨던 반 아이가 대학에 갔다고 해요. 선생님 얘기를 하더라고요. (오 선생님)');
  D.LETTERS.req.mid.push('학교마다 선생님 이름을 아는 아이가 있다는 게 신기합니다. (한 실장님)');

  /* ---------- 마지막 칭호 ---------- */
  D.TITLES = {
    skill: '수업 한 시간을 알차게 채우는 강사',
    req: '담당자들이 먼저 연락하는 강사',
    stu: '다음 학기도 신청받는 강사',
    coin: '통장을 지켜 낸 강사',
    rest: '쉬어 가며 20년을 채운 강사',
    even: '20년을 출강한 든든한 강사',
    stay: '같은 강의실 문을 20년 연 강사',
    write: '교재 한 권을 남긴 강사',
    train: '강사를 길러 낸 사람',
    firm: '작은 교육 회사의 대표'
  };

  /* ---------- 제도 도감 (확인된 것만, 연도·지역을 밝힘) ---------- */
  /* src: 출처 등급. 공식 = 교육청 공고·정부 발표·고시, 관행 = 세무 해설 같은 2차 자료 */
  D.BOOK = [
    { id: 'hire', src: '공식', title: '강사 모집 공고와 면접', body: '경기도교육청 초등학교 외부강사 공고(2027학년도, 2026년 11월)는 이력서, 자기소개서, 프로그램 운영 제안서를 받았습니다. 접수는 일주일 안팎이었고 서류에서 모집 인원의 두 배수를 고른 뒤 면접을 보았습니다. 확인한 공고 세 건 가운데 시범 강의를 요구한 곳은 없었습니다. 학교마다 서류와 방식은 다릅니다.' },
    { id: 'calendar', src: '공식', title: '한 해의 흐름', body: '경기도교육청 공고에서는 11월 말부터 12월 초에 다음 학년도 강사를 모집하고 계약은 3월에 시작했습니다. 학기 중 결원이 생기면 대체 강사 공고가 따로 납니다. 한 공고에서는 방학 중 수업 시간표가 학기 중과 다르게 따로 정해져 있었습니다. 방학 중에 수업이 없는 강좌의 수입이 어떻게 되는지는 확인하지 못했습니다.' },
    { id: 'contract', src: '공식', title: '계약 기간과 재계약', body: '확인한 경기도교육청 초등 공고 세 건의 계약 기간은 한 학년도(약 1년)였습니다. 서울시교육청 안내를 인용한 자료에 따르면 강사 선정 계획에는 재계약 기준이 들어가고 학교운영위원회 심의를 거칩니다. 오래 일했다고 재계약이 정해지지는 않습니다. 학교마다 공개채용 주기와 면접 항목이 다릅니다.' },
    { id: 'qual', src: '공식', title: '강사 자격', body: '서울시교육청 안내를 인용한 자료에 따르면 방과후 강사에게 교원자격은 필요하지 않고, 해당 분야 대학 졸업(예정)자나 기술 보유자, 지역 전문인력 같은 여러 항목 가운데 하나 이상을 채우면 응모할 수 있습니다. 응모 자격에 학력과 나이 제한을 두지 못합니다. 학교마다 세부 요건은 다릅니다.' },
    { id: 'modes', src: '공식', title: '개인위탁과 업체위탁', body: '방과후 수업을 맡기는 방식은 학교가 강사와 직접 계약하는 개인위탁과 학교가 업체와 계약하고 업체가 강사를 쓰는 업체위탁으로 나뉩니다. 경기도교육청은 2024년에 업체위탁 실무 가이드북을 따로 냈습니다. 업체가 떼는 수수료율은 공개된 기준을 확인하지 못했습니다.' },
    { id: 'pay', src: '공식', title: '강사료: 수강료 방식과 시급 방식', body: '수강료 방식은 학부모가 낸 수강료가 강사 수입이 되고, 시급 방식은 수업 시간에 단가를 곱해 받습니다. 교육부는 2024년 3월 설명자료에서 교원이 늘봄 강사로 일할 때 시간당 약 4만 원이라고 밝혔습니다. 경기도교육청 2027학년도 초등 공고 한 건은 주 1회 독서토론논술 강사에게 주당 12만 원(1시간 4만 원)을 예정했고, 예산 확정에 따라 달라질 수 있다고 적었습니다.' },
    { id: 'tax', src: '관행', title: '3.3%와 5월 신고', body: '세무 해설에서는 계속하고 반복하는 강의의 강사료에 소득세 3%와 지방소득세 0.3%를 합친 3.3%를 떼고 준다고 설명합니다. 다음 해 5월에 종합소득세를 신고해 정산하고 환급은 신고해야 확정됩니다. 일회성 특강은 다른 소득으로 보는 경우도 있습니다. 국세청 원문은 확인하지 못했으니 실제 신고 때는 국세청 안내를 확인해야 합니다.' },
    { id: 'health', src: '공식', title: '지역가입 건강보험', body: '직장에 소속되지 않은 사람은 지역가입자로 건강보험료를 전액 냅니다. 2026년 보건복지부가 정한 지역가입자 보험료는 소득월액의 7.19%에 재산 점수 값을 더해 매기고, 지역가입자의 월평균 보험료는 9만 242원입니다. 3.3%를 뗀 강사가 어떤 조건에서 지역가입자가 되는지는 확인하지 못했습니다.' },
    { id: 'pension', src: '공식', title: '국민연금 지역가입', body: '지역가입자는 국민연금 보험료를 전액 본인이 냅니다. 보험료율은 2025년까지 9%였고 2026년에 9.5%가 되었으며 해마다 0.5%포인트씩 올라 2033년에 13%가 됩니다. 기준소득월액은 2026년 7월부터 2027년 6월까지 하한 41만 원, 상한 659만 원입니다.' },
    { id: 'insure', src: '공식', title: '고용보험과 산재보험', body: '방과후학교 강사는 2021년 7월 시행된 노무제공자 고용보험 12개 직종에 들어갑니다. 월 보수가 80만 원 미만이면 적용에서 빠지지만 계약이 둘 이상이면 합산해 신청할 수 있습니다(2022년 1월부터). 산재보험도 적용됩니다. 현재 보험료율은 확인하지 못했습니다. 학교와 직접 계약한 강사에게는 퇴직금과 직장 4대보험이 일반적으로 해당하지 않습니다.' }
  ];

  root.LECTURER_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
