/* 첫 대사 · 게임 문구와 숫자. 전역 이름은 ACTOR_DATA 입니다. 딜레마·들어온 일·큰 오디션·결말 조각은 dilemmas.js 에 있습니다.
   근거: D:\claude_tmp\firstpost\v6\facts_actor.md. [설계] 값은 게임용이며 도감에서 사실처럼 설명하지 않습니다.

   수치 키
     hp 체력, skill 연기력(단계), rep 현장 평판(제작진·캐스팅 쪽 신뢰), range 역의 폭, 통장은 S.coin(fx 키 coin, 만 원, 마이너스 가능)
     기록 works 출연작, aud 본 오디션, big 큰 역, shows 무대에 선 회차, lesson 수업 기록, teach 가르친 달
   주 번호는 이 파일과 dilemmas.js 에서 1부터(한 해 48주, 3월 첫 주 = 1). more.js 만 0부터.
   대표 해: y1 y2 y3 y5 y7 y10 y13 y16 y20. 단계(phase): 0 = 1~2년차, 1 = 3~5, 2 = 7~10, 3 = 13~16, 4 = 20.
   동네·극장·소속사·영화제 이름은 모두 지어낸 것입니다(새솔동, 골목극장, 극단 다락, 모서리기획, 새솔영화제). */
