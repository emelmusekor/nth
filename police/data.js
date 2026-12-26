/* 첫 출동 · 경찰 모드의 문구와 숫자는 모두 이 파일에서 고칩니다. 전역 이름은 POLICE_DATA 입니다.

   다른 모드와 같은 키
     T, MONTHS, BAL, SHIFT, TASKS, TUTORIAL, TUTORIAL_DONE, SCENE, STAGES, SKIPS, CARDS, WARN_EVENTS, KNOWHOW,
     FLAGS, GOALS, DILEMMAS, EVENTS, FORK, LOW, LETTERS, LETTER_TAGS, TITLES, END, TERMS, BOOK
   이 모드에만 있는 키
     POSTS   대표 해마다 자리 이름(길과 계급에 따라 pack 이 고름)
     TITLES_BY_TIER  신고·일 카드 제목(순경·경장·경사·팀장·지구대장 단계마다 다른 목록)
     RECALL  다시 온 신고(장소, 지난번 처리, 같은 곳 세 번째 창)
     DUAL    「동시 신고」 창(단계마다 글과 선택지가 바뀜)
     WORKS   근무 방식(2년차부터), PROMOS 승진 방식(4년차부터)
     LEAN    선택 성향 다섯 가지(결말 칭호 앞말)

   수치 키 이름
     hp 체력, skill 현장 판단력(성장 단계), cit 시민 신뢰(관할 동네가 나를 보는 정도), team 팀 신뢰(동료가 나를 보는 정도),
     eval 근무평정(화면에는 수·우·양·가도 함께), rcl 올해 다시 온 신고(pack 이 채움).
     기록: edu 교육 이수(건), study 시험 공부, inv 수사 공부, cases 처리한 사건(건), stood 선 경비 근무(건), disc 징계(회). 통장은 S.coin(가게 물건에만 씀).

   선택지 꼬리표
     lean: 'rule' 원칙·기록 | 'cit' 시민·현장 먼저 | 'team' 동료·팀 먼저 | 'perf' 실적·평정 먼저 | 'self' 내 몸·가족 먼저
     honest: true  규정대로 기록한 선택(다음 감찰 점검 때 평정으로 돌아옴)
     cover: {id, what, p, eval}  덮거나 줄여 적은 선택(다음 감찰 점검부터 p 확률로 드러나 징계 1회, 평정이 깎이고 다음 승진이 늦어짐. 징계 둘이면 징계 퇴직)
     end: 'quit'  그해 끝에 사직 결말

   주 번호는 이 파일에서 모두 1부터(한 해 48주, 3월 첫 주 = 1). 방학은 없고 근무가 네 주마다 주간·야간·비번·휴무로 돕니다.
   7월(17~20주) 수사경과 선발시험, 12~1월(37~44주) 연말연시 특별 치안 기간, 감찰 점검은 해마다 40주.
   도시·관서·사람 이름은 모두 지어낸 것입니다(한결시, 한결경찰서, 누리지구대, 한결기동대, 누리아파트, 한결시장). 확률·평정 숫자는 게임용 값입니다.
*/
(function (root) {
  var D = {};

  /* ---------- 화면 문구 ---------- */
  D.T = {
    title: '첫 출동',
    sub: '시보 순경으로 지구대 순찰팀에 배치되어 첫 112 신고를 받습니다.',
    question: '중앙경찰학교를 졸업하고 한결경찰서 누리지구대 3팀에 왔습니다. 오늘 첫 야간 근무입니다.',
    start: '시작하기', cont: '이어 하기', records: '지난 기록', noRecord: '',
    year: '년차', termNews: '용어 도감',
    hp: '체력', skill: '판단력', cit: '시민 신뢰', team: '팀 신뢰', eval: '평정', rcl: '다시 온 신고',
    edu: '교육 이수', study: '시험 공부', inv: '수사 공부', cases: '처리한 사건', stood: '선 경비 근무', disc: '징계',
    speedPause: 'Ⅱ',
    nav: { room: '지구대', tasks: '신고', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    navShort: { growth: '성장' },
    taskGood: '끝까지', taskQuick: '빨리',
    goodHint: '현장에 끝까지 머뭅니다. 체력이 더 들고 시민 신뢰·판단력이 오르지만, 기다리는 다른 신고 하나의 마감이 1주 당겨집니다.',
    quickHint: '현장을 짧게 마치고 다음 신고로 갑니다. 체력이 덜 들지만 같은 곳에서 다시 신고가 오거나 뒤탈이 생길 수 있습니다.',
    weeksLeft: '주 남음', overdue: '출동 늦음',
    semHead: '이번 반기에 시간을 어디에 쓸까요',
    semBody: '많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다', semCost: '이번 반기 주마다 체력', semOverlap: '겹침', semNow: '이번 반기', semNone: '고른 것 없음',
    firstHead: '첫 달 근무를 마쳤습니다',
    firstBody: '이제 112 신고가 정해진 날 없이 들어옵니다. 근무표의 주간·야간·비번·휴무에 따라 신고 수와 체력이 달라집니다.',
    ok: '계속', next: '다음', offWeek: '휴무',
    collapseHead: '몸이 먼저 멈췄습니다',
    collapseBody: '야간 셋째 날 아침, 교대 뒤 순찰차 조수석에서 잠이 들었습니다. 팀장이 깨워 집으로 보냈습니다.',
    collapseBodies: [
      '야간 셋째 날 아침, 교대 뒤 순찰차 조수석에서 잠이 들었습니다. 팀장이 깨워 집으로 보냈습니다.',
      '출동 중 무거운 장비를 들다 허리를 펴지 못했습니다. 병원에서 몇 주 쉬라는 말을 들었습니다.',
      '며칠째 귀에서 소리가 납니다. 진료를 받으니 잠이 모자라서라는 말을 들었습니다.',
      '야간 근무 뒤 식사를 거른 날이 이어졌습니다. 위염 진단을 받았습니다.',
      '같은 증상으로 다시 병원에 왔습니다. 의사가 지난 진료 기록을 보며 야간 근무 횟수를 묻습니다.'
    ],
    sick: '병가 3주',
    sickNote: '3주 동안 쉬며 회복합니다. 손에 있던 신고는 팀원이 나눠 맡고 평정이 조금 깎입니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 병가를 썼습니다.',
    sickNews: '병가를 냈습니다. 팀원들이 내 신고를 나눠 맡았습니다.',
    leave: '반기 동안 질병휴직',
    leaveNote: '이번 반기 남은 기간 휴직하고 치료를 받습니다. 그해 목표와 승진 심사에 불리합니다.',
    leaveNews: '이번 반기는 휴직하고 치료를 받습니다.',
    backFromSick: '다시 출근했습니다.',
    yearEndHead: '년차를 마쳤습니다',
    letter: '올해 들은 한마디', knowHead: '올해 얻은 노하우', knowBody: '한 장을 고릅니다.',
    assignHead: '올해를 어떻게 꾸려 갈까요', assignBody: '근무 방식과 승진 방식을 고릅니다.',
    workLabel: '근무 방식', promoLabel: '승진 방식', workNow: '올해 근무 방식', promoNow: '올해 승진 방식',
    fixedDuty: '이미 정해졌습니다', assignGo: '이렇게 합니다',
    skipHead: '세월', skipGo: '다음 해로',
    forkHead: '6년차 7월, 갈림길',
    forkBody: '수사경과 선발시험 결과가 나왔습니다. 수사 부서로 갈지, 지구대에 남을지, 기동대로 갈지 정합니다.',
    forkGo: '이 길로 갑니다',
    endHead: '경찰 생활을 마쳤습니다',
    newGame: '새 게임', restYears: '쉬어 간 해', sickCount: '쉬어 간 횟수',
    stage: '단계', realTag: '실제 제도', warnTag: '예고했던 일', dilemmaPrefix: '', none: '없음',
    restYearMark: '휴직한 해', lockedTip: '',
    bookHead: '제도 도감', growthHead: '성장', tasksHead: '신고', deepHead: '깊게 보기',
    taskDone: '끝까지 처리', taskPassed: '빨리 마침', taskMissed: '출동 늦음', missed: '출동 늦음', riskHit: '뒤탈이 생겼습니다',
    knowOwned: '가진 노하우', roomItems: '지구대에 생긴 것', nextStage: '다음 단계까지',
    stars: '근무 기록', tutDone: '마쳤습니다', laterWord: '나중에', nothing: '',
    lateTask: '빨리 넘긴 일이 다시 돌아왔습니다.',
    /* 평정 등급(수 80, 우 60, 양 40) */
    grades: ['가', '양', '우', '수'],
    /* 계급 */
    rankNames: { p0: '순경', p1: '경장', p2: '경사', p3: '경위', p4: '경감' },
    rankNow: '계급', postNow: '자리',
    promoHead: '승진', promoWords: ['낮음', '보통', '높음'], promoNext: '다음 승진',
    promoKeep: '근속 연한을 채워 {r}{으로} 승진했습니다.',
    promoEarly: '{how} {r}{으로} 일찍 승진했습니다.', promoExam: '승진 시험에 붙어', promoReview: '심사승진으로',
    promoBlocked: '징계 기록 때문에 이번 승진이 한 해 늦어졌습니다.',
    examFail: '승진 시험 명단에 이름이 없었습니다.', reviewFail: '이번 심사승진 명단에 이름이 없었습니다.',
    chiefOk: '경감 심사승진 명단에 이름이 올랐습니다.', chiefNo: '경감 심사승진 명단에 이름이 없었습니다. 경위로 남습니다.',
    probOk: '시보 기간을 마치고 정규 임용되었습니다.',
    probLate: '정규 임용은 되었지만 근무성적이 \'가\'로 남았습니다. 첫 승진이 한 해 늦어집니다.',
    invHead: '수사경과 선발시험', invOk: '수사경과 선발시험에 붙었습니다.', invNo: '수사경과 선발시험에 이름이 없었습니다.', invNone: '수사경과 선발시험은 보지 않았습니다.',
    insideOk: '내근 신청이 받아들여졌습니다. 올해는 야간 근무가 없습니다.', insideNo: '내근 신청이 받아들여지지 않았습니다. 순찰팀 교대 근무를 이어 갑니다.',
    /* 감찰 점검 */
    auditHead: '감찰 점검',
    auditFound: '감찰 점검에서 {what} 일이 드러났습니다. 징계를 받았고 평정이 깎였습니다. 다음 승진이 늦어집니다.',
    auditHonest: '그동안 규정대로 남겨 둔 기록이 있어 점검이 짧게 끝났습니다.',
    auditClean: '올해 감찰 점검은 지적 없이 끝났습니다.',
    /* 해 끝 줄 */
    yearRcl: '올해 다시 온 신고', yearDone: '끝까지 처리한 신고', yearGrade: '근무성적', yearDisc: '징계',
    recallNews: '{place}에서 다시 신고가 왔습니다. 지난번에는 {prev}.',
    recallQuick: '현장을 짧게 마쳤습니다', recallMiss: '제때 가지 못했습니다',
    waitNews: '현장에 머무는 동안 「{t}」 신고가 기다렸습니다.',
    leaveTeam: '팀원 한 명이 다른 부서로 옮기겠다고 했습니다.',
    endLeanHead: '고른 쪽'
  };

  /* ---------- 달력 ---------- */
  D.MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];
  /* 근무 주기: 4조 2교대(주간·야간·비번·휴무)를 한 주 = 한 칸으로 줄여 돌린다 [설계] */
  D.SHIFT = {
    weeks: {
      day:   { name: '주간 근무', cost: 1.0, regen: 1.3 },
      night: { name: '야간 근무', cost: 1.3, regen: 0.5, night: true },
      off:   { name: '비번', cost: 0.7, regen: 2.8 },
      rest:  { name: '휴무', cost: 0.0, regen: 4.6 }
    }
  };

  /* ---------- 숫자 균형 [설계] ---------- */
  D.BAL = {
    weeksPerMonth: 4,
    stageRegen: 0.1,
    pendingStress: 0.4,
    evalCarry: 0.3, evalBase: 55,
    sickHp: 55, leaveHp: 100, sickEval: -6,
    stages: [0, 40, 110, 220, 370, 560],
    /* 신고·일 생김(단계·길·근무 주 깃발이 배율을 곱함) */
    rates: { c1: 0.12, drunk: 0.10, home: 0.09, road: 0.08, desk: 0.07, paper: 0.08, train: 0.07, case: 0.06, stand: 0.06 },
    monthBusy: { 3: 1.1, 4: 1.0, 5: 1.1, 6: 1.0, 7: 1.1, 8: 1.1, 9: 1.0, 10: 1.0, 11: 1.0, 12: 1.2, 1: 1.1, 2: 0.9 },
    lowAt: 25,
    /* 다시 온 신고: 빨리 마친 신고 종류마다 확률, 놓친 신고는 missP [설계] */
    recallP: { c1: 0.2, drunk: 0.15, home: 0.35, desk: 0.1, re: 0.4 }, missP: 0.5,
    recallMin: 4, recallMax: 10, recallMax2: 2,   // 몇 주 뒤, 같은 곳 세 번째 창은 한 해 두 번까지
    dualMax: 2, dualGap: 8,                         // 「동시 신고」 한 해 두 번까지, 창 사이 최소 주
    /* 감찰 점검 */
    auditWeek: 40, auditFrom: 2, honestEval: 2,
    discFrom: 12,                      // 징계 퇴직 결말은 12년차 끝부터(그 전에는 승진만 늦어짐)
    /* 승진 확률 [설계] */
    exam: { base: 0.12, study: 0.011, lv: 0.05, col: -0.1 },
    review: { at: 72, per: 0.03, max: 0.55 },
    chief: { base: 0.3, eval: 0.025, team: 0.004, col: -0.08 },
    invExam: { base: 0.2, inv: 0.012, lv: 0.08 },
    insideP: 0.3,
    openEnd: 19, openCalls: { 4: 'road', 7: 'home', 10: 'drunk', 12: 'c1', 15: 'paper', 17: 'c1', 18: 'train' },
    eduWeeks: [6, 14, 22, 30, 38],   // 1년차 직무교육이 잡힌 주(0부터)
    skipCoin: 0.6
  };
  D.COLLAPSE = { sickWeeks: 3 };

  /* ---------- 신고·일 카드 ----------
     제목은 TITLES_BY_TIER 에서 단계마다 바뀝니다. 여기 titles 는 처음 화면용.
     빨리 처리의 "다시 온 신고"는 BAL.recallP 로 pack 이 정합니다(risk 와 따로). */
  D.TASKS = {
    c1: { name: '코드1 · 긴급', icon: 'bolt',
      good: { hp: -7, cit: 2, skill: 2.4 }, quick: { hp: -3 },
      miss: { hp: -9, cit: -8, eval: -6 }, titles: ['상가 앞 폭행 신고'] },
    drunk: { name: '코드2 · 주취자', icon: 'moon',
      good: { hp: -6, cit: 1, skill: 1.4 }, quick: { hp: -1, risk: { p: 0.15, eval: -8, spawn: 'paper', news: '빨리 귀가시킨 분이 집 앞에서 넘어졌다는 연락이 왔습니다. 경위서를 씁니다.' } },
      miss: { hp: -7, cit: -5 }, titles: ['정류장 벤치 취객'] },
    home: { name: '코드2 · 가정 다툼', icon: 'room',
      good: { hp: -6, cit: 1.5, skill: 2.0 }, quick: { hp: -2 },
      miss: { hp: -8, cit: -6, eval: -4 }, titles: ['누리아파트 고성'] },
    road: { name: '교통 사고·단속', icon: 'car',
      good: { hp: -4, eval: 1, skill: 0.9 }, quick: { hp: -1, risk: { p: 0.25, eval: -3, spawn: 'paper', news: '사고 인계 기록에 한 줄이 빠져 보험사 문의가 왔습니다.' } },
      miss: { hp: -6, eval: -4, cit: -2 }, titles: ['교차로 접촉 사고'] },
    desk: { name: '민원·습득물', icon: 'doc',
      good: { hp: -3, cit: 1.5 }, quick: { hp: -1, risk: { p: 0.3, cit: -3, news: '짧게 응대한 민원인이 불친절하다는 글을 남겼습니다.' } },
      miss: { hp: -5, cit: -4 }, titles: ['잃어버린 지갑'] },
    paper: { name: '기록·보고', icon: 'note',
      good: { hp: -4, eval: 1, skill: 0.5 }, quick: { hp: -1, risk: { p: 0.25, eval: -5, spawn: 'paper', news: '짧게 쓴 보고서가 내용이 모자라 돌아왔습니다.' } },
      miss: { hp: -6, eval: -5 }, titles: ['출동 보고서'] },
    train: { name: '교육·훈련', icon: 'run',
      good: { hp: -4, skill: 1.7, edu: 1 }, quick: { hp: -1, risk: { p: 0.4, eval: -2, news: '교육 시간이 이수 기준에 모자랐습니다.' } },
      miss: { hp: -5, eval: -3 }, titles: ['사격 훈련'] },
    case: { name: '사건 기록', icon: 'book',
      good: { hp: -7, cit: 2, cases: 1, skill: 1.6 }, quick: { hp: -3, cases: 1, risk: { p: 0.3, eval: -3, spawn: 'case', news: '검사실에서 보완수사 요구서가 내려왔습니다.' } },
      miss: { hp: -8, cit: -6, eval: -5 }, titles: ['사기 고소 사건'] },
    stand: { name: '대기·경비', icon: 'flag',
      good: { hp: -6, team: 2, stood: 1, skill: 0.9 }, quick: { hp: -2, stood: 1, risk: { p: 0.25, team: -3, news: '교대 순서가 꼬여 한 팀이 두 시간을 더 섰습니다.' } },
      miss: { hp: -7, eval: -5 }, titles: ['집회 대기'] },
    re: { name: '다시 온 신고', icon: 'bell',
      good: { hp: -7, cit: 2, skill: 1.5 }, quick: { hp: -2 },
      miss: { hp: -10, cit: -9, eval: -6 }, titles: ['누리아파트 5동 다시'] }
  };
  /* 단계 0 순경(1~2년차), 1 경장(4~6), 2 경사(9~12), 3 팀장(16~20), 4 지구대장(24). 휴대폰에서 줄임표가 안 나게 14자 안쪽 */
  D.TITLES_BY_TIER = {
    c1: [
      ['상가 앞 폭행 신고', '아이가 안 보여요', '문 두드리는 소리', '쓰러진 사람 신고', '창문 깨지는 소리'],
      ['흉기를 들었다는 신고', '치매 노인 실종', '빈집 침입 신고', '다리 위 위험 신고', '놀이터 다툼 신고'],
      ['새벽 상가 침입', '연락 끊긴 독거 어르신', '택시 안 다툼 신고', '아파트 옥상 신고', '하굣길 실종 신고'],
      ['팀원 출동 지원 요청', '관내 흉기 신고 지휘', '실종 아동 수색 지휘', '야간 연쇄 침입 신고'],
      ['관내 코드1 겹침', '실종 수색 공조', '심야 연쇄 신고 지휘']
    ],
    drunk: [
      ['정류장 벤치 취객', '택시비 다툼', '편의점 앞 고성', '길가에 누운 사람', '술집 계산 다툼'],
      ['지하도 계단 취객', '시장 골목 고성', '대리 기사 다툼', '버스 안 소란', '공원 벤치 취객'],
      ['보호조치 인계', '새벽 주점 소란', '같은 분 보호조치', '역 앞 취객 신고'],
      ['주취자 보호 인계 확인', '팀원 폭행 신고 대응', '주취 소란 민원 회신'],
      ['주취자 보호 협의', '상가 주취 민원 회의']
    ],
    home: [
      ['누리아파트 고성', '아래층 비명 신고', '빌라 다툼 신고', '현관문 소리 신고', '새벽 고성 신고'],
      ['같은 동 다툼 신고', '부부 다툼 신고', '부모 자녀 다툼', '단독주택 고성', '빌라 3층 신고'],
      ['재발 우려 가정 방문', '분리 조치 기록', '상담 기관 연계', '이웃 신고 확인'],
      ['가정 출동 기록 검토', '재발 가정 관리', '상담 기관 회의'],
      ['재발 가정 관리 회의', '연계 기관 협의']
    ],
    road: [
      ['교차로 접촉 사고', '음주 단속 지점', '신호 고장 교차로', '무단 주차 민원', '자전거 사고'],
      ['어린이 보호구역 단속', '빗길 추돌 사고', '오토바이 신호 위반', '고장 차량 견인', '심야 음주 단속'],
      ['사고 현장 지휘', '연말 음주 단속', '통학로 교통 지도', '도로 공사 통제'],
      ['단속 계획 결재', '사고 다발 구간 협의', '통학로 순찰 배치'],
      ['교통 안전 협의회', '단속 실적 회의']
    ],
    desk: [
      ['잃어버린 지갑', '분실 휴대폰', '길 묻는 관광객', '습득한 가방', '층간소음 상담'],
      ['분실 신고 서류', '습득물 주인 찾기', '민원인 상담', '외국인 길 안내', 'CCTV 열람 문의'],
      ['민원 회신', '습득물 정리', '주민 상담', '방문 민원 응대'],
      ['민원 처리 결재', '주민 간담회 준비', '불친절 민원 회신'],
      ['주민 간담회', '민원 처리 결재', '상인회 면담']
    ],
    paper: [
      ['출동 보고서', '보호조치 기록', '인수인계 메모', '습득물 대장', '교통사고 기록'],
      ['현행범 인계 서류', '사건 발생 보고', '물리력 사용 보고', '순찰 일지', '분실물 정리'],
      ['후배 보고서 검토', '사건 인계 서류', '근무 일지 정리', '실적 통계'],
      ['팀 근무 일지 결재', '근무성적 의견', '출동 지연 경위서', '팀 실적 보고'],
      ['지구대 운영 보고', '관내 치안 분석', '인력 운용 계획', '근무 체계 보고']
    ],
    train: [
      ['사격 훈련', '체포술 교육', '직무 온라인 강의', '응급처치 실습', '무전 교신 교육'],
      ['물리력 사용 교육', '테이저 안전 교육', '체력 검정 준비', '인권 교육', '사격 측정'],
      ['신임 교육 지원', '현장 대응 훈련', '승진 교육 이수', '보고서 작성 교육'],
      ['팀 대응 훈련', '팀장 교육', '안전 교육 점검'],
      ['관리자 교육', '지구대 합동 훈련']
    ],
    case: [
      ['사기 고소 사건'], ['오래된 절도 사건'],
      ['사기 고소 사건', '오래된 절도 사건', '보완수사 요구서', '중고거래 사기', '보이스피싱 고소', '임금 체불 고소', '명의 도용 고소'],
      ['팀 사건 배당', '보완수사 기한 점검', '송치 서류 결재', '장기 사건 회의', '고소인 면담'],
      ['수사팀 사건 배당', '장기 사건 점검']
    ],
    stand: [
      ['집회 대기'], ['행사장 질서'],
      ['집회 대기', '행사장 질서', '비상 출동 대기', '경기장 경비', '선거일 경비', '축제 질서 유지'],
      ['제대 배치 회의', '교대 순번 짜기', '경비 계획 검토', '대기 인원 점검'],
      ['경비 계획 협의', '행사 안전 회의']
    ],
    re: [['누리아파트 5동 다시']]
  };

  /* ---------- 첫 안내 8단계 (1년차 첫 달) ---------- */
  D.TUTORIAL = [
    { id: 'arrive', icon: 'room', scene: 'arrive', name: '전입 신고', btn: '신고하기',
      what: '지구대장에게 전입 신고를 하고 3팀 책상에 명패를 놓습니다.',
      why: '팀이 정해져야 근무표에 내 이름 자석이 붙습니다.' },
    { id: 'roster', icon: 'board', scene: 'roster', name: '근무표 보기', btn: '근무표 보기',
      what: '근무표 판에서 주간·야간·비번·휴무 칸과 내 이름을 찾습니다.',
      why: '네 칸이 돌아가며 근무 시간과 쉬는 날이 정해집니다.' },
    { id: 'radio', icon: 'bell', scene: 'radio', name: '무전기 받기', btn: '무전기 받기',
      what: '충전 선반에서 무전기를 받아 호출 부호를 확인합니다.',
      why: '출동 지령과 도착 보고는 모두 무전으로 오갑니다.' },
    { id: 'car', icon: 'car', scene: 'car', name: '순찰차 점검', btn: '점검하기',
      what: '열쇠함에서 순찰차 열쇠를 꺼내 경광등과 장비를 확인합니다.',
      why: '순찰차는 두 사람이 한 조로 탑니다. 출동 중에 장비가 빠져 있으면 돌아올 수 없습니다.' },
    { id: 'call', icon: 'bolt', scene: 'call', name: '첫 112 출동', btn: '출동하기',
      what: '사수 오 경사와 첫 코드1 신고에 출동해 도착 보고를 합니다.',
      why: '코드1은 다른 신고·업무보다 먼저 갑니다.' },
    { id: 'care', icon: 'moon', scene: 'care', name: '첫 보호조치', btn: '보호하기',
      what: '정류장 벤치에 누운 사람을 깨워 이름과 연락처를 묻습니다.',
      why: '혼자 둘 수 없는 상태면 지구대로 데려와 가족에게 인계합니다.' },
    { id: 'report', icon: 'note', scene: 'report', name: '첫 출동 보고서', btn: '보고서 쓰기',
      what: '도착 시각, 한 일, 인계한 곳을 순서대로 적습니다.',
      why: '보고서가 있어야 같은 곳에서 다시 신고가 왔을 때 지난번 일을 압니다.' },
    { id: 'handover', icon: 'team', scene: 'handover', name: '인수인계', btn: '인계하기',
      what: '다음 팀에 남은 신고와 지켜볼 집을 메모로 넘깁니다.',
      why: '교대 때 끊긴 정보는 다음 출동에서 시간을 잡아먹습니다.' }
  ];
  D.TUTORIAL_DONE = '첫 달 근무를 마쳤습니다.';

  /* ---------- 지구대에 놓이는 물건(장면 키) ---------- */
  D.SCENE = [
    { id: 'arrive', name: '명패', step: 'arrive' },
    { id: 'roster', name: '근무표 판', step: 'roster' },
    { id: 'radio', name: '무전기 충전 선반', step: 'radio' },
    { id: 'car', name: '순찰차 열쇠함', step: 'car' },
    { id: 'call', name: '112 접수 모니터', step: 'call' },
    { id: 'care', name: '보호조치 의자', step: 'care' },
    { id: 'report', name: '보고서 파일철', step: 'report' },
    { id: 'handover', name: '인수인계 메모판', step: 'handover' },
    { id: 'books', name: '법·수사 책장', when: { study: 30 } },
    { id: 'trophy', name: '사격 우수 상패', when: { edu: 14 } },
    { id: 'cert', name: '표창 액자', when: { honest: 2 } },
    { id: 'letter', name: '시민 감사 편지', when: { flag: 'thanks' } }
  ];

  /* ---------- 대표 해 ---------- */
  D.STAGES = [
    { id: 'y1', year: 1, short: '1', goal: '시보 기간을 마치고 정규 임용됩니다.', opens: ['안내 8단계', '코드 신고 카드', '다시 온 신고'] },
    { id: 'y2', year: 2, short: '2', goal: '같은 곳에서 다시 오는 신고를 줄입니다.', opens: ['근무 방식 고르기', '「동시 신고」 창'] },
    { id: 'y4', year: 4, short: '4', goal: '경장이 되어 동네의 신뢰를 얻습니다.', opens: ['승진 방식 고르기', '지원 요청 갈래'] },
    { id: 'y6', year: 6, short: '6', goal: '현장 판단력을 쌓고 갈 길을 정합니다.', opens: ['수사경과 선발시험', '갈림길'] },
    { id: 'y9', year: 9, short: '9', goal: '선임으로 팀의 신뢰를 얻습니다.', opens: ['후배', '후배를 보내는 갈래'] },
    { id: 'y12', year: 12, short: '12', goal: '고른 길에서 한 해를 버팁니다.', opens: ['길마다 다른 창'] },
    { id: 'y16', year: 16, short: '16', goal: '팀장으로 팀원을 지킵니다.', opens: ['「순찰차 배치」', '후배 가르치기 카드'] },
    { id: 'y20', year: 20, short: '20', goal: '경감 심사 대상이 됩니다.', opens: ['근무성적 매기기'] },
    { id: 'y24', year: 24, short: '24', goal: '지구대 전체를 맡고 바깥에 설명합니다.', goal2: '마지막 해를 마치고 정년까지 어디서 일할지 정합니다.', opens: ['「올해 구역 계획」', '결말'], opens2: ['「마지막 팀 근무표」', '결말'] }
  ];
  /* 자리 이름: pack 이 그해 계급과 길로 고른다 */
  D.POSTS = {
    y1: '누리지구대 3팀', y2: '누리지구대 3팀', y4: '누리지구대 3팀', y6: '누리지구대 3팀', y9: '누리지구대 선임',
    y12: { inv: '한결경찰서 수사팀', local: '누리지구대 팀 선임', riot: '한결기동대', none: '누리지구대 선임' },
    y16: { inv: '수사팀 팀장', local: '누리지구대 순찰팀장', riot: '한결기동대 팀장', none: '누리지구대 순찰팀장' },
    y20: { inv: '수사팀 팀장', local: '누리지구대 순찰팀장', riot: '한결기동대 팀장', none: '누리지구대 순찰팀장' },
    y24: { chief: '누리지구대장', inv: '수사팀 팀장', local: '누리지구대 순찰팀장', riot: '한결기동대 팀장', none: '누리지구대 순찰팀장' }
  };
  /* 건너뛴 해(한 문장). 계급 소식은 pack 이 따로 붙인다 */
  D.SKIPS = [
    { from: 2, to: 4, text: '3년차에는 같은 팀에서 야간 근무를 이어 가며 동네 골목 이름을 다 외웠습니다.', fx: { skill: 15 } },
    { from: 4, to: 6, text: '5년차에는 신임 둘이 팀에 들어와 처음으로 순찰차 운전석에 앉았습니다.', fx: { skill: 24 } },
    { from: 6, to: 9, text: '7~8년차에는 고른 자리에서 신고와 기록을 오가며 지냈습니다.', fx: { skill: 27 } },
    { from: 9, to: 12, text: '10~11년차에는 후배 둘의 보고서를 봐 주며 지냈습니다.', fx: { skill: 24 } },
    { from: 12, to: 16, text: '13~15년차에는 팀 선임으로 근무표와 기록을 맡았습니다.', fx: { skill: 36 } },
    { from: 16, to: 20, text: '17~19년차에는 팀장으로 근무표를 짜고 팀원 다섯의 결재를 맡았습니다.', fx: { skill: 33 } },
    { from: 20, to: 24, text: '21~23년차에는 지구대 운영 회의에 팀 자료를 들고 다녔습니다.', fx: { skill: 33 } }
  ];

  /* ---------- 반기 카드(3월·9월) ---------- */
  D.CARDS = [
    { id: 'pt', name: '체력·무도 훈련', icon: 'run', cost: -0.6, from: 1,
      gain: { skill: 0.1 }, eff: '체력 5주에 +3, 물리력 판단 결과가 나아짐', risk: '비번 날 아침 두 시간이 사라집니다' },
    { id: 'beat', name: '도보 순찰 인사', icon: 'heart', cost: 0.5, from: 1,
      gain: { cit: 0.15 }, mod: { rate: { paper: 1.15 } }, eff: '시민 신뢰 7주에 +1', risk: '순찰 시간이 늘어 기록 일이 15% 늘어납니다' },
    { id: 'handnote', name: '인수인계 다듬기', icon: 'note', cost: 0.4, from: 1,
      mod: { risk: 0.8 }, gain: { team: 0.1 }, eff: '빨리 처리 뒤탈·다시 오는 신고 20% 줄어듦', risk: '교대 전 20분을 메모에 씁니다' },
    { id: 'teamtalk', name: '팀 회의 고정', icon: 'team', cost: 0.45, from: 1,
      gain: { team: 0.3 }, mod: { rate: { paper: 1.1 } }, eff: '팀 신뢰 10주에 +3', risk: '회의록 쓰는 일이 10% 늘어납니다' },
    { id: 'rest', name: '연가 나눠 쓰기', icon: 'rest', cost: -1.8, from: 1, rest: true,
      gain: { skill: -0.1, eval: -0.03 }, eff: '체력 주마다 +2', risk: '근무를 비우는 날이 늘어 평정이 조금 깎입니다' },
    { id: 'mind', name: '마음동행센터 상담', icon: 'sun', cost: -0.5, from: 2,
      gain: { team: 0.05 }, mod: { rate: { paper: 1.1 } }, eff: '체력 2주에 +1', risk: '상담 날 근무를 바꿔 기록 일이 10% 늘어납니다' },
    { id: 'exam', name: '승진 시험 공부', icon: 'cap', cost: 0.7, from: 4,
      gain: { study: 1, skill: 0.1 }, eff: '시험 공부 주마다 +1(승진 시험에 들어감)', risk: '비번·휴무 날에 책을 폅니다' },
    { id: 'invcard', name: '수사 공부', icon: 'book', cost: 0.6, from: 4, until: 6,
      gain: { inv: 1, skill: 0.2 }, eff: '수사 공부 주마다 +1(수사경과 시험에 들어감)', risk: '야간 근무 뒤에도 법 조문을 읽습니다' },
    { id: 'mentor', name: '후배 가르치기', icon: 'kid', cost: 0.55, from: 9,
      gain: { team: 0.25, skill: 0.2 }, eff: '팀 신뢰 4주에 +1, 판단력 5주에 +1', risk: '내 기록은 퇴근 뒤에 씁니다' }
  ];

  /* ---------- 근무 방식(2년차부터), 승진 방식(4년차부터) ---------- */
  D.WORKS = [
    { id: 'patrol', name: '순찰팀 교대 근무', warn: '야간 주가 돌고, 판단력·시민 신뢰가 제대로 오름' },
    { id: 'inside', name: '내근 신청', warn: '받아들여지면(30%) 야간이 없고 체력이 덜 들지만 판단력·시민 신뢰가 덜 오름' }
  ];
  D.PROMOS = [
    { id: 'review', name: '근속·심사 기다림', warn: '평정 72를 넘으면 심사로 일찍 오를 수 있고, 아니면 근속 연한대로' },
    { id: 'exam', name: '승진 시험 준비', warn: '주마다 체력이 조금 더 들고, 붙으면 근속보다 일찍 진급', regen: -0.25 }
  ];
  D.ASSIGN_META = { work: { from: 2, first: 'patrol' }, promo: { from: 4, first: 'review' } };

  /* 예고했던 일 (week 는 그해 1~48주) */
  D.WARN_EVENTS = [
    { id: 'pat_sleep', when: { work: 'patrol', week: 14 }, p: 0.6, text: '야간 주가 두 번 겹쳐 잠이 밀렸습니다.', fx: { hp: -4 }, okText: '야간 뒤 잠을 미리 챙겨 두었습니다.' },
    { id: 'pat_town', local: true, when: { work: 'patrol', week: 30 }, text: '순찰하며 인사한 시장 상인이 지난번 일을 먼저 물어 왔습니다.', fx: { cit: 2 } },
    { id: 'in_dull', when: { work: 'inside', week: 20 }, p: 0.6, text: '현장 감각이 떨어졌다는 말을 들었습니다.', fx: { skill: -3 }, okText: '내근 중에도 출동 기록을 챙겨 읽었습니다.' },
    { id: 'in_desk', when: { work: 'inside', week: 34 }, text: '민원 창구 줄이 길어 점심을 거른 날이 이어졌습니다.', fx: { hp: -3 }, spawn: ['desk'] },
    { id: 'ex_night', when: { promo: 'exam', week: 26 }, p: 0.6, text: '시험 공부와 야간 근무가 겹쳐 팀 회의에 두 번 빠졌습니다.', fx: { team: -3 }, okText: '팀원들이 시험 기간 근무를 바꿔 주었습니다.' },
    { id: 'rv_eval', when: { promo: 'review', week: 22 }, p: 0.5, text: '심사 철이 다가오자 팀장이 올해 실적 기록을 챙기라고 합니다.', fx: { hp: -2 }, spawn: ['paper'], okText: '올해 기록을 미리 정리해 두었습니다.' }
  ];

  /* ---------- 노하우 ---------- */
  D.KNOWHOW = [
    { id: 'nightSleep', name: '야간 뒤 잠 규칙', icon: 'moon', text: '야간 근무 주 다섯 번에 체력이 3 더 돌아옵니다.', mod: { shiftRegen: { night: 0.6 } } },
    { id: 'paperTpl', name: '보고서 틀', icon: 'doc', text: '기록·보고에 드는 체력이 30% 줄어듭니다.', mod: { cost: { paper: 0.7 } } },
    { id: 'radioFirst', name: '무전 먼저', icon: 'bell', text: '코드1 신고 마감이 1주 늘어납니다.', mod: { dueTask: { c1: 1 } } },
    { id: 'careOrder', name: '보호조치 순서', icon: 'moon', text: '주취자 신고에 드는 체력이 25% 줄어듭니다.', mod: { cost: { drunk: 0.75 } } },
    { id: 'homeOrder', name: '분리 조치 요령', icon: 'room', text: '가정 다툼 신고에 드는 체력이 20% 줄어듭니다.', mod: { cost: { home: 0.8 } } },
    { id: 'roadSign', name: '사고 현장 표지', icon: 'car', text: '교통 일에 드는 체력이 30% 줄어듭니다.', mod: { cost: { road: 0.7 } } },
    { id: 'deskOrder', name: '민원 응대 순서', icon: 'doc', text: '민원·습득물에 드는 체력이 30% 줄어듭니다.', mod: { cost: { desk: 0.7 } } },
    { id: 'memo', name: '인계 메모', icon: 'note', text: '빨리 처리한 일의 뒤탈과 다시 오는 신고가 25% 줄어듭니다.', mod: { risk: 0.75 } },
    { id: 'askTeam', name: '팀원에게 묻기', icon: 'team', text: '팀 신뢰가 8주에 1씩 올라갑니다.', mod: { gain: { team: 0.12 } } },
    { id: 'faces', name: '동네 얼굴 익히기', icon: 'heart', text: '시민 신뢰가 8주에 1씩 올라갑니다.', mod: { gain: { cit: 0.12 } } },
    { id: 'restWhole', name: '휴무는 통째로', icon: 'sun', text: '휴무 주 두 번에 체력이 3 더 돌아옵니다.', mod: { shiftRegen: { rest: 1.5 } } },
    { id: 'trainPlan', name: '훈련 일정 묶기', icon: 'run', text: '교육·훈련 마감이 1주 늘어납니다.', mod: { dueTask: { train: 1 } } }
  ];

  /* 고른 선택이 남기는 지속 효과(읽히는 곳은 pack.js 머리 주석의 표) */
  D.FLAGS = {
    /* 단계(pack 이 해마다 하나만 켬) */
    st0: { gainMul: { skill: 1.3 }, rate: { c1: 1.0, drunk: 1.3, home: 1.2, road: 1.0, desk: 0.8, paper: 0.7, train: 3.0 } },
    st1: { gainMul: { skill: 1.05 }, rate: { c1: 1.15, drunk: 1.1, home: 1.15, road: 1.1, desk: 0.8, paper: 1.0, train: 0.9 } },
    st2: { cost: { all: 1.25 }, rate: { c1: 1.05, drunk: 0.9, home: 1.0, road: 0.9, desk: 0.9, paper: 1.5, train: 0.8 } },
    st3: { cost: { all: 1.4 }, rate: { c1: 0.8, drunk: 0.6, home: 0.75, road: 0.7, desk: 1.3, paper: 1.7, train: 0.7 } },
    st4: { cost: { all: 1.5 }, rate: { c1: 0.7, drunk: 0.5, home: 0.6, road: 0.6, desk: 1.5, paper: 1.9, train: 0.6 } },
    /* 길(pack 이 켬): 수사 길은 사건 기록, 기동 길은 대기·경비가 주된 일 */
    pc_none: { rate: { case: 0.001, stand: 0.001 } },
    pc_inv: { rate: { case: 2.7, stand: 0.001, c1: 0.3, drunk: 0.2, home: 0.3, road: 0.2, desk: 0.5 } },
    pc_riot: { rate: { stand: 2.7, case: 0.001, c1: 0.3, drunk: 0.3, home: 0.2, road: 0.4, desk: 0.2, paper: 0.8 } },
    /* 다음 주 근무(pack 이 켬): 야간은 신고가 많고 주취자·가정 다툼이 몰림, 비번은 적음 */
    w_night: { rate: { c1: 1.3, drunk: 1.7, home: 1.5, road: 0.8, desk: 0.4, paper: 0.8, train: 0.3 } },
    w_off: { rate: { c1: 0.5, drunk: 0.5, home: 0.5, road: 0.5, desk: 0.5, paper: 0.7, train: 0.8, case: 0.6, stand: 0.6 } },
    /* 늘 켜진 것: 코드1과 다시 온 신고는 마감이 짧다 */
    pol: { dueTask: { c1: -3, re: -3 } },
    /* 안내 뒤 13주는 휴무·비번 회복이 절반(손 뗀 사람에게 덤이 되지 않게) */
    calm: { shiftRegen: { rest: -1.3, off: -0.5 } },
    /* 내근이 받아들여진 해 */
    inside: { rate: { desk: 2.2, paper: 1.4, c1: 0.4, drunk: 0.3, home: 0.4, road: 0.6 }, gainMul: { skill: 0.75, cit: 0.8 } },
    /* 딜레마가 남기는 것 */
    y_extraCar: { rate: { c1: 1.15 } },          // p_onecar: 외곽을 돈 해 상가 쪽 신고가 쌓임
    y_teamShort: { rate: { c1: 1.1, drunk: 1.1, home: 1.1 } }, // 지구대 인원이 빠진 해
    y_quietLeave: { rate: { c1: 1.1, home: 1.1, paper: 1.1 } }, // 동료 휴직
    y_fillIn: { regen: -0.35 },                   // t_leave: 내가 빈자리를 메운 해
    y_newShift: { shiftRegen: { rest: 1.2 }, rate: { c1: 1.12, home: 1.1 } }, // t_shift 시범
    y_refuseRule: { rate: { road: 0.85 } },        // p_refuse 절차대로(정직): 그해 교통 일이 줄어듦
    y_suppFirst: { rate: { case: 0.9 } },         // i_supp 보완수사부터(정직)
    y_oldLink: { rate: { home: 0.85 } },          // l_old 사례 관리 연계(정직)
    y_staffUp: { rate: { c1: 0.9, drunk: 0.9, home: 0.9, paper: 0.9 } }, // l_tired 충원
    famHome: { shiftRegen: { rest: 0.5 } },       // p_home 가족과 사는 집
    y_delayBaby: { regen: -0.25 },                // p_baby 를 미룬 해
    y_stayLong: { regen: -0.12 },                 // p_rotate9 에 남은 해
    y_invStay: { regen: -0.12 },                  // i_leave 에 남은 해
    y_nightCut: { shiftRegen: { night: 1.0 } },   // t_body 요청
    y_shop: { rate: { home: 1.15, drunk: 0.9 } }, // l_shop 상가 순찰을 늘린 해
    y_plan: {},                                   // c_plan(pack 이 배율을 정함)
    patrolMind: { regen: 0.1 },                   // p_quiet 에 상담을 권한 뒤 마음동행센터를 같이 다님
    fieldHabit: { gainMul: { skill: 1.06 } },     // p_mentor: 신임이 판단하게 한 뒤 내 판단도 다시 봄
    hpCap: {}
  };

  /* ---------- 올해 목표 ----------
     kind: res(자원 값) | probation(교육 이수 4건 + 징계 0 + 평정 40) | lowRcl(올해 다시 온 신고 n건 이하, 해 끝 판정) | lv(판단력 단계) |
           path12(길마다) | noLeave(팀원 이탈 0, 해 끝 판정) */
  D.GOALS = {
    y1: { text: '정규 임용: 교육 이수 3건(평정 양 이상)', kind: 'probation', target: 3 },
    y2: { text: '다시 온 신고 1건 이하로 한 해', kind: 'lowRcl', max: 1, target: 1 },
    y4: { text: '시민 신뢰 82', kind: 'res', id: 'cit', target: 82 },
    y6: { text: '판단력 4단계', kind: 'lv', target: 4 },
    y9: { text: '팀 신뢰 76', kind: 'res', id: 'team', target: 76 },
    y12: { text: '길마다', kind: 'path12', target: 1,
      inv: { text: '올해 사건 4건 처리', target: 4 }, local: { text: '팀 신뢰 80', kind: 'res', id: 'team', target: 80 }, riot: { text: '올해 경비 근무 4건', target: 4 } },
    y16: { text: '팀원 이탈 0으로 한 해(팀 신뢰 72 이상)', kind: 'noLeave', target: 1 },
    y20: { text: '평정 66', kind: 'res', id: 'eval', target: 66 },
    y24: { text: '시민 신뢰 80', kind: 'res', id: 'cit', target: 80 }
  };

  /* ---------- 딜레마 ---------- */
  function FL(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function NFL(f) { return function (S) { return !(S.flags && S.flags[f]); }; }
  function FAM(S) { return S.home === 'fam'; }
  function ONE(S) { return S.home !== 'fam'; }
  D.DILEMMAS = [
    /* ===== 순경·시보(1~2년차): 이 현장에 얼마나 머물까 ===== */
    { id: 'p_drunk', year: 1, week: 8, tag: '주취자',
      title: '정류장 벤치',
      text: '새벽 두 시, 정류장 벤치에 한 사람이 술에 취해 누워 있습니다. 무전으로 다른 신고 한 건이 대기 중이라고 합니다.',
      choices: [
        { label: '지구대로 데려와 보호한다', fx: { cit: 3, hp: -5 }, wait: 1, note: '대기 신고 마감 1주 당겨짐', flag: 'carePro', lean: 'cit' },
        { label: '깨워서 집으로 보낸다', fx: { hp: -1 }, out: [{ p: 0.15, delay: 5, fx: { eval: -8 }, news: '그날 귀가시킨 분이 집 앞에서 넘어졌다는 연락이 왔습니다.' }, { p: 0.85, fx: {} }], lean: 'self' },
        { label: '가족에게 연락해 맡긴다', fx: { team: 1 }, out: [{ p: 0.6, fx: { cit: 2 }, news: '가족이 와서 모셔 갔습니다.' }, { p: 0.4, fx: { hp: -4 }, news: '연락이 닿지 않아 한 시간을 더 기다렸습니다.' }], lean: 'rule' }
      ] },
    { id: 'p_handover', year: 1, week: 14, tag: '교대',
      title: '교대 20분 전',
      text: '교대 20분 전에 교차로 접촉 사고 신고가 들어왔습니다. 다음 팀은 이미 출근해 옷을 갈아입고 있습니다.',
      choices: [
        { label: '끝까지 처리하고 사후 결재를 올린다', fx: { cit: 3, hp: -6 }, out: [{ p: 0.3, fx: { eval: -2 }, news: '사전 명령이 없던 초과근무라 결재가 나지 않았습니다.' }, { p: 0.7, fx: { coin: 4 }, news: '초과근무가 인정되었습니다.' }], lean: 'cit' },
        { label: '다음 팀에 인계한다', fx: { hp: 1 }, out: [{ p: 0.3, fx: { team: -4 }, spawn: ['paper'], news: '인계 메모가 짧아 다음 팀이 현장에서 다시 물었습니다.' }, { p: 0.7, fx: { team: 1 } }], lean: 'self' },
        { label: '현장 사진과 메모를 남기고 인계한다', fx: { hp: -3, team: 2 }, flag: 'handMemo', lean: 'team' }
      ] },
    { id: 'p_sasu', year: 1, week: 20, tag: '사수',
      title: '세 줄 보고서',
      text: '사수 오 경사가 오늘 보호조치 건은 이 정도면 현장 종결이라며 보고서를 세 줄로 쓰자고 합니다. 규정대로면 한 쪽이 넘습니다.',
      choices: [
        { label: '사수 방식대로 쓴다', fx: { team: 4, hp: 1 }, cover: { id: 'sasu', what: '보호조치 기록을 줄여 쓴', p: 0.3, eval: -8 }, flag: 'sasuWay', lean: 'team' },
        { label: '규정대로 자세히 쓴다', fx: { eval: 2, hp: -4, team: -2 }, honest: true, flag: 'sasuRule', lean: 'rule' },
        { label: '보호조치 기록 양식을 같이 만들자고 한다', fx: { hp: -5, skill: 2 }, flag: 'sasuAsk', note: '다음 해 오 경사와 이어짐', lean: 'perf' }
      ] },
    { id: 'p_prank', year: 1, week: 26, tag: '반복 신고',
      title: '밤마다 같은 번호',
      text: '같은 번호에서 밤마다 비슷한 신고가 옵니다. 가 보면 아무 일이 없었다는 말을 듣습니다. 오늘 밤에도 왔습니다.',
      choices: [
        { label: '이번에도 출동한다', fx: { hp: -4, eval: 1 }, wait: 1, note: '대기 신고 마감 1주 당겨짐', lean: 'rule' },
        { label: '확인 전화 뒤 종결한다', fx: { hp: 1 }, out: [{ p: 0.1, fx: { cit: -10, eval: -10 }, news: '그날 밤 신고는 진짜 도움 요청이었습니다. 늦게 도착했습니다.' }, { p: 0.9, fx: {} }], lean: 'perf' },
        { label: '낮에 한 번 찾아가 사정을 듣는다', fx: { hp: -5 }, out: [{ p: 0.6, fx: { cit: 4 }, flag: 'prankVisit', news: '혼자 사는 어르신이었습니다. 복지센터에 연결하자 밤 신고가 멈췄습니다.' }, { p: 0.4, fx: { team: -1 }, news: '문을 열어 주지 않았습니다.' }], lean: 'cit' }
      ] },
    { id: 'p_pushed', year: 1, week: 34, tag: '공무집행',
      title: '밀쳐진 어깨',
      text: '출동한 현장에서 술에 취한 사람이 나를 밀쳤습니다. 다친 데는 없습니다. 주변 사람들이 휴대폰을 들고 있습니다.',
      choices: [
        { label: '공무집행방해로 체포한다', fx: { team: 3, hp: -6 }, spawn: ['paper'], honest: true, hret: true, note: '서류 일 하나 생김', lean: 'rule' },
        { label: '훈방한다', fx: { cit: 1 }, out: [{ p: 0.4, delay: 6, fx: { hp: -4, team: -3 }, news: '그 사람이 다른 팀원에게도 같은 일을 했습니다.' }, { p: 0.6, fx: {} }], lean: 'cit' },
        { label: '진정시켜 귀가시키고 기록만 남긴다', fx: { hp: -2, eval: 1 }, out: [{ p: 0.25, delay: 6, fx: { team: -2 }, news: '같은 사람이 다시 지구대 앞에서 소리를 질렀습니다.' }, { p: 0.75, fx: {} }], lean: 'perf' }
      ] },
    { id: 'p_complaint', year: 1, week: 42, tag: '민원',
      title: '불친절 민원',
      text: '규정대로 처리한 습득물 건에 불친절하다는 민원이 들어왔습니다. 시보 기간이 아직 남아 있습니다.',
      choices: [
        { label: '해명서를 꼼꼼히 쓴다', fx: { hp: -4, eval: 1 }, honest: true, hret: true, out: [{ p: 0.5, delay: 6, fx: { cit: 2 }, news: '해명서를 읽은 민원인이 오해였다는 글을 다시 남겼습니다.' }, { p: 0.5, fx: {} }], lean: 'rule' },
        { label: '먼저 사과 전화를 한다', fx: { cit: 3, team: -2, hp: -1 }, lean: 'cit' },
        { label: '사수에게 맡긴다', fx: { hp: 1, eval: -2 }, lean: 'self' }
      ],
      alt: [{ when: FL('sasuWay'), text: '규정대로 처리한 습득물 건에 불친절하다는 민원이 들어왔습니다. 오 경사가 이번에는 자기가 받아 주겠다고 먼저 말합니다.' }] },

    { id: 'p_dv_again', year: 2, week: 10, tag: '재신고',
      title: '같은 집',
      text: '누리아파트 5동에서 다툼 신고가 왔습니다. 처음 가는 집이지만 이웃은 지난달에도 소리가 났다고 말합니다. 신고한 사람은 이제 괜찮다며 그냥 가 달라고 합니다.',
      alt: [{ when: function (S) { return (S.homeRe || 0) >= 1; }, title: '같은 집, 다시', text: '지난해부터 다툼 신고가 온 집에서 또 신고가 왔습니다. 신고한 사람은 이제 괜찮다며 그냥 가 달라고 합니다.' }],
      choices: [
        { label: '분리 조치를 한다', fx: { hp: -6, skill: 1 }, out: [{ p: 0.3, fx: { cit: -3 }, news: '분리 조치에 가족이 크게 항의했습니다.' }, { p: 0.7, fx: { cit: 2 }, flag: 'dvSplit' }], note: '이 집에서 다시 오는 신고 없음', lean: 'rule' },
        { label: '요청대로 현장을 마친다', fx: { cit: 2, hp: -1 }, out: [{ p: 0.4, delay: 8, fx: { cit: -6, eval: -3 }, news: '같은 집에서 더 큰 다툼 신고가 다시 왔습니다.' }, { p: 0.6, fx: {} }], lean: 'self' },
        { label: '학대예방경찰관에게 이 집을 알린다', fx: { hp: -2, team: 1 }, out: [{ p: 0.25, delay: 8, fx: { cit: -4 }, news: '같은 집에서 다시 신고가 왔습니다.' }, { p: 0.75, fx: { cit: 1 }, flag: 'dvLink' }], lean: 'team' }
      ] },
    /* 비번 주에만(pack 이 부름) */
    { id: 'p_break', year: 99, tag: '비번',
      title: '쉬는 날의 호출',
      text: '비번 날 집에서 쉬는데 팀에서 전화가 왔습니다. 실종 수색에 사람이 모자란다며 나올 수 있느냐고 묻습니다.',
      choices: [
        { label: '나간다', fx: { team: 4, hp: -5 }, out: [{ p: 0.5, fx: { coin: 3 }, news: '이번 출동은 수당으로 인정되었습니다.' }, { p: 0.5, fx: {}, news: '휴게 시간은 근무로 인정되지 않았습니다.' }], flag: 'breakGo', lean: 'team' },
        { label: '쉰다', fx: { hp: 3, team: -4 }, lean: 'self' },
        { label: '지구대에 나가 무전과 상황판을 맡겠다고 한다', fx: { hp: -3, eval: 2, team: 1 }, lean: 'perf' }
      ] },
    { id: 'p_refuse', year: 2, week: 24, tag: '음주 단속',
      title: '측정 거부',
      text: '음주 단속 지점에서 한 운전자가 측정을 거부합니다. 뒤로 차가 길게 줄을 섰고 경적이 울립니다.',
      choices: [
        { label: '절차대로 끝까지 한다', fx: { hp: -5, cit: -2, eval: 1 }, honest: true, hret: true, flag: 'y_refuseRule', note: '소문이 나서 올해 남은 기간 교통 일 −15%', lean: 'rule' },
        { label: '옆으로 빼고 단속을 이어 간다', fx: { hp: -2, eval: 2 }, out: [{ p: 0.3, fx: { eval: -5, team: -2 }, spawn: ['paper'], news: '옆으로 뺀 차를 인계하는 사이 서류 한 장이 빠졌습니다.' }, { p: 0.7, fx: {} }], lean: 'perf' },
        { label: '단속을 접고 그 건만 맡는다', fx: { cit: 2, eval: -2, hp: -3 }, lean: 'cit' }
      ] },
    { id: 'p_elder', year: 2, week: 32, tag: '실종',
      title: '교대 시각',
      text: '치매가 있는 어르신이 집을 나갔다는 신고로 골목을 돌던 중 교대 시각이 됐습니다. 아직 찾지 못했습니다.',
      choices: [
        { label: '교대를 넘겨 계속 찾는다', fx: { cit: 5, hp: -9 }, flag: 'elderStay', lean: 'cit' },
        { label: '다음 팀에 넘기고 퇴근한다', fx: { hp: 2 }, out: [{ p: 0.4, fx: { cit: -4 }, news: '다음 날 아침에야 찾았습니다. 가족이 밤새 기다렸습니다.' }, { p: 0.6, fx: { team: 1 }, news: '다음 팀이 한 시간 뒤 찾았습니다.' }], lean: 'self' },
        { label: '주변 CCTV 확인부터 요청한다', fx: { hp: -4, eval: -1 }, out: [{ p: 0.6, fx: { cit: 3, skill: 1 }, news: '버스 정류장 화면에서 방향을 찾아 금방 모셔 왔습니다.' }, { p: 0.4, fx: { team: -1 }, news: '확인이 늦어 결국 골목을 다시 돌았습니다.' }], lean: 'rule' }
      ] },
    { id: 'p_friend_quit', year: 2, week: 40, tag: '동기',
      title: '그만둘까',
      text: '동기 윤 순경이 비번 날 연락해 그만둘까 한다고 털어놓았습니다. 지난주에도 출동 현장에서 욕설을 들었다고 합니다.',
      choices: [
        { label: '남으라고 붙잡는다', fx: { team: 2, hp: -2 }, out: [{ p: 0.5, fx: { team: 2 }, flag: 'yoonStay', news: '윤 순경이 한 해만 더 해 보겠다고 했습니다.' }, { p: 0.5, fx: { team: -1 }, flag: 'yoonQuit', news: '윤 순경은 결국 사직서를 냈습니다.' }], lean: 'team' },
        { label: '사직 준비를 돕는다', fx: { hp: -2, team: 1 }, flag: 'yoonQuit', out: [{ p: 1, fx: {}, flag: 'yoonHelped' }], note: '윤 순경 사직 · 윤과 연락이 이어짐', lean: 'self' },
        { label: '마음동행센터 상담을 권한다', fx: { hp: -1 }, out: [{ p: 0.7, fx: { team: 3 }, flag: 'yoonStay', news: '윤 순경이 상담을 몇 번 받고 남기로 했습니다.' }, { p: 0.3, fx: {}, flag: 'yoonQuit', news: '윤 순경은 상담을 거절하고 사직서를 냈습니다.' }], lean: 'rule' }
      ] },
    { id: 'p_onecar', year: 2, week: 46, tag: '순찰',
      title: '순찰차 한 대',
      text: '오늘 야간에는 순찰차 한 대만 돕니다. 신고가 많은 상가 거리와 외곽 주택가 중 어디를 먼저 돌지 정해야 합니다.',
      choices: [
        { label: '상가 거리를 돈다', fx: { eval: 2 }, out: [{ p: 0.5, fx: { cit: -4 }, news: '외곽 주택가에서 순찰차를 못 봤다는 민원이 왔습니다.' }, { p: 0.5, fx: {} }], lean: 'perf' },
        { label: '외곽 주택가를 돈다', fx: { cit: 3 }, wait: 1, note: '대기 신고 마감 1주 당겨짐', lean: 'cit' },
        { label: '옆 지구대에 외곽 순찰 공조를 요청한다', fx: { team: -2 }, out: [{ p: 0.6, fx: { cit: 2 }, news: '옆 지구대 순찰차가 외곽 주택가를 한 번 돌아 주었습니다.' }, { p: 0.4, fx: { cit: -2, eval: -1 }, news: '옆 지구대도 신고가 몰려 외곽은 비었습니다.' }], lean: 'team' }
      ] },

    /* ===== 경장(4~6년차): 물리력과 실적, 승진 방식 ===== */
    { id: 'p_home', year: 4, week: 2, tag: '사는 곳',
      title: '계약이 끝난 원룸',
      text: '원룸 계약이 끝납니다. 지구대 가까운 원룸을 다시 얻을지, 출퇴근은 멀어도 가족과 함께 살 집으로 옮길지 정해야 합니다.',
      choices: [
        { label: '지구대 가까이 혼자 산다', fx: { hp: 3, coin: -20 }, home: 'one', note: '혼자 사는 집 · 야간 뒤 회복이 빠름', lean: 'perf' },
        { label: '가족과 살 집으로 옮긴다', fx: { hp: -3, coin: -40 }, home: 'fam', flag: 'famHome', note: '출퇴근이 길어짐 · 휴무 주 두 번에 체력 +1', lean: 'self' },
        { label: '직원 숙소를 신청한다', fx: { team: 2 }, home: 'one', out: [{ p: 0.4, fx: { coin: 10 }, news: '직원 숙소가 나왔습니다. 팀원 둘과 같은 동입니다.' }, { p: 0.6, fx: { coin: -20, hp: -2 }, news: '숙소 순번이 밀려 원룸을 다시 얻었습니다.' }], lean: 'team' }
      ] },
    { id: 'p_taser', year: 4, week: 12, tag: '물리력',
      title: '5분 뒤 지원',
      text: '술에 취한 사람이 흉기를 든 채 길에서 소리칩니다. 지나가는 사람들이 멈춰 섰습니다. 지원 순찰차는 5분 뒤 도착합니다.',
      choices: [
        { label: '테이저를 쓴다', fx: { team: 2 }, when: NFL('ptFit'), out: [{ p: 0.7, fx: { cit: 2 }, news: '바로 상황이 끝났습니다.' }, { p: 0.3, fx: { hp: -8, eval: -6 }, spawn: ['paper'], news: '물리력 사용이 적정했는지 조사를 받았습니다.' }], lean: 'perf' },
        { label: '테이저를 쓴다', fx: { team: 2 }, when: FL('ptFit'), out: [{ p: 0.82, fx: { cit: 2 }, news: '무도 훈련 때 익힌 거리에서 바로 끝냈습니다.' }, { p: 0.18, fx: { hp: -8, eval: -6 }, spawn: ['paper'], news: '물리력 사용이 적정했는지 조사를 받았습니다.' }], note: '체력·무도 훈련 덕에 실패 확률 30% → 18%', lean: 'perf' },
        { label: '말을 걸며 지원을 기다린다', fx: { skill: 2, hp: -3 }, out: [{ p: 0.2, fx: { cit: -8 }, news: '기다리는 사이 상가 유리창이 깨졌습니다.' }, { p: 0.8, fx: { cit: 2 }, news: '지원이 도착할 때까지 말이 이어졌습니다.' }], lean: 'rule' },
        { label: '거리를 두고 사람들을 물린다', fx: { hp: -5, cit: 2 }, wait: 1, note: '대기 신고 마감 1주 당겨짐', lean: 'cit' }
      ] },
    { id: 'p_quota', year: 4, week: 18, tag: '실적',
      title: '단속 실적 목표',
      text: '지구대에 이번 분기 단속 실적 목표가 내려왔습니다. 우리 팀은 목표의 절반입니다. 남은 기간은 6주입니다.',
      choices: [
        { label: '쉬운 단속으로 채운다', fx: { eval: 4, cit: -3 }, flag: 'quotaEasy', lean: 'perf' },
        { label: '신고 처리와 순찰 위주로 간다', fx: { cit: 2, eval: -4 }, lean: 'cit' },
        { label: '팀원들과 단속 시간을 나눠 맡는다', fx: { hp: -3, team: 3, eval: 1 }, lean: 'team' }
      ] },
    { id: 'p_teen', year: 4, week: 26, tag: '청소년',
      title: '처음 온 중학생',
      text: '편의점에서 물건을 가져가다 붙잡힌 중학생이 지구대에 왔습니다. 처음이라고 합니다. 보호자에게 연락이 닿지 않습니다.',
      choices: [
        { label: '입건 절차를 밟는다', fx: { hp: -6, eval: 1 }, honest: true, spawn: ['paper'], lean: 'rule' },
        { label: '보호자가 오면 인계하고 훈방한다', fx: { cit: 3, hp: -2 }, out: [{ p: 0.3, delay: 10, fx: { eval: -5 }, news: '그 학생이 같은 편의점에서 다시 붙잡혔습니다. 지난번 처리를 묻는 연락이 왔습니다.' }, { p: 0.7, fx: {} }], lean: 'cit' },
        { label: '학교전담경찰관에게 연계한다', fx: { hp: -3, team: 1 }, flag: 'teenLink', note: '처리가 늦어짐', lean: 'team' }
      ] },
    /* 승진 시험을 준비하는 해에만 */
    { id: 'p_swap', year: 4, week: 34, tag: '승진 시험', cond: function (S) { return S.assign && S.assign.promo === 'exam'; },
      title: '시험 열흘 전',
      text: '승진 시험이 열흘 남았습니다. 동료가 집안일이 생겼다며 이번 주 야간 근무를 바꿔 달라고 합니다.',
      alt: [{ when: function (S) { return !!(S.flags && S.flags.inside); }, text: '승진 시험이 열흘 남았습니다. 동료가 집안일이 생겼다며 이번 주 내 근무 하루를 바꿔 달라고 합니다.' }],
      choices: [
        { label: '바꿔 준다', fx: { team: 4, hp: -3 }, note: '올해 승진 시험 확률 −10%p', flag: 'y_swapped', lean: 'team' },
        { label: '거절한다', fx: { team: -3, hp: 1 }, note: '시험 준비 시간 지킴', lean: 'perf' },
        { label: '팀장에게 근무 조정을 요청한다', fx: { team: 2, eval: -2 }, out: [{ p: 0.6, fx: {}, news: '팀장이 다른 팀원들에게 야간을 나눠 주었습니다.' }, { p: 0.4, fx: { hp: -2 }, flag: 'y_swapped', news: '조정이 늦어져 결국 내가 바꿔 서게 되었습니다.' }], note: '40%: 올해 승진 시험 확률 −10%p', lean: 'rule' }
      ] },
    { id: 'p_baby', year: 4, week: 40, tag: '가족', cond: FAM,
      title: '아이가 태어났습니다',
      text: '집에 아이가 태어났습니다. 팀은 이미 한 명이 비어 있고, 내가 육아휴직을 내면 남은 넷이 야간을 나눠 섭니다.',
      choices: [
        { label: '육아휴직을 낸다', fx: { hp: 20, team: -5 }, flag: 'parental', note: '다음 승진 한 해 늦음', lean: 'self' },
        { label: '휴직을 미룬다', fx: { team: 3 }, flag: 'y_delayBaby', note: '올해 남은 기간 체력 회복 줄어듦(모두 −2)', lean: 'team' },
        { label: '내근을 신청한다', fx: { hp: 2 }, out: [{ p: 0.3, fx: { hp: 8 }, flag: 'babyInside', news: '내근이 받아들여져 저녁에 집에 갈 수 있게 되었습니다.' }, { p: 0.7, fx: { eval: -1 }, news: '내근 자리가 나지 않았습니다.' }], lean: 'perf' }
      ] },
    { id: 'p_parent', year: 4, week: 40, tag: '가족', cond: ONE,
      title: '부모님 입원',
      text: '부모님이 수술을 받게 되어 보호자가 필요합니다. 팀은 이미 한 명이 비어 있습니다.',
      choices: [
        { label: '가족돌봄휴가를 낸다', fx: { hp: 4, team: -4 }, flag: 'careLeave', lean: 'self' },
        { label: '비번 날에만 병원에 간다', fx: { hp: -6, team: 2 }, lean: 'team' },
        { label: '형제에게 맡기고 근무한다', fx: { eval: 2 }, out: [{ p: 0.5, delay: 8, fx: { hp: -3 }, news: '형제가 서운하다는 말을 했습니다.' }, { p: 0.5, fx: {} }], lean: 'perf' }
      ] },

    { id: 'p_gapho', year: 6, week: 4, tag: '비상근무', real: '갑호비상은 경찰 비상근무 가운데 가장 높은 단계입니다. 연가가 중지되고 쉬는 사람도 근무에 들어갑니다.',
      title: '연가 중지',
      text: '갑호비상이 발령되어 연가가 모두 멈췄습니다. 근무 날이 가족 행사 날과 겹칩니다.',
      alt: [{ when: FAM, text: '갑호비상이 발령되어 연가가 모두 멈췄습니다. 그날이 아이 어린이집 졸업식입니다.' }],
      choices: [
        { label: '출근한다', fx: { team: 3, eval: 2, hp: -3 }, out: [{ p: 0.5, delay: 8, fx: { hp: -4 }, news: '가족이 그날 일을 다시 꺼냈습니다.' }, { p: 0.5, fx: {} }], lean: 'team' },
        { label: '사유서를 낸다', fx: { hp: 2 }, out: [{ p: 0.5, fx: { team: -1 }, news: '사유서가 받아들여졌습니다.' }, { p: 0.5, fx: { eval: -4, team: -3 }, news: '사유서가 받아들여지지 않았습니다.' }], lean: 'self' },
        { label: '대신 설 동료를 찾아 부탁한다', fx: { team: -1, coin: -5 }, out: [{ p: 0.6, fx: { hp: 2 }, news: '옆 팀 동료가 그날 근무를 대신 서 주었습니다. 밥 한 끼를 샀습니다.' }, { p: 0.4, fx: { hp: -3, eval: -1 }, news: '대신 설 사람을 찾지 못해 늦게 출근했습니다.' }], lean: 'team' }
      ] },
    { id: 'p_dispatch', year: 6, week: 15, tag: '차출',
      title: '집회 지원 차출',
      text: '큰 집회 지원 근무에 지구대 인원을 보내라는 지시가 왔습니다. 우리 팀에서 두 명이 빠지면 야간 순찰차가 한 대로 줄어듭니다.',
      choices: [
        { label: '팀원 대신 내가 지원 근무에 간다', fx: { eval: 2, team: 3, hp: -5 }, flag: 'y_teamShort', note: '올해 남은 기간 신고 +10%', lean: 'team' },
        { label: '지구대 유지를 건의한다', fx: { team: 2, eval: -3 }, out: [{ p: 0.5, fx: {}, flag: 'y_teamShort', news: '건의가 받아들여지지 않아 결국 두 명이 빠졌습니다.' }, { p: 0.5, fx: { cit: 2 }, news: '이번에는 다른 지구대가 보내기로 했습니다.' }], lean: 'cit' },
        { label: '순번표대로 보낸다', fx: { team: -1 }, flag: 'y_teamShort', note: '순번에 걸린 팀원이 서운해함 · 올해 남은 기간 신고 +10%', honest: true, hret: true, lean: 'rule' }
      ] },
    { id: 'p_record', year: 6, week: 12, tag: '기록',
      title: '도착 시각',
      text: '코드1 출동 보고서에 적힌 도착 시각이 목표 시간을 4분 넘겼습니다. 팀장은 무전 시각 기준으로 적어도 된다고 합니다.',
      choices: [
        { label: '실제 도착 시각을 적는다', fx: { eval: -3 }, honest: true, hret: true, out: [{ p: 0.5, delay: 8, fx: { team: 2 }, news: '실제 시각 기록이 모여 출동 구역을 다시 나누는 근거가 되었습니다.' }, { p: 0.5, fx: {} }], lean: 'rule' },
        { label: '무전 시각으로 적는다', fx: { eval: 3 }, cover: { id: 'record', what: '출동 도착 시각을 당겨 적은', p: 0.4, eval: -10 }, lean: 'perf' },
        { label: '늦은 까닭을 같이 적는다', fx: { hp: -3, eval: -1, team: 2 }, lean: 'team' }
      ] },
    { id: 'p_floor', year: 6, week: 8, tag: '층간소음',
      title: '같은 동 네 번째',
      text: '층간소음 신고가 같은 동에서 네 번째 왔습니다. 경찰이 할 수 있는 일은 적고, 두 집 모두 서로를 신고합니다.',
      choices: [
        { label: '구청 층간소음 담당과 합동 방문을 잡는다', fx: { hp: -3, eval: 1 }, out: [{ p: 0.5, delay: 6, fx: { cit: 2 }, news: '합동 방문 뒤 두 집이 소음 측정 상담을 신청했습니다.' }, { p: 0.5, delay: 6, fx: { hp: -3 }, spawn: ['home'], news: '합동 방문 날짜 전에 같은 동에서 또 신고가 왔습니다.' }], lean: 'rule' },
        { label: '관련 기관을 안내하고 마친다', fx: { cit: -3, hp: 1 }, lean: 'self' },
        { label: '두 집이 만나는 자리를 만든다', fx: { hp: -6 }, out: [{ p: 0.6, fx: { cit: 5, skill: 1 }, flag: 'floorMeet', news: '두 집이 시간을 정해 조용히 하기로 했습니다.' }, { p: 0.4, fx: { team: -2 }, news: '자리에서 말다툼만 하고 헤어졌습니다.' }], lean: 'team' }
      ] },
    { id: 'p_offer', year: 6, week: 38, tag: '진로',
      title: '다른 길의 연락',
      text: '대학 동기가 공기업 경력 채용 공고를 보내왔습니다. 야간이 없고 봉급은 지금과 비슷하다고 합니다.',
      alt: [{ when: FL('yoonQuit'), text: '먼저 그만둔 윤이 자기 회사 경력 채용 공고를 보내왔습니다. 야간이 없고 봉급은 지금과 비슷하다고 합니다.' }],
      choices: [
        { label: '이력서를 내 본다', fx: { hp: -2, team: -2 }, flag: 'jobLook', note: '다른 길이 열림', lean: 'self' },
        { label: '지금 자리에서 버틴다', fx: { team: 2, hp: -2 }, lean: 'team' },
        { label: '승진 시험부터 붙고 생각한다', fx: { study: 6, hp: -3 }, lean: 'perf' }
      ] },

    /* ===== 경사(9년차): 후배와 기록, 그리고 동료 ===== */
    { id: 'p_junior_miss', year: 9, week: 8, tag: '후배',
      title: '빠진 한 줄',
      text: '후배 하 순경이 보호조치 기록에서 인계한 시각을 빠뜨렸습니다. 감찰 점검이 몇 달 뒤입니다.',
      alt: [{ when: function (S) { return S.path === 'inv'; }, text: '누리지구대에서 넘어온 사건 인계 서류에 현장 도착 시각이 빠져 있습니다. 쓴 사람은 올해 지구대에 온 신임 하 순경입니다. 감찰 점검이 몇 달 뒤입니다.' },
        { when: function (S) { return S.path === 'riot'; }, text: '기동대에 첫 배치된 하 순경이 근무 일지에서 교대 시각을 빠뜨렸습니다. 감찰 점검이 몇 달 뒤입니다.' }],
      choices: [
        { label: '조용히 내가 채워 준다', fx: { team: 3 }, cover: { id: 'junior', what: '후배 기록을 대신 고쳐 준', p: 0.3, eval: -8 }, flag: 'haCovered', lean: 'team' },
        { label: '팀장에게 보고한다', fx: { team: -3, eval: 1 }, honest: true, lean: 'rule' },
        { label: '하 순경이 다시 쓰고 같이 본다', fx: { hp: -4, skill: 2 }, flag: 'haTaught', lean: 'cit' }
      ] },
    { id: 'p_overtime', year: 9, week: 16, tag: '초과근무',
      title: '명령 없는 초과근무',
      text: '후배들이 사전 명령 없이 초과근무를 했습니다. 실종 수색이 길어진 탓입니다. 사후 결재는 다음 날까지만 됩니다.',
      choices: [
        { label: '사후 결재를 팀장에게 설득한다', fx: { team: 4, eval: -2, hp: -2 }, lean: 'team' },
        { label: '규정상 어렵다고 안내한다', fx: { team: -4, eval: 1 }, lean: 'perf' },
        { label: '근무표에 사전 명령 칸을 넣는다', fx: { hp: -5, team: 1 }, flag: 'otForm', note: '다음부터 결재 문제 줄어듦', lean: 'rule' }
      ] },
    { id: 'p_quiet', year: 9, week: 24, tag: '동료',
      title: '말이 줄어든 동료',
      text: '같은 팀 정 경장이 요즘 말이 거의 없습니다. 지난주에는 무전 호출을 두 번 놓쳤습니다.',
      choices: [
        { label: '마음동행센터 상담을 권한다', fx: { hp: -2 }, out: [{ p: 0.7, fx: { team: 3 }, flag: 'patrolMind', news: '정 경장이 상담을 받기 시작했습니다. 가끔 같이 가 줍니다.' }, { p: 0.3, fx: { team: -1 }, news: '정 경장은 괜찮다며 상담을 거절했습니다.' }], lean: 'team' },
        { label: '팀장에게 알려 근무를 조정한다', fx: { eval: 1 }, out: [{ p: 0.4, fx: { team: -3 }, news: '정 경장이 자기 이야기를 팀장에게 한 것을 서운해했습니다.' }, { p: 0.6, fx: { team: 1 } }], honest: true, hret: true, lean: 'rule' },
        { label: '조금 더 지켜본다', fx: { hp: 1 }, out: [{ p: 0.5, delay: 8, fx: { team: -4 }, flag: 'y_quietLeave', news: '정 경장이 휴직했습니다. 남은 팀원이 근무를 나눠 섭니다.' }, { p: 0.5, fx: {} }], lean: 'self' }
      ] },
    { id: 'p_rotate9', year: 9, week: 34, tag: '전보', cond: function (S) { return S.path === 'local'; },
      title: '9년째 같은 지구대',
      text: '같은 지구대에서 9년째입니다. 내년부터 2년 동안 다른 경찰서에서 일할 순환 근무 기회가 왔습니다. 동네 골목과 단골 신고 집을 다 압니다.',
      choices: [
        { label: '옮긴다', fx: { hp: 5, cit: -8 }, flag: 'moved9', note: '2년 뒤 누리지구대로 돌아옴 · 새 동네를 처음부터 익힘', lean: 'self' },
        { label: '남는다', fx: { cit: 2 }, flag: 'y_stayLong', note: '올해 남은 기간 체력 회복 줄어듦(모두 −2)', lean: 'cit' },
        { label: '남되 다른 서 지원 근무를 자원한다', fx: { eval: 2, team: -2 }, lean: 'perf' }
      ] },
    { id: 'p_mentor', year: 9, week: 42, tag: '사수',
      title: '이제 내가 사수',
      text: '이번에 온 신임이 이 건은 현장 종결해도 되느냐고 묻습니다. 주취자 신고였고 가족에게 인계했습니다.',
      alt: [{ when: function (S) { return S.path === 'inv'; }, text: '이번에 온 신입 수사관이 이 고소 사건은 불송치로 마쳐도 되느냐고 묻습니다. 고소인 진술 하나만 남았습니다.' },
        { when: function (S) { return S.path === 'riot'; }, text: '이번에 온 신임 대원이 집회 현장에서 항의하는 사람에게 직접 답해도 되느냐고 묻습니다.' },
        { when: FL('sasuRule'), text: '이번에 온 신임이 이 건은 현장 종결해도 되느냐고 묻습니다. 신임 때 보고서를 자세히 쓰던 내 기록철을 보고 왔다고 합니다.' }],
      choices: [
        { label: '내가 판단해 준다', fx: { hp: 1, eval: 1 }, flag: 'rookieTold', note: '다음 해 후배 갈래가 약해짐', lean: 'perf' },
        { label: '신임이 판단하고 내가 확인한다', fx: { hp: -3 }, flag: 'fieldHabit', out: [{ p: 0.2, fx: { eval: -2 }, news: '신임이 시간을 한 줄 잘못 적었습니다. 같이 고쳤습니다.' }, { p: 0.8, fx: { team: 2 } }], lean: 'team' },
        { label: '규정 조항을 같이 찾아본다', fx: { hp: -2, skill: 1 }, honest: true, hret: true, flag: 'mentorRule', note: '그 신임이 기억함', lean: 'rule' }
      ] },

    /* 6년차 갈림길 이후 모든 길: 12년차 공통 */
    { id: 'p_parent12', year: 12, week: 12, tag: '가족', cond: ONE,
      title: '혼자 계신 부모님',
      text: '부모님 한 분이 넘어져 혼자 지내기 어렵다는 연락이 왔습니다. 형제들은 모두 멀리 삽니다.',
      choices: [
        { label: '부모님 댁 가까운 경찰서로 2년 전보를 신청한다', fx: { hp: 2, cit: -4 }, flag: 'nearParent', note: '2년 뒤 돌아옴', lean: 'self' },
        { label: '비번마다 다녀온다', fx: { hp: -6, team: 1 }, lean: 'team' },
        { label: '돌봄 서비스를 알아보고 근무를 이어 간다', fx: { coin: -30, eval: 2 }, lean: 'perf' }
      ] },
    { id: 'p_school12', year: 12, week: 12, tag: '가족', cond: FAM,
      title: '아이의 학교',
      text: '아이 학교 상담 날이 야간 근무 다음 날입니다. 배우자는 이번에는 같이 가자고 합니다.',
      alt: [{ when: function (S) { return !!(S.flags && S.flags.inside); }, text: '아이 학교 상담 날 저녁까지 내근 일이 밀려 있습니다. 배우자는 이번에는 같이 가자고 합니다.' }],
      choices: [
        { label: '잠을 줄이고 간다', fx: { hp: -6 }, flag: 'schoolGo', lean: 'self' },
        { label: '근무를 바꿔 달라고 부탁한다', fx: { team: -3, hp: 1 }, flag: 'schoolGo', lean: 'team' },
        { label: '이번에는 배우자에게 맡긴다', fx: { hp: 2, eval: 1 }, out: [{ p: 0.6, delay: 10, fx: { hp: -4 }, news: '아이가 상담 날 이야기를 하지 않습니다.' }, { p: 0.4, fx: {} }], lean: 'perf' }
      ] },
    { id: 'p_offer12', year: 12, week: 44, tag: '진로', cond: function (S) { return !!S.flags.jobLook; },
      title: '두 번째 연락',
      text: '6년 전 이력서를 냈던 곳에서 다시 연락이 왔습니다. 이번에는 자리가 정해져 있고 다음 달부터 일할 수 있다고 합니다.',
      choices: [
        { label: '사직서를 낸다', fx: { hp: 4 }, end: 'quit', note: '올해 끝에 판이 끝남(사직) · 남은 승진과 길을 내려놓음', lean: 'self' },
        { label: '정중히 거절한다', fx: { team: 2, hp: -1 }, lean: 'team' },
        { label: '휴직하고 한 해 생각한다', fx: { hp: 6, eval: -6, team: -3 }, lean: 'self' }
      ] },

    /* ===== 경위 팀장(16~20년차): 팀의 시간과 기록 책임 ===== */
    { id: 't_shift', year: 16, week: 6, tag: '근무 체계',
      title: '새 교대 체계 시범',
      text: '우리 팀에 새 교대 체계 시범을 해 보자는 제안이 왔습니다. 쉬는 날은 늘지만 한 조의 인원이 줄어듭니다.',
      alt: [{ when: function (S) { return S.path === 'inv'; }, text: '우리 수사팀에 당직 체계를 바꿔 보자는 제안이 왔습니다. 쉬는 날은 늘지만 한 조의 인원이 줄어듭니다.' }],
      choices: [
        { label: '시범에 참여한다', fx: { team: 2 }, flag: 'y_newShift', note: '올해 휴무 주 다섯 번에 체력 +6 · 코드1 신고 +12% · 가정 다툼 +10%', lean: 'self' },
        { label: '다른 팀 시범 결과를 보고 내년에 정한다', fx: { hp: 2, team: -2 }, lean: 'perf' },
        { label: '팀원 의견을 모아 올린다', fx: { hp: -4, eval: 2 }, flag: 'shiftVote', lean: 'rule' }
      ] },
    { id: 't_push', year: 16, week: 14, tag: '실적',
      title: '팀 실적',
      text: '과장이 팀 실적을 올리라고 합니다. 팀원들은 지난달 야간이 겹쳐 이미 지쳤습니다.',
      choices: [
        { label: '실적에 집중한다', fx: { eval: 5, team: -5 }, flag: 'pushHard', note: '지친 팀원이 다른 지구대로 옮길 수 있음', out: [{ p: 0.7, delay: 8, flag: 'pushLeave', fx: { team: -2 }, news: '지친 팀원 한 명이 다른 지구대로 옮기겠다고 신청했습니다.' }, { p: 0.3, fx: {} }], lean: 'perf' },
        { label: '팀을 지킨다', fx: { team: 4, eval: -5 }, lean: 'team' },
        { label: '신고 처리의 질로 평가하자고 건의한다', fx: { hp: -4 }, out: [{ p: 0.3, fx: { eval: 3, team: 3 }, news: '건의가 받아들여져 처리 기록도 실적에 들어가게 되었습니다.' }, { p: 0.7, fx: { eval: -2 }, news: '건의는 검토하겠다는 말로 끝났습니다.' }], lean: 'rule' }
      ] },
    { id: 't_hurt', year: 16, week: 22, tag: '팀원',
      title: '출동 중 다친 팀원',
      text: '팀원 한 명이 출동 현장에서 폭행을 당해 병원에 다녀왔습니다. 크게 다치지는 않았습니다. 고소 서류를 낼지 망설입니다.',
      alt: [{ when: function (S) { return S.path === 'inv'; }, text: '팀원 한 명이 피의자 조사 중 폭행을 당해 병원에 다녀왔습니다. 크게 다치지는 않았습니다. 고소 서류를 낼지 망설입니다.' }],
      choices: [
        { label: '고소·배상 서류를 같이 챙긴다', fx: { team: 6, hp: -6 }, spawn: ['paper'], lean: 'team' },
        { label: '본인 판단에 맡긴다', fx: { team: -2, hp: 1 }, lean: 'self' },
        { label: '팀 전체 대응 교육을 잡는다', fx: { hp: -4, skill: 1 }, spawn: ['train'], flag: 'teamDrill', lean: 'rule' }
      ] },
    { id: 't_wording', year: 16, week: 30, tag: '결재',
      title: '고쳐 달라는 한 줄',
      text: '팀원 보고서에 "현장 도착 14분"이라는 줄이 있습니다. 팀원은 그 줄을 빼 달라고 합니다. 그 시각엔 코드1 신고가 둘 겹쳤습니다.',
      alt: [{ when: function (S) { return S.path === 'inv'; }, text: '팀원 수사 보고서에 "보완수사 기한 사흘 넘김"이라는 줄이 있습니다. 팀원은 그 줄을 빼 달라고 합니다. 그 주엔 새 고소가 다섯 건 들어왔습니다.' },
        { when: function (S) { return S.path === 'riot'; }, text: '팀원 근무 일지에 "교대 두 시간 늦음"이라는 줄이 있습니다. 팀원은 그 줄을 빼 달라고 합니다. 그날은 투입 지시가 두 번 바뀌었습니다.' },
        { when: function (S) { return FL('sasuWay')(S) && S.path === 'local'; }, text: '팀원 보고서에 "현장 도착 14분"이라는 줄이 있습니다. 빼 달라는 부탁을 들으니 시보 때 오 경사의 세 줄 보고서가 생각납니다.' }],
      choices: [
        { label: '그대로 결재한다', fx: { team: -3 }, honest: true, lean: 'rule' },
        { label: '그 줄을 뺀다', fx: { team: 4 }, cover: { id: 'wording', what: '팀원 보고서의 도착 시각을 뺀', p: 0.35, eval: -10 }, lean: 'team' },
        { label: '늦은 까닭을 같이 적게 한다', fx: { hp: -3, eval: -1, cit: 1 }, lean: 'cit' }
      ] },
    { id: 't_leave', year: 16, week: 40, tag: '팀원',
      title: '대체 인력 없는 휴직',
      text: '팀원 한 명이 육아휴직을 냅니다. 대체 인력은 오지 않습니다. 남은 팀원 넷이 근무표를 나눠야 합니다.',
      choices: [
        { label: '승인하고 빈자리를 내가 메운다', fx: { team: 5 }, flag: 'y_fillIn', note: '올해 남은 기간 체력 회복 줄어듦(모두 −3)', lean: 'team' },
        { label: '승인하고 휴직 전 인수인계 일정을 같이 짠다', fx: { hp: -3, skill: 2 }, spawn: ['paper'], note: '인수인계 서류 일 하나 생김', lean: 'perf' },
        { label: '승인하고 인력을 요청한다', fx: { hp: -2 }, out: [{ p: 0.3, fx: { team: 3 }, news: '석 달 뒤 대체 인력 한 명이 왔습니다.' }, { p: 0.7, fx: { team: -2 }, news: '인력 요청은 다음 인사 때로 밀렸습니다.' }], honest: true, hret: true, lean: 'rule' }
      ] },

    { id: 't_grade', year: 20, week: 12, tag: '근무성적',
      title: '수는 한 명',
      text: '팀원 다섯 가운데 근무성적 수를 줄 수 있는 사람은 한 명입니다. 실적이 큰 팀원, 승진 심사를 앞둔 팀원, 지난번 못 받은 팀원이 있습니다.',
      choices: [
        { label: '실적이 큰 팀원', fx: { eval: 2, team: -2 }, flag: 'gradeMerit', out: [{ p: 0.4, delay: 6, fx: { eval: -4 }, news: '수를 받지 못한 팀원들이 맡은 일만 하기 시작해 팀 실적이 줄었습니다.' }, { p: 0.6, fx: {} }], lean: 'perf' },
        { label: '승진 심사를 앞둔 팀원', fx: { team: 1 }, out: [{ p: 0.5, fx: { team: -3 }, news: '다른 팀원 둘이 기준을 묻습니다.' }, { p: 0.5, fx: { team: 2 } }], lean: 'team' },
        { label: '지난번 못 받은 팀원', fx: { team: -1, hp: -2 }, flag: 'gradeTurn', note: '기준을 설명할 일이 생김', lean: 'rule' }
      ] },
    { id: 't_rookie', year: 20, week: 20, tag: '신임',
      title: '서툰 보호조치',
      text: '신임 순경의 보호조치가 서툴렀다는 민원이 왔습니다. 신임은 무엇이 잘못됐는지 모르겠다고 합니다.',
      alt: [{ when: function (S) { return S.path === 'inv'; }, text: '신입 수사관의 고소인 응대가 서툴렀다는 민원이 왔습니다. 신입은 무엇이 잘못됐는지 모르겠다고 합니다.' },
        { when: function (S) { return S.path === 'riot'; }, text: '신임 대원의 행사장 안내가 서툴렀다는 민원이 왔습니다. 신임은 무엇이 잘못됐는지 모르겠다고 합니다.' },
        { when: FL('haTaught'), text: '신임 순경의 보호조치가 서툴렀다는 민원이 왔습니다. 하 경사가 자기가 신임 때 배운 방식으로 가르쳐 보겠다고 합니다.' }],
      choices: [
        { label: '내가 대신 사과한다', fx: { eval: -3, team: 2, cit: 2 }, lean: 'cit' },
        { label: '신임이 직접 처리하고 옆에서 돕는다', fx: { hp: -3, skill: 1 }, out: [{ p: 0.8, fx: { team: 2 } }, { p: 0.2, fx: { cit: -2 }, news: '민원인이 신임의 말투를 다시 문제 삼았습니다.' }], lean: 'team' },
        { label: '규정대로 경위서를 받는다', fx: { eval: 1, team: -2 }, honest: true, out: [{ p: 0.4, delay: 10, fx: { team: -2 }, news: '신임이 다음 출동에서 머뭇거렸습니다.' }, { p: 0.6, fx: {} }], lean: 'rule' }
      ] },
    { id: 't_move20', year: 20, week: 30, tag: '전보',
      title: '다른 시 경찰서 자리',
      text: '순환인사로 다른 시 경찰서 팀장 자리를 제안받았습니다. 경감 심사에는 경력이 하나 더 붙습니다.',
      choices: [
        { label: '옮긴다', fx: { hp: -5, team: -3 }, flag: 'moved20', note: '경감 심사 확률 +8%p · 3년 뒤 한결경찰서로 돌아옴', lean: 'perf' },
        { label: '남는다', fx: { team: 3, cit: 2 }, lean: 'team' },
        { label: '가족과 상의해 내년으로 미룬다', fx: { hp: 2, eval: -2 }, lean: 'self', when: FAM },
        { label: '생각할 시간을 달라고 해 내년으로 미룬다', fx: { hp: 2, eval: -2 }, lean: 'self', when: ONE }
      ] },
    /* 쓰러짐 두 번 이상일 때만(pack 이 부름) */
    { id: 't_body', year: 99, tag: '건강',
      title: '재검 통지',
      text: '정신건강 종합검진과 건강검진에서 모두 재검 통지를 받았습니다. 의사는 야간 근무를 줄이라고 합니다.',
      choices: [
        { label: '야간을 줄여 달라고 한다', fx: { hp: 10, team: -4 }, flag: 'y_nightCut', lean: 'self' },
        { label: '그대로 근무한다', fx: { team: 2 }, flag: 'hpCap', note: '체력 최대 90', lean: 'team' },
        { label: '과장에게 알리고 보직 조정을 협의한다', fx: { eval: -1 }, out: [{ p: 0.6, fx: { hp: 8, team: -2 }, flag: 'y_nightCut', news: '야간이 없는 보직으로 한 해 옮겼습니다.' }, { p: 0.4, fx: { team: -1 }, news: '보직 조정은 다음 인사 때로 밀렸습니다.' }], lean: 'rule' }
      ] },
    { id: 't_last20', year: 20, week: 42, tag: '심사', cond: function (S) { return S.rank === 'p3'; },
      title: '심사 서류',
      text: '경감 심사승진 서류를 냅니다. 팀 실적 칸을 어떻게 채울지 정해야 합니다.',
      choices: [
        { label: '내 실적을 앞에 적는다', fx: { eval: 4, team: -3 }, lean: 'perf' },
        { label: '팀원 이름을 함께 적는다', fx: { team: 4, eval: -1 }, lean: 'team' },
        { label: '처리한 신고 기록만 그대로 낸다', fx: { hp: -3, eval: 1 }, honest: true, hret: true, flag: 'lastRecord', note: '결말에 한 줄 남음', lean: 'rule' }
      ] },

    /* ===== 경감 지구대장(24년차): 지구대 전체와 바깥에 설명할 책임 ===== */
    { id: 'c_plan', year: 24, week: 2, tag: '구역 계획',
      title: '올해 구역 계획',
      text: '올해 순찰 계획을 정합니다. 신고 많은 상가, 민원 많은 주택가, 통학로 가운데 어디에 순찰차를 더 둘지 정해야 합니다.',
      cond: function (S) { return S.rank === 'p4' && S.path !== 'inv'; },
      choices: [
        { label: '상가 중심', fx: { eval: 2 }, plan: 'shop', note: '코드1 신고 −15% · 가정 다툼 +20%', lean: 'perf' },
        { label: '주택가 중심', fx: { cit: 2 }, plan: 'house', note: '가정 다툼 −20% · 코드1 +15%', lean: 'cit' },
        { label: '통학로 중심', fx: { cit: 3, team: -2 }, plan: 'school', note: '교통 −30% · 야간 주취자 +20%', lean: 'rule' }
      ] },
    { id: 'c_team24', year: 24, week: 2, tag: '팀장',
      title: '마지막 팀 근무표',
      text: '스물네 번째 해입니다. 팀원 넷 가운데 둘이 신임입니다. 올해 근무표 짝을 정해야 합니다.',
      alt: [{ when: function (S) { return S.path === 'inv'; }, text: '스물네 번째 해입니다. 수사팀원 넷 가운데 둘이 새로 왔습니다. 올해 사건을 나눠 맡을 짝을 정해야 합니다.' }],
      cond: function (S) { return !(S.rank === 'p4' && S.path !== 'inv'); },
      choices: [
        { label: '신임과 고참을 짝지운다', fx: { hp: -3, team: 2 }, lean: 'team' },
        { label: '내가 신임 둘을 맡는다', fx: { hp: -6, skill: 2, cit: 1 }, lean: 'cit' },
        { label: '실적이 나는 짝으로 짠다', fx: { eval: 3, team: -3 }, lean: 'perf' }
      ] },
    { id: 'c_media', year: 24, week: 16, tag: '언론',
      title: '지역 신문 기사',
      text: '코드1 신고가 겹친 날 늦은 출동이 지역 신문에 났습니다. 기자가 설명을 요청했습니다.',
      alt: [{ when: function (S) { return S.path === 'inv'; }, text: '보완수사 기한을 넘긴 사건이 지역 신문에 났습니다. 기자가 설명을 요청했습니다.' },
        { when: function (S) { return S.path === 'riot'; }, text: '행사장 경비 중 생긴 혼잡이 지역 신문에 났습니다. 기자가 설명을 요청했습니다.' }],
      choices: [
        { label: '인력 사정을 공개로 설명한다', fx: { cit: 5, eval: -4 }, honest: true, hret: true, flag: 'mediaOpen', note: '결말에 한 줄 남음', lean: 'rule' },
        { label: '담당 팀 책임으로 정리한다', fx: { eval: 2, team: -10 }, lean: 'perf' },
        { label: '내부 개선안만 만든다', fx: { hp: -4, team: 1 }, out: [{ p: 0.5, fx: { cit: -3 }, news: '설명이 없다는 후속 기사가 나왔습니다.' }, { p: 0.5, fx: {} }], lean: 'team' }
      ] },
    { id: 'c_union', year: 24, week: 28, tag: '직장협의회', real: '직장협의회는 직원들이 근무 조건을 두고 기관장과 의견을 나누는 모임입니다. 협의회 의견은 참고하되 결정은 위에서 합니다.',
      title: '근무 체계 개편',
      text: '직장협의회가 위에서 내려온 근무 체계 개편안에 반대 의견을 냈습니다. 개편안은 야간 인원을 늘리고 휴무를 줄입니다.',
      choices: [
        { label: '협의회 의견을 위에 전달한다', fx: { team: 5, eval: -3 }, lean: 'team' },
        { label: '방침대로 시행한다', fx: { eval: 3, team: -5, cit: 1 }, lean: 'perf' },
        { label: '한 팀만 먼저 해 보고 정한다', fx: { hp: -4, team: 1, eval: 1 }, lean: 'rule' }
      ] },
    { id: 'c_next', year: 24, week: 34, tag: '후임',
      title: '다음 팀장',
      text: '내 뒤를 이을 팀장을 추천해 달라는 요청이 왔습니다. 하 경사와 실적이 큰 다른 팀 경사가 있습니다.',
      alt: [{ when: function (S) { return S.path === 'inv'; }, text: '내 뒤를 이을 수사팀장을 추천해 달라는 요청이 왔습니다. 수사 지원을 오래 온 하 경사와 실적이 큰 수사팀 경사가 있습니다.' },
        { when: FL('haCovered'), text: '내 뒤를 이을 팀장을 추천해 달라는 요청이 왔습니다. 하 경사는 신임 때 기록을 내가 대신 고쳐 준 일을 아직 기억합니다.' }],
      choices: [
        { label: '하 경사를 추천한다', fx: { team: 4, eval: -1 }, lean: 'team' },
        { label: '실적이 큰 경사를 추천한다', fx: { eval: 3, team: -2 }, lean: 'perf' },
        { label: '두 사람 기록을 그대로 올린다', fx: { hp: -3, team: 1 }, honest: true, hret: true, out: [{ p: 0.5, fx: { team: -2 }, news: '하 경사가 추천 한 줄을 기대했다며 서운해했습니다.' }, { p: 0.5, fx: {} }], lean: 'rule' }
      ] },
    { id: 'c_last', year: 24, week: 40, tag: '진로',
      title: '정년까지',
      text: '경찰 생활 24년째입니다. 정년까지 남을지, 지금 그만두고 다른 일을 시작할지 정합니다.',
      choices: [
        { label: '정년까지 지금 자리에 남는다', fx: { team: 2, hp: -2 }, lean: 'team' },
        { label: '교육 부서로 옮겨 신임을 가르친다', fx: { skill: 2, cit: -2, eval: 1 }, lean: 'rule' },
        { label: '주민 순찰 모임을 만들어 남는다', fx: { cit: 3, hp: -3, eval: -1 }, lean: 'cit' },
        { label: '그만두고 다른 일을 시작한다', fx: { hp: 4 }, end: 'quit', note: '결말이 사직으로 바뀜 · 정년까지 남은 해를 내려놓음', lean: 'self', when: function (S) { return !!S.flags.jobLook || (S.selfRate || 0) >= 0.45; } }
      ] }
  ];

  /* ---------- 앞 선택이 돌아오는 소식(조건이 맞을 때만, 그해 정한 주에). echo 는 읽기 창으로 보임 ---------- */
  D.EVENTS = [
    { id: 'e_first', year: 1, week: 7, text: '관내 골목 이름을 반쯤 외웠습니다. 단골 신고 집 세 곳은 주소만 들어도 압니다.', fx: { skill: 2 } },
    { id: 'e_carePro', year: 1, week: 30, cond: FL('carePro'), echo: true, text: '정류장에서 보호했던 분의 가족이 지구대에 음료 상자를 두고 갔습니다.', fx: { cit: 2 }, flag: 'thanks' },
    { id: 'e_handMemo', year: 2, week: 6, cond: FL('handMemo'), echo: true, text: '지난해 교대 때 남긴 현장 사진 메모를 다음 팀이 인계 양식으로 쓰기 시작했습니다.', fx: { team: 2 } },
    { id: 'e_sasuAsk', year: 2, week: 4, cond: FL('sasuAsk'), text: '오 경사가 보고서를 쓰다가 이 칸은 어떻게 썼느냐고 먼저 물어 왔습니다.', fx: { team: 2, skill: 1 } },
    { id: 'e_sasuRule', year: 2, week: 4, cond: FL('sasuRule'), echo: true, text: '지난해 자세히 쓴 보호조치 기록이 같은 분의 다음 신고 때 그대로 쓰였습니다.', fx: { cit: 2, skill: 1 } },
    { id: 'e_prankVisit', year: 2, week: 18, cond: FL('prankVisit'), echo: true, text: '밤마다 신고하던 어르신이 복지센터 사람과 함께 지구대에 인사를 왔습니다.', fx: { cit: 3 }, flag: 'thanks' },
    { id: 'e_dvSplit', year: 2, week: 36, cond: FL('dvSplit'), text: '분리 조치를 했던 집에서는 그 뒤로 신고가 없었습니다.', fx: { cit: 1 } },
    { id: 'e_dvLink', year: 2, week: 36, cond: FL('dvLink'), echo: true, text: '상담 기관에서 안내받고 연락했다는 회신이 왔습니다. 같은 집 신고가 줄었습니다.', fx: { cit: 2 } },
    { id: 'e_breakGo', year: 2, week: 44, cond: FL('breakGo'), text: '비번 날 수색에 나왔던 일을 팀원들이 회식 자리에서 이야기했습니다.', fx: { team: 2 } },
    { id: 'e_elderStay', year: 4, week: 6, cond: FL('elderStay'), echo: true, text: '재작년 밤새 찾았던 어르신의 가족이 감사 편지를 보냈습니다. 게시판에 붙었습니다.', fx: { cit: 3 }, flag: 'thanks' },
    { id: 'e_yoonQuit', year: 4, week: 8, cond: FL('yoonQuit'), text: '그만둔 윤에게서 새 일터 사진이 왔습니다. 3팀은 아직 한 자리가 비어 있습니다.', fx: { team: -1 } },
    { id: 'e_yoonHelped', year: 4, week: 9, cond: FL('yoonHelped'), echo: true, text: '사직 준비를 도왔던 윤이 새 일터에서 첫 월급을 받았다며 지구대에 간식을 보냈습니다.', fx: { team: 2, hp: 2 } },
    { id: 'e_yoonStay', year: 4, week: 8, cond: FL('yoonStay'), echo: true, text: '남기로 한 윤 경장이 내 야간 근무 하루를 대신 서 주었습니다.', fx: { hp: 4, team: 1 } },
    { id: 'e_quotaEasy', year: 6, week: 4, cond: FL('quotaEasy'), text: '재작년 쉬운 단속으로 채운 실적이 상가 민원 글에 다시 언급되었습니다.', fx: { cit: -2 } },
    { id: 'e_teenLink', year: 6, week: 6, cond: FL('teenLink'), echo: true, text: '재작년 학교전담경찰관에게 연계한 학생이 졸업했다는 소식을 들었습니다.', fx: { cit: 2, team: 1 } },
    { id: 'e_parental', year: 6, week: 4, cond: FL('parental'), text: '육아휴직에서 돌아온 해에 미뤘던 승진 교육을 마저 들었습니다.', fx: { edu: 1 } },
    { id: 'e_careLeave', year: 6, week: 4, cond: FL('careLeave'), text: '수술 뒤 회복한 부모님이 팀원들에게 떡을 보내셨습니다.', fx: { team: 2 } },
    { id: 'e_floorMeet', year: 9, week: 4, cond: FL('floorMeet'), echo: true, text: '3년 전 만남을 주선한 두 집은 그 뒤로 서로 신고하지 않았습니다. 관리사무소가 방법을 물어 왔습니다.', fx: { cit: 3 } },
    { id: 'e_jobLook', year: 9, week: 10, cond: FL('jobLook'), text: '이력서를 냈던 곳에서 아직 채용 계획이 있다는 메일이 왔습니다.', fx: { hp: 1 } },
    { id: 'e_haCovered', year: 12, week: 4, cond: FL('haCovered'), text: '하 경장이 이제는 기록을 꼼꼼히 쓴다고 하면서도 그때 일은 꺼내지 않습니다.', fx: { team: 1 } },
    { id: 'e_haTaught', year: 12, week: 4, cond: FL('haTaught'), echo: true, text: '하 경장이 신임에게 보호조치 기록을 가르치는 것을 봤습니다. 내가 했던 말을 그대로 씁니다.', fx: { team: 3 } },
    { id: 'e_otForm', year: 12, week: 8, cond: FL('otForm'), echo: true, text: '3년 전 근무표에 넣은 사전 명령 칸이 지구대 공통 양식이 되었습니다.', fx: { eval: 3 } },
    { id: 'e_rookieTold', year: 12, week: 8, cond: FL('rookieTold'), text: '3년 전 신임이 아직도 애매한 건은 전화로 묻습니다.', fx: { hp: -2, team: 1 } },
    { id: 'e_moved9', year: 12, week: 6, cond: FL('moved9'), text: '다른 경찰서에서 2년을 보내고 누리지구대로 돌아왔습니다. 그사이 바뀐 골목을 다시 걸어 보았습니다.', fx: { cit: 3 } },
    { id: 'e_mentorRule', year: 12, week: 10, cond: FL('mentorRule'), echo: true, text: '3년 전 규정 조항을 같이 찾아본 신임이 그 조항을 정리한 메모를 팀 공용 폴더에 올렸습니다.', fx: { team: 2, skill: 1 } },
    { id: 'e_nearParent', year: 16, week: 4, cond: FL('nearParent'), text: '부모님 댁 가까운 경찰서에서 2년을 보내고 돌아왔습니다. 그사이 부모님은 다시 혼자 지내실 수 있게 되었습니다.', fx: { hp: 2 } },
    { id: 'e_schoolGo', year: 16, week: 4, cond: FL('schoolGo'), text: '아이가 학교 진로 발표에서 경찰관 이야기를 했다고 들었습니다.', fx: { hp: 2 } },
    { id: 'e_shiftVote', year: 20, week: 4, cond: FL('shiftVote'), echo: true, text: '4년 전 팀원 의견을 모아 올린 교대 체계안이 다른 지구대 회의 자료로 쓰였습니다.', fx: { eval: 2, team: 1 } },
    { id: 'e_pushHard', year: 20, week: 6, cond: FL('pushLeave'), text: '4년 전 실적을 몰아붙인 해에 팀을 떠난 팀원이 다른 지구대에서 팀장이 되었습니다.', fx: { team: -2 } },
    { id: 'e_teamDrill', year: 20, week: 6, cond: FL('teamDrill'), echo: true, text: '4년 전 잡은 대응 교육 뒤로 팀원이 현장에서 다친 일이 없었습니다.', fx: { team: 3 } },
    { id: 'e_gradeMerit', year: 24, week: 6, cond: FL('gradeMerit'), text: '4년 전 수를 받지 못한 팀원이 다른 팀으로 옮겼습니다.', fx: { team: -2 } },
    { id: 'e_gradeTurn', year: 24, week: 6, cond: FL('gradeTurn'), echo: true, text: '4년 전 수를 받았던 팀원이 그때 설명해 준 기준으로 신임을 평가하겠다고 합니다.', fx: { team: 2, eval: 1 } },
    { id: 'e_moved20', year: 24, week: 8, cond: FL('moved20'), text: '다른 시에서 세 해를 일하고 한결경찰서로 돌아왔습니다. 그곳 팀장들이 공조 요청을 먼저 받아 줍니다.', fx: { eval: 2 } },
    { id: 'e_oldCase', year: 16, week: 8, cond: FL('oldCase'), echo: true, text: '4년 전 붙잡았던 오래된 사기 사건의 피해자가 배상 판결을 받았다는 연락이 왔습니다.', fx: { cit: 3 } },
    { id: 'e_riotStay', year: 16, week: 8, cond: FL('riotStay'), echo: true, text: '4년 전 남기로 한 뒤 기동대 팀장이 되었습니다. 제대원 절반이 그때부터 같이 선 사람들입니다.', fx: { team: 3 } },
    { id: 'e_babyInside', year: 6, week: 8, cond: FL('babyInside'), text: '내근하던 해에 아이가 걷기 시작했습니다. 저녁마다 본 것이 사진첩에 남았습니다.', fx: { hp: 3 } }
  ];

  /* ---------- 6년차 갈림길(7월) ---------- */
  D.FORK = {
    year: 6, week: 18,
    paths: [
      { id: 'inv', name: '수사 길', icon: 'book',
        gain: '한결경찰서 수사팀으로 갑니다. 사건을 끝까지 맡습니다.',
        eff: '판단력 쌓임 +25%, 사건을 해결하면 시민 신뢰가 크게 오름',
        risk: '사건 기록이 쌓이고 보완수사 기한에 쫓깁니다.',
        need: { text: '수사경과 선발시험 합격' },
        mod: { skillRate: 1.25 },
        events: [],
        ending: '6년차부터 수사 부서에서 사건 기록을 맡았습니다.' },
      { id: 'local', name: '지역 길', icon: 'room',
        gain: '누리지구대에 남습니다. 근무가 규칙적이고 동네를 압니다.',
        eff: '시민 신뢰·팀 신뢰가 15% 더 오름',
        risk: '같은 신고가 반복되고, 체력 회복이 20주에 3 줄어듭니다.',
        need: null,
        mod: { gainMul: { cit: 1.15, team: 1.15 }, regen: -0.15 },
        events: [],
        ending: '6년차부터 같은 지구대에서 순찰팀을 지켰습니다.' },
      { id: 'riot', name: '기동 길', icon: 'flag',
        gain: '한결기동대로 갑니다. 팀이 단단하고 몸이 단련됩니다.',
        eff: '팀 신뢰 20% 더 오름, 체력 회복이 4주에 1 늘어남',
        risk: '대기가 길고 비상근무가 잦습니다.',
        need: { text: '체력 70', hp: 70 },
        mod: { gainMul: { team: 1.2 }, regen: 0.25 },
        events: [],
        ending: '6년차부터 기동대에서 경비 근무를 섰습니다.' }
    ]
  };
  /* 길마다 오는 딜레마(cond 는 pack 이 길 검사와 함께 붙임) */
  D.PATH_DLG = [
    /* 수사 길 */
    { id: 'i_easy', path: 'inv', year: 12, week: 6, tag: '사건',
      title: '쉬운 셋, 오래된 하나',
      text: '책상에 사건 기록이 쌓였습니다. 이번 주 안에 끝낼 수 있는 사건이 셋, 2년째 진척이 없는 사기 사건이 하나입니다.',
      choices: [
        { label: '쉬운 사건 셋을 끝낸다', fx: { eval: 4, cases: 3, cit: -4, hp: -3 }, lean: 'perf' },
        { label: '오래된 사건을 붙잡는다', fx: { hp: -6, eval: -4 }, out: [{ p: 0.5, fx: { cit: 8, cases: 1 }, flag: 'oldCase', news: '2년 된 사기 사건의 돈 흐름을 찾았습니다.' }, { p: 0.5, fx: { cit: -1 }, news: '이번에도 단서가 끊겼습니다.' }], lean: 'cit' },
        { label: '팀 회의에 오래된 사건을 올린다', fx: { team: 2, hp: -3 }, out: [{ p: 0.3, fx: { cit: 5, cases: 1 }, flag: 'oldCase', news: '팀원이 비슷한 사건 기록을 찾아 왔습니다.' }, { p: 0.7, fx: {} }], lean: 'team' }
      ] },
    { id: 'i_supp', path: 'inv', year: 12, week: 16, tag: '보완수사',
      title: '기한과 새 고소',
      text: '검사의 보완수사 요구 기한이 다가오는데 새 고소 사건이 배당되었습니다. 고소인은 매일 전화합니다.',
      choices: [
        { label: '보완수사부터 끝낸다', fx: { eval: 2, cit: -3, hp: -3 }, honest: true, hret: true, flag: 'y_suppFirst', note: '올해 남은 기간 사건 기록 일 −10%', lean: 'rule' },
        { label: '새 사건부터 본다', fx: { cit: 2 }, out: [{ p: 0.25, fx: { eval: -8 }, news: '보완수사 기한을 넘겼습니다.' }, { p: 0.75, fx: {} }], lean: 'cit' },
        { label: '둘 다 밤에 나눠 한다', fx: { hp: -8, eval: 1, cit: 1 }, lean: 'perf' }
      ] },
    { id: 'i_send', path: 'inv', year: 12, week: 26, tag: '송치',
      title: '엇갈린 진술',
      text: '진술과 증거가 엇갈리는 사건입니다. 기한 안에 송치할지 불송치할지 정해야 합니다.',
      choices: [
        { label: '송치한다', fx: { cases: 1, eval: 1 }, out: [{ p: 0.3, fx: { eval: -3 }, spawn: ['case'], news: '보완 요구로 사건이 돌아왔습니다.' }, { p: 0.7, fx: {} }], lean: 'perf' },
        { label: '불송치한다', fx: { cases: 1, hp: 1 }, out: [{ p: 0.3, fx: { cit: -4 }, spawn: ['case'], news: '고소인이 이의 신청을 냈습니다.' }, { p: 0.7, fx: {} }], lean: 'self' },
        { label: '추가 조사를 한다', fx: { hp: -6, skill: 2, cit: 1 }, lean: 'rule' }
      ] },
    { id: 'i_stat', path: 'inv', year: 12, week: 30, tag: '통계',
      title: '주간 통계',
      text: '팀장이 이번 주 처리 건수가 모자란다며 사건을 쪼개 따로 처리한 것으로 올리자고 합니다.',
      choices: [
        { label: '사건을 쪼개 올린다', fx: { eval: 4, cases: 2 }, cover: { id: 'stat', what: '사건 처리 건수를 부풀린', p: 0.45, eval: -10 }, lean: 'perf' },
        { label: '하나로 올린다', fx: { eval: -2, team: -2 }, honest: true, lean: 'rule' },
        { label: '이번 주 밤을 새워 건수를 채운다', fx: { hp: -8, cases: 2 }, lean: 'team' }
      ] },
    { id: 'i_leave', path: 'inv', year: 12, week: 38, tag: '수사 부서',
      title: '떠나는 사람들',
      text: '수사 부서를 떠나는 사람이 늘었습니다. 옆자리 둘이 지구대로 돌아갔고 그 사건이 내게 왔습니다.',
      choices: [
        { label: '남는다', fx: { skill: 3, hp: -3 }, flag: 'y_invStay', note: '올해 남은 기간 8주에 회복 −1', lean: 'rule' },
        { label: '지구대로 돌아간다', fx: { hp: 10, eval: -3 }, toPath: 'local', note: '길이 지역 길로 바뀜', lean: 'self' },
        { label: '남는 대신 사건 재배당을 요구한다', fx: { team: -3, hp: 2 }, lean: 'team' }
      ] },
    /* 지역 길 */
    { id: 'l_pair', path: 'local', year: 12, week: 8, tag: '근무표',
      title: '신임 둘',
      text: '근무표를 짜는데 신임 둘이 들어왔습니다. 고참은 셋이고 순찰차는 두 대입니다.',
      choices: [
        { label: '신임과 고참을 짝짓는다', fx: { hp: -3, team: 2 }, lean: 'team' },
        { label: '신임끼리 한 차에 태운다', fx: { skill: 1 }, out: [{ p: 0.3, fx: { eval: -4 }, spawn: ['paper'], news: '신임 둘이 현장에서 인계를 빠뜨렸습니다.' }, { p: 0.7, fx: { team: 2 }, news: '신임 둘이 서로 묻고 답하며 빨리 익혔습니다.' }], lean: 'perf' },
        { label: '내가 신임 둘을 번갈아 데리고 탄다', fx: { hp: -6, cit: 2 }, lean: 'cit' }
      ] },
    { id: 'l_shop', path: 'local', year: 12, week: 20, tag: '상인회',
      title: '상가 순찰 요청',
      text: '상가 번영회가 자기 거리 순찰을 늘려 달라고 합니다. 박 사장이 직접 지구대에 찾아왔습니다.',
      choices: [
        { label: '상가 순찰을 늘린다', fx: { cit: 3 }, flag: 'y_shop', note: '올해 남은 기간 가정 다툼 신고 +15%', lean: 'cit' },
        { label: '구역 순찰 횟수는 그대로 둔다', fx: { cit: -3, eval: 1 }, lean: 'rule' },
        { label: '주민 간담회를 열어 요청을 함께 듣는다', fx: { hp: -3, cit: 2, eval: 1 }, lean: 'team' }
      ] },
    { id: 'l_tired', path: 'local', year: 12, week: 34, tag: '팀원',
      title: '지친 둘',
      text: '같은 야간이 반복되어 팀원 둘이 지쳤습니다. 한 명은 전보 희망서를 써 두었다고 합니다.',
      choices: [
        { label: '내 휴무를 반납해 바꿔 준다', fx: { team: 5, hp: -6 }, lean: 'team' },
        { label: '과장에게 인원을 요청한다', fx: { eval: -1 }, out: [{ p: 0.4, fx: { team: 3 }, flag: 'y_staffUp', news: '다음 달 한 명이 충원되었습니다.' }, { p: 0.6, fx: { team: -1 }, news: '인원 요청은 다음 인사 때로 밀렸습니다.' }], honest: true, hret: true, note: '40%: 올해 남은 기간 신고 −10%', lean: 'rule' },
        { label: '그대로 간다', fx: { hp: 1 }, out: [{ p: 0.3, fx: { team: -5 }, news: '전보 희망서가 접수되었습니다.' }, { p: 0.7, fx: {} }], lean: 'perf' }
      ] },
    { id: 'l_old', path: 'local', year: 12, week: 42, tag: '동네',
      title: '12년 단골 신고 집',
      text: '처음 신고를 받았던 집 가운데 한 곳에서 또 연락이 왔습니다. 그 집 사정은 팀에서 내가 가장 잘 압니다.',
      alt: [{ when: FL('moved9'), title: '돌아와 받은 연락', text: '다른 경찰서에서 2년을 보내고 돌아온 해입니다. 처음 신고를 받았던 집 가운데 한 곳에서 또 연락이 왔습니다. 그 집 사정은 팀에서 내가 가장 잘 압니다.' }],
      choices: [
        { label: '비번이지만 내가 간다', fx: { hp: -5, cit: 4 }, lean: 'cit' },
        { label: '당번 팀에 사정을 적어 넘긴다', fx: { team: 2, hp: -1 }, lean: 'team' },
        { label: '구청 사례 관리로 넘긴다', fx: { eval: 2, cit: -2 }, honest: true, hret: true, flag: 'y_oldLink', note: '올해 남은 기간 가정 다툼 신고 −15%', lean: 'rule' }
      ] },
    /* 기동 길 */
    { id: 'r_bus', path: 'riot', year: 12, week: 10, tag: '대기',
      title: '열두 시간째 버스',
      text: '버스 안에서 열두 시간째 대기 중입니다. 투입 지시가 언제 올지 모릅니다. 팀원들이 교대로 쉬게 해 달라고 합니다.',
      choices: [
        { label: '번갈아 쉬게 한다', fx: { team: 4 }, out: [{ p: 0.3, fx: { eval: -3 }, news: '급히 투입 지시가 와서 인원이 모자랐습니다.' }, { p: 0.7, fx: {} }], lean: 'team' },
        { label: '전원 대기를 유지한다', fx: { eval: 3, team: -4, hp: -4 }, lean: 'perf' },
        { label: '내가 깨어 있고 팀원을 재운다', fx: { hp: -7, team: 3 }, lean: 'cit' }
      ] },
    { id: 'r_line', path: 'riot', year: 12, week: 22, tag: '집회',
      title: '거친 항의',
      text: '집회 현장 앞줄에서 몇 사람이 거칠게 항의합니다. 뒤쪽 사람들은 그대로 행진을 이어 가려 합니다.',
      choices: [
        { label: '한 걸음 물러나 거리를 둔다', fx: { cit: 2 }, out: [{ p: 0.3, fx: { eval: -4 }, news: '대열이 흐트러져 행진 시간이 늘었습니다.' }, { p: 0.7, fx: {} }], lean: 'cit' },
        { label: '경고 방송을 요청한다', fx: { cit: -2, eval: 1 }, honest: true, lean: 'rule' },
        { label: '지휘 지시를 기다린다', fx: { hp: -3, team: 1 }, lean: 'team' }
      ] },
    { id: 'r_cut', path: 'riot', year: 12, week: 36, tag: '재배치',
      title: '줄어드는 기동대',
      text: '기동대 인원을 줄여 수사 부서로 옮기라는 제안이 왔습니다. 남으면 다음 해 경비 근무가 더 늘어납니다.',
      choices: [
        { label: '수사 부서로 옮긴다', fx: { hp: -3, skill: 2 }, toPath: 'inv', note: '길이 수사 길로 바뀜', lean: 'perf' },
        { label: '남는다', fx: { team: 3, hp: -2 }, flag: 'riotStay', lean: 'team' },
        { label: '지구대로 돌아간다', fx: { hp: 4, team: -2 }, toPath: 'local', note: '길이 지역 길로 바뀜', lean: 'self' }
      ] },
    { id: 'r_crowd', path: 'riot', year: 12, week: 44, tag: '연말',
      title: '연말 경비 순번',
      text: '연말 행사 경비 순번표가 나왔습니다. 우리 제대가 연말 사흘을 모두 맡았습니다.',
      choices: [
        { label: '그대로 받는다', fx: { eval: 3, hp: -4, team: -1 }, lean: 'perf' },
        { label: '하루는 다른 제대와 나누자고 한다', fx: { team: 3, eval: -2 }, lean: 'team' },
        { label: '사흘을 받고 팀원 쉬는 날은 내가 메운다', fx: { hp: -6, team: 2, eval: 1 }, lean: 'cit' }
      ] },
    /* 6년차 갈림길 뒤 첫 창 */
    { id: 'i_first', path: 'inv', year: 6, week: 28, tag: '수사팀',
      title: '넘겨받은 열두 건',
      text: '수사팀 첫 달입니다. 선배가 넘겨준 사건 열두 건 가운데 고소인이 매일 전화하는 사건과 보완수사 기한이 먼저 오는 사건이 있습니다.',
      choices: [
        { label: '기한이 먼저인 사건부터', fx: { eval: 2, cit: -2, hp: -2 }, lean: 'rule' },
        { label: '전화하는 고소인 사건부터', fx: { cit: 3, hp: -2 }, out: [{ p: 0.3, fx: { eval: -5 }, news: '다른 사건의 보완수사 기한을 하루 넘겼습니다.' }, { p: 0.7, fx: {} }], lean: 'cit' },
        { label: '선배에게 순서를 묻는다', fx: { team: 2, skill: 1, eval: -1 }, lean: 'team' }
      ] },
    { id: 'l_first', path: 'local', year: 6, week: 28, tag: '순찰팀',
      title: '신임 둘의 짝',
      text: '같이 들어온 동기들이 대부분 다른 부서로 갔습니다. 팀장이 새로 온 신임 둘의 순찰 짝을 맡아 달라고 합니다.',
      choices: [
        { label: '둘 다 맡는다', fx: { team: 3, hp: -6, skill: 1 }, lean: 'team' },
        { label: '사양하고 내 근무에 집중한다', fx: { eval: 2, team: -3 }, lean: 'perf' },
        { label: '신임 교육을 지구대 교육 일정으로 잡아 달라고 한다', fx: { hp: -2, team: -1, edu: 1 }, spawn: ['train'], note: '교육·훈련 일 하나 생김', lean: 'rule' }
      ] },
    { id: 'r_first', path: 'riot', year: 6, week: 28, tag: '기동대',
      title: '첫 여름 대기',
      text: '기동대 첫 여름입니다. 버스 밖 대기 중 팀원 한 명이 어지럽다고 합니다. 투입 지시가 곧 온다는 무전이 들어왔습니다.',
      choices: [
        { label: '쉬게 하고 내가 자리를 메운다', fx: { hp: -6, team: 3 }, lean: 'team' },
        { label: '보고하고 교대 인원을 요청한다', fx: { eval: -1 }, out: [{ p: 0.6, fx: { team: 2 }, news: '옆 제대에서 한 명이 왔습니다.' }, { p: 0.4, fx: { eval: -2 }, news: '교대 인원 없이 투입되었습니다.' }], honest: true, hret: true, lean: 'rule' },
        { label: '조금만 버티자고 한다', fx: { eval: 2, team: -4 }, out: [{ p: 0.25, fx: { team: -3, hp: -3 }, news: '그 팀원이 투입 뒤 병원에 다녀왔습니다.' }, { p: 0.75, fx: {} }], lean: 'perf' }
      ] },
    /* 16~20년차 길마다 하나씩 */
    { id: 'i_team16', path: 'inv', year: 16, week: 26, tag: '수사팀',
      title: '팀원의 사건 수',
      text: '수사팀장으로 사건을 배당합니다. 팀원 한 명은 이미 마흔 건을 들고 있고, 신임은 열 건입니다.',
      choices: [
        { label: '신임에게 더 준다', fx: { team: 2 }, out: [{ p: 0.35, fx: { eval: -4 }, spawn: ['case'], news: '신임이 맡은 사건 하나가 보완 요구로 돌아왔습니다.' }, { p: 0.65, fx: {} }], lean: 'team' },
        { label: '내가 몇 건을 맡는다', fx: { hp: -7, cases: 3 }, lean: 'cit' },
        { label: '처리 순서를 정해 그대로 둔다', fx: { eval: 2, team: -3 }, lean: 'perf' }
      ] },
    { id: 'l_team16', path: 'local', year: 16, week: 26, tag: '순찰팀',
      title: '순찰차 두 대',
      text: '팀장으로 순찰차 두 대의 구역을 정합니다. 상가 쪽 신고가 늘었고 외곽 주민은 순찰이 줄었다고 합니다.',
      choices: [
        { label: '한 대를 상가에 고정한다', fx: { eval: 2, cit: -2 }, lean: 'perf' },
        { label: '외곽을 먼저 돈다', fx: { cit: 3, eval: -2 }, lean: 'cit' },
        { label: '주마다 바꾸고 팀원 의견을 듣는다', fx: { team: 3, hp: -3 }, lean: 'team' }
      ] },
    { id: 'r_team16', path: 'riot', year: 16, week: 26, tag: '기동대',
      title: '보호 장비',
      text: '팀원들이 보호 장비가 낡았다고 합니다. 새 장비 신청은 다음 해 예산으로 밀렸습니다.',
      choices: [
        { label: '다른 제대 장비를 빌린다', fx: { team: 2, eval: -1 }, lean: 'team' },
        { label: '예산을 기다린다', fx: { team: -3, eval: 1 }, lean: 'perf' },
        { label: '점검표를 만들어 위로 올린다', fx: { hp: -4, eval: 2 }, honest: true, hret: true, out: [{ p: 0.5, delay: 10, fx: { team: 3 }, news: '올린 점검표 덕에 다음 해 장비 예산이 먼저 잡혔습니다.' }, { p: 0.5, fx: {} }], lean: 'rule' }
      ] }
  ];

  /* ---------- 다시 온 신고 ---------- */
  D.RECALL = {
    places: {
      c1: ['상가 2층', '놀이터 앞', '한결교 아래', '골목 끝 원룸'],
      drunk: ['한결시장 입구', '정류장 벤치', '편의점 앞', '지하도 계단'],
      home: ['누리아파트 5동', '누리아파트 2동', '한결빌라 3층', '골목 끝 단독주택'],
      desk: ['지구대 앞 상가'],
      re: []
    },
    title: '{place} 다시',
    /* 같은 곳 세 번째(한 해 두 번까지) */
    same: {
      head: '같은 곳, 세 번째',
      /* 한 판에서 순서대로 한 번씩만 쓴다(다 쓰면 이 창은 더 오지 않음) */
      home: [
        '{place}에서 세 번째 신고가 왔습니다. 지난 두 번 모두 현장에서 마쳤습니다.',
        '{place}에서 또 다툼 신고입니다. 이웃이 이번이 몇 번째냐고 묻습니다.',
        '{place} 신고 이력이 화면에 세 줄 떴습니다. 이번에도 신고한 사람은 괜찮다고 합니다.',
        '{place}에서 다시 연락이 왔습니다. 관리사무소가 이 집 일로 지구대에 문의를 남겼습니다.',
        '{place}에서 같은 다툼 신고가 이어집니다. 이번에는 아래층 주민이 신고했습니다.',
        '{place} 일로 세 번째 출동입니다. 지난 출동 기록에 같은 이름이 두 번 적혀 있습니다.'
      ],
      drunk: [
        '{place}에서 같은 분을 세 번째 보호합니다. 가족 연락처는 이번에도 꺼져 있습니다.',
        '{place}에서 또 같은 분입니다. 상인들이 이번에는 어떻게 할 거냐고 묻습니다.',
        '같은 분이 {place}에서 또 잠들었습니다. 팀원들이 이분 이름을 다 압니다.',
        '{place}에서 세 번째 보호조치입니다. 이번엔 지갑도 잃어버렸다고 합니다.',
        '{place} 신고가 또 같은 분입니다. 보호조치 기록철에 이 이름이 세 장 있습니다.',
        '{place}에서 같은 분을 다시 만났습니다. 오늘은 말이 잘 통하지 않습니다.'
      ],
      lead: [
        '팀원이 {place}에서 세 번째 출동했습니다. 무전으로 판단을 묻습니다.',
        '{place} 출동 기록이 결재판에 세 장 쌓였습니다. 팀원이 이번에는 어떻게 할지 묻습니다.',
        '{place} 일로 팀원 둘의 의견이 갈렸습니다. 팀장 판단을 기다립니다.',
        '상황실이 {place} 반복 신고를 따로 짚었습니다. 팀원이 처리 방향을 묻습니다.'
      ],
      choices: {
        home: [
          { label: '신고 이력을 모아 상급 부서에 넘긴다', fx: { hp: -3, eval: 2 }, spawn: 'paper', stop: 0.8, honest: true, lean: 'rule' },
          { label: '순찰 경로에 이 집을 넣는다', fx: { team: -2, cit: 3, hp: -2 }, stop: 0.6, lean: 'cit' },
          { label: '이번에도 현장에서 마친다', fx: { hp: -1 }, again: 0.45, lean: 'self' }
        ],
        drunk: [
          { label: '구청 복지 담당에 연계한다', fx: { hp: -4, cit: 2 }, stop: 0.6, honest: true, lean: 'rule' },
          { label: '지구대에서 보호하고 귀가시킨다', fx: { hp: -6, cit: 3, team: -1 }, again: 0.3, lean: 'cit' },
          { label: '귀가만 시킨다', fx: { hp: -1 }, again: 0.5, risk: { p: 0.2, eval: -8 }, lean: 'self' }
        ]
      },
      riskNews: '귀가시킨 분이 길에서 넘어졌다는 연락이 왔습니다.'
    }
  };

  /* ---------- 「동시 신고」 창 ----------
     손에 남은 신고 둘을 실제 카드에서 고른다. {a} {b} 는 카드 제목. 단계(tier)마다 글과 갈래가 바뀐다 */
  D.DUAL = {
    head: ['동시 신고', '동시 신고', '동시 신고', '순찰차 배치', '지원 순찰차'],
    /* 단계마다 네 가지 글을 한 판에 한 번씩 순서대로 쓴다(다 쓰면 그 단계에서는 이 창이 더 오지 않음) */
    text: [
      ['「{a}」{와} 「{b}」 신고가 같이 떨어졌습니다. 사수 오 경사와 순찰차 한 대입니다.',
        '야간 순찰 중 「{a}」{와} 「{b}」 신고가 연달아 들어왔습니다. 오 경사가 어디부터 갈지 나에게 묻습니다.',
        '교대 한 시간 전, 「{a}」{와} 「{b}」 신고가 동시에 떨어졌습니다. 다른 순찰차는 모두 현장에 있습니다.',
        '「{a}」 현장으로 가는 길에 「{b}」 신고가 무전으로 들어왔습니다. 오 경사가 운전대를 잡고 기다립니다.'],
      ['「{a}」{와} 「{b}」 신고가 같이 떨어졌습니다. 옆 팀 순찰차는 다른 현장에 있습니다.',
        '이번엔 내가 운전석입니다. 「{a}」{와} 「{b}」 신고가 1분 차이로 들어왔습니다.',
        '비가 오는 밤, 「{a}」{와} 「{b}」 신고가 겹쳤습니다. 같이 탄 동료는 이번 달 전입한 순경입니다.',
        '「{a}」 현장을 정리하는데 「{b}」 신고가 들어왔습니다. 지구대에 남은 순찰차가 없습니다.'],
      ['「{a}」{와} 「{b}」 신고가 같이 떨어졌습니다. 오늘 같이 탄 사람은 신임 하 순경입니다.',
        '「{a}」{와} 「{b}」 신고가 겹쳤습니다. 하 순경이 한 곳은 혼자 가 보겠다고 합니다.',
        '새벽 세 시, 「{a}」{와} 「{b}」 신고가 연달아 들어왔습니다. 팀원 둘은 보호조치로 지구대에 묶여 있습니다.',
        '「{a}」{와} 「{b}」 신고가 같이 왔습니다. 선임인 내가 순서를 정해야 합니다.'],
      ['「{a}」{와} 「{b}」 신고가 겹쳤습니다. 순찰차 두 대를 어디로 보낼지 정해야 합니다.',
        '근무 교대 직후 「{a}」{와} 「{b}」 신고가 들어왔습니다. 한 대는 아직 정비 중입니다.',
        '「{a}」{와} 「{b}」 신고가 겹쳤습니다. 팀원 하나가 병가라 이번 주는 넷이 돕니다.',
        '「{a}」{와} 「{b}」 신고가 겹쳤습니다. 순찰차 두 대가 모두 다른 골목에 있습니다.'],
      ['관내에서 「{a}」{와} 「{b}」 신고가 겹쳤고 순찰차 둘이 이미 묶였습니다.',
        '「{a}」{와} 「{b}」 신고가 겹쳤습니다. 상황실이 지구대장 판단을 묻습니다.',
        '「{a}」 신고에 두 팀이 나가 있는데 「{b}」 신고가 들어왔습니다.',
        '「{a}」{와} 「{b}」 신고가 같이 왔습니다. 남은 인원은 내근 둘입니다.']
    ],
    first: '「{a}」부터 간다', second: '「{b}」부터 간다',
    split: ['사수와 나눠 둘 다 짧게', '둘 다 짧게 마친다', '둘 다 짧게 마친다', '두 대를 나눠 보낸다', '두 팀에 하나씩 맡긴다'],
    help: '옆 팀에 지원을 요청한다', junior: '하 순경을 한 곳에 보낸다', me: '내가 직접 한 곳에 간다', near: '옆 지구대에 공조를 요청한다',
    inv: { head: '오늘 붙잡을 사건', text: ['「{a}」{와} 「{b}」 가운데 오늘 하나를 붙잡아야 합니다. 둘 다 고소인이 기다립니다.', '「{a}」 기한과 「{b}」 기한이 같은 주에 걸렸습니다.', '「{a}」 고소인과 「{b}」 고소인이 오늘 둘 다 사무실에 왔습니다.', '「{a}」 증거 분석 결과와 「{b}」 보완 요구서가 같은 날 왔습니다.'], split: '둘 다 조서만 받고 미룬다', first: '「{a}」 고소인부터 만난다', second: '「{b}」 기한부터 맞춘다' },
    riot: { head: '교대', text: ['대기 열 시간째입니다. 「{a}」{와} 「{b}」 근무가 겹쳤고 팀원 둘이 쉬어야 합니다.', '「{a}」{를} 마치고 바로 「{b}」 투입 지시가 왔습니다. 팀원 몇이 식사를 못 했습니다.', '「{a}」{와} 「{b}」 근무가 같은 날입니다. 제대 인원이 여덟 명 모자랍니다.', '버스 안 대기 중 「{a}」{와} 「{b}」 지시가 차례로 바뀌었습니다. 팀원들이 교대로 쉬자고 합니다.'], rest: '반씩 교대로 쉬게 한다', hold: '전원 대기를 유지한다', self: '내가 남고 팀원을 쉬게 한다' },
    late: '「{b}」 현장에 늦게 도착했다는 말을 들었습니다.',
    junMiss: '하 순경이 혼자 간 현장에서 인계 기록 하나를 빠뜨렸습니다.',
    order: '코드1을 뒤로 미룸'
  };

  /* ---------- 선택 성향(결말 칭호 앞말) ---------- */
  D.LEAN = {
    rule: { name: '원칙', pre: '기록을 남긴', line: '어려운 자리에서 규정과 기록을 먼저 골랐습니다.' },
    cit: { name: '현장', pre: '현장에 끝까지 남은', line: '어려운 자리에서 신고한 사람 곁에 오래 머물렀습니다.' },
    team: { name: '동료', pre: '동료를 먼저 챙긴', line: '어려운 자리에서 팀원과 동료를 먼저 챙겼습니다.' },
    perf: { name: '실적', pre: '실적을 쌓은', line: '어려운 자리에서 실적과 평정을 먼저 골랐습니다.' },
    self: { name: '내 삶', pre: '자기 삶을 지킨', line: '어려운 자리에서 내 몸과 생활을 먼저 챙겼습니다.' }
  };

  /* ---------- 바닥에 닿으면 오는 면담(한 해에 한 번씩) ----------
     texts[단계] 에서 아직 안 쓴 글부터 */
  D.LOW = [
    { res: 'cit', below: 25, title: '민원 면담',
      texts: [
        ['과장이 이번 달 민원 글 셋을 펼쳐 놓고 3팀 이름이 나온 줄을 짚습니다.', '주민센터에서 순찰이 줄었다는 주민 의견을 지구대로 보냈습니다.'],
        ['과장이 같은 동에서 들어온 민원 넷을 묶어 회의 뒤 남으라고 합니다.', '상인회가 지구대에 순찰을 늘려 달라는 글을 보냈습니다.'],
        ['과장이 선임으로서 팀 민원을 설명해 보라고 합니다.', '주민 간담회에서 내 이름이 두 번 나왔습니다.'],
        ['서장이 팀 민원 통계를 직접 물어 왔습니다.', '지역 신문에 순찰차를 보기 어렵다는 독자 글이 실렸습니다.'],
        ['서장이 지구대 민원 추이를 두고 따로 시간을 잡았습니다.', '구의회 질의 자료에 누리지구대 민원이 들어갔습니다.']],
      choices: [{ label: '민원 집을 하나씩 다시 찾아간다', fx: { hp: -8, cit: 14 } }, { label: '답변서를 쓰고 순찰표를 바꾼다', fx: { cit: 8, eval: -3, team: -2 } }] },
    { res: 'team', below: 25, title: '근무 교대 거절',
      texts: [
        ['팀원 셋이 이번 달 내 근무를 바꿔 줄 수 없다고 했습니다.', '오 경사가 요즘 팀원들이 나와 같이 타기를 꺼린다고 조용히 말합니다.'],
        ['팀 회의에서 내 의견에만 아무도 답하지 않았습니다.', '동료 한 명이 순찰 짝을 바꿔 달라고 팀장에게 말했습니다.'],
        ['후배 둘이 다른 선임에게 먼저 묻습니다.', '팀장이 팀 분위기를 두고 따로 이야기하자고 합니다.'],
        ['팀원 한 명이 전보 희망서를 냈습니다. 이유 칸이 비어 있습니다.', '직장협의회 의견 조사에서 우리 팀 점수가 가장 낮았습니다.'],
        ['팀장 넷 가운데 셋이 운영 회의에서 말을 아낍니다.', '직장협의회가 지구대장 면담을 요청했습니다.']],
      choices: [{ label: '휴무를 하루 반납해 팀 근무를 메운다', fx: { hp: -7, team: 14 } }, { label: '팀 회의에서 먼저 사과한다', fx: { team: 9, eval: -2, cit: -1 } }] },
    { res: 'eval', below: 25, title: '지구대장 면담',
      texts: [
        ['지구대장이 시보 평가표를 펼쳐 놓고 빈칸을 하나씩 짚습니다.', '지구대장이 보고서가 계속 늦는다며 퇴근 뒤 따로 불렀습니다.'],
        ['지구대장이 근무성적 가를 받은 까닭을 묻습니다.', '과장이 출동 보고서 셋이 모두 반려됐다며 면담을 잡았습니다.'],
        ['과장이 선임 평가에 쓸 기록이 비었다고 합니다.', '지구대장이 후배 기록 검토가 밀렸다며 남으라고 합니다.'],
        ['과장이 팀 실적 보고가 두 달째 늦었다며 회의 뒤 남으라고 합니다.', '서장이 팀 근무 일지의 숫자가 서로 맞지 않는다며 직접 불렀습니다.'],
        ['서장이 지구대 운영 보고를 다시 받겠다고 합니다.', '시도경찰청 점검에서 지구대 기록 미비가 지적되었습니다.']],
      choices: [{ label: '밀린 기록을 휴무에 모두 끝낸다', fx: { hp: -8, eval: 14 } }, { label: '사정을 설명하고 기한을 받는다', fx: { eval: 8, team: -3 } }] }
  ];

  /* ---------- 한 해 정리에 뜨는 한 줄. y: [첫 연차, 끝 연차] 안에서만 ---------- */
  D.LETTERS = {
    cit: {
      high: [{ t: '순찰차 오면 우리 가게 앞에 잠깐 세워요. 커피 드릴게요. (박 사장)', y: [1, 12], local: true }, { t: '밤에 지구대 불이 켜져 있어서 든든합니다. (주민 의견함)', y: [1, 24] },
        { t: '팀장님 팀 순찰차는 우리 동 사람들이 다 알아봅니다. (관리소장)', y: [16, 24], local: true }],
      mid: [{ t: '지난번 분실물 찾아 주셔서 고맙습니다. (민원인)', y: [1, 9] }, { t: '통학로에 서 계셔서 아이들이 덜 뛰어요. (학부모)', y: [4, 24] },
        { t: '사건 끝까지 봐 주셔서 고맙습니다. 결과가 어떻든요. (고소인)', y: [12, 20] }],
      low: [{ t: '요즘 순찰차가 우리 골목에 안 들어와요. (박 사장)', y: [1, 12], local: true }, { t: '신고하면 늦게 온다는 말이 돕니다. (주민 의견함)', y: [1, 24] }]
    },
    team: {
      high: [{ t: '너랑 타면 야간이 덜 길다. (오 경사)', y: [1, 2] }, { t: '이번 달 근무표는 불만이 없었습니다. (팀원 한 명)', y: [9, 24] },
        { t: '선배님 메모 보고 처음으로 인계가 안 꼬였습니다. (하 순경)', y: [9, 12] }],
      mid: [{ t: '보고서는 좋은데 무전은 좀 더 짧게 해라. (오 경위)', y: [4, 9] }, { t: '회의 끝나고 질문 받아 주셔서 고맙습니다. (팀원)', y: [12, 24] }],
      low: [{ t: '요즘 팀원들이 말을 아낀다. 한번 들어 봐. (오 경위)', y: [4, 12] }, { t: '요즘 팀장님 방 문을 두드리기가 어렵다는 말이 있습니다. (하 경사)', y: [16, 24] }]
    },
    eval: {
      high: [{ t: '보고서는 네가 쓴 것부터 읽는다. (지구대장)', y: [1, 9] }, { t: '이번 심사 명단에 이름이 거론된다. (과장)', y: [9, 20] }],
      mid: [{ t: '현장은 좋은데 기록이 한 줄씩 짧다. (지구대장)', y: [1, 9] }, { t: '숫자 설명을 한 줄만 더 써라. (과장)', y: [9, 24] }],
      low: [{ t: '다음 평가 전에 나랑 한번 보자. (지구대장)', y: [1, 12] }, { t: '이번 평가는 나도 감싸기 어렵다. (과장)', y: [12, 24] }]
    }
  };
  D.LETTER_TAGS = {
    tired: [{ t: '얼굴이 많이 상했다. 야간 끝나면 바로 자. (오 경사)', y: [1, 2] }, { t: '얼굴이 많이 상했다. 야간 끝나면 바로 자. (오 경위)', y: [4, 4] }, { t: '어제 회의 때 조시던데요. 괜찮으세요? (윤 순경)', y: [1, 2] },
      { t: '요즘 지구대 불이 제일 늦게 꺼진다더라. (오 경위)', y: [6, 12] }, { t: '검진 날짜는 잡았어? 미루지 마. (오 경감)', y: [16, 24] }],
    late: [{ t: '처음 출동하던 날 이야기를 신임들한테 해 줬어. (오 경감)', y: [16, 20] }, { t: '저도 이제 신임을 받습니다. 선배님 생각이 납니다. (하 경사)', y: [16, 24] }],
    rcl: [{ t: '다시 온 신고 장부에 같은 주소가 많네. 한번 같이 보자. (오 경사)', y: [2, 2] }, { t: '다시 온 신고 장부에 같은 주소가 많네. 한번 같이 보자. (오 경위)', y: [4, 12] }]
  };

  /* ---------- 결말 ---------- */
  D.TITLES = {
    chief: '누리지구대장', inv: '오래 남은 수사관', leader: '동네의 팀장', riot: '경비 전문 팀장',
    quit: '{y}년차에 경찰복을 벗은 {r}', disc: '징계 뒤 떠난 {r}'
  };
  /* 성향이 뚜렷할 때: {p} 자리에 LEAN.pre 가 들어감 */
  D.TITLES_L = {
    chief: '{p} 지구대장', inv: '{p} 수사관', leader: '{p} 팀장', riot: '{p} 경비 팀장',
    quit: '{p} {r}, {y}년차 사직', disc: '{p} {r}, 징계 퇴직'
  };
  D.END = {
    chief: '누리지구대장으로 24년차를 마쳤습니다. 첫 야간에 받은 주취자 신고 장소를 아직 기억합니다.',
    inv: '맡은 사건 기록이 책장 두 칸을 채웠습니다. 끝내 못 닫은 사건 번호 셋을 수첩에 적어 두었습니다.',
    invChief: '수사팀장으로 24년차를 마쳤습니다. 맡은 사건 기록이 책장 두 칸을 채웠습니다.',
    leader: '같은 동네에서 팀장으로 오래 일했습니다. 골목마다 아는 얼굴이 늘었습니다.',
    riot: '큰 행사와 집회 현장을 여러 해 섰습니다. 다친 팀원 없이 마친 해가 더 많았습니다.',
    quit: '{y}년차에 경찰복을 벗고 다른 일을 시작했습니다. 마지막 날 무전기를 충전 선반에 꽂아 두었습니다.',
    quitLast: '24년차에 경찰을 떠나 다른 일을 시작했습니다. 정년까지는 몇 해가 남아 있었습니다.',
    disc: '덮어 둔 기록 {n}건이 드러난 뒤 경찰을 떠났습니다.',
    oldCase: '2년 묵은 사기 사건의 돈 흐름을 찾았던 날을 가장 오래 기억합니다.',
    lastRecord: '경감 심사 서류에는 처리한 신고 기록만 그대로 냈습니다.',
    mediaOpen: '지역 신문 기사에 인력 사정을 공개로 설명한 일이 회의 자료로 남았습니다.',
    rcl0: '다시 온 신고는 한 건도 없었습니다.', rclN: '다시 온 신고는 모두 {n}건이었습니다.',
    covers: '줄여 적거나 덮은 기록은 {n}건이었습니다.',
    rest1: '한 반기는 휴직하고 치료를 받았습니다.', restN: '{n}번 휴직하고 치료를 받았습니다.',
    pathInv: '6년차부터 수사 부서에서 일했습니다.', pathLocal: '6년차부터 같은 지구대를 지켰습니다.', pathRiot: '6년차부터 기동대에서 경비 근무를 섰습니다.'
  };

  /* ---------- 용어 도감 ---------- */
  D.TERMS = [
    { id: 'n112', name: '112', match: ['112'], text: '긴급 범죄 신고 번호입니다. 112 종합상황실이 24시간 신고를 받고 지구대·파출소에 출동 지령을 내립니다.' },
    { id: 'box', name: '지구대', match: ['파출소'], text: '도시 지역의 지역경찰 관서입니다. 순찰과 출동이 중심이고 순찰팀이 교대로 근무합니다. 파출소는 지구대보다 작은 관서입니다.' },
    { id: 'shift', name: '4조 2교대', match: ['교대', '비번', '휴무'], text: '네 조가 12시간씩 주간·야간·비번·휴무로 돌아가며 근무하는 방식입니다. 전국 지구대·파출소의 80% 이상이 쓴다는 보도가 있습니다.' },
    { id: 'code', name: '코드1', match: ['코드2', '코드3'], text: '112 신고의 출동 순위입니다. 코드1은 생명·신체 위험이나 현행범 같은 신고로 다른 신고·업무보다 먼저 출동합니다. 코드2는 코드1 처리에 지장이 없는 범위에서 출동하고, 코드3은 현장 출동 없이 마치거나 다른 기관에 넘깁니다.' },
    { id: 'care', name: '보호조치', text: '술에 취하는 등으로 스스로를 지키기 어려운 사람을 보호하고 가족 등에 인계하는 조치입니다.' },
    { id: 'flagrant', name: '현행범', text: '범행 중이거나 범행 직후 발견된 사람입니다.' },
    { id: 'handover', name: '사건 인계', match: ['인계'], text: '지구대에서 초동 조치를 한 사건을 수사 부서로 넘기는 것입니다. 교대 때 남은 일을 다음 팀에 넘기는 것도 인계라고 합니다.' },
    { id: 'send', name: '송치', match: ['불송치'], text: '수사를 마친 사건을 검찰로 넘기는 것이 송치, 넘기지 않고 마치는 것이 불송치입니다.' },
    { id: 'supp', name: '보완수사', text: '검사가 경찰에 추가 수사를 요구하는 것입니다. 요구를 받으면 정해진 기한 안에 답해야 합니다.' },
    { id: 'invq', name: '수사경과', text: '수사 업무를 맡는 데 필요한 자격 구분입니다. 선발시험과 연수를 거쳐 받습니다. 2026년 7월 선발시험에는 10,296명이 지원했다는 보도가 있습니다.' },
    { id: 'prob', name: '시보', match: ['정규 임용'], text: '정규 임용 전 1년의 시험 임용 기간입니다. 신규 순경은 시보를 거쳐 정규 임용되고, 지구대·파출소 같은 현장 부서에 먼저 배치됩니다.' },
    { id: 'promo', name: '근속승진', match: ['심사승진', '시험승진', '승진 시험'], text: '경찰의 승진에는 근속·심사·시험·특별승진이 있습니다. 근속승진 최단 연한은 순경→경장 4년, 경장→경사 5년, 경사→경위 6년 6개월, 경위→경감 8년입니다.' },
    { id: 'grade', name: '근무성적 평정', match: ['근무성적', '평정'], text: '해마다 근무 성적을 수·우·양·가로 매기는 평가입니다. 분포는 수 20%, 우 40%, 양 30%, 가 10%로 정해져 있습니다.' },
    { id: 'alert', name: '비상근무', match: ['갑호비상', '갑호'], text: '경력 동원 단계입니다. 갑호는 가용 경력을 모두 동원하고 연가를 멈추며, 을호·병호는 그보다 적게 동원합니다.' },
    { id: 'mind', name: '마음동행센터', text: '경찰관 전용 심리상담 시설입니다. 전국 18곳이 있다는 보도가 있습니다.' },
    { id: 'union', name: '직장협의회', text: '경찰관이 근무 여건을 두고 의견을 모으는 직장 안 협의 기구입니다.' },
    { id: 'obstruct', name: '공무집행방해', text: '직무를 하는 공무원에게 폭행이나 협박을 하는 범죄입니다. 출동 경찰관이 피해를 입는 일이 보도되어 왔습니다.' },
    { id: 'sro', name: '학교전담경찰관', text: '학교 폭력 예방과 청소년 선도를 맡는 경찰관입니다.' }
  ];

  /* ---------- 제도 도감 (확인된 것만, 연도와 출처 종류를 밝힘) ---------- */
  D.BOOK = [
    { id: 'start', src: '공식', title: '첫 자리와 시보', body: '순경 공채로 뽑힌 사람은 중앙경찰학교에서 약 9개월 교육을 받은 뒤 지구대·파출소 같은 현장 부서에 먼저 배치됩니다. 경찰공무원법은 시보 기간을 1년으로 정하고, 이 기간을 마치면 임용심사를 거쳐 정규 임용합니다.' },
    { id: 'promo', src: '공식', title: '승진의 네 가지 길', body: '근속승진 최단 연한은 순경→경장 4년, 경장→경사 5년, 경사→경위 6년 6개월, 경위→경감 8년입니다. 경정 이하 심사승진 비율은 2026년 70%, 시험승진은 30%로 바뀌었습니다. 승진 명부는 근무성적 평정 65%와 경력 평정 35%로 매깁니다.' },
    { id: 'grade', src: '공식', title: '수·우·양·가', body: '근무성적 평정은 해마다 수·우·양·가로 매기고 분포는 수 20%, 우 40%, 양 30%, 가 10%입니다. 징계를 받으면 집행 뒤 견책 6개월, 감봉 12개월, 정직 18개월이 지나야 승진할 수 있습니다.' },
    { id: 'code', src: '공식', title: '112 신고의 순서', body: '112 신고는 코드1부터 코드3까지 나뉩니다. 코드1은 다른 신고·업무보다 먼저 출동하고, 코드2는 코드1 처리에 지장이 없는 범위에서 출동합니다. 허위·오인 신고는 확인 뒤 마치는 사유로 정해져 있습니다.' },
    { id: 'calls', src: '보도', title: '밤의 신고', body: '주취자 112 신고는 2025년 406,469건이었습니다. 가정폭력 신고는 2025년 289,368건으로 하루 평균 792건이었습니다. 보호조치 한 건에 몇 시간이 들기도 합니다.' },
    { id: 'shift', src: '보도', title: '네 칸 근무표', body: '전국 지구대·파출소의 80% 이상이 4조 2교대로 근무한다는 보도가 있습니다. 2025년 가을에는 일부 지구대에서 다른 교대 방식을 시범 운영했습니다. 순찰차는 두 사람이 한 조로 탑니다.' },
    { id: 'path', src: '보도', title: '세 갈래', body: '수사 부서로 가려면 수사경과 선발시험과 연수를 거칩니다. 2026년 7월 선발시험 지원자는 10,296명으로 전년보다 늘었습니다. 같은 해 보도에 따르면 수사관 1인당 접수 사건은 2020년 108.4건에서 2025년 133.8건으로 늘었고, 수사 부서를 떠난 사람도 늘었습니다. 신규 순경은 법령상 지구대·기동대 같은 현장 부서에 먼저 보직합니다.' },
    { id: 'leave', src: '보도', title: '떠나는 사람', body: '순경·경장 사직은 2020년 63명에서 2023년 192명으로 늘었다는 보도가 있습니다. 사유로는 업무 강도, 보수, 승진 전망, 현장의 욕설과 폭행이 꼽혔습니다. 2023년 경찰의 육아휴직 사용률은 40.8%로 보도되었습니다.' },
    { id: 'pay', src: '공식', title: '2026년 봉급과 수당', body: '2026년 순경 1호봉 봉급은 월 2,133,000원입니다. 같은 해 위험근무수당은 월 8만 원, 112신고 출동수당 하루 상한은 4만 원, 비상근무수당은 하루 16,000원으로 올랐습니다.' },
    { id: 'alert', src: '보도', title: '비상근무', body: '비상근무는 갑호·을호·병호로 나뉩니다. 갑호가 발령되면 가용 경력을 모두 동원하고 연가를 멈춥니다. 선거일이나 큰 행사 때 발령되어 왔습니다. 2026년 연말연시에는 학교·통학로 중심의 특별 치안활동을 4주 동안 한다는 보도가 있었습니다.' },
    { id: 'mind', src: '보도', title: '마음을 돌보는 곳', body: '경찰관 전용 심리상담 시설인 마음동행센터가 전국 18곳에 있습니다. 2026년 8월에는 상담을 늘리고 정신건강 종합검진을 2년마다 하는 대책이 발표되었습니다.' }
  ];

  /* ---------- v24: 판마다 다른 글 ----------
   * 1) 시작 조건별 첫 해 창 9개(vfix: 뽑기 밖, 그 조건일 때만)
   * 2) 갈라지는 줄기 셋: 세 줄 보고서(p_sasu → 2·9년차), 같은 집(p_dv_again → 4년차), 단속 실적(p_quota → 20년차)
   * 3) 결말 글 조각 D.END_BITS, 갈래 기록 D.BRANCHES */
  function SW(ax, id) { return function (S) { return !!(S.vary && S.vary.starts && S.vary.starts[ax] === id); }; }
  function CH(S, id) { return S.chose ? S.chose['d:' + id] : undefined; }
  function sasuA(S) { return CH(S, 'p_sasu') === 0; }
  function sasuB(S) { return CH(S, 'p_sasu') === 1 || CH(S, 'p_sasu') === 2; }
  function dvAct(S) { return !!(S.flags && (S.flags.dvSplit || S.flags.dvLink)); }
  D.DILEMMAS.push(
    /* 시작 조건: 입직 경로 */
    { id: 'st_gong', year: 1, week: 31, tag: '습득물', vfix: true, cond: SW('way', 'gong'),
      title: '규정대로 하면 한 시간',
      text: '지구대 앞에서 지갑을 주웠다는 시민이 왔습니다. 공채 시험 때 외운 습득물 절차대로 하면 서류가 세 장이고 한 시간쯤 걸립니다. 뒤에 다른 민원인이 줄을 서 있습니다.',
      choices: [
        { label: '절차대로 서류 세 장을 모두 쓴다', fx: { hp: -5, eval: 3 }, lean: 'rule' },
        { label: '핵심 서류만 쓰고 나머지는 교대 뒤에 채운다', fx: { hp: -2, cit: 2, eval: -1 }, lean: 'cit',
          out: [{ p: 0.7, fx: {}, news: '줄을 선 민원인들이 기다려 주었습니다.' }, { p: 0.3, fx: { eval: -4 }, news: '빠진 서류를 다음 날 점검에서 지적받았습니다.' }] },
        { label: '사수에게 서류 순서를 묻고 줄 선 분들께 먼저 사정을 설명한다', fx: { hp: -3, team: 2, skill: 1 }, lean: 'team' }
      ] },
    { id: 'st_major', year: 1, week: 31, tag: '훈련', vfix: true, cond: SW('way', 'major'),
      title: '학교에서 배운 동작과 팀 동작',
      text: '팀 체포술 훈련에서 학과 시간에 배운 동작과 팀에서 쓰는 동작이 다릅니다. 선배들은 학교에서 배운 대로 한다고 한마디씩 합니다. 훈련이 끝나면 다음 주 훈련 순서를 정하는 자리가 있습니다.',
      choices: [
        { label: '팀 동작에 맞춰 처음부터 다시 익힌다', fx: { hp: -4, team: 3, skill: -1 }, lean: 'team' },
        { label: '내 동작을 보여 주고 차이를 같이 보자고 한다', fx: { hp: -4, skill: 2 }, lean: 'perf',
          out: [{ p: 0.5, fx: { team: 3 }, news: '선배 한 명이 두 동작을 섞어 다음 훈련 순서를 짰습니다.' }, { p: 0.5, fx: { team: -3 }, news: '배운 티를 낸다는 말이 돌았습니다.' }] },
        { label: '훈련 기록을 정리해 어느 동작이 규정에 맞는지 교육 담당에게 묻는다', fx: { hp: -5, eval: 2, team: -1 }, lean: 'rule' }
      ] },
    { id: 'st_career', year: 1, week: 31, tag: '민원', vfix: true, cond: SW('way', 'career'),
      title: '옛 업계 사람의 민원',
      text: '지구대에 온 민원인이 내가 경찰이 되기 전 일하던 업계 사람입니다. 아는 얼굴이라며 처리를 먼저 해 달라고 합니다. 접수는 온 순서대로 하게 되어 있습니다.',
      choices: [
        { label: '순서대로 처리한다고 설명한다', fx: { hp: -2, eval: 2, cit: -2 }, lean: 'rule' },
        { label: '사정을 길게 듣고 처리 절차를 하나씩 안내한다', fx: { hp: -4, cit: 3 }, lean: 'cit' },
        { label: '아는 사이라는 말은 하지 않고 사수에게 응대를 넘긴다', fx: { hp: -1, team: -2, eval: 1 }, lean: 'rule' }
      ] },
    /* 시작 조건: 몸과 생활 */
    { id: 'st_night', year: 1, week: 37, tag: '야간', vfix: true, cond: SW('habit', 'night'),
      title: '야간 하루만 바꿔 달라는 말',
      text: '밤샘에 몸이 익은 것을 아는 {p:mate}이 이번 주 야간을 하루만 대신 서 달라고 합니다. 이번 주에도 새벽에 주취자 신고가 두 건 있었습니다.',
      choices: [
        { label: '하루 대신 선다', fx: { hp: -8, team: 4 }, lean: 'team' },
        { label: '이번 주는 어렵다고 하고 다음 주 하루를 받는다', fx: { hp: -2, team: -1, eval: -1 }, lean: 'self' },
        { label: '야간 바꿈을 팀에서 돌아가며 받는 순번표로 하자고 한다', fx: { hp: -4, team: 2, eval: 1 }, lean: 'rule' }
      ] },
    { id: 'st_martial', year: 1, week: 37, tag: '현장', vfix: true, cond: SW('habit', 'martial'),
      title: '촬영하는 사람들 앞에서',
      text: '술에 취한 사람이 가게 앞 의자를 밀치며 소리를 칩니다. 무도로 바로 제압할 수 있지만 주변 사람들이 휴대폰으로 찍고 있습니다. 같이 나온 선배는 먼저 말로 해 보라고 합니다.',
      choices: [
        { label: '말로 진정시킨다', fx: { hp: -5, cit: 2 }, lean: 'cit',
          out: [{ p: 0.7, fx: {}, news: '십여 분 뒤 스스로 자리를 떴습니다.' }, { p: 0.3, fx: { hp: -3 }, news: '의자가 쓰러져 가게 진열대가 흐트러졌습니다.' }] },
        { label: '손목을 잡아 바로 제압한다', fx: { team: 2, skill: 1, cit: -3, eval: -2 }, lean: 'perf' },
        { label: '선배와 앞뒤로 서서 구경하는 사람들을 물린 뒤 말을 건다', fx: { hp: -3, team: 2 }, lean: 'team' }
      ] },
    { id: 'st_near', year: 1, week: 37, tag: '비번', vfix: true, cond: SW('habit', 'near'),
      title: '비번 날 동네 슈퍼',
      text: '본가 근처 지구대라 비번 날 동네 슈퍼에서 이웃을 만납니다. 어제 신고했던 분이 어머니 안부를 묻다가 신고가 어떻게 됐는지 알려 달라고 합니다. 처리 결과는 정해진 절차로만 알릴 수 있습니다.',
      choices: [
        { label: '규정상 말씀드릴 수 없고 민원실에서 확인하시라고 한다', fx: { eval: 2, cit: -2 }, lean: 'rule' },
        { label: '알릴 수 있는 범위만 짧게 말한다', fx: { cit: 2, eval: -2 }, lean: 'cit' },
        { label: '비번이니 지구대로 전화해 달라고 하고 장을 본다', fx: { hp: 2, cit: -1, eval: -1 }, lean: 'self' }
      ] },
    /* 시작 조건: 같은 팀 */
    { id: 'st_strict', year: 1, week: 45, tag: '보고서', vfix: true, cond: SW('mate', 'strict'),
      title: '세 번째 반려',
      text: '사수 오 경사가 내 보호조치 보고서를 세 번째 돌려보냈습니다. 이번에는 시각을 적는 방식입니다. 다음 교대 전까지 다시 올려야 합니다.',
      choices: [
        { label: '지적한 곳을 모두 고쳐 다시 올린다', fx: { hp: -4, eval: 2, team: 1 }, lean: 'rule' },
        { label: '왜 그렇게 써야 하는지 묻고 규정 조항까지 확인한다', fx: { hp: -5, skill: 3, team: -1 }, lean: 'rule' },
        { label: '사수가 쓴 보고서 한 편을 빌려 형식을 그대로 따른다', fx: { hp: -2, skill: 1, team: -1, eval: -1 }, lean: 'team' }
      ] },
    { id: 'st_easy', year: 1, week: 45, tag: '인계', vfix: true, cond: SW('mate', 'easy'),
      title: '한 줄짜리 인계 메모',
      text: '이 팀은 보호조치 기록을 한 줄로 적어도 넘어갑니다. 분위기가 편한 대신 인계 메모가 비어 다음 팀이 자주 되묻습니다. 오늘도 빈 메모 하나가 내 앞에 있습니다.',
      choices: [
        { label: '내가 빈 곳을 채워 인계한다', fx: { hp: -4, team: 1 }, lean: 'rule' },
        { label: '다음 팀이 되묻는 대로 둔다', fx: { hp: 1, team: -2, eval: -1 }, lean: 'self' },
        { label: '교대 인계 양식 초안을 만들어 팀 회의에 올린다', fx: { hp: -5, skill: 1 }, lean: 'team',
          out: [{ p: 0.5, fx: { team: 3 }, news: '팀원들이 양식을 같이 고쳐 쓰기로 했습니다.' }, { p: 0.5, fx: { team: -2 }, news: '양식이 번거롭다는 말이 나왔습니다.' }] }
      ] },
    { id: 'st_busy', year: 1, week: 45, tag: '신고', vfix: true, cond: SW('mate', 'busy'),
      title: '새벽에 겹친 두 신고',
      text: '신고가 많은 구역이라 새벽에 코드1 신고 둘이 겹쳤습니다. 하나는 교차로 접촉 사고, 하나는 집 안 다툼입니다. 순찰차 두 대 가운데 한 대는 다른 곳에 가 있습니다.',
      choices: [
        { label: '다툼 신고에 먼저 간다', fx: { hp: -6, cit: 2, skill: 1 }, lean: 'cit' },
        { label: '접촉 사고 현장부터 정리하고 다툼 신고로 간다', fx: { hp: -4, eval: 1 }, lean: 'rule',
          out: [{ p: 0.4, fx: { cit: -4 }, news: '다툼 신고는 도착 전에 한 번 더 걸려 왔습니다.' }, { p: 0.6, fx: {}, news: '두 곳 모두 큰일 없이 마쳤습니다.' }] },
        { label: '상황실에 지원 순찰차를 요청하고 나눠 간다', fx: { hp: -3, team: 1 }, lean: 'team',
          out: [{ p: 0.5, fx: { eval: 1 }, news: '다른 순찰차가 접촉 사고 현장으로 왔습니다.' }, { p: 0.5, fx: { hp: -2 }, news: '지원 차량이 늦어 한 곳에서 오래 기다렸습니다.' }] }
      ] },

    /* 줄기 1 · 세 줄 보고서 — 갈래 A: 사수 방식대로 씀(p_sasu 1번) */
    { id: 's1_a2', year: 2, week: 18, tag: '사수', vfix: true, cond: sasuA,
      title: '서에서 온 보완 요청',
      text: '작년에 세 줄로 줄여 쓴 보호조치 기록 몇 건에 인계 시각이 없다는 보완 요청이 서에서 왔습니다. 기록은 나와 오 경사가 같이 썼습니다. 오 경사는 바쁘니 알아서 하라고 합니다.',
      choices: [
        { label: '내가 쓴 건만 보완해서 다시 낸다', fx: { hp: -4, eval: 2 }, lean: 'rule' },
        { label: '오 경사가 쓴 건까지 같이 보완하고 이유를 말씀드린다', fx: { hp: -6, team: 1, skill: 1 }, flag: 's1Both', lean: 'team', note: '뒤에서 팀 기록 점검 때 다시 나옴' },
        { label: '보완 대상이 아니라는 답을 쓴다', fx: { hp: 1, eval: -1 }, lean: 'self',
          out: [{ p: 0.4, fx: { eval: -8 }, news: '보완 요청이 감찰 점검으로 이어졌습니다.' }, { p: 0.6, fx: {}, news: '더 묻는 연락은 없었습니다.' }] }
      ] },
    { id: 's1_a9', year: 9, week: 28, tag: '팀 기록', vfix: true, cond: sasuA,
      title: '한 줄짜리 기록이 많은 팀',
      text: '팀 기록 점검에서 보호조치 기록이 한 줄뿐인 팀원이 여럿입니다. 신임 때 내가 배운 방식 그대로입니다. 점검은 다음 달입니다.',
      alt: [{ when: function (S) { return !!(S.flags && S.flags.s1Both); }, text: '팀 기록 점검에서 보호조치 기록이 한 줄뿐인 팀원이 여럿입니다. 2년차에 오 경사 건까지 보완해 다시 냈던 일이 떠오릅니다. 점검은 다음 달입니다.' }],
      choices: [
        { label: '이번 점검은 그대로 받고 다음부터 양식을 바꾼다', fx: { hp: -1, team: 2, eval: -2 }, lean: 'team' },
        { label: '줄여 써도 되는 기준을 팀원들과 같이 정해 서에 묻는다', fx: { hp: -5, team: 5, eval: 2 }, lean: 'team',
          out: [{ p: 0.5, fx: { eval: 2 }, news: '서에서 기준 몇 가지를 인정해 주었습니다.' }, { p: 0.5, fx: { eval: -2 }, news: '서에서는 규정 양식대로 쓰라는 답이 왔습니다.' }] },
        { label: '팀원들 기록을 모아 한 달 안에 규정 양식으로 고치게 한다', fx: { hp: -6, team: -2, eval: 3 }, lean: 'rule' }
      ] },
    /* 줄기 1 · 갈래 B: 규정대로 자세히 씀·양식을 같이 만들자고 함(p_sasu 2·3번) */
    { id: 's1_b2', year: 2, week: 18, tag: '양식', vfix: true, cond: sasuB,
      title: '양식 파일을 달라는 동기',
      text: '내가 쓴 보호조치 기록 양식을 본 옆 팀 {p:mate}이 같은 양식을 쓰고 싶다며 파일을 달라고 합니다. 오 경사는 아직 아무 말이 없습니다.',
      choices: [
        { label: '파일을 팀 공용 폴더에 올린다', fx: { hp: -3, team: 3 }, flag: 's1Share', lean: 'team', note: '뒤에서 서 공용 양식 이야기로 이어짐' },
        { label: '오 경사에게 먼저 보여 드리고 허락을 받는다', fx: { hp: -2, team: 1 }, lean: 'rule',
          out: [{ p: 0.6, fx: { team: 2 }, news: '오 경사가 몇 칸을 고쳐 주었습니다.' }, { p: 0.4, fx: { eval: -2 }, news: '오 경사가 팀 양식은 팀장이 정한다고 했습니다.' }] },
        { label: '파일은 주지 않고 쓰는 방법만 알려 준다', fx: { hp: -3, skill: 1 }, lean: 'self' }
      ] },
    { id: 's1_b9', year: 9, week: 28, tag: '양식', vfix: true, cond: sasuB,
      title: '서에서 보는 우리 양식',
      text: '규정대로 쓰는 습관이 몸에 밴 내 기록이 팀 기록 점검에서 표본으로 뽑혔습니다. 서에서는 팀원들도 같은 수준으로 쓰게 해 달라고 합니다. 칸이 많아 번거롭다는 말이 팀에서 나옵니다.',
      alt: [{ when: function (S) { return !!(S.flags && S.flags.s1Share); }, text: '2년차에 공용 폴더에 올린 보호조치 기록 양식이 서 공용 양식 후보에 올랐습니다. 서에서는 팀마다 의견을 내라고 합니다. 칸이 많아 번거롭다는 말이 팀에서 나옵니다.' }],
      choices: [
        { label: '지금 양식 그대로 서 공용으로 올리자고 한다', fx: { hp: -2, eval: 1, team: -3 }, lean: 'perf' },
        { label: '팀원 의견을 칸마다 모아 필요한 이유까지 적어 올린다', fx: { hp: -6, team: 5, skill: 1, eval: 2 }, lean: 'rule' },
        { label: '칸을 줄인 안을 팀원들과 같이 만들어 의견으로 올린다', fx: { hp: -4, team: 3, eval: 1 }, lean: 'team' }
      ] },

    /* 줄기 2 · 같은 집 — 갈래 A: 분리 조치 또는 학대예방경찰관 연결(dvSplit·dvLink) */
    { id: 's2_a4', year: 4, week: 22, tag: '가정', vfix: true, cond: dvAct,
      title: '사례 회의에 와 달라는 연락',
      text: '2년 전 같은 집 신고를 처리한 일로 학대예방경찰관 {p:liaison}가 연락해 왔습니다. 그 집 아이 일로 학교와 사례 회의가 열리는데 현장에 처음 간 경찰관이 같이 앉아 달라고 합니다. 회의는 내 비번 날 낮입니다.',
      choices: [
        { label: '당시 기록을 정리해 서면으로 보낸다', fx: { hp: -2, cit: 2, eval: 1 }, lean: 'rule' },
        { label: '비번이지만 참석한다', fx: { hp: -5, cit: 6, eval: 2 }, lean: 'cit' },
        { label: '{p:liaison}께 맡기고 연락만 받는다', fx: { hp: 1, cit: -2, eval: -1 }, lean: 'self' }
      ] },
    /* 줄기 2 · 갈래 B: 요청대로 마침·연결이 안 됨 */
    { id: 's2_b4', year: 4, week: 22, tag: '가정', vfix: true, cond: function (S) { return !dvAct(S); },
      title: '찾아온 이웃',
      text: '2년 전 우리가 다녀간 집 옆에 사는 {p:neighbor}가 지구대에 직접 왔습니다. 그 뒤로도 밤마다 소리가 난다며 경찰은 가 보고도 왜 그냥 오느냐고 합니다. 그 집 기록은 내 이름으로 남아 있습니다.',
      choices: [
        { label: '112 신고 요령과 상담 기관을 안내해 드린다', fx: { hp: -1, cit: 1, eval: -1 }, lean: 'rule' },
        { label: '그 집 기록을 찾아 방문 일정을 잡는다', fx: { hp: -5, cit: 5, eval: 2 }, lean: 'cit' },
        { label: '구청 복지 담당에게 같이 방문하자고 요청한다', fx: { hp: -3, team: 1, cit: 2 }, lean: 'team',
          out: [{ p: 0.5, fx: { cit: 3 }, news: '구청 담당자와 함께 간 날 문이 열렸습니다.' }, { p: 0.5, fx: { cit: -3 }, news: '구청 일정이 늦어져 그사이 신고가 한 번 더 왔습니다.' }] }
      ] },

    /* 줄기 3 · 단속 실적 — 갈래 A: 쉬운 단속으로 채움(quotaEasy) */
    { id: 's3_a20', year: 20, week: 36, tag: '평정', vfix: true, cond: function (S) { return !!(S.flags && S.flags.quotaEasy); },
      title: '쉬운 단속으로 쌓인 실적표',
      text: '근무성적 평정을 앞두고 팀 단속 실적표를 보니 대부분이 쉬운 단속 건입니다. 4년차에 내가 그렇게 채운 뒤 팀도 같은 방식으로 이어 왔습니다. {p:chief}은 실적이 높다고 좋아합니다.',
      choices: [
        { label: '다음 분기부터 단속 기준을 바꾸자고 {p:chief}께 말씀드린다', fx: { hp: -3, team: 1, eval: -3 }, lean: 'rule',
          out: [{ p: 0.5, fx: { eval: 3 }, news: '다음 분기 단속 기준을 팀장들과 다시 정하기로 했습니다.' }, { p: 0.5, fx: {}, news: '검토해 보겠다는 말만 들었습니다.' }] },
        { label: '그대로 제출한다', fx: { hp: -7, eval: 6, cit: -4 }, lean: 'perf' },
        { label: '신고 처리와 순찰 건을 따로 표로 만들어 같이 제출한다', fx: { hp: -5, eval: 1, cit: 3 }, lean: 'cit' }
      ] },
    /* 줄기 3 · 갈래 B: 신고 처리·순찰 위주나 팀과 나눔(quota 2·3번) */
    { id: 's3_a24', year: 24, week: 22, tag: '간담회', vfix: true, cond: function (S) { return !!(S.flags && S.flags.quotaEasy) && !(S.endKind); },
      title: '번영회 간담회',
      text: '상가 번영회 간담회에서 단속이 늘 같은 골목에만 몰린다는 말이 나옵니다. 4년차 이후 쉬운 단속 위주로 채워 온 실적표가 근거로 나옵니다. 올해 구역 계획에 이 의견을 넣을지 정해야 합니다.',
      choices: [
        { label: '서면으로 답하고 기존 계획을 유지한다', fx: { cit: -4, eval: 1 }, lean: 'perf' },
        { label: '단속 구역을 넓히는 계획으로 바꾸고 번영회와 같이 점검한다', fx: { hp: -6, cit: 8, team: -1, eval: 2 }, lean: 'cit' },
        { label: '번영회 의견은 받고 계획은 팀장들과 다시 정한다', fx: { hp: -2, team: 2, cit: 1 }, lean: 'team' }
      ] },
    { id: 's3_b24', year: 24, week: 22, tag: '간담회', vfix: true, cond: function (S) { return (CH(S, 'p_quota') === 1 || CH(S, 'p_quota') === 2) && !(S.endKind); },
      title: '번영회 간담회',
      text: '상가 번영회 간담회에서 단속 건수가 적다는 불만과 순찰이 고맙다는 말이 함께 나옵니다. 팀은 신고 처리와 순찰에 시간을 써 왔습니다. 올해 구역 계획에 번영회 의견을 어디까지 넣을지 정해야 합니다.',
      choices: [
        { label: '팀 판단대로 계획을 유지한다', fx: { cit: -2, team: 2 }, lean: 'team' },
        { label: '순찰 기록을 번영회에 공개하고 의견을 받아 계획에 넣는다', fx: { hp: -5, cit: 8, eval: 2 }, lean: 'cit' },
        { label: '단속 건수를 조금 늘리는 쪽으로 맞춘다', fx: { hp: -3, cit: 1, eval: 2 }, lean: 'perf' }
      ] },
    { id: 's3_b20', year: 20, week: 36, tag: '평정', vfix: true, cond: function (S) { return CH(S, 'p_quota') === 1 || CH(S, 'p_quota') === 2; },
      title: '단속 칸이 비어 보이는 팀',
      text: '근무성적 평정 자료에서 우리 팀 단속 실적이 서 평균보다 낮습니다. 신고 처리와 순찰은 많았지만 표에는 그 칸이 없습니다. 팀원 가운데 승진 심사를 앞둔 사람이 둘입니다.',
      choices: [
        { label: '승진 심사를 앞둔 두 팀원의 기록부터 {p:chief}께 설명드린다', fx: { hp: -2, team: 3, eval: -2 }, lean: 'team' },
        { label: '신고 처리와 순찰 건을 따로 정리해 평정 의견에 적는다', fx: { hp: -6, eval: 6, team: 1 }, lean: 'rule' },
        { label: '이번 분기 단속에 팀원을 더 배정한다', fx: { hp: -4, eval: 4, team: -3, cit: -1 }, lean: 'perf' }
      ] }
  );
  D.FLAGS.s1Share = { rate: { paper: 0.9 } };   // s1_b2 공용 양식: 기록·보고 일이 줄어듦
  D.FLAGS.s1Both = {};                          // s1_a9 글(alt)과 결말 글이 읽음

  /* 결말 글 조각: g = start(시작 조건) · choice(큰 선택) · stem(줄기·길) · person(사람) / 올해 사정 줄은 pack.js 가 만든다 */
  function F(k) { return function (S) { return !!(S.flags && S.flags[k]); }; }
  function REL(id) { return function (S) { return (S.rel[id] || 0) >= 4 && !(S.vary && (S.vary.offP || []).indexOf(id) >= 0); }; }
  function SEEN(id) { return function (S) { return !!S.chose && S.chose[id] !== undefined; }; }
  D.END_BITS = [
    { g: 'start', id: 'gong', when: SW('way', 'gong'), text: '공채로 들어와 기록과 보고는 처음부터 익숙했고, 긴급 출동은 몇 해에 걸쳐 익혔습니다.' },
    { g: 'start', id: 'career', when: SW('way', 'career'), text: '다른 직장을 다니다 경찰이 되어 동네 분들과는 처음부터 말이 잘 통했습니다.' },
    { g: 'start', id: 'martial', when: SW('habit', 'martial'), text: '무도 유단자로 들어와 긴급 출동은 덜 힘들었고 시민 신뢰는 천천히 쌓았습니다.' },
    { g: 'start', id: 'busy', when: SW('mate', 'busy'), text: '신고가 많은 구역에서 시작해 첫해부터 야간 출동이 이어졌습니다.' },
    { g: 'choice', id: 'carePro', pri: -1, when: F('carePro'), text: '첫 야간에 정류장에서 취객을 지구대로 데려와 보호한 뒤로 보호조치는 시간을 따로 잡아 했습니다.' },
    { g: 'choice', id: 'elderStay', when: F('elderStay'), text: '교대 시각을 넘겨 어르신을 밤새 찾았던 일은 지구대에서 오래 이야기로 남았습니다.' },
    { g: 'choice', id: 'prankVisit', when: F('prankVisit'), text: '밤마다 같은 번호로 신고하던 분을 낮에 찾아가 복지센터에 연결했고 그 신고는 멈췄습니다.' },
    { g: 'choice', id: 'teenLink', when: F('teenLink'), text: '처음 지구대에 온 중학생을 학교전담경찰관에게 연계했고, 그 학생은 학교를 마쳤다고 들었습니다.' },
    { g: 'choice', id: 'famHome', when: F('famHome'), text: '4년차에 가족과 사는 집으로 옮긴 뒤로 출퇴근이 길어졌습니다.' },
    { g: 'choice', id: 'parental', when: F('parental'), text: '아이가 태어난 해에는 육아휴직을 내 팀이 야간을 나눠 섰습니다.' },
    { g: 'choice', id: 'careLeave', when: F('careLeave'), text: '부모님 수술 때 가족돌봄휴가를 내고 병원을 오갔습니다.' },
    { g: 'choice', id: 'jobLook', when: F('jobLook'), text: '6년차에 공기업 경력 채용 공고를 보고 이력서를 내 본 일이 있습니다.' },
    { g: 'choice', id: 'moved9', when: F('moved9'), text: '9년차에 다른 경찰서에서 2년을 일하고 누리지구대로 돌아왔습니다.' },
    { g: 'choice', id: 'nearParent', when: F('nearParent'), text: '혼자 지내시는 부모님 댁 가까운 경찰서에서 2년을 일했습니다.' },
    { g: 'choice', id: 'teamShort', when: F('y_teamShort'), text: '집회 지원으로 팀 인원이 빠진 해에는 야간 순찰차가 한 대로 줄었습니다.' },
    { g: 'choice', id: 'pushHard', when: F('pushLeave'), text: '팀 실적을 몰아붙인 해에는 팀원 한 명이 다른 지구대로 옮겼습니다.' },
    { g: 'stem', id: 'sasuA', when: function (S) { return sasuA(S) && SEEN('d:s1_a2')(S); }, text: '신임 때 사수 방식대로 줄여 쓴 보호조치 기록은 2년차에 서의 보완 요청으로 돌아왔습니다.' },
    { g: 'stem', id: 'sasuB', when: function (S) { return sasuB(S) && SEEN('d:s1_b2')(S); }, text: '신임 때부터 규정대로 자세히 쓴 보호조치 기록은 2년차에 옆 팀에서 양식을 달라고 할 만큼 알려졌습니다.' },
    { g: 'stem', id: 'dvA', when: SEEN('d:s2_a4'), text: '2년차에 처리한 같은 집 신고는 4년차에 학교 사례 회의 요청으로 돌아왔습니다.' },
    { g: 'stem', id: 'dvB', when: SEEN('d:s2_b4'), text: '2년차에 다녀온 집은 이웃이 지구대로 찾아오는 일로 다시 내 앞에 놓였습니다.' },
    { g: 'stem', id: 'quotaA', when: SEEN('d:s3_a20'), text: '4년차에 쉬운 단속으로 채운 실적은 20년차 평정 때까지 팀 실적표에 따라붙었습니다.' },
    { g: 'stem', id: 'quotaB', when: SEEN('d:s3_b20'), text: '4년차에 단속 실적을 쉽게 채우지 않은 팀은 20년차 평정 때 실적표에서 낮게 보였습니다.' },
    { g: 'person', id: 'oh', when: function (S) { return REL('oh')(S) && SEEN('a:oh3')(S); }, text: '퇴직한 오 경감은 그 뒤로도 지구대 일지 양식이 어떻게 쓰이는지 가끔 물어 왔습니다.' },
    { g: 'person', id: 'yoonQuit', when: function (S) { return REL('yoon')(S) && SEEN('a:yoon3q')(S); }, text: '경찰을 그만둔 윤과는 해마다 동기 모임에서 만나 새 일터 이야기를 들었습니다.' },
    { g: 'person', id: 'yoonStay', when: function (S) { return REL('yoon')(S) && SEEN('a:yoon3s')(S); }, text: '같은 지구대 윤과는 근무표가 맞는 날 밥을 먹는 사이로 이어졌습니다.' },
    { g: 'person', id: 'park', when: function (S) { return REL('park')(S) && SEEN('a:park3')(S); }, text: '한결시장 박 사장은 상인회 점검 때마다 지구대 의견을 먼저 구했습니다.' },
    { g: 'person', id: 'ha', when: function (S) { return REL('ha')(S) && SEEN('a:ha3')(S); }, text: '고등학생 때 지구대에 드나들던 하 경사는 같은 팀 팀원이 되어 수사경과 시험을 치렀습니다.' }
  ];
  D.BRANCHES = [
    { id: 'sasuA', when: sasuA }, { id: 'sasuB', when: sasuB },
    { id: 'dvA', when: function (S) { return CH(S, 'p_dv_again') !== undefined && dvAct(S); } },
    { id: 'dvB', when: function (S) { return CH(S, 'p_dv_again') !== undefined && !dvAct(S); } },
    { id: 'quotaA', when: function (S) { return !!(S.flags && S.flags.quotaEasy); } },
    { id: 'quotaB', when: function (S) { return CH(S, 'p_quota') === 1 || CH(S, 'p_quota') === 2; } }
  ];

  root.POLICE_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
