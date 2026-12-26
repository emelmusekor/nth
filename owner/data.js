/* 첫 주문 · 배달음식점 사장 모드의 문구와 숫자는 모두 이 파일에서 고칩니다. 전역 이름은 OWNER_DATA 입니다.

   이 모드에만 있는 키
     STARTS  판마다 자동으로 뽑히는 시작 조건(축 셋: 업종·가게 자리·밑천)
     KINDS   업종마다 객단가·원가율·주 기본 주문·주방 한도
     PAY     돈 계산 숫자(수수료 구간, 배달비, 달마다 나가는 돈)
     HOLD    「버틸까」 창(통장이 오래 마이너스일 때)

   수치 키 이름
     hp 체력, skill 손맛(성장 단계), star 평점, reach 노출, clean 위생, bond 사람 사이(알바·라이더·이웃).
     기록: orders 낸 주문, closes 폐업, staffN 일손. 통장 S.coin(만 원, 마이너스 가능).
   선택지 꼬리표
     lean: 'sell' 많이 팔기 | 'margin' 남기기 | 'taste' 맛·품질 | 'people' 사람 | 'self' 내 몸·가족
     end: 'pass' | 'close'  그해 끝에 결말
     keep: true  판마다 늘 나오는 딜레마(맞물린 사건·결말 창)
   글의 {menu} 는 업종 낱말(치킨·떡볶이·찜닭·덮밥)로 바뀝니다({menu}{을} 은 받침에 맞춤).
   주 번호는 이 파일에서 모두 1부터(한 해 48주, 3월 첫 주 = 1).
   도시·가게·앱·사람 이름은 모두 지어낸 것입니다. 확률·금액은 게임용 값입니다.
*/
(function (root) {
  var D = {};

  D.T = {
    title: '첫 주문',
    sub: '솔빛동에 작은 배달 가게를 열고 첫 주문을 받습니다.',
    question: '위생교육 6시간을 듣고 보건증과 영업신고증을 받았습니다. 배달 앱에 가게를 올린 첫날입니다.',
    start: '시작하기', cont: '이어 하기', records: '지난 기록', noRecord: '',
    year: '년차', termNews: '용어 도감',
    hp: '체력', skill: '손맛', star: '평점', reach: '노출', clean: '위생', bond: '사람 사이',
    orders: '낸 주문', closes: '폐업', study: '공부',
    speedPause: 'Ⅱ',
    nav: { room: '가게', tasks: '주문', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    navShort: { growth: '성장' },
    taskGood: '제대로', taskQuick: '서둘러',
    goodHint: '제대로 해냅니다. 체력이 더 들고 평점·손맛이 오릅니다.',
    quickHint: '서둘러 넘깁니다. 체력이 덜 들지만 맛·양 불만 같은 뒤탈이 생길 수 있습니다.',
    weeksLeft: '주 남음', overdue: '늦음',
    semHead: '이번 반기에 시간을 어디에 쓸까요',
    semBody: '많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다', semCost: '이번 반기 주마다 체력', semOverlap: '겹침', semNow: '이번 반기', semNone: '고른 것 없음',
    firstHead: '첫 달을 마쳤습니다',
    firstBody: '이제 주문이 정해진 날 없이 몰립니다. 미룬 일은 주마다 몸을 무겁게 하고, 놓친 주문은 평점을 깎습니다.',
    ok: '계속', next: '다음',
    collapseHead: '몸이 먼저 멈췄습니다',
    collapseBody: '마감 뒤 주방 바닥을 닦다 그대로 주저앉았습니다. 이틀은 문을 닫기로 했습니다.',
    collapseBodies: [
      '마감 뒤 주방 바닥을 닦다 그대로 주저앉았습니다. 가게 문을 잠시 닫기로 했습니다.',
      '아침 발주를 하다 어지러워 병원에 갔습니다. 두 주 쉬라는 말을 들었습니다.',
      '몇 주째 밥을 서서 먹었습니다. 위염 진단을 받았습니다.',
      '손목이 저려 칼을 잡기 어려웠습니다. 진료를 받고 쉬기로 했습니다.',
      '같은 증상으로 다시 병원에 왔습니다. 의사가 하루에 몇 시간 서 있는지 묻습니다.'
    ],
    sick: '두 주 문 닫기',
    sickNote: '두 주 동안 가게 문을 닫고 쉽니다. 그동안 주문은 없고 임대료는 그대로 나갑니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 쉬었습니다.',
    sickNews: '가게 문을 닫고 쉬었습니다.',
    leave: '반기 동안 쉬기',
    leaveNote: '이번 반기 남은 기간 영업을 줄이고 치료를 받습니다. 그동안 주문이 거의 없고 그해 목표에 불리합니다.',
    leaveNews: '이번 반기는 영업을 줄이고 치료를 받습니다.',
    backFromSick: '다시 가게 문을 열었습니다.',
    yearEndHead: '년차를 마쳤습니다',
    letter: '올해 들은 한마디', knowHead: '올해 얻은 노하우', knowBody: '한 장을 고릅니다.',
    assignHead: '올해를 어떻게 꾸려 갈까요', assignBody: '영업 방식과 배달 방식을 고릅니다.',
    openLabel: '영업 방식', delivLabel: '배달 방식', openNow: '올해 영업', delivNow: '올해 배달',
    fixedDuty: '이미 정해졌습니다', assignGo: '이렇게 합니다',
    skipHead: '세월', skipGo: '다음 해로',
    forkHead: '4년차 9월, 갈림길',
    forkBody: '가게를 어떤 모양으로 키울지 정합니다.',
    forkGo: '이 길로 갑니다',
    endHead: '가게 일을 마쳤습니다',
    newGame: '새 게임', restYears: '쉬어 간 해', sickCount: '쉬어 간 횟수',
    stage: '단계', realTag: '실제 제도', warnTag: '예고했던 일', dilemmaPrefix: '', none: '없음',
    restYearMark: '쉬어 간 해', lockedTip: '',
    bookHead: '제도 도감', growthHead: '성장', tasksHead: '주문', deepHead: '깊게 보기',
    taskDone: '제대로 마침', taskPassed: '서둘러 마침', taskMissed: '놓침', missed: '놓침', riskHit: '뒤탈이 생겼습니다',
    knowOwned: '가진 노하우', roomItems: '가게에 생긴 것', nextStage: '다음 단계까지',
    stars: '가게 기록', tutDone: '마쳤습니다', laterWord: '나중에', nothing: '',
    lateTask: '서둘러 넘긴 일이 다시 돌아왔습니다.',
    startHead: '이번 판',
    bankUnit: '만 원', bank: '통장',
    bankLine: '{m}월 정산 · 주문 정산 {in}만 원 · 나간 돈 {out}만 원',
    bankLow: '{m}월 정산 · 나간 돈 {out}만 원이 주문 정산 {in}만 원보다 많았습니다.',
    yearIn: '올해 주문 정산', yearOut: '올해 나간 돈', yearBank: '해 끝 통장', yearOrders: '올해 낸 주문', yearStar: '해 끝 평점',
    minusYears: '통장이 바닥난 해',
    shopNote: '달마다 나가는 돈 {f}만 원 · 지난주 주문 {n}건',
    perOrder: '주문 한 건에 남는 돈', perOrderUnit: '원', weekOrders: '지난주 주문', kitchenCap: '주방이 감당하는 주문', feeNow: '중개 수수료', outNow: '달마다 나가는 돈',
    orderUnit: '건', overNews: '주문이 주방 한도를 넘었습니다. 조리 대기가 길어졌습니다.',
    holdHead: '버틸까', holdTag: '통장',
    menuWord: { chicken: '치킨', snack: '떡볶이', jjim: '찜닭', bowl: '덮밥' },
    endLeanHead: '고른 쪽'
  };

  D.MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];

  D.BAL = {
    weeksPerMonth: 4,
    regen: 2.35, stageRegen: 0.08, pendingStress: 0.34,
    sickHp: 55, leaveHp: 100,
    stages: [0, 40, 110, 220, 370, 560],
    rates: { lunch: 0.09, dinner: 0.11, pickup: 0.08, review: 0.06, prep: 0.06, wash: 0.05, books: 0.04, menu: 0.04, staff: 0.04 },
    monthBusy: { 3: 1.0, 4: 1.0, 5: 1.05, 6: 1.05, 7: 1.1, 8: 1.1, 9: 1.0, 10: 1.0, 11: 1.0, 12: 1.05, 1: 1.0, 2: 0.95 },
    reachDecay: 1.1, cleanDecay: 0.3, starDrift: 0.02,
    over: { star: 1.5 },
    hold: { below: -200, weeks: 10, from: 3, max: 3 },
    chefOffer: { years: [6, 8], week: 20, hp: 40, star: 50 },
    weekK: [['y2', 1.2]]
  };
  D.COLLAPSE = { sickWeeks: 2 };
  /* 몇 해 동안만 이어지는 선택(그해 + n해) */
  D.TIMED = { freeDel: 1, priceDown: 1, adPer: 1, adFix: 1 };

  /* 업종 [설계]: 객단가(만 원)·원가율·주 기본 주문·주방 한도(주) */
  D.KINDS = {
    chicken: { price: 2.6, cost: 0.38, base: 88, cap: 115 },
    snack: { price: 2.0, cost: 0.33, base: 120, cap: 150 },
    jjim: { price: 3.0, cost: 0.36, base: 72, cap: 90 },
    bowl: { price: 1.7, cost: 0.33, base: 150, cap: 180 }
  };
  D.PAY = {
    pack: 0.05, pay: 0.03,
    fee: { first: 0.078, top: 0.078, mid: 0.068, low: 0.02, topAt: 130, midAt: 70, firstWeeks: 12 },
    deliv: { app: 0.25, mix: 0.3, pick: 0.15 },
    month: { 7: 1.08, 8: 1.05, 12: 1.1, 1: 1.08, 2: 0.95 },
    rent: { street: 190, alley: 110, shared: 75 },
    spotMul: { street: 1.25, alley: 1.0, shared: 0.92 },
    upkeep: 30, living: 95, livingUp: [0, 10, 20, 30, 35],
    loan: { month: 25, years: 5 }, family: { month: 10, years: 6 },
    staff: { part: 55, full: 95, regular: 180 },
    ad: { per: 0.08, fix: 30 }, coupon: 0.1, free: 0.15,
    path: { keep: { mul: 0.9, deliv: 0.7 }, second: { mul: 1.8, rent: 230, cap: 1.9 }, brand: { mul: 1.35 }, fran: { cost: 0.04, fee: -0.005, royalty: 20 } },
    chefWeek: 42, reopenCost: 150, sellBack: 0.3
  };

  /* 판마다 뽑히는 시작 조건 */
  D.STARTS = [
    { id: 'kind', name: '업종', opts: [
      { id: 'chicken', name: '치킨', text: '한 그릇 값이 크고 원가도 높습니다. 저녁과 큰 경기 날에 주문이 몰립니다.', coin: 0, fx: {}, mod: { rate: { dinner: 1.3, lunch: 0.7 } } },
      { id: 'snack', name: '떡볶이·분식', text: '값이 싸고 주문이 많습니다. 학생 손님이 많아 리뷰가 자주 달립니다.', coin: 0, fx: {}, mod: { rate: { review: 1.4 } } },
      { id: 'jjim', name: '찜닭', text: '한 그릇이 크고 조리가 오래 걸립니다. 라이더가 기다리는 일이 잦습니다.', coin: 0, fx: { skill: 6 }, mod: { rate: { pickup: 1.5 } } },
      { id: 'bowl', name: '덮밥', text: '한 그릇에 남는 돈이 적고 점심 주문이 몰립니다. 밑손질이 많습니다.', coin: 0, fx: {}, mod: { rate: { lunch: 1.5, dinner: 0.8, prep: 1.2 } } }
    ] },
    { id: 'spot', name: '가게 자리', opts: [
      { id: 'street', name: '대로변 1층', text: '눈에 잘 띄어 주문이 많고 주방도 조금 넓습니다. 임대료가 달마다 190만 원이고, 주문이 주방 한도를 넘기 쉽습니다.', coin: 0, fx: { reach: 10 }, mod: {} },
      { id: 'alley', name: '골목 안 작은 가게', text: '임대료가 110만 원으로 낮습니다. 앱 밖에서는 가게가 잘 보이지 않습니다.', coin: 0, fx: {}, mod: { gainMul: { bond: 1.15 } } },
      { id: 'shared', name: '공유주방 한 칸', text: '이용료가 75만 원으로 가장 쌉니다. 위생은 같이 관리하지만 보관 자리가 좁습니다.', coin: 0, fx: { reach: -6 }, mod: { rate: { prep: 1.3, wash: 0.7 } } }
    ] },
    { id: 'fund', name: '밑천', opts: [
      { id: 'save', name: '모은 돈', text: '모아 둔 돈으로 열었습니다. 갚을 돈이 없고 여윳돈이 적습니다.', coin: 300, fx: {}, mod: {} },
      { id: 'loan', name: '은행 대출', text: '대출로 여윳돈을 넉넉히 마련했습니다. 5년 동안 달마다 25만 원을 갚습니다.', coin: 600, fx: {}, mod: {} },
      { id: 'family', name: '가족에게 빌린 돈', text: '가족에게 빌렸습니다. 달마다 10만 원씩 갚고 가족이 가게 일에 자주 들릅니다.', coin: 480, fx: { bond: 4 }, mod: {} }
    ] }
  ];

  D.TASKS = {
    lunch: { name: '점심 주문 몰림', icon: 'bolt',
      good: { hp: -5, star: 1.6, skill: 1.0 }, quick: { hp: -2, risk: { p: 0.22, star: -4, news: '서둘러 담다 양이 적다는 리뷰가 달렸습니다.' } },
      miss: { hp: -3, star: -5, reach: -2 }, titles: ['점심 주문 몰림'] },
    dinner: { name: '저녁 주문 몰림', icon: 'moon',
      good: { hp: -6, star: 1.8, skill: 1.2 }, quick: { hp: -3, risk: { p: 0.25, star: -4, news: '서둘러 낸 음식이 덜 익었다는 문의가 왔습니다.' } },
      miss: { hp: -3, star: -6 }, titles: ['저녁 주문 몰림'] },
    pickup: { name: '라이더 인계', icon: 'run',
      good: { hp: -2, star: 1.2, bond: 1.2 }, quick: { hp: -1, risk: { p: 0.25, star: -3, news: '포장을 서둘러 묶다 국물이 샜다는 리뷰가 달렸습니다.' } },
      miss: { hp: -2, star: -3, bond: -2 }, titles: ['라이더 인계'] },
    review: { name: '리뷰 답글', icon: 'note',
      good: { hp: -2, star: 1.5, reach: 1 }, quick: { hp: -1, risk: { p: 0.25, star: -3, news: '서둘러 단 답글 말투가 딱딱하다는 말이 나왔습니다.' } },
      miss: { hp: -1, star: -2 }, titles: ['리뷰 답글'] },
    prep: { name: '밑손질·발주', icon: 'flag',
      good: { hp: -3, skill: 0.6 }, quick: { hp: -1, risk: { p: 0.25, reach: -3, coin: -3, news: '재료가 떨어져 저녁에 품절을 걸었습니다.' } },
      miss: { hp: -2, star: -3 }, titles: ['밑손질'] },
    wash: { name: '위생·청소', icon: 'sun',
      good: { hp: -3, clean: 6 }, quick: { hp: -1, risk: { p: 0.25, clean: -5, news: '대충 닦은 후드에 기름때가 남았습니다.' } },
      miss: { hp: -2, clean: -5 }, titles: ['후드 청소'] },
    books: { name: '정산·세금', icon: 'doc',
      good: { hp: -2, coin: 3 }, quick: { hp: -1, risk: { p: 0.25, coin: -8, news: '빠뜨린 영수증 때문에 경비를 덜 넣었습니다.' } },
      miss: { hp: -2, coin: -4 }, titles: ['주간 정산 확인'] },
    menu: { name: '메뉴 사진·가격', icon: 'star',
      good: { hp: -3, reach: 3 }, quick: { hp: -1, risk: { p: 0.25, star: -3, news: '메뉴 사진과 실제 양이 다르다는 리뷰가 달렸습니다.' } },
      miss: { hp: -1, reach: -2 }, titles: ['메뉴 사진'] },
    staff: { name: '알바·직원 일', icon: 'team',
      good: { hp: -2, bond: 2 }, quick: { hp: -1, risk: { p: 0.25, bond: -3, news: '근무표가 꼬여 저녁에 손이 모자랐습니다.' } },
      miss: { hp: -2, bond: -4 }, titles: ['근무표 짜기'] }
  };
  /* 단계 0 개업(1~2) 1 자리 잡기(3~4) 2 길(6~8) 3 넘길 것(10~12) 4 마지막(15). {menu} 는 업종 낱말 */
  D.TITLES_BY_TIER = {
    lunch: [['점심 {menu} 주문', '점심 첫 주문', '사무실 단체 주문', '점심 포장 주문'], ['점심 주문 몰림', '점심 단골 주문', '점심 묶음 주문'], ['점심 피크', '두 가게 점심'], ['점심 피크', '새봄과 점심'], ['마지막 해 점심']],
    dinner: [['저녁 {menu} 주문', '저녁 첫 몰림', '야식 주문', '주말 저녁 주문'], ['저녁 몰림', '경기 날 저녁', '비 오는 저녁'], ['저녁 피크', '두 브랜드 저녁'], ['저녁 피크', '연말 저녁'], ['마지막 해 저녁']],
    pickup: [['도하 픽업', '라이더 두 명 대기', '조리 대기 문의'], ['라이더 셋 대기', '묶음 픽업', '배차 지연 문의'], ['지사 라이더 픽업', '전담 라이더 인계'], ['라이더 인계'], ['마지막 인계']],
    review: [['첫 리뷰 답글', '별점 3점 리뷰', '사진 리뷰 답글'], ['리뷰 답글', '식었다는 리뷰', '양 리뷰'], ['리뷰 답글', '단골 리뷰'], ['리뷰 답글'], ['오래된 단골 리뷰']],
    prep: [['밑손질', '아침 발주', '소스 만들기', '채소 손질'], ['밑손질', '재료 단가 비교', '새벽 시장 발주'], ['두 가게 발주', '밑손질'], ['밑손질'], ['마지막 발주']],
    wash: [['후드 청소', '냉장고 온도 확인', '바닥 닦기', '개수대 청소'], ['후드 청소', '위생 점검 준비'], ['위생 점검 준비', '주방 대청소'], ['주방 대청소'], ['마지막 대청소']],
    books: [['주간 정산 확인', '재료비 영수증', '수수료 내역'], ['부가세 자료', '정산 맞추기'], ['두 가게 장부', '인건비 정리'], ['한 해 장부'], ['마지막 장부']],
    menu: [['메뉴 사진', '가격 정하기', '메뉴 설명'], ['새 메뉴 사진', '가격표 바꾸기'], ['브랜드 메뉴판'], ['메뉴판 손질'], ['마지막 메뉴판']],
    staff: [['근무표 짜기', '알바 교육'], ['근무표 짜기', '알바 면접'], ['직원 근무표', '점장 회의'], ['직원 근무표'], ['인수인계']]
  };

  D.TUTORIAL = [
    { id: 'permit', icon: 'doc', scene: 'permit', name: '영업신고증', btn: '걸기', what: '구청에서 받은 영업신고증을 잘 보이는 곳에 붙입니다.', why: '신고증과 위생교육 수료가 있어야 영업을 할 수 있습니다.' },
    { id: 'edu', icon: 'cap', scene: 'edu', name: '위생교육 수료증', btn: '확인하기', what: '6시간 위생교육 수료증을 확인합니다.', why: '영업을 시작한 뒤에도 해마다 3시간씩 위생교육을 받습니다.' },
    { id: 'health', icon: 'heart', scene: 'health', name: '보건증', btn: '챙기기', what: '조리하는 사람 모두의 보건증을 챙깁니다.', why: '보건증이 없는 사람은 주방에서 일할 수 없습니다.' },
    { id: 'tablet', icon: 'bell', scene: 'tablet', name: '주문 태블릿', btn: '켜기', what: '달리미 앱의 주문 접수 화면을 켜고 조리 시간을 정합니다.', why: '조리 시간 설정이 라이더가 언제 올지를 정합니다.' },
    { id: 'menuPic', icon: 'star', scene: 'menu', name: '메뉴 사진', btn: '올리기', what: '대표 메뉴 사진과 가격을 앱에 올립니다.', why: '처음에는 리뷰가 없어서 사진과 설명이 주문을 정합니다.' },
    { id: 'pack', icon: 'flag', scene: 'pack', name: '포장 용기', btn: '채우기', what: '포장 용기와 봉투를 선반에 채웁니다.', why: '용기 값은 매출의 몇 %씩 꼬박꼬박 나갑니다.' },
    { id: 'fridge', icon: 'note', scene: 'fridge', name: '냉장고 온도', btn: '적기', what: '냉장고 온도표를 붙이고 오늘 온도를 적습니다.', why: '위생 점검 때 온도 기록을 봅니다.' },
    { id: 'first', icon: 'bolt', scene: 'first', name: '첫 주문', btn: '접수하기', what: '첫 주문이 들어왔습니다. 조리해서 픽업 창구로 냅니다.', why: '라이더 도하가 창구 앞에서 기다립니다.' }
  ];
  D.TUTORIAL_DONE = '첫 달을 마쳤습니다.';

  D.SCENE = [
    { id: 'permit', name: '영업신고증', step: 'permit' }, { id: 'edu', name: '위생교육 수료증', step: 'edu' }, { id: 'health', name: '보건증', step: 'health' },
    { id: 'tablet', name: '주문 태블릿', step: 'tablet' }, { id: 'menu', name: '메뉴판', step: 'menuPic' }, { id: 'pack', name: '포장 용기 선반', step: 'pack' },
    { id: 'fridge', name: '냉장고 온도표', step: 'fridge' }, { id: 'first', name: '첫 주문서', step: 'first' },
    { id: 'gradeMark', name: '위생등급 표지판', when: { flag: 'hygGrade' } }, { id: 'thanks', name: '손님 손편지', when: { flag: 'thanks' } },
    { id: 'regular', name: '단골 장부', when: { flag: 'regBook' } }, { id: 'trophy', name: '동네 축제 상패', when: { orders: 20000 } }
  ];

  D.STAGES = [
    { id: 'y1', year: 1, short: '1', goal: '첫 리뷰를 모으고 평점을 쌓습니다.', opens: ['안내 8단계', '주문 카드', '평점·노출'] },
    { id: 'y2', year: 2, short: '2', goal: '앱에서 가게가 보이게 합니다.', opens: ['영업 방식', '「버틸까」'] },
    { id: 'y3', year: 3, short: '3', goal: '통장에 여유를 만듭니다.', opens: ['배달 방식', '수수료 구간'] },
    { id: 'y4', year: 4, short: '4', goal: '위생 점검을 넉넉히 넘깁니다.', opens: ['갈림길'] },
    { id: 'y6', year: 6, short: '6', goal: '고른 길에서 한 해를 해냅니다.', opens: ['길마다 다른 고민'] },
    { id: 'y8', year: 8, short: '8', goal: '같이 일하는 사람들과 오래 갑니다.', opens: ['점장 후보'] },
    { id: 'y10', year: 10, short: '10', goal: '10년차의 통장을 꾸립니다.', opens: ['이웃 가게의 정리'] },
    { id: 'y12', year: 12, short: '12', goal: '평점을 지키며 다음을 정합니다.', opens: ['넘길 사람', '이른 결말'] },
    { id: 'y15', year: 15, short: '15', goal: '남길 것을 정리합니다.', opens: ['결말'] }
  ];
  D.POSTS = {
    y1: '{spot} 새 가게 사장', y2: '{spot} 가게 사장', y3: '{spot} 가게 사장', y4: '솔빛동 배달 가게 사장',
    y6: { keep: '{spot} 가게 사장', second: '두 가게 사장', brand: '두 브랜드 사장', fran: '가맹점 사장', chef: '남의 가게 주방장', none: '{spot} 가게 사장' },
    y8: { keep: '{spot} 가게 사장', second: '두 가게 사장', brand: '두 브랜드 사장', fran: '가맹점 사장', chef: '남의 가게 주방장', none: '{spot} 가게 사장' },
    y10: { keep: '{spot} 가게 사장', second: '두 가게 사장', brand: '세 브랜드 사장', fran: '가맹점 사장', chef: '남의 가게 주방장', none: '{spot} 가게 사장' },
    y12: { keep: '{spot} 가게 사장', second: '두 가게 사장', brand: '세 브랜드 사장', fran: '가맹점 사장', chef: '남의 가게 주방장', none: '{spot} 가게 사장' },
    y15: { keep: '{spot} 가게 사장', second: '두 가게 사장', brand: '세 브랜드 사장', fran: '가맹점 사장', chef: '남의 가게 주방장', none: '{spot} 가게 사장' }
  };
  D.SKIPS = [
    { from: 4, to: 6, text: '5년차에는 고른 길에 맞춰 가게를 다시 꾸렸습니다.', fx: { skill: 24 } },
    { from: 6, to: 8, text: '7년차에는 단골 손님 얼굴이 많이 바뀌었습니다.', fx: { skill: 22 } },
    { from: 8, to: 10, text: '9년차에는 주방 기구를 한 번 더 바꾸었습니다.', fx: { skill: 22 } },
    { from: 10, to: 12, text: '11년차에는 새봄이 가게 일을 많이 맡았습니다.', fx: { skill: 22 } },
    { from: 12, to: 15, text: '13~14년차에는 솔빛동에 새 가게가 여럿 생기고 몇 곳은 문을 닫았습니다.', fx: { skill: 30 } }
  ];

  D.CARDS = [
    { id: 'rest', name: '주 하루 쉬기', icon: 'sun', cost: -1.6, from: 1, rest: true, gain: { reach: -0.15 }, eff: '체력 주마다 +2', risk: '주문이 15% 줄고 노출이 7주에 −1' },
    { id: 'taste', name: '맛 다듬기', icon: 'heart', cost: 0.5, from: 1, gain: { skill: 0.25, star: 0.12 }, eff: '손맛 4주에 +1, 평점 8주에 +1', risk: '쉬는 날 새 소스를 연습합니다' },
    { id: 'clean', name: '청소 습관', icon: 'sun', cost: 0.4, from: 1, gain: { clean: 0.35 }, eff: '위생 3주에 +1', risk: '마감이 30분 늦어집니다' },
    { id: 'answer', name: '리뷰 꼼꼼히', icon: 'note', cost: 0.4, from: 1, gain: { star: 0.15 }, mod: { rate: { review: 1.2 } }, eff: '평점 7주에 +1', risk: '리뷰 답글 일이 20% 늘어납니다' },
    { id: 'coupon', name: '할인 쿠폰', icon: 'star', cost: 0.2, from: 1, gain: { reach: 0.5 }, coupon: 1, eff: '노출 2주에 +1', risk: '주문 한 건에 남는 돈이 1,000원 줄어듭니다' },
    { id: 'riders', name: '라이더 챙기기', icon: 'run', cost: 0.3, from: 1, gain: { bond: 0.25 }, mod: { cost: { pickup: 0.8 } }, eff: '사람 사이 4주에 +1, 라이더 인계 체력 20% 줄어듦', risk: '물과 간식 값이 조금 듭니다' },
    { id: 'market', name: '새벽 시장', icon: 'flag', cost: 0.6, from: 2, gain: { skill: 0.15 }, cutCost: 0.02, eff: '원가율 2%p 낮아짐', risk: '새벽 4시에 일어납니다' },
    { id: 'event', name: '리뷰 이벤트', icon: 'bell', cost: 0.3, from: 2, gain: { star: 0.2, reach: 0.25 }, coupon: 0.5, eff: '평점 5주에 +1, 노출 4주에 +1', risk: '주문 한 건에 남는 돈이 500원 줄고, 이벤트 리뷰는 믿기 어렵다는 말이 나옵니다' },
    { id: 'study', name: '조리 공부', icon: 'cap', cost: 0.5, from: 4, gain: { skill: 0.3 }, eff: '손맛 3주에 +1', risk: '쉬는 날 학원에 갑니다' },
    { id: 'teach', name: '직원 가르치기', icon: 'team', cost: 0.5, from: 6, gain: { bond: 0.3, skill: 0.1 }, eff: '사람 사이 3주에 +1', risk: '내 일이 조금 늦어집니다' }
  ];

  D.OPENS = [
    { id: 'long', name: '주 6일 길게', warn: '주문 그대로, 체력 회복 줄어듦', regen: -0.6 },
    { id: 'mid', name: '주 6일 점심·저녁만', warn: '주문 −10%, 회복 그대로', mul: 0.9 },
    { id: 'five', name: '주 5일', warn: '주문 −20%, 체력 회복 늘어남', regen: 0.5, mul: 0.8, mod: { lunch: 0.85, dinner: 0.85 } }
  ];
  D.DELIVS = [
    { id: 'app', name: '앱 배달만', warn: '점주 배달비 건당 2,500원' },
    { id: 'mix', name: '가게배달 대행 섞기', warn: '배달비 건당 3,000원, 조리 대기로 평점이 덜 깎임', mod: { pickup: 0.8 } },
    { id: 'pick', name: '포장 할인 늘리기', warn: '배달비 건당 1,500원, 주문 −10%, 노출 조금 줄어듦', mul: 0.9 }
  ];
  D.ASSIGN_META = { open: { from: 2, first: 'long' }, deliv: { from: 3, first: 'app' } };

  D.WARN_EVENTS = [
    { id: 'o_long', when: { open: 'long', week: 20 }, p: 0.6, text: '쉬는 날 없이 몇 달을 보내 저녁마다 허리가 굳습니다.', fx: { hp: -6 }, okText: '오후 쉬는 시간에 꼭 앉아 있었습니다.' },
    { id: 'o_five', when: { open: 'five', week: 24 }, p: 0.5, text: '쉬는 날 주문을 못 받아 단골 몇이 다른 가게로 갔습니다.', fx: { reach: -4 }, okText: '쉬는 날을 메뉴판에 크게 적어 두었습니다.' },
    { id: 'd_mix', when: { deliv: 'mix', week: 30 }, p: 0.5, text: '대행 라이더가 늦게 와 손님 문의가 몰렸습니다.', fx: { star: -3 }, okText: '대행 지사와 피크 시간 배차를 미리 맞춰 두었습니다.' },
    { id: 'd_pick', when: { deliv: 'pick', week: 22 }, p: 0.5, text: '포장 손님이 몰려 가게 앞이 붐볐습니다.', fx: { hp: -4, bond: -2 }, okText: '포장 주문은 시간을 나눠 받았습니다.' }
  ];

  D.KNOWHOW = [
    { id: 'mise', name: '밑준비 순서', icon: 'flag', text: '밑손질에 드는 체력이 30% 줄어듭니다.', mod: { cost: { prep: 0.7 } } },
    { id: 'line', name: '조리 동선', icon: 'run', text: '저녁 주문 몰림에 드는 체력이 20% 줄어듭니다.', mod: { cost: { dinner: 0.8 } } },
    { id: 'lunchSet', name: '점심 세트', icon: 'bolt', text: '점심 주문 몰림에 드는 체력이 20% 줄어듭니다.', mod: { cost: { lunch: 0.8 } } },
    { id: 'replyBook', name: '답글 수첩', icon: 'note', text: '리뷰 답글에 드는 체력이 30% 줄어듭니다.', mod: { cost: { review: 0.7 } } },
    { id: 'shelf', name: '선반 정리법', icon: 'sun', text: '위생·청소에 드는 체력이 25% 줄어듭니다.', mod: { cost: { wash: 0.75 } } },
    { id: 'receipt', name: '영수증 봉투', icon: 'doc', text: '정산·세금에 드는 체력이 30% 줄어듭니다.', mod: { cost: { books: 0.7 } } },
    { id: 'photo', name: '사진 찍는 자리', icon: 'star', text: '메뉴 사진 일에 드는 체력이 30% 줄어듭니다.', mod: { cost: { menu: 0.7 } } },
    { id: 'pickupLine', name: '픽업 순서표', icon: 'team', text: '라이더 인계 마감이 1주 늘어납니다.', mod: { dueTask: { pickup: 1 } } },
    { id: 'double', name: '한 번 더 맛보기', icon: 'heart', text: '서둘러 처리한 일의 뒤탈이 25% 줄어듭니다.', mod: { risk: 0.75 } },
    { id: 'nap', name: '브레이크 타임 낮잠', icon: 'moon', text: '체력이 10주에 3 더 돌아옵니다.', mod: { regen: 0.3 } },
    { id: 'regulars', name: '단골 얼굴', icon: 'heart', text: '사람 사이가 8주에 1씩 올라갑니다.', mod: { gain: { bond: 0.12 } } },
    { id: 'roster', name: '근무표 틀', icon: 'team', text: '알바·직원 일에 드는 체력이 30% 줄어듭니다.', mod: { cost: { staff: 0.7 } } }
  ];

  D.FLAGS = {
    ph0: { due: 2, gainMul: { skill: 1.25 }, rate: { staff: 0.01 } },
    ph1: { rate: { staff: 0.6 } },
    ph2: { cost: { all: 1.15 }, rate: { books: 1.1 } },
    ph3: { cost: { all: 1.3 }, rate: { books: 1.2 } },
    ph4: { cost: { all: 1.4 }, rate: { books: 1.2 } },
    pc_keep: { rate: { review: 1.2, menu: 0.8 } },
    pc_second: { rate: { staff: 2.0, books: 1.5, lunch: 0.8, dinner: 0.8 } },
    pc_brand: { rate: { prep: 1.4, menu: 1.5, review: 1.2 } },
    pc_fran: { rate: { menu: 0.5, books: 1.2, wash: 1.2 } },
    pc_chef: { rate: { lunch: 1.1, dinner: 1.1, review: 0.01, books: 0.01, menu: 0.01, staff: 0.4, pickup: 0.6 } },
    /* 이번 주 주문 수에 따른 일(pack 이 켬) */
    v_low: { rate: { lunch: 0.7, dinner: 0.7, pickup: 0.7 } },
    v_high: { rate: { lunch: 1.15, dinner: 1.15, pickup: 1.15 } },
    v_over: { rate: { lunch: 1.3, dinner: 1.3, pickup: 1.4 }, regen: -0.3 },
    /* 일손(pack 이 켬) */
    st1: { regen: 0.35, rate: { staff: 1.3 } },
    st2: { regen: 0.6, rate: { staff: 1.8 } },
    /* 쉬는 주 */
    closedW: { rate: { lunch: 0.05, dinner: 0.05, pickup: 0.05, review: 0.3 } },
    hygGrade: {}, thanks: {}, regBook: {}
  };

  D.GOALS = {
    y1: { text: '평점 70', kind: 'res', id: 'star', target: 70 },
    y2: { text: '노출 55', kind: 'res', id: 'reach', target: 55 },
    y3: { text: '해 끝 통장 1500만 원', kind: 'coinEnd', target: 1500 },
    y4: { text: '위생 66', kind: 'res', id: 'clean', target: 66 },
    y6: { text: '길마다', kind: 'path', target: 1,
      keep: { text: '평점 76', kind: 'res', id: 'star', target: 76 }, second: { text: '사람 사이 66', kind: 'res', id: 'bond', target: 66 },
      brand: { text: '노출 70', kind: 'res', id: 'reach', target: 70 }, fran: { text: '위생 78', kind: 'res', id: 'clean', target: 78 }, chef: { text: '손맛 5단계', kind: 'lv', target: 5 } },
    y8: { text: '사람 사이 80', kind: 'res', id: 'bond', target: 80 },
    y10: { text: '해 끝 통장 4500만 원', kind: 'coinEnd', target: 4500 },
    y12: { text: '평점 74', kind: 'res', id: 'star', target: 74 },
    y15: { text: '길마다', kind: 'path', target: 1,
      keep: { text: '사람 사이 72', kind: 'res', id: 'bond', target: 72 }, second: { text: '평점 72', kind: 'res', id: 'star', target: 72 },
      brand: { text: '위생 62', kind: 'res', id: 'clean', target: 62 }, fran: { text: '평점 74', kind: 'res', id: 'star', target: 74 }, chef: { text: '사람 사이 70', kind: 'res', id: 'bond', target: 70 } }
  };
  /* v32: 새 판 목표. 고르는 창이 가르는 통장·노출·사람 사이·평점을 번갈아(1년차는 위와 같음) */
  D.GOALS2 = {
    y1: { text: '평점 70', kind: 'res', id: 'star', target: 70 },
    y2: { text: '해 끝 통장 1450만 원', kind: 'coinEnd', target: 1450 },
    y3: { text: '노출 68', kind: 'res', id: 'reach', target: 68 },
    y4: { text: '노출 78', kind: 'res', id: 'reach', target: 78 },
    y6: { text: '사람 사이 76', kind: 'res', id: 'bond', target: 76 },
    y8: { text: '사람 사이 83', kind: 'res', id: 'bond', target: 83 },
    y10: { text: '사람 사이 78', kind: 'res', id: 'bond', target: 78 },
    y12: { text: '해 끝 통장 9500만 원', kind: 'coinEnd', target: 9500 },
    y15: { text: '평점 67', kind: 'res', id: 'star', target: 67 }
  };
  /* 남의 주방에 있는 해(S.chef)의 목표. 노출·위생은 내 가게가 없어 움직이지 않으므로 사람 사이·통장·손맛으로 */
  D.GOALS2_CHEF = {
    y3: { text: '사람 사이 66', kind: 'res', id: 'bond', target: 66 },
    y4: { text: '해 끝 통장 3000만 원', kind: 'coinEnd', target: 3000 },
    y6: { text: '사람 사이 75', kind: 'res', id: 'bond', target: 75 },
    y8: { text: '사람 사이 76', kind: 'res', id: 'bond', target: 76 },
    y10: { text: '손맛 4단계', kind: 'lv', target: 4 },
    y12: { text: '해 끝 통장 7000만 원', kind: 'coinEnd', target: 7000 }
  };

  function FL(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function ST(ax, v) { return function (S) { return !!(S.st && S.st[ax] === v); }; }
  function SHOP(S) { return !S.chef; }
  D.DILEMMAS = [
    /* ===== 개업(1~2년차) ===== */
    { id: 'o_open', year: 1, week: 3, tag: '첫 주',
      title: '리뷰 0개',
      text: '가게를 연 지 일주일, 리뷰가 하나도 없습니다. 앱 첫 화면에는 리뷰 많은 가게가 먼저 뜹니다.',
      choices: [
        { label: '첫 주문 3천 원 쿠폰', fx: { reach: 8, coin: -12 }, flag: 'firstCoupon', lean: 'sell' },
        { label: '쿠폰 없이 맛으로 간다', fx: { reach: -2, skill: 3 }, lean: 'taste' },
        { label: '리뷰 쓰면 음료 서비스', fx: { star: 4, coin: -6 }, out: [{ p: 0.3, fx: { star: -3 }, news: '이벤트 리뷰만 많다는 말이 붙었습니다.' }, { p: 0.7, fx: {} }], lean: 'margin' },
        { label: '근처 가게들에 인사를 돌린다', fx: { bond: 4, hp: -3, coin: -3 }, lean: 'people' }
      ] },
    { id: 'o_wait1', year: 1, week: 10, tag: '조리 대기', keep: true,
      title: '주문서 여섯 장',
      text: '저녁 일곱 시, 주문서가 여섯 장 꽂혔습니다. 픽업 창구 앞에서 라이더 도하가 12분째 기다립니다. 조리와 포장을 혼자 하고 있어 손이 모자랍니다. 도하에게는 다음 콜이 잡혀 있습니다.',
      choices: [
        { label: '조리 시간 설정을 늘린다', fx: { star: 2, reach: -3 }, flag: 'waitLonger', lean: 'taste' },
        { label: '도하 것부터 먼저 낸다', fx: { bond: 3 }, out: [{ p: 0.35, fx: { star: -3 }, news: '순서가 밀린 손님이 늦었다는 리뷰를 남겼습니다.' }, { p: 0.65, fx: {} }], lean: 'people' },
        { label: '순서대로 버틴다', fx: { hp: -5, star: -2 }, lean: 'sell' },
        { label: '사과하고 물 한 병을 건넨다', fx: { bond: 3, coin: -1, hp: -1 }, flag: 'waterBottle', lean: 'margin' }
      ] },
    { id: 'o_star1', year: 1, week: 16, tag: '리뷰',
      title: '첫 별점 1점',
      text: '첫 별점 1점이 달렸습니다. "너무 늦게 왔어요." 그날은 라이더 배정이 20분 늦었습니다.',
      choices: [
        { label: '정중히 답글을 단다', fx: { hp: -2, star: 2 }, lean: 'people' },
        { label: '게시중단을 신청한다', fx: { hp: -1 }, out: [{ p: 0.3, fx: { star: 2 }, news: '30일 동안 리뷰가 가려졌습니다.' }, { p: 0.7, fx: { star: -2 }, news: '배달이 늦었다는 이유만으로는 가려지지 않았습니다.' }], lean: 'sell' },
        { label: '다음 주문에 서비스와 손편지', fx: { coin: -3, star: 3, hp: -2 }, lean: 'taste' },
        { label: '그냥 둔다', fx: { hp: 1, star: -1 }, lean: 'self' }
      ] },
    { id: 'o_rain1', year: 1, week: 20, tag: '장마', keep: true,
      title: '폭우 밤 접수',
      text: '장마 첫 폭우입니다. 주문이 평소보다 많은데 라이더가 모자라 배차가 늦습니다. 접수를 잠시 멈출지 정해야 합니다.',
      choices: [
        { label: '접수를 잠시 멈춘다', fx: { star: 2, coin: -8 }, lean: 'taste' },
        { label: '그대로 받는다', fx: { coin: 10, hp: -4 }, out: [{ p: 0.45, fx: { star: -5 }, news: '배달이 늦어 식었다는 리뷰가 몇 개 달렸습니다.' }, { p: 0.55, fx: {} }], lean: 'sell' },
        { label: '가까운 곳은 포장만 받는다', fx: { reach: -2, hp: -3, coin: 3 }, lean: 'margin' },
        { label: '라이더들에게 우비와 수건을 준비한다', fx: { bond: 4, coin: -4, hp: -2 }, flag: 'rainTowel', lean: 'people' }
      ] },
    { id: 'o_alba', year: 1, week: 26, tag: '알바',
      title: '손이 모자라다',
      text: '저녁마다 혼자서 조리와 포장, 인계를 다 합니다. 하람대 학생 새봄이 알바 자리를 묻습니다.',
      alt: [
        { when: FL('saebomTry'), text: '저녁마다 혼자서 조리와 포장, 인계를 다 합니다. 체험 근무를 했던 새봄이 저녁 알바를 계속하고 싶다고 합니다.' },
        { when: FL('saebomPlan'), text: '저녁마다 혼자서 조리와 포장, 인계를 다 합니다. 시급과 시간을 정해 두었던 새봄이 이제 일을 시작할 수 있다고 합니다.' },
        { when: FL('saebomNo'), text: '저녁마다 혼자서 조리와 포장, 인계를 다 합니다. 봄에 알바 자리를 물었던 새봄이 한 번 더 묻습니다.' }
      ],
      choices: [
        { label: '주 20시간으로 쓴다', fx: { bond: 3, hp: -2 }, staff: 'full', note: '달마다 95만 원 · 회복이 빨라지고 주방이 더 받음', lean: 'people' },
        { label: '바쁜 저녁만 주 12시간', fx: { bond: 1, hp: -1 }, staff: 'part', note: '달마다 55만 원', lean: 'margin' },
        { label: '아직 혼자 한다', fx: { hp: -3 }, lean: 'self' }
      ] },
    { id: 'o_photo', year: 1, week: 30, tag: '배달 완료', keep: true,
      title: '못 받았다는 손님',
      text: '솔빛마을 1104호 손님이 음식을 못 받았다며 다시 보내 달라고 합니다. 라이더는 문 앞 사진을 남겼다고 합니다.',
      choices: [
        { label: '다시 만들어 보낸다', fx: { coin: -3, star: 3, hp: -2 }, lean: 'taste' },
        { label: '고객센터에 맡긴다', fx: { star: -2 }, lean: 'margin' },
        { label: '라이더 사진을 같이 확인한다', fx: { hp: -2 }, out: [{ p: 0.5, fx: { star: 1, bond: 2 }, news: '현관 옆 택배 상자 뒤에서 봉투를 찾았습니다.' }, { p: 0.5, fx: { bond: -2, star: -2 }, news: '확인이 길어져 손님이 낮은 별점을 남겼습니다.' }], lean: 'people' }
      ] },
    { id: 'o_fee1', year: 1, week: 40, tag: '수수료',
      title: '신규 기간이 끝났다',
      text: '신규 가게 수수료 기간이 끝났습니다. 이제 주문이 많을수록 높은 수수료 구간에 들어갑니다.',
      choices: [
        { label: '행사로 주문을 더 늘린다', fx: { reach: 6, coin: -10 }, lean: 'sell' },
        { label: '그대로 간다', fx: { hp: 1 }, lean: 'self' },
        { label: '포장 주문을 늘린다', fx: { reach: -3, coin: 4, bond: 2 }, flag: 'moreTakeout', lean: 'margin' }
      ] },
    { id: 'o_vat', year: 1, week: 44, tag: '부가세',
      title: '첫 부가세',
      text: '1월 부가세 신고 기간입니다. 첫해라 장부가 엉성합니다.',
      choices: [
        { label: '밤에 직접 정리한다', fx: { hp: -4, coin: 6 }, lean: 'margin' },
        { label: '세무 대리인에게 맡긴다', fx: { coin: -12, hp: 1 }, flag: 'taxAgent', note: '이후 장부 일이 가벼워짐', lean: 'self' },
        { label: '마감 날까지 미룬다', fx: { hp: 1 }, out: [{ p: 0.3, fx: { coin: -15 }, news: '늦게 낸 탓에 가산세가 붙었습니다.' }, { p: 0.7, fx: {} }], lean: 'sell' }
      ] },

    { id: 'o_bundle', year: 2, week: 6, tag: '묶음 배달', keep: true,
      title: '다 식어서 왔어요',
      text: '"다 식어서 왔어요." 묶음 배달 둘째 집이었던 손님의 리뷰입니다. 라이더는 앞 집을 먼저 들렀습니다.',
      choices: [
        { label: '사과하고 다음 주문에 서비스', fx: { coin: -3, star: 2 }, lean: 'people' },
        { label: '보온 용기로 바꾼다', fx: { coin: -20, star: 4 }, flag: 'warmBox', note: '포장값이 조금 오름', lean: 'taste' },
        { label: '배달 사정을 설명하는 답글', fx: { hp: -2 }, out: [{ p: 0.35, fx: { star: -3 }, news: '답글이 핑계처럼 보인다는 말이 나왔습니다.' }, { p: 0.65, fx: { star: 1 } }], lean: 'margin' }
      ] },
    { id: 'o_ad', year: 2, week: 12, tag: '광고',
      title: '노출 광고',
      text: '앱에서 광고 안내가 왔습니다. 주문마다 떼는 광고와 달마다 정액으로 내는 광고가 있습니다.',
      choices: [
        { label: '주문마다 떼는 광고', fx: { reach: 6 }, flag: 'adPer', note: '두 해 동안 한 건에 남는 돈 −800원 · 노출이 덜 줄어듦', lean: 'sell' },
        { label: '달마다 정액 광고', fx: { reach: 4 }, flag: 'adFix', note: '두 해 동안 달마다 30만 원 · 노출이 조금 덜 줄어듦', lean: 'margin' },
        { label: '광고 없이 단골을 챙긴다', fx: { reach: -3, bond: 4 }, lean: 'people' }
      ] },
    { id: 'o_price', year: 2, week: 18, tag: '재료값',
      title: '재료값이 올랐다',
      text: '주재료 값이 한 달 사이에 15% 올랐습니다. 그대로 두면 한 그릇에 남는 돈이 줄어듭니다.',
      choices: [
        { label: '가격을 1천 원 올린다', fx: { reach: -5 }, flag: 'priceUp', note: '한 건에 남는 돈 +', lean: 'margin' },
        { label: '양을 조금 줄인다', fx: {}, flag: 'portionCut', out: [{ p: 0.4, fx: { star: -6 }, news: '양이 줄었다는 리뷰가 잇달았습니다.' }, { p: 0.6, fx: { star: -1 } }], lean: 'sell' },
        { label: '그대로 버틴다', fx: { coin: -15, star: 1 }, lean: 'taste' },
        { label: '진 사장과 공동 구매를 알아본다', fx: { hp: -3, bond: 3, coin: -5 }, lean: 'people' }
      ] },
    { id: 'o_heat', year: 2, week: 22, tag: '폭염',
      title: '주방 38도',
      text: '한낮 주방 온도가 38도입니다. 화구 열 때문에 에어컨이 따라가지 못합니다.',
      alt: [{ when: ST('spot', 'shared'), text: '한낮 공유주방 칸 온도가 38도입니다. 공용 에어컨은 관리실이 정한 온도로만 돌아갑니다.' }],
      choices: [
        { label: '에어컨을 바꾼다', fx: { coin: -40, hp: 3 }, flag: 'newAir', lean: 'self', when: function (S) { return !ST('spot', 'shared')(S); } },
        { label: '칸에 이동식 냉풍기를 들인다', fx: { coin: -20, hp: 2 }, lean: 'self', when: ST('spot', 'shared') },
        { label: '낮 영업을 두 시간 줄인다', fx: { hp: 5, coin: -8, reach: -2 }, lean: 'taste' },
        { label: '그대로 버틴다', fx: { hp: -8, coin: 2 }, lean: 'sell' },
        { label: '알바 근무를 저녁으로 옮긴다', fx: { hp: 2, bond: -2 }, lean: 'margin', when: function (S) { return !!S.staffK && S.staffK !== 'none'; } },
        { label: '밑손질을 아침으로 옮긴다', fx: { hp: 2, skill: -1 }, lean: 'margin', when: function (S) { return !S.staffK || S.staffK === 'none'; } }
      ] },
    { id: 'o_delay', year: 2, week: 28, tag: '배차 지연', keep: true,
      title: '라이더가 안 온다',
      text: '조리를 끝낸 지 20분째, 라이더 배정이 되지 않습니다. 앱 화면에는 "라이더 배정이 늦어지고 있습니다"만 떠 있습니다. 회사는 주변 라이더가 콜을 받지 않으면 배차가 늦어진다고 설명합니다.',
      choices: [
        { label: '손님에게 먼저 안내 문자를 보낸다', fx: { hp: -2, star: 1 }, lean: 'people' },
        { label: '기다린다', fx: { star: -3 }, lean: 'margin' },
        { label: '가게를 비우고 직접 갖다준다', fx: { hp: -6, star: 3 }, out: [{ p: 0.4, fx: { star: -3 }, news: '그사이 들어온 주문 두 개가 밀렸습니다.' }, { p: 0.6, fx: {} }], lean: 'taste' },
        { label: '다시 만들어 새로 접수한다', fx: { coin: -3, star: 2, hp: -3 }, lean: 'sell' }
      ] },
    { id: 'o_fee2', year: 2, week: 40, tag: '배달비', keep: true,
      title: '배달비가 바뀐다',
      text: '앱이 수수료 구간과 점주 배달비를 바꿉니다. 손님이 내는 배달팁, 가게가 내는 배달비, 라이더가 받는 배달료는 서로 다른 돈입니다. 내 몫의 배달비를 어떻게 나눌지 정해야 합니다.',
      choices: [
        { label: '손님 배달팁을 올린다', fx: { reach: -5 }, flag: 'tipUp', note: '한 건에 남는 돈 +500원', lean: 'margin' },
        { label: '내가 부담한다', fx: { reach: 2, coin: -10 }, flag: 'feeMine', note: '한 건에 남는 돈 −300원', lean: 'sell' },
        { label: '최소 주문 금액을 올린다', fx: { reach: -2 }, flag: 'minUp', out: [{ p: 0.35, fx: { star: -3 }, news: '혼자 먹기엔 최소 금액이 높다는 리뷰가 달렸습니다.' }, { p: 0.65, fx: {} }], lean: 'taste' }
      ] },

    /* ===== 자리 잡기(3~4년차) ===== */
    { id: 'o_free', year: 3, week: 10, tag: '무료배달', keep: true,
      title: '옆 가게가 무료배달',
      text: '같은 동네 가게 여러 곳이 무료배달을 내걸었습니다. 손님이 내던 배달비가 0원이 되면 그 돈은 가게와 앱이 나눠 냅니다.',
      choices: [
        { label: '나도 무료배달을 건다', fx: { reach: 10 }, flag: 'freeDel', note: '다음 해 끝까지 한 건에 남는 돈 −1,500원', lean: 'sell' },
        { label: '가격을 조금 내린다', fx: { reach: 4 }, flag: 'priceDown', note: '다음 해 끝까지 한 건에 남는 돈 −1,000원', lean: 'margin' },
        { label: '그대로 간다', fx: { reach: -6, skill: 2 }, lean: 'taste' },
        { label: '단골에게 포장 할인 문자를 보낸다', fx: { bond: 3, reach: -2, hp: -2 }, flag: 'moreTakeout', lean: 'people' }
      ] },
    { id: 'o_apps', year: 3, week: 18, tag: '앱',
      title: '한 앱에 몰린 주문',
      text: '주문 대부분이 달리미에서 옵니다. 콜마루에도 가게를 올릴지 고민입니다.',
      choices: [
        { label: '콜마루에도 올린다', fx: { reach: 6, hp: -3 }, flag: 'twoApps', note: '태블릿이 둘, 주문이 조금 늘어남', lean: 'sell' },
        { label: '달리미 하나에 집중한다', fx: { hp: 2 }, lean: 'self' },
        { label: '전화·포장 주문을 키운다', fx: { bond: 4, reach: -3 }, flag: 'regBook', lean: 'people' }
      ] },
    { id: 'o_event', year: 3, week: 26, tag: '리뷰',
      title: '리뷰 이벤트를 할까',
      text: '근처 가게들이 리뷰 이벤트로 별점 5점을 모읍니다. 이벤트 리뷰가 평점을 부풀린다는 지적도 있습니다.',
      choices: [
        { label: '한다', fx: { star: 5, coin: -10 }, out: [{ p: 0.3, fx: { star: -4 }, news: '이벤트 리뷰만 많다는 리뷰가 달렸습니다.' }, { p: 0.7, fx: {} }], lean: 'sell' },
        { label: '안 한다', fx: { skill: 2 }, lean: 'taste' },
        { label: '재주문 쿠폰을 넣는다', fx: { reach: 4, coin: -6, bond: 2 }, lean: 'margin' }
      ] },
    { id: 'o_jinbuy', year: 3, week: 34, tag: '이웃 가게',
      title: '공동 구매',
      text: '솔빛통닭 진 사장이 근처 가게들끼리 포장 용기와 기름을 같이 사자고 합니다. 주문 날짜를 맞춰야 합니다.',
      choices: [
        { label: '함께한다', fx: { bond: 4, hp: -3 }, flag: 'coBuy', note: '원가율 −1%p', lean: 'people' },
        { label: '혼자 거래처를 쓴다', fx: { hp: 1 }, lean: 'self' },
        { label: '용기만 같이 산다', fx: { bond: 2, coin: 4 }, lean: 'margin' }
      ] },
    { id: 'o_ohdeal', year: 4, week: 8, tag: '배달대행', keep: true,
      title: '오 지사장의 제안',
      text: '번개대행 솔빛지사 오 지사장이 가게배달 대행을 권합니다. 지사가 라이더를 보내고 가게는 건당 대행료를 냅니다. 대행 라이더는 조리 시간에 맞춰 온다고 합니다.',
      choices: [
        { label: '저녁만 대행에 맡긴다', fx: { star: 3, coin: -5 }, flag: 'agencyHalf', note: '한 건에 남는 돈 −300원', lean: 'taste' },
        { label: '전부 대행으로 바꾼다', fx: { star: 5, reach: -2 }, flag: 'agencyAll', note: '한 건에 남는 돈 −600원', lean: 'sell' },
        { label: '앱 배달을 그대로 쓴다', fx: { hp: 1 }, lean: 'margin' }
      ] },
    { id: 'o_hire', year: 4, week: 14, tag: '라이더', keep: true,
      title: '도하를 전담 라이더로',
      text: '자주 오는 라이더 도하에게 전담 라이더를 제안할지 고민합니다. 주급을 정해 주면 조리 대기 문제는 사라지지만 주문이 적은 날에도 돈이 나갑니다.',
      choices: [
        { label: '전담 라이더로 둔다', fx: { star: 4, bond: 4 }, flag: 'ownRider', note: '달마다 +120만 원 · 배달비가 거의 없어짐', lean: 'people' },
        { label: '점심만 맡긴다', fx: { star: 2, bond: 2 }, flag: 'ownRiderHalf', note: '달마다 +50만 원 · 배달비 조금 줄어듦', lean: 'taste' },
        { label: '제안하지 않는다', fx: { hp: 1 }, lean: 'margin' }
      ] },
    { id: 'o_lease', year: 4, week: 20, tag: '임대', cond: SHOP,
      title: '임대료 인상',
      text: '건물주가 재계약에서 임대료를 10% 올리겠다고 합니다.',
      choices: [
        { label: '받아들인다', fx: { hp: 1, coin: -10 }, flag: 'rentUp', note: '이번 달부터 임대료 +10%', lean: 'self' },
        { label: '협상한다', fx: { hp: -3 }, out: [{ p: 0.5, fx: {}, flag: 'rentHalf', news: '5%만 올리기로 했습니다.' }, { p: 0.5, fx: {}, flag: 'rentUp', news: '처음 말대로 올랐습니다.' }], lean: 'margin' },
        { label: '옮길 곳을 알아본다', fx: { hp: -6, reach: -6, coin: -30 }, note: '임대료 그대로', lean: 'sell' }
      ] },
    { id: 'o_match', year: 4, week: 32, tag: '큰 경기 날', keep: true,
      title: '경기 날 밤',
      text: '큰 경기가 있는 밤입니다. 주문이 평소의 두 배로 들어오고 라이더들이 창구 앞에 줄을 섰습니다.',
      choices: [
        { label: '받을 수 있는 만큼 받는다', fx: { coin: 25, hp: -10, star: -3 }, lean: 'sell' },
        { label: '조리 시간을 늘려 받는다', fx: { coin: 12, hp: -5, reach: -2 }, lean: 'taste' },
        { label: '메뉴를 줄여 빨리 낸다', fx: { coin: 15, hp: -6, bond: 2 }, lean: 'margin' },
        { label: '평소만큼만 받고 접수를 닫는다', fx: { coin: 5, hp: -2, reach: -3 }, lean: 'self' }
      ] },

    /* ===== 길(6~8년차) ===== */
    { id: 'o_staff', year: 6, week: 8, tag: '새봄', cond: SHOP,
      title: '정직원 제안',
      text: '새봄이 졸업합니다. 정직원으로 남아 줄 수 있느냐고 묻자 4대 보험이 되면 생각해 보겠다고 합니다.',
      choices: [
        { label: '정직원으로 쓴다', fx: { bond: 6, hp: -2 }, staff: 'regular', note: '달마다 180만 원 · 주방이 훨씬 더 받음', lean: 'people' },
        { label: '지금처럼 알바로', fx: { bond: -3 }, lean: 'margin' },
        { label: '다른 가게를 소개해 준다', fx: { bond: 2, hp: -3 }, staff: 'none', lean: 'self' }
      ] },
    { id: 'o_copy', year: 6, week: 22, tag: '경쟁', cond: SHOP,
      title: '옆에 같은 업종',
      text: '두 집 건너에 같은 업종 가맹점이 문을 열었습니다. 첫 달 할인을 크게 합니다.',
      choices: [
        { label: '신메뉴를 낸다', fx: { hp: -5, reach: 6, skill: 3 }, lean: 'taste' },
        { label: '가격을 내린다', fx: { reach: 5 }, flag: 'priceDown', note: '다음 해 끝까지 한 건에 남는 돈 −1,000원', lean: 'sell' },
        { label: '단골에 집중한다', fx: { bond: 4, reach: -4 }, lean: 'people' },
        { label: '버틴다', fx: { reach: -6, hp: 1 }, lean: 'self' }
      ] },
    { id: 'o_bad', year: 6, week: 30, tag: '리뷰', cond: SHOP,
      title: '음식과 상관없는 리뷰',
      text: '음식 이야기는 없이 가게를 깎아내리는 리뷰가 연달아 달렸습니다. 같은 사람이 쓴 것으로 보입니다.',
      choices: [
        { label: '게시중단을 신청한다', fx: { hp: -2, star: 3 }, lean: 'margin' },
        { label: '차분히 답글을 단다', fx: { hp: -3, star: 1, bond: 1 }, lean: 'people' },
        { label: '그냥 둔다', fx: { star: -3, hp: 1 }, lean: 'self' }
      ] },
    { id: 'o_snow', year: 6, week: 42, tag: '폭설', keep: true,
      title: '접수 제한이 풀렸다',
      text: '밤새 내린 눈으로 앱이 이 지역 주문 접수를 막았다가 아침에 풀었습니다. 길은 아직 미끄럽고 라이더가 적습니다.',
      choices: [
        { label: '바로 다시 연다', fx: { coin: 8 }, out: [{ p: 0.45, fx: { star: -4 }, news: '배달이 한 시간 넘게 걸렸다는 리뷰가 달렸습니다.' }, { p: 0.55, fx: {} }], lean: 'sell' },
        { label: '하루 더 닫는다', fx: { coin: -6, hp: 3 }, lean: 'self' },
        { label: '포장만 받는다', fx: { coin: 3, hp: -2, bond: 2 }, lean: 'margin' },
        { label: '라이더 몫 배달비를 더 얹는다', fx: { coin: -4, bond: 4, star: 2 }, lean: 'people' }
      ] },
    { id: 'o_wrist', year: 8, week: 10, tag: '몸',
      title: '손목과 허리',
      text: '몇 주째 손목이 저리고 허리가 굳습니다. 병원은 영업을 줄이고 치료를 받으라고 합니다.',
      choices: [
        { label: '치료하며 영업을 줄인다', fx: { hp: 12, coin: -25, reach: -4 }, lean: 'self' },
        { label: '치료를 미루고 영업한다', fx: { hp: 3 }, out: [{ p: 0.5, delay: 8, fx: { hp: -12 }, news: '두 달 뒤 통증이 다시 심해졌습니다.' }, { p: 0.5, fx: {} }], lean: 'sell' },
        { label: '주방 일손을 늘린다', fx: { hp: 6, bond: 2 }, staff: 'more', note: '달마다 +55만 원', lean: 'people' }
      ] },
    { id: 'o_grade', year: 8, week: 34, tag: '위생등급', cond: SHOP,
      title: '위생등급 신청',
      text: '구청에서 위생등급 신청 안내가 왔습니다. 받으면 앱에 표시되고, 받으려면 주방 일부를 고쳐야 합니다.',
      choices: [
        { label: '신청한다', fx: { hp: -5, coin: -20 }, out: [{ p: 0.65, fx: { clean: 6, reach: 6 }, flag: 'hygGrade', news: '위생등급을 받았습니다.' }, { p: 0.35, fx: { clean: 3 }, news: '이번에는 기준에 조금 못 미쳤습니다.' }], lean: 'taste' },
        { label: '안 한다', fx: { hp: 1 }, lean: 'self' },
        { label: '공사부터 제대로 한다', fx: { coin: -60, clean: 12 }, flag: 'hygGrade', lean: 'margin' }
      ] },

    /* ===== 넘길 것(10~12년차) ===== */
    { id: 'o_jinclose', year: 10, week: 30, tag: '솔빛통닭', keep: true,
      title: '진 사장이 가게를 정리한다',
      text: '20년 된 솔빛통닭 진 사장이 가게를 정리하겠다고 합니다. 이어받을 사람이 있으면 권리금을 낮춰 주겠다고 합니다.',
      choices: [
        { label: '내가 인수한다', fx: { coin: -120, reach: 6 }, flag: 'jinShop', note: '주문 +15%, 일이 늘어남', lean: 'sell' },
        { label: '권리금을 제대로 받게 돕는다', fx: { bond: 6, hp: -4 }, lean: 'people' },
        { label: '새봄을 소개한다', fx: { bond: 3 }, flag: 'saebomJin', lean: 'margin' },
        { label: '마지막 날 같이 문을 닫아 준다', fx: { bond: 4, hp: -2, coin: -2 }, lean: 'self' }
      ] },
    { id: 'o_wage', year: 10, week: 12, tag: '인건비', cond: SHOP,
      title: '최저임금이 올랐다',
      text: '최저임금이 올라 알바 인건비가 달마다 늘어납니다. 같은 동네 가게 몇 곳은 무인 주문기를 들였습니다.',
      choices: [
        { label: '시급을 올려 주고 그대로 간다', fx: { coin: -30, bond: 4 }, lean: 'people' },
        { label: '무인 주문기를 들인다', fx: { coin: -40, hp: 2, bond: -3 }, lean: 'margin' },
        { label: '영업시간을 한 시간 줄인다', fx: { hp: 4, reach: -3 }, lean: 'self' },
        { label: '메뉴값을 500원 올린다', fx: { reach: -4, coin: 10 }, lean: 'sell' }
      ] },
    { id: 'o_rebuild', year: 10, week: 40, tag: '건물', cond: SHOP,
      title: '건물이 팔렸다',
      text: '가게 건물이 팔렸습니다. 새 건물주가 몇 년 안에 다시 짓고 싶다며 계약 기간을 묻습니다.',
      choices: [
        { label: '남은 계약 기간을 지켜 달라고 한다', fx: { hp: -3, bond: 2 }, lean: 'people' },
        { label: '이참에 가까운 곳으로 옮길 준비를 한다', fx: { coin: -25, hp: -4, reach: 3 }, lean: 'sell' },
        { label: '권리금을 미리 따져 둔다', fx: { hp: -2, coin: 5 }, lean: 'margin' }
      ] },
    { id: 'o_doha', year: 12, week: 26, tag: '라이더', cond: SHOP,
      title: '도하가 지사로 간다',
      text: '오래 우리 가게 콜을 받던 도하가 번개대행 지사에서 배차 일을 맡게 됐다며 인사를 왔습니다.',
      alt: [{ when: function (S) { return !!S.flags.ownRider; }, text: '전담 라이더로 일하던 도하가 번개대행 지사에서 배차 일을 맡게 됐다며 그만두겠다고 합니다.' }],
      choices: [
        { label: '새 전담 라이더를 구한다', fx: { hp: -3, coin: -10, star: 2 }, lean: 'taste' },
        { label: '지사와 가게배달 계약을 맺는다', fx: { bond: 3 }, flag: 'agencyHalf', note: '한 건에 남는 돈 −300원', lean: 'people' },
        { label: '포장 주문을 늘린다', fx: { reach: -3, coin: 5 }, flag: 'moreTakeout', lean: 'margin' }
      ] },
    { id: 'o_young', year: 15, week: 8, tag: '새 가게', cond: SHOP,
      title: '새로 연 가게 사장',
      text: '동네에 새 가게를 연 젊은 사장이 찾아왔습니다. 리뷰 0개에 첫 달 정산표를 들고 어떻게 버텼느냐고 묻습니다.',
      choices: [
        { label: '내 계산표를 보여 준다', fx: { bond: 4, hp: -2 }, lean: 'people' },
        { label: '공동 구매 모임에 끼워 준다', fx: { bond: 3, coin: 4 }, lean: 'margin' },
        { label: '처음 메뉴를 같이 맛본다', fx: { skill: 3, hp: -2, bond: 2 }, lean: 'taste' },
        { label: '바빠서 다음에 보자고 한다', fx: { hp: 2, bond: -2 }, lean: 'self' }
      ] },
    { id: 'o_pass', year: 12, week: 14, tag: '넘기기', keep: true,
      cond: function (S) { return !S.chef && !S.endKind && S.passOk; },
      title: '새봄에게 넘길까',
      text: '새봄이 가게를 맡아 보고 싶다고 합니다. 넘기면 권리금을 나눠 받고 나는 다른 일을 찾게 됩니다.',
      choices: [
        { label: '가게를 넘긴다', fx: { coin: 60, bond: 4 }, end: 'pass', note: '12년차 끝에 결말', lean: 'people' },
        { when: function (S) { return S.staffK !== 'regular'; }, label: '함께 운영한다', fx: { bond: 3, hp: 4 }, staff: 'regular', note: '달마다 180만 원 · 주방이 훨씬 더 받음', lean: 'self' },
        { when: function (S) { return S.staffK === 'regular'; }, label: '함께 운영한다', fx: { bond: 3, hp: 4 }, note: '주급은 지금 그대로', lean: 'self' },
        { label: '아직은 내가 한다', fx: { bond: -3 }, lean: 'sell' }
      ] },
    { id: 'o_close', year: 12, week: 40, tag: '정리', keep: true,
      cond: function (S) { return !S.endKind && S.closeOk; },
      title: '가게를 정리할까',
      text: '12년 동안 주방에 섰습니다. 몸도 통장도 여기까지가 맞는지 생각합니다.',
      choices: [
        { label: '가게를 정리한다', fx: { bond: 2 }, end: 'close', note: '12년차 끝에 결말', lean: 'self' },
        { label: '계속한다', fx: { hp: -2 }, lean: 'sell' },
        { label: '영업을 줄여 계속한다', fx: { hp: 6, coin: -10 }, lean: 'taste' }
      ] },
    { id: 'o_last', year: 15, week: 20, tag: '단골',
      title: '702호 어르신',
      text: '15년 동안 전화로 주문하던 702호 어르신이 이사를 간다며 마지막 주문을 넣었습니다.',
      choices: [
        { label: '직접 들고 간다', fx: { bond: 5, hp: -3 }, lean: 'people' },
        { label: '평소처럼 라이더에게 맡긴다', fx: { hp: 1 }, lean: 'self' },
        { label: '처음 메뉴 그대로 만든다', fx: { skill: 3, hp: -2, star: 2 }, lean: 'taste' },
        { label: '단골 장부를 새봄에게 넘긴다', fx: { bond: 3 }, lean: 'margin' }
      ] },

    /* ===== 시작 조건에 따라 오는 딜레마 ===== */
    { id: 'o_k_jjim', year: 1, week: 24, tag: '조리 시간', cond: ST('kind', 'jjim'),
      title: '조리 18분',
      text: '찜닭은 조리에 18분이 걸립니다. 라이더들이 우리 가게 콜은 늦게 받는다는 말이 들립니다.',
      choices: [
        { label: '미리 반쯤 익혀 둔다', fx: { hp: -4, bond: 3 }, out: [{ p: 0.3, fx: { star: -3 }, news: '맛이 예전 같지 않다는 리뷰가 달렸습니다.' }, { p: 0.7, fx: {} }], lean: 'people' },
        { label: '조리 시간을 그대로 알린다', fx: { star: 2, reach: -3 }, lean: 'taste' },
        { label: '1인분 메뉴를 따로 낸다', fx: { hp: -3, reach: 4 }, lean: 'sell' }
      ] },
    { id: 'o_k_bowl', year: 2, week: 16, tag: '점심 30분', cond: ST('kind', 'bowl'),
      title: '점심 30분 장사',
      text: '점심 주문의 절반이 12시부터 30분 사이에 몰립니다. 그 시간에 손이 모자랍니다.',
      choices: [
        { label: '예약 주문을 받는다', fx: { hp: -2, reach: 3 }, lean: 'sell' },
        { label: '점심 메뉴를 셋으로 줄인다', fx: { hp: 3, reach: -2, skill: 2 }, lean: 'taste' },
        { label: '점심 알바를 한 시간 더 쓴다', fx: { hp: 4, coin: -8, bond: 2 }, lean: 'people' }
      ] },
    { id: 'o_k_chicken', year: 2, week: 30, tag: '튀김기', cond: ST('kind', 'chicken'),
      title: '튀김기가 하나',
      text: '저녁 피크에 튀김기 하나로는 주문을 다 못 받습니다. 하나 더 들이면 60만 원이 듭니다.',
      choices: [
        { label: '튀김기를 하나 더 들인다', fx: { coin: -60, hp: 2 }, flag: 'fryer2', note: '주방이 더 받음', lean: 'sell' },
        { label: '피크에 조리 시간을 늘린다', fx: { reach: -3, star: 2 }, lean: 'taste' },
        { label: '튀김 순서를 다시 짠다', fx: { hp: -4, skill: 3 }, lean: 'margin' }
      ] },
    { id: 'o_k_snack', year: 3, week: 22, tag: '시험 기간', cond: ST('kind', 'snack'),
      title: '시험 기간 학생 손님',
      text: '하람대 시험 기간, 밤 열한 시 넘어 떡볶이 주문이 몰립니다. 학생 손님들이 영업시간을 늘려 달라고 남깁니다.',
      choices: [
        { label: '한 달만 새벽 1시까지 연다', fx: { coin: 12, hp: -7 }, lean: 'sell' },
        { label: '평소대로 닫는다', fx: { hp: 1, reach: -2 }, lean: 'self' },
        { label: '시험 응원 메뉴를 낮에 판다', fx: { reach: 4, hp: -3, bond: 2 }, lean: 'people' }
      ] },
    { id: 'o_s_alley', year: 1, week: 36, tag: '골목', cond: ST('spot', 'alley'),
      title: '골목 간판',
      text: '골목 안이라 가게를 찾지 못했다는 라이더 문의가 잦습니다. 골목 입구에 간판을 세우려면 이웃 동의가 필요합니다.',
      choices: [
        { label: '이웃에게 동의를 구한다', fx: { hp: -3, bond: 3 }, out: [{ p: 0.6, fx: { reach: 4 }, news: '골목 입구에 작은 간판을 세웠습니다.' }, { p: 0.4, fx: {}, news: '한 집이 반대해 간판은 미뤘습니다.' }], lean: 'people' },
        { label: '앱 주소 설명을 고친다', fx: { hp: -1, reach: 1 }, lean: 'margin' },
        { label: '라이더 문의에 하나하나 답한다', fx: { hp: -3, bond: 2, star: 1 }, lean: 'taste' }
      ] },
    { id: 'o_s_street', year: 2, week: 44, tag: '대로변', cond: ST('spot', 'street'),
      title: '간판 불빛 민원',
      text: '밤늦게까지 켜 둔 간판 불빛이 눈부시다는 민원이 위층 집에서 들어왔습니다.',
      choices: [
        { label: '밤 열한 시에 끈다', fx: { reach: -3, bond: 2 }, lean: 'people' },
        { label: '밝기를 낮추는 공사를 한다', fx: { coin: -15, bond: 3 }, lean: 'margin' },
        { label: '영업시간 동안은 켠다', fx: { reach: 2, bond: -3 }, lean: 'sell' }
      ] },
    { id: 'o_s_shared', year: 2, week: 26, tag: '공유주방', cond: ST('spot', 'shared'),
      title: '옆 칸 냉장고',
      text: '공유주방 옆 칸 가게가 공용 냉장고 자리를 자꾸 넘어 씁니다. 내 재료 자리가 모자랍니다.',
      choices: [
        { label: '관리자에게 자리를 다시 나눠 달라고 한다', fx: { hp: -2 }, out: [{ p: 0.6, fx: { clean: 3 }, news: '칸마다 자리를 표시했습니다.' }, { p: 0.4, fx: { bond: -2 }, news: '옆 칸과 서먹해졌습니다.' }], lean: 'margin' },
        { label: '옆 칸 사장과 직접 이야기한다', fx: { hp: -2, bond: 3 }, lean: 'people' },
        { label: '작은 냉장고를 따로 들인다', fx: { coin: -25, clean: 2 }, lean: 'taste' }
      ] },
    { id: 'o_f_family', year: 1, week: 14, tag: '가족', cond: ST('fund', 'family'),
      title: '가족이 돕겠다고 한다',
      text: '돈을 빌려준 가족이 주말마다 가게 일을 돕겠다고 합니다. 일 방식이 서로 다릅니다.',
      choices: [
        { label: '주말 포장을 맡긴다', fx: { hp: 4, bond: 2 }, out: [{ p: 0.3, fx: { star: -2 }, news: '포장 순서가 섞여 문의가 왔습니다.' }, { p: 0.7, fx: {} }], lean: 'self' },
        { label: '마음만 받는다', fx: { bond: -2, hp: -1 }, lean: 'taste' },
        { label: '일을 같이 정리해 표로 만든다', fx: { hp: -3, bond: 3, skill: 1 }, lean: 'people' }
      ] },
    { id: 'o_f_loan', year: 2, week: 34, tag: '대출', cond: ST('fund', 'loan'),
      title: '금리가 올랐다',
      text: '대출 금리가 올라 달마다 갚는 돈이 늘어난다는 안내가 왔습니다.',
      choices: [
        { label: '남은 대출을 일부 갚는다', fx: { coin: -150 }, flag: 'loanPaid', note: '달마다 상환 −10만 원', lean: 'margin' },
        { label: '그대로 갚는다', fx: { hp: -1 }, flag: 'loanUp', note: '달마다 상환 +5만 원', lean: 'self' },
        { label: '주문을 늘려 메운다', fx: { reach: 5, hp: -5 }, flag: 'loanUp', note: '달마다 상환 +5만 원', lean: 'sell' }
      ] },
    { id: 'o_f_save', year: 3, week: 40, tag: '비상금', cond: ST('fund', 'save'),
      title: '비상금을 쓸까',
      text: '모아 둔 비상금이 조금 남았습니다. 주방 기구를 바꿀지, 그대로 남겨 둘지 고민입니다.',
      choices: [
        { label: '주방 기구를 바꾼다', fx: { coin: -50, hp: 4, skill: 2 }, lean: 'taste' },
        { label: '그대로 남겨 둔다', fx: { hp: 1 }, lean: 'margin' },
        { label: '알바 시급을 올려 준다', fx: { coin: -20, bond: 5 }, lean: 'people' }
      ] }
  ];

  /* ---------- 길마다 딜레마 ---------- */
  D.PATH_DLG = [
    { id: 'p_k1', path: 'keep', year: 6, week: 16, tag: '다지기', title: '홀 테이블 두 개',
      text: '포장 손님이 늘자 가게 안에 테이블 두 개를 두고 먹고 가게 하자는 말이 나옵니다.',
      choices: [
        { label: '테이블을 둔다', fx: { coin: -20, bond: 3, hp: -3 }, flag: 'hall', note: '주문 +5%', lean: 'people' },
        { label: '포장만 한다', fx: { hp: 1 }, lean: 'self' },
        { label: '포장 전용 창구를 만든다', fx: { coin: -12, reach: 3 }, lean: 'sell' }
      ] },
    { id: 'p_k2', path: 'keep', year: 8, week: 12, tag: '다지기', title: '앱을 끄는 날',
      text: '일주일에 하루는 앱을 끄고 전화·포장 주문만 받아 보자는 생각이 듭니다.',
      choices: [
        { label: '수요일은 앱을 끈다', fx: { reach: -4, hp: 4, bond: 3 }, lean: 'self' },
        { label: '앱은 늘 켠다', fx: { hp: -2, reach: 2 }, lean: 'sell' },
        { label: '단골 장부를 만들어 전화 주문을 늘린다', fx: { bond: 4, hp: -3 }, flag: 'regBook', lean: 'people' }
      ] },
    { id: 'p_k3', path: 'keep', year: 8, week: 30, tag: '다지기', title: '대행료가 오른다', keep: true,
      text: '번개대행 솔빛지사가 건당 대행료를 올리겠다고 알립니다. 오래 거래한 라이더들이 미안해합니다.',
      alt: [{ when: function (S) { return !(S.flags.agencyHalf || S.flags.agencyAll); }, text: '앱 배달비 구간이 또 바뀝니다. 오래 오던 라이더들이 배달료가 줄었다고 말합니다.' }],
      choices: [
        { label: '오른 대행료를 받아들인다', fx: { bond: 3 }, flag: 'fee3Up', note: '한 건에 남는 돈 −200원', lean: 'people' },
        { label: '대행을 줄이고 앱 배달로', fx: { star: -2, hp: 1 }, lean: 'margin' },
        { label: '가격에 조금 얹는다', fx: { reach: -3 }, lean: 'sell' }
      ] },
    { id: 'p_s1', path: 'second', year: 6, week: 16, tag: '2호점', title: '2호점 점장',
      text: '2호점을 맡을 사람을 정해야 합니다. 새봄은 아직 1년차 정직원이고, 경력 있는 사람을 뽑으면 인건비가 더 듭니다.',
      choices: [
        { label: '새봄에게 맡긴다', fx: { bond: 5 }, out: [{ p: 0.4, fx: { star: -4 }, news: '2호점 첫 달 리뷰가 엇갈렸습니다.' }, { p: 0.6, fx: { star: 1 } }], flag: 'saebomStore', lean: 'people' },
        { label: '경력자를 뽑는다', fx: { coin: -30, star: 2 }, lean: 'taste' },
        { label: '내가 두 가게를 오간다', fx: { hp: -8, coin: 10 }, lean: 'margin' }
      ] },
    { id: 'p_s2', path: 'second', year: 8, week: 12, tag: '2호점', title: '두 가게 맛 차이',
      text: '2호점 맛이 1호점과 다르다는 리뷰가 달립니다.',
      choices: [
        { label: '소스를 1호점에서 만들어 보낸다', fx: { hp: -5, star: 4 }, lean: 'taste' },
        { label: '레시피를 표로 만든다', fx: { hp: -3, skill: 2, bond: 2 }, lean: 'people' },
        { label: '2호점 메뉴를 줄인다', fx: { reach: -3, star: 2 }, lean: 'margin' }
      ] },
    { id: 'p_s3', path: 'second', year: 8, week: 30, tag: '2호점', title: '인건비', keep: true,
      text: '최저임금이 올라 두 가게 인건비가 크게 늘었습니다. 2호점 주문은 기대만큼 늘지 않았습니다.',
      choices: [
        { label: '2호점 영업시간을 줄인다', fx: { coin: 10, reach: -4 }, lean: 'margin' },
        { label: '그대로 간다', fx: { coin: -30, bond: 3 }, lean: 'people' },
        { label: '2호점 배달 지역을 넓힌다', fx: { reach: 5, hp: -4 }, lean: 'sell' }
      ] },
    { id: 'p_b1', path: 'brand', year: 6, week: 16, tag: '두 번째 브랜드', title: '브랜드 이름',
      text: '같은 주방에서 두 번째 배달 브랜드를 냅니다. 이름과 메뉴를 정해야 합니다.',
      choices: [
        { label: '지금 메뉴와 겹치게', fx: { hp: -2, reach: 4 }, out: [{ p: 0.3, fx: { star: -3 }, news: '같은 가게라는 리뷰가 달렸습니다.' }, { p: 0.7, fx: {} }], lean: 'sell' },
        { label: '전혀 다른 메뉴로', fx: { hp: -6, skill: 4 }, lean: 'taste' },
        { label: '1인분 메뉴만', fx: { hp: -3, reach: 2, coin: 4 }, lean: 'margin' }
      ] },
    { id: 'p_b2', path: 'brand', year: 8, week: 12, tag: '두 번째 브랜드', title: '주방이 빽빽하다',
      text: '두 브랜드 재료가 냉장고를 가득 채웠습니다. 위생 점검이 다가옵니다.',
      choices: [
        { label: '냉장고를 하나 더 들인다', fx: { coin: -35, clean: 6 }, lean: 'taste' },
        { label: '재료를 나눠 쓰게 메뉴를 고친다', fx: { hp: -4, clean: 3, skill: 2 }, lean: 'margin' },
        { label: '정리만 더 자주 한다', fx: { hp: -5, clean: 4 }, lean: 'self' }
      ] },
    { id: 'p_b3', path: 'brand', year: 8, week: 30, tag: '두 번째 브랜드', title: '셋째 브랜드', keep: true,
      text: '두 번째 브랜드가 자리를 잡자 셋째 브랜드를 내자는 대행 업체 제안이 왔습니다.',
      choices: [
        { label: '셋째 브랜드를 낸다', fx: { reach: 6, hp: -6 }, flag: 'brand3', note: '주문 +15%, 일이 늘어남', lean: 'sell' },
        { label: '두 브랜드를 다진다', fx: { star: 3 }, lean: 'taste' },
        { label: '첫 브랜드만 남긴다', fx: { reach: -6, hp: 5 }, lean: 'self' }
      ] },
    { id: 'p_f1', path: 'fran', year: 6, week: 16, tag: '가맹', title: '본부 행사',
      text: '가맹 본부가 전국 할인 행사를 엽니다. 할인 비용 절반은 가맹점이 냅니다.',
      choices: [
        { label: '참여한다', fx: { reach: 6, coin: -15 }, lean: 'sell' },
        { label: '빠진다', fx: { reach: -3, bond: -2 }, lean: 'margin' },
        { label: '점주 모임에서 비용 분담을 다시 묻는다', fx: { hp: -3, bond: 3 }, out: [{ p: 0.4, fx: { coin: 8 }, news: '본부 부담이 조금 늘었습니다.' }, { p: 0.6, fx: {} }], lean: 'people' }
      ] },
    { id: 'p_f2', path: 'fran', year: 8, week: 12, tag: '가맹', title: '내 메뉴를 넣고 싶다',
      text: '예전 내 가게 메뉴를 찾는 단골이 있습니다. 가맹점은 본부 메뉴만 팔 수 있습니다.',
      choices: [
        { label: '본부에 정식으로 제안한다', fx: { hp: -3 }, out: [{ p: 0.3, fx: { reach: 5, skill: 2 }, news: '지역 한정 메뉴로 받아들여졌습니다.' }, { p: 0.7, fx: {}, news: '본부가 받아들이지 않았습니다.' }], lean: 'taste' },
        { label: '본부 메뉴만 판다', fx: { hp: 1 }, lean: 'margin' },
        { label: '단골에게 사정을 설명한다', fx: { bond: 3, hp: -1 }, lean: 'people' }
      ] },
    { id: 'p_f3', path: 'fran', year: 8, week: 30, tag: '가맹', title: '물류비가 오른다', keep: true,
      text: '본부가 물류비를 올리겠다고 알립니다. 정해진 곳에서만 재료를 사야 합니다.',
      choices: [
        { label: '받아들인다', fx: { hp: 1 }, flag: 'franUp', note: '원가율 +1%p', lean: 'self' },
        { label: '점주 모임과 함께 협상한다', fx: { hp: -4, bond: 4 }, out: [{ p: 0.5, fx: {}, news: '인상 폭이 줄었습니다.' }, { p: 0.5, fx: {}, flag: 'franUp', news: '그대로 올랐습니다.' }], lean: 'people' },
        { label: '가맹 계약 해지를 알아본다', fx: { hp: -3, coin: -20 }, flag: 'franOut', note: '15년차에 다시 내 가게', lean: 'taste' }
      ] },
    /* 남의 주방(S.chef): 해·주 대신 가게를 넘긴 뒤 지난 주 수(after)로 차례대로 옵니다(pack 의 CHEF_SEQ). need 는 그때 조건 */
    { id: 'p_c0', path: 'chef', after: 2, tag: '남의 주방', title: '다른 가게 주방',
      text: '가게를 넘기고 솔빛로의 다른 배달 가게 주방에서 일을 시작했습니다. 사장이 주방 순서와 주급 날짜를 알려 줍니다.',
      choices: [
        { label: '주방 순서부터 익힌다', fx: { hp: -3, skill: 2 }, lean: 'taste' },
        { label: '같이 일하는 막내와 인사부터 한다', fx: { hp: -1, bond: 3 }, lean: 'people' },
        { label: '근무 시간과 주급을 정확히 정한다', fx: { hp: 2, coin: 5 }, lean: 'margin' }
      ] },
    { id: 'p_c1', path: 'chef', after: 20, tag: '남의 주방', title: '사장의 레시피',
      text: '일하는 가게 사장이 맛을 바꾸지 말라고 합니다. 내 방식으로 하면 더 나을 것 같습니다.',
      choices: [
        { label: '사장 레시피대로 한다', fx: { hp: 1 }, lean: 'self' },
        { label: '조금씩 바꿔 맛보게 한다', fx: { hp: -3, skill: 3, bond: 2 }, lean: 'taste' },
        { label: '주방 순서만 바꾸자고 한다', fx: { hp: -2, bond: 3 }, lean: 'people' }
      ] },
    { id: 'p_c3', path: 'chef', after: 45, tag: '남의 주방', title: '주말 저녁 근무',
      text: '주방 사장이 주말 저녁 근무를 하나 더 맡아 달라고 합니다. 주급은 늘고 쉬는 날은 줄어듭니다.',
      choices: [
        { label: '맡는다', fx: { hp: -6, coin: 40 }, lean: 'sell' },
        { label: '한 달만 맡는다', fx: { hp: -3, coin: 15 }, lean: 'margin' },
        { label: '쉬는 날은 지킨다', fx: { hp: 4, bond: -1 }, lean: 'self' }
      ] },
    { id: 'p_c4', path: 'chef', after: 75, tag: '남의 주방', title: '막내 가르치기',
      text: '주방 막내가 밑손질 순서를 배우고 싶다고 합니다. 쉬는 시간에 가르치면 내 쉬는 시간이 줄어듭니다.',
      choices: [
        { label: '쉬는 시간에 가르친다', fx: { hp: -3, bond: 3, skill: 0.5 }, lean: 'people' },
        { label: '레시피 노트를 보여 준다', fx: { hp: -1, bond: 2 }, lean: 'taste' },
        { label: '내 일부터 끝낸다', fx: { hp: 2, bond: -2 }, lean: 'self' }
      ] },
    { id: 'p_c2', path: 'chef', after: 100, need: { coin: 300 }, tag: '남의 주방', title: '다시 열까',
      text: '모아 둔 돈이 생기자 내 가게를 다시 열까 하는 생각이 듭니다.',
      choices: [
        { label: '다시 연다', fx: { coin: -150 }, flag: 'reopenNow', note: '다음 해에 내 가게로 돌아감', lean: 'sell' },
        { label: '주방장으로 남는다', fx: { hp: 2, bond: 2 }, lean: 'self' },
        { label: '주말 요리 수업을 연다', fx: { hp: -3, coin: 8, bond: 3 }, lean: 'people' }
      ] },
    { id: 'p_c5', path: 'chef', after: 140, tag: '남의 주방', title: '저녁 주방을 맡아 줄래요',
      text: '주방 사장이 저녁 주방을 맡아 달라고 합니다. 주급이 오르고 마감 정리까지 내가 책임집니다.',
      choices: [
        { label: '맡는다', fx: { hp: -4, coin: 30, bond: 2 }, flag: 'chefHead', lean: 'sell' },
        { label: '지금 자리에 남는다', fx: { hp: 3 }, lean: 'self' },
        { label: '막내를 추천한다', fx: { bond: 4 }, lean: 'people' }
      ] },
    { id: 'p_c6', path: 'chef', after: 200, tag: '남의 주방', title: '손목이 저리다',
      text: '몇 주째 손목이 저립니다. 주방 사장은 근무를 줄여도 된다고 합니다.',
      choices: [
        { label: '근무를 줄이고 치료받는다', fx: { hp: 12, coin: -25 }, lean: 'self' },
        { label: '쉬는 날에 병원을 다닌다', fx: { hp: 5, coin: -8 }, lean: 'margin' },
        { label: '무거운 일은 막내와 나눈다', fx: { hp: 6, bond: 2 }, lean: 'people' }
      ] },
    { id: 'p_c7', path: 'chef', after: 260, tag: '남의 주방', title: '레시피 노트',
      text: '그동안 적은 레시피 노트가 세 권이 되었습니다. 주방 막내가 한번 보고 싶다고 합니다.',
      choices: [
        { label: '막내에게 빌려준다', fx: { bond: 5, hp: -1 }, lean: 'people' },
        { label: '주방 사장과 같이 메뉴를 정리한다', fx: { bond: 2, skill: 1, hp: -2 }, lean: 'taste' },
        { label: '내가 계속 갖고 있는다', fx: { hp: 2 }, lean: 'self' }
      ] }
  ];
  /* 남의 주방에 있는 동안 쓰는 글(pack 이 S.chef 일 때 바꿔 끼움) */
  D.CHEF = {
    dish: 55,
    titles: { lunch: ['점심 주문서', '점심 몰림 돕기'], dinner: ['저녁 주문서', '저녁 몰림 돕기'], pickup: ['라이더 인계'], review: ['주문서 확인'], prep: ['밑손질', '재료 정리'],
      wash: ['주방 청소', '개수대 청소'], books: ['근무 시간 확인'], menu: ['메뉴 맛보기'], staff: ['주방 근무표 맞추기', '막내 가르치기'] },
    yearOrders: '올해 만든 주문', yearIn: '올해 들어온 돈',
    bankLine: '{m}월 정산 · 주급 {in}만 원 · 나간 돈 {out}만 원',
    bankLow: '{m}월 정산 · 나간 돈 {out}만 원이 주급 {in}만 원보다 많았습니다.',
    shopNote: '달마다 나가는 돈 {f}만 원 · 주급 달마다 {w}만 원',
    wallet: '주급이 달마다 들어오고 생활비와 상환금이 나갑니다.',
    weekendHead: '쉬는 날',
    weekendWork: { name: '쉬는 날에도 일을 더 받는다', lines: ['쉬는 날 다른 가게 주방에서 하루 일을 도왔습니다.', '점심과 저녁 주문서를 쉬지 않고 받았습니다.', '일을 마치고 나니 다리가 풀렸습니다.'] },
    offer: { title: '주방장 자리 제안', tag: '주방 자리',
      text: '역 앞 큰 한식집 사장이 저녁 주방을 맡아 달라고 합니다. 주급은 달마다 같고 임대료와 리뷰 걱정은 없습니다. 맡으려면 지금 가게를 넘겨야 합니다.',
      choices: [
        { act: 'stay', label: '고맙지만 내 가게를 지킨다', fx: { skill: 2, hp: -2 }, lean: 'taste' },
        { act: 'help', label: '쉬는 날에만 그 주방을 돕는다', fx: { hp: -6, coin: 40, bond: 3 }, lean: 'people' },
        { act: 'go', label: '가게를 넘기고 그 주방으로 간다', fx: { hp: 6 }, note: '권리금 일부를 받고 주급을 받음 · 내 가게 일은 여기서 끝남', lean: 'self' }
      ] },
    hold: { title: '빚 갚는 달',
      text: ['주급으로 생활비와 상환금을 내고 나면 통장이 두 달째 마이너스입니다.', '다시 통장이 바닥났습니다. 카드 대금과 상환금이 같은 주에 나갑니다.', '통장이 또 바닥났습니다. 은행은 더 빌려줄 수 없다고 합니다.'],
      choices: [
        { act: 'loan', label: '상환 기간을 늘려 달라고 한다', fx: { coin: 300, hp: -4 }, note: '달마다 상환 +15만 원', lean: 'margin' },
        { act: 'extra', label: '다른 가게 저녁 주방을 하나 더 맡는다', fx: { coin: 200, hp: -14 }, note: '쉬는 날이 줄어 체력이 크게 듦', lean: 'sell' },
        { act: 'cut', label: '더 작은 방으로 이사한다', fx: { coin: 150, hp: -3 }, note: '달마다 생활비 −10만 원', lean: 'self' },
        { act: 'family', label: '가족에게 사정을 말하고 빌린다', fx: { coin: 200, hp: -1, bond: -2 }, note: '달마다 갚는 돈 +10만 원', lean: 'people' }
      ] },
    lowTitle: '돈이 모자란 날',
    lowTexts: ['주급이 들어오기 전에 통장이 마이너스입니다.', '생활비 카드 대금이 밀렸습니다.', '대출 상환일이 주급날보다 먼저 옵니다.'],
    lowChoices: [{ label: '쉬는 날에 일을 더 받는다', fx: { hp: -12, coin: 50 } }, { label: '생활비를 줄인다', fx: { hp: -3, coin: 25 } }, { label: '쓰던 조리 도구 몇 개를 판다', fx: { coin: 25, bond: -2 } }],
    letters: [
      { t: '오늘 주문서 순서대로 다 나갔네요. 수고했어요. (주방 사장)', y: [3, 15] },
      { t: '간은 우리 가게 레시피대로 해 줘요. (주방 사장)', y: [3, 15] },
      { t: '창구에서 다시 보네요. 이제 여기서 일하세요? (도하)', y: [3, 15] },
      { t: '밑손질 순서 좀 알려 주세요. (주방 막내)', y: [3, 15] },
      { t: '가게 정리하고 마음은 좀 편해졌어? (진 사장)', y: [3, 12] }
    ],
    tired: [{ t: '오늘은 일찍 들어가세요. 마감은 제가 할게요. (주방 막내)', y: [3, 15] }],
    sit: { id: 'kitchen', name: '주방이 바쁜 해', text: '일하는 가게에 주문이 늘었습니다. 주방 일이 늘고 손맛이 더 잘 오릅니다.', mod: { rate: { lunch: 1.15, dinner: 1.15 }, gainMul: { skill: 1.1 } } },
    endHead: ' 마지막 몇 해는 저녁 주방을 맡았습니다.',
    orders: '내 가게와 남의 주방에서 만든 주문은 모두 {n}건이었습니다.'
  };

  D.EVENTS = [
    { id: 'e_first', year: 1, week: 7, text: '첫 리뷰가 달렸습니다. "양이 넉넉해요."', fx: { star: 2 } },
    { id: 'e_waterBottle', year: 2, week: 4, cond: FL('waterBottle'), echo: true, text: '라이더들 사이에 우리 가게는 물을 챙겨 준다는 말이 돌았습니다. 콜이 빨리 잡힙니다.', fx: { bond: 2, star: 1 } },
    { id: 'e_waitLonger', year: 1, week: 22, cond: FL('waitLonger'), echo: true, text: '조리 시간을 늘린 뒤로 창구 앞에서 기다리는 라이더가 줄었습니다. 주문은 조금 줄었습니다.', fx: { star: 1, reach: -1 } },
    { id: 'e_rainTowel', year: 2, week: 18, cond: FL('rainTowel'), echo: true, text: '지난해 폭우 날 수건을 받았던 라이더들이 올해 장마에 먼저 콜을 잡아 줍니다.', fx: { bond: 2, star: 1 } },
    { id: 'e_firstCoupon', year: 1, week: 12, cond: FL('firstCoupon'), echo: true, text: '첫 주문 쿠폰으로 온 손님 몇이 다시 주문했습니다.', fx: { reach: 2 } },
    { id: 'e_warmBox', year: 2, week: 24, cond: FL('warmBox'), echo: true, text: '보온 용기로 바꾼 뒤 식었다는 리뷰가 거의 없어졌습니다.', fx: { star: 2 } },
    { id: 'e_taxAgent', year: 2, week: 44, cond: FL('taxAgent'), text: '세무 대리인이 두 번째 부가세 신고를 정리해 주었습니다.', fx: { hp: 2, coin: -6 } },
    { id: 'e_moreTakeout', year: 3, week: 6, cond: FL('moreTakeout'), echo: true, text: '포장 손님이 늘어 가게 앞에서 인사하는 얼굴이 많아졌습니다.', fx: { bond: 2 } },
    { id: 'e_portionCut', year: 3, week: 4, cond: FL('portionCut'), echo: true, text: '양을 줄인 뒤로 재주문이 조금 줄었습니다.', fx: { reach: -2 } },
    { id: 'e_priceUp', year: 3, week: 4, cond: FL('priceUp'), echo: true, text: '가격을 올린 뒤 처음 몇 주는 주문이 줄었다가 돌아왔습니다.', fx: { reach: 1 } },
    { id: 'e_coBuy', year: 4, week: 6, cond: FL('coBuy'), echo: true, text: '공동 구매 덕에 포장 용기 값이 줄었습니다. 진 사장이 다음 달 주문서를 같이 돌립니다.', fx: { bond: 2 } },
    { id: 'e_regBook', year: 4, week: 18, cond: FL('regBook'), echo: true, text: '단골 장부에 이름이 마흔 개가 넘었습니다.', fx: { bond: 2 } },
    { id: 'e_ownRider', year: 6, week: 4, cond: FL('ownRider'), echo: true, text: '도하가 전담으로 온 뒤 조리 대기 문의가 사라졌습니다. 주문이 적은 날에는 주급이 무겁게 느껴집니다.', fx: { star: 2 } },
    { id: 'e_freeDel', year: 4, week: 4, cond: FL('freeDel'), echo: true, text: '무료배달을 건 뒤 주문은 늘었지만 정산표의 배달비 줄이 길어졌습니다.', fx: { reach: 2 } },
    { id: 'e_hygGrade', year: 10, week: 6, cond: FL('hygGrade'), echo: true, text: '위생등급 표지판을 본 손님들이 주방을 믿고 주문한다는 리뷰를 남깁니다.', fx: { star: 2 } },
    { id: 'e_saebomJin', year: 12, week: 4, cond: FL('saebomJin'), echo: true, text: '새봄이 진 사장의 가게 자리를 알아보러 다녀왔습니다. 아직은 이르다고 합니다.', fx: { bond: 2 } },
    { id: 'e_jinShop', year: 12, week: 6, cond: FL('jinShop'), echo: true, text: '솔빛통닭 자리를 이어받은 지 두 해, 오래된 단골들이 그대로 남았습니다.', fx: { bond: 2, reach: 2 } },
    { id: 'e_brand3', year: 10, week: 6, cond: FL('brand3'), text: '세 번째 브랜드 주문이 자리를 잡았습니다. 태블릿 알림 소리가 셋이 되었습니다.', fx: { reach: 2 } },
    { id: 'e_saebomStore', year: 10, week: 8, cond: FL('saebomStore'), echo: true, text: '2호점을 맡은 새봄이 첫 해 목표를 넘겼다고 알려 왔습니다.', fx: { bond: 3 } }
  ];

  D.FORK = {
    year: 4, week: 26,
    paths: [
      { id: 'keep', name: '지금 가게 다지기', icon: 'heart', gain: '포장과 단골을 늘리고 앱 비중을 낮춥니다.', eff: '배달비 −30%, 평점이 더 잘 오름', risk: '주문이 10% 줄어듭니다.', need: null, ending: '4년차부터 지금 가게를 다졌습니다.' },
      { id: 'second', name: '2호점', icon: 'flag', gain: '옆 동네에 두 번째 가게를 엽니다.', eff: '주문 +80%, 주방 한도 +90%', risk: '여는 데 500만 원이 들고, 임대료·인건비가 달마다 230만 원 더 나가며 직원 일이 늘어납니다.', need: { text: '통장 800만 원 · 평점 60', coin: 800, star: 60 }, ending: '4년차에 2호점을 냈습니다.' },
      { id: 'brand', name: '두 번째 브랜드', icon: 'star', gain: '같은 주방에서 배달 전용 브랜드를 하나 더 냅니다.', eff: '주문 +35%, 주방 한도 +30%', risk: '준비에 60만 원이 들고, 위생이 더 빨리 줄며 밑손질이 늘어납니다.', need: { text: '손맛 2단계', lv: 2 }, ending: '4년차에 같은 주방에서 두 번째 브랜드를 냈습니다.' },
      { id: 'fran', name: '가맹점 전환', icon: 'team', gain: '가맹 본부의 상호와 메뉴로 바꿉니다.', eff: '노출 +20, 수수료 −0.5%p', risk: '원가율이 4%p 오르고 가맹금 300만 원이 들며 메뉴를 내 맘대로 바꿀 수 없습니다.', need: { text: '통장 400만 원', coin: 400 }, ending: '4년차에 가맹점으로 바꾸었습니다.' },
      // 숨은 길: 갈림길 창에는 안 나오고, 「버틸까」에서 가게를 넘기면 결말·기록 화면에 이 길 이름이 붙는다(pack.js H.pathShown)
      { id: 'chef', hidden: true, name: '남의 가게 주방', icon: 'tasks', gain: '가게를 넘기고 다른 가게 주방에서 일합니다.', eff: '주급을 받음', risk: '내 가게가 없어 주문과 임대료가 멈춥니다.', need: null, ending: '가게를 넘기고 남의 가게 주방에서 일했습니다.' }
    ]
  };

  /* 「버틸까」: 통장이 HOLD.below 아래로 BAL.hold.weeks 주 넘게 이어지면(3년차부터, 한 판 두 번까지) */
  D.HOLD = {
    text: [
      '통장이 두 달째 마이너스입니다. 이번 달 임대료와 재료비를 낼 돈이 모자랍니다.',
      '다시 통장이 바닥났습니다. 카드 대금과 임대료가 같은 주에 나갑니다.',
      '통장이 또 바닥났습니다. 은행은 더 빌려줄 수 없다고 합니다.'
    ],
    choices: [
      { act: 'loan', label: '대출을 더 받아 버틴다', fx: { coin: 300, hp: -4 }, note: '달마다 상환 +15만 원', lean: 'sell' },
      { act: 'sell', label: '가게를 넘기고 남의 주방으로', fx: { hp: 6 }, note: '권리금 일부를 받고 주방장으로 일함', lean: 'self' },
      { act: 'reopen', label: '폐업하고 다른 업종으로 다시 연다', fx: { hp: -6 }, note: '보증금을 돌려받고 폐업 비용 150만 원을 냄 · 업종을 바꾸고 평점·노출은 처음부터', lean: 'taste' }
    ]
  };

  D.LEAN = {
    row: '올해 고른 쪽', evenBelow: 0.42,
    sell: { name: '많이 팔기', pre: '많이 판', line: '어려운 자리에서 주문과 노출을 먼저 골랐습니다.' },
    margin: { name: '남기기', pre: '셈이 밝은', line: '어려운 자리에서 한 그릇에 남는 돈을 먼저 따졌습니다.' },
    taste: { name: '맛 먼저', pre: '맛을 지킨', line: '어려운 자리에서 맛과 품질을 먼저 챙겼습니다.' },
    people: { name: '사람 먼저', pre: '사람을 챙긴', line: '어려운 자리에서 알바·라이더·이웃을 먼저 챙겼습니다.' },
    self: { name: '내 몸 먼저', pre: '자기 삶을 지킨', line: '어려운 자리에서 내 몸과 가족을 먼저 챙겼습니다.' },
    even: { name: '두루', pre: '', line: '어려운 자리마다 그때그때 다르게 골랐습니다.' },
    fix: { 'self|가게를 정리한 사장': '', 'people|동네 요리 교실 선생님': '사람을 키운' }
  };

  function lowLeft(S, k) { return ((S.seenN && S.seenN['low:' + k]) || 0) < 2; }
  D.LOW = [
    { res: 'coin', below: 0, cond: function (S) { return lowLeft(S, 'coin'); }, title: '임대료 날',
      texts: [
        ['임대료가 빠져나가는 날인데 통장이 마이너스입니다.', '재료 거래처가 이번 달 대금을 언제 주느냐고 묻습니다.'],
        ['카드 대금 자동이체가 잔액 부족으로 실패했습니다.', '알바 월급날이 다가옵니다.'],
        ['두 가게 임대료가 같은 주에 나갑니다.', '거래처에 대금을 미뤄 달라고 했습니다.'],
        ['통장 잔액을 확인하는 횟수가 늘었습니다.', '정산일 전까지 재료비가 모자랍니다.'],
        ['연말 장부를 보니 올해 나간 돈이 들어온 돈보다 많았습니다.', '오래 거래한 거래처가 걱정하는 전화를 했습니다.']],
      choices: [{ label: '쉬는 날 없이 2주 몰아서 연다', fx: { hp: -12, coin: 50 } }, { label: '거래처에 대금을 미룬다', fx: { coin: 35, bond: -4 } }, { label: '쓰던 기구 몇 개를 판다', fx: { coin: 25, star: -3 } }] },
    { res: 'star', below: 30, cond: function (S) { return lowLeft(S, 'star') && !S.chef; }, title: '별점이 바닥이다',
      texts: [
        ['별점 1점 리뷰가 몇 주째 이어집니다.', '앱 목록에서 가게가 한참 아래로 내려갔습니다.'],
        ['리뷰마다 늦다, 식었다는 말이 붙습니다.', '단골 몇이 다른 가게로 옮겼습니다.'],
        ['두 가게 중 한 곳 평점이 크게 떨어졌습니다.', '리뷰 답글을 쓸 힘이 남지 않습니다.'],
        ['오래된 단골도 리뷰에 아쉽다고 적었습니다.', '평점 화면을 보는 것이 무섭습니다.'],
        ['마지막 해에 평점이 크게 흔들립니다.', '새봄이 리뷰를 보지 말라고 말립니다.']],
      choices: [{ label: '한 주 동안 메뉴를 줄이고 다시 다듬는다', fx: { hp: -8, star: 14, reach: -4 } }, { label: '사과 답글과 서비스를 돌린다', fx: { star: 9, coin: -15 } }] },
    { res: 'clean', below: 30, cond: function (S) { return lowLeft(S, 'clean') && !S.chef; }, title: '주방이 무너진다',
      texts: [
        ['후드에 기름때가 두껍게 앉았습니다.', '냉장고 온도 기록이 몇 주 비었습니다.'],
        ['바닥 배수구에서 냄새가 올라옵니다.', '공용 쓰레기통이 넘칩니다.'],
        ['두 브랜드 재료가 냉장고에 뒤섞였습니다.', '위생 점검 날이 다가옵니다.'],
        ['오래된 기구 틈에 때가 끼었습니다.', '직원들이 청소 순서를 서로 미룹니다.'],
        ['마지막 해에 주방 구석구석이 낡았습니다.', '새봄이 대청소를 하자고 합니다.']],
      choices: [{ label: '하루 문을 닫고 대청소', fx: { hp: -8, clean: 20, coin: -8 } }, { label: '청소 업체를 부른다', fx: { clean: 15, coin: -30 } }] }
  ];

  D.LETTERS = {
    star: {
      high: [{ t: '여기 {menu} 먹으려고 이사 와서도 시켜요. (1104호 손님)', y: [1, 15] }, { t: '리뷰가 다 칭찬이네. 비결이 뭐야. (진 사장)', y: [1, 12] }],
      mid: [{ t: '오늘은 좀 짰어요. 그래도 또 시킬게요. (리뷰)', y: [1, 15] }, { t: '리뷰는 너무 오래 보지 마. (진 사장)', y: [1, 12] }],
      low: [{ t: '요즘 맛이 좀 변한 것 같아요. (702호 어르신)', y: [1, 15] }, { t: '사장님, 오늘 리뷰 보셨어요? (새봄)', y: [1, 12] }]
    },
    bond: {
      high: [{ t: '여기는 물 한 병이라도 챙겨 줘서 좋아요. (도하)', y: [1, 15] }, { t: '사장님 덕에 일 배웠어요. (새봄)', y: [4, 15] }],
      mid: [{ t: '창구 앞에 의자 하나만 있으면 좋겠어요. (도하)', y: [1, 8] }],
      low: [{ t: '요즘 창구에서 인사를 안 받아 주시네요. (도하)', y: [1, 15] }, { t: '근무표 좀 미리 알려 주세요. (새봄)', y: [1, 12] }]
    },
    clean: {
      high: [{ t: '주방이 이렇게 깨끗한 집은 오랜만이네요. (위생 점검원)', y: [1, 15] }],
      mid: [{ t: '후드 필터는 한 달에 한 번은 갈아요. (진 사장)', y: [1, 12] }],
      low: [{ t: '냉장고 온도 기록이 비었네요. (위생 점검원)', y: [1, 15] }]
    }
  };
  D.LETTER_TAGS = {
    tired: [{ t: '얼굴이 많이 상했어. 하루는 문 닫아. (진 사장)', y: [1, 12] }, { t: '사장님 오늘은 제가 마감할게요. (새봄)', y: [2, 15] }, { t: '쉬는 날도 좀 있어야지. (702호 어르신)', y: [1, 15] }],
    minus: [{ t: '장사는 버티는 사람이 이긴다고들 하지만, 숫자는 꼭 봐. (진 사장)', y: [1, 12] }, { t: '정산표 같이 볼까요? (새봄)', y: [6, 15] }],
    late: [{ t: '처음 연 날 {menu}{이} 너무 짰던 거 기억나요? (702호 어르신)', y: [10, 15] }, { t: '이 동네에서 제일 오래 남은 가게가 됐네. (진 사장)', y: [10, 15] }]
  };

  D.TITLES = {
    keep: '{spot} 가게 15년 사장', two: '두 가게 사장', brand: '세 브랜드 사장', fran: '가맹점 사장', reopen: '다시 문을 연 사장',
    chef: '남의 가게 주방장', pass: '동네 요리 교실 선생님', close: '가게를 정리한 사장'
  };
  D.END = {
    keep: '{spot} 가게를 15년 지켰습니다. 처음 주문하던 손님이 아이와 함께 포장하러 옵니다.',
    two: '가게 두 곳의 사장으로 마쳤습니다. 2호점 정산표가 1호점 것과 나란히 놓여 있습니다.',
    brand: '한 주방에서 배달 브랜드 여럿을 냈습니다. 태블릿 알림 소리가 셋입니다.',
    fran: '가맹점 사장으로 마쳤습니다. 본부 행사 달력이 주방 벽에 붙어 있습니다.',
    reopen: '한 번 문을 닫았다가 다시 열었습니다. 두 번째 가게는 첫 가게보다 작게 시작했습니다.',
    chef: '{c}년차에 가게를 넘기고 다른 가게 주방에서 일했습니다. {y}년차까지 그 주방에서 일했습니다.',
    pass: '{y}년차에 가게를 새봄에게 넘기고 동네 요리 교실을 열었습니다.',
    close: '{y}년차에 가게를 정리했습니다. 설비를 팔고 남은 계약을 정리했습니다.',
    orders: '낸 주문은 모두 {n}건이었습니다.', close0: '', closeN: '{n}번 문을 닫고 다시 열었습니다.',
    rest1: '한 반기는 영업을 줄이고 쉬었습니다.', restN: '{n}번 영업을 줄이고 쉬었습니다.',
    pathKeep: '4년차부터 지금 가게를 다졌습니다.', pathSecond: '4년차에 2호점을 냈습니다.', pathBrand: '4년차에 두 번째 브랜드를 냈습니다.', pathFran: '4년차에 가맹점으로 바꾸었습니다.'
  };

  D.TERMS = [
    { id: 'fee', name: '중개 수수료', match: ['수수료'], text: '배달 앱이 주문 한 건마다 가게에서 떼는 돈입니다. 2025년 상생안 보도 기준으로 매출 구간에 따라 7.8%·6.8%·2.0%로 나뉩니다.' },
    { id: 'deliv', name: '배달비', match: ['배달팁', '배달료'], text: '가게가 내는 돈은 배달비, 손님이 내는 돈은 배달팁, 라이더가 받는 돈은 배달료로 서로 다릅니다.' },
    { id: 'free', name: '무료배달', text: '손님이 배달팁을 내지 않는 주문입니다. 그 돈은 가게와 앱이 나눠 냅니다.' },
    { id: 'agency', name: '배달대행', match: ['대행료', '가게배달'], text: '가게가 지역 배달대행 지사와 계약하고 건당 대행료를 내는 방식입니다. 앱이 라이더를 붙이는 앱 배달과 다릅니다.' },
    { id: 'review', name: '리뷰', match: ['별점', '게시중단'], text: '손님이 남기는 평가입니다. 가게는 게시중단을 신청할 수 있고, 맛·양 불만은 그 이유만으로 가려지지 않습니다. 가려지는 기간은 최대 30일입니다.' },
    { id: 'reach', name: '노출', match: ['광고'], text: '앱 목록에서 가게가 얼마나 위에 보이는지를 말합니다. 광고·쿠폰·리뷰 수가 영향을 줍니다.' },
    { id: 'permit', name: '영업신고', match: ['영업신고증'], text: '배달 음식점을 열려면 구청에 영업신고를 하고, 그 전에 위생교육을 받아야 합니다.' },
    { id: 'hyg', name: '위생교육', text: '음식점 영업자가 받는 교육입니다. 새로 열 때 6시간, 영업 중에는 해마다 3시간입니다.' },
    { id: 'health', name: '보건증', text: '조리하는 사람이 받는 건강진단 결과서입니다.' },
    { id: 'hgrade', name: '위생등급', text: '구청이 주방 위생을 보고 매기는 등급입니다. 받은 가게는 앱과 가게 앞에 표시할 수 있습니다.' },
    { id: 'vat', name: '부가세', match: ['부가가치세'], text: '물건값에 붙는 세금입니다. 간이·일반 사업자에 따라 신고 시기가 다르고, 일반 사업자는 1월과 7월에 신고합니다.' },
    { id: 'wage', name: '최저임금', match: ['시급', '주휴수당'], text: '알바에게 줘야 하는 가장 낮은 시급입니다. 주 15시간 이상 일하면 주휴수당이 붙습니다.' },
    { id: 'fran', name: '가맹점', match: ['가맹', '본부'], text: '본부의 간판과 메뉴로 장사하는 가게입니다. 가맹금과 차액가맹금을 본부에 냅니다.' },
    { id: 'goodwill', name: '권리금', text: '가게를 넘길 때 단골과 자리 값으로 주고받는 돈입니다.' },
    { id: 'shared', name: '공유주방', text: '여러 가게가 주방 시설을 나눠 쓰는 곳입니다. 칸마다 이용료를 냅니다.' },
    { id: 'cook', name: '조리 대기', match: ['조리 시간'], text: '라이더가 가게에 왔는데 음식이 덜 되어 기다리는 시간입니다. 가게가 정한 조리 시간이 배차 시점을 정합니다.' }
  ];

  D.BOOK = [
    { id: 'start', src: '공식', title: '가게를 열 때', body: '배달 음식점을 열려면 위생교육(6시간)을 받고 영업신고를 합니다. 조리하는 사람은 보건증이 필요하고, 영업 중에는 해마다 위생교육 3시간을 받습니다.' },
    { id: 'fee', src: '보도', title: '수수료 구간', body: '한 배달 앱은 매출 구간에 따라 중개 수수료를 7.8%·6.8%·2.0%로 나누었고, 점주가 내는 배달비도 구간마다 달랐습니다. (2025년 2월 배달 앱 상생안 보도 기준)' },
    { id: 'margin', src: '보도', title: '배달 비중과 이익', body: '배달 주문 비중을 늘리면 매출은 늘어도 수수료와 배달비 때문에 남는 몫은 줄 수 있습니다. 작은 가게일수록 이 차이가 큽니다.' },
    { id: 'review', src: '공식', title: '리뷰 게시중단', body: '가게는 리뷰 게시중단을 신청할 수 있습니다. 맛이나 양에 대한 불만은 그 이유만으로 가려지지 않고, 가려지는 기간은 최대 30일입니다.' },
    { id: 'wage', src: '공식', title: '최저임금', body: '최저임금은 해마다 새로 정해집니다. 알바에게는 그해 최저임금 이상을 주고, 주 15시간 이상 일하는 사람에게는 주휴수당을 줍니다.' },
    { id: 'fran', src: '공식', title: '가맹 계약', body: '가맹점은 본부에 가맹금을 내고, 본부가 정한 곳에서 재료를 사며 차액가맹금을 냅니다. 가맹사업법은 계약서와 정보공개서를 미리 받게 합니다.' },
    { id: 'close', src: '보도', title: '폐업', body: '가게를 닫을 때도 돈이 듭니다. 철거·원상복구 비용과 계약 기간이 남은 임대료가 큰 몫입니다.' }
  ];

  root.OWNER_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