(function (root) {
  var D = {};

  /* ---------- 화면 문구 ---------- */
  D.T = {
    title: '첫 대사',
    sub: '배우 1~20년차',
    question: '공개 오디션 공고를 엽니다. 알바 근무표와 오디션 날짜를 같이 봐야 합니다.',
    start: '시작하기', cont: '이어 하기', records: '지난 기록', noRecord: '',
    year: '년차', termNews: '용어 도감',
    hp: '체력', skill: '연기력', rep: '현장 평판', range: '역의 폭', coin: '통장',
    works: '출연작', aud: '본 오디션', big: '큰 역', shows: '무대에 선 날', lesson: '수업 기록', teach: '가르친 달',
    speedPause: 'Ⅱ',
    nav: { room: '방', tasks: '할 일', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    taskGood: '제대로', taskQuick: '빨리',
    goodHint: '시간을 들여 제대로 합니다. 체력이 더 들고 연기력이나 평판이 오릅니다.',
    quickHint: '짧게 끝냅니다. 체력이 덜 들지만 오르는 것이 적고 가끔 뒤탈이 생깁니다.',
    weeksLeft: '주 남음', overdue: '마감 지남',
    semHead: '이번 반기에 시간을 어디에 쓸까요',
    semBody: '많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다', semCost: '이번 반기 주마다 체력', semOverlap: '겹침', semNow: '이번 반기', semNone: '고른 것 없음',
    firstHead: '첫 촬영을 마쳤습니다',
    firstBody: '이제 오디션 공고와 알바 근무, 들어온 일이 정해진 날 없이 옵니다. 일을 받으면 몇 주 동안 일정이 묶입니다.',
    ok: '계속', next: '다음', offWeek: '쉬는 주',
    collapseHead: '몸이 먼저 멈췄습니다',
    collapseBody: '오디션 전날 밤, 목소리가 나오지 않습니다. 내일 일정을 다시 잡아야 합니다.',
    collapseBodies: [
      '오디션 전날 밤, 목소리가 나오지 않습니다. 내일 일정을 다시 잡아야 합니다.',
      '촬영장 대기 의자에서 일어나다 어지러워 다시 앉았습니다. 오늘 일은 여기까지입니다.',
      '알바를 마치고 연습실에 갔다가 의자에 앉은 채 잠이 들었습니다. 연습이 끝나 있었습니다.',
      '감기가 열흘째 낫지 않습니다. 병원에서 며칠은 말을 아끼라고 합니다.',
      '같은 일로 다시 병원에 왔습니다. 의사가 요즘 하루에 몇 시간 자는지 묻습니다.'
    ],
    sick: '대신 설 사람 구하고 쉬기',
    sickNote: '알바와 잡힌 일정을 다른 사람에게 부탁하고 3주 쉽니다. 대신 서 준 사람 몫이 통장에서 나갑니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 쉬었습니다.',
    sickNews: '3주 동안 일정을 비우고 쉬었습니다.',
    leave: '이번 반기 일 내려놓기',
    leaveNote: '이번 반기 남은 일을 내려놓고 몸을 돌봅니다. 그동안 생계 일 수입은 줄고 고정 지출은 나갑니다.',
    leaveNews: '이번 반기는 일을 내려놓고 쉽니다.',
    backFromSick: '다시 일을 시작했습니다.',
    yearEndHead: '년차를 마쳤습니다',
    letter: '올해 들은 한마디', knowHead: '올해 얻은 노하우', knowBody: '한 장을 고릅니다.',
    assignHead: '올해 생계를 어떻게 꾸릴까요', assignBody: '알바와 연기에 쓸 시간을 나눕니다.',
    lifeLabel: '생계 일', lifeNow: '올해 생계 일',
    fixedDuty: '이미 정해졌습니다', assignGo: '이렇게 합니다',
    skipHead: '세월', skipGo: '다음 해로',
    forkHead: '7년차 4월, 갈림길',
    forkBody: '어느 무대에 주로 설지 정합니다. 어느 길이든 얻는 것과 치르는 것이 있습니다.',
    forkGo: '이 길로 갑니다',
    endHead: '배우 생활을 돌아봅니다',
    newGame: '새 게임', restYears: '쉬어 간 해', sickCount: '쉬어 간 횟수',
    stage: '단계', realTag: '실제 제도', warnTag: '예고했던 일', dilemmaPrefix: '', none: '없음',
    restYearMark: '쉬어 간 해', lockedTip: '',
    bookHead: '제도 도감', growthHead: '성장', tasksHead: '할 일', deepHead: '깊게 보기',
    taskDone: '제대로 마침', taskPassed: '빨리 마침', taskMissed: '마감 놓침', missed: '마감 놓침', riskHit: '뒤탈이 생겼습니다',
    knowOwned: '가진 노하우', roomItems: '방에 생긴 것', nextStage: '다음 단계까지',
    stars: '배우 기록', tutDone: '마쳤습니다', laterWord: '나중에', nothing: '',
    lateTask: '빨리 넘긴 일이 다시 돌아왔습니다.',
    /* 통장 */
    bank: '통장', bankUnit: '만 원',
    bankLine: '{m}월 생계 일 수입 {inc}만 원이 들어오고 고정 지출 {fixed}만 원이 나갔습니다.',
    bankLowLine: '{m}월은 들어온 돈보다 나간 돈이 많았습니다.',
    shopNote: '달마다 고정 지출 {f}만 원 · 생계 일 수입 {s}만 원',
    minusYears: '통장이 마이너스였던 해',
    homeUp: '올해 출연작이 {n}편이라 부모님이 집에 내는 생활비를 늘리자고 했습니다. 다음 해부터 달마다 {d}만 원 더 냅니다(지금 더 내는 몫 {h}만 원).',
    homeDown: '올해 출연작을 보고 부모님이 집에 내는 생활비를 달마다 {d}만 원 줄여 주었습니다(지금 더 내는 몫 {h}만 원).',
    homeEase: '통장이 바닥난 것을 보고 부모님이 집에 내는 생활비를 달마다 {d}만 원 줄여 주었습니다(지금 더 내는 몫 {h}만 원).',
    homeRow: '집에 더 내는 생활비', homeRowVal: '달마다 {h}만 원',
    /* 들어온 일·큰 오디션 */
    offerHead: '들어온 일', offerTag: '들어온 일',
    bigHead: '큰 오디션', bigTag: '큰 오디션',
    lockNote: '{n}주 동안 일정이 묶임',
    lockNow: '묶인 일정', lockWeeks: '{n}주 남음', lockFree: '비어 있음',
    openNow: '비워 둔 자리', openYes: '다음 큰 오디션 합격 확률 +{p}%',
    typeNow: '많이 맡은 결', typeNone: '아직 없음',
    payNews: '「{w}」 출연료 {c}만 원이 들어왔습니다.',
    auditionPass: '오디션을 본 단편 일에 붙었습니다. 대사가 두 줄 있습니다.',
    bigPass: '큰 오디션에 붙었습니다. 「{w}」 배역을 맡습니다.',
    bigFail: '큰 오디션 결과가 왔습니다. 이번에는 다른 배우가 맡게 되었습니다.',
    bigSkip: '이번 큰 오디션에는 지원하지 않았습니다.',
    askOk: '조건을 물었더니 서면 계약서와 함께 출연료를 조금 더 받기로 했습니다.',
    askNo: '조건을 묻는 사이 다른 배우로 정해졌다는 연락이 왔습니다. 비운 일정은 큰 오디션 준비에 씁니다.',
    passNews: '{p} 쪽으로 일을 넘겼습니다.',
    peerBack: '{p}가 지난번 넘겨준 일의 답이라며 오디션 자리를 하나 알려 주었습니다.',
    yearWorks: '올해 출연작', yearAud: '올해 본 오디션', yearBig: '올해 큰 오디션', yearIn: '올해 들어온 출연료',
    pathNow: '길', bigOkWord: '합격',
    endWorks: '출연작 {n}편, 큰 역 {b}번을 맡았습니다.', endNoBig: '출연작 {n}편을 남겼습니다. 큰 오디션 합격은 없었습니다.',
    endOpen: '들어온 일 가운데 {n}번은 비워 두고 다음 오디션을 기다렸습니다.',
    endMinus: '통장이 마이너스였던 해가 {n}번 있었습니다.',
    endRest1: '한 반기는 일을 내려놓고 몸을 돌봤습니다.', endRestN: '일을 {n}번 내려놓아 가며 여기까지 왔습니다.'
  };

  /* ---------- 달력 ---------- */
  D.MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];

  /* ---------- 돈 [설계] (만 원) ----------
     달마다: 생계 일 수입(SIDE[올해 생계 일]) − 고정 지출(FIXED[생활 시작 조건] + 단계마다 더하는 몫 + 학자금).
     출연료는 들어온 일을 받으면 몇 주 뒤 들어옵니다(방송 다음 달 지급 규정을 줄여 씀). */
  D.PAY = {
    start: 40,
    side: { full: 82, half: 55, none: 12, teach: 72 },
    fixed: { parents: 50, rent: 56, family: 59 },
    home: { step: 8, good: 6, goodCame: 10, cap: 40, promise: 10, help: 4, bad: 3, okW: 4 }, // v30: 부모님 집 판의 집에 내는 생활비(출연작이 적은 해마다 늘고 많은 해에 줄어듦)
    fixedAdd: [0, 6, 14, 22, 28],
    loan: 5, loanUntil: 3,          // 연극영화과 졸업: 5년차까지 학자금 상환(단계 1 끝까지)
    stageK: { y1: 1, y2: 1.1, y3: 1.3, y5: 1.6, y7: 2, y10: 2.4, y13: 2.8, y16: 3, y20: 3.2 },
    pathK: { media: 1.3, stage: 0.65, musical: 1, voice: 0.8 },
    agencyK: 0.8,
    delay: [4, 7]                    // 출연료가 들어오기까지 주
  };

  /* ---------- 숫자 균형 [설계] ---------- */
  D.BAL = {
    weeksPerMonth: 4,
    regen: 2.7, stageRegen: 0.1, pendingStress: 0.38,
    repBase: 50,
    sickHp: 55, leaveHp: 100, sickCoin: -12,
    stages: [0, 40, 110, 220, 370, 560],
    rates: { parttime: 0.15, audition: 0.12, profile: 0.08, lesson: 0.07, rehearse: 0.06, contact: 0.06, money: 0.05, shoot: 0.0, promo: 0.0 },
    monthBusy: { 3: 1.1, 4: 1.0, 5: 1.0, 6: 1.0, 7: 1.05, 8: 1.05, 9: 1.1, 10: 1.0, 11: 1.0, 12: 1.05, 1: 0.9, 2: 0.9 },
    /* 들어온 일: 해마다 정한 주 ±2(1년차는 한 번). 소속사가 있으면 한 번 더 */
    offerWeeks: [12, 35], offerWeeks1: [18], offerAgency: 24,
    /* 큰 오디션: 2년차부터. 결과 확률 = base + (연기력 단계 − 1) × lv + 역의 폭 × range + 평판 × rep + 비워 둠 open + 선택지 보정 */
    bigWeeks: [27], bigMedia: [21, 43],
    big: { base: 0.1, lv: 0.06, range: 0.0025, rep: 0.0015, open: 0.12, min: 0.05, max: 0.85, lock: 8, pay: 110 },
    lockTask: 0.35,          // 묶인 주에 촬영·공연 일이 생길 확률
    auditPass: 0.32,        // 오디션 준비를 제대로 하면 작은 일에 붙을 확률
    firstTaskBy: 7,         // v30: 첫해 이 주(0부터)까지 할 일이 없으면 알바 근무 하나
    weekK: [['y2', 1.15]]
  };

  /* ---------- 할 일 ---------- */
  D.TASKS = {
    parttime: { name: '알바 근무', icon: 'hobong',
      good: { hp: -5, coin: 6 }, quick: { hp: -2, coin: 3, risk: { p: 0.3, coin: -4, news: '주문을 두 번 잘못 받아 사장님과 마감 뒤에 이야기를 나눴습니다.' } },
      miss: { hp: -7, coin: -8 } },
    audition: { name: '오디션 준비', icon: 'note',
      good: { hp: -6, skill: 1, aud: 1 }, quick: { hp: -2, aud: 1, risk: { p: 0.35, rep: -2, news: '지정 대사 한 줄이 엉켜 심사 쪽 표정이 굳었습니다.' } },
      miss: { hp: -8, rep: -3 } },
    profile: { name: '프로필·지원서', icon: 'inbox',
      good: { hp: -3, rep: 2 }, quick: { hp: -1, risk: { p: 0.35, rep: -2, spawn: 'profile', news: '지원서에 다른 작품 이름이 그대로 남아 있었습니다. 다시 보냅니다.' } },
      miss: { hp: -5, rep: -4 } },
    lesson: { name: '연기·발성 수업', icon: 'cap',
      good: { hp: -5, skill: 1.2, coin: -3, lesson: 1 }, quick: { hp: -2, coin: -3, risk: { p: 0.3, skill: -1, news: '수업 내용을 절반만 따라가 다음 시간이 버거웠습니다.' } },
      miss: { hp: -4, coin: -3 } },
    rehearse: { name: '연습·리딩', icon: 'team',
      good: { hp: -6, rep: 2, skill: 0.6 }, quick: { hp: -2, risk: { p: 0.35, rep: -4, news: '동선을 몰라 장면 연습이 두 번 멈췄습니다.' } },
      miss: { hp: -7, rep: -6 } },
    shoot: { name: '촬영·공연', icon: 'star',
      good: { hp: -7, rep: 3, skill: 0.5 }, quick: { hp: -3, risk: { p: 0.35, rep: -5, news: '대사를 놓쳐 같은 장면을 다섯 번 다시 찍었습니다.' } },
      miss: { hp: -9, rep: -9 } },
    money: { name: '정산·서류', icon: 'doc',
      good: { hp: -3, coin: 4 }, quick: { hp: -1, risk: { p: 0.35, coin: -3, news: '영수증 한 장이 빠져 정산이 한 달 밀렸습니다.' } },
      miss: { hp: -5, coin: -6 } },
    contact: { name: '연락·일정 조율', icon: 'phone',
      good: { hp: -3, rep: 2 }, quick: { hp: -1, risk: { p: 0.35, rep: -3, news: '촬영 날짜를 잘못 적어 다시 전화를 돌렸습니다.' } },
      miss: { hp: -5, rep: -5 } },
    promo: { name: '홍보·인터뷰', icon: 'bulb',
      good: { hp: -4, rep: 3 }, quick: { hp: -1, risk: { p: 0.3, rep: -3, news: '인터뷰에서 작품 이야기를 짧게 끝내 홍보 담당이 아쉬워했습니다.' } },
      miss: { hp: -5, rep: -4 } }
  };
  /* 단계(0~4)마다 일 제목 */
  D.TITLES_BY_TIER = {
    parttime: [['카페 오픈 근무', '주말 마감 근무', '물류 상하차 하루', '행사장 안내 알바', '대신 서 주는 근무'], ['카페 오픈 근무', '촬영 없는 날 근무', '주말 마감 근무', '행사 진행 알바'], ['카페 주말 근무', '학원 보조 수업', '행사 사회 알바'], ['학원 주말 수업', '행사 사회', '낭독회 진행'], ['학원 특강', '행사 사회']],
    audition: [['공개 오디션 지정 대사', '자유 연기 1분 준비', '영상 오디션 찍기', '학생 영화 오디션', '웹드라마 단역 오디션'], ['드라마 단역 오디션', '영화 조연 2차 오디션', '자유 연기 바꾸기', '사투리 대사 연습'], ['조연 배역 리딩 오디션', '감독 미팅 준비', '영상 오디션 다시 찍기'], ['주요 배역 미팅', '대본 리딩 오디션'], ['주요 배역 미팅', '새 작품 첫 미팅']],
    profile: [['프로필 사진 고르기', '지원 메일 쓰기', '공고 마감 세 개 정리', '프로필 출력해 접기'], ['프로필 새로 찍기', '출연작 목록 고치기', '캐스팅 쪽에 연락 남기기'], ['연기 영상 묶음 고치기', '출연작 목록 고치기'], ['출연 이력 정리', '새 프로필 사진'], ['출연 이력 정리']],
    lesson: [['발성 수업', '연기 학원 장면 수업', '호흡 연습 수업', '움직임 수업'], ['카메라 연기 수업', '사투리 수업', '노래 수업'], ['노래·춤 수업', '낭독 수업', '대본 분석 모임'], ['새 기법 워크숍', '낭독 수업'], ['워크숍 참관']],
    rehearse: [['소극장 장면 연습', '대본 리딩 모임', '단편 영화 리허설'], ['연극 동선 맞추기', '대본 리딩', '상대 배우와 장면 맞추기'], ['연극 런스루', '리딩 날 준비', '대역 배우와 동선 맞추기'], ['후배들과 장면 맞추기', '전체 리딩'], ['전체 리딩', '마지막 런스루']],
    shoot: [['새벽 콜타임 촬영', '보조출연 대기', '단편 영화 야외 촬영', '소극장 회차 공연'], ['드라마 단역 촬영', '밤샘 야외 촬영', '연극 회차 공연', '보충 촬영'], ['조연 촬영 회차', '연극 주말 공연', '사후 녹음'], ['주연 촬영 회차', '공연 마지막 주'], ['마지막 작품 촬영', '기념 공연']],
    money: [['보조출연 일당 확인', '알바 급여 명세 보기', '출연료 입금 확인'], ['출연료 정산 확인', '예술활동증명 서류', '종합소득세 신고'], ['정산서 대조', '고용보험 서류', '세금 신고'], ['정산서 대조', '재방송료 안내 확인'], ['정산서 대조']],
    contact: [['촬영 날짜 확인 전화', '연습 일정 단체방', '알바 근무표 바꾸기'], ['매니저와 일정 맞추기', '제작진 연락 답하기', '연습 날짜 다시 잡기'], ['촬영·공연 일정 겹침 풀기', '출연 제안 검토 통화'], ['후배 일정 조율', '제작사와 출연 조건 통화'], ['마지막 일정 조율']],
    promo: [['공연 홍보 사진 찍기'], ['작품 홍보 사진 찍기', '무대 인사 준비'], ['제작발표회 준비', '인터뷰 답변 쓰기', '무대 인사 일정'], ['인터뷰', '제작발표회', '관객과의 대화'], ['인터뷰', '관객과의 대화']]
  };

  /* ---------- 첫 안내 8단계 (1년차 3월) ---------- */
  D.TUTORIAL = [
    { id: 'notice', icon: 'inbox', scene: 'notice', name: '공고 찾기', btn: '공고 보기',
      what: '배우 모집 공고를 훑어 내 나이와 맞는 배역, 지원 마감일을 찾습니다.',
      why: '며칠 만에 마감되는 공고도 있어 자주 보는 편이 좋습니다.' },
    { id: 'photo', icon: 'focus', scene: 'photo', name: '프로필 사진', btn: '사진 고르기',
      what: '프로필 사진을 찍고 얼굴이 잘 보이는 몇 장을 고릅니다.',
      why: '심사하는 쪽은 사진과 출연 이력을 먼저 보고 오디션에 부를 사람을 정합니다.' },
    { id: 'apply', icon: 'doc', scene: 'apply', name: '지원서 보내기', btn: '지원하기',
      what: '사진, 키와 나이, 지금까지 한 작품, 연락처를 한 장에 담아 보냅니다.',
      why: '출연 이력 칸이 비어 있어도 학생 영화나 연극 한 편이 첫 줄이 됩니다.' },
    { id: 'lines', icon: 'note', scene: 'lines', name: '지정 대사 외우기', btn: '대사 외우기',
      what: '오디션에서 읽을 대사를 받아 거울 앞에서 여러 번 읽어 봅니다.',
      why: '대사를 외워 두어야 심사하는 쪽의 요청에 다르게 해 볼 여유가 생깁니다.' },
    { id: 'audition', icon: 'seat', scene: 'audition', name: '첫 오디션', btn: '오디션 보기',
      what: '번호표를 받고 기다렸다가 심사 책상 앞에서 대사와 자유 연기를 합니다.',
      why: '결과는 며칠 뒤 붙은 사람에게만 연락이 오는 경우가 있습니다.' },
    { id: 'call', icon: 'run', scene: 'call', name: '콜타임', btn: '현장 가기',
      what: '단역 한 자리에 붙었습니다. 정해진 콜타임에 맞춰 촬영 현장에 갑니다.',
      why: '콜타임은 현장에 도착해야 하는 시각입니다. 늦으면 다음 연락이 오지 않을 수 있습니다.' },
    { id: 'wait', icon: 'rest', scene: 'wait', name: '대기와 촬영', btn: '촬영하기',
      what: '내 장면 순서를 기다렸다가 대사 한 줄을 여러 테이크로 찍습니다.',
      why: '촬영 날 대부분은 대기 시간입니다. 대기와 이동도 촬영 시간에 들어갑니다.' },
    { id: 'pay', icon: 'check', scene: 'pay', name: '출연료 확인', btn: '확인하기',
      what: '계약서에 적힌 출연료와 지급일을 확인하고 입금을 기다립니다.',
      why: '출연료는 촬영 뒤 정해진 날에 들어옵니다. 서면 계약서가 있어야 나중에 따질 수 있습니다.' }
  ];
  D.TUTORIAL_DONE = '첫 촬영을 마쳤습니다.';

  /* ---------- 방에 놓이는 물건(장면 키) ---------- */
  D.SCENE = [
    { id: 'notice', name: '공고를 띄운 노트북', step: 'notice' },
    { id: 'photo', name: '프로필 사진 첫 장', step: 'photo' },
    { id: 'apply', name: '지원서 봉투', step: 'apply' },
    { id: 'lines', name: '거울 앞 대본', step: 'lines' },
    { id: 'audition', name: '오디션 의자와 심사 책상', step: 'audition' },
    { id: 'call', name: '현관 옆 촬영 가방', step: 'call' },
    { id: 'wait', name: '대기 의자', step: 'wait' },
    { id: 'pay', name: '책상 위 통장', step: 'pay' },
    { id: 'poster', name: '내가 나온 작품 포스터', when: { works: 4 } },
    { id: 'books', name: '희곡 책장', when: { lesson: 12 } },
    { id: 'award', name: '새솔영화제 상패', when: { flag: 'festAward' } },
    { id: 'letter', name: '관객 편지 게시판', when: { shows: 40 } }
  ];

  /* ---------- 대표 해 ---------- */
  D.STAGES = [
    { id: 'y1', year: 1, name: '배우 지망생', goal: '공개 오디션을 보며 첫 출연작을 만듭니다.', opens: ['안내 8단계', '들어온 일'] },
    { id: 'y2', year: 2, name: '무명 배우', goal: '단편과 소극장에서 출연작을 늘립니다.', opens: ['생계 일 고르기', '큰 오디션'] },
    { id: 'y3', year: 3, name: '단역 배우', goal: '현장에서 이름을 기억하는 사람을 늘립니다.', opens: ['소속사 제안', '극단 연습 카드'] },
    { id: 'y5', year: 5, name: '대사가 는 배우', goal: '생계와 일정이 겹치는 해에도 통장을 지킵니다.', opens: ['같은 결의 역', '연기 영상 카드'] },
    { id: 'y7', year: 7, name: '조연 배우', goal: '주로 설 무대를 정하고 역의 폭을 넓힙니다.', opens: ['갈림길', '학원 강사 일'] },
    { id: 'y10', year: 10, name: '자리를 잡은 배우', goal: '큰 오디션에 붙어 큰 역을 맡습니다.', opens: ['길마다 다른 일', '홍보·인터뷰'] },
    { id: 'y13', year: 13, name: '선배 배우', goal: '연기력을 다시 쌓으며 후배와 함께 일합니다.', opens: ['후배', '다른 길 제안'] },
    { id: 'y16', year: 16, name: '현장의 선배', goal: '함께 일하는 사람들의 신뢰를 얻습니다.', opens: ['후배 봐 주기 카드', '작품을 맡는 제안'] },
    { id: 'y20', year: 20, name: '20년차 배우', goal: '고른 길에서 20년차를 마칩니다.', opens: ['마지막 해', '결말'] }
  ];
  D.SKIPS = [
    { from: 3, to: 5, text: '4년차에는 단역 열 편 남짓을 찍고 알바 근무표를 두 번 바꿨습니다.', fx: { skill: 16 }, works: 3, shows: 8 },
    { from: 5, to: 7, text: '6년차에는 같은 촬영장 사람들이 내 이름을 먼저 불렀습니다.', fx: { skill: 22 }, works: 3, shows: 10 },
    { from: 7, to: 10, text: '8~9년차에는 고른 무대에서 작품을 이어 갔습니다.', fx: { skill: 30 }, works: 4, shows: 25 },
    { from: 10, to: 13, text: '11~12년차에는 오디션보다 미팅이 많아졌습니다.', fx: { skill: 30 }, works: 4, shows: 25 },
    { from: 13, to: 16, text: '14~15년차에는 후배들과 같은 작품에 자주 섰습니다.', fx: { skill: 30 }, works: 4, shows: 25 },
    { from: 16, to: 20, text: '17~19년차에는 한 해에 두세 작품씩 이어 했습니다.', fx: { skill: 36 }, works: 6, shows: 30 }
  ];

  /* ---------- 반기 카드(3월·9월) ---------- */
  D.CARDS = [
    { id: 'class', name: '연기 수업 등록', icon: 'cap', cost: 0.6, from: 1,
      gain: { skill: 0.5, coin: -1.5, lesson: 0.15 }, eff: '연기력 2주에 +1, 수업 기록 7주에 +1, 통장 2주에 −3만 원', risk: '수업료가 나가고 알바 뒤 저녁이 사라집니다' },
    { id: 'tour', name: '프로필 돌리기', icon: 'inbox', cost: 0.55, from: 1,
      gain: { rep: 0.2 }, mod: { rate: { profile: 1.4 } }, eff: '현장 평판 5주에 +1, 프로필·지원서 일이 40% 늘어남', risk: '반려되는 지원서가 늘어납니다' },
    { id: 'night', name: '야간 알바 더하기', icon: 'hobong', cost: 0.85, from: 1,
      gain: { coin: 2.5 }, mod: { rate: { audition: 0.85 } }, eff: '통장 2주에 +5만 원', risk: '오디션 준비 일이 15% 줄고 잠이 줄어듭니다' },
    { id: 'body', name: '발성·몸 쓰기', icon: 'run', cost: 0.4, from: 1,
      gain: { skill: 0.2 }, mod: { cost: { shoot: 0.85, rehearse: 0.85 } }, eff: '연기력 5주에 +1, 촬영·공연과 연습에 드는 체력 15% 줄어듦', risk: '아침 한 시간을 씁니다' },
    { id: 'rest', name: '쉼', icon: 'rest', cost: -1.8, from: 1, rest: true,
      gain: { skill: -0.1, rep: -0.05 }, eff: '체력 주마다 +2', risk: '연락을 덜 받아 평판과 연기력이 조금 깎입니다' },
    { id: 'read', name: '대본 읽기 모임', icon: 'note', cost: 0.45, from: 2,
      gain: { range: 0.2, skill: 0.15 }, eff: '역의 폭 5주에 +1, 연기력 7주에 +1', risk: '쉬는 날 저녁을 모임에 씁니다' },
    { id: 'troupe', name: '극단 연습 참여', icon: 'team', cost: 0.65, from: 3,
      gain: { rep: 0.15, range: 0.2 }, mod: { rate: { rehearse: 1.3 } }, eff: '역의 폭 5주에 +1, 현장 평판 7주에 +1, 연습 일이 30% 늘어남', risk: '출연료 없는 연습 날이 늘어납니다' },
    { id: 'clip', name: '연기 영상 올리기', icon: 'focus', cost: 0.5, from: 5,
      gain: { rep: 0.15 }, mod: { rate: { profile: 0.8 } }, eff: '현장 평판 7주에 +1, 프로필 일이 20% 줄어듦', risk: '찍고 고르는 밤이 늘어납니다' },
    { id: 'mentor', name: '후배 봐 주기', icon: 'kid', cost: 0.5, from: 13,
      gain: { rep: 0.3 }, eff: '현장 평판 10주에 +3', risk: '내 대본 볼 시간이 줄어듭니다' }
  ];

  /* ---------- 올해 생계 일(2년차부터, 해 첫 주) ---------- */
  D.LIVES = [
    { id: 'full', name: '알바를 늘린다', warn: '달마다 수입 82만 원, 알바 일이 늘고 오디션·수업 일이 줄어듦, 체력이 덜 돌아옴',
      mod: { parttime: 1.6, audition: 0.7, lesson: 0.7 }, regen: -0.2 },
    { id: 'half', name: '알바와 연기를 반씩', warn: '달마다 수입 55만 원' },
    { id: 'none', name: '연기에만 쓴다', warn: '달마다 수입 12만 원, 알바 일이 거의 없고 오디션·수업 일이 늘어남, 연기력이 더 오름',
      mod: { parttime: 0.25, audition: 1.3, lesson: 1.25 }, gainMod: {}, mul: { skill: 1.1 } },
    { id: 'teach', name: '연기 학원 강사 일', warn: '달마다 수입 72만 원, 알바 대신 학원 수업(가르친 달이 쌓임), 연습 일이 조금 줄어듦',
      mod: { parttime: 0.2, rehearse: 0.85 }, fromYear: 7 }
  ];
  D.ASSIGN_META = { life: { from: 2, first: 'half' } };

  /* 예고했던 일(생계 일에 따라) */
  D.WARN_EVENTS = [
    { id: 'full_tired', when: { life: 'full', week: 20 }, p: 0.6, text: '알바 근무가 이어져 오디션 전날에도 마감까지 일했습니다.', fx: { hp: -5 }, okText: '근무표를 미리 받아 오디션 날을 비워 두었습니다.' },
    { id: 'full_miss', when: { life: 'full', week: 37 }, p: 0.5, text: '근무와 겹쳐 공고 두 개의 마감을 놓쳤습니다.', fx: { rep: -3 }, okText: '쉬는 시간에 지원서를 미리 보내 두었습니다.' },
    { id: 'none_rent', when: { life: 'none', week: 16 }, text: '이번 달 들어온 돈이 거의 없어 내야 할 돈을 다음 달로 미뤘습니다.', fx: { coin: -6 } },
    { id: 'none_grow', when: { life: 'none', week: 30 }, p: 0.6, text: '오디션 준비에 쓴 시간 덕에 자유 연기가 몇 개 더 생겼습니다.', fx: { skill: 3 }, okText: '' },
    { id: 'half_clash', when: { life: 'half', week: 26 }, p: 0.5, text: '알바 근무와 연습 날짜가 겹쳐 하나를 바꿔야 했습니다.', fx: { hp: -2 }, spawn: ['contact'], okText: '근무표와 연습 날짜가 올해는 잘 맞았습니다.' },
    { id: 'teach_kids', when: { life: 'teach', week: 22 }, p: 0.6, text: '학원 아이들 발표회 준비로 주말 수업이 늘었습니다.', fx: { hp: -4, coin: 6 }, okText: '발표회가 무사히 끝났습니다.' }
  ];

  /* ---------- 노하우 ---------- */
  D.KNOWHOW = [
    { id: 'linesCard', name: '대사 카드', icon: 'note', text: '오디션 준비에 드는 체력이 30% 줄어듭니다.', mod: { cost: { audition: 0.7 } } },
    { id: 'callEarly', name: '콜타임 30분 전', icon: 'run', text: '촬영·공연 마감이 1주 늘어납니다.', mod: { dueTask: { shoot: 1 } } },
    { id: 'profileSet', name: '프로필 한 벌', icon: 'inbox', text: '프로필·지원서에 드는 체력이 30% 줄어듭니다.', mod: { cost: { profile: 0.7 } } },
    { id: 'shiftSwap', name: '근무표 바꾸기 요령', icon: 'hobong', text: '알바 근무에 드는 체력이 25% 줄어듭니다.', mod: { cost: { parttime: 0.75 } } },
    { id: 'receiptBox', name: '영수증 상자', icon: 'doc', text: '정산·서류에 드는 체력이 30% 줄어듭니다.', mod: { cost: { money: 0.7 } } },
    { id: 'throat', name: '목 아끼기', icon: 'sun', text: '10주에 체력이 3 더 돌아옵니다.', mod: { regen: 0.3 } },
    { id: 'waitBook', name: '대기 시간 대본', icon: 'book', text: '연습·리딩에 드는 체력이 25% 줄어듭니다.', mod: { cost: { rehearse: 0.75 } } },
    { id: 'callBack', name: '연락은 그날 안에', icon: 'phone', text: '연락·일정 조율 마감이 1주 늘어납니다.', mod: { dueTask: { contact: 1 } } },
    { id: 'firstRead', name: '첫 리딩 메모', icon: 'check', text: '빨리 처리한 일의 뒤탈이 25% 줄어듭니다.', mod: { risk: 0.75 } },
    { id: 'monthBook', name: '달마다 가계부', icon: 'medal', text: '통장이 5주에 2만 원씩 늘어납니다.', mod: { gain: { coin: 0.4 } } },
    { id: 'askName', name: '스태프 이름 외우기', icon: 'heart', text: '현장 평판이 8주에 1씩 올라갑니다.', mod: { gain: { rep: 0.12 } } },
    { id: 'peerNet', name: '동기 단체방', icon: 'team', text: '프로필·지원서 일이 25% 덜 생깁니다.', mod: { rate: { profile: 0.75 } } }
  ];

  /* 고른 선택이 남기는 지속 효과(mod 낱말은 engine/PACK.md). 딜레마 쪽 깃발은 dilemmas.js 가 더함 */
  D.FLAGS = {
    /* 단계(pack 이 켬): 일 생김과 체력 */
    st0: { rate: { parttime: 0.75, audition: 0.9, profile: 0.85, lesson: 0.75, rehearse: 0.55, contact: 0.55, money: 0.55 } },
    st1: { rate: { parttime: 0.8, audition: 1.0, profile: 0.9, rehearse: 0.9, contact: 0.9, money: 1.0 } },
    st2: { cost: { all: 1.15 }, rate: { parttime: 0.6, audition: 0.9, profile: 0.8, rehearse: 1.2, contact: 1.2, money: 1.1, promo: 1.0 } },
    st3: { cost: { all: 1.2 }, rate: { parttime: 0.45, audition: 0.8, profile: 0.6, rehearse: 1.3, contact: 1.4, money: 1.2, promo: 1.4, lesson: 0.8 } },
    st4: { cost: { all: 1.25 }, rate: { parttime: 0.4, audition: 0.7, profile: 0.5, rehearse: 1.3, contact: 1.4, money: 1.2, promo: 1.5, lesson: 0.7 } },
    /* 길(pack 이 켬) */
    pc_media: { rate: { audition: 1.2, contact: 1.2, promo: 1.3, rehearse: 0.7 } },
    pc_stage: { rate: { rehearse: 1.7, promo: 0.6, audition: 0.8 }, gainMul: { skill: 1.2, range: 1.3 } },
    pc_musical: { rate: { rehearse: 1.6, lesson: 1.4 }, cost: { rehearse: 1.2, shoot: 1.15 } },
    pc_voice: { rate: { audition: 0.9, rehearse: 0.6, shoot: 0.8 }, cost: { shoot: 0.8 }, regen: 0.15 },
    /* 일정이 묶인 주(pack 이 켬): 알바와 수업이 줄어듦 */
    locked: { rate: { parttime: 0.4, lesson: 0.5, audition: 0.6, profile: 0.6 } },
    /* 안내 뒤 첫 몇 주(손 뗀 사람이 쓰러지는 시간을 맞춤) */
    calm: { rate: { parttime: 1.45, audition: 1.45, profile: 1.45, lesson: 1.45, money: 1.45, contact: 1.45, rehearse: 1.45 } },
    /* 소속사 */
    agencyIn: { rate: { contact: 0.6, profile: 0.6, money: 0.8 } },
    loan: { gain: { coin: -0.5 } }
  };

  /* ---------- 올해 목표 [설계, sim 으로 문턱 조정] ----------
     kind: yrAud(올해 본 오디션) | cnt(누계) | res | coinEnd(해 끝 통장) | yrBig(올해 큰 오디션 합격) | path20 */
  D.GOALS = {
    y1: { text: '올해 오디션 6번 보기', kind: 'yrAud', target: 6 },
    y2: { text: '출연작 3편', kind: 'cnt', id: 'works', target: 3 },
    y3: { text: '현장 평판 78', kind: 'res', id: 'rep', target: 78 },
    y5: { text: '통장 30만 원 이상으로 해 넘기기', kind: 'coinEnd', target: 30 },
    y7: { text: '역의 폭 64', kind: 'res', id: 'range', target: 64 },
    y10: { text: '올해 큰 오디션 합격', kind: 'yrBig', target: 1 },
    y13: { text: '연기력 400', kind: 'res', id: 'skill', target: 400 },
    y16: { text: '현장 평판 84', kind: 'res', id: 'rep', target: 84 },
    y20: { text: '길마다', kind: 'path20', target: 1,
      media: { text: '큰 역 누계 3번', kind: 'cnt', id: 'big', target: 3 },
      stage: { text: '역의 폭 70', kind: 'res', id: 'range', target: 70 },
      musical: { text: '현장 평판 72', kind: 'res', id: 'rep', target: 72 },
      voice: { text: '연기력 470', kind: 'res', id: 'skill', target: 470 },
      none: { text: '현장 평판 70', kind: 'res', id: 'rep', target: 70 } }
  };

  /* ---------- 갈림길(7년차 6주) ---------- */
  D.FORK = {
    year: 7, week: 6,
    paths: [
      { id: 'media', name: '매체(드라마·영화)', icon: 'focus',
        eff: '들어온 일 출연료 30% 더, 큰 오디션이 해마다 두 번',
        risk: '같은 결로 굳는 속도가 빨라지고 촬영 대기가 길어집니다',
        gain: '큰 역을 맡을 기회가 늘어납니다', need: { text: '현장 평판 55', rep: 55 },
        ending: '주연을 맡는 배우로 20년차를 마쳤습니다.' },
      { id: 'stage', name: '무대(연극·극단)', icon: 'seat',
        eff: '연기력이 20% 더, 역의 폭이 30% 더 오름',
        risk: '출연료가 35% 적고 출연료 없는 연습 날이 많습니다',
        gain: '극단 다락의 무대에 오래 섭니다', need: null,
        ending: '극단 다락의 무대에 20년째 섭니다.' },
      { id: 'musical', name: '뮤지컬', icon: 'star',
        eff: '공연 회차가 많아 평판과 출연작이 잘 쌓임',
        risk: '노래·춤 수업과 연습이 늘고 체력이 더 듭니다',
        gain: '뮤지컬 무대에 섭니다', need: { text: '수업 기록 8', lesson: 8 },
        ending: '뮤지컬 무대에서 20년차를 마쳤습니다.' },
      { id: 'voice', name: '목소리(더빙·내레이션)', icon: 'phone',
        eff: '일정이 덜 묶이고(묶이는 주 절반) 체력이 덜 듦',
        risk: '큰 오디션이 줄고 얼굴이 덜 알려집니다',
        gain: '목소리로 일하는 배우가 됩니다', need: { text: '연기력 3단계 · 수업 기록 6', lv: 3, lesson: 6 },
        ending: '더빙과 내레이션을 맡는 목소리 배우로 20년차를 마쳤습니다.' }
    ]
  };

  /* ---------- 바닥 면담 ---------- */
  D.LOW = [
    { res: 'coin', below: 0, title: '밀린 지출',
      text: '통장이 마이너스입니다. 이번 달 고정 지출을 낼 돈이 모자랍니다.',
      texts: ['통장이 마이너스입니다. 프로필 사진값과 교통비가 겹친 달이라 고정 지출을 맞추기 어렵습니다.',
        '통장이 마이너스입니다. 연습 기간에 알바를 줄였더니 이번 달 고정 지출이 모자랍니다.',
        '통장이 마이너스입니다. 출연료 입금이 다음 달로 밀려 카드값을 낼 돈이 없습니다.',
        '통장이 마이너스입니다. 촬영이 이어진 달이라 근무를 못 나가 생활비가 비었습니다.',
        '통장이 마이너스입니다. 연습 기간이 길어진 작품이라 몇 달째 들어온 돈이 적습니다.',
        '통장이 마이너스입니다. 작품 사이 쉬는 달이 길어져 고정 지출이 그대로 쌓였습니다.',
        '통장이 마이너스입니다. 정산이 늦어지는 작품이 두 개라 이번 달 지출을 버티기 어렵습니다.',
        '통장이 마이너스입니다. 작품 사이 쉬는 달에 교통비와 수업료가 겹쳐 생활비가 모자랍니다.',
        '통장이 마이너스입니다. 마지막 해 작품 일정 사이에 쉬는 달이 생겨 지출이 앞섰습니다.'],
      choices: [
        { label: '알바를 한 달 더 늘린다', fx: { hp: -9, coin: 45 }, lean: 'self' },
        { label: '하루짜리 보조출연을 몰아서 한다', fx: { hp: -6, coin: 30, rep: 1 }, lean: 'craft' },
        { label: '아는 사람에게 돈을 빌린다', fx: { coin: 60, hp: -2 }, flag: 'loan', note: '3년 동안 통장에서 조금씩 갚음', lean: 'rule' }
      ] },
    { res: 'rep', below: 25, title: '끊긴 연락',
      text: '몇 달째 오디션 연락이 없습니다. 지난 현장에서 들은 말이 마음에 걸립니다.',
      texts: ['몇 달째 오디션 연락이 없습니다. 보낸 지원서 가운데 답이 온 것이 하나도 없습니다.',
        '몇 달째 오디션 연락이 없습니다. 지난 현장 조연출이 다른 배우를 먼저 부른다는 말을 들었습니다.',
        '몇 달째 오디션 연락이 없습니다. 같은 작품에 나온 배우들은 다음 작품 리딩에 들어갔습니다.',
        '몇 달째 미팅 연락이 없습니다. 제작사 사이에서 일정 맞추기 어려운 배우라는 말이 돈다고 합니다.',
        '몇 달째 새 작품 이야기가 없습니다. 함께하던 제작진이 다른 배우와 작업한다는 소식을 들었습니다.'],
      choices: [
        { label: '프로필을 들고 직접 찾아간다', fx: { hp: -7, rep: 8 }, lean: 'craft' },
        { label: '{p:senior}에게 소개를 부탁한다', fx: { hp: -2, rep: 6, coin: -4 }, lean: 'people' },
        { label: '알바를 하며 기다린다', fx: { hp: 2, coin: 10, rep: 1 }, lean: 'self' }
      ] }
  ];

  /* ---------- 한 해 정리에 뜨는 한마디 ---------- */
  D.LETTERS = {
    rep: {
      high: [{ t: '다음 작품 리딩에도 꼭 와 주세요. (조연출)', y: [1, 10] }, { t: '현장에서 대기 시간이 제일 짧았던 배우였습니다. (촬영 팀)', y: [3, 20] }, { t: '후배들이 선배님 현장을 먼저 묻습니다. (캐스팅 담당)', y: [13, 20] }],
      mid: [{ t: '대사는 좋았어요. 다음엔 콜타임 문자에 답만 빨리 주세요. (조연출)', y: [1, 10] }, { t: '다음 오디션 공고 나오면 한번 보내 볼게요. (캐스팅 담당)', y: [2, 16] }],
      low: [{ t: '요즘 연락이 잘 안 닿는다는 말이 돌아요. (동기 배우)', y: [1, 10] }, { t: '현장 일정은 한 번 더 확인하고 오세요. (조연출)', y: [2, 20] }]
    },
    range: {
      high: [{ t: '지난 작품이랑 같은 사람인 줄 몰랐어요. (관객 편지)', y: [3, 20] }, { t: '이번에도 전혀 다른 사람이 나왔네. (선배 배우)', y: [5, 20] }],
      mid: [{ t: '다음엔 조금 다른 결도 보고 싶어요. (연출)', y: [2, 16] }],
      low: [{ t: '그 역 하던 분이죠? 늘 그 느낌이에요. (관객)', y: [5, 20] }, { t: '같은 역만 들어오면 한 번은 쉬어 가도 돼. (선배 배우)', y: [5, 16] }]
    }
  };
  D.LETTER_TAGS = {
    tired: [{ t: '얼굴이 많이 상했어. 오늘은 마감 일찍 하고 가. (카페 사장님)', y: [1, 5] }, { t: '촬영 끝나면 바로 들어가서 자. (선배 배우)', y: [3, 20] }],
    poor: [{ t: '이번 달은 내가 밥 살게. 다음에 네가 붙으면 네가 사. (동기 배우)', y: [1, 10] }],
    late: [{ t: '처음 공개 오디션 줄 서던 날 기억나? (동기 배우)', y: [13, 20] }, { t: '선배님 작품 보고 연기 학원에 등록했어요. (후배)', y: [13, 20] }]
  };

  /* ---------- 결말 ---------- */
  D.TITLES = {
    lead: '주연을 맡는 배우', support: '오래 일한 조연 배우', stage: '무대에 서는 배우', musical: '뮤지컬 배우', voice: '목소리 배우',
    teach: '연기를 가르치는 사람', make: '작품을 만드는 사람', quit: '{y}년차에 다른 일로 간 사람'
  };
  D.END = {
    lead: '주연을 맡는 배우로 20년차를 마쳤습니다.',
    support: '이름보다 얼굴이 알려진 조연으로 20년을 일했습니다.',
    stage: '극단 다락의 무대에 20년째 섭니다.',
    musical: '뮤지컬 무대에서 20년차를 마쳤습니다.',
    voice: '목소리로 일하는 배우가 되었습니다.',
    teach: '{y}년차에 연기 학원 전임 강사가 되어 연기를 가르치는 일을 시작했습니다.',
    make: '{y}년차에 극단 다락을 맡아 작품을 직접 만드는 일을 시작했습니다.',
    quit: '{y}년차에 연기를 내려놓고 다른 일을 시작했습니다.'
  };

  /* ---------- 용어 도감 ---------- */
  D.TERMS = [
    { id: 'call', name: '콜타임', text: '촬영이나 공연 현장에 도착해야 하는 시각입니다.' },
    { id: 'take', name: '테이크', text: '같은 장면을 한 번 찍은 것을 말합니다. 같은 장면을 여러 번 찍으면 테이크 수가 늡니다.' },
    { id: 'reading', name: '리딩', match: ['대본 리딩'], text: '배우와 스태프가 모여 대본을 소리 내어 읽는 자리입니다.' },
    { id: 'pagescript', name: '쪽대본', text: '촬영 직전에 낱장으로 나오는 대본입니다. 2020년 방송연기자 조사에서 촬영 직전에 대본을 받았다는 응답이 33.4%였습니다.' },
    { id: 'extra', name: '보조출연', text: '화면 뒤쪽에 배경 인물로 나오는 출연입니다. 대사가 없는 경우가 많습니다.' },
    { id: 'bit', name: '단역', text: '대사가 적거나 한 장면에만 나오는 배역입니다.' },
    { id: 'ensemble', name: '앙상블', text: '뮤지컬에서 주연·조연 밖의 합창과 춤을 맡는 배우들입니다.' },
    { id: 'double', name: '더블 캐스팅', text: '한 배역을 둘 이상의 배우가 나눠 맡는 것입니다.' },
    { id: 'curtain', name: '커튼콜', text: '공연이 끝난 뒤 배우들이 무대에 나와 인사하는 순서입니다.' },
    { id: 'lastshow', name: '막공', match: ['마지막 공연'], text: '한 작품의 마지막 공연을 줄여 부르는 말입니다.' },
    { id: 'profile', name: '프로필', text: '사진과 키·나이, 출연 이력, 연락처를 담은 자료입니다. 오디션에 부를 사람을 정할 때 먼저 봅니다.' },
    { id: 'cd', name: '캐스팅 디렉터', match: ['캐스팅 담당'], text: '작품에 맞는 배우를 찾고 배역을 정하는 일을 맡는 사람이나 팀입니다.' },
    { id: 'exclusive', name: '전속계약', match: ['소속사'], text: '소속사에 일정·계약·홍보 같은 매니지먼트를 맡기는 계약입니다. 표준전속계약서는 계약 기간이 7년을 넘지 못하게 합니다.' },
    { id: 'free', name: '자유계약', text: '방송 출연료 등급과 상관없이 금액을 서로 정하는 계약입니다.' },
    { id: 'tong', name: '통 계약', text: '연습과 공연, 한 편의 촬영을 묶어 출연료를 한 번에 정하는 계약입니다.' },
    { id: 'reshoot', name: '보충촬영', text: '이미 찍은 장면을 더 찍는 일입니다. 방송 출연표준계약서는 일정을 미리 협의하도록 합니다.' },
    { id: 'adr', name: '사후녹음', text: '촬영 뒤 대사를 다시 녹음하는 일입니다.' },
    { id: 'artcert', name: '예술활동증명', text: '예술 활동을 직업으로 하고 있음을 확인받는 제도입니다. 예술인 복지 지원을 받을 때 쓰입니다.' },
    { id: 'rerun', name: '재방송료', match: ['저작인접권'], text: '방송이 다시 쓰일 때 출연한 사람에게 돌아가는 몫입니다.' },
    { id: 'standby', name: '대기', text: '촬영장에서 내 장면 순서를 기다리는 시간입니다. 방송 출연표준계약서는 대기와 이동도 하루 촬영 시간에 넣어 셉니다.' }
  ];

  /* ---------- 제도 도감(출처 있는 것만) ---------- */
  D.BOOK = [
    { id: 'gap', src: '조사', title: '크게 갈리는 수입', body: '2020년 방송연기자 실태조사 보도에서 연 출연료가 1,000만 원 미만인 사람이 79.4%였고, 1억 원을 넘는 4.8%가 출연료 총액의 70.1%를 받았습니다. 같은 조사에서 부업을 함께 하는 사람이 58.2%였습니다.' },
    { id: 'side', src: '조사', title: '두 사람 가운데 한 사람은 부업', body: '2024 예술인 실태조사 보도에서 예술인 두 명 가운데 한 명이 다른 일을 함께 했고, 전업으로 일하는 사람은 52.5%였습니다. 수입이 모자라 1년 넘게 활동을 쉰 적이 있는 사람은 23%였습니다.' },
    { id: 'contract', src: '공식', title: '표준전속계약서', body: '대중문화예술인(연기자 중심) 표준전속계약서는 계약 기간이 7년을 넘지 못하게 합니다. 소속사가 활동 수입을 먼저 받아 비용을 뺀 뒤 나누고, 나누는 비율은 서로 합의해 정합니다. 정산은 받은 날부터 45일 안에 하도록 합니다.' },
    { id: 'hours', src: '공식', title: '하루 촬영 시간', body: '대중문화예술인 방송·영상 출연표준계약서(비드라마 분야)는 하루 촬영을 대기와 이동을 포함해 18시간까지로 정합니다. 출연료는 처음 방송한 다음 달 15일 안에 주도록 합니다.' },
    { id: 'edit', src: '보도', title: '편집돼도 출연료', body: '2025년 출연표준계약서 개정 보도에 따르면 촬영한 장면이 편집으로 빠져도 촬영한 몫의 출연료를 주도록 했고, 새 플랫폼에 쓸 때는 따로 합의하도록 했습니다.' },
    { id: 'written', src: '조사', title: '서면 계약', body: '2020년 방송연기자 실태조사 보도에서 방송 프로그램 출연 때 서면 계약을 했다는 응답은 49.4%였습니다. 서면 계약서가 없으면 출연료나 일정 다툼이 생겼을 때 근거가 약합니다.' },
    { id: 'unpaid', src: '보도', title: '출연료 체불', body: '문화예술 종사자 가운데 보수를 제때 받지 못한 경험이 있다는 응답이 17.9%라는 보도가 있습니다. 뮤지컬 배우 조사(2018)에서는 48.2%가 출연료 체불을 겪었다고 답했습니다.' },
    { id: 'academy', src: '보도', title: '학원형 기획사 피해', body: '"오디션에 붙었으니 수업료를 내라"는 식의 학원형 기획사 피해 상담이 2023년부터 2026년 6월까지 한국소비자원에 366건 접수되었고, 그 가운데 50.3%가 아동·청소년이었다는 보도가 있습니다.' },
    { id: 'theater', src: '공식 통계', title: '공연 무대', body: '2024 공연예술조사에서 한 해에 오른 연극과 뮤지컬 공연은 각각 수천 건이었습니다. 표를 판 돈은 뮤지컬이 가장 많았습니다.' },
    { id: 'musical', src: '조사', title: '뮤지컬 배우의 몸', body: '2018 뮤지컬 배우 실태 조사 보도에서 공연 중 다쳤을 때 병원비를 본인이 낸 경우가 41.2%였습니다. 연습 기간은 1~2개월인 경우가 67.6%였고, 30.8%는 6개월 넘게 뮤지컬 작업이 없었던 적이 있다고 답했습니다.' },
    { id: 'agency', src: '보도', title: '소속사', body: '2025 대중문화예술산업 실태조사 보도에서 소속사에 소속된 연기자는 수천 명이었고, 거의 모두 표준전속계약서로 계약했습니다.' }
  ];

  root.ACTOR_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
