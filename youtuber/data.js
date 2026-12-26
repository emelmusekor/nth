/* 첫 영상 · 유튜버 모드의 문구와 숫자는 모두 이 파일에서 고칩니다. 전역 이름은 YOUTUBER_DATA 입니다.

   게임개발자 파일(gamedev/data.js)과 같은 키
     T, MONTHS, SEASON, PAY, BAL, COLLAPSE, TASKS, TUTORIAL, TUTORIAL_DONE, SCENE, STAGES, SKIPS, CARDS, WARN_EVENTS, KNOWHOW,
     FLAGS, GOALS, DILEMMAS, TERMS, EVENTS, FORK, LOW, LETTERS, LETTER_TAGS, TITLES, BOOK
   이 모드에만 있는 키
     FIELDS  주 분야 여섯(여행·요리·먹방·노래·헬스·게임). 영상 한 편 제작비·필요한 일·조회·수입·할 일 제목·안내 글·넘나들 분야
     STYLES  채널 운영 방식(한 분야 전문 / 여러 분야 섞기 / 부채널 따로). 3년차부터 해마다 고름
     JOBS    본업(다니며 / 주 4일 / 그만두고 전업). 2년차부터 해마다 고름
     HOP     다른 분야 영상을 고르는 창의 주와 셈(잡탕·합방·준비)

   수치 키 이름
     hp 체력, skill 제작력, trust 시청자 신뢰, chara 캐릭터(분야가 바뀌어도 알아보는 진행자의 색), net 인맥
     기록 subs 구독자(명), videos 올린 영상(편). 통장은 S.coin(fx 키 coin, 만 원)

   주 번호는 이 파일에서 모두 1부터(한 해 48주, 3월 첫 주 = 1). 휴가 달은 8월(21~24주)과 2월(45~48주).
   플랫폼·회사·채널·사람 이름은 모두 지어낸 것입니다(튜브온 = 동영상 플랫폼, 한울 크리에이터스 = MCN).
   조회·구독 전환·제작비·광고 수익 같은 숫자는 모두 게임용 값입니다. 사실로 설명하지 않습니다.
*/
(function (root) {
  var D = {}, ENVD = (typeof process !== 'undefined' && process.env) || {};

  /* ---------- 화면 문구 ---------- */
  D.T = {
    title: '첫 영상',
    sub: '유튜버 1~12년차',
    question: '3월 첫 주, 퇴근하고 돌아온 방 한구석에 휴대폰 삼각대를 세웁니다. 무엇을 찍을지 정합니다.',
    start: '시작하기', cont: '이어 하기', records: '지난 기록', noRecord: '',
    year: '년차', termNews: '용어 도감',
    hp: '체력', skill: '제작력', trust: '시청자 신뢰', chara: '캐릭터', net: '인맥',
    subs: '구독자', videos: '올린 영상', coin: '통장',
    speedPause: 'Ⅱ',
    nav: { room: '방', tasks: '할 일', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    taskGood: '제대로', taskQuick: '빨리',
    weeksLeft: '주 남음', overdue: '마감 지남',
    semHead: '이번 반기에 시간을 어디에 쓸까요',
    semBody: '이번 반기에 할 일을 고릅니다. 많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다', semCost: '이번 반기 주마다 체력', semOverlap: '겹침', semNow: '이번 반기', semNone: '고른 것 없음',
    firstHead: '첫 영상을 올렸습니다',
    firstBody: '첫 영상에 조회수가 붙기 시작했습니다. 다음 영상의 촬영과 편집이 들어옵니다.',
    ok: '계속', next: '다음', offWeek: '휴가',
    collapseHead: '몸이 먼저 멈췄습니다',
    collapseBody: '새벽 세 시까지 자막을 달다가 의자에서 잠들었습니다. 아침에 일어나니 열이 납니다.',
    collapseBodies: [
      '새벽 세 시까지 자막을 달다가 의자에서 잠들었습니다. 아침에 일어나니 열이 납니다.',
      '출근길 지하철에서 편집 화면을 보다가 내릴 역을 두 번 지나쳤습니다. 머리가 아파 반차를 냈습니다.',
      '주말 이틀을 촬영에 쓰고 월요일 아침에 일어나지 못했습니다. 병원에서 과로라는 말을 들었습니다.',
      '목이 잠겨 녹음을 할 수 없습니다. 이비인후과에서 일주일은 말을 줄이라고 했습니다.',
      '또 병원에 왔습니다. 의사가 지난번 진료 기록을 보며 하루에 몇 시간 화면을 보느냐고 묻습니다.'
    ],
    sick: '지난 영상으로 버티며 쉬기',
    sickNote: '예약해 둔 쇼츠만 나가게 하고 3주 쉽니다. 급한 편집은 외주로 맡겨 통장에서 나가고, 본업 월급은 두 달 동안 30%만 들어옵니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 쉬었습니다.',
    leave: '반기 동안 업로드 쉬기',
    leaveNote: '쉬는 공지를 올리고 이번 반기 남은 촬영을 내려놓습니다. 쉬는 달은 월급이 30%만 들어오고 생활비는 그대로 나갑니다.',
    yearEndHead: '년차를 마쳤습니다',
    letter: '올해 받은 한마디', knowHead: '올해 얻은 노하우', knowBody: '한 장을 고릅니다.',
    assignHead: '올해 채널을 어떻게 할까요', assignBody: '본업과 채널 운영을 고릅니다.',
    jobLabel: '본업', styleLabel: '채널 운영',
    fixedDuty: '이미 정해졌습니다', assignGo: '이렇게 합니다',
    skipHead: '세월', skipGo: '다음 해로',
    forkHead: '6년차, 갈림길',
    forkBody: '채널을 누구와 어떻게 꾸려 갈지 정합니다.',
    forkGo: '이 길로 갑니다',
    endHead: '12년차를 마쳤습니다',
    newGame: '새 게임', restYears: '쉬어 간 해', sickCount: '쉬어 간 횟수',
    stage: '단계', realTag: '실제 제도', warnTag: '예고했던 일', dilemmaPrefix: '', none: '없음',
    restYearMark: '쉬어 간 해', lockedTip: '',
    bookHead: '제도 도감', growthHead: '성장', tasksHead: '할 일', deepHead: '깊게 보기',
    taskDone: '제대로 처리', taskPassed: '빨리 넘김', taskMissed: '마감 놓침',
    knowOwned: '가진 노하우', roomItems: '촬영 자리에 생긴 것', nextStage: '다음 단계까지',
    jobNow: '올해 본업', styleNow: '올해 채널 운영', stars: '12년 기록',
    /* 통장 */
    bank: '통장', bankUnit: '만 원',
    bankLine: '{m}월 월급 {sal}만 원, 채널 수입 {inc}만 원이 들어왔습니다. 생활비 {fixed}만 원이 나갑니다.',
    bankLineNoSal: '{m}월 채널 수입 {inc}만 원이 들어왔습니다. 생활비 {fixed}만 원이 나갑니다.',
    bankLowLine: '이번 달은 들어온 돈보다 나간 돈이 많습니다.',
    yearBank: '올해 통장', yearIn: '올해 들어온 돈', yearOut: '올해 나간 돈', yearInc: '올해 채널 수입',
    incSum: '채널 수입 누계', unpaidLine: '병가를 낸 달이라 월급이 30%만 들어왔습니다.',
    /* 영상 */
    upload: '「{title}」{을} 올렸습니다. 조회 {v}회, 구독자 {s}명.',
    uploadSub: '부채널에 「{title}」{을} 올렸습니다. 조회 {v}회, 부채널 구독자 {s}명.',
    shortsLine: '쇼츠 조회 {v}회, 구독자 {s}명.',
    costLine: '제작비 {c}만 원',
    vidProg: '다음 영상', vidProgLine: '촬영·편집 {d}/{n}',
    hours: '최근 1년 시청 시간', hoursUnit: '시간',
    yppHead: '수익 창출', yppOn: '승인됨', yppOff: '아직',
    yppApply: '구독자 1,000명과 최근 1년 시청 시간 4,000시간을 채웠습니다. 수익 창출을 신청했습니다. 심사에는 한 달쯤 걸립니다.',
    yppApplyHead: '수익 창출 신청',
    yppOk: '수익 창출이 승인되었습니다. 다음 달부터 영상 광고 수익이 통장에 들어옵니다.',
    yppOkHead: '수익 창출 승인',
    yppLine: '수익 창출 · 구독자 {s}/1,000 · 시청 시간 {h}/4,000',
    strikeLine: '저작권 경고가 남아 있어 수익 창출을 신청할 수 없습니다.',
    mixLine: '채널 성격 흐림',
    subs2: '부채널 구독자', famHead: '다른 분야 경험',
    hitLine: '영상 하나가 크게 떴습니다.',
    churnNews: '요즘 영상 주제가 자주 바뀌어 구독을 취소한 사람이 {n}명 나왔습니다.',
    quietNews: '두 달 넘게 새 영상이 없습니다. 추천에 채널이 덜 뜹니다.'
  };

  /* ---------- 달력 ---------- */
  D.MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];
  D.SEASON = { vac: [8, 2], note: '여름 휴가와 설 연휴에는 촬영을 쉽니다. 생활비는 그대로 나갑니다.' };

  /* ---------- 통장(만 원) ----------
     달마다: 들어오는 돈 = 본업 월급 + 채널 수입(광고·분야별 수입), 나가는 돈 = 생활비. 영상 한 편 올릴 때마다 제작비가 따로 나간다.
     광고 수익은 수익 창출 승인 뒤, 그달 조회수 × 분야 rpm(천 회당 만 원) × 내 몫. 모두 [설계] 값. */
  D.PAY = {
    start: 150,
    salary: { y1: 230, y2: 234, y3: 238, y4: 242, y5: 246, y6: 250, y8: 258, y10: 266, y12: 274 },
    fixed:  { y1: 168, y2: 171, y3: 174, y4: 177, y5: 180, y6: 183, y8: 189, y10: 195, y12: 201 },
    fixedNote: '월세, 식비, 통신비, 보험료, 편집 프로그램 구독료를 합친 돈입니다.'
  };

  /* ---------- 숫자 균형 ---------- */
  D.BAL = {
    weeksPerMonth: 4,
    regen: 2.4, vacRegen: 13, stageRegen: 0.25, taskDue: 5,
    pendingStress: 0.35,
    trustCarry: 0.5, trustBase: 50, charaCarry: 0.3, charaBase: 30,
    sickHp: 50, leaveHp: 100,
    stages: [0, 40, 110, 220, 370, 560],
    rates: { plan: 0.10, shoot: 0.20, edit: 0.19, thumb: 0.08, reply: 0.10, shorts: 0.08, paper: 0.06 },
    monthBusy: { 3: 1.3, 4: 1.1, 5: 1.0, 6: 1.1, 7: 0.8, 8: 0.3, 9: 1.3, 10: 1.1, 11: 1.0, 12: 1.0, 1: 0.6, 2: 0.3 },
    lowTrustAt: 30, lowRate: 0.14,
    /* 영상 셈 [설계] */
    prog: { plan: 0.5, shoot: 1, edit: 1 },  // 제대로 한 일이 다음 영상에 보태는 몫(빨리는 절반)
    views: { lv: 0.28, pow: 0.6, subsK: 30, thumb: 1.3, thumbWeeks: 8, hit: 0.08, hitMul: [2, 5] }, // 구독자 효과 = 1 + 구독자^pow/subsK, hit = 한 편이 크게 뜰 확률
    tail: 15,            // 활동 중일 때 지난 영상 한 편이 한 주에 더 받는 조회(× 제작력 단계·구독자 효과)
    activeWeeks: 6,     // 최근 몇 주 안에 영상을 올렸거나 일을 했을 때만 지난 영상 조회가 붙는다
    yppSubs: 1000, yppHours: 4000, yppWait: 4,
    share: 0.55,        // 긴 영상 광고 수익 가운데 내 몫(공식 수치)
    mixChurn: 18,       // 채널 성격 흐림이 이 값을 넘으면 주마다 구독 취소가 생김
    sponsorFrom: 3000,  // 협찬 연락이 돈이 되는 구독자 수 [설계]
    subMul: 1.25, hoursMul: 1.25, // 조회 대비 구독 전환·시청 시간 배율(건너뛴 해 이중 셈을 없앤 뒤 맞춤)
    hitWatch: 0.5,
    skipSubs: 0.85, skipCoin: 0.8 // 건너뛴 해(7·9·11년차)는 앞 해에 늘어난 구독자·순이익의 이만큼(직접 한 해보다 조금 덜)
  };
  D.COLLAPSE = { sickWeeks: 3, sickCoin: -25 };

  /* ---------- 할 일 ---------- */
  /* titles 는 분야가 정해지면 FIELDS[분야].titles 로 바뀝니다(여기 것은 분야 없는 처음 화면용). */
  D.TASKS = {
    plan: {
      name: '기획·대본', icon: 'note',
      good: { hp: -4, skill: 0.4, chara: 0.15 }, quick: { hp: -1, risk: { p: 0.35, trust: -2, news: '대본 없이 찍었더니 같은 말을 세 번 했다는 댓글이 달렸습니다.' } },
      miss: { hp: -7, trust: -2 },
      titles: ['다음 영상 주제 정하기', '대본 첫 문장 고치기', '비슷한 영상 세 편 찾아보기', '촬영 순서표 만들기']
    },
    shoot: {
      name: '촬영', icon: 'focus',
      good: { hp: -6, skill: 0.6 }, quick: { hp: -2, risk: { p: 0.4, trust: -3, spawn: 'shoot', news: '급하게 찍은 장면의 소리가 비어 있었습니다. 다시 찍어야 합니다.' } },
      miss: { hp: -9, trust: -3 },
      titles: ['첫 촬영']
    },
    edit: {
      name: '편집', icon: 'wrench',
      good: { hp: -6, skill: 0.6 }, quick: { hp: -2, risk: { p: 0.4, trust: -3, news: '자막 오타가 영상 첫 화면에 그대로 나갔습니다.' } },
      miss: { hp: -9, trust: -3 },
      titles: ['컷 편집']
    },
    thumb: {
      name: '썸네일·제목', icon: 'star',
      good: { hp: -3, skill: 0.3 }, quick: { hp: -1, risk: { p: 0.35, trust: -2, news: '제목과 내용이 다르다는 댓글이 맨 위로 올라왔습니다.' } },
      miss: { hp: -6, trust: -2 },
      titles: ['썸네일 글자 줄이기', '제목 후보 다섯 개', '썸네일 사진 다시 고르기', '첫 3초 장면 바꾸기']
    },
    reply: {
      name: '댓글·커뮤니티', icon: 'heart',
      good: { hp: -4, trust: 3, chara: 0.2 }, quick: { hp: -1, risk: { p: 0.4, trust: -4, news: '짧게 단 답글이 성의 없어 보인다는 말을 들었습니다.' } },
      miss: { hp: -7, trust: -6 },
      titles: ['고정 댓글 쓰기', '질문 댓글 열 개 답하기', '커뮤니티 탭 투표 올리기', '다음 영상 주제 신청 받기', '틀린 정보 지적에 답하기']
    },
    shorts: {
      name: '쇼츠', icon: 'phone',
      good: { hp: -3, skill: 0.2 }, quick: { hp: -1, risk: { p: 0.35, trust: -2, news: '앞뒤를 자른 쇼츠가 오해를 샀습니다.' } },
      miss: { hp: -5, trust: -1 },
      titles: ['쇼츠 하나 만들기']
    },
    paper: {
      name: '협찬·정산', icon: 'doc',
      good: { hp: -4, coin: 3 }, quick: { hp: -1, risk: { p: 0.35, coin: -8, news: '정산 서류 한 칸이 틀려 입금이 한 달 밀렸습니다.' } },
      miss: { hp: -7, coin: -10, trust: -1 },
      titles: ['장비 영수증 정리']
    }
  };

  /* ---------- 주 분야 여섯 ----------
     cost: 영상 한 편 제작비(만 원), need: 영상 한 편에 필요한 촬영·편집 몫, base: 첫 영상 조회 기준, sub: 조회 대비 구독 전환,
     watch: 한 번 볼 때 평균 시청 분, rpm: 천 회당 광고 수익(만 원), own: 광고 수익 가운데 내 몫 배율(커버는 권리자에게 감),
     mod: 할 일 체력·생김 배율, inc: 분야의 주된 수입, pairs: 넘나들 분야와 그 계기 문장, partner: 이 분야의 합방 상대 채널.
     모든 숫자는 [설계]. */
  D.FIELDS = {
    travel: {
      name: '여행', icon: 'sun', cost: 22, need: 2.3, base: 1050, sub: 0.032, watch: 8.6, rpm: 2.2, own: 1,
      pick: '경비가 가장 큼 · 수입은 협찬',
      mod: { cost: { shoot: 1.3, edit: 1.1 }, rate: { paper: 1.2, plan: 1.2 } },
      inc: { kind: 'sponsorTrip', text: '구독자 3,000명부터 숙박·교통 협찬으로 경비가 절반이 됩니다.' },
      partner: '지도 밖 민서',
      pairs: [
        { t: 'cook', hook: '여행지 시장에서 산 재료로 숙소에서 요리하는 영상이 요즘 많이 보입니다.' },
        { t: 'mukbang', hook: '현지 음식을 한 상 차려 놓고 먹는 영상이 여행 영상보다 조회가 높습니다.' },
        { t: 'fitness', hook: '여행지 아침 달리기 코스를 보여 주는 영상에 댓글이 많이 달립니다.' },
        { t: 'sing', hook: '여행 가는 기차 안에서 작게 부른 노래 영상이 짧은 영상으로 많이 공유됩니다.' }
      ],
      titles: {
        shoot: ['강릉 바다 1박 2일 촬영', '부산 골목 하루 코스', '제주 버스 여행 촬영', '경주 밤 산책 촬영', '오사카 첫날 촬영', '타이베이 야시장 촬영', '기차로 가는 섬 여행', '혼자 가는 캠핑장 촬영'],
        edit: ['이동 장면 줄이기', '지도 자막 넣기', '현지 소리 살리기', '숙소 장면 순서 바꾸기', '여행 경비 자막 정리'],
        shorts: ['바다 일출 15초', '야시장 음식 한 컷', '기차 창밖 쇼츠', '숙소 방 소개 쇼츠'],
        paper: ['숙소 협찬 회신', '관광청 촬영 문의', '여행 경비 영수증 정리', '항공권 협찬 계약서']
      },
      tut: {
        gear: '휴대폰에 작은 짐벌을 달고 가방에 보조 배터리 두 개를 챙깁니다.',
        shoot: '주말에 가까운 바닷가에 가서 걸으며 찍습니다. 바람 소리가 말소리를 덮습니다.',
        edit: '이동하는 장면을 반으로 줄이고 장소마다 지도 자막을 넣습니다.'
      },
      end: '여행 영상'
    },
    cook: {
      name: '요리', icon: 'heart', cost: 6, need: 2.2, base: 980, sub: 0.03, watch: 7.2, rpm: 2.7, own: 1,
      pick: '재료비 · 수입은 광고와 상품',
      mod: { cost: { shoot: 1.15, plan: 1.1 }, rate: { plan: 1.2 } },
      inc: { kind: 'kit', text: '밀키트를 내면 달마다 상품 수입이 들어옵니다.' },
      partner: '오늘 반찬 태오',
      pairs: [
        { t: 'mukbang', hook: '만든 음식을 끝까지 다 먹는 영상이 요리 과정 영상보다 오래 시청됩니다.' },
        { t: 'travel', hook: '지역 시장에서 장을 보고 그 재료로 요리하는 영상이 뜹니다.' },
        { t: 'fitness', hook: '운동하는 사람을 위한 도시락 영상에 저장 수가 많습니다.' },
        { t: 'game', hook: '게임에 나오는 요리를 실제로 만들어 보는 영상에 게임 시청자가 몰립니다.' }
      ],
      titles: {
        shoot: ['계란말이 세 가지 촬영', '자취 냉장고 파먹기', '10분 김치볶음밥 촬영', '주말 갈비찜 촬영', '도시락 다섯 개 만들기', '실패한 빵 다시 굽기', '명절 전 부치기 촬영', '양념장 하나로 세 요리'],
        edit: ['계량 자막 넣기', '불 조절 장면 살리기', '재료 목록 화면 만들기', '지글지글 소리 맞추기', '완성 장면 색 맞추기'],
        shorts: ['칼질 15초', '계란 뒤집기 한 번', '양념장 비율 쇼츠', '완성 접시 한 컷'],
        paper: ['프라이팬 협찬 회신', '식품 협찬 계약서', '재료비 영수증 정리', '레시피북 출판 문의']
      },
      tut: {
        gear: '조리대 위에 휴대폰을 내려다보게 세우고 스탠드 조명을 옆에 둡니다.',
        shoot: '계란말이를 찍습니다. 두 번째 판에서 계란이 찢어져 처음부터 다시 부칩니다.',
        edit: '불 앞에서 기다리는 장면을 자르고 계량을 자막으로 적습니다.'
      },
      end: '요리 영상'
    },
    mukbang: {
      name: '먹방', icon: 'medal', cost: 5, need: 1.9, base: 950, sub: 0.024, watch: 7.6, rpm: 2.1, own: 1,
      pick: '편집이 가벼움 · 수입은 식품 협찬',
      mod: { cost: { shoot: 0.9, edit: 0.7 }, rate: { paper: 1.6, edit: 0.8 } },
      inc: { kind: 'sponsorFood', text: '구독자 3,000명부터 협찬 연락이 자주 오고 한 건마다 돈이 됩니다.' },
      partner: '한 그릇 더 소라',
      pairs: [
        { t: 'cook', hook: '직접 만든 음식을 먹는 영상에 만드는 법을 알려 달라는 댓글이 달립니다.' },
        { t: 'travel', hook: '지역 맛집을 하루에 세 곳 도는 영상이 많이 보입니다.' },
        { t: 'game', hook: '게임을 하며 야식을 먹는 방송이 늦은 밤에 시청자가 많습니다.' },
        { t: 'fitness', hook: '많이 먹은 다음 날 운동하는 모습도 찍어 달라는 댓글이 달립니다.' }
      ],
      titles: {
        shoot: ['떡볶이 한 판 촬영', '편의점 신상 열 가지', '짜장면과 탕수육 촬영', '라면 세 봉지 비교', '동네 분식집 포장 먹방', '겨울 어묵탕 촬영', '치킨 두 마리 소리 녹음', '집밥 한 상 먹방'],
        edit: ['먹는 소리 크기 맞추기', '음식 이름 자막', '긴 장면 빨리 감기', '첫 입 장면 앞으로', '음식 가격 자막'],
        shorts: ['첫 입 15초', '면 들어 올리기 한 컷', '바삭한 소리 쇼츠', '편의점 조합 쇼츠'],
        paper: ['음식점 협찬 회신', '식품 협찬 계약서', '음식값 영수증 정리', '광고 표시 문구 확인']
      },
      tut: {
        gear: '작은 상 위에 휴대폰을 세우고 핀 마이크를 그릇 가까이 둡니다.',
        shoot: '떡볶이를 먹으며 찍습니다. 소리를 살리려고 에어컨을 끕니다.',
        edit: '조용히 먹기만 하는 긴 장면을 빨리 감고 첫 입 장면을 앞으로 옮깁니다.'
      },
      end: '먹방 영상'
    },
    sing: {
      name: '노래', icon: 'bolt', cost: 2, need: 2.3, base: 800, sub: 0.036, watch: 9, rpm: 2.4, own: 0.35,
      pick: '커버 수익은 원곡 쪽 · 자작곡은 내 몫',
      mod: { cost: { edit: 1.25, shoot: 1.05 }, rate: { edit: 1.1 } },
      inc: { kind: 'music', text: '자작곡 음원을 내면 달마다 음원 수입이 들어옵니다.' },
      partner: '새벽 녹음실 하은',
      pairs: [
        { t: 'game', hook: '게임 음악을 부르고 그 게임을 해 보는 영상이 꾸준히 보입니다.' },
        { t: 'travel', hook: '여행지 바닷가에서 버스킹하는 영상이 조회가 높습니다.' },
        { t: 'cook', hook: '노래 한 곡이 끝날 때까지 요리를 완성하는 영상이 뜹니다.' },
        { t: 'fitness', hook: '노래하는 사람의 호흡 운동을 보여 주는 영상에 저장 수가 많습니다.' }
      ],
      titles: {
        shoot: ['발라드 커버 녹음', '기타 하나로 부르기', '자작곡 첫 녹음', '듀엣 커버 녹음', '라이브 한 곡 촬영', '옛날 노래 다시 부르기', '고음 연습 기록', '피아노 반주 커버'],
        edit: ['보컬 믹싱', '반주와 박자 맞추기', '가사 자막 넣기', '숨소리 정리', '마스터링 다시 하기'],
        shorts: ['후렴 15초', '고음 한 소절', '자작곡 미리 듣기', '반주 없이 한 소절'],
        paper: ['음원 유통 서류', '행사 축가 문의', '마이크 협찬 회신', '반주 사용 허락 확인']
      },
      tut: {
        gear: '옷장 문을 열어 옷 사이에 마이크를 세웁니다. 옷이 울림을 줄여 줍니다.',
        shoot: '좋아하는 발라드를 반주에 맞춰 부릅니다. 같은 후렴을 일곱 번 다시 부릅니다.',
        edit: '가장 잘된 후렴을 골라 붙이고 목소리와 반주 크기를 맞춥니다.'
      },
      end: '노래 영상'
    },
    fitness: {
      name: '헬스', icon: 'run', cost: 1, need: 2.3, base: 960, sub: 0.03, watch: 7.8, rpm: 2.6, own: 1,
      pick: '제작비 적음 · 수입은 온라인 코칭',
      mod: { cost: { shoot: 1.3 }, rate: { shoot: 1.1, reply: 1.1 } },
      inc: { kind: 'coach', text: '온라인 코칭을 열면 시청자 신뢰에 따라 달마다 수입이 들어옵니다.' },
      partner: '오전 여섯 시 준혁',
      pairs: [
        { t: 'cook', hook: '운동 식단을 직접 만드는 영상에 따라 해 봤다는 댓글이 많습니다.' },
        { t: 'travel', hook: '등산과 트레킹 여행 영상이 주말에 많이 보입니다.' },
        { t: 'mukbang', hook: '운동하는 사람이 마음껏 먹는 날을 찍은 영상이 조회가 높습니다.' },
        { t: 'game', hook: '몸을 움직이는 게임으로 운동하는 영상이 주말에 많이 보입니다.' }
      ],
      titles: {
        shoot: ['스쿼트 자세 촬영', '아침 루틴 촬영', '맨몸 운동 20분', '데드리프트 무게 기록', '집에서 하는 등 운동', '12주 변화 기록', '달리기 자세 비교', '초보 3분할 루틴'],
        edit: ['자세 비교 화면 나누기', '세트 수 자막', '휴식 시간 줄이기', '근육 이름 그림 넣기', '심박 수 그래프 넣기'],
        shorts: ['스쿼트 한 동작', '틀린 자세 바로잡기', '아침 스트레칭 15초', '플랭크 버티기 쇼츠'],
        paper: ['운동복 협찬 회신', '체육관 촬영 허락 받기', '코칭 신청 정리', '보충제 광고 문구 확인']
      },
      tut: {
        gear: '거실 바닥에 매트를 깔고 휴대폰을 발끝이 다 보이는 거리에 세웁니다.',
        shoot: '스쿼트 열 개를 찍습니다. 화면으로 보니 무릎이 안쪽으로 모입니다.',
        edit: '맞는 자세와 틀린 자세를 나란히 놓고 세트 수를 자막으로 넣습니다.'
      },
      end: '운동 영상'
    },
    game: {
      name: '게임', icon: 'star', cost: 1.5, need: 2.3, base: 850, sub: 0.026, watch: 9.3, rpm: 2.0, own: 1,
      pick: '편집이 오래 걸림 · 수입은 라이브 후원',
      mod: { cost: { edit: 1.3, shoot: 0.85 }, rate: { edit: 1.15, reply: 1.1 } },
      inc: { kind: 'live', text: '라이브 방송 카드를 고른 반기에는 달마다 후원 수입이 들어옵니다.' },
      partner: '세이브포인트 도윤',
      pairs: [
        { t: 'sing', hook: '게임 주제가를 직접 부른 영상이 게임 영상보다 많이 공유됩니다.' },
        { t: 'mukbang', hook: '게임을 하며 야식을 먹는 방송에 늦은 밤 시청자가 몰립니다.' },
        { t: 'fitness', hook: '게임 캐릭터 동작을 따라 하는 운동 영상이 뜹니다.' },
        { t: 'cook', hook: '게임 속 음식을 실제로 만들어 먹어 보는 영상이 많이 보입니다.' }
      ],
      titles: {
        shoot: ['신작 첫 두 시간 녹화', '공포 게임 실황', '어려운 보스 공략 녹화', '옛날 게임 다시 하기', '시청자와 한 판 대결', '퍼즐 게임 100단계', '생존 게임 첫 밤', '모바일 게임 비교'],
        edit: ['하이라이트 고르기', '실황 반응 살리기', '공략 화살표 넣기', '긴 이동 장면 자르기', '게임 소리와 목소리 맞추기'],
        shorts: ['보스 막타 15초', '웃긴 실수 한 컷', '숨은 길 쇼츠', '공략 한 줄 쇼츠'],
        paper: ['게임사 영상 지침 확인', '게임사 협찬 회신', '후원 정산 확인', '캡처 장치 영수증 정리']
      },
      tut: {
        gear: '컴퓨터에 녹화 프로그램을 깔고 헤드셋 마이크 소리를 맞춥니다.',
        shoot: '좋아하는 게임을 두 시간 녹화하며 말을 붙입니다. 중간 40분은 말이 없습니다.',
        edit: '두 시간에서 반응이 있는 장면 12분을 골라 이어 붙입니다.'
      },
      end: '게임 영상'
    }
  };
  D.FIELD_ORDER = ['travel', 'cook', 'mukbang', 'sing', 'fitness', 'game'];

  /* ---------- 다른 분야 영상(잡탕·합방·준비) ----------
     weeks: 대표 해마다 이 주에 창이 옴(2년차부터). 잡탕이 버틸 확률 = (캐릭터×0.45 + 그 분야 경험×0.45 + (제작력 단계-1)×4 + 운영 방식 보정 - 18) / 40.
     합방 섭외 확률 = 0.12 + 인맥/100×0.7 + 구독자(2만 명까지)/2만×0.3. 합방한 상대는 25% 확률로 몇 달 뒤 논란이 난다(준비한 분야면 줄어듦). [설계] */
  D.HOP = {
    weeks: [10, 24, 38], from: 2,
    styleAdj: { focus: -6, mix: 10, sub: 2 },
    mixAdd: { focus: 7, mix: 2.5, sub: 0 },
    head: '{t} 영상을 찍어 볼까',
    /* 창 글은 그 분야를 지난번에 어떻게 했는지에 따라 바뀐다(처음 / 공부만 함 / 안 나옴 / 자리 잡음 / 합방함). 구독자 1만 명이 넘으면 상대가 먼저 합방을 묻는다. */
    text: '{hook} 내 채널에 올린 적 없는 {t} 영상입니다.',
    textPrep: '{t} 영상은 공부만 해 두었고 아직 올린 적은 없습니다. 지금 {t} 경험은 {f}입니다.',
    textPrep2: '{t} 영상 공부를 여러 번 해서 찍는 순서는 이미 공책에 있습니다. 지금 {t} 경험은 {f}입니다.',
    textNo: '지난번에 올린 {t} 영상은 조회가 붙지 않았습니다. 그 뒤로 {t} 경험이 {f}까지 쌓였습니다.',
    textOk: '지난번 {t} 영상을 보고 온 구독자들이 다음 편은 언제 나오느냐고 묻습니다.',
    textOkN: ['{t} 영상 이야기가 댓글에서 이어집니다. 지금 {t} 경험은 {f}입니다. 이번에는 바로 찍어도 될 만큼 익숙합니다.',
      '{t} 영상을 다시 찍을 기회가 이번이 {n}번째입니다. 댓글에는 이제 찍는 방식을 바꿔 보라는 말도 보입니다.',
      '{t} 영상을 보던 사람들이 이번 편 주제를 직접 적어 보냅니다. 받은 주제를 골라 찍을 수 있습니다.',
      '{t} 영상 재생목록이 어느새 길어졌습니다. 이번 편을 올리면 새 시청자가 앞 편부터 이어 볼 수 있습니다.'],
    textCollabN: ['{partner} 채널과 시청자가 서로 오가는 일이 이어집니다. 이번에는 처음 해 보는 주제를 같이 해 보자고 합니다.',
      '{partner}{이} 이번에는 촬영 장소를 따로 잡아 놓았다며 날짜만 정하자고 합니다.',
      '{partner}{이} 합방 편집을 이번에는 나눠 맡자고 합니다. 일정은 {partner} 쪽이 먼저 짰습니다.'],
    textCollab: '{partner}{이} 지난번 합방 영상 반응이 좋았다며 한 번 더 같이 찍자고 연락했습니다.',
    textAsk: '{partner} 쪽에서 먼저 합방을 해 보자는 메일이 왔습니다. 구독자가 {s}명이 된 뒤로 이런 연락이 늘었습니다.',
    collabBonus: { collab: 0.15, ask: 0.1 },
    jam: '내 채널에 직접 올린다', collab: '{partner}에게 합방을 묻는다', collabYes: '{partner}{과} 합방한다', prep: '이번에는 {t} 공부만 한다',
    jamSub: '부채널에 직접 올린다',
    jamNote: '캐릭터 {c} · {t} 경험 {f}', collabNote: '인맥 {n} · 구독자 {s}명', prepNote: '{t} 경험 +12',
    okNews: '「{title}」 조회가 평소만큼 나왔습니다. 새로 온 구독자들이 다음 {t} 영상도 찍어 달라고 합니다.',
    collabNews: '{partner}{과} 함께 찍은 영상이 두 채널에 올라갔습니다. {partner} 채널 시청자가 넘어왔습니다.',
    noNews: '{partner} 쪽에서 일정이 맞지 않는다는 답이 왔습니다.',
    prepNews: ['{t} 영상을 스무 편 보고 찍는 순서를 공책에 적었습니다.', '{t} 채널 세 곳의 첫 30초만 모아 보고 시작하는 방법을 적었습니다.',
      '{t} 영상 하나를 골라 같은 순서로 짧게 찍어 보았습니다. 올리지는 않았습니다.', '{t} 영상에 달린 댓글을 읽고 사람들이 자주 묻는 것을 적어 두었습니다.'],
    flopHead: '안 나온 영상',
    flopText: '「{title}」 조회수가 평소의 5분의 1입니다. 구독을 취소한 사람도 {n}명 나왔습니다.',
    flopTextN: '「{title}」도 조회수가 평소의 5분의 1입니다. 다른 분야 영상이 안 나온 것이 이번이 {k}번째입니다. 구독을 취소한 사람이 {n}명 나왔습니다.',
    flopDel: '영상을 내린다', flopKeep: '그대로 둔다', flopRetry: '한 번 더 찍어 본다',
    flopDelNote: '흐림이 반으로 줄고, 이 영상으로 올 구독자는 없음', flopKeepNote: '흐림은 그대로 남음',
    flopRetryNote: '두 번째는 처음보다 덜 눌림 · 안 나오면 흐림이 더 쌓임', retryK: 0.65,
    retryOk: '두 번째 {t} 영상은 첫 영상보다 세 배 많이 보였습니다.',
    retryNo: '두 번째도 조회가 붙지 않았습니다. {t} 영상은 당분간 찍지 않기로 했습니다.',
    flopTitle: '처음 해 본 {t} 영상', flopTitle2: '다시 찍어 본 {t} 영상'
  };

  /* ---------- 첫 안내 8단계 (1년차 3월). gear·shoot·edit 의 what 은 분야마다 FIELDS[분야].tut ---------- */
  D.TUTORIAL = [
    { id: 'topic', icon: 'note', scene: 'topic', name: '주제 정하기', btn: '한 줄 쓰기',
      what: '공책에 첫 영상 주제를 한 줄로 적습니다.',
      why: '제목만 보고 무엇을 얻을지 알아야 누릅니다.' },
    { id: 'gear', icon: 'focus', scene: 'gear', name: '촬영 자리 만들기', btn: '자리 잡기',
      what: '', why: '처음에는 가진 휴대폰과 조명 하나로도 찍을 수 있습니다.' },
    { id: 'shoot', icon: 'run', scene: 'shoot', name: '첫 촬영', btn: '찍기',
      what: '', why: '찍은 것을 다시 봐야 무엇이 빠졌는지 압니다.' },
    { id: 'edit', icon: 'wrench', scene: 'edit', name: '컷 편집', btn: '자르기',
      what: '', why: '처음 30초 안에 무슨 영상인지 보여야 끝까지 봅니다.' },
    { id: 'thumb', icon: 'star', scene: 'thumb', name: '썸네일·제목', btn: '만들기',
      what: '영상에서 한 장면을 골라 큰 글자 네 개를 얹고 제목 후보 다섯 개 가운데 하나를 고릅니다.',
      why: '목록에서 사람들이 먼저 보는 것은 썸네일과 제목입니다.' },
    { id: 'upload', icon: 'inbox', scene: 'upload', name: '튜브온에 올리기', btn: '올리기',
      what: '설명란에 쓴 음악 출처를 적고, 내일 저녁 일곱 시로 공개 예약을 겁니다.',
      why: '음악·사진 출처를 적어 두면 저작권 문의에 바로 답할 수 있습니다.' },
    { id: 'comment', icon: 'heart', scene: 'comment', name: '댓글 읽기', btn: '댓글 읽기',
      what: '첫 댓글 세 개에 답을 달고, 소리가 작다는 말을 다음 할 일에 옮겨 적습니다.',
      why: '처음 온 시청자가 다시 오는지는 첫 답글에서 갈립니다.' },
    { id: 'stats', icon: 'board', scene: 'stats', name: '분석 화면 보기', btn: '분석 보기',
      what: '시청 지속 시간 그래프에서 사람들이 가장 많이 나간 1분 20초 장면을 찾습니다.',
      why: '어디서 나갔는지 알면 다음 영상에서 그 부분을 줄입니다.' }
  ];
  D.TUTORIAL_DONE = '첫 영상을 올렸습니다.';

  /* ---------- 촬영 자리에 놓이는 물건(장면 키) ---------- */
  D.SCENE = [
    { id: 'topic', name: '주제 공책', step: 'topic' },
    { id: 'gear', name: '휴대폰 삼각대와 조명', step: 'gear' },
    { id: 'shoot', name: '분야 소품', step: 'shoot' },
    { id: 'edit', name: '편집 화면 노트북', step: 'edit' },
    { id: 'thumb', name: '썸네일 초안', step: 'thumb' },
    { id: 'upload', name: '업로드 화면', step: 'upload' },
    { id: 'comment', name: '댓글 화면', step: 'comment' },
    { id: 'stats', name: '시청 그래프', step: 'stats' },
    { id: 'board', name: '촬영 계획판', when: { task: 'plan' } },
    { id: 'mic', name: '좋은 마이크', when: { videos: 12 } },
    { id: 'camera', name: '카메라', when: { flag: 'camBuy' } },
    { id: 'plaque', name: '1,000명 기념 사진', when: { subs: 1000 } },
    { id: 'silver', name: '10만 구독 기념패', when: { subs: 100000 } },
    { id: 'sponsor', name: '협찬 상자', when: { task: 'paper' } },
    { id: 'shelf', name: '분야 소품 선반', when: { videos: 40 } }
  ];

  /* ---------- 대표 해 ---------- */
  D.STAGES = [
    { id: 'y1', year: 1, name: '퇴근 뒤 유튜버', goal: '방 한구석에서 첫 영상들을 올립니다.',
      opens: ['안내 8단계', '할 일 일곱 가지와 통장', '반기 카드'] },
    { id: 'y2', year: 2, name: '꾸준히 올리는 유튜버', goal: '올리는 간격을 지키며 구독자를 모읍니다.',
      opens: ['본업 고르기', '다른 분야 영상', '진행 연습 카드'] },
    { id: 'y3', year: 3, name: '수익 창출을 앞둔 유튜버', goal: '구독자 1,000명과 시청 시간 4,000시간을 채워 수익 창출을 받습니다.',
      on: { name: '광고 수익이 들어오는 유튜버', goal: '달마다 들어오는 광고 수익을 보며 채널을 키웁니다.' },
      opens: ['채널 운영 방식', '라이브 카드', '사업자등록'] },
    { id: 'y4', year: 4, name: '협찬을 받는 유튜버', goal: '협찬을 받고 광고 표시를 지키며 신뢰를 지킵니다.',
      opens: ['협찬 연락', '광고 표시'] },
    { id: 'y5', year: 5, name: '본업을 고민하는 유튜버', goal: '첫 세금 신고를 마치고 본업을 어떻게 할지 정합니다.',
      opens: ['5월 세금 신고', 'MCN 미팅'] },
    { id: 'y6', year: 6, name: '갈림길에 선 유튜버', goal: '채널을 꾸려 갈 방식을 정합니다.',
      opens: ['혼자 계속하는 길', 'MCN과 계약하는 길', '편집자를 두고 팀을 꾸리는 길'] },
    { id: 'y8', year: 8, name: '이름이 알려진 유튜버', goal: '고른 길에서 채널을 키웁니다.',
      opens: ['길마다 다른 일'] },
    { id: 'y10', year: 10, name: '10년차 유튜버', goal: '오래 본 시청자와 새 시청자를 함께 챙깁니다.',
      opens: ['굿즈 제안'] },
    { id: 'y12', year: 12, name: '12년차 유튜버', goal: '마지막 한 해를 마무리하고 채널을 정리합니다.',
      opens: ['마지막 해의 사건', '결말'] }
  ];
  /* 건너뛴 해. 구독자·통장은 바로 앞 대표 해에 늘어난 만큼을 바탕으로 pack 이 셈합니다. */
  D.SKIPS = [
    { from: 6, to: 8, text: '7년차에는 영상 길이를 줄이고 올리는 요일을 하나로 정했습니다.', fx: { skill: 8 } },
    { from: 8, to: 10, text: '9년차에는 오래된 영상 마흔 편의 자막을 다시 달았습니다.', fx: { skill: 12 } },
    { from: 10, to: 12, text: '11년차에는 처음 영상부터 본 시청자가 결혼 소식을 댓글로 알렸습니다.', fx: { skill: 15 } }
  ];

  /* ---------- 반기 카드(3월·9월) ---------- */
  D.CARDS = [
    { id: 'study', name: '분야 공부', icon: 'cap', cost: 1.4, from: 1,
      gain: { skill: 0.8 }, eff: '제작력 5주에 +4', risk: '퇴근 뒤 남의 영상을 분석하는 밤이 늘어납니다' },
    { id: 'twice', name: '주 2회 올리기', icon: 'focus', cost: 1.5, from: 1,
      gain: { skill: 0.2 }, mod: { rate: { shoot: 1.3, edit: 1.3 } }, eff: '촬영·편집 일이 30% 늘어남',
      risk: '쉬는 저녁이 없어집니다' },
    { id: 'rest', name: '쉼', icon: 'rest', cost: -1.8, from: 1, rest: true,
      gain: { skill: -0.1 }, eff: '체력 주마다 +2', risk: '만드는 속도가 늦어집니다' },
    { id: 'host', name: '진행 연습', icon: 'kid', cost: 1.2, from: 2,
      gain: { chara: 0.18 }, eff: '캐릭터 6주에 +1', risk: '내 목소리를 녹음해 듣는 일이 괴롭습니다' },
    { id: 'shortsDay', name: '쇼츠 꾸준히', icon: 'phone', cost: 1.1, from: 2,
      gain: { chara: 0.1 }, mod: { rate: { shorts: 2 } }, eff: '쇼츠 일이 두 배로 늘어남',
      risk: '쇼츠 시청 시간은 수익 창출 시청 시간에 들지 않습니다' },
    { id: 'explore', name: '다른 분야 맛보기', icon: 'bulb', cost: 1.2, from: 2,
      gain: { skill: 0.1 }, eff: '다른 분야 경험 5주에 +2', risk: '내 분야 영상 준비가 조금 늦어집니다' },
    { id: 'live', name: '라이브 방송', icon: 'bolt', cost: 1.6, from: 3,
      gain: { trust: 0.25, chara: 0.15 }, mod: { rate: { reply: 1.3 } }, eff: '시청자 신뢰 4주에 +1, 게임은 후원 수입',
      risk: '밤늦게까지 방송하고 다음 날 출근합니다' },
    { id: 'meetup', name: '크리에이터 모임', icon: 'team', cost: 1.0, from: 3,
      gain: { net: 0.45 }, eff: '인맥 9주에 +4', risk: '모임 다음 날은 몸이 무겁습니다' }
  ];

  /* ---------- 본업(2년차부터), 채널 운영(3년차부터) ---------- */
  /* mod: 할 일 생김 배율, cost: 할 일 체력 배율, gainMod: 주마다, regen: 주마다 회복 더하기, salMul: 월급 배율, fixedCut: 생활비에서 빠지는 돈 */
  D.JOBS = [
    { id: 'work', name: '다니면서 찍기', salMul: 1,
      warn: '월급은 그대로, 촬영·편집은 밤과 주말에만', regen: -0.2 },
    { id: 'part', name: '주 4일 근무로 줄이기', salMul: 0.8,
      warn: '월급이 20% 줄고 금요일이 촬영 날이 됨', gainMod: { skill: 0.08 }, viewMul: 1.08 },
    { id: 'full', name: '그만두고 전업', salMul: 0, fixedCut: 25,
      warn: '월급이 끊기고 낮 시간을 모두 채널에 씀',
      regen: 0.4, gainMod: { skill: 0.2 }, mod: { shoot: 1.15, edit: 1.15 }, viewMul: 1.15 }
  ];
  D.STYLES = [
    { id: 'focus', name: '한 분야 전문',
      warn: '내 분야 조회가 늘고, 다른 분야 영상은 더 빠짐', viewMul: 1.12, gainMod: { skill: 0.1 } },
    { id: 'mix', name: '여러 분야 섞기',
      warn: '다른 분야가 잘 버티고, 내 분야 조회는 조금 줄어듦', viewMul: 0.95, gainMod: { chara: 0.15 } },
    { id: 'sub', name: '부채널 따로',
      warn: '다른 분야는 0명짜리 부채널에, 편집 일이 늘어남', viewMul: 1, mod: { edit: 1.15 } }
  ];
  D.ASSIGN_META = { job: { from: 2, first: 'work' }, style: { from: 3, first: 'focus' } };

  /* 예고했던 일이 실제로 올 때 (week 는 그해 1~48주) */
  D.WARN_EVENTS = [
    { id: 'work_crunch', when: { job: 'work', week: 14 }, text: '회사 분기 마감이라 한 주 내내 야근입니다. 편집 파일은 열어 보지도 못했습니다.', spawn: ['edit'], fx: { hp: -4 } },
    { id: 'work_dinner', when: { job: 'work', week: 38 }, p: 0.5, text: '연말 회식이 이어져 이번 달 촬영 일정이 밀렸습니다.', spawn: ['shoot'], fx: { hp: -2 }, okText: '회식은 한 번으로 끝났습니다. 촬영 일정은 그대로입니다.' },
    { id: 'part_pay', when: { job: 'part', week: 6 }, text: '주 4일 근무로 바꾸고 첫 월급이 들어왔습니다. 생각보다 많이 줄었습니다.', spawn: ['paper'], fx: { hp: -1 } },
    { id: 'part_call', when: { job: 'part', week: 27 }, p: 0.5, text: '쉬는 금요일에 회사에서 급한 전화가 왔습니다. 촬영을 오후로 미뤘습니다.', spawn: ['shoot'], fx: { hp: -2 }, okText: '금요일에는 회사 전화가 한 번도 오지 않았습니다.' },
    { id: 'full_bill', when: { job: 'full', week: 9 }, text: '퇴사하고 처음으로 건강보험 지역가입자 고지서가 왔습니다. 회사가 내 주던 몫까지 혼자 냅니다.', spawn: ['paper'], fx: { coin: -15 } },
    { id: 'full_alone', when: { job: 'full', week: 30 }, p: 0.6, text: '하루 종일 카메라에만 말하는 날이 이어졌습니다. 사람 목소리를 듣고 싶습니다.', spawn: ['reply'], fx: { hp: -4 }, okText: '동네 공유 작업실에서 다른 유튜버들과 점심을 먹는 날이 생겼습니다.' },
    { id: 'focus_same', when: { style: 'focus', week: 30 }, p: 0.5, text: '같은 형식이 이어진다는 댓글이 늘었습니다. 새 코너를 하나 넣어 봅니다.', spawn: ['plan'], fx: { hp: -2 }, okText: '같은 형식을 기다린다는 댓글이 더 많았습니다.' },
    { id: 'mix_lost', when: { style: 'mix', week: 20 }, p: 0.5, text: '무슨 채널인지 모르겠다는 댓글에 좋아요가 스무 개 붙었습니다.', spawn: ['reply'], fx: { trust: -2 }, okText: '어떤 주제든 진행자 보러 온다는 댓글이 달렸습니다.' },
    { id: 'sub_twice', when: { style: 'sub', week: 16 }, text: '두 채널의 업로드 요일이 겹쳐 한 주에 편집이 두 개 몰렸습니다.', spawn: ['edit'], fx: { hp: -3 } }
  ];

  /* ---------- 노하우 ---------- */
  D.KNOWHOW = [
    { id: 'shotlist', name: '촬영 순서표', icon: 'note', text: '촬영에 드는 체력이 30% 줄어듭니다.', mod: { cost: { shoot: 0.7 } } },
    { id: 'template', name: '편집 틀', icon: 'wrench', text: '편집에 드는 체력이 30% 줄어듭니다.', mod: { cost: { edit: 0.7 } } },
    { id: 'thumbrule', name: '썸네일 글자 네 개', icon: 'star', text: '썸네일·제목 마감이 1주 늘어납니다.', mod: { dueTask: { thumb: 1 } } },
    { id: 'pinfaq', name: '고정 댓글 질문 모음', icon: 'heart', text: '댓글·커뮤니티 일이 25% 덜 생깁니다.', mod: { rate: { reply: 0.75 } } },
    { id: 'batch', name: '하루 몰아 찍기', icon: 'focus', text: '촬영 일이 20% 덜 생깁니다.', mod: { rate: { shoot: 0.8 } } },
    { id: 'paperday', name: '서류는 월말에', icon: 'check', text: '협찬·정산에 드는 체력이 30% 줄어듭니다.', mod: { cost: { paper: 0.7 } } },
    { id: 'opening', name: '첫 30초 다듬기', icon: 'bulb', text: '시청자 신뢰가 5주에 1씩 올라갑니다.', mod: { gain: { trust: 0.2 } } },
    { id: 'voice', name: '내 말투 정리', icon: 'kid', text: '캐릭터가 5주에 1씩 올라갑니다.', mod: { gain: { chara: 0.2 } } },
    { id: 'restday', name: '쉬는 날 지키기', icon: 'sun', text: '10주에 체력이 3 더 돌아옵니다.', mod: { regen: 0.3 } },
    { id: 'vacfull', name: '휴가는 통째로', icon: 'medal', text: '휴가 주마다 체력이 3 더 돌아옵니다.', mod: { vacRegen: 3 } },
    { id: 'shortsfirst', name: '쇼츠로 미리 보여 주기', icon: 'phone', text: '쇼츠에 드는 체력이 40% 줄어듭니다.', mod: { cost: { shorts: 0.6 } } },
    { id: 'contacts', name: '연락처 정리', icon: 'team', text: '인맥이 5주에 1씩 올라갑니다.', mod: { gain: { net: 0.2 } } }
  ];

  /* 고른 선택이 남기는 지속 효과 */
  D.FLAGS = {
    faceOn: {}, voiceOnly: {}, bgmUse: {}, bgmBuy: {}, subswap: {}, bait: { gain: { trust: -0.05 } }, longFirst: {}, shortsFirst: {},
    struck: {}, strike2: {}, hidden: {}, jobOk: {}, camBuy: {}, camLoan: { gain: { coin: -1.5 } }, bizOK: {}, bizLate: {},
    adOpen: {}, hiddenAd: {}, honest: {}, sweet: {}, paused: {}, apology: {}, taxPro: {}, donHide: {}, donOK: {}, mcnRead: {},
    reused: {}, yppRejected: {}, kit: {}, ownSong: {}, release: {}, coach: {}, droneSecret: {}, droneOK: {}, bigPortion: { gain: { hp: -0.08 } },
    weightCopy: {}, preRelease: {}, gamble: {}, merch: {}, collabWith: {}, filtered: {}, aiOpen: {}, aiHidden: {}
  };

  /* ---------- 올해 목표(판정은 pack) ----------
     kind: res(자원 값) | stage(제작력 단계) | coin(해 끝 통장) | good(올해 제대로 마친 일 수) | cnt(기록 값) | ypp(수익 창출) | yv(올해 올린 영상) */
  D.GOALS = {
    y1: { text: '영상 4편 올리기', kind: 'yv', target: 4 },
    y2: { text: '구독자 400명', kind: 'cnt', id: 'subs', target: 400 },
    y3: { text: '수익 창출 승인', kind: 'ypp', target: 1 },
    y4: { text: '구독자 3,000명', kind: 'cnt', id: 'subs', target: 3000 },
    y5: { text: '시청자 신뢰 70', kind: 'res', id: 'trust', target: 70 },
    y6: { text: '구독자 1만 명', kind: 'cnt', id: 'subs', target: 10000 },
    y8: { text: '캐릭터 60', kind: 'res', id: 'chara', target: 60 },
    y10: { text: '올해 영상 10편', kind: 'yv', target: 10 },
    y12: { text: '시청자 신뢰 74', kind: 'res', id: 'trust', target: 74 }
  };
  /* v28 새 판의 올해 목표(옛 저장본은 위 GOALS 그대로). 고른 창이 움직이는 수치로만 정한다.
     subs 목표는 분야마다 크기가 달라 GOAL_K[분야] = [1~2년차 배율, 4년차부터 배율]을 곱한다.
     8년차는 6년차에 고른 길에 따라 목표가 달라진다. */
  D.GOALS2 = {
    y1: { kind: 'cnt', id: 'subs', target: 400, round: 50 },
    y2: { kind: 'cnt', id: 'subs', target: 1200, round: 100 },
    y3: { text: '수익 창출 승인', kind: 'ypp', target: 1 },
    y4: { text: '시청자 신뢰 62', kind: 'res', id: 'trust', target: 62 },
    y5: { text: '인맥 62', kind: 'res', id: 'net', target: 62 },
    y6: { kind: 'cnt', id: 'subs', target: 11000, round: 500 },
    y8: { solo: { text: '시청자 신뢰 69', kind: 'res', id: 'trust', target: 69 },
      team: { text: '올해 영상 6편', kind: 'yv', target: 6 },
      mcn: { kind: 'cnt', id: 'subs', target: 25000, round: 1000 } },
    y10: { kind: 'cnt', id: 'subs', target: 36000, round: 1000 },
    y12: { text: '시청자 신뢰 72', kind: 'res', id: 'trust', target: 72 }
  };
  /* v28: 시청자 신뢰 기본값(오래 두면 돌아가는 값, 처음 60)이 바뀔 때 */
  D.TSHIFT = { noteDown: '신뢰 기본값 −2', noteUp: '신뢰 기본값 +2',
    down: '구독자 수를 앞세운 선택이 쌓여 시청자 신뢰의 기본값이 {v}{으로} 내려갔습니다.', up: '구독자를 내주고 시청자를 챙긴 선택으로 시청자 신뢰의 기본값이 {v}{으로} 올라갔습니다.', base: '기본값 {v}' };
  /* v36: 요리·먹방·노래는 서툰 사람 목표 수(4 안팎)와 정책 차(3 이상)를 함께 맞추려 분야마다 목표를 따로 둠. GOAL_K 보다 앞섬 */
  D.GOAL_F = {
    cook: { y1: 350, y2: 1100, y4: 57, y5: 70, y6: 10000, y8: 63, y10: 34000, y12: 62 },
    mukbang: { y1: 250, y2: 900, y4: 57, y5: 62, y6: 9000, y8: 64, y10: 23000, y12: 72 },
    sing: { y1: 300, y2: 900, y4: 55, y5: 68, y6: 11000, y8: 65, y10: 32000, y12: 60 }
  };
  D.GOAL_K = { travel: [0.8, 1], cook: [0.75, 0.9], mukbang: [0.65, 0.72], sing: [0.7, 0.9], fitness: [0.8, 0.85], game: [0.6, 0.6] }; // v36: 1~2년차 배율을 낮춤(서툰 사람 목표 수). 게임은 뒤 해 구독자도 낮춤(정책 차 4 이상이라 여유)
  /* 해 끝 화면 목표 줄 아래 한 줄: {m} 수치 이름, {n} 고른 창이 움직인 몫, {t} 가장 크게 움직인 창, {d} 그 몫, {gap} 모자란 몫 */
  D.GOAL_WHY = {
    names: { subs: '구독자', trust: '시청자 신뢰', net: '인맥', yv: '영상' },
    ok: '고른 창으로 {m} {n}', okTop: '고른 창으로 {m} {n} · 가장 큰 것 「{t}」 {d}', okNone: '고른 창과 상관없이 일로 채웠습니다',
    fail: '모자란 {m} {gap}', failSome: '모자란 {m} {gap} · 고른 창으로 {n}', failTop: '모자란 {m} {gap} · 고른 창으로 {n}, 가장 큰 것 「{t}」 {d}'
  };

  /* ---------- 딜레마 ---------- */
  /* fx: 바로 적용, out: 확률 갈래 [{p, fx, news, flag, delay}], note: 미리보기 끝에 붙는 한 줄, cond: 앞 선택이 남긴 flag·분야로 나오는 것 */
  function F(id) { return function (S) { return S.field === id; }; }
  function FL(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  D.DILEMMAS = [
    /* ---- 공통 1년차 ---- */
    { id: 'firstFace', year: 1, week: 10, tag: '얼굴',
      title: '얼굴을 보일까',
      text: '다음 영상 촬영을 앞두고 있습니다. 회사 사람이 알아볼까 봐 지금까지 영상에 얼굴은 나오지 않았습니다.',
      choices: [
        { label: '얼굴을 보인다', fx: { chara: 4, trust: 1, hp: -2 }, flag: 'faceOn', note: '회사에서 알아볼 수 있음' },
        { label: '목소리만 낸다', fx: { chara: 2 }, flag: 'voiceOnly' },
        { label: '지금처럼 얼굴 없이 찍는다', fx: { hp: 1 } }
      ] },
    { id: 'bgm', year: 1, week: 20, tag: '저작권', cond: function (S) { return S.field !== 'sing'; },
      title: '배경에 깔 노래',
      text: '영상에 어울리는 노래가 있습니다. 요즘 인기 가수의 곡입니다. 다른 채널들도 쓰는 것 같습니다.',
      choices: [
        { label: '그 노래를 깐다', fx: { chara: 1 }, flag: 'bgmUse', note: '권리자가 삭제를 요청하면 저작권 경고', out: [{ p: 0.3, fx: { trust: -2 }, news: '이 노래를 허락받고 쓴 것이냐는 댓글이 위에 올라왔습니다.' }, { p: 0.7, fx: {} }] },
        { label: '무료 음원을 쓴다', fx: { hp: -1 } },
        { label: '음원 사용권을 산다', fx: { coin: -8, trust: 1 }, flag: 'bgmBuy' }
      ] },
    { id: 'subswap', year: 1, week: 30, tag: '구독자',
      title: '맞구독 하자는 쪽지',
      text: '구독자 200명대 채널 운영자들이 서로 구독해 주자는 단체방에 초대했습니다. 들어가면 하루에 수십 명이 는다고 합니다.',
      choices: [
        { label: '들어간다', fx: { subs: 150, trust: -3 }, flag: 'subswap', note: '보지 않는 구독자라 시청 시간은 늘지 않음' },
        { label: '정중히 나간다', fx: {} , out: [{ p: 1, fx: { chara: 1 }, news: '단체방을 나와 다음 영상 대본을 썼습니다.' }] },
        { label: '방 사람들과 합방을 제안한다', fx: { hp: -3, net: 4 },
          out: [{ p: 0.5, fx: { subs: 40, chara: 1 }, news: '한 채널과 같이 찍은 영상이 두 채널에 다 올라갔습니다.' }, { p: 0.5, fx: {}, news: '답한 사람이 없었습니다.' }] }
      ] },
    /* ---- 공통 2년차 ---- */
    { id: 'thumbBait', year: 2, week: 8, tag: '썸네일',
      title: '과장한 썸네일',
      text: '조회수가 잘 나오는 채널들은 썸네일에 놀란 얼굴과 빨간 화살표를 씁니다. 내용에는 그런 장면이 없습니다.',
      choices: [
        { label: '똑같이 크게 만든다', fx: { subs: 60, trust: -5 }, flag: 'bait', note: '조회는 늘고 낚였다는 댓글도 늘어남' },
        { label: '실제 장면으로 만든다', fx: { hp: -2, trust: 2 } },
        { label: '두 가지를 나눠 시험한다', fx: { hp: -3, skill: 1 },
          out: [{ p: 0.6, fx: { subs: 30, trust: 1 }, news: '실제 장면 썸네일이 오래 볼수록 더 많이 눌렸습니다.' }, { p: 0.4, fx: { subs: 40, trust: -2 }, news: '과장한 쪽만 눌렸습니다.' }] }
      ] },
    { id: 'shortsLong', year: 2, week: 18, tag: '쇼츠',
      title: '쇼츠로 갈까, 긴 영상으로 갈까',
      text: '쇼츠 하나가 하루에 2만 회 보였습니다. 그런데 쇼츠 시청 시간은 수익 창출 기준 4,000시간에 들어가지 않습니다.',
      choices: [
        { label: '쇼츠를 늘린다', fx: { subs: 120, skill: 0.5, trust: -2 }, flag: 'shortsFirst', note: '시청 시간은 늘지 않고 짧은 영상만 보는 구독자가 늘어남' },
        { label: '긴 영상에 집중한다', fx: { hp: -3, skill: 1.5, trust: 1 }, flag: 'longFirst', note: '새 구독자는 천천히 늚' },
        { label: '쇼츠로 긴 영상을 알린다', fx: { hp: -3, subs: 70, chara: 1 } }
      ] },
    { id: 'hateCmt', year: 2, week: 28, tag: '댓글',
      title: '반복해서 다는 악플',
      text: '같은 계정이 영상마다 외모를 깎아내리는 댓글을 씁니다. 다른 시청자들이 거기에 답하며 싸움이 커집니다.',
      choices: [
        { label: '삭제하고 계정을 차단한다', fx: { hp: -1, trust: 2 } },
        { label: '답글로 직접 대응한다', fx: { hp: -5, chara: 2 },
          out: [{ p: 0.5, fx: { trust: 2 }, news: '차분한 답글에 응원 댓글이 이어졌습니다.' }, { p: 0.5, fx: { trust: -3, hp: -3 }, news: '답글을 캡처한 글이 다른 곳에 퍼졌습니다.' }] },
        { label: '못 본 척 둔다', fx: { hp: -3, trust: -2 } }
      ] },
    { id: 'strike', year: 2, week: 40, tag: '저작권', real: '저작권 경고 정책', cond: FL('bgmUse'),
      title: '저작권 경고 1회',
      text: '작년 영상에 쓴 음원의 권리자가 삭제를 요청했습니다. 영상이 내려가고 채널에 저작권 경고 1회가 붙었습니다. 경고가 남아 있으면 수익 창출을 신청할 수 없습니다.',
      choices: [
        { label: '저작권 학교를 듣는다', fx: { hp: -4, skill: 0.5 }, note: '90일 뒤 경고가 사라짐, 다른 영상의 같은 음원은 그대로' },
        { label: '반론 통지를 낸다', fx: { hp: -4 }, flag: 'strike2',
          out: [{ p: 0.3, fx: { trust: 1 }, news: '반론이 받아들여져 경고가 풀렸습니다.' }, { p: 0.7, fx: { trust: -3, subs: -40 }, news: '반론이 받아들여지지 않았고, 다른 영상 하나에도 삭제 요청이 왔습니다.' }] },
        { label: '그 음원을 쓴 영상을 모두 내린다', fx: { subs: -30, hp: -1, trust: 2 }, note: '같은 음원으로 경고가 더 붙을 일은 없어짐' }
      ] },
    /* ---- 공통 3년차 ---- */
    { id: 'bossKnows', year: 3, week: 10, tag: '본업', cond: function (S) { return (S.assign || {}).job !== 'full'; },
      title: '회사에서 채널을 알았습니다',
      text: '옆 팀 대리가 점심시간에 내 영상을 틀었습니다. 회사 취업 규칙에는 다른 일로 돈을 벌면 미리 알리라고 적혀 있습니다.',
      choices: [
        { label: '겸업 신고서를 낸다', fx: { hp: -2 }, flag: 'jobOk', note: '수입이 생기면 알리기로 함' },
        { label: '모른 척 넘긴다', fx: {}, flag: 'hidden',
          out: [{ p: 0.6, fx: {}, news: '아무도 더 묻지 않았습니다.' }, { p: 0.4, delay: 20, fx: { hp: -5, trust: -1 }, news: '인사팀에서 겸업 여부를 묻는 메일이 왔습니다.' }] },
        { label: '채널을 쉰다고 말한다', fx: { chara: -2, hp: 2 } }
      ] },
    { id: 'equipLoan', year: 3, week: 22, tag: '장비',
      title: '카메라를 살까',
      text: '휴대폰으로 찍은 화면이 어두운 곳에서 뭉개집니다. 카메라 몸체와 렌즈를 사면 300만 원입니다.',
      choices: [
        { label: '12개월 할부로 산다', fx: { skill: 2, coin: -6 }, flag: 'camLoan', note: '이번 달부터 달마다 통장 −6만 원(1년)' },
        { label: '중고로 산다', fx: { coin: -120, skill: 1.5 }, flag: 'camBuy' },
        { label: '휴대폰과 조명으로 버틴다', fx: { hp: -2, skill: 0.5 } }
      ] },
    { id: 'bizReg', year: 3, week: 34, tag: '세금', real: '1인 미디어 창작자 사업자등록',
      title: '사업자등록',
      text: '채널에서 돈이 들어오면 세무서에 1인 미디어 창작자로 등록해야 합니다. 등록하면 해마다 신고할 것이 생깁니다.',
      choices: [
        { label: '지금 등록한다', fx: { hp: -2 }, flag: 'bizOK', note: '편집자를 쓰기 전에는 면세사업자' },
        { label: '수입이 더 커지면 한다', fx: { hp: 1 }, flag: 'bizLate', note: '5월 신고 때 한꺼번에 챙겨야 함', out: [{ p: 0.6, delay: 10, fx: { hp: -6 }, news: '5월 신고를 앞두고 한 해 치 수입 자료를 한꺼번에 모으느라 며칠을 썼습니다.' }, { p: 0.4, fx: {} }] },
        { label: '세무서 상담 창구에서 먼저 물어본다', fx: { hp: -1, coin: -10 },
          out: [{ p: 0.7, fx: {}, flag: 'bizOK', news: '상담에서 지금 등록해야 할 때와 미뤄도 되는 때를 들었고 바로 등록했습니다.' }, { p: 0.3, fx: {}, flag: 'bizLate', news: '아직 수입이 적어 더 커지면 등록하라는 답을 들었습니다.' }] }
      ] },
    /* ---- 공통 4년차 ---- */
    { id: 'sponsorMark', year: 4, week: 10, tag: '광고 표시', real: '추천·보증 심사지침',
      title: '첫 협찬, 광고 표시',
      text: '첫 유료 협찬이 들어왔습니다. 업체 담당자가 광고 표시는 더보기 안쪽에 작게 해 달라고 합니다. 앞에 크게 쓰면 사람들이 넘긴다고 합니다.',
      choices: [
        { label: '영상 첫머리와 제목에 표시한다', fx: { coin: 40, trust: 2 }, flag: 'adOpen' },
        { label: '더보기에만 적는다', fx: { coin: 60 }, flag: 'hiddenAd', note: '광고 표시 지침에 어긋남' },
        { label: '협찬을 받지 않는다', fx: { trust: 1, chara: 1 }, flag: 'noSpon' }
      ] },
    { id: 'sponsorBad', year: 4, week: 26, tag: '협찬', cond: function (S) { return !S.flags.noSpon; },
      title: '써 보니 별로인 협찬 제품',
      text: '협찬받은 제품을 2주 써 봤습니다. 장점도 있지만 단점이 분명합니다. 담당자는 다음 달 협찬도 이야기하고 있습니다.',
      choices: [
        { label: '단점까지 말한다', fx: { trust: 4, coin: -30 }, flag: 'honest', note: '다음 협찬은 끊김' },
        { label: '좋은 점만 말한다', fx: { coin: 40, trust: -4 }, flag: 'sweet' },
        { label: '영상을 내지 않고 돌려준다', fx: { hp: -2, net: -2, trust: 1 } }
      ] },
    { id: 'burnout', year: 99, week: 1, tag: '번아웃',
      title: '카메라를 켜기 싫은 저녁',
      text: '요즘은 카메라 앞에 앉아도 촬영 버튼을 누르기가 싫습니다. 이번 주 촬영도 미뤘습니다. 6개월 넘게 아무것도 올리지 않으면 수익 창출이 멈출 수 있다는 안내를 읽었습니다.',
      choices: [
        { label: '쉬는 공지를 올리고 한 달 쉰다', fx: { hp: 14, subs: -80, trust: 1 }, flag: 'paused' },
        { label: '짧은 영상으로 간격만 지킨다', fx: { hp: 4, trust: -1 } },
        { label: '그대로 밀어붙인다', fx: { hp: -6, skill: 1 } }
      ] },
    /* ---- 공통 5년차 ---- */
    { id: 'backAd', year: 5, week: 6, tag: '뒷광고', cond: FL('hiddenAd'),
      title: '광고 표시가 없었다는 지적',
      text: '작년 협찬 영상에 광고 표시가 제대로 없었다는 글이 커뮤니티에 올라왔습니다. 댓글이 수백 개 달렸습니다.',
      choices: [
        { label: '사과 영상을 올리고 표시를 고친다', fx: { hp: -6, trust: -3, subs: -200 }, flag: 'apology' },
        { label: '표시만 조용히 고친다', fx: { hp: -2, trust: -6, subs: -300 } },
        { label: '아무 말도 하지 않는다', fx: { trust: -10, subs: -600 }, note: '둘 다 잃음: 구독자와 신뢰' }
      ] },
    { id: 'taxMay', year: 5, week: 11, tag: '세금', real: '종합소득세 신고', cond: function (S) { return !!S.ypp || (S.incSum || 0) > 0; },
      title: '5월 종합소득세',
      text: '작년 광고 수익과 협찬비를 월급과 합쳐 신고해야 합니다. 해외에서 들어온 광고 수익 내역도 챙겨야 합니다.',
      choices: [
        { label: '세무사에게 맡긴다', fx: { coin: -35, hp: 2 }, flag: 'taxPro' },
        { label: '주말에 직접 한다', fx: { hp: -6, skill: 0.5 } },
        { label: '마감 날 몰아서 한다', fx: { hp: -3 },
          out: [{ p: 0.5, fx: {}, news: '마감 두 시간 전에 신고를 마쳤습니다.' }, { p: 0.5, fx: { coin: -25 }, news: '빠진 소득이 있어 수정 신고와 가산세를 냈습니다.' }] }
      ] },
    { id: 'donation', year: 5, week: 26, tag: '세금', cond: function (S) { return !!S.liveUsed; },
      title: '라이브 후원금',
      text: '라이브 방송에서 받은 후원금이 생각보다 많이 쌓였습니다. 후원금도 사업 수입에 들어가는지 헷갈립니다.',
      choices: [
        { label: '수입에 넣어 신고한다', fx: { hp: -2, trust: 1 }, flag: 'donOK', note: '라이브에서 후원금 신고 이야기를 꺼낼 수 있음' },
        { label: '용돈처럼 따로 둔다', fx: { coin: 30 }, flag: 'donHide', note: '세무서가 나중에 물을 수 있음', out: [{ p: 0.4, fx: { trust: -3 }, news: '후원금은 신고하느냐는 댓글이 라이브 다시보기에 달렸습니다.' }, { p: 0.6, fx: {} }] },
        { label: '세무사에게 후원금 처리를 물어본다', fx: { hp: -1, coin: -10, skill: 1 }, flag: 'donOK', note: '후원금을 수입에 넣어 함께 신고, 다른 수입 정리법도 배움' }
      ] },
    { id: 'mcnMeet', year: 5, week: 38, tag: 'MCN',
      title: 'MCN 담당자와의 미팅',
      text: '한울 크리에이터스 {p:agency}가 계약서 초안을 보냈습니다. 마지막 장에 계약이 자동으로 2년씩 늘어난다는 줄이 있습니다.',
      choices: [
        { label: '변호사 상담을 받는다', fx: { coin: -20 }, flag: 'mcnRead', note: '갈림길에서 계약 조건이 나아짐' },
        { label: '조항을 직접 묻는다', fx: { hp: -2, net: 2 },
          out: [{ p: 0.5, fx: {}, flag: 'mcnRead', news: '자동 갱신 대신 1년마다 다시 정하기로 고쳐 주었습니다.' }, { p: 0.5, fx: {}, news: '표준 조항이라 바꿀 수 없다는 답이 왔습니다.' }] },
        { label: '아직 생각이 없다고 한다', fx: { hp: 1 } }
      ] },
    /* ---- 공통 6년차 ---- */
    { id: 'algoDrop', year: 6, week: 16, tag: '알고리즘',
      title: '석 달째 줄어드는 조회수',
      text: '새 영상 조회수가 석 달째 줄고 있습니다. 같은 형식을 이어 갈지, 형식을 바꿀지 정해야 합니다.',
      choices: [
        { label: '같은 형식으로 간다', fx: { hp: -2 },
          out: [{ p: 0.5, fx: { trust: 2 }, news: '오래 본 시청자들의 시청 시간이 다시 늘었습니다.' }, { p: 0.5, fx: { subs: -200 }, news: '조회수가 한 달 더 줄었습니다.' }] },
        { label: '새 형식을 시험한다', fx: { hp: -5, skill: 2, chara: 2 },
          out: [{ p: 0.5, fx: { subs: 400 }, news: '새 형식 영상이 처음 보는 시청자에게 추천되었습니다.' }, { p: 0.5, fx: { subs: -150, trust: -1 }, news: '예전 형식이 좋았다는 댓글이 많았습니다.' }] },
        { label: '분석 화면을 붙잡고 원인을 찾는다', fx: { hp: -4, skill: 3 } }
      ] },
    /* ---- 공통 8년차 ---- */
    { id: 'oldClip', year: 8, week: 12, tag: '옛 영상',
      title: '4년 전 영상의 한 장면',
      text: '4년 전 영상에서 내가 한 농담 한 장면이 잘려 돌아다닙니다. 지금 들으면 불편한 말이 맞습니다.',
      choices: [
        { label: '사과 글을 올린다', fx: { hp: -4, trust: 2, subs: -150 } },
        { label: '그 영상을 비공개로 돌린다', fx: { hp: -1, trust: -2 } },
        { label: '오래전 일이라며 넘긴다', fx: { trust: -6, subs: -400 } }
      ] },
    { id: 'aiAd', year: 8, week: 30, tag: 'AI', real: '가상 인물 광고 표시',
      title: 'AI로 만든 사람 얼굴',
      text: '광고 영상에 AI로 만든 가상 인물을 쓰자는 제안이 왔습니다. 가상 인물을 쓴 광고는 그렇다고 표시해야 합니다.',
      choices: [
        { label: '가상 인물이라고 밝히고 쓴다', fx: { coin: 50, trust: 1 }, flag: 'aiOpen' },
        { label: '밝히지 않고 쓴다', fx: { coin: 70 }, flag: 'aiHidden',
          out: [{ p: 0.6, fx: {}, news: '아무도 묻지 않았습니다.' }, { p: 0.4, delay: 12, fx: { trust: -8, subs: -300 }, news: '광고 속 사람이 AI라는 지적이 퍼졌습니다.' }] },
        { label: '내가 직접 출연한다', fx: { hp: -4, coin: 40, chara: 2 } }
      ] },
    { id: 'taxAudit', year: 8, week: 40, tag: '세금', cond: FL('donHide'),
      title: '세무서의 안내문',
      text: '3년 전 신고에서 빠진 후원금 수입을 확인하라는 안내문이 왔습니다.',
      choices: [
        { label: '바로 수정 신고를 한다', fx: { coin: -60, hp: -3 } },
        { label: '세무사와 소명 자료를 낸다', fx: { coin: -80, hp: -1 },
          out: [{ p: 0.5, fx: { coin: 30 }, news: '일부는 다른 해 수입으로 인정되어 가산세가 줄었습니다.' }, { p: 0.5, fx: {}, news: '안내문에 적힌 금액을 그대로 냈습니다.' }] },
        { label: '기한 연장을 요청하고 후원 내역을 모은다', fx: { coin: -60, hp: -4 },
          out: [{ p: 0.6, fx: { coin: 25 }, news: '모아 둔 후원 내역으로 일부가 다른 해 수입으로 인정되어 가산세가 줄었습니다.' }, { p: 0.4, fx: { hp: -2 }, news: '내역이 모자라 안내문에 적힌 금액을 그대로 냈습니다.' }] }
      ] },
    /* ---- 공통 10·12년차 ---- */
    { id: 'merch', year: 10, week: 18, tag: '굿즈',
      title: '굿즈를 만들까',
      text: '채널 이름을 넣은 티셔츠를 만들자는 업체 연락이 왔습니다. 300장 이상 먼저 찍어야 합니다.',
      choices: [
        { label: '300장 먼저 찍는다', fx: { coin: -150 }, flag: 'merch',
          out: [{ p: 0.5, fx: { coin: 260, chara: 2 }, news: '사흘 만에 다 팔렸습니다.' }, { p: 0.5, fx: { coin: 90 }, news: '절반이 창고에 남았습니다.' }] },
        { label: '주문받은 만큼만 만든다', fx: { hp: -3, coin: 70 } },
        { label: '만들지 않는다', fx: { hp: 1 } }
      ] },
    { id: 'lastSeason', year: 12, week: 20, tag: '채널',
      title: '12년 된 채널',
      text: '처음부터 본 시청자도 있고 지난달에 온 시청자도 있습니다. 앞으로 어떤 영상에 시간을 쓸지 정합니다.',
      choices: [
        { label: '처음 하던 형식으로 돌아간다', fx: { trust: 4, hp: -2 } },
        { label: '새 시청자에게 맞춘다', fx: { subs: 500, trust: -2, hp: -3 } },
        { label: '올리는 간격을 늘리고 쉰다', fx: { hp: 10, subs: -300 } }
      ] },
    /* ---- 조건이 되면 pack 이 부르는 것 ---- */
    { id: 'bossTalk', year: 99, week: 1, tag: '본업',
      title: '과장 면담',
      text: '올해만 두 번 병가를 냈습니다. {p:manager}이 회의실로 불러 요즘 무슨 일이 있느냐고 묻습니다. 다음 분기 평가가 곧 있습니다.',
      choices: [
        { label: '무급 휴가를 내고 쉰다', fx: { coin: -50, hp: 10 } },
        { label: '촬영을 줄이겠다고 말한다', fx: { hp: 6, skill: -1, subs: -60 } },
        { label: '괜찮다고 하고 버틴다', out: [{ p: 0.5, fx: { hp: -6, coin: -40 }, news: '분기 평가가 깎여 성과급이 줄었습니다.' }, { p: 0.5, fx: { hp: -3 }, news: '과장님이 더 묻지 않았습니다.' }] }
      ] },
    { id: 'yppReject', year: 99, week: 1, tag: '수익 창출', real: '파트너 프로그램 재검토',
      title: '수익 창출 거절',
      text: '심사 결과 수익 창출이 거절되었습니다. 다른 사람 영상을 그대로 가져다 쓴 영상이 많다는 이유입니다. 21일 안에 이의를 제기하거나 30일 뒤 다시 신청할 수 있습니다.',
      choices: [
        { label: '21일 안에 이의를 제기한다', fx: { hp: -3 },
          out: [{ p: 0.3, fx: {}, news: '이의가 받아들여졌습니다.' }, { p: 0.7, fx: { hp: -2 }, news: '이의가 받아들여지지 않았습니다. 영상을 정리하고 다시 신청해야 합니다.' }] },
        { label: '문제 영상을 정리하고 다시 신청한다', fx: { hp: -5, subs: -100, trust: 2 } },
        { label: '어느 영상이 문제인지 먼저 묻는다', fx: { hp: -3 },
          out: [{ p: 0.6, fx: { subs: -50, trust: 1 }, news: '문제가 된 영상 목록을 받아 그 영상만 정리하고 다시 신청했습니다.' }, { p: 0.4, fx: { hp: -2 }, news: '목록은 받지 못했고 일반 안내만 왔습니다. 영상을 직접 살펴 정리해야 합니다.' }] }
      ] },
    { id: 'collabScandal', year: 99, week: 1, tag: '합방',
      title: '합방했던 채널의 논란',
      text: '몇 달 전 같이 영상을 찍은 채널 운영자가 거짓 후기 광고로 논란이 되었습니다. 내 채널에도 그 영상을 왜 그대로 두느냐는 댓글이 달립니다.',
      choices: [
        { label: '합방 영상을 내리고 입장을 쓴다', fx: { hp: -3, subs: -100, trust: 1 } },
        { label: '합방 영상만 조용히 내린다', fx: { hp: -1, subs: -150, trust: -2 } },
        { label: '그대로 둔다', fx: { trust: -6, subs: -300 } }
      ] },

    /* ---- 여행 ---- */
    { id: 'tr_drone', year: 1, week: 15, tag: '드론', real: '드론 비행·촬영 허가', cond: F('travel'),
      title: '허가가 필요한 하늘',
      text: '바다 위 섬을 드론으로 찍으면 영상 첫 장면이 완성됩니다. 이곳은 비행승인과 항공촬영 허가가 필요하고, 촬영 4일 전에 신청해야 합니다.',
      choices: [
        { label: '허가를 신청하고 일정을 미룬다', fx: { coin: -15, hp: -2, skill: 1 }, flag: 'droneOK' },
        { label: '몰래 날린다', fx: { subs: 120 }, flag: 'droneSecret',
          out: [{ p: 0.55, fx: {}, news: '아무 연락도 오지 않았습니다.' }, { p: 0.45, delay: 6, fx: { coin: -100, subs: -150, trust: -5 }, news: '무허가 비행 신고가 들어와 벌금을 내고 영상도 내렸습니다.' }], note: '걸리면 장면도 돈도 잃음' },
        { label: '드론 없이 땅에서 찍는다', fx: { hp: -1 } }
      ] },
    { id: 'tr_sponsor', year: 3, week: 16, tag: '협찬', cond: F('travel'),
      title: '숙소가 내 준다는 여행',
      text: '리조트에서 2박 숙박을 줄 테니 소개 영상을 만들어 달라고 합니다. 자비로 가면 경비 60만 원이 듭니다.',
      choices: [
        { label: '협찬받고 광고 표시를 단다', fx: { coin: 40, trust: -1 }, note: '광고 영상은 조회가 조금 덜 나옴' },
        { label: '자비로 간다', fx: { coin: -40, trust: 3 } },
        { label: '숙소 없이 당일로 다녀온다', fx: { hp: -4, coin: -10 } }
      ] },
    { id: 'tr_place', year: 4, week: 32, tag: '여행지', cond: F('travel'),
      title: '또 같은 도시',
      text: '오사카 영상이 다른 도시보다 세 배 잘 나옵니다. 이번 달에도 오사카에 갈지, 아무도 안 찍은 소도시에 갈지 고민입니다.',
      choices: [
        { label: '또 오사카에 간다', fx: { subs: 300, chara: -2 } },
        { label: '처음 가는 소도시에 간다', fx: { coin: -20, hp: -3 },
          out: [{ p: 0.4, fx: { subs: 500, chara: 3 }, news: '그 도시 이름으로 찾는 사람에게 내 영상이 맨 위에 나왔습니다.' }, { p: 0.6, fx: { subs: 40, chara: 2 }, news: '조회는 적었지만 끝까지 본 사람 비율이 높았습니다.' }] },
        { label: '구독자에게 어디 갈지 묻는다', fx: { hp: -2, coin: -10 },
          out: [{ p: 0.6, fx: { subs: 250, chara: 1 }, news: '댓글에서 가장 많이 나온 소도시에 가서 찍었고 그 도시 이름이 영상 제목이 되었습니다.' }, { p: 0.4, fx: { subs: 60 }, news: '의견이 갈려 결국 가 본 적 있는 도시를 한 번 더 찍었습니다.' }] }
      ] },
    { id: 'tr_cancel', year: 8, week: 22, tag: '사고', cond: F('travel'),
      title: '결항된 비행기',
      text: '촬영 둘째 날 태풍으로 돌아오는 비행기가 결항되었습니다. 숙박을 사흘 늘리면 추가 경비 80만 원이 듭니다.',
      choices: [
        { label: '사흘 더 머물며 찍는다', fx: { coin: -80, hp: -4 },
          out: [{ p: 0.6, fx: { subs: 400, chara: 2 }, news: '발이 묶인 사흘을 찍은 영상이 이번 여행에서 가장 많이 보였습니다.' }, { p: 0.4, fx: { subs: 60 }, news: '비가 그치지 않아 숙소 창밖만 찍었습니다.' }] },
        { label: '배편으로 바로 돌아온다', fx: { coin: -30, hp: -6 } },
        { label: '하루만 더 머물고 일정을 줄인다', fx: { coin: -35, hp: -4 },
          out: [{ p: 0.6, fx: { subs: 150 }, news: '공항 대기와 하루 촬영을 묶어 올린 영상이 꾸준히 보였습니다.' }, { p: 0.4, fx: { subs: 20 }, news: '하루 만에 찍은 분량이 적어 영상 한 편을 채우지 못했습니다.' }] }
      ] },

    /* ---- 노래 1년차(배경 노래 대신) ---- */
    { id: 'sg_mr', year: 1, week: 20, tag: '저작권', cond: F('sing'),
      title: '어디서 받은 반주',
      text: '부르고 싶은 곡의 반주 파일을 누군가 올려 둔 게시판에서 받았습니다. 누가 만든 반주인지는 적혀 있지 않습니다.',
      choices: [
        { label: '그 반주로 부른다', fx: { subs: 30 }, flag: 'bgmUse', note: '권리자가 삭제를 요청하면 다음 해 저작권 경고' },
        { label: '사용 허락을 받은 반주를 산다', fx: { coin: -8, trust: 1 }, flag: 'bgmBuy' },
        { label: '기타 하나로 직접 반주한다', fx: { hp: -3, skill: 1.5, chara: 1 } }
      ] },

    /* ---- 요리 ---- */
    { id: 'ck_copy', year: 1, week: 15, tag: '레시피', cond: F('cook'),
      title: '거의 같은 레시피',
      text: '큰 요리 채널이 어제 올린 레시피가 잘 나갑니다. 비슷하게 만들어 오늘 올리면 검색에 같이 걸립니다.',
      choices: [
        { label: '거의 그대로 만들어 올린다', fx: { subs: 150, trust: -4 }, note: '레시피는 보호가 약해도 시청자는 알아봄' },
        { label: '내 방식으로 바꿔 일주일 뒤 올린다', fx: { hp: -4, skill: 1.5, trust: 2 } },
        { label: '그 채널을 밝히고 따라 해 본다', fx: { hp: -2, net: 3, trust: 1 } }
      ] },
    { id: 'ck_taste', year: 4, week: 18, tag: '협찬', cond: F('cook'),
      title: '맛이 없는 협찬 소스',
      text: '협찬받은 소스로 세 가지 요리를 해 봤습니다. 셋 다 짜고 맛이 없습니다. 광고 표시는 이미 넣기로 했습니다.',
      choices: [
        { label: '짜다고 말하고 줄여 쓰는 법을 알려 준다', fx: { trust: 3, coin: 10 } },
        { label: '맛있다고 말한다', fx: { coin: 40, trust: -5 }, flag: 'sweet' },
        { label: '협찬을 돌려준다', fx: { coin: -20, trust: 2 } }
      ] },
    { id: 'ck_reshoot', year: 2, week: 24, tag: '재촬영', cond: F('cook'),
      title: '다시 찍을까',
      text: '갈비찜 완성 장면이 어둡게 찍혔습니다. 다시 찍으려면 재료비 4만 원과 저녁 하나가 더 듭니다.',
      choices: [
        { label: '재료를 다시 사서 찍는다', fx: { coin: -4, hp: -4, trust: 2, skill: 1 } },
        { label: '그대로 올린다', fx: { trust: -2 } },
        { label: '밝기만 손보고 자막으로 사과한다', fx: { hp: -1, chara: 1 } }
      ] },
    { id: 'ck_kit', year: 5, week: 18, tag: '상품', cond: F('cook'),
      title: '밀키트 제안',
      text: '식품 회사가 내 레시피로 밀키트를 만들자고 합니다. 맛 검수와 포장 문구를 내가 봐야 합니다.',
      choices: [
        { label: '맛 검수까지 맡아 낸다', fx: { hp: -6, coin: 30 }, flag: 'kit', note: '달마다 상품 수입' },
        { label: '이름만 빌려준다', fx: { coin: 60, trust: -3 }, flag: 'kit',
          out: [{ p: 0.7, fx: {}, news: '밀키트가 나왔습니다.' }, { p: 0.3, delay: 16, fx: { trust: -6, subs: -200 }, news: '밀키트 맛이 영상과 다르다는 후기가 쌓였습니다.' }] },
        { label: '거절한다', fx: { hp: 1 } }
      ] },

    /* ---- 먹방 ---- */
    { id: 'mk_more', year: 2, week: 24, tag: '양', real: '폭식 콘텐츠 정책', cond: F('mukbang'),
      title: '더 많이 먹어야 나오는 조회',
      text: '라면 다섯 봉지 영상이 평소보다 네 배 많이 보였습니다. 플랫폼은 폭식을 부추기는 영상의 광고를 제한하기 시작했습니다.',
      choices: [
        { label: '양을 더 늘린다', fx: { subs: 400, hp: -6 }, flag: 'bigPortion', note: '몸이 상하고 광고 제한을 받을 수 있음' },
        { label: '평소 양으로 맛 이야기를 늘린다', fx: { hp: -2, chara: 2, trust: 2 } },
        { label: '양 대신 처음 먹는 음식을 찾는다', fx: { coin: -10, chara: 1 },
          out: [{ p: 0.5, fx: { subs: 200 }, news: '처음 먹어 보는 반응이 좋았습니다.' }, { p: 0.5, fx: {}, news: '반응은 보통이었습니다.' }] }
      ] },
    { id: 'mk_health', year: 5, week: 30, tag: '건강', cond: FL('bigPortion'),
      title: '건강검진 결과지',
      text: '건강검진 결과지에 빨간 글씨가 세 줄입니다. 의사는 많이 먹는 촬영을 줄이라고 합니다. 지난달 영상 두 편에는 광고 제한이 걸렸습니다.',
      choices: [
        { label: '한 달 쉬고 촬영 방식을 바꾼다', fx: { hp: 12, subs: -400, coin: -30 } },
        { label: '촬영 횟수만 줄인다', fx: { hp: 5, subs: -150 } },
        { label: '그대로 찍는다', fx: { hp: -10, trust: -3, coin: -40 }, note: '둘 다 잃음: 몸과 광고 수익' }
      ] },
    { id: 'mk_mark', year: 4, week: 20, tag: '뒷광고', real: '추천·보증 심사지침', cond: F('mukbang'),
      title: '협찬 식당의 부탁',
      text: '협찬 식당 사장님이 광고처럼 보이면 손님이 안 믿는다며 "내돈내산"이라고 써 달라고 합니다.',
      choices: [
        { label: '협찬이라고 첫머리에 밝힌다', fx: { coin: 25, trust: 2 } },
        { label: '"내돈내산"이라고 쓴다', fx: { coin: 45 }, flag: 'hiddenAd', note: '광고를 숨긴 표시라 지침에 어긋남' },
        { label: '협찬 없이 그 식당을 사 먹고 찍는다', fx: { coin: -5, trust: 3 } }
      ] },
    { id: 'mk_sound', year: 1, week: 15, tag: '소리', cond: F('mukbang'),
      title: '아랫집의 쪽지',
      text: '밤 촬영 때 의자 끄는 소리가 들린다는 쪽지가 문에 붙었습니다. 먹는 소리를 살리려고 밤에 찍어 왔습니다.',
      choices: [
        { label: '낮에 찍는다', fx: { hp: -3, trust: 1 } },
        { label: '방음 매트를 깐다', fx: { coin: -25, skill: 1 } },
        { label: '사과하고 하던 대로 찍는다', fx: { hp: -2 }, out: [{ p: 0.5, fx: {}, news: '쪽지는 더 오지 않았습니다.' }, { p: 0.5, fx: { hp: -4 }, news: '관리사무소에서 연락이 왔습니다.' }] }
      ] },

    /* ---- 노래 ---- */
    { id: 'sg_cover', year: 2, week: 24, tag: '커버', real: 'Content ID 클레임', cond: F('sing'),
      title: '커버로 갈까, 자작곡으로 갈까',
      text: '인기 곡 커버는 조회가 잘 나오지만 원곡 쪽 Content ID 클레임이 걸려 광고 수익 대부분이 권리자에게 갑니다. 자작곡은 조회가 적어도 수익이 내 몫입니다.',
      choices: [
        { label: '커버를 계속한다', fx: { subs: 250 }, note: '광고 수익 대부분은 권리자 몫' },
        { label: '자작곡을 늘린다', fx: { hp: -5, skill: 2, chara: 2 }, flag: 'ownSong' },
        { label: '커버와 자작곡을 번갈아 낸다', fx: { hp: -3, subs: 100, chara: 1 } }
      ] },
    { id: 'sg_release', year: 4, week: 28, tag: '음원', cond: FL('ownSong'),
      title: '자작곡 음원 내기',
      text: '자작곡 세 곡을 음원으로 내려 합니다. 유통사에 맡기면 수수료를 떼고, 직접 하면 서류와 정산을 혼자 해야 합니다.',
      choices: [
        { label: '유통사에 맡긴다', fx: { hp: -2 }, flag: 'release', note: '수수료를 떼고 달마다 음원 수입' },
        { label: '직접 유통한다', fx: { hp: -6, skill: 1, coin: 3 }, flag: 'release', spawn: ['paper'], note: '수수료 없이 음원 수입, 정산 서류는 혼자' },
        { label: '튜브온에만 올린다', fx: { subs: 60 }, note: '음원 수입은 없음' }
      ] },
    { id: 'sg_short', year: 3, week: 14, tag: '쇼츠', cond: F('sing'),
      title: '후렴 15초만',
      text: '후렴 15초만 올린 쇼츠가 전곡 영상보다 열 배 많이 보입니다. 전곡을 듣는 사람은 줄고 있습니다.',
      choices: [
        { label: '앞으로 후렴만 올린다', fx: { subs: 300, trust: -2, skill: -0.5 } },
        { label: '전곡을 계속 올린다', fx: { hp: -2, trust: 2 } },
        { label: '쇼츠 끝에 전곡 영상을 걸어 둔다', fx: { hp: -3, subs: 150 } }
      ] },
    { id: 'sg_live', year: 6, week: 24, tag: '라이브',
      cond: F('sing'),
      title: '라이브에서 갈라진 고음',
      text: '라이브 방송 중 고음에서 목소리가 갈라졌습니다. 그 장면이 잘려 쇼츠로 퍼지고 있습니다.',
      choices: [
        { label: '그 장면을 다시 불러 올린다', fx: { hp: -4, chara: 3, subs: 200 } },
        { label: '목 관리 이야기를 영상으로 한다', fx: { hp: -2, trust: 3 } },
        { label: '라이브를 당분간 쉰다', fx: { hp: 4, subs: -100 } }
      ] },

    /* ---- 헬스 ---- */
    { id: 'ft_claim', year: 4, week: 14, tag: '광고 문구', real: '건강기능식품 부당광고', cond: F('fitness'),
      title: '"한 달 7kg" 문구',
      text: '보충제 협찬사가 영상에 "한 달에 7kg 빠진다"는 말을 넣어 달라고 합니다. 제품을 직접 팔지 않아도 과대광고 글을 올리면 처벌받을 수 있습니다.',
      choices: [
        { label: '문구를 넣는다', fx: { coin: 70 }, flag: 'weightCopy', note: '적발되면 협찬도 신뢰도 잃음' },
        { label: '문구를 빼 달라고 하고 찍는다', fx: { coin: 20 }, out: [{ p: 0.5, fx: { trust: 2 }, news: '협찬사가 문구를 빼고 받아들였습니다.' }, { p: 0.5, fx: { coin: -20 }, news: '협찬사가 계약을 접었습니다.' }] },
        { label: '협찬을 거절한다', fx: { trust: 2, chara: 1 } }
      ] },
    { id: 'ft_caught', year: 5, week: 34, tag: '단속', cond: FL('weightCopy'),
      title: '식약처 점검',
      text: '팔로워가 많은 계정을 점검한 결과, 내 영상의 감량 문구가 부당광고로 적발되었다는 연락이 왔습니다.',
      choices: [
        { label: '영상을 내리고 사과문을 쓴다', fx: { coin: -50, trust: -5, subs: -300 } },
        { label: '협찬사 탓이라고 해명한다', fx: { coin: -50, trust: -9, subs: -500 }, note: '둘 다 잃음: 협찬도 끊기고 신뢰도 떨어짐' },
        { label: '문구를 고친 영상을 다시 올리고 답을 보낸다', fx: { coin: -50, hp: -6, trust: -4, subs: -250 },
          out: [{ p: 0.6, fx: { trust: 2 }, news: '수정한 영상과 설명을 보고 더 문제 삼지 않았습니다.' }, { p: 0.4, fx: { coin: -30 }, news: '수정 뒤에도 과태료가 나왔습니다.' }] }
      ] },
    { id: 'ft_body', year: 1, week: 15, tag: '보정', cond: F('fitness'),
      title: '더디게 바뀌는 몸',
      text: '12주 기록 영상의 마지막 장면을 찍었습니다. 처음과 크게 달라 보이지 않습니다. 조명과 각도를 바꾸면 달라 보이긴 합니다.',
      choices: [
        { label: '같은 조명·각도로 그대로 올린다', fx: { trust: 4, subs: 50 } },
        { label: '조명과 각도를 바꿔 찍는다', fx: { subs: 300, trust: -4 }, flag: 'filtered' },
        { label: '12주 더 하고 올린다', fx: { hp: -5, skill: 2 } }
      ] },
    { id: 'ft_injury', year: 6, week: 10, tag: '부상', cond: F('fitness'),
      title: '허리 부상',
      text: '무거운 무게로 촬영하다 허리를 다쳤습니다. 의사는 두 달 동안 운동을 쉬라고 합니다. 6개월 넘게 올리지 않으면 수익 창출이 멈출 수 있습니다.',
      choices: [
        { label: '두 달 쉬고 재활을 찍는다', fx: { hp: 10, subs: -150, chara: 2 } },
        { label: '말로 하는 정보 영상만 올린다', fx: { hp: 4, skill: 1 } },
        { label: '가벼운 운동으로 촬영을 이어 간다', fx: { hp: -6 },
          out: [{ p: 0.6, fx: {}, news: '다행히 더 나빠지지 않았습니다.' }, { p: 0.4, fx: { hp: -10, subs: -200 }, news: '허리가 다시 아파 석 달을 쉬었습니다.' }] }
      ] },

    /* ---- 게임 ---- */
    { id: 'gm_early', year: 2, week: 24, tag: '게임사 지침', cond: F('game'),
      title: '출시 전 게임 영상',
      text: '출시 전 체험 기간에 받은 게임 영상을 지금 올리면 조회가 몰립니다. 게임사 지침에는 출시일 전에는 영상을 올리지 말라고 적혀 있습니다.',
      choices: [
        { label: '지금 올린다', fx: { subs: 400 }, flag: 'preRelease',
          out: [{ p: 0.5, fx: {}, news: '게임사에서 아무 말이 없었습니다.' }, { p: 0.5, fx: { subs: -200, trust: -3, net: -3 }, news: '게임사가 영상 삭제를 요청했고 다음 체험판 명단에서 빠졌습니다.' }] },
        { label: '출시일에 맞춰 올린다', fx: { trust: 2, net: 2 } },
        { label: '게임사에 먼저 올려도 되는지 묻는다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { subs: 300, net: 2 }, news: '체험 영상은 괜찮다는 답을 받고 바로 올렸습니다.' }, { p: 0.5, fx: { net: 1 }, news: '출시일까지 기다려 달라는 답이 왔습니다.' }] }
      ] },
    { id: 'gm_gamble', year: 5, week: 22, tag: '도박 정책', real: '도박 콘텐츠 정책', cond: F('game'),
      title: '게임 아이템 뽑기 사이트 협찬',
      text: '게임 아이템을 걸고 뽑기를 하는 사이트가 큰 협찬비를 제안합니다. 이런 사이트를 소개하는 영상은 플랫폼 도박 정책에 걸립니다.',
      choices: [
        { label: '협찬을 받는다', fx: { coin: 120 }, flag: 'gamble',
          out: [{ p: 0.4, fx: {}, news: '영상이 그대로 남았습니다.' }, { p: 0.6, fx: { coin: -60, trust: -8, subs: -500 }, news: '영상이 삭제되고 경고를 받았습니다. 협찬비 일부도 돌려줬습니다.' }], note: '걸리면 협찬비와 구독자를 같이 잃음' },
        { label: '거절한다', fx: { trust: 2 } },
        { label: '정책에 걸리지 않는 조건이 있는지 묻는다', fx: { hp: -1 },
          out: [{ p: 0.3, fx: { coin: 60 }, news: '도박으로 보이는 장면을 뺀 소개라면 협찬하겠다는 답이 왔습니다.' }, { p: 0.7, fx: { trust: 1 }, news: '조건을 바꿀 수 없다는 답이 와서 협찬은 없던 일이 되었습니다.' }] }
      ] },
    { id: 'gm_old', year: 6, week: 30, tag: '게임', cond: F('game'),
      title: '사람들이 떠나는 게임',
      text: '4년 동안 해 온 게임의 이용자가 크게 줄었습니다. 그 게임 영상 조회도 같이 줄고 있습니다.',
      choices: [
        { label: '그 게임을 계속한다', fx: { trust: 3, subs: -200 } },
        { label: '요즘 뜨는 게임으로 옮긴다', fx: { hp: -4, subs: 300, chara: -2 } },
        { label: '여러 게임을 돌아가며 한다', fx: { hp: -3, chara: 2 } }
      ] },
    { id: 'gm_reupload', year: 1, week: 15, tag: '재사용 콘텐츠', cond: F('game'),
      title: '남의 하이라이트 모음',
      text: '다른 스트리머들의 웃긴 장면을 모아 자막만 단 영상이 잘 나간다고 합니다. 만드는 데 두 시간이면 됩니다.',
      choices: [
        { label: '모음 영상을 만든다', fx: { subs: 200 }, flag: 'reused', note: '수익 창출 심사에서 문제가 될 수 있음' },
        { label: '허락받은 장면만 쓰고 해설을 붙인다', fx: { hp: -4, net: 3, skill: 1 } },
        { label: '내 플레이만 쓴다', fx: { hp: -2, trust: 1 } }
      ] }
  ];

  /* ---------- 용어 도감(창 글에 낱말이 나오면 모임) ---------- */
  D.TERMS = [
    { id: 'ypp', name: '수익 창출', match: ['파트너 프로그램'], text: '영상에 붙는 광고 수익을 나눠 받는 상태입니다. 구독자 1,000명과 최근 12개월 공개 영상 시청 시간 4,000시간(또는 90일 동안 쇼츠 조회 1,000만 회)을 채우고 심사를 받아야 합니다.' },
    { id: 'watch', name: '시청 시간', text: '사람들이 영상을 본 시간을 모두 더한 값입니다. 쇼츠 피드에서 본 시간은 수익 창출 기준의 4,000시간에 들어가지 않습니다.' },
    { id: 'shorts', name: '쇼츠', text: '세로로 찍은 짧은 영상입니다. 광고 수익은 쇼츠끼리 모은 뒤 조회수 비율로 나눕니다.' },
    { id: 'thumb', name: '썸네일', text: '영상 목록에 보이는 대표 그림입니다. 제목과 함께 사람들이 누를지 말지 정하는 첫 화면입니다.' },
    { id: 'ctr', name: '노출 클릭률', text: '썸네일이 화면에 보인 횟수 가운데 실제로 눌린 비율입니다.' },
    { id: 'retention', name: '시청 지속 시간', text: '영상을 어디까지 봤는지 보여 주는 값입니다. 그래프가 크게 꺾이는 곳에서 사람들이 나갑니다.' },
    { id: 'algo', name: '알고리즘', match: ['추천'], text: '시청자에게 어떤 영상을 보여 줄지 정하는 추천 방식입니다. 세부 규칙은 공개되지 않았고, 채널 전체에 매기는 점수는 없다고 플랫폼 담당자가 설명한 적이 있습니다.' },
    { id: 'strike', name: '저작권 경고', text: '권리자의 유효한 삭제 요청으로 영상이 내려가면 채널에 붙습니다. 저작권 학교를 마치면 90일 뒤 사라지고, 90일 안에 세 번 받으면 채널이 해지될 수 있습니다.' },
    { id: 'claim', name: 'Content ID 클레임', match: ['클레임'], text: '권리자 자료와 같은 부분을 시스템이 찾아 거는 표시입니다. 경고와 달리 채널에 벌점이 붙지 않고, 대신 광고 수익이 권리자에게 갈 수 있습니다.' },
    { id: 'counter', name: '반론 통지', text: '잘못된 삭제 요청이라고 생각할 때 내는 이의 신청입니다. 실수였거나 공정 이용일 때만 내야 합니다.' },
    { id: 'school', name: '저작권 학교', text: '저작권 경고를 받은 채널이 듣는 교육입니다. 마치면 경고가 90일 뒤 사라질 수 있습니다.' },
    { id: 'guide', name: '커뮤니티 가이드', text: '플랫폼에 올릴 수 없는 내용을 정한 규칙입니다. 위반 경고가 남아 있으면 수익 창출을 신청할 수 없습니다.' },
    { id: 'adlabel', name: '광고 표시', match: ['유료 광고', '협찬이라고'], text: '돈이나 물건을 받고 만든 영상이라는 사실을 알리는 표시입니다. 영상 안·제목·첫 부분처럼 쉽게 보이는 곳에 해야 하고, 더보기에만 적는 것은 부적절하다고 봅니다.' },
    { id: 'backad', name: '뒷광고', text: '협찬을 받고도 광고 표시를 하지 않았거나 찾기 어렵게 한 광고를 부르는 말입니다.' },
    { id: 'naedon', name: '내돈내산', text: '내 돈으로 사서 쓴 후기라는 뜻의 말입니다. 협찬받은 영상에 이 말을 쓰면 광고를 숨긴 표시가 됩니다.' },
    { id: 'mcn', name: 'MCN', text: '여러 크리에이터와 계약해 제작 지원, 협찬 연결, 저작권 관리를 해 주고 수익을 나누는 회사입니다. 수익 배분 기준과 자동 갱신 조항을 계약서에서 확인해야 합니다.' },
    { id: 'bizreg', name: '사업자등록', text: '사업을 시작했다고 세무서에 알리는 일입니다. 혼자 하는 1인 미디어 창작자는 보통 면세사업자로, 편집자를 고용하는 등 인적·물적 시설을 갖추면 과세사업자로 등록합니다.' },
    { id: 'tax', name: '종합소득세', text: '한 해 동안 번 소득을 다음 해 5월에 신고하고 내는 세금입니다. 월급과 채널 수입이 같이 있으면 합쳐서 신고합니다.' },
    { id: 'burnout', name: '번아웃', text: '오래 무리한 끝에 몸과 마음이 지쳐 일할 힘이 나지 않는 상태입니다.' },
    { id: 'side', name: '겸업', text: '회사에 다니면서 다른 일로 돈을 버는 것입니다. 회사마다 취업 규칙에 신고나 허락 절차를 두기도 합니다.' },
    { id: 'collab', name: '합방', match: ['콜라보'], text: '다른 채널 운영자와 함께 영상을 찍거나 방송하는 것입니다. 두 채널 시청자가 서로 오갑니다.' },
    { id: 'subch', name: '부채널', text: '본 채널과 다른 주제나 형식의 영상을 따로 올리는 두 번째 채널입니다.' },
    { id: 'live', name: '라이브', text: '실시간으로 방송하는 것입니다. 시청자가 채팅으로 함께하고 후원을 보낼 수 있습니다.' },
    { id: 'superchat', name: '후원금', match: ['후원'], text: '라이브 중 시청자가 보내는 돈입니다. 플랫폼 몫을 뺀 나머지를 받고, 사업 수입이면 소득으로 신고합니다.' },
    { id: 'hit', name: '떡상', match: ['크게 떴'], text: '영상 하나의 조회수가 갑자기 크게 오르는 일을 부르는 은어입니다. 반대로 갑자기 줄어드는 일은 떡락이라고 합니다.' },
    { id: 'virtual', name: '가상 인물', text: 'AI 등으로 만든 실제로는 없는 사람입니다. 광고에 쓰면 가상 인물이라는 사실을 알려야 합니다.' },
    /* 여행 */
    { id: 'gimbal', name: '짐벌', text: '걸으며 찍어도 화면이 흔들리지 않게 카메라를 잡아 주는 손잡이 장치입니다.' },
    { id: 'drone', name: '드론', text: '하늘에서 찍는 작은 무인 비행기입니다. 기체 신고, 비행승인, 항공촬영 허가를 따로 받아야 하는 곳이 많습니다.' },
    { id: 'aerial', name: '항공촬영 허가', match: ['항공촬영'], text: '하늘에서 사진·영상을 찍을 때 받는 허가입니다. 국방부 허가는 촬영 4일 전까지 신청해야 합니다.' },
    { id: 'roadvlog', name: '여행 경비', match: ['경비'], text: '교통·숙박·식비처럼 여행 촬영에 드는 돈입니다. 여행 영상에서는 가장 큰 제작비입니다.' },
    { id: 'tripspon', name: '숙박 협찬', match: ['리조트', '숙소 협찬'], text: '숙소나 관광 업체가 숙박·교통을 내 주고 소개 영상을 받는 협찬입니다. 광고 표시를 해야 합니다.' },
    /* 요리 */
    { id: 'measure', name: '계량', text: '재료의 양을 숟가락·컵·저울로 재는 일입니다. 요리 영상에서는 자막으로 정확히 적어 줍니다.' },
    { id: 'recipe', name: '레시피', text: '요리 재료와 만드는 순서입니다. 재료 목록과 순서 자체는 저작권으로 보호받기 어렵다는 설명이 많고, 설명하는 글은 보호받을 수 있습니다.' },
    { id: 'kit', name: '밀키트', text: '손질한 재료와 양념을 한 번에 담아 파는 요리 상품입니다.' },
    { id: 'topview', name: '부감 촬영', match: ['내려다보'], text: '위에서 아래로 내려다보며 찍는 방식입니다. 조리대 위 손과 재료가 한눈에 보입니다.' },
    { id: 'reshoot', name: '재촬영', match: ['다시 찍'], text: '찍은 장면이 쓸 수 없어 다시 찍는 일입니다. 요리는 재료를 다시 사야 합니다.' },
    /* 먹방 */
    { id: 'mukbang', name: '먹방', text: '음식을 먹는 모습을 보여 주는 영상입니다. 소리와 첫 입 반응이 중요합니다.' },
    { id: 'asmr', name: '리얼사운드', match: ['먹는 소리'], text: '배경 음악 없이 먹는 소리를 그대로 살린 영상입니다. 마이크를 음식 가까이 둡니다.' },
    { id: 'binge', name: '폭식 콘텐츠', match: ['폭식'], text: '지나치게 많이 먹는 모습을 내세운 영상입니다. 플랫폼은 섭식 장애를 부추기는 영상의 광고와 수익을 제한합니다.' },
    { id: 'foodspon', name: '음식점 협찬', match: ['협찬 식당'], text: '음식점이 음식값이나 돈을 내고 소개 영상을 받는 협찬입니다.' },
    /* 노래 */
    { id: 'cover', name: '커버', text: '다른 가수의 곡을 내 목소리로 다시 부른 것입니다. 원곡 권리자의 클레임이 걸리는 경우가 많습니다.' },
    { id: 'mr', name: '반주', match: ['MR'], text: '노래 없이 악기 소리만 있는 음원입니다. 반주에도 권리자가 있습니다.' },
    { id: 'mixing', name: '믹싱', match: ['마스터링'], text: '목소리와 반주의 크기·소리 결을 맞추는 일입니다. 마지막에 전체 소리를 다듬는 일을 마스터링이라고 합니다.' },
    { id: 'distrib', name: '음원 유통', match: ['유통사'], text: '만든 곡을 음악 서비스에 올려 들을 수 있게 하는 일입니다. 유통사마다 떼는 수수료가 다릅니다.' },
    { id: 'original', name: '자작곡', text: '내가 직접 만든 곡입니다. 광고 수익과 음원 수입이 내 몫이 됩니다.' },
    /* 헬스 */
    { id: 'routine', name: '루틴', text: '날마다 또는 주마다 정해 둔 운동 순서입니다.' },
    { id: 'form', name: '자세', match: ['폼 체크'], text: '운동 동작의 모양입니다. 무게보다 자세가 먼저라는 말을 많이 합니다.' },
    { id: 'supp', name: '보충제', text: '단백질 같은 영양소를 보충하려고 먹는 제품입니다. 건강기능식품 광고는 표현이 엄격하게 제한됩니다.' },
    { id: 'falsead', name: '부당광고', match: ['과대광고'], text: '사실과 다르거나 지나치게 부풀린 광고입니다. 식품 광고 글을 올린 인플루언서도 처벌받을 수 있습니다.' },
    { id: 'coach', name: '온라인 코칭', text: '영상이나 메시지로 운동 계획과 자세를 봐 주고 돈을 받는 일입니다.' },
    /* 게임 */
    { id: 'lets', name: '실황', text: '게임을 하며 말로 반응과 생각을 들려주는 영상입니다.' },
    { id: 'guideline', name: '게임사 지침', match: ['영상 지침'], text: '게임 회사가 정한 영상 사용 규칙입니다. 수익 창출 허용 범위, 출시 전 영상 금지 같은 조건이 게임마다 다릅니다.' },
    { id: 'reused', name: '재사용 콘텐츠', match: ['그대로 가져다'], text: '다른 사람이 만든 영상을 큰 변화 없이 다시 올린 것입니다. 수익 창출 심사에서 거절 사유가 될 수 있습니다.' },
    { id: 'highlight', name: '하이라이트', text: '긴 플레이에서 재미있는 장면만 골라 묶은 영상입니다.' },
    { id: 'gambling', name: '도박 정책', match: ['뽑기 사이트'], text: '게임 아이템이나 스킨을 걸고 하는 도박을 소개하거나 유도하는 영상을 막는 플랫폼 규칙입니다.' }
  ];

  /* ---------- 연차 사건(소식 한 줄) ---------- */
  D.EVENTS = [
    { id: 'echoRaw', year: 2, week: 14, echo: true, cond: function (S) { return S.flags.keepRaw; }, title: '지난 원본', text: '외장 저장 장치에 옮겨 둔 첫해 원본으로 1년 모음 영상을 만들었습니다. 처음 본 시청자들이 첫 영상부터 찾아보았습니다.', fx: { subs: 80, hp: -2 } },
    { id: 'echoCmt', year: 2, week: 10, echo: true, cond: function (S) { return S.flags.cmtNote; }, title: '댓글 노트', text: '골라 적어 둔 댓글을 보고 고친 장면을 영상에 넣자 그 댓글을 쓴 시청자가 알아보고 답글을 달았습니다.', fx: { trust: 2 } },
    { id: 'echoBridge', year: 4, week: 9, echo: true, cond: function (S) { return S.flags.shortsBridge; }, title: '쇼츠에서 온 시청자', text: '쇼츠 설명란의 주소로 넘어온 시청자들이 긴 영상을 끝까지 보기 시작해 시청 시간이 조금씩 쌓였습니다.', fx: { subs: 60, trust: 1 } },
    { id: 'firstNight', year: 1, week: 3, text: '퇴근길 지하철에서 편집 앱 사용법 영상을 두 편 봤습니다. 집에 오자마자 휴대폰을 세웁니다.', fx: { hp: -3 }, spawn: ['shoot'] },
    { id: 'firstViews', year: 1, week: 8, text: '첫 영상 조회수가 37회입니다. 그중 열 번은 내가 본 것 같습니다.', fx: {}, spawn: ['reply'] },
    { id: 'tr_rain', year: 2, week: 28, cond: F('travel'), text: '촬영 날 하루 종일 비가 왔습니다. 우산 쓴 장면으로 영상 하나를 새로 짰습니다.', fx: { hp: -2 }, spawn: ['plan'] },
    { id: 'tr_lost', year: 5, week: 12, cond: F('travel'), text: '공항에서 짐벌이 든 가방이 다른 비행기로 갔습니다. 휴대폰만으로 이틀을 찍었습니다.', fx: { coin: -15 }, spawn: ['edit'] },
    { id: 'ck_burn', year: 2, week: 12, cond: F('cook'), text: '촬영 중 기름이 튀어 손등을 데었습니다. 장갑을 끼고 남은 장면을 찍었습니다.', fx: { hp: -3 }, spawn: ['shoot'] },
    { id: 'ck_save', year: 4, week: 6, cond: F('cook'), text: '도시락 영상이 저장 수 1위에 올랐습니다. 비슷한 영상을 더 해 달라는 댓글이 많습니다.', fx: { trust: 2 }, spawn: ['plan'] },
    { id: 'mk_price', year: 2, week: 14, cond: F('mukbang'), text: '배달비가 올라 한 편 음식값이 만 원 더 듭니다.', fx: { coin: -5 }, spawn: ['paper'] },
    { id: 'mk_clip', year: 4, week: 30, cond: F('mukbang'), text: '첫 입 쇼츠가 하루에 30만 회 보였습니다.', fx: { subs: 150 }, spawn: ['shorts'] },
    { id: 'sg_claim', year: 2, week: 8, cond: F('sing'), text: '어제 올린 커버에 클레임이 걸렸다는 알림이 왔습니다. 광고 수익은 원곡 쪽으로 갑니다.', fx: {}, spawn: ['paper'] },
    { id: 'sg_cold', year: 4, week: 40, cond: F('sing'), text: '감기로 목이 잠겼습니다. 녹음해 둔 곡으로 이번 달을 버팁니다.', fx: { hp: -3 }, spawn: ['edit'] },
    { id: 'ft_gym', year: 2, week: 12, cond: F('fitness'), text: '다니던 체육관이 다른 회원 얼굴이 나온다며 촬영을 막았습니다. 이른 아침 시간으로 허락을 받았습니다.', fx: { hp: -2 }, spawn: ['shoot'] },
    { id: 'ft_ask', year: 4, week: 26, cond: F('fitness'), text: '자세를 봐 달라는 영상이 메일로 하루에 열 통씩 옵니다.', fx: { trust: 1 }, spawn: ['reply'] },
    { id: 'gm_patch', year: 2, week: 32, cond: F('game'), text: '하던 게임이 크게 바뀌어 공략 영상 세 편이 하루 만에 쓸모없어졌습니다.', fx: { hp: -2 }, spawn: ['shoot'] },
    { id: 'gm_crash', year: 4, week: 16, cond: F('game'), text: '녹화 프로그램이 멈춰 세 시간 플레이가 저장되지 않았습니다.', fx: { hp: -3 }, spawn: ['shoot'] }
  ];

  /* ---------- 6년차 갈림길 ---------- */
  D.FORK = {
    year: 6,
    paths: [
      { id: 'solo', name: '혼자 계속하는 길', icon: 'star',
        gain: '기획부터 편집까지 혼자 합니다. 채널 수입을 모두 내가 가집니다.',
        eff: '제작력 쌓임 +25%, 캐릭터 쌓임 +20%, 조회 +10%',
        risk: '모든 일을 혼자 하고, 쉬면 채널도 같이 쉽니다.',
        mod: { skillRate: 1.25, charaRate: 1.2, viewMul: 1.1 },
        events: [
          { id: 'solo_quiet', year: 8, week: 32, text: '석 달 동안 혼자 찍고 혼자 편집했습니다. 시청자와 라이브로 근황을 나눕니다.',
            out: [{ p: 0.6, fx: { trust: 3, hp: 2 }, news: '오래 기다렸다는 채팅이 이어졌습니다.' }, { p: 0.4, fx: { hp: -3 }, news: '방송 뒤에 피곤이 몰려왔습니다.' }] },
          { id: 'solo_offer', year: 12, week: 14, text: '방송사에서 내 채널 형식을 빌려 프로그램을 만들자는 연락이 왔습니다.',
            out: [{ p: 0.6, fx: { coin: 80, chara: 3 }, news: '자문료를 받고 첫 회 대본을 같이 썼습니다.' }, { p: 0.4, fx: { hp: -4 }, news: '회의만 세 번 하고 이야기가 멈췄습니다.' }] }
        ],
        ending: '촬영과 편집을 끝까지 혼자 했습니다.' },
      { id: 'mcn', name: 'MCN과 계약하는 길', icon: 'team',
        gain: '한울 크리에이터스와 계약합니다. 협찬 연결과 저작권 관리를 맡기고 수익을 나눕니다.',
        eff: '협찬 연락 +60%, 협찬 수입 +50%, 인맥 +10, 광고 수익은 70%만 내 몫',
        risk: '계약 조건에 묶이고, 회사가 잡은 협찬 일정이 늘어납니다.',
        need: { text: '구독자 1만 명', subs: 10000 },
        mod: { paper: 1.6, adMul: 0.7, sponMul: 1.5, onPick: { net: 10 } },
        events: [
          { id: 'mcn_renew', year: 8, week: 28, text: '계약 2년이 끝나 갑니다. 계약서대로라면 별말이 없으면 2년이 더 늘어납니다.',
            out: [{ p: 0.5, fx: { coin: 40 }, news: '수수료를 낮추는 조건으로 다시 계약했습니다.' }, { p: 0.5, fx: { hp: -4, coin: -20 }, news: '조건을 다시 정하느라 한 달을 썼습니다.' }] },
          { id: 'mcn_brand', year: 12, week: 16, text: '회사가 큰 브랜드 광고를 연결해 주었습니다. 촬영 날짜는 회사가 정했습니다.',
            out: [{ p: 0.6, fx: { coin: 120, hp: -4 }, news: '광고가 나가고 정산이 들어왔습니다.' }, { p: 0.4, fx: { hp: -6, trust: -2 }, news: '광고가 너무 많다는 댓글이 달렸습니다.' }] }
        ],
        ending: 'MCN과 계약해 협찬과 저작권 일을 나눠 맡겼습니다.' },
      { id: 'team', name: '편집자를 두고 팀을 꾸리는 길', icon: 'board',
        gain: '편집자 한 명과 촬영 보조 한 명을 둡니다. 사업자를 과세사업자로 바꿉니다.',
        eff: '편집에 드는 체력 절반, 영상 하나에 드는 일 −25%, 협찬·정산 일 +40%',
        risk: '달마다 인건비가 나가고, 부가세 신고까지 맡아야 합니다.',
        need: { text: '통장 700만 원', coin: 700 },
        mod: { editCost: 0.5, needMul: 0.75, paper: 1.4, fixedAdd: 160 },
        events: [
          { id: 'team_pay', year: 8, week: 26, text: '조회가 줄어든 달에도 편집자 월급날은 옵니다.',
            out: [{ p: 0.6, fx: { coin: -60, hp: -2 }, news: '통장에서 월급을 내고 다음 달 촬영 계획을 다시 짰습니다.' }, { p: 0.4, fx: { coin: 30 }, news: '협찬 한 건이 들어와 월급을 메웠습니다.' }] },
          { id: 'team_idea', year: 12, week: 18, text: '편집자가 새 코너 기획안을 들고 왔습니다.',
            out: [{ p: 0.6, fx: { chara: 3, trust: 2 }, news: '새 코너가 채널 대표 영상이 되었습니다.' }, { p: 0.4, fx: { hp: -3 }, news: '두 번 해 보고 접었습니다.' }] }
        ],
        ending: '편집자와 함께 팀을 꾸려 채널을 운영했습니다.' }
    ]
  };

  /* ---------- 바닥에 닿으면 오는 면담(한 해에 한 번씩) ---------- */
  D.LOW = [
    { res: 'trust', below: 20, title: '바닥에 닿은 신뢰',
      text: '최근 영상마다 "예전 같지 않다"는 댓글이 맨 위에 있습니다. 싫어요 수가 좋아요 수를 넘은 영상도 생겼습니다.',
      choices: [{ label: '댓글을 하나씩 읽고 답한다', fx: { hp: -5, trust: 16 } }, { label: '근황 라이브로 직접 이야기한다', fx: { hp: -3, trust: 10, chara: 2 } }] },
    { res: 'coin', below: 0, title: '통장 잔액이 마이너스',
      text: '월말 정산 알림에 잔액이 마이너스로 찍혔습니다. 다음 달 월세 날짜가 다가옵니다.',
      choices: [{ label: '편집 외주 일을 받는다', fx: { hp: -8, coin: 150 } }, { label: '가족에게 빌린다', fx: { hp: -2, coin: 140 } }, { label: '단기 아르바이트를 구한다', fx: { hp: -6, coin: 180, skill: -2 } }] }
  ];

  /* ---------- 한 해 정리에 뜨는 한 줄 ---------- */
  D.LETTERS = {
    trust: {
      high: ['광고 영상도 끝까지 봐요. 솔직하게 말해 주니까요. ({p:student})'],
      mid: ['지난 영상 소리가 좋아졌어요. ({p:student})', '퇴근길에 꼭 챙겨 봅니다. (한 시청자)'],
      low: ['요즘 광고가 너무 많은 것 같아요. (한 시청자)']
    },
    chara: {
      high: ['무슨 영상이든 목소리 들으려고 와요. (한 시청자)'],
      mid: ['첫인사 하는 말투가 이제 익숙해요. ({p:student})'],
      low: ['진행하는 사람이 누군지 잘 모르겠어요. (한 시청자)']
    },
    peer: {
      high: ['네 채널 편집 도와주는 게 요즘 제일 재밌다. ({p:mate})'],
      mid: ['밥은 먹고 찍어. 다음 주에 같이 촬영 가자. ({p:mate})', '회사 일도 하고 영상도 올리고, 잠은 언제 자요? ({p:manager})'],
      low: ['요즘 연락이 뜸하네. 편집 마감이야? ({p:mate})']
    }
  };
  D.LETTER_TAGS = {
    tired: ['얼굴이 많이 안 좋아 보여. 이번 주는 좀 쉬어. ({p:mate})', '요즘 회의 때 자꾸 조네요. 괜찮아요? ({p:manager})'],
    poor: ['이번 달 정산이 조금 늦어집니다. 기다려 주셔서 고맙습니다. ({p:agency})', '월세는 괜찮아? 필요하면 말해. ({p:mate})'],
    late: ['처음 영상 볼 때 고등학생이었는데 저도 이제 영상 만들어요. ({p:student})'],
    many: ['구독자 수가 많이 늘었네요. 다음 계약 이야기 한번 하시죠. ({p:agency})']
  };

  /* ---------- 마지막 칭호 ---------- */
  D.TITLES = {
    none: '수익 창출 전에 멈춘 유튜버',
    rest: '쉬어 가며 12년을 찍은 유튜버',
    big: '10만 구독자의 {f} 유튜버',
    mid: '구독자 {n}의 {f} 유튜버',
    mix: '어떤 주제든 알아보는 유튜버',
    sub: '두 채널을 함께 키운 유튜버',
    trust: '광고도 믿고 보는 유튜버',
    solo: '혼자 끝까지 찍은 {f} 유튜버',
    mcn: 'MCN 소속 {f} 유튜버',
    team: '팀을 꾸린 {f} 유튜버',
    even: '꾸준히 올린 {f} 유튜버'
  };
  D.END = {
    lead: '{f} 채널로 시작해 12년차에 구독자 {n}명이 되었습니다.',
    leadNone: '{f} 채널로 시작해 12년차에 구독자 {n}명입니다. 수익 창출은 받지 못했습니다.',
    focus: '마지막 몇 해는 한 분야만 깊게 찍었습니다.', mix: '마지막 몇 해는 여러 분야를 섞어 올렸습니다.', sub: '다른 분야 영상은 부채널에 따로 올렸고 부채널 구독자는 {n}명입니다.',
    hops: '다른 분야 영상은 {ok}번 자리를 잡았고 {no}번은 조회가 나오지 않았습니다.', hops0: '다른 분야 영상은 한 번도 올리지 않았습니다.',
    collabs: '합방은 {n}번 했습니다.',
    quit: '본업은 {y}년차에 그만두었습니다.', kept: '본업은 끝까지 다녔습니다.',
    coinHigh: '12년 동안 통장이 바닥난 적이 없었습니다.', coinLow: '정산 알림을 열 때마다 통장 잔액을 함께 세었습니다.',
    rest1: '한 반기는 업로드를 쉬고 몸을 돌봤습니다.', restN: '업로드를 {n}번 쉬어 가며 여기까지 왔습니다.'
  };

  /* ---------- 제도 도감 (확인된 것만, 연도와 출처 종류를 밝힘) ---------- */
  /* src: 공식 = 운영 기관 문서, 보도 = 언론 보도. 게임 속 튜브온은 가장 큰 동영상 플랫폼을 본뜬 가상 이름입니다. */
  D.BOOK = [
    { id: 'ypp', src: '공식', title: '수익 창출 조건', body: '가장 큰 동영상 플랫폼의 고객센터 안내에 따르면 구독자 1,000명과 최근 12개월 공개 영상 유효 시청 4,000시간, 또는 최근 90일 쇼츠 유효 조회 1,000만 회를 채워야 수익 창출을 신청할 수 있습니다. 쇼츠 피드 시청 시간은 4,000시간에 들어가지 않습니다. 커뮤니티 가이드 경고가 남아 있으면 안 되고, 6개월 넘게 아무것도 올리지 않으면 수익 창출이 중단될 수 있습니다. 거절되면 21일 안에 이의를 제기하거나 30일 뒤 다시 신청합니다. 2026년 8월 발표로 2027년 2월부터 새로 가입하는 채널의 광고 수익 기준은 시청 8,000시간 또는 쇼츠 2,000만 회로 바뀝니다.' },
    { id: 'share', src: '공식', title: '수익을 나누는 비율', body: '같은 플랫폼 안내에 따르면 긴 영상 보기 화면의 광고는 순수익의 55%, 쇼츠 피드 광고는 쇼츠 수익을 모은 것의 45%를 조회수 비율로, 멤버십·라이브 후원은 순수익의 70%를 크리에이터에게 줍니다. 지급은 잔액이 기준액을 넘으면 매달 21~26일에 합니다.' },
    { id: 'strike', src: '공식', title: '저작권 경고와 클레임', body: '권리자의 유효한 삭제 요청으로 영상이 내려가면 저작권 경고를 받습니다. 저작권 학교를 마치면 첫 경고는 90일 뒤 사라지고, 90일 안에 세 번 받으면 연결된 채널이 모두 해지될 수 있습니다. Content ID 클레임은 경고와 다르며 채널에 벌점이 붙지 않습니다.' },
    { id: 'adlabel', src: '보도', title: '광고 표시', body: '공정거래위원회 추천·보증 심사지침은 협찬·할인·무료 제공 같은 경제적 이해관계를 알리도록 합니다. 영상은 영상 안·제목·첫 부분처럼 쉽게 찾는 곳에 표시해야 하며, 더보기에만 적거나 광고인데 "내돈내산"이라고 쓰는 것은 부적절하다고 안내합니다. 2020년 먹방 채널들의 광고 표시 누락 사과가 이어진 뒤 지침이 고쳐졌고, 2025년 12월에는 동영상 플랫폼 예시를 넣은 안내서가 나왔습니다. 2026년 6월부터는 AI로 만든 가상 인물을 쓴 광고도 표시 대상입니다.' },
    { id: 'income', src: '보도', title: '유튜버 소득의 쏠림', body: '국세청이 국회에 낸 자료를 다룬 보도에 따르면 2024년 귀속 소득을 신고한 1인 미디어 창작자는 34,806명이고 1인 평균 수입은 약 7,100만 원입니다. 그러나 상위 1%(348명)의 평균은 약 12억 9천만 원이고, 하위 50%의 평균은 약 2,463만 원입니다. 평균만 보고 수입을 짐작하면 실제와 크게 어긋납니다.' },
    { id: 'taxreg', src: '공식', title: '1인 미디어 창작자의 세금', body: '국세청 안내에 따르면 혼자 영상을 만드는 1인 미디어 창작자는 면세사업자(업종코드 940306)로, 편집자를 고용하거나 스튜디오를 갖추는 등 인적·물적 시설이 있으면 과세사업자(921505)로 등록합니다. 면세사업자는 해마다 2월 10일까지 사업장현황신고를, 과세사업자는 부가가치세 신고를 하고, 둘 다 5월에 종합소득세를 신고합니다. 장부와 증빙은 5년 동안 보관합니다.' },
    { id: 'drone', src: '보도', title: '드론 촬영 허가', body: '국토교통부 안내를 다룬 자료에 따르면 드론은 기체 신고, 비행승인, 항공촬영 허가가 따로 필요할 수 있고, 국방부 항공촬영 허가는 촬영 4일 전까지 신청합니다. 국립공원·문화재·사유지는 관리자와 미리 협의해야 합니다.' },
    { id: 'binge', src: '보도', title: '먹방과 폭식 콘텐츠', body: '2026년 9월 보도에 따르면 동영상 플랫폼이 폭식과 섭식 장애를 부추기는 영상에 대한 제재를 강화해, 수익 창출이 중단되거나 영상 수백 개를 지운 먹방 채널 사례가 나왔습니다.' },
    { id: 'diet', src: '보도', title: '다이어트 식품 광고 단속', body: '식품의약품안전처는 팔로워가 많은 인플루언서의 게시물을 점검해 유튜버를 포함한 15명과 유통업체 8곳을 적발했고, 제품을 직접 팔지 않아도 과대광고 글을 올리면 처벌받을 수 있다고 밝혔습니다. 2025년 8월에는 일반식품을 살 빠지는 약처럼 광고한 업체 대표들이 검찰에 넘겨졌다고 보도되었습니다.' },
    { id: 'gamerule', src: '공식', title: '게임 영상과 도박 정책', body: '게임 회사마다 영상 지침이 다릅니다. 한 일본 게임사는 지침을 지키는 플레이 영상과 플랫폼 수익 창출을 허용하되 출시 전 게시와 과도한 편집은 제한하고, 다른 게임사도 실황 영상을 지침에 따라 허용합니다. 동영상 플랫폼은 2025년 11월부터 게임 스킨 등을 걸고 하는 도박을 소개하거나 유도하는 영상을 도박 정책 대상에 넣었습니다. 다른 사람 영상을 큰 변화 없이 다시 올린 재사용 콘텐츠는 수익 창출 심사에서 거절될 수 있습니다.' }
  ];


  /* ---------- v24: 판마다 다른 글 ----------
   * 1) 시작 조건별 첫 해 창 9개(vfix, 그 조건일 때만. 분야와 상관없는 말로 씀)
   * 2) 갈라지는 줄기 셋: 얼굴(faceOn/voiceOnly/faceOff) · 쇼츠(shortsFirst/longFirst/shortsLink) · 협찬 표시(adOpen/hiddenAd/noSpon)
   * 3) 결말 글 조각 D.END_BITS, 갈래 기록 D.BRANCHES */
  function SW(ax, id) { return function (S) { return !!(S.vary && S.vary.starts && S.vary.starts[ax] === id); }; }
  D.DILEMMAS.push(
    /* 시작 조건: 장비 */
    { id: 'st_phone', year: 1, week: 31, tag: '장비', vfix: true, cond: SW('gear', 'phone'),
      title: '저장 공간이 가득 찬 휴대폰',
      text: '촬영도 편집도 휴대폰 하나로 합니다. 저장 공간이 가득 차 촬영 도중 알림이 뜨고, 어제 찍은 원본을 지워야 새 영상을 찍을 수 있습니다.',
      choices: [
        { label: '원본을 외장 저장 장치에 옮겨 둔다', fx: { coin: -8, hp: -1 }, flag: 'keepRaw', note: '지난 원본을 나중에 다시 쓸 수 있음' },
        { label: '안 쓸 것 같은 원본부터 지운다', fx: { hp: -1 },
          out: [{ p: 0.7, fx: {}, news: '지운 장면 가운데 쓸 것은 없었습니다.' }, { p: 0.3, fx: { subs: -20 }, news: '지운 원본에 다시 쓰려던 장면이 있어 한 편을 새로 찍었습니다.' }] },
        { label: '촬영 해상도를 낮춰 용량을 줄인다', fx: { hp: 1, chara: -2 }, note: '편집이 가벼워지고 화면은 흐려짐' }
      ] },
    { id: 'st_cam', year: 1, week: 31, tag: '장비', vfix: true, cond: SW('gear', 'cam'),
      title: '배터리가 한 시간밖에 안 가는 카메라',
      text: '취미로 쓰던 카메라로 찍으니 화면이 선명하지만 배터리가 한 시간을 못 갑니다. 휴대폰보다 설정할 것도 많아 촬영 날마다 한 시간이 설정에 들어갑니다.',
      choices: [
        { label: '여분 배터리를 산다', fx: { coin: -12 } },
        { label: '설정을 외워 한 번에 맞춘다', fx: { hp: -4, skill: 2 } },
        { label: '휴대폰과 번갈아 쓴다', fx: { hp: -2, skill: 0.5 } }
      ] },
    { id: 'st_studio', year: 1, week: 31, tag: '장비', vfix: true, cond: SW('gear', 'studio'),
      title: '예약제 작업실의 저녁 시간',
      text: '같이 쓰는 작업실은 시간 단위 예약제입니다. 사람이 몰리는 저녁 시간은 이미 찼고 촬영하려면 낮이나 새벽 시간을 잡아야 합니다.',
      choices: [
        { label: '연차를 내고 평일 낮을 잡는다', fx: { coin: -6, hp: -1, skill: 1 } },
        { label: '새벽 시간을 잡는다', fx: { hp: -5 } },
        { label: '작업실 이용권을 정해진 요일 몫으로 바꾼다', fx: { coin: -10, hp: 1 } }
      ] },
    /* 시작 조건: 곁에 있는 사람 */
    { id: 'st_friend', year: 1, week: 36, tag: '친구', vfix: true, cond: SW('near', 'friend'),
      title: '첫 장면이 느리다는 말',
      text: '영상 하는 친구가 내 영상을 보고 첫 장면이 너무 느리다고 합니다. 고치려면 앞부분을 다시 편집해야 하고 이미 올린 영상도 있습니다.',
      choices: [
        { label: '이미 올린 영상까지 앞부분을 다시 편집한다', fx: { hp: -5, skill: 1.5, chara: 1 } },
        { label: '다음 영상부터 고친다', fx: { hp: -2, skill: 0.5 } },
        { label: '친구에게 앞부분 편집을 부탁한다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { skill: 1, net: 1 }, news: '친구가 앞부분을 절반으로 줄여 주었고 편집하는 법도 알려 주었습니다.' }, { p: 0.4, fx: { net: -1 }, news: '친구가 바빠서 한 달 뒤에야 답이 왔습니다.' }] }
      ] },
    { id: 'st_family', year: 1, week: 36, tag: '가족', vfix: true, cond: SW('near', 'family'),
      title: '친척 단체방의 영상 링크',
      text: '가족이 내 영상 링크를 친척 단체방에 올려 구독자가 몇 명 늘었습니다. 댓글은 영상 이야기보다 안부와 응원이 많습니다.',
      choices: [
        { label: '안부 댓글에 하나씩 답한다', fx: { hp: -3, trust: 2 } },
        { label: '다음 영상에 가족 이야기를 조금 넣는다', fx: { hp: -2, chara: 2 },
          out: [{ p: 0.5, fx: { subs: 30 }, news: '가족 이야기가 나온 장면이 가장 많이 공유되었습니다.' }, { p: 0.5, fx: { trust: -1 }, news: '채널 주제와 다르다는 댓글이 달렸습니다.' }] },
        { label: '영상 이야기만 해 달라고 가족에게 부탁한다', fx: { hp: -1, skill: 0.5 } }
      ] },
    { id: 'st_alone', year: 1, week: 36, tag: '댓글', vfix: true, cond: SW('near', 'alone'),
      title: '댓글을 같이 읽어 줄 사람',
      text: '영상마다 댓글이 몇 개 달리는데 같이 읽어 줄 사람이 없습니다. 좋은 말도 지적도 혼자 판단해야 합니다.',
      choices: [
        { label: '댓글을 모아 매주 한 번 정리한다', fx: { hp: -3, skill: 2 } },
        { label: '다음 영상에 반영할 것만 골라 적어 둔다', fx: { hp: -1, chara: 1, trust: 1 }, flag: 'cmtNote' },
        { label: '댓글은 보지 않고 영상만 만든다', fx: { hp: 1, trust: -1 } }
      ] },
    /* 시작 조건: 전에 하던 일 */
    { id: 'st_office', year: 1, week: 41, tag: '정리', vfix: true, cond: SW('past', 'office'),
      title: '날짜별로 적어 둔 제작비',
      text: '사무 일을 하던 습관으로 영상 제작비를 날짜별로 적어 두고 있습니다. 아직 수입은 없는데 장부 정리에 주말 두 시간이 들어갑니다.',
      choices: [
        { label: '영수증까지 붙여 매주 정리한다', fx: { hp: -3, skill: 0.5 } },
        { label: '월말에 한 번 몰아서 정리한다', fx: { hp: -1 },
          out: [{ p: 0.7, fx: {}, news: '월말 정리는 한 시간에 끝났습니다.' }, { p: 0.3, fx: { coin: -8 }, news: '빠진 영수증이 있어 쓴 돈 일부를 기록하지 못했습니다.' }] },
        { label: '정리하는 시간에 영상을 한 편 더 만든다', fx: { hp: -3, subs: 20 } }
      ] },
    { id: 'st_design', year: 1, week: 41, tag: '썸네일', vfix: true, cond: SW('past', 'design'),
      title: '썸네일 두 장',
      text: '디자인 일을 하던 터라 썸네일을 직접 만듭니다. 한 장에 두 시간씩 걸리는데 같은 영상에 두 가지 안이 나왔고 둘 다 마음에 듭니다.',
      choices: [
        { label: '마음에 드는 쪽 하나만 올린다', fx: { hp: -1 } },
        { label: '며칠 간격으로 바꿔 올리며 비교한다', fx: { hp: -3, skill: 1 },
          out: [{ p: 0.6, fx: { subs: 40 }, news: '두 번째 썸네일로 바꾼 뒤 눌러 보는 사람이 늘었습니다.' }, { p: 0.4, fx: {}, news: '두 썸네일의 차이는 크지 않았습니다.' }] },
        { label: '이 시간에 다음 영상 대본을 쓴다', fx: { hp: -2, skill: 0.5, chara: 1 } }
      ] },
    { id: 'st_talk', year: 1, week: 41, tag: '편집', vfix: true, cond: SW('past', 'talk'),
      title: '말 사이의 숨소리',
      text: '말하는 일을 하던 터라 촬영은 한 번에 끝나는데 편집에서 말 사이의 숨소리와 쉼을 다듬는 데 시간이 많이 걸립니다. 한 편에 이틀씩 들어갑니다.',
      choices: [
        { label: '숨소리와 쉼을 하나씩 다듬는다', fx: { hp: -4, skill: 2 } },
        { label: '크게 걸리는 곳만 자르고 올린다', fx: { hp: -1, chara: 1 } },
        { label: '자막과 효과를 넣어 쉼을 가린다', fx: { coin: -5, hp: -2, skill: 1 } }
      ] },

    /* 줄기 1 · 얼굴: 시작 창 firstFace(1년차) → 2년차 */
    { id: 'faceKnown', year: 2, week: 34, tag: '얼굴', vfix: true, cond: function (S) { return !!S.flags.faceOn; },
      title: '길에서 알아본 사람',
      text: '장을 보는데 모르는 사람이 내 채널 영상 이야기를 합니다. 반가웠지만 옆에 회사 동료가 있어 그 말을 같이 들었습니다.',
      choices: [
        { label: '인사하고 같이 사진을 찍는다', fx: { chara: 2, hp: -1 }, flag: 'faceFan',
          out: [{ p: 0.6, fx: { subs: 30 }, news: '사진이 올라가 채널 이름이 조금 퍼졌습니다.' }, { p: 0.4, fx: { trust: -1 }, news: '동료가 다음 날 회사에서 그 이야기를 꺼냈습니다.' }] },
        { label: '고맙다고 짧게 인사하고 자리를 뜬다', fx: { hp: -1, trust: 1 } },
        { label: '밖에서는 모자와 마스크를 쓰고 다닌다', fx: { hp: -2, chara: -1 } }
      ] },
    { id: 'voiceMore', year: 2, week: 34, tag: '얼굴', vfix: true, cond: function (S) { return !!S.flags.voiceOnly; },
      title: '얼굴은 언제 나오나요',
      text: '목소리만 나오는 영상에 얼굴은 언제 보여 주느냐는 댓글이 늘었습니다. 회사에는 아직 채널 이야기를 하지 않았습니다.',
      choices: [
        { label: '손과 뒷모습만 나오게 찍는다', fx: { hp: -2, chara: 2 } },
        { label: '그림 캐릭터를 만들어 얼굴 자리에 넣는다', fx: { coin: -10, chara: 2, skill: 0.5 }, flag: 'avatar' },
        { label: '앞으로도 목소리만 낸다고 공지한다', fx: { trust: 1 },
          out: [{ p: 0.5, fx: { subs: -40 }, news: '얼굴을 보고 싶던 시청자 일부가 채널을 떠났습니다.' }, { p: 0.5, fx: { subs: 20 }, news: '목소리가 좋다는 댓글이 더 늘었습니다.' }] }
      ] },
    { id: 'faceOffCollab', year: 2, week: 34, tag: '얼굴', vfix: true, cond: function (S) { return !!S.flags.faceOff; },
      title: '얼굴도 목소리도 없는 합방',
      text: '얼굴도 목소리도 나오지 않는 채널에 합방 제안이 왔습니다. 상대 채널은 얼굴과 목소리가 모두 나옵니다. 편집은 내가 맡아야 합니다.',
      choices: [
        { label: '합방하고 내 쪽은 화면과 자막으로만 나온다', fx: { hp: -3, net: 3 } },
        { label: '목소리 출연만 하겠다고 한다', fx: { hp: -2, net: 2, chara: 1 } },
        { label: '정중히 거절하고 내 영상에 집중한다', fx: { hp: 1, skill: 0.5 } }
      ] },
    /* 줄기 2 · 쇼츠: 시작 창 shortsLong(2년차) → 3년차 */
    { id: 'shortsOnly', year: 3, week: 28, tag: '쇼츠', vfix: true, cond: function (S) { return !!S.flags.shortsFirst; },
      title: '조회는 많은데 시청 시간은 그대로',
      text: '쇼츠는 조회가 계속 늘지만 수익 창출에 필요한 시청 시간은 거의 늘지 않았습니다. 쇼츠를 보고 긴 영상까지 보러 오는 사람은 많지 않습니다.',
      alt: [{ when: function (S) { return !!S.ypp; }, text: '쇼츠는 조회가 계속 늘지만 긴 영상의 시청 시간은 거의 늘지 않아 광고 수익도 그대로입니다. 쇼츠를 보고 긴 영상까지 보러 오는 사람은 많지 않습니다.' }],
      choices: [
        { label: '쇼츠 설명에 긴 영상 주소를 붙인다', fx: { hp: -1 },
          out: [{ p: 0.5, fx: { subs: 60, trust: 1 }, news: '쇼츠를 보고 긴 영상으로 넘어온 사람이 늘었습니다.', flag: 'shortsBridge' }, { p: 0.5, fx: {}, news: '주소를 눌러 보는 사람은 거의 없었습니다.' }] },
        { label: '긴 영상을 한 달에 한 편 더 올린다', fx: { hp: -5, skill: 1.5, trust: 1 } },
        { label: '쇼츠만 계속 올린다', fx: { subs: 100, trust: -2 } }
      ] },
    { id: 'longGrind', year: 3, week: 28, tag: '긴 영상', vfix: true, cond: function (S) { return !!S.flags.longFirst; },
      title: '한 편에 닷새',
      text: '긴 영상에 집중한 뒤로 시청 시간은 쌓이지만 한 편을 만드는 데 닷새가 걸립니다. 올리는 간격이 길어져 새 구독자는 천천히 늘고 있습니다.',
      choices: [
        { label: '올리는 요일을 정하고 분량을 줄인다', fx: { hp: -2, trust: 1 } },
        { label: '긴 영상에서 잘라 낸 장면을 쇼츠로 올린다', fx: { hp: -3, subs: 80 } },
        { label: '간격이 길어져도 한 편에 시간을 더 들인다', fx: { hp: -3, skill: 1.5, chara: 1 } }
      ] },
    { id: 'shortsMix', year: 3, week: 28, tag: '쇼츠', vfix: true, cond: function (S) { return !!S.flags.shortsLink; },
      title: '쇼츠와 긴 영상 두 갈래',
      text: '쇼츠로 긴 영상을 알리다 보니 한 주에 편집할 일이 두 배가 되었습니다. 쇼츠 편집이 밀리면 긴 영상 조회도 같이 줄어드는 느낌입니다.',
      choices: [
        { label: '쇼츠는 긴 영상에서 하이라이트만 잘라 낸다', fx: { hp: -3, subs: 50 } },
        { label: '쇼츠 하루, 긴 영상 하루로 요일을 나눈다', fx: { hp: -4, trust: 1, skill: 0.5 } },
        { label: '한 달 동안 쇼츠를 쉬고 긴 영상만 올린다', fx: { hp: 1, subs: -60 } }
      ] },
    /* 줄기 3 · 협찬 표시: 시작 창 sponsorMark(4년차) → 5년차 (hiddenAd 갈래는 기존 backAd) */
    { id: 'adOpenCost', year: 5, week: 20, tag: '협찬', vfix: true, cond: function (S) { return !!S.flags.adOpen; },
      title: '표시를 지키는 업체만 남았습니다',
      text: '광고 표시를 영상 첫머리와 제목에 단 뒤로 협찬 문의가 줄었습니다. 남은 곳은 표시 위치를 그대로 지켜 주는 업체 두 곳입니다.',
      choices: [
        { label: '두 곳과 분기마다 정기 협찬을 맺는다', fx: { coin: 30, hp: -3 }, flag: 'sponRegular' },
        { label: '한 곳과만 맺고 나머지는 거절한다', fx: { coin: 20, trust: 1 } },
        { label: '협찬 기준과 단가를 영상 설명란에 공개한다', fx: { hp: -2, trust: 2 },
          out: [{ p: 0.5, fx: { coin: 30 }, news: '기준을 읽고 연락한 업체가 두 곳 생겼습니다.' }, { p: 0.5, fx: {}, news: '문의는 늘지 않았습니다.' }] }
      ] },
    { id: 'noSponThin', year: 5, week: 20, tag: '협찬', vfix: true, cond: function (S) { return !!S.flags.noSpon; },
      title: '협찬을 받지 않는 채널',
      text: '협찬을 받지 않은 뒤로 채널로 버는 돈은 광고 수익뿐입니다. 비슷한 구독자 수의 채널들은 협찬받은 장비로 영상 화질을 올렸습니다.',
      choices: [
        { label: '영상 설명란에 후원 안내를 붙인다', fx: { hp: -1 },
          out: [{ p: 0.6, fx: { coin: 25 }, news: '후원이 조금씩 들어왔습니다.' }, { p: 0.4, fx: { trust: -1 }, news: '영상에서 돈 이야기가 늘었다는 댓글이 달렸습니다.' }] },
        { label: '협찬 기준을 세워 다시 받아 본다', fx: { hp: -3, coin: 20 } },
        { label: '지금 장비로 계속한다', fx: { hp: 1, chara: 1 } }
      ] }
  );
  Object.assign(D.FLAGS, { faceOff: {}, shortsLink: {}, faceFan: { gain: { chara: 0.04 } }, avatar: { gain: { chara: 0.04 } }, sponRegular: { gain: { coin: 0.25 } } });

  /* 앞 선택을 읽는 창 글 */
  function dl(id) { for (var i = 0; i < D.DILEMMAS.length; i++) if (D.DILEMMAS[i].id === id) return D.DILEMMAS[i]; return null; }
  (function () {
    dl('firstFace').choices[2].flag = 'faceOff';
    dl('shortsLong').choices[2].flag = 'shortsLink';
    var d = dl('bossKnows');
    d.alt = (d.alt || []).concat([{ when: function (S) { return !!S.flags.faceFan; }, text: '옆 팀 대리가 점심시간에 내 영상을 틀었습니다. 장 보다 찍은 사진이 퍼진 뒤라 얼굴을 아는 사람도 늘었습니다. 회사 취업 규칙에는 다른 일로 돈을 벌면 미리 알리라고 적혀 있습니다.' }]);
  })();

  /* 결말 글 조각: g = start · choice · stem · person */
  function CHS(id) { return function (S) { return S.chose ? S.chose['d:' + id] : undefined; }; }
  function CHA(id) { return function (S) { return S.chose ? S.chose['a:' + id] : undefined; }; }
  function REL(id) { return function (S) { return (S.rel[id] || 0) >= 4 && !(S.vary && (S.vary.offP || []).indexOf(id) >= 0); }; }
  function PICK(id, list) { return function (S) { var i = CHS(id)(S); return list[i] || list[0]; }; }
  function PICKA(id, list) { return function (S) { var i = CHA(id)(S); return list[i] || list[0]; }; }
  D.END_BITS = [
    { g: 'start', id: 'phone', when: SW('gear', 'phone'), text: '첫 영상은 휴대폰 하나로 찍었습니다.' },
    { g: 'start', id: 'alone', when: SW('near', 'alone'), text: '시작할 때 곁에 영상을 같이 봐 줄 사람이 없어 댓글도 혼자 읽었습니다.' },
    { g: 'start', id: 'design', when: SW('past', 'design'), text: '디자인 일을 하던 사람이라 썸네일은 처음부터 직접 만들었습니다.' },
    { g: 'start', id: 'office', when: SW('past', 'office'), text: '사무 일을 하던 사람이라 제작비를 날짜별로 적어 두는 일은 낯설지 않았습니다.' },
    { g: 'choice', id: 'dawnAdvice', when: function (S) { return !!S.flags.dawnAdvice; }, text: '첫 채널을 연 예전 시청자에게 영상 의견을 길게 써 보낸 일이 있었고, 그 뒤로도 가끔 편집 질문이 왔습니다.' },
    { g: 'choice', id: 'subswap', when: function (S) { return !!S.flags.subswap; }, text: '구독자 맞구독 단체방에 들어가 구독자를 한꺼번에 늘린 적이 있습니다.' },
    { g: 'choice', id: 'bait', when: function (S) { return !!S.flags.bait; }, text: '조회를 위해 과장한 썸네일을 쓴 적이 있습니다.' },
    { g: 'choice', id: 'camLoan', when: function (S) { return !!S.flags.camLoan; }, text: '카메라는 12개월 할부로 샀습니다.' },
    { g: 'choice', id: 'taxPro', when: function (S) { return !!S.flags.taxPro; }, text: '5월 세금 신고는 세무사에게 맡겼습니다.' },
    { g: 'choice', id: 'mcnRead', when: function (S) { return !!S.flags.mcnRead; }, text: 'MCN 계약서 초안은 변호사 상담을 받고 읽었습니다.' },
    { g: 'choice', id: 'aiOpen', when: function (S) { return !!S.flags.aiOpen; }, text: '광고에 쓴 AI 가상 인물은 AI라고 밝혔습니다.' },
    { g: 'choice', id: 'merch', when: function (S) { return !!S.flags.merch; }, text: '채널 이름을 넣은 티셔츠를 300장 먼저 찍었습니다.' },
    { g: 'choice', id: 'paused', when: function (S) { return !!S.flags.paused; }, text: '번아웃으로 한 달 쉰다는 공지를 올린 적이 있습니다.' },
    { g: 'stem', id: 'faceOn', when: function (S) { return !!S.flags.faceOn && CHS('faceKnown')(S) !== undefined; },
      text: PICK('faceKnown', ['얼굴을 보이기 시작한 뒤 길에서 알아본 시청자와 사진을 같이 찍었습니다.', '얼굴을 보이기 시작한 뒤 길에서 알아보는 시청자에게는 짧게 인사만 했습니다.', '얼굴을 보이기 시작한 뒤 밖에서는 모자와 마스크를 쓰고 다녔습니다.']) },
    { g: 'stem', id: 'voiceOnly', when: function (S) { return !!S.flags.voiceOnly && CHS('voiceMore')(S) !== undefined; },
      text: PICK('voiceMore', ['목소리만 내는 채널에서 손과 뒷모습만 나오게 찍기 시작했습니다.', '목소리만 내는 채널에 그림 캐릭터를 만들어 얼굴 자리에 넣었습니다.', '목소리만 내는 채널로 남겠다고 공지했습니다.']) },
    { g: 'stem', id: 'faceOff', when: function (S) { return !!S.flags.faceOff && CHS('faceOffCollab')(S) !== undefined; },
      text: PICK('faceOffCollab', ['얼굴도 목소리도 없는 채널로 합방을 하며 화면과 자막으로만 나왔습니다.', '얼굴 없는 채널로 합방에는 목소리만 빌려주었습니다.', '얼굴도 목소리도 없는 채널로 남아 합방 제안은 거절했습니다.']) },
    { g: 'stem', id: 'shortsFirst', when: function (S) { return !!S.flags.shortsFirst && CHS('shortsOnly')(S) !== undefined; },
      text: PICK('shortsOnly', ['쇼츠를 늘린 뒤 쇼츠 설명에 긴 영상 주소를 붙였습니다.', '쇼츠를 늘린 뒤 긴 영상을 한 달에 한 편 더 올렸습니다.', '쇼츠만 계속 올렸고 수익 창출에 필요한 시청 시간은 더디게 쌓였습니다.']) },
    { g: 'stem', id: 'longFirst', when: function (S) { return !!S.flags.longFirst && CHS('longGrind')(S) !== undefined; },
      text: PICK('longGrind', ['긴 영상에 집중하면서 올리는 요일을 정하고 분량을 줄였습니다.', '긴 영상에 집중하면서 잘라 낸 장면을 쇼츠로 따로 올렸습니다.', '긴 영상에 집중하면서 한 편에 더 많은 시간을 들였습니다.']) },
    { g: 'stem', id: 'shortsLink', when: function (S) { return !!S.flags.shortsLink && CHS('shortsMix')(S) !== undefined; },
      text: PICK('shortsMix', ['쇼츠와 긴 영상을 함께 올리면서 쇼츠는 하이라이트만 잘라 냈습니다.', '쇼츠와 긴 영상을 함께 올리면서 요일을 나눠 정했습니다.', '쇼츠와 긴 영상을 함께 올리다가 한 달 동안 쇼츠를 쉬었습니다.']) },
    { g: 'stem', id: 'adOpen', when: function (S) { return !!S.flags.adOpen && CHS('adOpenCost')(S) !== undefined; },
      text: PICK('adOpenCost', ['협찬 영상의 광고 표시를 첫머리와 제목에 달았고 표시를 지켜 주는 두 업체와 정기 협찬을 맺었습니다.', '협찬 영상의 광고 표시를 첫머리와 제목에 달았고 한 업체와만 협찬을 이어 갔습니다.', '협찬 영상의 광고 표시를 첫머리와 제목에 달았고 협찬 기준과 단가를 공개했습니다.']) },
    { g: 'stem', id: 'hiddenAd', when: function (S) { return !!S.flags.hiddenAd && CHS('backAd')(S) !== undefined; },
      text: PICK('backAd', ['협찬 광고 표시를 더보기에만 적었다가 지적을 받고 사과 영상을 올렸습니다.', '협찬 광고 표시를 더보기에만 적었다가 지적을 받고 표시만 조용히 고쳤습니다.', '협찬 광고 표시를 더보기에만 적었다가 지적을 받았지만 아무 말도 하지 않았습니다.']) },
    { g: 'stem', id: 'noSpon', when: function (S) { return !!S.flags.noSpon && CHS('noSponThin')(S) !== undefined; },
      text: PICK('noSponThin', ['첫 협찬을 받지 않았고 영상 설명란에 후원 안내를 붙였습니다.', '첫 협찬을 받지 않다가 기준을 세워 다시 받았습니다.', '첫 협찬을 받지 않고 지금 장비로 계속했습니다.']) },
    { g: 'person', id: 'park', when: function (S) { return REL('park')(S) && CHA('park3')(S) !== undefined; },
      text: PICKA('park3', ['승진한 {p:manager}의 부서 행사 영상은 편집을 맡아 해 주었습니다.', '승진한 {p:manager}의 부서 행사 영상은 편집자 {p:mate}를 소개했습니다.', '승진한 {p:manager}의 부서 행사 영상 부탁은 일정이 안 된다고 답했습니다.']) },
    { g: 'person', id: 'jiwoo', when: function (S) { return REL('jiwoo')(S) && CHA('jiwoo3')(S) !== undefined; },
      text: PICKA('jiwoo3', ['{p:mate}가 연 작은 편집 사무실의 첫 의뢰인 자리에 내 채널 이름을 걸었습니다.', '{p:mate}가 연 작은 편집 사무실에는 개업 선물을 보냈습니다.', '{p:mate}가 연 작은 편집 사무실에 놀러 갔습니다.']) },
    { g: 'person', id: 'han', when: function (S) { return REL('han')(S) && CHA('han3')(S) !== undefined; },
      text: PICKA('han3', ['{p:agency}와는 재계약 때 조건을 꼼꼼히 따졌습니다.', '{p:agency}와는 재계약을 그대로 이어 갔습니다.', '{p:agency}에게는 독립 운영 이야기를 꺼내 본 적이 있습니다.']) },
    { g: 'person', id: 'dawn', when: function (S) { return REL('dawn')(S) && CHA('dawn3')(S) !== undefined; },
      text: PICKA('dawn3', ['{p:student}가 연 첫 채널의 첫 영상에 첫 댓글을 달았습니다.', '{p:student}가 연 첫 채널의 영상에 의견을 보냈습니다.', '{p:student}가 연 첫 채널을 커뮤니티에 소개했습니다.']) }
  ];
  D.BRANCHES = [
    { id: 'faceOn', when: function (S) { return !!S.flags.faceOn; } }, { id: 'voiceOnly', when: function (S) { return !!S.flags.voiceOnly; } }, { id: 'faceOff', when: function (S) { return !!S.flags.faceOff; } },
    { id: 'shortsFirst', when: function (S) { return !!S.flags.shortsFirst; } }, { id: 'longFirst', when: function (S) { return !!S.flags.longFirst; } }, { id: 'shortsLink', when: function (S) { return !!S.flags.shortsLink; } },
    { id: 'adOpen', when: function (S) { return !!S.flags.adOpen; } }, { id: 'hiddenAd', when: function (S) { return !!S.flags.hiddenAd; } }, { id: 'noSpon', when: function (S) { return !!S.flags.noSpon; } }
  ];

  root.YOUTUBER_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
