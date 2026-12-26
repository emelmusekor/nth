/* 첫 불길 · 소방관 모드의 문구와 숫자는 모두 이 파일에서 고칩니다. 전역 이름은 FIREFIGHTER_DATA 입니다.

   다른 모드와 같은 키
     T, MONTHS, BAL, SHIFT, TASKS, TUTORIAL, TUTORIAL_DONE, SCENE, STAGES, SKIPS, CARDS, WARN_EVENTS, KNOWHOW,
     FLAGS, GOALS, DILEMMAS, EVENTS, FORK, LOW, LETTERS, LETTER_TAGS, TITLES, END, TERMS, BOOK
   이 모드에만 있는 키
     POSTS   대표 해마다 자리 이름(길과 계급에 따라 pack 이 고름)
     TITLES_BY_TIER  출동·일 카드 제목(소방사·소방교·소방장·소방위·소방경 단계마다 다른 목록)
     BIG     「큰 출동」 창(단계·길마다 글과 선택지, 결과 확률은 준비와 숙련으로 정해짐)
     TALK    「마음에 남은 출동」 창
     OFFS    비번 쓰는 법(2년차부터), PROMOS 승진 방식(4년차부터)
     LEAN    선택 성향 다섯 가지(결말 칭호 앞말)

   수치 키 이름
     hp 체력, skill 현장 숙련(성장 단계), ready 준비(훈련·장비가 갖춰진 정도), team 팀 신뢰, eval 근무평정(수·우·양·가), cit 시민 신뢰.
     기록: drl 훈련 이수, bigOk 잘 마친 큰 출동, heavy 마음에 남은 출동, emt 구급 교육, rsc 구조 훈련, study 시험 공부, disc 징계. 통장 S.coin.

   선택지 꼬리표
     lean: 'rule' 원칙·기록 | 'field' 현장·시민 먼저 | 'team' 동료 먼저 | 'prep' 준비·훈련 먼저 | 'self' 내 몸·가족 먼저
     honest: true  규정대로 기록한 선택(다음 감사 때 평정으로 돌아옴)
     cover: {what, p, eval}  덮거나 줄여 적은 선택(다음 감사부터 p 확률로 드러나 징계, 다음 승진이 늦어짐)
     end: 'quit' | 'teach'  그해 끝에 결말
     wait: n  기다리는 다른 출동 하나의 마감이 n주 당겨짐

   주 번호는 이 파일에서 모두 1부터(한 해 48주, 3월 첫 주 = 1). 근무는 세 주마다 당번·비번·휴무로 돕니다.
   큰 출동은 해마다 13주·33주 근처(1년차는 30주 한 번), 승진시험 33주, 감사 40주, 설 특별경계 41~44주, 추석 특별경계 27~28주.
   도시·관서·사람 이름은 모두 지어낸 것입니다. 확률·평정 숫자는 게임용 값입니다.
*/
(function (root) {
  var D = {};

  /* ---------- 화면 문구 ---------- */
  D.T = {
    title: '첫 불길',
    sub: '신임 소방사로 119안전센터에 배치되어 첫 출동 벨을 듣습니다.',
    question: '소방학교 24주 교육을 마치고 가온소방서 푸른결119안전센터 2팀에 왔습니다. 오늘 첫 당번입니다.',
    start: '시작하기', cont: '이어 하기', records: '지난 기록', noRecord: '',
    year: '년차', termNews: '용어 도감',
    hp: '체력', skill: '숙련', ready: '준비', team: '팀 신뢰', eval: '평정', cit: '시민 신뢰',
    drl: '훈련 이수', bigOk: '잘 마친 큰 출동', heavy: '마음에 남은 출동', emt: '구급 교육', rsc: '구조 훈련', study: '시험 공부', disc: '징계',
    speedPause: 'Ⅱ',
    nav: { room: '센터', tasks: '출동', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    navShort: { growth: '성장' },
    taskGood: '제대로', taskQuick: '빨리',
    goodHint: '출동을 끝까지 제대로 마칩니다. 체력이 더 들고 숙련·신뢰가 오릅니다. 훈련·점검을 제대로 하면 준비가 오릅니다.',
    quickHint: '짧게 마치고 돌아옵니다. 체력이 덜 들지만 뒤탈이 생길 수 있고 준비는 조금만 오릅니다.',
    weeksLeft: '주 남음', overdue: '출동 늦음',
    semHead: '이번 반기에 시간을 어디에 쓸까요',
    semBody: '많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다', semCost: '이번 반기 주마다 체력', semOverlap: '겹침', semNow: '이번 반기', semNone: '고른 것 없음',
    firstHead: '첫 달 근무를 마쳤습니다',
    firstBody: '이제 출동 지령이 정해진 날 없이 옵니다. 근무표의 당번·비번·휴무에 따라 출동 수와 체력이 달라지고, 준비는 주마다 조금씩 줄어듭니다.',
    ok: '계속', next: '다음', offWeek: '휴무',
    collapseHead: '몸이 먼저 멈췄습니다',
    collapseBody: '당번을 마친 아침, 차고 의자에 앉은 채 잠이 들었습니다. 팀장이 깨워 집으로 보냈습니다.',
    collapseBodies: [
      '당번을 마친 아침, 차고 의자에 앉은 채 잠이 들었습니다. 팀장이 깨워 집으로 보냈습니다.',
      '장비를 싣다가 어깨가 올라가지 않았습니다. 병원에서 몇 주 쉬라는 말을 들었습니다.',
      '며칠째 귀에서 소리가 납니다. 진료를 받으니 잠이 모자라서라는 말을 들었습니다.',
      '당번 날 식사를 거른 날이 이어졌습니다. 위염 진단을 받았습니다.',
      '같은 증상으로 다시 병원에 왔습니다. 의사가 지난 진료 기록을 보며 당번 횟수를 묻습니다.'
    ],
    sick: '병가 3주',
    sickNote: '3주 동안 쉬며 회복합니다. 손에 있던 출동은 팀원이 나눠 맡고 평정이 조금 깎입니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 병가를 썼습니다.',
    sickNews: '병가를 냈습니다. 팀원들이 내 당번을 나눠 섰습니다.',
    leave: '반기 동안 질병휴직',
    leaveNote: '이번 반기 남은 기간 휴직하고 치료를 받습니다. 그해 목표와 승진 심사에 불리합니다.',
    leaveNews: '이번 반기는 휴직하고 치료를 받습니다.',
    backFromSick: '다시 출근했습니다.',
    yearEndHead: '년차를 마쳤습니다',
    letter: '올해 들은 한마디', knowHead: '올해 얻은 노하우', knowBody: '한 장을 고릅니다.',
    assignHead: '올해를 어떻게 꾸려 갈까요', assignBody: '비번 쓰는 법과 승진 방식을 고릅니다.',
    offLabel: '비번 쓰는 법', promoLabel: '승진 방식', offNow: '올해 비번', promoNow: '올해 승진 방식',
    fixedDuty: '이미 정해졌습니다', assignGo: '이렇게 합니다',
    skipHead: '세월', skipGo: '다음 해로',
    forkHead: '4년차 9월, 갈림길',
    forkBody: '소방교가 되었습니다. 일할 분야를 정합니다.',
    forkGo: '이 길로 갑니다',
    endHead: '소방관 생활을 마쳤습니다',
    newGame: '새 게임', restYears: '쉬어 간 해', sickCount: '쉬어 간 횟수',
    stage: '단계', realTag: '실제 제도', warnTag: '예고했던 일', dilemmaPrefix: '', none: '없음',
    restYearMark: '휴직한 해', lockedTip: '',
    bookHead: '제도 도감', growthHead: '성장', tasksHead: '출동', deepHead: '깊게 보기',
    taskDone: '제대로 마침', taskPassed: '빨리 마침', taskMissed: '출동 늦음', missed: '출동 늦음', riskHit: '뒤탈이 생겼습니다',
    knowOwned: '가진 노하우', roomItems: '센터에 생긴 것', nextStage: '다음 단계까지',
    stars: '근무 기록', tutDone: '마쳤습니다', laterWord: '나중에', nothing: '',
    lateTask: '빨리 넘긴 일이 다시 돌아왔습니다.',
    grades: ['가', '양', '우', '수'],
    rankNames: { s0: '소방사', s1: '소방교', s2: '소방장', s3: '소방위', s4: '소방경' },
    rankNow: '계급', postNow: '자리',
    promoHead: '승진', promoWords: ['낮음', '보통', '높음'], promoNext: '다음 승진',
    promoKeep: '근속 연한을 채워 {r}{으로} 승진했습니다.',
    promoEarly: '{how} {r}{으로} 일찍 승진했습니다.', promoExam: '승진시험에 붙어', promoReview: '심사승진으로',
    promoBlocked: '징계 기록 때문에 이번 승진이 한 해 늦어졌습니다.',
    examFail: '승진시험 합격자 명단에 이름이 없었습니다.', reviewFail: '이번 심사승진 명단에 이름이 없었습니다.',
    chiefOk: '소방경 승진 명단에 이름이 올랐습니다.', chiefNo: '소방경 승진 명단에 이름이 없었습니다. 소방위로 남습니다.',
    probOk: '시보 기간을 마치고 정규 임용되었습니다.',
    probLate: '정규 임용은 되었지만 근무성적이 \'가\'로 남았습니다. 첫 승진이 한 해 늦어집니다.',
    auditHead: '감사',
    auditFound: '감사에서 {what} 일이 드러났습니다. 징계를 받았고 평정이 깎였습니다. 다음 승진이 늦어집니다.',
    auditHonest: '그동안 규정대로 남겨 둔 기록이 있어 감사가 짧게 끝났습니다.',
    auditClean: '올해 감사는 지적 없이 끝났습니다.',
    yearBig: '올해 큰 출동', yearDone: '제대로 마친 출동', yearGrade: '근무성적', yearReady: '해 끝 준비',
    waitNews: '출동을 마치는 동안 「{t}」 일이 기다렸습니다.',
    readyNow: '준비', readyWord: ['모자람', '보통', '갖춰짐'],
    bigHead: '큰 출동', bigTag: '큰 출동', bigOkWord: '잘 마침', bigBadWord: '어려웠음',
    talkHead: '마음에 남은 출동', talkTag: '마음건강',
    endLeanHead: '고른 쪽'
  };

  /* ---------- 달력 ---------- */
  D.MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];
  /* 3조1교대(당번·비번·휴무)를 한 주 = 한 칸으로 줄여 돌린다 [설계]. 휴무는 cost 0 이라 엔진이 출동을 0.3배로 줄인다 */
  D.SHIFT = {
    weeks: {
      duty: { name: '당번', cost: 1.2, regen: 0.4 },
      off:  { name: '비번', cost: 0.6, regen: 2.2 },
      rest: { name: '휴무', cost: 0.0, regen: 4.0 }
    }
  };

  /* ---------- 숫자 균형 [설계] ---------- */
  D.BAL = {
    weeksPerMonth: 4,
    stageRegen: 0.1,
    pendingStress: 0.4,
    evalCarry: 0.3, evalBase: 55,
    sickHp: 55, leaveHp: 100,
    stages: [0, 40, 110, 220, 370, 560],
    /* 일 생김(단계·길·근무 주·달 깃발이 배율을 곱함). 앞 키가 조금 먼저 뽑힌다 */
    rates: { ems: 0.13, drill: 0.08, gear: 0.07, minor: 0.08, rescue: 0.07, fire: 0.05, bee: 0.05, paper: 0.07, safety: 0.05 },
    monthBusy: { 3: 1.0, 4: 1.05, 5: 1.0, 6: 1.05, 7: 1.1, 8: 1.1, 9: 1.0, 10: 1.0, 11: 1.0, 12: 1.1, 1: 1.15, 2: 1.0 },
    /* 준비 */
    readyStart: 35, readyDecay: 0.5,
    /* 큰 출동: 해마다 정한 주 ±1, 결과 확률 = base + 준비 × ready + (숙련 단계 − 3) × lv + 선택지 보정 */
    bigWeeks: [22], bigWeeks1: [30], bigTwice: { y12: [13, 33] }, big: { base: 0.22, ready: 0.0065, lv: 0.04, cost: 10, min: 0.08, max: 0.95 },
    /* 마음에 남은 출동 창이 오는 수(한 판 세 번까지) */
    talkAt: [2, 4, 7],
    auditWeek: 40, auditFrom: 2, honestEval: 2,
    exam: { base: 0.12, study: 0.011, lv: 0.05, col: -0.1 },
    review: { at: 72, per: 0.03, max: 0.55 },
    chief: { base: 0.32, eval: 0.025, team: 0.004, col: -0.08 },
    eduWeeks: [6, 14, 22, 30, 38],
    skipCoin: 0.6
  };
  D.COLLAPSE = { sickWeeks: 3 };

  /* ---------- 출동·일 카드 ---------- */
  D.TASKS = {
    ems: { name: '구급 출동', icon: 'heart',
      good: { hp: -6, cit: 1.5, skill: 2.0 }, quick: { hp: -2, risk: { p: 0.18, eval: -5, spawn: 'paper', news: '짧게 마친 구급 출동에 보호자 민원이 들어왔습니다. 경위서를 씁니다.' } },
      miss: { hp: -9, cit: -7, eval: -5 }, titles: ['결마루아파트 구급'] },
    minor: { name: '비응급·취객 구급', icon: 'moon',
      good: { hp: -5, cit: 1, skill: 1.0 }, quick: { hp: -1.6, risk: { p: 0.22, hp: -4, team: -2, news: '짧게 돌아서려다 실랑이가 길어졌습니다. 팀원이 대신 나섰습니다.' } },
      miss: { hp: -6, cit: -4 }, titles: ['시장 입구 취객 신고'] },
    rescue: { name: '구조 출동', icon: 'bolt',
      good: { hp: -6, cit: 1.5, skill: 2.2 }, quick: { hp: -2, risk: { p: 0.2, eval: -4, news: '현장 정리가 덜 되어 다시 나가 확인했습니다.' } },
      miss: { hp: -8, cit: -6, eval: -4 }, titles: ['승강기 멈춤'] },
    bee: { name: '생활안전', icon: 'sun',
      good: { hp: -4, cit: 1.5, skill: 0.6 }, quick: { hp: -1.6, risk: { p: 0.3, cit: -3, spawn: 'bee', news: '같은 집에서 벌집 신고가 다시 왔습니다.' } },
      miss: { hp: -5, cit: -4 }, titles: ['처마 밑 벌집'] },
    fire: { name: '화재 출동', icon: 'bolt',
      good: { hp: -8, skill: 2.5, eval: 1 }, quick: { hp: -3, risk: { p: 0.2, eval: -7, cit: -2, news: '잔불 정리를 짧게 한 현장에서 연기가 다시 났습니다. 재출동했습니다.' } },
      miss: { hp: -9, eval: -7, cit: -6 }, titles: ['상가 쓰레기 화재'] },
    gear: { name: '장비 점검', icon: 'flag',
      good: { hp: -4, ready: 5, skill: 0.4 }, quick: { hp: -1.5, ready: 1, risk: { p: 0.25, ready: -5, eval: -2, news: '점검표에 빈칸이 있던 호흡기가 충전이 덜 되어 있었습니다.' } },
      miss: { hp: -5, ready: -4, eval: -3 }, titles: ['공기호흡기 점검'] },
    drill: { name: '훈련', icon: 'run',
      good: { hp: -5, ready: 6, skill: 1.2, drl: 1 }, quick: { hp: -1, ready: 1, risk: { p: 0.3, eval: -2, news: '훈련 시간이 이수 기준에 모자랐습니다.' } },
      miss: { hp: -5, eval: -3 }, titles: ['방수 훈련'] },
    paper: { name: '보고·구급 일지', icon: 'note',
      good: { hp: -3, eval: 1, skill: 0.4 }, quick: { hp: -1.6, risk: { p: 0.25, eval: -4, spawn: 'paper', news: '짧게 쓴 일지가 내용이 모자라 돌아왔습니다.' } },
      miss: { hp: -5, eval: -5 }, titles: ['구급 일지'] },
    safety: { name: '안전교육·점검', icon: 'doc',
      good: { hp: -3, cit: 2, skill: 0.5 }, quick: { hp: -1, risk: { p: 0.25, eval: -4, news: '점검 지적 사항 하나를 적지 않아 다시 나갔습니다.' } },
      miss: { hp: -5, cit: -3 }, titles: ['어린이집 안전교육'] }
  };
  /* 단계 0 소방사(1~2년차), 1 소방교(4~6), 2 소방장(9~12), 3 소방위 팀장(16~20), 4 소방경 센터장(24). 14자 안쪽 */
  D.TITLES_BY_TIER = {
    ems: [
      ['결마루아파트 구급', '쓰러진 어르신 신고', '가슴 통증 신고', '계단에서 넘어짐', '열이 높은 아이'],
      ['심정지 의심 신고', '교통사고 환자 이송', '숨이 찬 어르신', '공사장 구급 신고', '열사병 의심 신고'],
      ['다수 환자 이송', '병원 재이송', '야간 구급 연속', '신임과 구급 출동'],
      ['구급 공백 메우기', '팀 구급 출동 지원', '병원 선정 협의'],
      ['구급 출동 지연 검토', '구급차 배치 협의']
    ],
    minor: [
      ['시장 입구 취객 신고', '정류장 비응급 신고', '같은 번호 구급 요청', '감기 증상 이송 요구', '편의점 앞 취객'],
      ['반복 신고 어르신', '미이송 확인서', '병원 가기 싫다는 환자', '술자리 다툼 구급'],
      ['반복 신고자 상담', '비응급 신고 안내', '주취자 경찰 인계'],
      ['반복 신고 대책 회의', '폭언 보고 결재'],
      ['비응급 출동 통계 보고']
    ],
    rescue: [
      ['승강기 멈춤', '문 개방 요청', '교통사고 구조', '아이가 방에 갇힘', '물빛천 고립 신고'],
      ['산길 길 잃음 신고', '차량 끼임 구조', '공사장 고립', '물빛천 수난 신고', '지하 주차장 침수'],
      ['야간 산악 구조', '신임과 구조 출동', '고층 승강기 구조'],
      ['구조 현장 지휘', '합동 구조 협의'],
      ['구조대 지원 요청']
    ],
    bee: [
      ['처마 밑 벌집', '놀이터 벌집', '길 잃은 개 신고', '베란다 비둘기', '전깃줄 걸린 연'],
      ['학교 운동장 벌집', '고양이 구조 요청', '멧돼지 출몰 신고', '말벌집 제거'],
      ['벌집 출동 순번', '생활안전 신고 몰림'],
      ['생활안전 출동 배분'],
      ['생활안전 민원 회의']
    ],
    fire: [
      ['상가 쓰레기 화재', '음식물 탄 냄새', '차량 엔진룸 연기', '들판 불', '빌라 경보 울림'],
      ['주택 화재 신고', '공장 연기 신고', '산 아래 불', '지하 상가 경보', '잔불 재발화'],
      ['상가 화재 진압', '야간 창고 화재', '신임과 화재 출동'],
      ['화재 현장 지휘', '진압 대원 배치'],
      ['화재 대응 단계 판단']
    ],
    gear: [
      ['공기호흡기 점검', '펌프차 점검', '방화복 세탁', '호스 정리', '구급 약품 확인'],
      ['구조 장비 점검', '장비 대장 정리', '사다리 점검', '구급차 소독'],
      ['후배 점검표 확인', '장비 교체 요청', '호흡기 충전 순번'],
      ['팀 장비 점검 결재', '장비 예산 의견'],
      ['센터 장비 교체 계획']
    ],
    drill: [
      ['방수 훈련', '장비 착용 훈련', '심폐소생술 실습', '사다리 훈련', '체력 단련'],
      ['수난 구조 훈련', '야간 진압 훈련', '구급 교육 이수', '구조 매듭 실습', '합동 훈련'],
      ['신임 훈련 지도', '소방기술경연 연습', '팀 대응 훈련'],
      ['팀 훈련 계획', '합동 훈련 지휘'],
      ['센터 합동 훈련', '관리자 교육']
    ],
    paper: [
      ['구급 일지', '출동 보고서', '인수인계 메모', '장비 사용 기록', '훈련 일지'],
      ['화재 현장 기록', '구조 활동 보고', '미이송 기록', '폭언 피해 보고'],
      ['후배 일지 검토', '출동 통계 정리', '공상 신청 서류'],
      ['팀 근무 일지 결재', '근무성적 의견', '출동 지연 경위서'],
      ['센터 운영 보고', '관내 출동 분석', '인력 운용 계획']
    ],
    safety: [
      ['어린이집 안전교육', '시장 소화기 점검', '심폐소생술 교육 지원', '경로당 안전 안내'],
      ['다중이용시설 점검', '학교 대피 훈련', '숙박업소 점검', '축제장 안전 점검'],
      ['명절 전 불시 점검', '주민 안전교육', '공장 소방시설 확인'],
      ['점검 계획 결재', '의용소방대 협의'],
      ['관내 예방 계획 회의', '주민 간담회']
    ]
  };

  /* ---------- 첫 안내 8단계 (1년차 첫 달) ---------- */
  D.TUTORIAL = [
    { id: 'arrive', icon: 'room', scene: 'arrive', name: '전입 인사', btn: '인사하기',
      what: '센터장에게 인사하고 2팀 책상에 이름표를 놓습니다.',
      why: '팀이 정해져야 근무표에 내 이름 자석이 붙습니다.' },
    { id: 'roster', icon: 'board', scene: 'roster', name: '근무표 보기', btn: '근무표 보기',
      what: '근무표 판에서 당번·비번·휴무 칸과 내 이름을 찾습니다.',
      why: '세 칸이 돌아가며 24시간 근무와 쉬는 날이 정해집니다.' },
    { id: 'suit', icon: 'flag', scene: 'suit', name: '방화복 맞추기', btn: '입어 보기',
      what: '걸이에서 내 방화복과 헬멧을 찾아 크기를 맞춥니다.',
      why: '출동 벨이 울리면 정해진 자리에서 바로 입고 차에 타야 합니다.' },
    { id: 'mask', icon: 'sun', scene: 'mask', name: '호흡기 점검', btn: '점검하기',
      what: '공기호흡기 충전 선반에서 압력 표시와 점검표를 확인합니다.',
      why: '장비는 쓰지 않는 날에도 점검해야 큰 출동 때 그대로 씁니다.' },
    { id: 'truck', icon: 'car', scene: 'truck', name: '펌프차 점검', btn: '점검하기',
      what: '선임 서 소방장과 펌프차를 한 바퀴 돌며 실린 장비를 셉니다.',
      why: '빠진 장비가 있으면 현장에서 다시 가지러 올 수 없습니다.' },
    { id: 'bell', icon: 'bell', scene: 'bell', name: '첫 출동 벨', btn: '출동하기',
      what: '첫 출동 지령은 구급입니다. 구급차 뒷자리에 탑니다.',
      why: '출동의 대부분은 구급입니다. 화재 출동은 그보다 훨씬 드뭅니다.' },
    { id: 'report', icon: 'note', scene: 'report', name: '첫 구급 일지', btn: '일지 쓰기',
      what: '도착 시각, 한 일, 이송한 병원을 순서대로 적습니다.',
      why: '일지가 있어야 같은 분이 다시 신고했을 때 지난번 일을 압니다.' },
    { id: 'handover', icon: 'team', scene: 'handover', name: '교대 인계', btn: '인계하기',
      what: '다음 팀에 점검이 남은 장비와 지켜볼 신고를 메모로 넘깁니다.',
      why: '24시간 근무가 끝날 때 끊긴 정보는 다음 출동에서 시간을 잡아먹습니다.' }
  ];
  D.TUTORIAL_DONE = '첫 달 근무를 마쳤습니다.';

  /* ---------- 센터에 놓이는 물건(장면 키) ---------- */
  D.SCENE = [
    { id: 'arrive', name: '이름표', step: 'arrive' },
    { id: 'roster', name: '근무표 판', step: 'roster' },
    { id: 'suit', name: '내 방화복', step: 'suit' },
    { id: 'mask', name: '공기호흡기 충전 선반', step: 'mask' },
    { id: 'truck', name: '펌프차 점검표', step: 'truck' },
    { id: 'bell', name: '출동 지령 스피커', step: 'bell' },
    { id: 'report', name: '구급 일지철', step: 'report' },
    { id: 'handover', name: '인수인계 메모판', step: 'handover' },
    { id: 'books', name: '소방 책장', when: { study: 30 } },
    { id: 'trophy', name: '소방기술경연 상패', when: { drl: 16 } },
    { id: 'cert', name: '표창 액자', when: { honest: 2 } },
    { id: 'letter', name: '시민 감사 편지', when: { flag: 'thanks' } }
  ];

  /* ---------- 대표 해 ---------- */
  D.STAGES = [
    { id: 'y1', year: 1, short: '1', goal: '시보 기간을 마치고 정규 임용됩니다.', opens: ['안내 8단계', '출동 카드', '큰 출동'] },
    { id: 'y2', year: 2, short: '2', goal: '큰 출동에 대비해 준비를 쌓습니다.', opens: ['비번 쓰는 법', '마음에 남은 출동'] },
    { id: 'y4', year: 4, short: '4', goal: '소방교가 되어 일할 분야를 정합니다.', opens: ['승진 방식', '갈림길'] },
    { id: 'y6', year: 6, short: '6', goal: '고른 분야에서 한 해를 해냅니다.', opens: ['분야마다 다른 큰 출동'] },
    { id: 'y9', year: 9, short: '9', goal: '선임으로 팀의 신뢰를 얻습니다.', opens: ['후배', '후배와 함께 가는 큰 출동'] },
    { id: 'y12', year: 12, short: '12', goal: '큰 출동을 무사히 치릅니다.', opens: ['옮길 기회'] },
    { id: 'y16', year: 16, short: '16', goal: '팀장으로 팀 전체의 준비를 챙깁니다.', opens: ['들어갈지 기다릴지 정하는 지휘'] },
    { id: 'y20', year: 20, short: '20', goal: '소방경 심사 대상이 됩니다.', opens: ['근무성적 매기기'] },
    { id: 'y24', year: 24, short: '24', goal: '센터 전체를 맡고 바깥에 설명합니다.', goal2: '마지막 해를 마치고 정년까지 어디서 일할지 정합니다.', opens: ['센터 예산', '결말'] }
  ];
  D.POSTS = {
    y1: '푸른결119안전센터 2팀', y2: '푸른결119안전센터 2팀',
    y4: { fire: '푸른결센터 진압대', rescue: '가온구조대', ems: '푸른결센터 구급대', admin: '가온소방서 예방과', none: '푸른결119안전센터 2팀' },
    y6: { fire: '푸른결센터 진압대', rescue: '가온구조대', ems: '푸른결센터 구급대', admin: '가온소방서 예방과', none: '푸른결119안전센터 2팀' },
    y9: { fire: '진압대 선임', rescue: '가온구조대 선임', ems: '구급대 선임', admin: '예방과 선임', none: '푸른결센터 선임' },
    y12: { fire: '진압대 선임', rescue: '가온구조대 선임', ems: '구급대 선임', admin: '예방과 선임', none: '푸른결센터 선임' },
    y16: { fire: '진압팀장', rescue: '구조대 팀장', ems: '구급팀장', admin: '예방 담당 팀장', none: '푸른결센터 팀장' },
    y20: { fire: '진압팀장', rescue: '구조대 팀장', ems: '구급팀장', admin: '예방 담당 팀장', none: '푸른결센터 팀장' },
    y24: { chief: '푸른결119안전센터장', fire: '진압팀장', rescue: '구조대 팀장', ems: '구급팀장', admin: '예방 담당 팀장', none: '푸른결센터 팀장' }
  };
  D.SKIPS = [
    { from: 2, to: 4, text: '3년차에는 같은 팀에서 당번을 이어 가며 관내 골목과 소화전 자리를 다 외웠습니다.', fx: { skill: 15 } },
    { from: 4, to: 6, text: '5년차에는 고른 분야의 교육을 받으며 출동과 훈련을 오갔습니다.', fx: { skill: 24 } },
    { from: 6, to: 9, text: '7~8년차에는 신임 둘이 팀에 들어와 처음으로 점검표를 나눠 맡겼습니다.', fx: { skill: 27 } },
    { from: 9, to: 12, text: '10~11년차에는 후배 둘의 일지를 봐 주며 지냈습니다.', fx: { skill: 24 } },
    { from: 12, to: 16, text: '13~15년차에는 팀 선임으로 훈련 계획과 장비 대장을 맡았습니다.', fx: { skill: 36 } },
    { from: 16, to: 20, text: '17~19년차에는 팀장으로 근무표를 짜고 팀원 다섯의 결재를 맡았습니다.', fx: { skill: 33 } },
    { from: 20, to: 24, text: '21~23년차에는 소방서 회의에 팀 자료를 들고 다녔습니다.', fx: { skill: 33 } }
  ];

  /* ---------- 반기 카드(3월·9월) ---------- */
  D.CARDS = [
    { id: 'pt', name: '체력 단련', icon: 'run', cost: -0.6, from: 1,
      gain: { skill: 0.1 }, eff: '체력 5주에 +3', risk: '비번 날 아침 두 시간이 사라집니다' },
    { id: 'rsc', name: '구조 훈련 반', icon: 'bolt', cost: 0.6, from: 1, until: 4,
      gain: { rsc: 1, ready: 0.12, skill: 0.15 }, eff: '구조 훈련 주마다 +1(구조 길 조건), 준비 8주에 +1', risk: '휴무 날 훈련탑에 나갑니다' },
    { id: 'emt', name: '구급 교육', icon: 'heart', cost: 0.5, from: 1, until: 4,
      gain: { emt: 1, skill: 0.15 }, eff: '구급 교육 주마다 +1(구급 길 조건)', risk: '당번 뒤에도 교재를 폅니다' },
    { id: 'gearHabit', name: '장비 정비 습관', icon: 'flag', cost: 0.45, from: 1,
      gain: { ready: 0.15 }, mod: { risk: 0.85 }, eff: '준비 7주에 +1, 빨리 처리 뒤탈 15% 줄어듦', risk: '교대 전 30분을 점검에 씁니다' },
    { id: 'teamtalk', name: '팀 회의 고정', icon: 'team', cost: 0.45, from: 1,
      gain: { team: 0.3 }, mod: { rate: { paper: 1.1 } }, eff: '팀 신뢰 10주에 +3', risk: '회의록 쓰는 일이 10% 늘어납니다' },
    { id: 'rest', name: '연가 나눠 쓰기', icon: 'rest', cost: -1.8, from: 1, rest: true,
      gain: { skill: -0.1, eval: -0.03, ready: -0.1 }, eff: '체력 주마다 +2', risk: '근무를 비우는 날이 늘어 평정과 준비가 조금 깎입니다' },
    { id: 'mind', name: '마음건강 상담', icon: 'sun', cost: -0.5, from: 2,
      gain: { heavy: -0.05, ready: -0.05 }, eff: '체력 2주에 +1, 마음에 남은 출동이 천천히 줄어듦', risk: '상담 날 훈련 하나를 빠집니다' },
    { id: 'safetyCard', name: '안전교육 지원', icon: 'doc', cost: 0.4, from: 2,
      gain: { cit: 0.15 }, mod: { rate: { safety: 1.25 } }, eff: '시민 신뢰 7주에 +1', risk: '안전교육·점검 일이 25% 늘어납니다' },
    { id: 'exam', name: '승진시험 공부', icon: 'cap', cost: 0.7, from: 4,
      gain: { study: 1, skill: 0.1 }, eff: '시험 공부 주마다 +1(승진시험에 들어감)', risk: '비번·휴무 날에 책을 폅니다' },
    { id: 'mentor', name: '후배 가르치기', icon: 'kid', cost: 0.55, from: 9,
      gain: { team: 0.25, skill: 0.2 }, eff: '팀 신뢰 4주에 +1, 숙련 5주에 +1', risk: '내 일지는 퇴근 뒤에 씁니다' }
  ];

  /* ---------- 비번 쓰는 법(2년차부터), 승진 방식(4년차부터) ---------- */
  D.OFFS = [
    { id: 'rest', name: '비번은 쉰다', warn: '비번 주 5번에 체력 +4, 준비는 그대로 줄어듦', shiftRegen: { off: 0.8 } },
    { id: 'drill', name: '비번 훈련 모임', warn: '준비 10주에 +3, 팀 신뢰 20주에 +1, 비번 주 5번에 체력 −4', shiftRegen: { off: -0.8 }, gainMod: { ready: 0.3, team: 0.05 } },
    { id: 'half', name: '반은 쉬고 반은 훈련', warn: '준비 8주에 +1, 비번 주 10번에 체력 −3', shiftRegen: { off: -0.3 }, gainMod: { ready: 0.13 } }
  ];
  D.PROMOS = [
    { id: 'review', name: '근속·심사 기다림', warn: '평정 72를 넘으면 심사로 일찍 오를 수 있고, 아니면 근속 연한대로' },
    { id: 'exam', name: '승진시험 준비', warn: '주마다 체력이 조금 더 들고, 11월 시험에 붙으면 근속보다 일찍 진급', regen: -0.25 }
  ];
  D.ASSIGN_META = { off: { from: 2, first: 'half' }, promo: { from: 4, first: 'review' } };

  D.WARN_EVENTS = [
    { id: 'off_rest', when: { off: 'rest', week: 18 }, p: 0.6, text: '훈련 모임에 몇 번 빠지자 장비 순서가 손에 덜 익었습니다.', fx: { ready: -4 }, okText: '쉬는 날에도 점검표는 한 번씩 넘겨 보았습니다.' },
    { id: 'off_drill', when: { off: 'drill', week: 20 }, p: 0.6, text: '비번 훈련이 이어져 무릎이 시큰거렸습니다.', fx: { hp: -5 }, okText: '훈련 뒤 스트레칭을 빼먹지 않았습니다.' },
    { id: 'off_drill2', when: { off: 'drill', week: 36 }, text: '훈련 모임에서 맞춘 순서 덕에 장비 착용 시간이 줄었습니다.', fx: { ready: 3, team: 1 } },
    { id: 'off_half', when: { off: 'half', week: 28 }, p: 0.5, text: '훈련 날과 개인 약속이 겹쳐 둘 다 늦었습니다.', fx: { hp: -2, team: -1 }, okText: '훈련 날은 미리 달력에 적어 두었습니다.' },
    { id: 'ex_night', when: { promo: 'exam', week: 26 }, p: 0.6, text: '시험 공부와 당번이 겹쳐 팀 훈련에 두 번 빠졌습니다.', fx: { team: -3, ready: -2 }, okText: '팀원들이 시험 기간 당번을 바꿔 주었습니다.' },
    { id: 'rv_eval', when: { promo: 'review', week: 22 }, p: 0.5, text: '심사 철이 다가오자 팀장이 올해 출동 기록을 챙기라고 합니다.', fx: { hp: -2 }, spawn: ['paper'], okText: '올해 기록을 미리 정리해 두었습니다.' }
  ];

  /* ---------- 노하우 ---------- */
  D.KNOWHOW = [
    { id: 'dutySleep', name: '당번 뒤 잠 규칙', icon: 'moon', text: '당번 주 5번에 체력이 3 더 돌아옵니다.', mod: { shiftRegen: { duty: 0.6 } } },
    { id: 'logTpl', name: '구급 일지 틀', icon: 'doc', text: '보고·구급 일지에 드는 체력이 30% 줄어듭니다.', mod: { cost: { paper: 0.7 } } },
    { id: 'bellOrder', name: '출동 벨 순서', icon: 'bell', text: '구급 출동 마감이 1주 늘어납니다.', mod: { dueTask: { ems: 1 } } },
    { id: 'minorTalk', name: '취객 응대 요령', icon: 'moon', text: '비응급·취객 구급에 드는 체력이 25% 줄어듭니다.', mod: { cost: { minor: 0.75 } } },
    { id: 'beeKit', name: '벌집 장비 상자', icon: 'sun', text: '생활안전 출동에 드는 체력이 30% 줄어듭니다.', mod: { cost: { bee: 0.7 } } },
    { id: 'checkList', name: '점검표 순서', icon: 'flag', text: '장비 점검에 드는 체력이 30% 줄어듭니다.', mod: { cost: { gear: 0.7 } } },
    { id: 'hoseRoll', name: '호스 정리 습관', icon: 'flag', text: '준비가 주마다 줄어드는 양이 25% 줄어듭니다.', mod: {} },
    { id: 'memo', name: '인계 메모', icon: 'note', text: '빨리 처리한 일의 뒤탈이 25% 줄어듭니다.', mod: { risk: 0.75 } },
    { id: 'askTeam', name: '팀원에게 묻기', icon: 'team', text: '팀 신뢰가 8주에 1씩 올라갑니다.', mod: { gain: { team: 0.12 } } },
    { id: 'faces', name: '동네 얼굴 익히기', icon: 'heart', text: '시민 신뢰가 8주에 1씩 올라갑니다.', mod: { gain: { cit: 0.12 } } },
    { id: 'restWhole', name: '휴무는 통째로', icon: 'sun', text: '휴무 주 2번에 체력이 3 더 돌아옵니다.', mod: { shiftRegen: { rest: 1.5 } } },
    { id: 'drillPlan', name: '훈련 일정 묶기', icon: 'run', text: '훈련 마감이 1주 늘어납니다.', mod: { dueTask: { drill: 1 } } }
  ];

  /* 고른 선택이 남기는 지속 효과 */
  D.FLAGS = {
    st0: { due: 2, gainMul: { skill: 1.3 }, rate: { ems: 1.0, minor: 1.2, rescue: 0.9, bee: 1.0, fire: 0.9, gear: 1.0, drill: 1.6, paper: 0.7, safety: 0.6 } },
    st1: { gainMul: { skill: 1.05 }, rate: { ems: 1.1, minor: 1.0, rescue: 1.1, fire: 1.0, drill: 0.9, paper: 1.0 } },
    st2: { cost: { all: 1.25 }, rate: { ems: 1.0, minor: 0.9, rescue: 1.0, fire: 1.0, drill: 0.9, paper: 1.4, safety: 1.1 } },
    st3: { cost: { all: 1.4 }, rate: { ems: 0.8, minor: 0.6, rescue: 0.8, bee: 0.6, fire: 0.9, drill: 1.0, paper: 1.7, safety: 1.2 } },
    st4: { cost: { all: 1.5 }, rate: { ems: 0.7, minor: 0.5, rescue: 0.7, bee: 0.5, fire: 0.8, gear: 0.9, drill: 0.9, paper: 1.9, safety: 1.4 } },
    /* 길(pack 이 켬) */
    pc_fire: { rate: { fire: 1.9, drill: 1.3, gear: 1.2, ems: 0.6, minor: 0.6, rescue: 0.8 } },
    pc_rescue: { rate: { rescue: 2.3, drill: 1.2, ems: 0.5, minor: 0.4, fire: 0.8, bee: 1.4 } },
    pc_ems: { rate: { ems: 1.7, minor: 1.7, rescue: 0.4, fire: 0.3, bee: 0.4, paper: 1.2 } },
    pc_admin: { rate: { safety: 3.2, paper: 1.4, ems: 0.2, minor: 0.2, rescue: 0.2, fire: 0.25, bee: 0.3, drill: 0.6, gear: 0.6 } },
    /* 다음 주 근무(pack 이 켬) */
    w_duty: { rate: { ems: 1.35, minor: 1.4, rescue: 1.3, fire: 1.3, bee: 1.2, gear: 1.1, drill: 0.8, paper: 0.9, safety: 0.6 } },
    w_off: { rate: { ems: 0.5, minor: 0.5, rescue: 0.5, fire: 0.5, bee: 0.5, gear: 0.8, drill: 1.1, paper: 0.8, safety: 0.9 } },
    /* 철(pack 이 켬) */
    m_summer: { rate: { bee: 2.8, ems: 1.1 } },
    m_winter: { rate: { fire: 1.6, bee: 0.1 } },
    m_alert: { rate: { fire: 1.3, ems: 1.15 }, shiftRegen: { rest: -0.8 } },
    /* 늘 켜진 것: 구급·화재는 마감이 짧다 */
    ff: { dueTask: { ems: -2, fire: -2, rescue: -1 } },
    calm: { shiftRegen: { rest: -1.3, off: -0.5 } },
    /* 상담을 받는 4주: 현장 출동이 거의 오지 않는다 */
    talkOff: { rate: { ems: 0.1, minor: 0.1, rescue: 0.1, fire: 0.1, bee: 0.2 } },
    /* 딜레마가 남기는 것 */
    y_teamShort: { rate: { ems: 1.1, minor: 1.1, fire: 1.1 } },
    y_quietLeave: { rate: { ems: 1.1, rescue: 1.1, paper: 1.1 } },
    y_newShift: { shiftRegen: { rest: 1.2 }, rate: { ems: 1.1, fire: 1.1 } },
    y_delayBaby: { regen: -0.25 },
    y_dayWork: { rate: { safety: 1.6, paper: 1.3, ems: 0.6, fire: 0.6 }, gainMul: { skill: 0.8 } },
    y_stayLong: { regen: -0.12 },
    y_dutyCut: { shiftRegen: { duty: 0.9 } },
    y_drillCut: { regen: 0.15 },
    y_bRest: { regen: 0.15 },
    y_bEdu: { gain: { cit: 0.1 }, rate: { safety: 1.2 } },
    y_bGear: {},
    y_quotaEasy: { rate: { safety: 1.15 } },
    y_wordWhy: { rate: { paper: 1.15 } },
    oldLink: { rate: { minor: 0.92 } },
    seoMind: { regen: 0.1 },
    jinHabit: { gainMul: { skill: 1.06 } },
    hpCap: {}
  };

  /* ---------- 올해 목표 ----------
     kind: res | probation(훈련 이수 n + 징계 0 + 평정 40) | lv | path6(길마다) | bigYr(올해 잘 마친 큰 출동) */
  D.GOALS = {
    y1: { text: '정규 임용: 훈련 이수 3건(평정 양 이상)', kind: 'probation', target: 3 },
    y2: { text: '준비 78', kind: 'res', id: 'ready', target: 78 },
    y4: { text: '시민 신뢰 82', kind: 'res', id: 'cit', target: 82 },
    y6: { text: '길마다', kind: 'path6', target: 1,
      fire: { text: '준비 72', kind: 'res', id: 'ready', target: 72 }, rescue: { text: '올해 구조 출동 10건 제대로', kind: 'yrTask', task: 'rescue', target: 10 },
      ems: { text: '올해 구급 출동 16건 제대로', kind: 'yrTask', task: 'ems', target: 16 }, admin: { text: '올해 안전교육·점검 12건 제대로', kind: 'yrTask', task: 'safety', target: 12 } },
    y9: { text: '팀 신뢰 70', kind: 'res', id: 'team', target: 70 },
    y12: { text: '큰 출동 2번 잘 마침', kind: 'bigYr', target: 2 },
    y16: { text: '준비 70', kind: 'res', id: 'ready', target: 70 },
    y20: { text: '평정 63', kind: 'res', id: 'eval', target: 63 },
    y24: { text: '시민 신뢰 78', kind: 'res', id: 'cit', target: 78 }
  };

  /* ---------- 딜레마 ---------- */
  function FL(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function NFL(f) { return function (S) { return !(S.flags && S.flags[f]); }; }
  function FAM(S) { return S.home === 'fam'; }
  function PATH(p) { return function (S) { return S.path === p; }; }
  D.DILEMMAS = [
    /* ===== 소방사(1~2년차): 내 몸과 내 준비 ===== */
    { id: 'f_alarm', year: 1, week: 6, tag: '첫 출동',
      title: '방화복 입는 시간',
      text: '출동 벨이 울렸습니다. 방화복을 입는 데 다른 대원보다 한참 걸립니다. 펌프차는 이미 시동을 걸었습니다.',
      choices: [
        { label: '덜 입은 채로 뛰어 탄다', fx: {}, out: [{ p: 0.4, fx: { ready: -4, team: -2, eval: -2 }, news: '현장에서 장갑 한 짝이 없다는 걸 알았습니다. 팀장에게 주의를 받았습니다.' }, { p: 0.6, fx: {} }], lean: 'field' },
        { label: '순서대로 다 입고 탄다', fx: { ready: 3, eval: -1 }, flag: 'alarmOrder', lean: 'prep' },
        { label: '퇴근 뒤 선임에게 입는 순서를 배운다', fx: { team: 2, hp: -2, eval: -1 }, flag: 'alarmAsk', note: '서 소방장이 순서표를 만들어 줌', lean: 'team' }
      ] },
    { id: 'f_drunk', year: 1, week: 12, tag: '비응급',
      title: '병원에 안 간다는 분',
      text: '시장 입구에 술에 취한 분이 앉아 있습니다. 넘어져 이마가 붉은데 병원에는 안 간다고 합니다. 무전으로 다른 구급 신고가 대기 중입니다.',
      choices: [
        { label: '설득해서 이송한다', fx: { cit: 3, hp: -5 }, wait: 1, flag: 'drunkTake', lean: 'field' },
        { label: '미이송 확인서를 받고 돌아선다', fx: { hp: 1 }, out: [{ p: 0.15, delay: 5, fx: { eval: -6 }, news: '그분이 그날 밤 다시 넘어져 다른 구급대가 이송했습니다.' }, { p: 0.85, fx: {} }], lean: 'self' },
        { label: '가족에게 연락해 맡긴다', fx: { team: 1, hp: -2 }, out: [{ p: 0.6, fx: { cit: 2 }, news: '가족이 와서 모셔 갔습니다.' }, { p: 0.4, fx: { hp: -3 }, news: '연락이 닿지 않아 한참을 더 기다렸습니다.' }], lean: 'rule' },
        { label: '경찰에 보호를 요청한다', fx: { hp: -1, cit: -1 }, note: '대기 신고로 바로 감', out: [{ p: 0.5, fx: { team: 1 }, news: '순찰차가 와서 넘겨받았습니다.' }, { p: 0.5, fx: { team: -2 }, news: '경찰이 늦어 대기 신고가 다른 센터로 넘어갔습니다.' }], lean: 'team' }
      ] },
    { id: 'f_hose', year: 1, week: 20, tag: '점검표',
      title: '미리 채운 점검표',
      text: '선임 서 소방장이 이번 주 장비 점검표는 미리 다 체크해 두자고 합니다. 어제 출동으로 점검을 하나도 못 했습니다.',
      choices: [
        { label: '선임 말대로 체크한다', fx: { team: 3, hp: 1 }, cover: { what: '장비 점검표를 미리 채운', p: 0.3, eval: -8 }, lean: 'team' },
        { label: '밤을 새워 하나씩 점검한다', fx: { ready: 4, hp: -6, team: -2 }, honest: 'own', flag: 'hoseCheck', note: '내년 센터 점검표 순서로 쓰임', lean: 'prep' },
        { label: '못 한 칸은 비우고 사유를 적는다', fx: { eval: 1, ready: -2, team: -1 }, honest: true, lean: 'rule' },
        { label: '같이 점검하자고 부탁한다', fx: { hp: -3, skill: 2, team: 1 }, out: [{ p: 0.6, fx: { ready: 2 }, flag: 'hoseTogether', news: '서 소방장이 투덜대면서도 호흡기 점검을 같이 했습니다.' }, { p: 0.4, fx: { team: -2 }, news: '서 소방장은 그럴 시간이 없다며 먼저 퇴근했습니다.' }], lean: 'team' }
      ] },
    { id: 'f_bee', year: 1, week: 24, tag: '생활안전',
      title: '벌집 다섯 건',
      text: '오후에만 벌집 신고가 다섯 건 쌓였습니다. 펌프차 인원이 벌집에 나가면 구급차 뒤를 받칠 사람이 없습니다.',
      choices: [
        { label: '벌집부터 돈다', fx: { cit: 3, hp: -5 }, out: [{ p: 0.3, fx: { eval: -4 }, news: '그사이 구급 출동에 인원이 모자라 옆 센터가 왔습니다.' }, { p: 0.7, fx: {} }], flag: 'beeFirst', lean: 'field' },
        { label: '구급 대기를 지킨다', fx: { eval: 2, cit: -3 }, lean: 'rule' },
        { label: '의용소방대에 안내를 부탁한다', fx: { team: -1, cit: 1, hp: -1 }, note: '강 대장이 집집에 안내', flag: 'beeKang', lean: 'team' }
      ] },

    { id: 'f_cpr', year: 2, week: 10, tag: '구급',
      title: '가족이 원하는 병원',
      text: '심정지 의심 환자를 싣고 출발하려는데 가족이 멀리 있는 큰 병원으로 가 달라고 합니다. 가까운 응급실은 5분 거리입니다.',
      choices: [
        { label: '가까운 응급실로 간다', fx: { eval: 1, cit: -2 }, honest: 'own', out: [{ p: 0.3, fx: { cit: -2 }, news: '가족이 왜 큰 병원에 가지 않았느냐고 센터에 전화했습니다.' }, { p: 0.7, fx: {} }], lean: 'rule' },
        { label: '가족이 원하는 병원으로 간다', fx: { cit: 3 }, out: [{ p: 0.3, fx: { eval: -6, heavy: 1 }, news: '도착이 늦어진 일을 두고 경위서를 썼습니다.' }, { p: 0.7, fx: {} }], lean: 'field' },
        { label: '의료지도 의사에게 묻는다', fx: { hp: -2, skill: 2, eval: 1 }, note: '출발이 1분 늦음', flag: 'cprGuide', lean: 'prep' }
      ] },
    { id: 'f_hit', year: 2, week: 22, tag: '구급대원 폭행',
      title: '구급차 안에서',
      text: '이송 중인 환자가 술에 취해 나를 밀쳤습니다. 다친 곳은 없습니다. 같이 탄 선임이 어떻게 할지 묻습니다.',
      choices: [
        { label: '폭행 피해로 신고한다', fx: { team: 3, hp: -5 }, spawn: ['paper'], honest: 'own', flag: 'hitReport', note: '서류 일 하나 · 2년 뒤 팀원들도 망설이지 않고 신고함', lean: 'rule' },
        { label: '그냥 넘어간다', fx: { cit: 1 }, out: [{ p: 0.4, delay: 6, fx: { hp: -4, team: -3 }, news: '같은 분이 다른 구급대원에게도 같은 일을 했습니다.' }, { p: 0.6, fx: {} }], lean: 'field' },
        { label: '일지에 적고 병원에 알린다', fx: { eval: 1, hp: -1 }, out: [{ p: 0.25, delay: 6, fx: { team: -2 }, news: '같은 분이 다시 구급차를 불렀습니다.' }, { p: 0.75, fx: {} }], lean: 'team' }
      ] },
    { id: 'f_mate', year: 2, week: 38, tag: '동기',
      title: '잠이 안 온다는 동기',
      text: '동기 문 소방사가 비번 날 연락해 왔습니다. 지난달 큰 출동 뒤로 잠을 잘 못 자고 그만둘까 생각한다고 합니다.',
      choices: [
        { label: '남으라고 붙잡는다', fx: { team: 2, hp: -2 }, note: '50%는 문 소방사가 사직', out: [{ p: 0.5, fx: { team: 2 }, flag: 'munStay', news: '문 소방사가 한 해만 더 해 보겠다고 했습니다.' }, { p: 0.5, fx: { team: -1 }, flag: 'munQuit', news: '문 소방사는 결국 사직서를 냈습니다.' }], lean: 'team' },
        { label: '사직 준비를 돕는다', fx: { hp: -3, team: 1 }, flag: 'munQuit', note: '문 소방사 사직 · 다음 해 팀 인원 −1 · 문과 연락은 이어짐', lean: 'self' },
        { label: '소방서 마음건강 담당에 연결한다', fx: { hp: -1, eval: 2 }, note: '30%는 문 소방사가 사직', out: [{ p: 0.7, fx: { team: 1 }, flag: 'munStay', news: '문 소방사가 상담을 몇 번 받고 남기로 했습니다.' }, { p: 0.3, fx: {}, flag: 'munQuit', news: '문 소방사는 상담을 거절하고 사직서를 냈습니다.' }], lean: 'rule' },
        { label: '팀장에게 근무 조정을 부탁한다', fx: { team: -1, eval: 1 }, note: '40%는 문 소방사가 사직', out: [{ p: 0.6, fx: { team: 2 }, flag: 'munStay', news: '문 소방사의 당번이 한 달 줄었고, 그 뒤 남기로 했습니다.' }, { p: 0.4, fx: { team: -2 }, flag: 'munQuit', news: '문 소방사는 팀장에게 말한 걸 서운해하며 그만두었습니다.' }], lean: 'prep' }
      ] },

    /* ===== 소방교(4~6년차): 내 분야와 준비 ===== */
    { id: 'f_home', year: 4, week: 2, tag: '사는 곳',
      title: '계약이 끝난 원룸',
      text: '원룸 계약이 끝납니다. 센터 가까운 원룸을 다시 얻을지, 출퇴근은 멀어도 가족과 함께 살 집으로 옮길지 정해야 합니다.',
      choices: [
        { label: '센터 가까이 혼자 산다', fx: { hp: 3, coin: -20 }, home: 'one', note: '혼자 사는 집 · 당번 뒤 회복이 빠름', lean: 'prep' },
        { label: '가족과 살 집으로 옮긴다', fx: { hp: -3, coin: -10 }, home: 'fam', note: '가족과 사는 집 · 출퇴근이 길어짐', lean: 'self' },
        { label: '직원 숙소를 신청한다', fx: { team: 2 }, home: 'one', out: [{ p: 0.4, fx: { coin: 10 }, news: '직원 숙소가 나왔습니다. 팀원 둘과 같은 동입니다.' }, { p: 0.6, fx: { coin: -20, hp: -2 }, news: '숙소 순번이 밀려 원룸을 다시 얻었습니다.' }], lean: 'team' }
      ] },
    { id: 'f_teach', year: 4, week: 12, tag: '안전교육',
      title: '당번 다음 날의 교육',
      text: '어린이집 소화기 교육이 당번을 마친 다음 날 아침에 잡혔습니다. 밤새 출동이 네 번 있었습니다.',
      choices: [
        { label: '그대로 가서 한다', fx: { cit: 4, hp: -6 }, flag: 'kidsClass', lean: 'field' },
        { label: '동료에게 대신 부탁한다', fx: { hp: 2, team: -3 }, lean: 'self' },
        { label: '날짜를 바꾸자고 연락한다', fx: { eval: -1, cit: -1 }, out: [{ p: 0.6, fx: { cit: 2 }, flag: 'kidsClass', news: '다음 주로 옮겨 한 시간 내내 아이들 질문을 받았습니다.' }, { p: 0.4, fx: { cit: -2 }, news: '어린이집 일정이 꽉 차 올해 교육은 취소되었습니다.' }], lean: 'rule' }
      ] },
    { id: 'f_old', year: 4, week: 36, tag: '반복 신고',
      title: '일주일에 세 번',
      text: '혼자 사는 어르신이 일주일에 세 번 구급차를 부릅니다. 가 보면 대개 큰 이상은 없고 이야기할 사람을 찾으십니다.',
      choices: [
        { label: '이번에도 이송한다', fx: { hp: -4, cit: 4, skill: 1 }, wait: 1, lean: 'field' },
        { label: '전화로 상태를 묻고 안내한다', fx: { hp: 1 }, out: [{ p: 0.1, fx: { eval: -10, heavy: 1 }, news: '그날은 정말 몸이 안 좋으셨습니다. 다시 신고가 와서 출동했지만 늦었습니다.' }, { p: 0.9, fx: {} }], lean: 'self' },
        { label: '구청 복지 담당에 연계한다', fx: { hp: -4 }, honest: 'own', note: '연결되면 비응급 신고가 계속 8% 줄어듦', out: [{ p: 0.65, fx: { cit: 4 }, flag: 'oldLink', news: '돌봄 서비스가 연결되자 밤 신고가 줄었습니다.' }, { p: 0.35, fx: { team: -1 }, news: '구청에서 아직 대상이 아니라는 답이 왔습니다.' }], lean: 'rule' },
        { label: '의용소방대에 안부 방문을 부탁한다', fx: { team: 1, hp: -1 }, out: [{ p: 0.5, fx: { cit: 3 }, flag: 'oldKang', news: '강 대장이 일주일에 두 번 들르기로 했습니다.' }, { p: 0.5, fx: { cit: -1 }, news: '의용소방대도 사람이 모자라 한 달만 들렀습니다.' }], lean: 'team' }
      ] },
    { id: 'f_swap', year: 4, week: 30, tag: '승진시험', cond: function (S) { return S.assign && S.assign.promo === 'exam'; },
      title: '시험 3주 전',
      text: '승진시험이 3주 남았습니다. 동료가 집안일이 생겼다며 이번 주 당번을 바꿔 달라고 합니다.',
      choices: [
        { label: '바꿔 준다', fx: { team: 4, hp: -3 }, flag: 'y_swapped', note: '시험 합격 확률 −10%p', lean: 'team' },
        { label: '시험 때문에 어렵다고 한다', fx: { team: -3 }, lean: 'self' },
        { label: '팀장에게 대신 설 사람을 묻는다', fx: { team: 1, eval: -1 }, out: [{ p: 0.5, fx: { team: 1 }, news: '다른 팀원이 당번을 바꿔 주었습니다.' }, { p: 0.5, fx: { team: -2 }, flag: 'y_swapped', news: '바꿔 줄 사람이 없어 결국 내가 섰습니다.' }], lean: 'rule' }
      ] },
    { id: 'f_baby', year: 4, week: 40, tag: '가족', cond: FAM,
      title: '아이가 태어났습니다',
      text: '아이가 태어났습니다. 팀은 이미 한 명이 비어 있어 내가 빠지면 당번 하나가 셋이 됩니다.',
      choices: [
        { label: '육아휴직을 낸다', fx: { hp: 20, team: -5 }, flag: 'parental', note: '다음 승진 한 해 늦어짐', lean: 'self' },
        { label: '휴직을 미룬다', fx: { team: 3 }, flag: 'y_delayBaby', note: '올해 회복 4주에 −1', lean: 'team' },
        { label: '일근 부서로 옮겨 달라고 한다', fx: {}, out: [{ p: 0.4, fx: { hp: 8, ready: -6 }, flag: 'y_dayWork', news: '한 해 동안 소방서 행정 지원으로 일근을 합니다.' }, { p: 0.6, fx: { team: -2 }, news: '일근 자리가 나지 않았습니다. 옮겨 달라고 한 일이 팀에 알려졌습니다.' }], lean: 'prep' }
      ] },

    { id: 'f_quota', year: 6, week: 8, tag: '불시 점검',
      title: '점검 건수',
      text: '명절 전 불시 점검을 늘리라는 공문이 왔습니다. 쉬운 곳을 돌면 건수가 나오고, 오래된 상가를 돌면 하루에 두 곳이 한계입니다.',
      choices: [
        { label: '쉬운 곳으로 건수를 채운다', fx: { eval: 4, cit: -3 }, flag: 'quotaEasy', lean: 'self' },
        { label: '오래된 상가 위주로 돈다', fx: { cit: 4, eval: -3, hp: -3 }, flag: 'quotaHard', lean: 'field' },
        { label: '위험 순위표를 만들어 올린다', fx: { hp: -4, eval: 1 }, honest: 'own', note: '50%면 3년 뒤 점검 계획에 다시 쓰임', out: [{ p: 0.5, fx: { eval: 2 }, flag: 'quotaList', news: '순위표가 소방서 점검 계획에 그대로 쓰였습니다.' }, { p: 0.5, fx: {}, news: '순위표는 다음 해에 보자는 답이 왔습니다.' }], lean: 'rule' }
      ] },

    /* ===== 소방장(9~12년차): 후배의 몸과 판단 ===== */
    { id: 'f_junior', year: 9, week: 8, tag: '후배',
      title: '비어 있는 칸',
      text: '신임 진 소방사가 쓴 구급 일지에 처치 시각 칸이 비어 있습니다. 내일이 일지 제출일입니다.',
      choices: [
        { label: '조용히 내가 채워 준다', fx: { team: 3 }, cover: { what: '후배 일지를 대신 채운', p: 0.3, eval: -8 }, flag: 'jinCovered', lean: 'team' },
        { label: '팀장에게 그대로 보고한다', fx: { eval: 2, team: -3 }, honest: 'own', flag: 'jinReported', note: '진 소방사와 한동안 서먹함 · 3년 뒤 진이 다시 이야기를 꺼냄', lean: 'rule' },
        { label: '진이 다시 쓰게 하고 같이 본다', fx: { hp: -4, skill: 1 }, flag: 'jinTaught', lean: 'prep' }
      ] },
    { id: 'f_quiet', year: 9, week: 30, tag: '동료',
      title: '말이 줄어든 동료',
      text: '같은 팀 한 소방교가 요즘 말이 거의 없습니다. 지난주에는 출동 벨에 두 번 늦게 나왔습니다.',
      alt: [{ when: FL('munStay'), text: '옆 팀 문 소방장이 요즘 말이 거의 없습니다. 지난주에는 출동 벨에 두 번 늦게 나왔습니다. 2년차 때 그만둘까 하던 그 동기입니다.' }],
      choices: [
        { label: '상담을 권한다', fx: { hp: -2 }, note: '70%면 3년 뒤 그 동료가 동료상담 모임을 맡음', out: [{ p: 0.7, fx: { team: 3 }, flag: 'quietTalk', news: '상담을 몇 번 받고 다시 웃는 날이 늘었습니다.' }, { p: 0.3, fx: { team: -1 }, news: '괜찮다며 상담을 거절했습니다.' }], lean: 'rule' },
        { label: '팀장에게 알려 근무를 조정한다', fx: { eval: 1 }, out: [{ p: 0.6, fx: { team: 1 }, news: '한 달 동안 당번이 줄었습니다.' }, { p: 0.4, fx: { team: -3 }, news: '팀장에게 말한 걸 알고 서운해했습니다.' }], lean: 'team' },
        { label: '내 당번 하나를 대신 서 준다', fx: { hp: -6, team: 3 }, lean: 'field' },
        { label: '조금 더 지켜본다', fx: { hp: 1, team: -2 }, out: [{ p: 0.5, delay: 6, fx: { team: -3 }, flag: 'y_quietLeave', news: '그 동료가 몇 주 뒤 휴직했습니다. 남은 사람이 당번을 나눠 섭니다.' }, { p: 0.5, fx: {} }], lean: 'self' }
      ] },
    { id: 'f_exam9', year: 9, week: 20, tag: '승진시험', cond: function (S) { return S.assign && S.assign.promo === 'exam'; },
      title: '시험과 후배',
      text: '소방위 시험 공부를 하는 해인데, 진 소방사가 비번 날 장비 착용 연습을 봐 달라고 합니다.',
      choices: [
        { label: '시험 공부를 지킨다', fx: { study: 6, team: -2 }, lean: 'self' },
        { label: '비번마다 봐 준다', fx: { team: 3, ready: 3, hp: -3 }, note: '시험 합격 확률 −10%p', flag: 'y_swapped', lean: 'prep' },
        { label: '장비 단원을 진과 같이 공부한다', fx: { study: 3, skill: 2, team: 1, hp: -2 }, note: '시험 공부는 절반만 됨', lean: 'team' }
      ] },

    { id: 'f_move', year: 12, week: 10, tag: '전보',
      title: '옮길 기회',
      text: '다른 시 소방서로 옮길 기회가 생겼습니다. 집에서 가깝지만 그곳 관내는 처음부터 다시 익혀야 합니다.',
      alt: [{ when: FAM, text: '가족이 사는 쪽 소방서로 옮길 기회가 생겼습니다. 출퇴근이 한 시간 줄지만 그곳 관내는 처음부터 다시 익혀야 합니다.' }],
      choices: [
        { label: '옮긴다', fx: { hp: 5, cit: -10, ready: -5 }, flag: 'moved12', lean: 'self' },
        { label: '남는다', fx: { cit: 2 }, flag: 'y_stayLong', note: '올해 회복 8주에 −1', lean: 'field' },
        { label: '후배 진에게 기회를 넘긴다', fx: { team: 4 }, out: [{ p: 0.5, fx: { team: 2 }, flag: 'jinMoved', news: '진 소방교가 그 자리로 옮겼습니다. 가끔 전화로 그곳 사정을 알려 줍니다.' }, { p: 0.5, fx: { eval: -1 }, news: '인사 담당이 본인 신청만 받는다고 했습니다.' }], lean: 'team' }
      ] },
    { id: 'f_union', year: 12, week: 28, tag: '수당',
      title: '수당 청구 서명',
      text: '동료들이 밀린 휴일 근무 수당을 함께 청구하자며 서명을 모읍니다. 선임인 내가 이름을 올리면 후배들도 따라온다고 합니다.',
      choices: [
        { label: '이름을 올린다', fx: { team: 4, hp: -2, eval: -2 }, flag: 'unionIn', lean: 'team' },
        { label: '올리지 않는다', fx: { eval: 1, team: -3 }, lean: 'self' },
        { label: '설명 모임을 열자고 한다', fx: { hp: -4, team: 1, eval: 1 }, flag: 'unionTalk', lean: 'rule' }
      ] },

    /* ===== 소방위 팀장(16~20년차): 팀 전체의 준비 ===== */
    { id: 'f_newshift', year: 16, week: 6, tag: '교대',
      title: '새 교대 시범',
      text: '우리 팀에 다른 교대 방식을 시범으로 해 보자는 제안이 왔습니다. 쉬는 날은 늘지만 한 조 인원이 줄어듭니다.',
      choices: [
        { label: '시범에 참여한다', fx: { hp: 3, ready: -5 }, flag: 'y_newShift', note: '올해 휴무 주 5번에 체력 +6 · 출동 10% 늘어남 · 한 조 인원이 줄어 훈련이 빠짐', lean: 'self' },
        { label: '지금 방식을 지킨다', fx: { team: 1, ready: 3, eval: -1 }, lean: 'prep' },
        { label: '팀원 의견을 모아 올린다', fx: { hp: -4 }, out: [{ p: 0.5, fx: { team: 4 }, flag: 'shiftVote', news: '팀원 의견대로 시범 시기를 가을로 미뤘습니다.' }, { p: 0.5, fx: { eval: -2 }, news: '의견은 받았지만 시범은 그대로 시작했습니다.' }], lean: 'team' }
      ] },
    { id: 'f_wording', year: 16, week: 28, tag: '결재',
      title: '빼 달라는 한 줄',
      text: '팀원 보고서에 "현장 도착 11분"이라는 줄이 있습니다. 팀원은 그 줄을 빼 달라고 합니다. 그날 출동이 둘 겹쳤습니다.',
      choices: [
        { label: '그대로 결재한다', fx: { team: -3, eval: 1 }, honest: true, lean: 'rule' },
        { label: '그 줄을 뺀다', fx: { team: 3 }, cover: { what: '보고서의 도착 시각을 뺀', p: 0.35, eval: -8 }, lean: 'team' },
        { label: '늦은 까닭을 같이 적게 한다', fx: { hp: -3, eval: -1, team: 2 }, honest: 'own', flag: 'y_wordWhy', note: '올해 보고서 일 15% 늘어남', lean: 'prep' },
        { label: '센터장에게 인력 문제로 보고한다', fx: { eval: -2, hp: -2 }, out: [{ p: 0.4, fx: { team: 3, ready: 3 }, flag: 'reportUp', news: '겹친 출동 기록이 소방서 인력 회의 자료로 올라갔습니다.' }, { p: 0.6, fx: { team: -1 }, news: '센터장은 보고서만 고쳐 다시 올리라고 했습니다.' }], lean: 'field' }
      ] },
    { id: 'f_grade', year: 20, week: 10, tag: '근무성적',
      title: '수는 한 명',
      text: '근무성적 \'수\'는 팀원 다섯 가운데 한 명에게만 줄 수 있습니다.',
      choices: [
        { label: '출동 실적이 큰 팀원', fx: { eval: 2, team: -2 }, flag: 'gradeMerit', lean: 'field' },
        { label: '승진 심사를 앞둔 팀원', fx: { team: 1, eval: -1 }, lean: 'team' },
        { label: '훈련·점검을 도맡은 팀원', fx: { ready: 3, team: -1 }, flag: 'gradeTurn', lean: 'prep' }
      ] },
    { id: 'f_drillplan', year: 20, week: 24, tag: '훈련 계획',
      title: '비번 훈련을 줄여 주세요',
      text: '팀원들이 비번 날 훈련이 너무 많다며 줄여 달라고 합니다. 올가을 합동 평가가 있습니다.',
      choices: [
        { label: '비번 훈련을 줄인다', fx: { team: 4, ready: -6, eval: -3 }, flag: 'y_drillCut', note: '가을 합동 평가가 걱정됨', lean: 'team' },
        { label: '그대로 간다', fx: { ready: 5, team: -4 }, lean: 'prep' },
        { label: '당번 시간 안으로 옮긴다', fx: { hp: -3, eval: -2, ready: 2 }, flag: 'drillMove', lean: 'rule' },
        { label: '소방서에 훈련 인원 지원을 청한다', fx: { eval: -1 }, out: [{ p: 0.4, fx: { team: 3, ready: 3, skill: 4 }, news: '소방서 교육 담당이 두 번 와서 새 진입 기법을 가르쳤습니다.' }, { p: 0.6, fx: { team: -2 }, news: '지원은 다음 해에나 된다는 답이 왔습니다.' }], lean: 'field' }
      ] },

    /* ===== 소방경 센터장(24년차): 센터 전체와 바깥 ===== */
    { id: 'f_budget', year: 24, week: 6, tag: '센터 예산',
      title: '올해 센터 예산',
      text: '올해 센터 예산의 큰 몫을 어디에 쓸지 정합니다. 낡은 장비 교체, 대원 휴게실, 동네 안전교육 차량 셋 가운데 하나만 됩니다.',
      alt: [{ when: function (S) { return !(S.rank === 's4' && S.path !== 'admin'); }, text: '센터장이 올해 센터 예산의 큰 몫을 어디에 쓰면 좋을지 내 의견을 묻습니다. 낡은 장비 교체, 대원 휴게실, 동네 안전교육 차량 셋 가운데 하나만 됩니다.' }],
      choices: [
        { label: '장비를 바꾼다', fx: { ready: 10, team: -2 }, flag: 'y_bGear', lean: 'prep' },
        { label: '휴게실을 고친다', fx: { team: 5, hp: 4, cit: -3 }, flag: 'y_bRest', note: '동네 안전교육은 한 해 미뤄짐', lean: 'team' },
        { label: '안전교육 차량을 들인다', fx: { cit: 5, ready: -2 }, flag: 'y_bEdu', lean: 'field' }
      ] },
    { id: 'f_media', year: 24, week: 22, tag: '설명',
      title: '늦었다는 기사',
      text: '출동이 겹친 날 우리 센터 구급차가 늦게 도착했다는 지역 기사가 났습니다. 소방서에서 설명 자료를 달라고 합니다.',
      choices: [
        { label: '인력 사정을 그대로 설명한다', fx: { cit: 4, eval: -4 }, honest: 'own', out: [{ p: 0.5, delay: 10, fx: { team: 3, ready: 2 }, news: '설명 자료가 인력 논의에 쓰여 구급대에 한 명이 늘었습니다.' }, { p: 0.5, fx: {} }], lean: 'rule' },
        { label: '담당 팀 실수로 정리한다', fx: { eval: 2, team: -8 }, lean: 'self' },
        { label: '개선안만 내부에 올린다', fx: { hp: -4, cit: -1, ready: 3 }, note: '출동 겹침 대비 순번표가 생김', lean: 'prep' },
        { label: '보호자를 직접 찾아가 설명한다', fx: { hp: -5, cit: 3, eval: -1 }, lean: 'field' }
      ] },
    { id: 'f_last', year: 24, week: 40, tag: '진로',
      title: '정년까지',
      text: '소방관 생활 24년째입니다. 정년까지 남을지, 지금 그만두고 다른 일을 시작할지 정합니다.',
      choices: [
        { label: '정년까지 지금 자리에 남는다', fx: { team: 2, hp: -2 }, lean: 'team' },
        { label: '교육 부서로 옮겨 신임을 가르친다', fx: { skill: 2, cit: -2, eval: 1 }, lean: 'prep' },
        { label: '그만두고 다른 일을 시작한다', fx: { team: -2 }, end: 'quit', note: '올해 끝에 판이 끝남: 사직 · 정년까지의 몇 해를 내려놓음', lean: 'self', when: function (S) { return !!S.flags.jobLook || (S.selfRate || 0) >= 0.4; } }
      ] },

    /* ===== 조건이 맞을 때만 오는 딜레마 ===== */
    /* 비번 주에만(pack 이 부름) */
    { id: 'f_offduty', year: 99, tag: '비번',
      title: '쉬는 날의 소집',
      text: '비번 날 집에서 쉬는데 센터에서 연락이 왔습니다. 관내 큰 불로 비상 소집이 걸렸다고 합니다.',
      choices: [
        { label: '바로 나간다', fx: { team: 4, hp: -6, skill: 2 }, flag: 'offGo', lean: 'field' },
        { label: '쉰다', fx: { hp: 3, team: -4 }, lean: 'self' },
        { label: '센터를 지키는 대기조로 간다', fx: { hp: -3, ready: 3, team: 1 }, lean: 'prep' }
      ] },
    /* 쓰러짐 두 번 이상(pack 이 부름) */
    { id: 'f_body', year: 99, tag: '건강',
      title: '재검 통지',
      text: '건강검진 재검 통지가 왔습니다. 의사는 24시간 근무를 줄이라고 합니다.',
      choices: [
        { label: '당번을 줄여 달라고 한다', fx: { hp: 10, team: -4 }, flag: 'y_dutyCut', lean: 'self' },
        { label: '그대로 일한다', fx: { team: 2 }, flag: 'hpCap', note: '올해 체력 최대 90', lean: 'field' },
        { label: '공상 상담부터 받는다', fx: { hp: -2, eval: -1 }, spawn: ['paper'], out: [{ p: 0.46, fx: { hp: 6 }, news: '공무상 질병으로 인정되어 치료비 지원을 받았습니다.' }, { p: 0.54, fx: { hp: -2 }, news: '공상은 인정되지 않았습니다. 연가를 써서 치료합니다.' }], lean: 'rule' }
      ] },
    { id: 'f_job', year: 6, week: 44, tag: '진로', cond: function (S) { return (S.collapses || 0) >= 1 || S.res.hp < 55; },
      title: '같이 일하자는 연락',
      text: '소방학교 동기가 회사 안전관리 자리에 와 보라고 연락했습니다. 당번이 없는 일입니다.',
      choices: [
        { label: '이력서를 보내 둔다', fx: { hp: 2, team: -1 }, flag: 'jobLook', lean: 'self' },
        { label: '거절한다', fx: { team: 1 }, lean: 'field' },
        { label: '그 회사 안전교육만 돕는다', fx: { hp: -2, coin: 8, cit: 1 }, lean: 'prep' }
      ] },
    { id: 'f_quit16', year: 16, week: 40, tag: '진로', cond: function (S) { return !!S.flags.jobLook && (S.selfRate || 0) >= 0.5; },
      title: '다시 온 제안',
      text: '10년 전 이력서를 보냈던 회사에서 다시 연락이 왔습니다. 안전관리 팀장 자리입니다.',
      choices: [
        { label: '팀장 일을 마저 한다', fx: { team: 3, hp: -2 }, lean: 'team' },
        { label: '정년 뒤에 가겠다고 답한다', fx: { eval: 1, ready: -2 }, lean: 'prep' },
        { label: '그만두고 옮긴다', fx: { team: -3 }, end: 'quit', note: '올해 끝에 판이 끝남: 사직 · 소방경 심사와 센터장 길을 내려놓음', lean: 'self' }
      ] },
    { id: 'f_teach20', year: 20, week: 30, tag: '진로', cond: function (S) { return (S.prepRate || 0) >= 0.5 || !!S.flags.talked; },
      title: '교관 자리',
      text: '소방학교에서 신임 교관 자리를 제안했습니다. 가면 현장 출동과 팀을 떠나고, 소방경 심사도 다음으로 미뤄집니다.',
      choices: [
        { label: '현장에 남는다', fx: { team: 2, hp: -2 }, lean: 'field' },
        { label: '팀원 한 명을 추천한다', fx: { team: 3, eval: -1 }, lean: 'team' },
        { label: '교관으로 간다', fx: { team: -4, eval: -2 }, end: 'teach', note: '올해 끝에 판이 끝남: 교관으로 옮김 · 소방경 심사·센터장 길과 남은 큰 출동을 내려놓음', lean: 'prep' }
      ] },
    { id: 'f_quit20', year: 20, week: 40, tag: '진로', cond: function (S) { return !S.endKind && ((S.selfRate || 0) >= 0.42 || !!S.flags.jobLook); },
      title: '이제 그만둘까',
      text: '20년차 가을입니다. 몸이 예전 같지 않습니다. 이제 그만둘지 생각합니다.',
      alt: [{ when: FAM, text: '20년차 가을입니다. 몸이 예전 같지 않습니다. 가족은 이제 그만두어도 된다고 합니다.' }],
      choices: [
        { label: '소방경 심사까지 버틴다', fx: { eval: 2, hp: -3 }, lean: 'field' },
        { label: '일근 부서로 옮겨 남는다', fx: { hp: 4, ready: -4, team: -1, eval: -3 }, note: '소방경 심사에 불리', lean: 'prep' },
        { label: '올해까지만 한다', fx: { team: -3 }, end: 'quit', note: '올해 끝에 판이 끝남: 사직 · 소방경 심사와 센터장 길을 내려놓음', lean: 'self' }
      ] }
  ];

  /* ---------- 길마다 오는 딜레마(6·9년차) ---------- */
  D.PATH_DLG = [
    /* 진압 길 */
    { id: 'p_fire1', path: 'fire', year: 6, week: 16, tag: '잔불',
      title: '잔불 정리 시간',
      text: '창고 화재가 꺼졌습니다. 잔불 정리를 끝까지 하면 두 시간이 더 걸리는데, 다른 출동 지령이 들어왔습니다.',
      choices: [
        { label: '끝까지 잔불을 본다', fx: { hp: -6, eval: 2 }, wait: 1, honest: true, lean: 'rule' },
        { label: '절반만 보고 다음 출동', fx: { skill: 1, ready: -2 }, out: [{ p: 0.25, fx: { eval: -8 }, news: '그 창고에서 연기가 다시 났습니다. 재출동했습니다.' }, { p: 0.75, fx: {} }], lean: 'field' },
        { label: '옆 센터에 잔불을 넘긴다', fx: { team: -2, hp: -1 }, out: [{ p: 0.7, fx: { cit: 1 }, news: '옆 센터 진압대가 넘겨받았습니다.' }, { p: 0.3, fx: { team: -2 }, news: '옆 센터도 출동 중이라 한참 기다렸습니다.' }], lean: 'team' }
      ] },
    { id: 'p_fire2', path: 'fire', year: 6, week: 28, tag: '장비',
      title: '오래된 호스',
      text: '수압 시험에서 호스 몇 개가 기준을 겨우 넘겼습니다. 바꾸려면 서류를 올려 몇 달을 기다려야 합니다.',
      choices: [
        { label: '교체 서류를 올린다', fx: { hp: -3, ready: 4 }, spawn: ['paper'], honest: 'own', flag: 'hoseNew', note: '서류 일 하나 · 3년 뒤 새 호스가 들어옴', lean: 'rule' },
        { label: '기준은 넘었으니 쓴다', fx: { hp: 1 }, out: [{ p: 0.3, fx: { ready: -8, eval: -3 }, news: '출동 중 호스 하나가 새서 바꿔 끼웠습니다.' }, { p: 0.7, fx: {} }], lean: 'self' },
        { label: '약한 것만 훈련용으로 돌린다', fx: { ready: 2, team: 1, hp: -2 }, lean: 'prep' }
      ] },
    { id: 'p_fire3', path: 'fire', year: 9, week: 16, tag: '후배',
      title: '신임의 첫 진입',
      text: '진 소방사가 첫 진입조에 서고 싶다고 합니다. 훈련 성적은 좋지만 실제 현장은 처음입니다.',
      choices: [
        { label: '내 바로 뒤에 세운다', fx: { team: 3, hp: -2 }, out: [{ p: 0.75, fx: { skill: 2 }, flag: 'jinFirst', news: '진 소방사가 첫 진입을 무사히 마쳤습니다.' }, { p: 0.25, fx: { heavy: 1, eval: -2 }, news: '진 소방사가 현장에서 얼어 함께 물러났습니다.' }], lean: 'team' },
        { label: '이번엔 밖에서 급수를 맡긴다', fx: { team: -2, eval: 1 }, lean: 'rule' },
        { label: '훈련탑에서 다시 보고 정한다', fx: { hp: -3, ready: 3 }, lean: 'prep' }
      ] },
    { id: 'p_fire4', path: 'fire', year: 9, week: 24, tag: '공상',
      title: '오래 남은 기침',
      text: '몇 달째 기침이 낫지 않습니다. 공상을 신청하려면 출동 기록과 진료 기록을 모아야 합니다.',
      choices: [
        { label: '공상을 신청한다', fx: { hp: -2, eval: 1 }, spawn: ['paper'], flag: 'coughFiled', note: '서류 일 하나 · 신청 기록이 3년 뒤 팀 마스크 교체 근거가 됨', out: [{ p: 0.46, fx: { hp: 8 }, news: '공무상 질병으로 인정되었습니다.' }, { p: 0.54, fx: { hp: -3 }, news: '인정되지 않아 연가로 치료합니다.' }], lean: 'rule' },
        { label: '연가를 써서 치료한다', fx: { hp: 5, ready: -4, team: -3 }, lean: 'self' },
        { label: '그냥 일한다', fx: { team: 2 }, flag: 'hpCap', note: '올해 체력 최대 90', lean: 'field' }
      ] },
    /* 구조 길 */
    { id: 'p_res1', path: 'rescue', year: 6, week: 16, tag: '구조',
      title: '벌집과 승강기',
      text: '말벌집 신고를 받아 가는 길에 승강기 갇힘 신고가 들어왔습니다. 벌집은 학교 앞입니다.',
      choices: [
        { label: '승강기부터 간다', fx: { skill: 2, cit: -2 }, lean: 'rule' },
        { label: '학교 앞 벌집부터 간다', fx: { cit: 3 }, out: [{ p: 0.3, fx: { eval: -5 }, news: '승강기 갇힘이 오래 걸렸다는 민원이 왔습니다.' }, { p: 0.7, fx: {} }], lean: 'field' },
        { label: '벌집은 센터 펌프차에 넘긴다', fx: { team: -2, skill: 1 }, lean: 'team' }
      ] },
    { id: 'p_res2', path: 'rescue', year: 6, week: 28, tag: '훈련',
      title: '훈련탑 점검',
      text: '훈련탑 고정 장치 점검 날짜가 지났습니다. 오늘 오후 팀 훈련이 잡혀 있습니다.',
      choices: [
        { label: '훈련을 미루고 점검을 부른다', fx: { ready: -3, eval: 1, team: -1 }, honest: 'own', note: '팀원들은 훈련이 밀렸다고 불평함', lean: 'rule' },
        { label: '눈으로 확인하고 훈련한다', fx: { ready: 2 }, out: [{ p: 0.35, fx: { eval: -6, team: -2 }, news: '훈련 뒤 고정 장치 하나가 헐거운 것을 알았습니다. 점검 날짜를 넘긴 일로 주의를 받았습니다.' }, { p: 0.65, fx: {} }], lean: 'prep' },
        { label: '바닥 훈련으로 바꾼다', fx: { ready: 2, team: -1, hp: -1 }, lean: 'team' }
      ] },
    { id: 'p_res3', path: 'rescue', year: 9, week: 16, tag: '수난 훈련',
      title: '흐린 날의 물빛천',
      text: '수난 구조 훈련 날인데 하늘이 흐리고 물이 불었습니다. 진 소방사는 이번 훈련을 기다려 왔습니다.',
      choices: [
        { label: '물이 불었어도 그대로 한다', fx: { ready: 2, hp: -5 }, out: [{ p: 0.5, fx: { team: -3, eval: -3 }, news: '물살이 세져 중간에 접었습니다. 안전 기준을 넘긴 날 훈련한 일로 주의를 받았습니다.' }, { p: 0.5, fx: {} }], note: '수난 훈련 안전 기준을 넘김', lean: 'field' },
        { label: '다음 달로 미룬다', fx: { ready: -3, team: -3, eval: 1 }, lean: 'rule' },
        { label: '수영장 훈련으로 바꾼다', fx: { ready: 2, coin: -10, hp: -2, team: -1 }, lean: 'team' }
      ] },
    { id: 'p_res4', path: 'rescue', year: 9, week: 24, tag: '지원',
      title: '지원 구조대',
      text: '공사장 고립 신고입니다. 우리 대원 셋이 먼저 닿았고 지원 구조대는 15분 뒤 옵니다.',
      choices: [
        { label: '셋이서 먼저 시작한다', fx: { hp: -5 }, out: [{ p: 0.55, fx: { skill: 3, cit: 3 }, news: '지원이 오기 전에 구조를 마쳤습니다.' }, { p: 0.45, fx: { eval: -4, heavy: 1 }, news: '장비가 모자라 지원이 올 때까지 손을 멈췄습니다.' }], lean: 'field' },
        { label: '지원을 기다린다', fx: { eval: 2, cit: -2, team: -2 }, lean: 'rule' },
        { label: '주변 통제와 준비만 해 둔다', fx: { ready: 2, team: 2, hp: -2, cit: -1 }, lean: 'prep' }
      ] },
    /* 구급 길 */
    { id: 'p_ems1', path: 'ems', year: 6, week: 16, tag: '미이송',
      title: '감기 같은 증상',
      text: '열이 조금 있다는 신고입니다. 본인은 큰 병원에 데려다 달라고 하고, 걸어서 갈 수 있는 거리에 의원이 있습니다.',
      choices: [
        { label: '원하는 대로 이송한다', fx: { cit: 2, hp: -3 }, wait: 1, lean: 'field' },
        { label: '설명하고 미이송 처리한다', fx: { eval: 1 }, out: [{ p: 0.15, fx: { eval: -6, cit: -3 }, news: '미이송 처리가 불친절했다는 민원이 왔습니다.' }, { p: 0.85, fx: {} }], lean: 'rule' },
        { label: '의료지도 의사와 통화를 연결한다', fx: { hp: -2, skill: 1, cit: 1 }, lean: 'prep' }
      ] },
    { id: 'p_ems2', path: 'ems', year: 6, week: 28, tag: '병원',
      title: '받아 줄 병원',
      text: '가까운 응급실에서 지금은 받을 수 없다는 답이 왔습니다. 다음 병원은 20분 거리입니다.',
      choices: [
        { label: '20분 거리로 바로 간다', fx: { hp: -4, cit: 2 }, lean: 'field' },
        { label: '상황실에 병원 선정을 맡긴다', fx: { team: 1, eval: 1 }, out: [{ p: 0.6, fx: {}, news: '상황실이 15분 거리 병원을 잡아 주었습니다.' }, { p: 0.4, fx: { hp: -2 }, news: '답을 기다리는 사이 시간이 흘렀습니다.' }], lean: 'rule' },
        { label: '그 응급실에 다시 사정을 말한다', fx: { hp: -2 }, out: [{ p: 0.35, fx: { cit: 3 }, news: '병원이 한 명은 받겠다고 했습니다.' }, { p: 0.65, fx: { eval: -2 }, news: '역시 어렵다는 답이 왔고 시간만 갔습니다.' }], lean: 'team' }
      ] },
    { id: 'p_ems3', path: 'ems', year: 9, week: 16, tag: '폭언',
      title: '세 번째 폭언',
      text: '같은 동네에서 구급대원 폭언 신고가 세 번째입니다. 진 소방사가 그 집 출동을 피하고 싶다고 합니다.',
      choices: [
        { label: '진을 빼고 내가 간다', fx: { team: 3, hp: -4 }, lean: 'team' },
        { label: '경찰 동행을 요청해 둔다', fx: { eval: 2, hp: -2 }, honest: 'own', out: [{ p: 0.5, fx: { team: 2 }, news: '경찰이 함께 간 뒤로 그 집 폭언이 멈췄습니다.' }, { p: 0.5, fx: { team: -1 }, news: '경찰이 다른 신고로 늦어 문 앞에서 한참 기다렸습니다.' }], lean: 'rule' },
        { label: '그대로 순번대로 간다', fx: { eval: 1, team: -3 }, lean: 'field' }
      ] },
    { id: 'p_ems4', path: 'ems', year: 9, week: 24, tag: '구급 일지',
      title: '틀린 약품 이름',
      text: '지난주 일지에 약품 이름을 잘못 적은 것을 찾았습니다. 처치는 맞게 했습니다.',
      choices: [
        { label: '정정 보고를 올린다', fx: { eval: -1, hp: -2 }, honest: 'own', out: [{ p: 1, fx: { skill: 2 }, news: '의료지도 의사가 정정 보고를 보고 약품 이름 정리표를 보내 주었습니다.' }], lean: 'rule' },
        { label: '조용히 고쳐 둔다', fx: { hp: 1 }, cover: { what: '구급 일지를 조용히 고친', p: 0.3, eval: -8 }, lean: 'self' },
        { label: '팀 일지 점검표를 만든다', fx: { hp: -4, ready: 2, team: 1 }, honest: 'own', flag: 'logCheck', note: '3년 뒤 구급대 전체가 이 점검표를 씀', lean: 'prep' }
      ] },
    /* 예방 길 */
    { id: 'p_adm1', path: 'admin', year: 6, week: 16, tag: '불시 점검',
      title: '단골 가게',
      text: '불시 점검 목록에 내가 자주 가는 식당이 있습니다. 비상구 앞에 상자가 쌓여 있습니다.',
      choices: [
        { label: '그대로 지적한다', fx: { eval: 1, cit: -1 }, honest: 'own', out: [{ p: 0.5, delay: 8, fx: { cit: 2 }, news: '식당 주인이 비상구 앞을 치우고 사진을 보내왔습니다.' }, { p: 0.5, fx: {}, news: '단골 식당 주인이 한동안 인사를 받지 않았습니다.' }], lean: 'rule' },
        { label: '말로만 치우라고 한다', fx: { cit: 2 }, cover: { what: '점검 지적을 말로만 넘긴', p: 0.25, eval: -6 }, lean: 'self' },
        { label: '다른 직원에게 맡긴다', fx: { team: -1, hp: 1 }, lean: 'team' }
      ] },
    { id: 'p_adm2', path: 'admin', year: 6, week: 28, tag: '축제',
      title: '축제 안전 점검',
      text: '동네 축제 안전 점검 날짜가 축제 이틀 전으로 잡혔습니다. 고칠 것이 나오면 시간이 모자랍니다.',
      choices: [
        { label: '일주일 앞당겨 미리 간다', fx: { hp: -4, cit: 3 }, lean: 'prep' },
        { label: '정해진 날짜에 간다', fx: { eval: 1 }, out: [{ p: 0.3, fx: { cit: -4 }, news: '고칠 곳을 다 고치지 못한 채 축제가 열렸습니다.' }, { p: 0.7, fx: {} }], lean: 'rule' },
        { label: '주최 측에 점검표를 미리 준다', fx: { team: 2, hp: -2 }, flag: 'festKang', lean: 'team' }
      ] },
    { id: 'p_adm3', path: 'admin', year: 9, week: 16, tag: '수당',
      title: '현장으로 돌아갈까',
      text: '일근이라 수당이 적어 통장이 빠듯합니다. 센터에서 진압대 자리가 났다고 합니다.',
      choices: [
        { label: '예방과에 남는다', fx: { hp: 2, coin: -10, team: -3 }, note: '현장 동기들과 멀어짐', lean: 'self' },
        { label: '현장 복귀를 신청한다', fx: { coin: 10, hp: -4 }, out: [{ p: 0.5, fx: {}, flag: 'toFire', news: '진압대로 옮겼습니다.' }, { p: 0.5, fx: { team: -1 }, news: '이번에는 다른 사람이 갔습니다.' }], lean: 'field' },
        { label: '예방 담당 교육을 맡겠다고 한다', fx: { eval: 2, hp: -2, cit: 1 }, lean: 'prep' }
      ] },
    { id: 'p_adm4', path: 'admin', year: 9, week: 24, tag: '지적',
      title: '완화해 달라는 부탁',
      text: '공장 점검 지적 사항을 가볍게 적어 달라는 부탁이 윗선을 통해 왔습니다.',
      choices: [
        { label: '그대로 적는다', fx: { eval: -3, cit: 2 }, honest: true, lean: 'rule' },
        { label: '가볍게 적는다', fx: { eval: 2 }, cover: { what: '점검 지적을 가볍게 적은', p: 0.35, eval: -8 }, lean: 'self' },
        { label: '부탁을 문서로 남겨 달라고 한다', fx: { hp: -2, eval: -1, cit: 1 }, out: [{ p: 0.5, fx: { eval: 3 }, news: '부탁은 없던 일이 되었고 지적 사항은 그대로 남았습니다.' }, { p: 0.5, fx: { team: -2 }, news: '윗선이 불편해했다는 말이 돌았습니다.' }], lean: 'team' }
      ] }
  ];

  /* ---------- 앞 선택이 돌아오는 소식 ---------- */
  D.EVENTS = [
    { id: 'e_first', year: 1, week: 7, text: '관내 소화전 자리를 반쯤 외웠습니다. 단골 신고 집 세 곳은 주소만 들어도 압니다.', fx: { skill: 2 } },
    { id: 'e_alarmAsk', year: 1, week: 16, cond: FL('alarmAsk'), echo: true, text: '서 소방장이 방화복 입는 순서를 종이에 적어 사물함에 붙여 주었습니다.', fx: { ready: 3 } },
    { id: 'e_alarmOrder', year: 2, week: 4, cond: FL('alarmOrder'), text: '순서대로 입는 습관이 붙어 이제 착용 시간이 팀에서 가운데쯤입니다.', fx: { ready: 2 } },
    { id: 'e_drunkTake', year: 1, week: 40, cond: FL('drunkTake'), echo: true, text: '시장에서 이송했던 분의 가족이 센터에 음료 상자를 두고 갔습니다.', fx: { cit: 2 }, flag: 'thanks' },
    { id: 'e_hoseCheck', year: 2, week: 4, cond: FL('hoseCheck'), echo: true, text: '지난해 밤새 점검한 호흡기 목록이 센터 점검표 순서로 쓰이게 되었습니다.', fx: { ready: 3, eval: 1 } },
    { id: 'e_hoseTogether', year: 2, week: 6, cond: FL('hoseTogether'), echo: true, text: '서 소방장이 이번에는 먼저 점검을 같이 하자고 했습니다.', fx: { team: 2, ready: 2 } },
    { id: 'e_beeKang', year: 2, week: 20, cond: FL('beeKang'), echo: true, text: '강 대장이 의용소방대원들과 벌집 신고 집을 미리 돌며 안내문을 붙였습니다.', fx: { cit: 2 } },
    { id: 'e_beeFirst', year: 2, week: 26, cond: FL('beeFirst'), text: '지난여름 벌집을 떼어 준 놀이터 앞 주민들이 센터에 수박을 들고 왔습니다.', fx: { cit: 2 }, flag: 'thanks' },
    { id: 'e_hitReport', year: 4, week: 6, cond: FL('hitReport'), echo: true, text: '재작년 폭행 신고 건이 처리되었다는 통지가 왔습니다. 팀원들이 이제 망설이지 않고 신고합니다.', fx: { team: 2 } },
    { id: 'e_cprGuide', year: 4, week: 8, cond: FL('cprGuide'), text: '의료지도 연결 순서가 손에 익어 구급 출동 때 덜 헤맵니다.', fx: { skill: 2 } },
    { id: 'e_munQuit', year: 4, week: 8, cond: FL('munQuit'), text: '그만둔 문에게서 새 일터 사진이 왔습니다. 2팀은 아직 한 자리가 비어 있습니다.', fx: { team: -1 }, flag: 'y_teamShort' },
    { id: 'e_munStay', year: 4, week: 8, cond: FL('munStay'), echo: true, text: '남기로 한 문 소방교가 내 비번 훈련 순번 하루를 대신 맡아 주었습니다.', fx: { hp: 4, team: 1 } },
    { id: 'e_kidsClass', year: 6, week: 6, cond: FL('kidsClass'), echo: true, text: '재작년 소화기 교육을 받은 어린이집에서 그림 편지를 보냈습니다. 게시판에 붙었습니다.', fx: { cit: 3 }, flag: 'thanks' },
    { id: 'e_oldLink', year: 6, week: 6, cond: FL('oldLink'), echo: true, text: '돌봄 서비스를 받기 시작한 어르신이 복지사와 함께 센터에 인사를 왔습니다.', fx: { cit: 3 } },
    { id: 'e_oldKang', year: 6, week: 10, cond: FL('oldKang'), text: '강 대장이 어르신 댁 화재감지기 전지를 갈았다고 알려 왔습니다.', fx: { cit: 1, team: 1 } },
    { id: 'e_parental', year: 6, week: 4, cond: FL('parental'), text: '육아휴직에서 돌아온 해에 미뤘던 직무 교육을 마저 들었습니다.', fx: { drl: 1 } },
    { id: 'e_quotaEasy', year: 9, week: 4, cond: FL('quotaEasy'), text: '쉬운 곳만 돌았던 해의 점검 목록이 감사 자료에서 다시 언급되었습니다.', fx: { eval: -2 } },
    { id: 'e_quotaHard', year: 9, week: 4, cond: FL('quotaHard'), echo: true, text: '3년 전 점검한 오래된 상가 주인들이 소화기를 새로 들였다고 연락해 왔습니다.', fx: { cit: 3 } },
    { id: 'e_quotaList', year: 9, week: 6, cond: FL('quotaList'), text: '3년 전 만든 위험 순위표를 올해 점검 계획에서도 씁니다.', fx: { eval: 2 } },
    { id: 'e_newGear', year: 9, week: 6, cond: FL('newGear'), echo: true, text: '3년 전 들인 열화상 카메라 덕에 연기 속 수색 훈련 시간이 줄었습니다.', fx: { ready: 3 } },
    { id: 'e_hoseNew', year: 9, week: 4, cond: FL('hoseNew'), text: '교체를 올렸던 호스가 3년 만에 새것으로 들어왔습니다.', fx: { ready: 3 } },
    { id: 'e_festKang', year: 9, week: 6, cond: FL('festKang'), echo: true, text: '의용소방대가 3년 전 점검표로 올해 축제 점검을 먼저 해 두었습니다.', fx: { cit: 2, team: 1 } },
    { id: 'e_logCheck', year: 12, week: 4, cond: FL('logCheck'), echo: true, text: '3년 전 만든 일지 점검표를 이제 구급대 전체가 씁니다.', fx: { eval: 2, team: 1 } },
    { id: 'e_jinFirst', year: 12, week: 4, cond: FL('jinFirst'), text: '진 소방교가 신임에게 첫 진입 때 내가 했던 말을 그대로 합니다.', fx: { team: 2 } },
    { id: 'e_jinCovered', year: 12, week: 4, cond: FL('jinCovered'), text: '진 소방교가 이제는 일지를 꼼꼼히 쓴다고 하면서도 그때 일은 꺼내지 않습니다.', fx: { team: 1 } },
    { id: 'e_jinTaught', year: 12, week: 4, cond: FL('jinTaught'), echo: true, text: '진 소방교가 신임과 일지를 같이 보는 것을 봤습니다. 내가 했던 방식 그대로입니다.', fx: { team: 3, ready: 1 } },
    { id: 'e_jinReported', year: 12, week: 6, cond: FL('jinReported'), text: '진 소방교가 그때 보고가 서운했지만 덕분에 일지를 다시 배웠다고 말했습니다.', fx: { team: 1, eval: 1 } },
    { id: 'e_quietTalk', year: 12, week: 8, cond: FL('quietTalk'), echo: true, text: '3년 전 상담을 받았던 동료가 이제 팀의 동료상담 모임을 맡았습니다.', fx: { team: 3 } },
    { id: 'e_moved12', year: 16, week: 4, cond: FL('moved12'), text: '옮긴 소방서 관내의 소화전 자리도 이제 다 외웠습니다.', fx: { cit: 3 } },
    { id: 'e_coughFiled', year: 12, week: 6, cond: FL('coughFiled'), echo: true, text: '3년 전 공상 신청 때 모은 기록이 근거가 되어 진압대 호흡 보호 마스크가 새것으로 바뀌었습니다.', fx: { ready: 3, team: 1 } },
    { id: 'e_jinMoved', year: 16, week: 4, cond: FL('jinMoved'), text: '다른 시로 옮긴 진 소방장이 그곳 합동 훈련에 우리 팀을 불러 주었습니다.', fx: { ready: 2, team: 1 } },
    { id: 'e_unionIn', year: 16, week: 6, cond: FL('unionIn'), text: '이름을 올렸던 수당 청구가 아직 결론이 나지 않았다는 소식을 들었습니다.', fx: { team: 1 } },
    { id: 'e_unionTalk', year: 16, week: 6, cond: FL('unionTalk'), echo: true, text: '4년 전 열었던 설명 모임 자료를 후배들이 아직 돌려 봅니다.', fx: { team: 2 } },
    { id: 'e_shiftVote', year: 20, week: 4, cond: FL('shiftVote'), echo: true, text: '4년 전 팀원 의견을 모아 올린 교대안이 다른 센터 회의 자료로 쓰였습니다.', fx: { eval: 2, team: 1 } },
    { id: 'e_reportUp', year: 20, week: 6, cond: FL('reportUp'), echo: true, text: '4년 전 올린 겹친 출동 기록이 인력 충원 근거로 쓰여 우리 센터에 한 명이 늘었습니다.', fx: { team: 2, ready: 2 } },
    { id: 'e_gradeMerit', year: 24, week: 6, cond: FL('gradeMerit'), text: '4년 전 수를 받지 못한 팀원이 다른 센터로 옮겼습니다.', fx: { team: -2 } },
    { id: 'e_gradeTurn', year: 24, week: 6, cond: FL('gradeTurn'), echo: true, text: '4년 전 수를 받았던 팀원이 이제 훈련 담당을 맡았습니다.', fx: { ready: 3, team: 1 } },
    { id: 'e_drillMove', year: 24, week: 8, cond: FL('drillMove'), text: '당번 시간 안 훈련 방식을 다른 센터들도 따라 하기 시작했습니다.', fx: { eval: 2 } },
    { id: 'e_offGo', year: 4, week: 10, cond: FL('offGo'), text: '비번 날 소집에 나왔던 일을 팀원들이 회식 자리에서 이야기했습니다.', fx: { team: 2 } },
    { id: 'e_talked', year: 24, week: 10, cond: FL('talked'), echo: true, text: '예전에 상담을 받았던 일을 신임 교육에서 이야기해 달라는 부탁을 받았습니다.', fx: { team: 2 } }
  ];

  /* ---------- 4년차 갈림길(9월, 26주) ---------- */
  D.FORK = {
    year: 4, week: 26,
    paths: [
      { id: 'fire', name: '진압 길', icon: 'bolt',
        gain: '진압대에 남아 화재와 훈련을 맡습니다.',
        eff: '준비가 덜 줄어듦, 숙련 +15%',
        risk: '큰 출동이 무겁습니다.',
        need: null, mod: { gainMul: { skill: 1.15 } },
        ending: '4년차부터 진압대에서 일했습니다.' },
      { id: 'rescue', name: '구조 길', icon: 'run',
        gain: '구조대에서 구조 출동을 맡습니다.',
        eff: '숙련 +25%, 큰 출동 성공 +5%p',
        risk: '체력이 더 듭니다.',
        need: { text: '체력 65 · 구조 훈련 4', hp: 65, rsc: 4 }, mod: { gainMul: { skill: 1.25 }, regen: -0.15 },
        ending: '4년차부터 구조대에서 일했습니다.' },
      { id: 'ems', name: '구급 길', icon: 'heart',
        gain: '구급차를 타고 출동 대부분을 맡습니다.',
        eff: '시민 신뢰 +20%, 숙련이 빨리 쌓임',
        risk: '비응급 출동과 일지가 많습니다.',
        need: { text: '구급 교육 4', emt: 4 }, mod: { gainMul: { cit: 1.2 } },
        ending: '4년차부터 구급차를 탔습니다.' },
      { id: 'admin', name: '예방 길', icon: 'doc',
        gain: '예방과에서 평일 낮에 일합니다.',
        eff: '체력 10주에 +3, 큰 출동이 줄어듦',
        risk: '준비가 빨리 줄고 수당·센터장 심사에 불리합니다.',
        need: null, mod: { regen: 0.3 },
        ending: '4년차부터 예방과에서 일했습니다.' }
    ]
  };

  /* ---------- 「큰 출동」 창 ----------
     단계·길 키마다 글 넷(한 판에 한 번씩 순서대로, 다 쓰면 그 키의 창은 더 오지 않음)과 선택지.
     선택지: fx(지금), p(결과 확률 보정), rp(준비 1마다 더하는 확률), ok/bad(결과), okN/badN(소식). 큰 출동은 모두 준비를 BAL.big.cost 만큼 쓴다 */
  D.BIG = {
    after: { ok: '지난 큰 출동은 무사히 마쳤습니다. ', bad: '지난 큰 출동 뒤로 장비를 다시 맞췄습니다. ' },
    t0: { text: [
        '결마루아파트 3층 화재 지령입니다. 서 소방장이 관창을 잡고 나에게 뒤를 맡기려 합니다.',
        '가온시장 상가 화재 지령입니다. 펌프차에서 내리자 연기가 보입니다. 선임이 어디를 맡을지 묻습니다.',
        '공장 창고 화재 지령입니다. 옆 센터 차도 오고 있습니다. 팀장이 신임인 나에게 어디를 맡을지 고르라고 합니다.',
        '새벽 빌라 화재 지령입니다. 주민 몇 명이 아직 안에 있다는 말이 들립니다.'],
      choices: [
        { label: '선임 바로 뒤에서 들어간다', fx: { hp: -6 }, p: 0, ok: { skill: 4, team: 2, eval: 2 }, bad: { hp: -4, eval: -2, heavy: 1 }, okN: '선임 뒤에서 끝까지 호스를 놓지 않았습니다.', badN: '연기가 짙어져 선임과 함께 물러났습니다. 안쪽은 뒤에 온 대원들이 맡았습니다.', lean: 'field' },
        { label: '밖에서 급수와 호스를 맡는다', fx: { hp: -3, team: 1 }, p: 0.25, ok: { skill: 1.5 }, bad: { team: -1 }, okN: '물이 끊기지 않게 밖을 지켰습니다.', badN: '호스 연결이 꼬여 물이 늦게 갔습니다.', lean: 'team' },
        { label: '장비를 다시 확인하고 따라 들어간다', fx: { hp: -5, eval: -1 }, p: -0.1, rp: 0.004, ok: { skill: 3, ready: 3, eval: 1 }, bad: { hp: -3, heavy: 1 }, okN: '호흡기 압력을 다시 보고 들어가 끝까지 남았습니다.', badN: '확인하는 사이 진입조가 먼저 들어갔고, 나는 입구에서 기다렸습니다.', lean: 'prep' }
      ] },
    t1: {
      none: { text: ['상가 화재 지령입니다. 소방교가 된 첫 큰 출동입니다. 진입조 자리가 하나 비었습니다.', '주택 화재 지령입니다. 팀장이 이번엔 나에게 진입조를 맡기겠다고 합니다.'] },
      fire: { text: ['공장 화재 지령입니다. 진압대 진입조 선두 자리를 나에게 맡깁니다.', '물류 창고 화재입니다. 불이 옆 동으로 번지려 합니다.', '상가 지하 화재입니다. 연기가 계단으로 올라옵니다.', '산 아래 주택 화재입니다. 바람이 산 쪽으로 붑니다.'],
        choices: [
          { label: '진입조 선두에 선다', fx: { hp: -8 }, p: -0.05, ok: { skill: 5, eval: 3, cit: 2 }, bad: { hp: -4, eval: -3, heavy: 1 }, okN: '선두에서 불길을 잡고 나왔습니다.', badN: '안쪽까지 가지 못하고 물러났습니다. 뒤에 온 진입조가 불을 잡았습니다.', lean: 'field' },
          { label: '밖에서 번지지 않게 막는다', fx: { hp: -5 }, p: 0.15, ok: { skill: 3, cit: 2 }, bad: { cit: -2 }, okN: '옆 건물은 연기만 들어가고 끝났습니다.', badN: '옆 건물 하나까지 번졌습니다.', lean: 'rule' },
          { label: '진입 전 장비·인원을 다시 맞춘다', fx: { hp: -5, eval: -1 }, p: -0.1, rp: 0.005, ok: { skill: 4, team: 2 }, bad: { heavy: 1, team: -1 }, okN: '다시 맞춘 순서대로 들어가 모두 함께 나왔습니다.', badN: '맞추는 사이 불이 커져 진입이 늦어졌습니다.', lean: 'prep' }
        ] },
      rescue: { text: ['공사장 붕괴 신고입니다. 고립된 사람이 있다고 합니다.', '물빛천 고립 신고입니다. 물이 빠르게 불고 있습니다.', '산길 추락 신고입니다. 해가 지기 시작했습니다.', '아파트 승강기 사고입니다. 여러 명이 갇혔습니다.'],
        choices: [
          { label: '구조 장비를 메고 바로 수색한다', fx: { hp: -8 }, p: -0.05, ok: { skill: 5, cit: 3 }, bad: { hp: -4, heavy: 1, eval: -2 }, okN: '고립된 사람을 찾아 함께 밖으로 나왔습니다.', badN: '안쪽까지 닿지 못했습니다. 뒤에 온 지원 구조대가 찾았습니다.', lean: 'field' },
          { label: '지원 구조대를 기다린다', fx: { hp: -3, cit: -1 }, p: 0.2, ok: { skill: 2, team: 2, eval: 2 }, bad: { cit: -3 }, okN: '지원이 오자 함께 빠르게 마쳤습니다.', badN: '기다리는 시간이 길었다는 말을 들었습니다.', lean: 'rule' },
          { label: '주변을 통제하고 장비를 펼친다', fx: { hp: -5, cit: -1 }, p: -0.12, rp: 0.006, ok: { skill: 3, team: 2, ready: 2 }, bad: { team: -2 }, okN: '펼쳐 둔 장비 덕에 구조가 한 번에 끝났습니다.', badN: '장비를 펼치는 사이 순서가 꼬였습니다.', lean: 'prep' }
        ] },
      ems: { text: ['버스 사고입니다. 다친 사람이 여럿입니다. 구급차는 둘입니다.', '축제장에서 여러 명이 어지럼증을 호소한다는 신고입니다.', '공장 사고로 다친 사람이 셋입니다.', '교차로 다중 추돌입니다. 차 안에 사람이 남아 있습니다.'],
        choices: [
          { label: '중증부터 분류해 옮긴다', fx: { hp: -6 }, p: 0, rp: 0.002, ok: { skill: 5, eval: 3 }, bad: { heavy: 1, cit: -2 }, okN: '분류한 순서대로 병원에 잘 나눠 보냈습니다.', badN: '분류가 늦어져 병원 도착이 엇갈렸습니다.', lean: 'rule' },
          { label: '가까운 사람부터 바로 옮긴다', fx: { hp: -7 }, p: 0.05, ok: { cit: 3, skill: 3 }, bad: { eval: -3, heavy: 1 }, okN: '가까운 순서로 빠르게 옮겼습니다.', badN: '더 급한 사람이 뒤에 남았다는 걸 나중에 알았습니다.', lean: 'field' },
          { label: '상황실에 구급차 추가를 먼저 요청한다', fx: { hp: -4, eval: -1 }, p: 0.15, ok: { team: 2, skill: 2 }, bad: { cit: -3 }, okN: '옆 센터 구급차 둘이 와서 나눠 맡았습니다.', badN: '추가 구급차가 늦게 왔습니다.', lean: 'team' }
        ] },
      admin: { text: ['관내 상가 화재입니다. 예방과 직원도 현장 대피 안내에 나갑니다.', '공장 화재입니다. 화재 원인 조사 지원 요청이 왔습니다.', '축제장 정전 신고입니다. 사람이 많이 모여 있습니다.', '숙박업소 경보가 울렸습니다. 내가 점검했던 곳입니다.'],
        choices: [
          { label: '주민 대피를 맡는다', fx: { hp: -5 }, p: 0.1, ok: { cit: 4, skill: 2 }, bad: { cit: -2, heavy: 1 }, okN: '이웃 건물 주민을 모두 밖으로 안내했습니다.', badN: '대피 안내가 엇갈려 몇 사람이 늦게 나왔습니다.', lean: 'field' },
          { label: '점검 기록을 들고 지휘에 붙는다', fx: { hp: -3 }, p: -0.12, rp: 0.006, ok: { eval: 3, skill: 2 }, bad: { eval: -2 }, okN: '점검 기록으로 비상구 자리를 바로 알렸습니다.', badN: '기록이 오래돼 실제와 달랐습니다.', lean: 'prep' },
          { label: '원인 조사 준비만 한다', fx: { hp: -2, cit: -1 }, p: 0.25, ok: { eval: 2, skill: 1 }, bad: { team: -1 }, okN: '원인 조사 자료를 제때 넘겼습니다.', badN: '현장에 손이 모자랐다는 말을 들었습니다.', lean: 'rule' }
        ] }
    },
    t2: { text: [
        '상가 화재 지령입니다. 오늘 같이 탄 사람은 신임 진 소방사입니다.',
        '주택 화재입니다. 진 소방사가 이번엔 진입조에 서겠다고 합니다.',
        '새벽 창고 화재입니다. 팀원 둘은 구급 출동으로 빠져 있고 진 소방사와 나만 남았습니다.',
        '공장 화재입니다. 선임인 내가 진 소방사와 진입 순서를 정해야 합니다.'],
      /* 2인 1조를 어기는 2번은 성공률이 가장 낮고, 잘 끝나도 주의를 받는다(위험한 선택이 이득이 되지 않게) */
      choices: [
        { label: '진을 데리고 들어간다', fx: { hp: -7 }, p: 0.05, ok: { skill: 4, team: 4 }, bad: { team: -2, heavy: 1, eval: -2 }, okN: '진과 함께 끝까지 마치고 나왔습니다.', badN: '진이 현장에서 얼어 둘 다 물러났습니다.', lean: 'team' },
        { label: '진을 밖에 두고 혼자 들어간다', fx: { hp: -9, eval: -3 }, p: -0.15, ok: { skill: 2 }, bad: { hp: -5, heavy: 1, team: -3 }, okN: '불은 잡았지만 2인 1조를 어겼다고 주의를 받았습니다.', badN: '혼자서는 안쪽까지 가지 못하고 물러났습니다. 2인 1조를 어겼다고 주의를 받았습니다.', note: '2인 1조 규칙을 어김', lean: 'field' },
        { label: '진입조를 다시 짜고 들어간다', fx: { hp: -5, cit: -2 }, p: -0.18, rp: 0.007, ok: { skill: 3, team: 2, ready: 3 }, bad: { heavy: 1, cit: -1 }, okN: '다시 짠 순서대로 들어가 모두 함께 나왔습니다.', badN: '조를 다시 짜는 사이 불이 커졌습니다.', note: '짜는 동안 시간이 걸림', lean: 'prep' }
      ] },
    /* 소방장 단계의 구조·구급 길, 예방 길(9~24년차)은 그 길의 선택지에 이 글을 쓴다 */
    t2p: {
      rescue: ['산길 고립 신고입니다. 오늘 같이 나온 사람은 신임 진 소방사입니다.', '물빛천 수난 신고입니다. 진 소방사가 이번엔 앞에 서겠다고 합니다.',
        '공장 끼임 사고입니다. 우리 대원 둘은 다른 출동으로 빠져 있습니다.', '아파트 승강기 여러 대가 멈췄습니다. 선임인 내가 순서를 정해야 합니다.'],
      ems: ['고속도로 다중 추돌입니다. 오늘 같이 탄 사람은 신임 진 소방사입니다.', '공연장에서 여러 명이 쓰러졌다는 신고입니다. 진 소방사가 분류를 맡겠다고 합니다.',
        '공장 사고로 다친 사람이 넷입니다. 구급차 하나는 다른 출동 중입니다.', '버스 사고입니다. 선임인 내가 구급차 둘의 순서를 정합니다.'],
      admin: ['관내 상가 화재입니다. 예방과도 대피 안내와 점검 기록 지원에 나갑니다.', '내가 지난해 점검한 숙박업소에서 경보가 울렸습니다.',
        '관내 공장 화재입니다. 화재 원인 조사 지원 요청이 왔습니다.', '사람이 많이 모인 행사장에서 정전 신고가 왔습니다.',
        '오래된 상가 건물 화재입니다. 점검 때 지적했던 비상구가 그대로인지 묻는 연락이 옵니다.', '관내 요양 시설 경보입니다. 대피 계획을 함께 짰던 곳입니다.',
        '전통시장 화재 신고입니다. 의용소방대도 나와 있습니다.']
    },
    t3: { text: [
        '아파트 화재입니다. 우리 팀이 먼저 닿았고 지원은 10분 뒤 옵니다. 팀장인 내가 진입을 정합니다.',
        '공장 화재입니다. 팀원 하나가 지난주 병가에서 막 돌아왔습니다.',
        '상가 지하 화재입니다. 연기가 짙습니다. 팀원들이 내 지시를 기다립니다.',
        '산 아래 창고 화재입니다. 바람이 세고 물이 멉니다.'],
      choices: [
        { label: '바로 진입을 지시한다', fx: { hp: -5 }, p: -0.05, ok: { eval: 4, cit: 3, skill: 3 }, bad: { team: -4, heavy: 1, eval: -3 }, okN: '먼저 들어간 팀이 불길을 잡았습니다.', badN: '진입한 팀이 물러나야 했습니다. 지원이 온 뒤에 다시 들어갔습니다.', lean: 'field' },
        { label: '지원이 올 때까지 기다린다', fx: { hp: -2, cit: -2 }, p: 0.2, ok: { team: 3, eval: 2 }, bad: { cit: -3, eval: -2 }, okN: '지원과 함께 들어가 한 번에 잡았습니다.', badN: '기다리는 사이 불이 커졌다는 말을 들었습니다.', lean: 'rule' },
        { label: '밖에서 번지지 않게 막는다', fx: { hp: -3 }, p: 0.05, rp: 0.002, ok: { cit: 3, skill: 1 }, bad: { cit: -2, eval: -2 }, okN: '옆 건물로 번지지 않았습니다. 이웃 주민들이 고맙다고 했습니다.', badN: '안쪽 피해가 컸다는 보고를 받았습니다.', lean: 'team' },
        { label: '장비·인원을 맞추고 단계적으로 들어간다', fx: { hp: -4, cit: -2 }, p: -0.25, rp: 0.008, ok: { team: 3, skill: 3, ready: 2 }, bad: { heavy: 1, cit: -2 }, okN: '맞춘 순서대로 들어가 모두 함께 나왔습니다. 그사이 안쪽 피해는 커졌습니다.', badN: '맞추는 사이 불이 커져 안쪽을 지키지 못했습니다.', note: '맞추는 동안 시간이 걸려 안쪽 피해가 커짐', lean: 'prep' }
      ] },
    t4: { text: [
        '관내 큰 화재입니다. 센터장인 내가 대응 단계를 정해야 합니다.',
        '관내 공장 화재가 길어집니다. 우리 센터 차는 모두 나가 있습니다.',
        '관내 아파트 화재입니다. 기자들이 모이고 있습니다.'],
      choices: [
        { label: '대응 단계를 올려 옆 센터를 부른다', fx: { eval: -2 }, p: 0.2, ok: { cit: 4, team: 2 }, bad: { eval: -3 }, okN: '옆 센터가 함께 와서 빨리 마쳤습니다.', badN: '단계를 올린 것이 과했다는 말을 들었습니다.', lean: 'rule' },
        { label: '우리 센터로 버틴다', fx: { hp: -4 }, p: -0.05, rp: 0.002, ok: { eval: 4, team: 3 }, bad: { team: -4, heavy: 1 }, okN: '우리 센터만으로 마쳤습니다.', badN: '인원이 모자라 진압이 늦어졌습니다.', lean: 'team' },
        { label: '주민 대피부터 지휘한다', fx: { hp: -3 }, p: 0.1, ok: { cit: 5 }, bad: { eval: -2, cit: -1 }, okN: '주민이 모두 밖으로 나왔습니다.', badN: '대피는 마쳤지만 진압이 늦었습니다.', lean: 'field' }
      ] }
  };

  /* ---------- 「마음에 남은 출동」 창(마음에 남은 출동이 2·4·7에 닿을 때) ---------- */
  D.TALK = {
    text: [
      '지난 큰 출동이 자꾸 떠오릅니다. 당번 날 밤에 잠이 잘 오지 않습니다.',
      '요즘 출동 벨이 울리면 손이 먼저 굳습니다. 팀원이 괜찮으냐고 물었습니다.',
      '마음건강 설문에서 상담을 권하는 결과가 나왔습니다. 결과는 나만 봅니다.',
      '몇 년 전 출동과 지난달 출동이 겹쳐 떠오릅니다. 쉬는 날에도 무전기 소리가 들리는 것 같습니다.'],
    after: { talked: '전에 상담을 받아 본 적이 있습니다. ', hold: '전에는 그냥 버텼습니다. ' },
    choices: [
      { label: '상담을 받는다', fx: { hp: 8, ready: -8, eval: -2, heavy: -2 }, note: '한 달 동안 현장 출동에서 빠짐', act: 'talk', lean: 'self' },
      { label: '동료에게만 이야기한다', fx: { hp: 3, team: 2, heavy: -1 }, out: [{ p: 0.3, fx: { team: -2 }, news: '말을 꺼낸 뒤 동료가 나를 조심스럽게 대합니다.' }, { p: 0.7, fx: {} }], act: 'peer', lean: 'team' },
      { label: '그대로 버틴다', fx: { eval: 1 }, note: '올해 체력 최대 90', act: 'hold', lean: 'field' }
    ]
  };

  /* ---------- 선택 성향(결말 칭호 앞말) ---------- */
  D.LEAN = {
    rule: { name: '원칙', pre: '기록을 남긴', line: '어려운 자리에서 규정과 기록을 먼저 골랐습니다.' },
    field: { name: '현장', pre: '먼저 들어간', line: '어려운 자리에서 현장과 시민 곁을 먼저 골랐습니다.' },
    team: { name: '동료', pre: '동료를 먼저 챙긴', line: '어려운 자리에서 팀원과 동료를 먼저 챙겼습니다.' },
    prep: { name: '준비', pre: '준비를 쌓은', line: '어려운 자리에서 훈련과 장비를 먼저 챙겼습니다.' },
    self: { name: '내 몸과 생활', pre: '자기 삶을 지킨', line: '어려운 자리에서 내 몸과 생활을 먼저 챙겼습니다.' }
  };

  /* ---------- 바닥 면담 ---------- */
  function lowLeft(S, k) { return ((S.seenN && S.seenN['low:' + k]) || 0) < 2; } // v18: 같은 바닥 창은 한 판 두 번까지(고르는 창 수 상한)
  D.LOW = [
    { res: 'team', below: 25, cond: function (S) { return lowLeft(S, 'team'); }, title: '당번 교대 거절',
      texts: [
        ['팀원 셋이 이번 달 내 당번을 바꿔 줄 수 없다고 했습니다.', '서 소방장이 요즘 팀원들이 나와 같은 조를 꺼린다고 조용히 말합니다.'],
        ['팀 회의에서 내 의견에만 아무도 답하지 않았습니다.', '동료 한 명이 진입조 짝을 바꿔 달라고 팀장에게 말했습니다.'],
        ['후배 둘이 다른 선임에게 먼저 묻습니다.', '팀장이 팀 분위기를 두고 따로 이야기하자고 합니다.'],
        ['팀원 한 명이 전보 희망서를 냈습니다. 이유 칸이 비어 있습니다.', '직장 의견 조사에서 우리 팀 점수가 가장 낮았습니다.'],
        ['팀장 셋이 센터 회의에서 말을 아낍니다.', '소방서에서 센터 분위기를 두고 면담을 잡았습니다.']],
      choices: [{ label: '휴무를 하루 반납해 당번을 메운다', fx: { hp: -7, team: 14 } }, { label: '팀 회의에서 먼저 사과한다', fx: { team: 9, eval: -2, cit: -1 } }] },
    { res: 'eval', below: 25, cond: function (S) { return lowLeft(S, 'eval'); }, title: '센터장 면담',
      texts: [
        ['센터장이 시보 평가표를 펼쳐 놓고 빈칸을 하나씩 짚습니다.', '센터장이 구급 일지가 계속 늦는다며 퇴근 뒤 따로 불렀습니다.'],
        ['센터장이 근무성적 가를 받은 까닭을 묻습니다.', '팀장이 출동 보고서 셋이 모두 반려됐다며 면담을 잡았습니다.'],
        ['센터장이 선임 평가에 쓸 기록이 비었다고 합니다.', '팀장이 후배 일지 검토가 밀렸다며 남으라고 합니다.'],
        ['소방서 과장이 팀 근무 일지의 숫자가 서로 맞지 않는다며 불렀습니다.', '센터장이 팀 출동 보고가 두 달째 늦었다고 합니다.'],
        ['소방서장이 센터 운영 보고를 다시 받겠다고 합니다.', '본부 점검에서 센터 기록 미비가 지적되었습니다.']],
      choices: [{ label: '밀린 기록을 휴무에 끝낸다', fx: { hp: -8, eval: 14 } }, { label: '사정을 설명하고 기한을 받는다', fx: { eval: 8, team: -3 } }] },
    { res: 'ready', below: 18, cond: function (S) { return S.path !== 'admin' && lowLeft(S, 'ready'); }, title: '장비 지적', // v18: 예방 행정 길은 준비도가 낮아지는 길이라 해마다 같은 창이 되풀이돼 뺌. 한 판 두 번까지
      texts: [
        ['센터장이 충전이 덜 된 호흡기 두 개를 들고 왔습니다.', '불시 장비 점검에서 내 방화복 끈이 풀린 채 걸려 있었습니다.'],
        ['소방서 장비 점검에서 우리 조 장비 대장이 비어 있다는 지적이 나왔습니다.', '훈련 평가에서 착용 시간이 기준을 넘었습니다.'],
        ['후배가 쓴 점검표에 내 서명만 있고 점검 칸은 비었다는 지적이 나왔습니다.', '합동 훈련에서 우리 팀이 가장 늦었습니다.'],
        ['소방서 훈련 평가에서 우리 팀이 기준 아래로 나왔습니다.', '장비 대장과 실제 장비 수가 맞지 않는다는 보고가 올라갔습니다.'],
        ['본부 점검에서 센터 장비 관리가 지적되었습니다.', '센터 합동 훈련 결과가 관내에서 가장 낮았습니다.']],
      choices: [{ label: '휴무에 장비를 다 다시 점검한다', fx: { hp: -8, ready: 16 } }, { label: '점검 순번표를 새로 짠다', fx: { ready: 9, team: -3 } }] }
  ];

  /* ---------- 한 해 정리에 뜨는 한 줄 ---------- */
  D.LETTERS = {
    cit: {
      high: [{ t: '센터 앞 지나갈 때마다 든든해요. (가온시장 상인)', y: [1, 24] }, { t: '어르신 모셔다 주셔서 고맙습니다. 그날 이후 잘 지내십니다. (보호자)', y: [1, 12] },
        { t: '팀장님 덕에 우리 동 소화기가 다 바뀌었어요. (관리소장)', y: [16, 20] }, { t: '센터장님 덕에 우리 동 소화기가 다 바뀌었어요. (관리소장)', y: [24, 24], c: function (S) { return S.rank === 's4'; } }],
      mid: [{ t: '벌집 떼어 주셔서 아이들이 다시 놀이터에 나가요. (주민)', y: [1, 9] }, { t: '안전교육 때 아이가 소화기 이름을 외워 왔어요. (학부모)', y: [4, 24] }],
      low: [{ t: '구급차가 늦게 온다는 말이 동네에 돕니다. (주민 의견함)', y: [1, 24] }, { t: '요즘 점검 나오시는 분들 얼굴이 자꾸 바뀌네요. (강 대장)', y: [4, 24] }]
    },
    team: {
      high: [{ t: '너랑 같은 조면 당번이 덜 길다. (서 소방장)', y: [1, 2] }, { t: '이번 달 근무표는 불만이 없었습니다. (팀원 한 명)', y: [9, 24] },
        { t: '선배님 점검표 보고 처음으로 인계가 안 꼬였습니다. (진 소방사)', y: [9, 9] }, { t: '선배님 점검표 덕에 이제 인계가 안 꼬입니다. (진 소방교)', y: [12, 12] }],
      mid: [{ t: '일지는 좋은데 무전은 좀 더 짧게 해라. (서 소방장)', y: [4, 4] }, { t: '일지는 좋은데 무전은 좀 더 짧게 해라. (서 소방위)', y: [6, 9] }, { t: '회의 끝나고 질문 받아 주셔서 고맙습니다. (팀원)', y: [12, 24] }],
      low: [{ t: '요즘 팀원들이 말을 아낀다. 한번 들어 봐. (서 소방장)', y: [4, 4] }, { t: '요즘 팀원들이 말을 아낀다. 한번 들어 봐. (서 소방위)', y: [6, 9] }, { t: '요즘 팀원들이 말을 아낀다. 한번 들어 봐. (서 소방경)', y: [12, 12] }, { t: '요즘 팀장님께 말 걸기가 어렵다는 말이 있습니다. (진 소방장)', y: [16, 24] }]
    },
    ready: {
      high: [{ t: '호흡기 선반은 네가 본 날이 제일 깔끔하다. (서 소방장)', y: [1, 4] }, { t: '호흡기 선반은 네가 본 날이 제일 깔끔하다. (서 소방위)', y: [6, 6] }, { t: '합동 훈련 때 우리 팀 착용 시간이 제일 빨랐습니다. (팀원)', y: [9, 24] }],
      mid: [{ t: '점검은 됐는데 순서가 아직 들쭉날쭉하다. (서 소방장)', y: [1, 4] }, { t: '점검은 됐는데 순서가 아직 들쭉날쭉하다. (서 소방위)', y: [6, 9] }, { t: '훈련 계획을 한 달만 앞당겨 짜 보시죠. (진 소방장)', y: [16, 24] }],
      low: [{ t: '호흡기 충전 순번이 비었다. 한번 같이 보자. (서 소방장)', y: [1, 4] }, { t: '호흡기 충전 순번이 비었다. 한번 같이 보자. (서 소방위)', y: [6, 9] }, { t: '요즘 장비 대장 칸이 자꾸 비네요. (팀원)', y: [12, 24] }]
    }
  };
  D.LETTER_TAGS = {
    tired: [{ t: '얼굴이 많이 상했다. 당번 끝나면 바로 자. (서 소방장)', y: [1, 4] }, { t: '어제 교육 때 조시던데요. 괜찮으세요? (문 소방사)', y: [1, 2] },
      { t: '요즘 센터 불이 제일 늦게 꺼진다더라. (서 소방위)', y: [6, 9] }, { t: '요즘 센터 불이 제일 늦게 꺼진다더라. (서 소방경)', y: [12, 12] }, { t: '검진 날짜는 잡았어? 미루지 마. (서 소방경)', y: [16, 24] }],
    heavy: [{ t: '요즘 말이 줄었더라. 얘기할 사람 필요하면 연락해. (문 소방사)', y: [2, 2] },
      { t: '요즘 말이 줄었더라. 얘기할 사람 필요하면 연락해. (문 소방교)', y: [4, 6], c: function (S) { return !S.flags.munQuit; } },
      { t: '요즘 말이 줄었더라. 얘기할 사람 필요하면 연락해. (문 소방장)', y: [9, 12], c: function (S) { return !S.flags.munQuit; } },
      { t: '요즘 말이 줄었더라. 얘기할 사람 필요하면 연락해. (문 소방위)', y: [16, 24], c: function (S) { return !S.flags.munQuit; } },
      { t: '상담실 예약은 나도 해 봤어. 생각보다 괜찮았어. (서 소방장)', y: [4, 4] }, { t: '상담실 예약은 나도 해 봤어. 생각보다 괜찮았어. (서 소방위)', y: [6, 9] }, { t: '상담실 예약은 나도 해 봤어. 생각보다 괜찮았어. (서 소방경)', y: [12, 20] }],
    late: [{ t: '처음 출동하던 날 이야기를 신임들한테 해 줬어. (서 소방경)', y: [16, 20] }, { t: '저도 이제 신임을 받습니다. 선배님 생각이 납니다. (진 소방장)', y: [16, 24] }]
  };

  /* ---------- 결말 ---------- */
  D.TITLES = {
    chief: '푸른결119안전센터장', fire: '진압팀장', rescue: '구조대 팀장', ems: '오래 탄 구급대원', admin: '예방 담당',
    teach: '소방학교 교관', quit: '{y}년차에 방화복을 벗은 {r}'
  };
  D.TITLES_L = {
    chief: '{p} 센터장', fire: '{p} 진압팀장', rescue: '{p} 구조대 팀장', ems: '{p} 구급대원', admin: '{p} 예방 담당',
    teach: '{p} 교관', quit: '{p} {r}, {y}년차 사직'
  };
  D.END = {
    chief: '푸른결119안전센터장으로 24년차를 마쳤습니다. 첫 당번 날 울린 출동 벨 소리를 아직 기억합니다.',
    fire: '진압팀장으로 24년차를 마쳤습니다. 펌프차 두 대에 실린 호스 길이를 다 압니다.',
    rescue: '구조대 팀장으로 24년차를 마쳤습니다. 훈련탑에 오른 날이 출동 날보다 많았습니다.',
    ems: '구급차를 오래 탔습니다. 구급 일지가 상자 여러 개를 채웠습니다.',
    admin: '소방서 예방 담당으로 마쳤습니다. 점검한 건물 목록이 서류철 여러 권이 되었습니다.',
    teach: '{y}년차에 소방학교 교관이 되어 현장을 떠났습니다. 신임들에게 장비 점검표부터 가르쳤습니다.',
    quit: '{y}년차에 방화복을 벗고 다른 일을 시작했습니다. 마지막 날 사물함 이름표를 떼어 왔습니다.',
    quitLast: '24년차에 소방서를 떠나 다른 일을 시작했습니다. 정년까지는 몇 해가 남아 있었습니다.',
    bigN: '큰 출동은 모두 {n}번이었고, 그 가운데 {k}번을 잘 마쳤습니다.', big0: '큰 출동을 한 번도 잘 마치지 못했습니다.',
    heavy: '마음에 남은 출동이 {n}건이었습니다.', talked: '한 번은 상담을 받으며 쉬어 갔습니다.',
    covers: '줄여 적거나 덮은 기록은 {n}건이었습니다.',
    rest1: '한 반기는 휴직하고 치료를 받았습니다.', restN: '{n}번 휴직하고 치료를 받았습니다.',
    pathFire: '4년차부터 진압대에서 일했습니다.', pathRescue: '4년차부터 구조대에서 일했습니다.', pathEms: '4년차부터 구급차를 탔습니다.', pathAdmin: '4년차부터 예방과에서 일했습니다.'
  };

  /* ---------- 용어 도감 ---------- */
  D.TERMS = [
    { id: 'center', name: '119안전센터', text: '소방서 아래에서 출동을 맡는 현장 거점입니다. 펌프차와 구급차가 있고 대원들이 교대로 근무합니다.' },
    { id: 'shift', name: '당번', match: ['비번', '휴무', '3조1교대'], text: '24시간 근무하는 날이 당번, 그다음 날이 비번, 그다음 날이 휴무입니다. 이 셋이 도는 것을 3조1교대라고 부릅니다.' },
    { id: 'order', name: '출동 지령', match: ['지령', '상황실'], text: '119종합상황실이 신고를 받고 센터에 내리는 출동 지시입니다.' },
    { id: 'ems', name: '구급대', match: ['구급차'], text: '구급차를 타고 응급처치와 병원 이송을 맡는 팀입니다.' },
    { id: 'resc', name: '구조대', text: '교통사고·고립·승강기 사고처럼 사람을 구하는 출동을 맡는 팀입니다.' },
    { id: 'noTrans', name: '미이송', text: '현장에서 처치만 하고 병원으로 옮기지 않고 마치는 구급 출동입니다. 2025년에 130만 건이었다는 보도가 있습니다.' },
    { id: 'life', name: '생활안전', match: ['벌집'], text: '벌집 제거, 동물 구조, 문 개방처럼 재난이 아닌 일상의 위험을 덜어 주는 출동입니다. 2024년 생활안전 출동 가운데 벌집 제거가 30만 건이 넘었습니다.' },
    { id: 'ember', name: '잔불 정리', match: ['잔불'], text: '불이 꺼진 뒤 남은 불씨가 없는지 확인하는 일입니다.' },
    { id: 'alert', name: '특별경계근무', match: ['특별경계'], text: '설·추석 연휴처럼 화재 위험이 큰 때 모든 관서가 비상 태세로 근무하는 것입니다.' },
    { id: 'prob', name: '시보', match: ['정규 임용'], text: '정규 임용 전 수습 기간입니다. 소방장 이하는 6개월이고 소방학교 교육 기간이 시보 기간에 들어갑니다.' },
    { id: 'promo', name: '근속승진', match: ['심사승진', '승진시험'], text: '시험 없이 정해진 기간을 근무하면 오르는 승진입니다. 소방사→소방교 4년, 소방교→소방장 5년, 소방장→소방위 6년 6개월, 소방위→소방경 8년입니다.' },
    { id: 'grade', name: '근무성적', match: ['평정'], text: '해마다 근무 성적을 매기는 평가입니다. 승진 명부의 순위에 쓰입니다.' },
    { id: 'kongsang', name: '공상', text: '공무 때문에 다치거나 병을 얻은 것으로 인정받는 것입니다. 인정되면 치료비 등을 지원받습니다.' },
    { id: 'presume', name: '공상추정제', text: '화재진압·구조 업무를 오래 한 사람의 몇몇 질병을 공무 때문이라고 추정하는 제도로 2023년에 도입되었습니다.' },
    { id: 'mind', name: '마음건강', match: ['상담'], text: '소방청은 해마다 마음건강 설문을 하고, 소방심리지원단과 마음건강센터에서 상담을 지원합니다.' },
    { id: 'peerc', name: '동료상담', text: '심리상담을 공부한 소방공무원이 현장 동료의 이야기를 들어 주는 지원입니다.' },
    { id: 'scba', name: '공기호흡기', match: ['호흡기'], text: '연기 속에서 숨을 쉬게 해 주는 장비입니다. 쓰지 않는 날에도 충전 상태를 점검합니다.' },
    { id: 'vol', name: '의용소방대', text: '지역 주민이 모여 화재 예방과 안전 활동을 돕는 조직입니다.' },
    { id: 'guide', name: '의료지도', text: '구급대원이 현장에서 의사에게 처치 방법을 묻고 지시를 받는 것입니다.' },
    { id: 'beat', name: '필수보직기간', match: ['전보'], text: '한 자리에 정해진 기간 머물러야 하는 규정입니다. 소방공무원은 1년입니다.' }
  ];

  /* ---------- 제도 도감 ---------- */
  D.BOOK = [
    { id: 'start', src: '공식', title: '첫 자리와 시보', body: '중앙소방학교 108기는 2024년 1월에 입교해 24주 과정을 마쳤고, 마지막 3주는 소방관서 실습이었습니다. 졸업한 뒤 시도로 배치됩니다. 소방장 이하는 시보 6개월이고 소방학교 교육 기간이 시보 기간에 들어갑니다.' },
    { id: 'calls', src: '공식 통계', title: '출동의 대부분은 구급', body: '2025년 출동은 4,520,501건으로 하루 12,385건이었습니다. 그 가운데 구급이 3,285,002건, 구조(생활안전 포함)가 1,197,158건, 화재가 38,341건이었습니다. 화재는 전체의 1%가 되지 않습니다.' },
    { id: 'shift', src: '보도', title: '세 칸 근무표', body: '2026년 3월 보도는 소방의 교대가 당번-비번-휴무의 3조1교대라고 전했습니다. 2021년 국정감사 자료에서는 3조2교대가 80% 정도였습니다. 2023년부터는 현장 교대제를 3조 또는 4조 가운데 고를 수 있게 되었습니다.' },
    { id: 'promo', src: '공식', title: '승진', body: '근속승진 기간은 소방사→소방교 4년, 소방교→소방장 5년, 소방장→소방위 6년 6개월, 소방위→소방경 8년입니다. 소방교·소방장·소방위 승진시험은 11월 초에 치러져 왔습니다.' },
    { id: 'pay', src: '공식', title: '2026년 봉급과 수당', body: '2026년 소방사 1호봉 봉급은 월 2,133,000원입니다. 같은 해 위험근무수당은 월 8만 원으로, 소방 출동가산금 하루 상한은 4만 원으로 올랐습니다. 일근 행정직은 교대 현장직보다 수당이 적다는 보도가 있습니다.' },
    { id: 'minor', src: '보도', title: '비응급과 미이송', body: '2025년 구급 이송은 1,733,003건이었고, 현장 처치만 하고 이송하지 않은 출동은 130만 건이었습니다. 한 구급대의 하루 출동 13건 가운데 10건이 취객·비응급이었다는 르포 보도가 있습니다.' },
    { id: 'hurt', src: '보도', title: '공상', body: '2024년 공상자는 1,445명으로 10년 가운데 가장 많았습니다. 2025년 질병 공상 승인율은 46.0%였습니다. 2023년에는 화재진압·구조 업무를 오래 한 사람의 몇몇 질병을 공무상으로 추정하는 공상추정제가 도입되었습니다.' },
    { id: 'mind', src: '공식·보도', title: '마음을 돌보는 곳', body: '2024년 8월부터 소방청에 중앙소방심리지원단, 시도에 지원단을 둘 근거가 생겼습니다. 2025년 국정감사에서는 전문상담사 한 명이 소방공무원 약 630명을 맡는다는 지적이 나왔습니다.' },
    { id: 'alert', src: '보도', title: '명절의 특별경계', body: '설·추석 연휴에는 모든 관서가 특별경계근무에 들어갑니다. 2026년 설을 앞두고는 1월 19일부터 2월 15일까지 다중이용시설 불시 단속이 있었습니다.' }
  ];

  /* ---------- v24: 판마다 다른 글 ----------
   * 1) 시작 조건별 첫 해 창 9개(vfix) 2) 갈라지는 줄기 셋: 미리 채운 점검표(f_hose → 2·16년차), 일주일에 세 번(f_old → 9년차), 불시 점검 건수(f_quota → 20년차)
   * 3) 결말 글 조각 D.END_BITS, 갈래 기록 D.BRANCHES */
  function SW(ax, id) { return function (S) { return !!(S.vary && S.vary.starts && S.vary.starts[ax] === id); }; }
  function CH(S, id) { return S.chose ? S.chose['d:' + id] : undefined; }
  function hoseA(S) { return CH(S, 'f_hose') === 0; }
  function hoseB(S) { var c = CH(S, 'f_hose'); return c !== undefined && c !== 0; }
  function oldAct(S) { return !!(S.flags && (S.flags.oldLink || S.flags.oldKang)); }
  D.DILEMMAS.push(
    /* 시작 조건: 소방관이 된 길 */
    { id: 'st_gong', year: 1, week: 31, tag: '훈련', vfix: true, cond: SW('way', 'gong'),
      title: '필기로만 아는 착용 순서',
      text: '공기호흡기 착용 순서는 시험 때 외워 필기로는 막힘이 없습니다. 손으로 하면 마스크 끈에서 매번 멈춥니다. 이번 달 장비 착용 평가가 있습니다.',
      choices: [
        { label: '비번마다 센터에 나와 혼자 착용 연습을 한다', fx: { hp: -5, ready: 4 }, lean: 'rule' },
        { label: '선임에게 한 번만 시범을 보여 달라고 청한다', fx: { hp: -2, team: 2, ready: 2 }, lean: 'team' },
        { label: '순서를 그림으로 그려 사물함에 붙이고 평가에 나간다', fx: { hp: -1, ready: 1, eval: -1 }, lean: 'self' }
      ] },
    { id: 'st_emt', year: 1, week: 31, tag: '구급', vfix: true, cond: SW('way', 'emt'),
      title: '구급을 믿고 맡기는 팀장',
      text: '응급구조사로 일했던 경력을 아는 팀장이 이번 달 구급 출동은 내가 맡으라고 합니다. 진압 장비 훈련은 그만큼 줄어듭니다. 다음 달 합동 훈련이 걱정입니다.',
      choices: [
        { label: '구급을 맡고 진압 훈련은 비번에 따로 받는다', fx: { hp: -6, skill: 2, ready: 2 }, lean: 'self' },
        { label: '구급도 진압 훈련도 반반씩 하겠다고 말한다', fx: { hp: -3, team: -1, ready: 2 }, lean: 'rule' },
        { label: '구급은 맡고 합동 훈련에서는 맨 뒤에서 배우겠다고 미리 말해 둔다', fx: { hp: -2, team: 1, ready: -2 }, lean: 'team' }
      ] },
    { id: 'st_mil', year: 1, week: 31, tag: '시민', vfix: true, cond: SW('way', 'mil'),
      title: '짧게 끊는 말투',
      text: '의무소방 때 몸에 밴 짧은 말투로 대피 안내를 하자 한 주민이 명령하는 것 같다며 불쾌해했습니다. 장비 다루는 일은 팀에서 가장 빠른 편입니다. 팀장이 그 이야기를 들었습니다.',
      choices: [
        { label: '주민에게 직접 찾아가 말투를 사과한다', fx: { hp: -3, cit: 3 }, lean: 'cit' },
        { label: '안내 문구를 외워 같은 문장으로만 말한다', fx: { hp: -2, ready: 1, cit: 1 }, lean: 'rule' },
        { label: '선임의 안내를 곁에서 듣고 말투를 따라 해 본다', fx: { hp: -3, team: 2, skill: 1 }, lean: 'team' }
      ] },
    /* 시작 조건: 몸과 생활 */
    { id: 'st_swim', year: 1, week: 37, tag: '훈련', vfix: true, cond: SW('habit', 'swim'),
      title: '비번 체력 훈련 기록',
      text: '수영과 운동 습관 덕에 체력 훈련 기록이 팀에서 앞쪽입니다. 팀원이 비번 날 기록 경쟁을 하자고 합니다. 훈련은 이미 자주 있고 쉬는 날이 줄어듭니다.',
      choices: [
        { label: '경쟁에 나가 기록을 낸다', fx: { hp: -6, ready: 3, team: 2 }, lean: 'perf' },
        { label: '기록은 내지 않고 팀원 자세만 봐 준다', fx: { hp: -3, team: 3 }, lean: 'team' },
        { label: '비번은 쉬겠다고 하고 평소 훈련만 한다', fx: { hp: 3, team: -2 }, lean: 'self' }
      ] },
    { id: 'st_light', year: 1, week: 37, tag: '당번', vfix: true, cond: SW('habit', 'light'),
      title: '벨이 울린 새벽 뒤',
      text: '잠이 얕아 출동 벨이 울리면 누구보다 빨리 일어나지만 돌아온 뒤에는 잠이 오지 않습니다. 오늘도 새벽 두 시 출동 뒤 아침 점검까지 눈을 붙이지 못했습니다.',
      choices: [
        { label: '점검까지 버티고 비번에 몰아 잔다', fx: { hp: -6, ready: 2 }, lean: 'rule' },
        { label: '팀장에게 말하고 아침 점검을 한 시간 늦춘다', fx: { hp: -1, team: -1, ready: -1 }, lean: 'self',
          out: [{ p: 0.6, fx: { hp: 3 }, news: '한 시간 눈을 붙이고 점검을 마쳤습니다.' }, { p: 0.4, fx: { eval: -3 }, news: '점검 시간이 밀려 다음 팀에 인계가 늦었습니다.' }] },
        { label: '선임에게 새벽 출동 뒤 쉬는 방법을 묻는다', fx: { hp: -2, team: 2, skill: 1 }, lean: 'team' }
      ] },
    { id: 'st_town', year: 1, week: 37, tag: '안전교육', vfix: true, cond: SW('habit', 'town'),
      title: '동네 모임에서 온 교육 부탁',
      text: '동네 모임 활동으로 알게 된 분들이 이번 달에만 안전교육을 세 곳에서 부탁했습니다. 모두 당번 다음 날 낮입니다. 센터 교육 담당은 두 곳까지만 나가라고 합니다.',
      choices: [
        { label: '세 곳 모두 나간다', fx: { hp: -8, cit: 5 }, lean: 'cit' },
        { label: '두 곳만 나가고 한 곳은 자료를 보낸다', fx: { hp: -4, cit: 2, eval: 1 }, lean: 'rule' },
        { label: '동료와 나눠 한 곳씩 맡아 달라고 부탁한다', fx: { hp: -2, cit: 1, team: -1 }, lean: 'team',
          out: [{ p: 0.6, fx: { team: 2 }, news: '동료 한 명이 한 곳을 맡아 주었습니다.' }, { p: 0.4, fx: { cit: -2 }, news: '한 곳에서는 교육이 취소되었습니다.' }] }
      ] },
    /* 시작 조건: 같은 센터 */
    { id: 'st_seo', year: 1, week: 43, tag: '점검', vfix: true, cond: SW('mate', 'seo'),
      title: '사소한 이상 하나',
      text: '꼼꼼한 팀장의 점검 지시로 장비를 하나씩 보다가 손잡이가 조금 헐거운 도구를 찾았습니다. 쓰는 데는 지장이 없어 보입니다. 보고하면 팀장이 전 장비를 다시 보라고 할 것 같습니다.',
      choices: [
        { label: '바로 보고하고 전 장비 재점검에 들어간다', fx: { hp: -5, ready: 4, team: -1 }, lean: 'rule' },
        { label: '그 도구만 수리를 올리고 보고는 일지에 적는다', fx: { hp: -2, ready: 1, eval: 1 }, lean: 'rule' },
        { label: '선임에게 먼저 보여 팀장께 같이 말씀드리자고 한다', fx: { hp: -2, team: 2, ready: 2 }, lean: 'team' }
      ] },
    { id: 'st_young', year: 1, week: 43, tag: '팀', vfix: true, cond: SW('mate', 'young'),
      title: '젊은 팀의 회식 자리',
      text: '젊은 팀이라 비번 날 회식이 잦고 이야기도 편합니다. 오늘은 어제 출동 이야기를 안주 삼아 나누는데 막내가 현장에서 실수한 장면을 웃음거리로 꺼냅니다. 막내는 웃고 있지만 표정이 굳어 있습니다.',
      choices: [
        { label: '웃음을 거두고 그날 상황을 같이 복기하자고 말한다', fx: { hp: -3, team: 2, skill: 1 }, lean: 'team' },
        { label: '분위기를 깨지 않고 자리가 끝난 뒤 막내를 따로 본다', fx: { hp: -3, team: 3 }, lean: 'team' },
        { label: '그냥 같이 웃고 넘어간다', fx: { hp: 1, team: -2 }, lean: 'self' }
      ] },
    { id: 'st_far', year: 1, week: 43, tag: '구조', vfix: true, cond: SW('mate', 'far'),
      title: '지원이 멀리 있는 산길',
      text: '외곽 센터라 산길 고립 신고가 잦습니다. 오늘은 등산객 한 명이 발목을 다쳐 내려오지 못한다는 신고입니다. 구조대 지원은 40분 뒤에 닿습니다.',
      choices: [
        { label: '지원을 기다리지 않고 우리 대원끼리 올라간다', fx: { hp: -6, skill: 2, cit: 2 }, lean: 'cit' },
        { label: '들것과 보온 장비를 챙겨 올라가고 지원은 중간에서 합류시킨다', fx: { hp: -4, ready: 2, team: 1 }, lean: 'rule' },
        { label: '전화로 위치와 상태를 확인해 대기시키고 지원과 함께 올라간다', fx: { hp: -2, eval: 1, cit: -1 }, lean: 'rule' }
      ] },

    /* 줄기 1 · 미리 채운 점검표 — 갈래 A: 선임 말대로 체크함(f_hose 1번) */
    { id: 's1_a2', year: 2, week: 16, tag: '점검', vfix: true, cond: hoseA,
      title: '틀린 것으로 드러난 칸',
      text: '작년 서 소방장 말대로 미리 체크해 둔 점검표 가운데 공기호흡기 압력계 칸이 이번 점검에서 틀린 것으로 드러났습니다. 소방서 점검반이 다음 주 센터에 옵니다.',
      choices: [
        { label: '점검반이 오기 전에 새로 점검해 두고 표를 고친다', fx: { hp: -4, ready: 3 }, lean: 'perf',
          out: [{ p: 0.4, fx: { eval: -6 }, news: '고친 표의 날짜가 맞지 않는다는 지적을 받았습니다.' }, { p: 0.6, fx: {}, news: '점검반은 별말 없이 지나갔습니다.' }] },
        { label: '센터장에게 먼저 말하고 해당 장비부터 다시 점검한다', fx: { hp: -6, ready: 9, eval: -1 }, flag: 's1Told', lean: 'rule', note: '뒤에서 팀 점검표 관행을 다시 만남' },
        { label: '서 소방장과 같이 정리해 함께 보고한다', fx: { hp: -2, team: 2, ready: 2 }, lean: 'team' }
      ] },
    { id: 's1_a16', year: 16, week: 20, tag: '점검', vfix: true, cond: hoseA,
      title: '이어져 온 체크 습관',
      text: '팀장이 되어 보니 신임들이 점검표를 미리 체크하는 관행이 아직 남아 있습니다. 내가 신임이던 때와 같은 방식입니다. 소방서 점검은 다음 달입니다.',
      alt: [{ when: function (S) { return !!(S.flags && S.flags.s1Told); }, text: '팀장이 되어 보니 신임들이 점검표를 미리 체크하는 관행이 아직 남아 있습니다. 2년차에 센터장에게 직접 말씀드렸던 일이 떠오릅니다. 소방서 점검은 다음 달입니다.' }],
      choices: [
        { label: '체크 전에 장비를 손으로 확인하는 순서를 표에 적는다', fx: { hp: -3, ready: 3, team: 1 }, lean: 'team' },
        { label: '하루를 잡아 전 팀 점검표를 다시 점검한다', fx: { hp: -7, ready: 9, team: -2 }, lean: 'rule' },
        { label: '관행은 두고 점검 날에만 대비한다', fx: { hp: 1, ready: -3, eval: 1 }, lean: 'perf' }
      ] },
    /* 갈래 B: 직접 점검·사유 기재·같이 점검(f_hose 2·3·4번) */
    { id: 's1_b2', year: 2, week: 16, tag: '점검', vfix: true, cond: hoseB,
      title: '점검 방식을 물어 온 점검반',
      text: '소방서 점검반이 센터를 다녀가며 작년 내가 쓴 점검표가 센터에서 가장 자세했다고 합니다. 칸마다 사진을 남기는 방식을 센터 점검표에 넣을지 의견을 내라고 합니다.',
      choices: [
        { label: '확인자 서명 칸만 넣자고 한다', fx: { hp: -1, ready: 2, eval: 1 }, lean: 'rule' },
        { label: '사진 기록을 넣은 개정안을 만든다', fx: { hp: -5, ready: 8, eval: 1 }, flag: 's1Photo', lean: 'rule', note: '뒤에서 소방서 표준안 이야기로 이어짐' },
        { label: '개정은 선임들이 정하라고 하고 점검만 한다', fx: { hp: 1, ready: -2, team: 1 }, lean: 'self' }
      ] },
    { id: 's1_b16', year: 16, week: 20, tag: '점검', vfix: true, cond: hoseB,
      title: '표본으로 뽑힌 우리 팀 점검표',
      text: '소방서에서 팀마다 점검표 표본을 내라고 합니다. 꼼꼼히 쓰는 습관이 몸에 밴 우리 팀 표가 눈에 띕니다. 칸이 많아 번거롭다는 말이 팀에서 나옵니다.',
      alt: [{ when: function (S) { return !!(S.flags && S.flags.s1Photo); }, text: '소방서에서 사진 기록 방식을 표준안 후보로 올렸습니다. 팀마다 의견을 내라고 합니다. 칸이 많아 번거롭다는 말이 팀에서 나옵니다.' }],
      choices: [
        { label: '표를 팀원들과 같이 고쳐 소방서에 낸다', fx: { hp: -4, team: 3, ready: 2 }, lean: 'team' },
        { label: '사진 기록을 팀원 모두 하도록 정한다', fx: { hp: -5, ready: 8, team: -2 }, lean: 'rule' },
        { label: '우리 팀 방식이라며 표본은 사양한다', fx: { hp: 1, ready: -1, eval: -2 }, lean: 'self' }
      ] },

    /* 줄기 2 · 일주일에 세 번 — 갈래 A: 복지 연계·의용소방대 방문(oldLink·oldKang) */
    { id: 's2_a9', year: 9, week: 36, tag: '반복 신고', vfix: true, cond: oldAct,
      title: '사례 회의에 와 달라는 연락',
      text: '4년차에 돌봄과 안부 방문으로 이어 둔 어르신 건으로 구청 {p:liaison}가 연락해 왔습니다. 그 어르신 일로 사례 회의를 하는데 구급 출동을 해 본 대원이 같이 앉아 달라고 합니다. 당번 다음 날 낮입니다.',
      choices: [
        { label: '혼자 참석해 출동 기록을 설명한다', fx: { hp: -5, cit: 4 }, lean: 'cit' },
        { label: '구급대원 한 명과 같이 간다', fx: { hp: -4, team: 7, cit: 2 }, lean: 'team' },
        { label: '출동 기록을 서면으로 정리해 보낸다', fx: { hp: -1, eval: 1, cit: 1 }, lean: 'rule' }
      ] },
    /* 갈래 B: 이송·전화 안내·연계가 이어지지 않음 */
    { id: 's2_b9', year: 9, week: 36, tag: '반복 신고', vfix: true, cond: function (S) { return CH(S, 'f_old') !== undefined && !oldAct(S); },
      title: '구급 일지에 계속 오르는 집',
      text: '4년차에 만난 혼자 사는 어르신 집이 센터 구급 일지에 올해도 여러 번 올라옵니다. {p:chief}이 반복 신고 대응안을 내라고 합니다. 구급대원들은 그 집 출동을 두고 의견이 갈립니다.',
      choices: [
        { label: '이송 기준 안내문을 만들어 구급대에 돌린다', fx: { hp: -3, eval: 2, team: 1 }, lean: 'rule' },
        { label: '구청 복지 담당과 합동 방문을 잡는다', fx: { hp: -5, cit: 3, team: 6 }, lean: 'cit' },
        { label: '지금처럼 출동 순번대로 간다', fx: { hp: -2, cit: 1, team: -2 }, lean: 'self' }
      ] },

    /* 줄기 3 · 불시 점검 건수 — 갈래 A: 쉬운 곳으로 채움(quotaEasy) */
    { id: 's3_a20', year: 20, week: 34, tag: '평정', vfix: true, cond: function (S) { return !!(S.flags && S.flags.quotaEasy); },
      title: '굳어 버린 점검 건수',
      text: '근무성적 평정 자료의 점검 실적란이 6년차에 쉬운 곳만 돌아 채운 건수 그대로 이어져 있습니다. {p:chief}은 건수가 안정적이라며 올해도 같은 방식으로 하라고 합니다.',
      choices: [
        { label: '위험 순위표로 점검 순서를 바꾸자고 {p:chief}께 말씀드린다', fx: { hp: -3, eval: -3, cit: 2 }, lean: 'rule',
          out: [{ p: 0.5, fx: { eval: 4 }, news: '다음 분기부터 순위표 기준으로 점검하기로 했습니다.' }, { p: 0.5, fx: {}, news: '검토해 보겠다는 말만 들었습니다.' }] },
        { label: '그대로 제출한다', fx: { hp: -3, eval: 8, cit: -4 }, lean: 'perf' },
        { label: '오래된 상가 비중을 늘리고 건수가 줄어든 이유를 적는다', fx: { hp: -5, eval: -1, cit: 3 }, lean: 'cit' }
      ] },
    /* 갈래 B: 오래된 상가 위주·순위표(quota 2·3번) */
    { id: 's3_a24', year: 24, week: 18, tag: '간담회', vfix: true, cond: function (S) { return !!(S.flags && S.flags.quotaEasy) && !S.endKind; },
      title: '상가 간담회',
      text: '상가 모임 간담회에서 불시 점검이 늘 쉬운 곳에만 몰린다는 말이 나옵니다. 6년차 이후 쉬운 곳 위주로 채워 온 점검표가 근거로 나옵니다. 올해 점검 계획에 이 의견을 넣을지 정해야 합니다.',
      choices: [
        { label: '서면으로 답하고 기존 계획을 유지한다', fx: { cit: -4, eval: 3 }, lean: 'perf' },
        { label: '점검 구역을 넓히는 계획으로 바꾸고 상가 모임과 같이 돈다', fx: { hp: -6, cit: 10, team: -1 }, lean: 'cit' },
        { label: '상가 의견은 받고 계획은 팀장들과 다시 정한다', fx: { hp: -2, team: 2, cit: 1 }, lean: 'team' }
      ] },
    { id: 's3_b24', year: 24, week: 18, tag: '간담회', vfix: true, cond: function (S) { return (CH(S, 'f_quota') === 1 || CH(S, 'f_quota') === 2) && !S.endKind; },
      title: '상가 간담회',
      text: '상가 모임 간담회에서 점검 건수가 적다는 불만과 오래된 건물까지 봐 줘서 고맙다는 말이 함께 나옵니다. 센터는 위험한 곳을 먼저 돌아 왔습니다. 올해 점검 계획에 상가 의견을 어디까지 넣을지 정해야 합니다.',
      choices: [
        { label: '센터 판단대로 계획을 유지한다', fx: { cit: -2, team: 2 }, lean: 'team' },
        { label: '점검 기록을 상가 모임에 공개하고 의견을 받아 계획에 넣는다', fx: { hp: -5, cit: 10, eval: -1 }, lean: 'cit' },
        { label: '점검 건수를 조금 늘리는 쪽으로 맞춘다', fx: { hp: -1, cit: 1, eval: 3 }, lean: 'perf' }
      ] },
    { id: 's3_b20', year: 20, week: 34, tag: '평정', vfix: true, cond: function (S) { return CH(S, 'f_quota') === 1 || CH(S, 'f_quota') === 2; },
      title: '건수가 모자란 센터',
      text: '20년차 평정 자료에서 우리 센터 불시 점검 건수가 소방서 평균보다 낮습니다. 6년차부터 위험한 곳을 먼저 도는 방식이라 한 곳에 시간이 오래 듭니다. 팀원 둘이 승진 심사를 앞두고 있습니다.',
      choices: [
        { label: '승진 심사를 앞둔 두 팀원의 기록부터 {p:chief}께 설명드린다', fx: { hp: -2, team: 3, eval: -2 }, lean: 'team' },
        { label: '점검 사유와 걸린 시간을 따로 정리해 평정 의견에 적는다', fx: { hp: -6, eval: 7, team: 1 }, lean: 'rule' },
        { label: '쉬운 곳을 늘려 건수를 채운다', fx: { hp: -3, eval: 4, cit: -3 }, lean: 'perf' }
      ] }
  );
  D.FLAGS.s1Photo = { gainMul: { ready: 1.05 } };   // s1_b2 사진 기록: 준비가 조금 더 잘 오름
  D.FLAGS.s1Told = {};                              // s1_a16 글(alt)과 결말 글이 읽음

  function F(k) { return function (S) { return !!(S.flags && S.flags[k]); }; }
  function REL(id) { return function (S) { return (S.rel[id] || 0) >= 4 && !(S.vary && (S.vary.offP || []).indexOf(id) >= 0); }; }
  function SEEN(id) { return function (S) { return !!S.chose && S.chose[id] !== undefined; }; }
  D.END_BITS = [
    { g: 'start', id: 'gong', when: SW('way', 'gong'), text: '공채로 들어와 보고와 일지는 처음부터 익숙했고, 현장 장비는 몇 해에 걸쳐 손에 익혔습니다.' },
    { g: 'start', id: 'emt', when: SW('way', 'emt'), text: '응급구조사로 일하다 소방관이 되어 구급 출동은 처음부터 자신 있었고, 화재와 구조 장비는 늦게 익혔습니다.' },
    { g: 'start', id: 'mil', when: SW('way', 'mil'), text: '의무소방으로 복무한 경험으로 장비는 빨리 익혔고, 시민 응대는 시간을 들여 배웠습니다.' },
    { g: 'start', id: 'far', when: SW('mate', 'far'), text: '외곽 센터에서 시작해 산길과 도로 구조 출동을 일찍 겪었습니다.' },
    { g: 'choice', id: 'alarmOrder', pri: -1, when: F('alarmOrder'), text: '출동 벨이 울리면 방화복을 순서대로 다 입고 타는 습관이 첫해에 붙었습니다.' },
    { g: 'choice', id: 'kidsClass', when: F('kidsClass'), text: '어린이집 소화기 교육을 맡아 아이들 질문을 받은 해가 있었습니다.' },
    { g: 'choice', id: 'hitReport', when: F('hitReport'), text: '구급차 안에서 밀쳐진 일을 폭행 피해로 신고한 적이 있습니다.' },
    { g: 'choice', id: 'parental', when: F('parental'), text: '아이가 태어난 해에는 육아휴직을 내 팀이 당번을 나눠 섰습니다.' },
    { g: 'choice', id: 'moved12', when: F('moved12'), text: '12년차에 다른 시 소방서로 옮겨 관내를 처음부터 다시 익혔습니다.' },
    { g: 'choice', id: 'coughFiled', when: F('coughFiled'), text: '기침이 낫지 않아 공상을 신청했고 그때 모은 출동 기록은 센터에 남았습니다.' },
    { g: 'choice', id: 'unionTalk', when: F('unionTalk'), text: '휴일 근무 수당을 함께 청구할 때는 설명 모임을 열어 후배들에게 절차를 말해 주었습니다.' },
    { g: 'choice', id: 'bGear', when: F('y_bGear'), text: function (S) { return S.rank === 's4' && S.path !== 'admin' ? '센터장이 된 해의 예산은 낡은 장비를 바꾸는 데 썼습니다.' : '마지막 해 센터 예산은 내 의견대로 낡은 장비를 바꾸는 데 쓰였습니다.'; } },
    { g: 'choice', id: 'bRest', when: F('y_bRest'), text: function (S) { return S.rank === 's4' && S.path !== 'admin' ? '센터장이 된 해의 예산은 대원 휴게실을 고치는 데 썼습니다.' : '마지막 해 센터 예산은 내 의견대로 대원 휴게실을 고치는 데 쓰였습니다.'; } },
    { g: 'choice', id: 'bEdu', when: F('y_bEdu'), text: function (S) { return S.rank === 's4' && S.path !== 'admin' ? '센터장이 된 해의 예산은 안전교육 차량을 들이는 데 썼습니다.' : '마지막 해 센터 예산은 내 의견대로 안전교육 차량을 들이는 데 쓰였습니다.'; } },
    { g: 'choice', id: 'lastTeach', pri: 2, when: function (S) { return CH(S, 'f_last') === 1; }, text: '24년차가 끝날 때 교육 부서로 옮겨 신임을 가르치기로 했습니다.' },
    { g: 'stem', id: 'hoseA', when: function (S) { return hoseA(S) && SEEN('d:s1_a2')(S); }, text: '1년차에 미리 체크해 둔 점검표는 2년차 점검에서 틀린 칸으로 돌아왔습니다.' },
    { g: 'stem', id: 'hoseB', when: function (S) { return hoseB(S) && SEEN('d:s1_b2')(S); }, text: '1년차 점검표를 미루지 않고 쓴 방식은 2년차에 소방서 점검반의 눈에 띄었습니다.' },
    { g: 'stem', id: 'oldA', when: SEEN('d:s2_a9'), text: '4년차에 돌봄으로 이어 둔 어르신 건은 9년차에 사례 회의 요청으로 돌아왔습니다.' },
    { g: 'stem', id: 'oldB', when: SEEN('d:s2_b9'), text: '4년차에 만난 어르신 집은 9년차에도 구급 일지에 올라 대응안을 내야 했습니다.' },
    { g: 'stem', id: 'quotaA', when: SEEN('d:s3_a20'), text: '6년차에 쉬운 곳으로 채운 점검 건수는 20년차 평정 때까지 이어졌습니다.' },
    { g: 'stem', id: 'quotaB', when: SEEN('d:s3_b20'), text: '6년차부터 위험한 곳을 먼저 돈 센터는 20년차 평정에서 점검 건수가 낮게 보였습니다.' },
    { g: 'person', id: 'seo', when: function (S) { return REL('seo')(S) && SEEN('a:seo3')(S); }, text: '퇴직한 서 소방경은 센터 훈련 방침이 어떻게 쓰이는지 가끔 물어 왔습니다.' },
    { g: 'person', id: 'munQuit', when: function (S) { return REL('mun')(S) && SEEN('a:mun3q')(S); }, text: '소방을 그만둔 문과는 안전교육 일 이야기를 가끔 나눴습니다.' },
    { g: 'person', id: 'munStay', when: function (S) { return REL('mun')(S) && SEEN('a:mun3s')(S); }, text: '같은 센터 문과는 합동 훈련 날짜를 맞추며 지냈습니다.' },
    { g: 'person', id: 'kang', when: function (S) { return REL('kang')(S) && SEEN('a:kang3')(S); }, text: '의용소방대 강 대장은 축제 안전 점검 때마다 센터 의견을 먼저 구했습니다.' },
    { g: 'person', id: 'jin', when: function (S) { return REL('jin')(S) && SEEN('a:jin3')(S); }, text: '고등학생 때 센터에 드나들던 진은 같은 팀 팀원이 되어 구조 자격 시험을 치렀습니다.' }
  ];
  D.BRANCHES = [
    { id: 'hoseA', when: hoseA }, { id: 'hoseB', when: hoseB },
    { id: 'oldA', when: function (S) { return CH(S, 'f_old') !== undefined && oldAct(S); } },
    { id: 'oldB', when: function (S) { return CH(S, 'f_old') !== undefined && !oldAct(S); } },
    { id: 'quotaA', when: F('quotaEasy') },
    { id: 'quotaB', when: function (S) { return CH(S, 'f_quota') === 1 || CH(S, 'f_quota') === 2; } }
  ];

  root.FIREFIGHTER_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
