/* 첫 소대 · 장교 모드의 문구와 숫자는 모두 이 파일에서 고칩니다. 전역 이름은 OFFICER_DATA 입니다.

   다른 모드와 같은 키
     T, MONTHS, SEASON, BAL, COLLAPSE, TASKS, TUTORIAL, TUTORIAL_DONE, SCENE, STAGES, SKIPS, CARDS, WARN_EVENTS, KNOWHOW,
     FLAGS, GOALS, DILEMMAS, TERMS, EVENTS, FORK, LOW, LETTERS, LETTER_TAGS, TITLES, BOOK
   이 모드에만 있는 키
     POSTS   대표 해마다 계급·자리 이름(진급 결과에 따라 pack 이 고름)
     TITLES_BY_TIER  할 일 제목(소대장·중대장·참모·대대장 단계마다 다른 목록)
     GAP     「빈자리」 창: 빈 칸 × 빠진 까닭, 단계마다 누가 "쉬는 사람"인지
     ACC     「사고 보고」 창: 경상·물자 사고 다섯 종류 × 단계
     STYLES  지휘 방식(2년차부터), HOMES 사는 곳(5년차부터)
     LEAN    선택 성향 네 가지(결말 칭호 앞말)
     END     결말 문장

   수치 키 이름
     hp 체력, skill 지휘력(성장 단계), eval 평정(위에서 보는 나), trust 신뢰(아래에서 보는 나), fam 가족, safe 안전(낮을수록 사고가 남),
     crew 가용 인원(pack 이 주마다 채움). 기록 acc 사고 보고(건), study 교육 성적, drills 마친 훈련. 통장은 S.coin(가게 물건에만 씀).

   선택지 꼬리표
     lean: 'rule' 원칙·보고 | 'people' 사람 먼저 | 'mission' 임무·평가 먼저 | 'self' 나·가족 먼저
     honest: true  정식으로 보고한 선택(감사 때 돌아옴)
     cover: {id, p, eval}  덮은 선택(그해 뒤 감사부터 p 확률로 드러나 평정이 깎이고 진급이 한 번 막힘. 두 번 드러나면 징계 전역)
     end: 'quit' | 'ltc' | 'maj20' | 'honor'  그해 끝에 결말로 가는 선택

   주 번호는 이 파일에서 모두 1부터(한 해 48주, 3월 첫 주 = 1). 쉬는 달은 2월(45~48주, 설 연휴와 연가). 8월 셋째·넷째 주(23~24주)는 연합연습 주간.
   부대·사람 이름은 모두 지어낸 것입니다(청솔대대, 솔뫼여단, 한마루대대, 가람사령부). 확률·평정·인원 숫자는 게임용 값입니다.
*/
(function (root) {
  var D = {};

  /* ---------- 화면 문구 ---------- */
  D.T = {
    title: '첫 소대',
    sub: '소위 계급장을 달고 서른 명 남짓한 소대를 처음 맡습니다.',
    question: '3월 첫 주, 청솔대대 3중대 행정반에 짐을 풀었습니다. 오늘부터 2소대장입니다.',
    start: '시작하기', cont: '이어 하기', records: '지난 기록', noRecord: '',
    year: '년차', termNews: '용어 도감',
    hp: '체력', skill: '지휘력', eval: '평정', trust: '신뢰', fam: '가족', safe: '안전', crew: '가용',
    acc: '사고 보고', study: '교육 성적', drills: '마친 훈련',
    speedPause: 'Ⅱ',
    nav: { room: '부대', tasks: '할 일', growth: '성장', deep: '깊게 보기', book: '제도 도감' },
    taskGood: '제대로', taskQuick: '빨리',
    goodHint: '간부가 직접 메우고 꼼꼼히 합니다. 체력이 더 들고 평정·안전이 오릅니다.',
    quickHint: '있는 인원으로 돌려 막습니다. 체력은 덜 들지만 가끔 사고 위험이나 다시 할 일이 생깁니다.',
    weeksLeft: '주 남음', overdue: '마감 지남',
    semHead: '이번 반기에 시간을 어디에 쓸까요',
    semBody: '많이 고를수록 체력이 더 듭니다.',
    semDone: '이대로 갑니다', semCost: '이번 반기 주마다 체력', semOverlap: '겹침', semNow: '이번 반기', semNone: '고른 것 없음',
    firstHead: '소대장 첫 달을 마쳤습니다',
    firstBody: '이제 교육훈련·점검·당직이 정해진 날 없이 들어옵니다. 인원표의 빈칸도 함께 봅니다.',
    ok: '계속', next: '다음', offWeek: '설 연휴',
    collapseHead: '몸이 먼저 멈췄습니다',
    collapseBody: '당직을 서고 이어서 오전 일과까지 했습니다. 점심시간에 사무실 의자에서 일어나지 못했습니다.',
    collapseBodies: [
      '당직을 서고 이어서 오전 일과까지 했습니다. 점심시간에 사무실 의자에서 일어나지 못했습니다.',
      '한낮 훈련장에서 머리가 어지러워 의무대로 갔습니다. 군의관이 오늘은 숙소에서 쉬라고 합니다.',
      '아침 점호 뒤 허리를 펴지 못했습니다. 지난주 짐을 나르다 다친 곳이 덧났습니다.',
      '며칠째 귀에서 소리가 납니다. 진료를 받으니 잠이 모자라서라는 말을 들었습니다.',
      '같은 증상으로 다시 의무대에 왔습니다. 군의관이 지난 진료 기록을 보며 최근 당직 횟수를 묻습니다.'
    ],
    sick: '병가 3주',
    sickNote: '3주 동안 쉬며 회복합니다. 밀린 일은 다른 간부가 나눠 맡고 평정이 조금 깎입니다. 한 해에 한 번만 쓸 수 있습니다.',
    sickUsed: '올해는 이미 병가를 썼습니다.',
    sickNews: '병가를 냈습니다. 다른 간부들이 내 일을 나눠 맡았습니다.',
    leave: '반기 동안 보직 쉬기',
    leaveNote: '군의관 소견으로 이번 반기 남은 기간 보직에서 빠져 치료합니다. 그해 목표와 진급 심사에 불리합니다.',
    leaveNews: '이번 반기는 보직에서 빠져 치료를 받습니다.',
    backFromSick: '다시 출근했습니다.',
    yearEndHead: '년차를 마쳤습니다',
    letter: '올해 들은 한마디', knowHead: '올해 얻은 노하우', knowBody: '한 장을 고릅니다.',
    assignHead: '올해를 어떻게 꾸려 갈까요', assignBody: '지휘 방식과 사는 곳을 고릅니다.',
    styleLabel: '지휘 방식', homeLabel: '사는 곳', styleNow: '올해 지휘 방식', homeNow: '올해 사는 곳',
    fixedDuty: '이미 정해졌습니다', assignGo: '이렇게 합니다',
    skipHead: '세월', skipGo: '다음 해로',
    forkHead: '7년차, 갈림길',
    forkBody: '임용 5년이 되는 해입니다. 어디서 복무를 이어 갈지, 여기서 전역할지 정합니다.',
    forkGo: '이 길로 갑니다',
    endHead: '복무를 마쳤습니다',
    newGame: '새 게임', restYears: '쉬어 간 해', sickCount: '쉬어 간 횟수',
    stage: '단계', realTag: '실제 제도', warnTag: '예고했던 일', dilemmaPrefix: '', none: '없음',
    restYearMark: '보직에서 빠진 해', lockedTip: '',
    bookHead: '제도 도감', growthHead: '성장', tasksHead: '할 일', deepHead: '깊게 보기',
    taskDone: '제대로 처리', taskPassed: '빨리 넘김', taskMissed: '일정 놓침', missed: '일정 놓침', riskHit: '뒤탈이 생겼습니다',
    knowOwned: '가진 노하우', roomItems: '부대에 생긴 것', nextStage: '다음 단계까지',
    stars: '복무 기록', tutDone: '마쳤습니다', laterWord: '나중에', nothing: '',
    lateTask: '빨리 넘긴 일이 다시 돌아왔습니다.',
    /* 인원·안전 */
    crewLine: '가용 {a}/{c}명',
    safeWords: ['위험', '주의', '보통', '안전'],
    shortNews: '이번 주 인원표에 빈칸이 {n}개입니다.',
    /* 진급·선발 */
    rankNames: { '2lt': '소위', '1lt': '중위', cpt: '대위', maj: '소령', ltc: '중령' },
    promoHead: '진급 가능성', promoWords: ['낮음', '보통', '높음'],
    selHead: '장기복무 선발', selOk: '장기복무 장교로 선발되었습니다. 의무복무 10년이 시작됩니다.',
    selNo: '장기복무 선발 명단에 이름이 없었습니다. 복무를 연장해 한 번 더 지원합니다.',
    selNo2: '두 번째 장기복무 선발에서도 이름이 없었습니다. 의무복무를 마치고 전역합니다.',
    selNoLast: '장기복무 선발 명단에 이름이 없었습니다. 의무복무를 마치고 전역합니다.',
    majOk: '소령 진급 예정자 명단에 이름이 올랐습니다.', majNo: '소령 진급 명단에 이름이 없었습니다.',
    majNo2: '두 번째 소령 진급에서도 이름이 없었습니다. 위관 근속정년에 걸립니다.',
    ltcOk: '중령 진급 예정자 명단에 이름이 올랐습니다.', ltcNo: '중령 진급 명단에 이름이 없었습니다.',
    blockNews: '감사에서 드러난 일이 이번 심사 평가에 들어갔습니다.',
    /* 감사 */
    auditHead: '감사 결과',
    auditFound: '감사에서 {what} 일이 드러났습니다. 평정이 깎이고 다음 진급·선발 심사에 불리하게 들어갑니다.',
    auditHonest: '그동안 정식으로 보고해 둔 기록이 있어 감사가 짧게 끝났습니다.',
    auditClean: '올해 감사는 지적 없이 끝났습니다.',
    /* 해 끝 줄 */
    yearAcc: '올해 사고 보고', yearDrills: '올해 마친 훈련', yearShort: '빈칸이 가장 많던 주', rankNow: '계급',
    endLeanHead: '고른 쪽'
  };

  /* ---------- 달력 ---------- */
  D.MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];
  D.SEASON = { vac: [2], ufs: [23, 24] };

  /* ---------- 숫자 균형 [설계] ---------- */
  D.BAL = {
    weeksPerMonth: 4,
    regen: 2.6, vacRegen: 12, stageRegen: 0.22,
    pendingStress: 0.35,
    evalCarry: 0.3, evalBase: 55, trustCarry: 0.3, trustBase: 55,
    sickHp: 55, leaveHp: 100, sickEval: -6,
    stages: [0, 40, 110, 220, 370, 560],
    /* 할 일 생김(단계마다 FLAGS 의 st_* 가 배율을 곱함) */
    rates: { drill: 0.13, check: 0.10, duty: 0.12, talk: 0.11, paper: 0.12, work: 0.07, family: 0.05 },
    monthBusy: { 3: 1.3, 4: 1.1, 5: 1.0, 6: 1.0, 7: 0.9, 8: 1.2, 9: 1.2, 10: 1.1, 11: 1.0, 12: 1.0, 1: 0.8, 2: 0.3 },
    lowTrustAt: 30, lowRate: 0.12,
    /* 인원 */
    cap: [31, 124, 460, 460], capStaff: 46,
    shortBase: 0.065, shortSummer: 0.03, shortUfs: 0.04, shortWinter: 0.02, shortNoise: 0.035,
    shortDrain: 40, safeTo: 46, safeDrift: 0.02,       // 빈칸 비율이 10%를 넘는 만큼 주마다 안전이 깎임(× 이 값)
    gapAt: 0.145, gapMax: 1, gapGap: 8, // 「빈자리」 창: 빈칸 비율 문턱, 한 해 최대, 창 사이 최소 주
    accAt: [62, 42, 22],  // 안전이 이 값 아래로 내려가면 「사고 보고」(한 해 문턱마다 한 번)
    auditWeek: 40, auditFrom: 3,
    /* 선발·진급 확률 [설계]: base + 평정·지휘력·교육 성적 */
    sel: { base: 0.98, eval: 0.01, lv: 0.05, study: 0.004, civ: -0.1, col: -0.1 },
    maj: { base: 0.52, eval: 0.01, lv: 0.04, study: 0.002, col: -0.1 },
    ltc: { base: 0.36, eval: 0.01, lv: 0.04, trust: 0.004, col: -0.1 },
    skipCoin: 0.6,
    honestEval: 3       // 정식 보고 한 건이 다음 감사 때 돌려주는 평정
  };
  D.COLLAPSE = { sickWeeks: 3 };

  /* ---------- 할 일 일곱 ---------- */
  /* 제목은 TITLES_BY_TIER 에서 단계마다 바뀝니다. 여기 titles 는 처음 화면용. */
  D.TASKS = {
    drill: { name: '교육훈련', icon: 'run',
      good: { hp: -6, eval: 1, skill: 1.6, safe: 2, drills: 1 }, quick: { hp: -2, risk: { p: 0.4, safe: -6, trust: -2, news: '서둘러 마친 훈련에서 병사 한 명이 넘어졌습니다. 다행히 크게 다치지는 않았습니다.' } },
      miss: { hp: -8, eval: -4, safe: -4 }, titles: ['각개전투 반복 교육'] },
    check: { name: '인원·장비 점검', icon: 'check',
      good: { hp: -4, safe: 3, skill: 0.6 }, quick: { hp: -1, risk: { p: 0.35, eval: -3, spawn: 'check', news: '장부와 실제 수량이 하나 맞지 않습니다. 다시 세야 합니다.' } },
      miss: { hp: -7, eval: -3, safe: -5 }, titles: ['총기 손질 점검'] },
    duty: { name: '당직·경계', icon: 'door',
      good: { hp: -7, eval: 1, skill: 0.8 }, quick: { hp: -3, risk: { p: 0.3, safe: -5, eval: -2, news: '순찰 기록에 한 시간이 비었습니다. 당직 일지를 다시 씁니다.' } },
      miss: { hp: -9, eval: -6 }, titles: ['주말 당직사관'] },
    talk: { name: '면담', icon: 'heart',
      good: { hp: -3, trust: 3, safe: 2, skill: 0.8 }, quick: { hp: -1, risk: { p: 0.4, trust: -3, news: '짧게 끝낸 면담 뒤에 그 병사가 말을 아낍니다.' } },
      miss: { hp: -6, trust: -5, safe: -3 }, titles: ['전입 병사 첫 면담'] },
    paper: { name: '행정·보고', icon: 'doc',
      good: { hp: -4, eval: 2, skill: 0.6 }, quick: { hp: -1, risk: { p: 0.35, eval: -2, spawn: 'paper', news: '올린 보고가 숫자 한 칸 때문에 반려되었습니다.' } },
      miss: { hp: -7, eval: -5 }, titles: ['주간 교육 결과 보고'] },
    work: { name: '작업·시설', icon: 'wrench',
      good: { hp: -5, trust: 1, safe: 1, skill: 0.6 }, quick: { hp: -2, risk: { p: 0.3, safe: -5, news: '작업 중 사다리가 미끄러졌습니다. 다친 사람은 없습니다.' } },
      miss: { hp: -7, eval: -3 }, titles: ['생활관 보수'] },
    family: { name: '집안일', icon: 'room',
      good: { hp: -3, fam: 3 }, quick: { hp: -1, risk: { p: 0.4, fam: -3, news: '통화를 짧게 끊었더니 서운했다는 문자가 왔습니다.' } },
      miss: { hp: -6, fam: -5 }, titles: ['부모님께 안부 전화'] }
  };
  /* 단계 0 소대장(1~3년차), 1 중대장(5~7), 2 참모(10~16), 3 대대장(20). 휴대폰에서 줄임표가 안 나게 14자 안쪽 */
  D.FAMILY_SOLO = ['부모님께 안부 전화', '친구 결혼식 일정 맞추기', '부모님 병원 동행', '휴가 날짜 맞추기', '명절 귀성 기차표'];
  D.TITLES_BY_TIER = {
    drill: [
      ['각개전투 반복 교육', '야간 사격 준비', '구급법 실습', '분대 전투 연습', '행군 전 발 관리 교육', '경계 근무 요령 교육'],
      ['중대 전술 훈련 계획', '소대장 교육 점검', '사격 측정 준비', '중대 야외 훈련', '분대장 교육', '안전 통제관 회의'],
      ['훈련 일정 조정', '훈련 평가 준비 회의', '예하 부대 훈련 점검', '연습 기간 계획 검토', '교관 교육 준비'],
      ['대대 전술 훈련 참관', '중대장 훈련 계획 검토', '훈련 평가 사전 점검', '혹한기 훈련 계획', '대대 사격 측정 참관']
    ],
    check: [
      ['총기 손질 점검', '방탄 헬멧 끈 점검', '차량 일일 점검', '생활관 소화기 점검', '물품 장부 맞추기'],
      ['중대 장비 정기 점검', '탄약고 출입 기록 확인', '차량 운행 일지 확인', '중대 물자 청구 확인', '보급품 수량 대조'],
      ['장비 현황 집계', '정비 계획 검토', '물자 감사 준비', '안전 점검표 정리'],
      ['대대 안전 점검 순회', '정비고 점검', '물자 감사 결과 확인', '차량 안전 교육 확인']
    ],
    duty: [
      ['주말 당직사관', '위병소 순찰', '야간 순찰', '휴일 당직', '불침번 확인'],
      ['중대 당직 순번 짜기', '휴일 당직 근무', '야간 경계 점검', '비상 연락망 확인'],
      ['당직 참모', '상황실 야간 근무', '비상소집 훈련 점검', '휴일 상황 근무'],
      ['주말 대대 순회', '비상소집 점검', '야간 위병소 확인', '휴일 지휘 근무']
    ],
    talk: [
      ['전입 병사 첫 면담', '휴가 복귀 면담', '부소대장과 차 한잔', '분대장 면담', '고충 상담 연계'],
      ['소대장 면담', '하사 진로 면담', '행정보급관과 일 나누기', '전입 간부 면담', '병사 고충 확인'],
      ['후배 장교 고충 듣기', '전입 장교 면담', '간부 숙소 민원 듣기', '하사 장기 선발 상담'],
      ['중대장 넷 면담', '간부 진로 면담', '부사관 대표 간담회', '전역 예정 간부 상담']
    ],
    paper: [
      ['주간 교육 결과 보고', '물자 청구서', '회의 자료', '휴가 계획표', '훈련 결과 보고서'],
      ['중대 월간 보고', '간부 근무평정 초안', '사고 예방 계획서', '중대 예산 집행 보고'],
      ['훈련 계획서', '상급 부대 보고 자료', '인원 현황 보고', '연습 기간 계획 보고', '정책 자료 검토'],
      ['지휘 보고 자료', '중대장 평정 쓰기', '상급 부대 회의 자료', '대대 연간 계획']
    ],
    work: [
      ['제설 작업', '생활관 보수', '사격장 정비', '연병장 배수로 정리', '훈련장 표지 바꾸기'],
      ['중대 막사 보수', '사격장 안전 표지 정비', '제설 장비 점검', '창고 정리'],
      ['시설 보수 계획', '훈련장 정비 협조', '숙소 배정 정리'],
      ['막사 보수 현장 확인', '대대 제설 지휘', '시설 공사 협의']
    ],
    family: [
      ['부모님께 안부 전화', '이사 짐 정리', '친구 결혼식 일정 맞추기', '부모님 병원 동행', '휴가 날짜 맞추기'],
      ['이사 견적', '배우자 병원 동행', '가족 저녁 약속', '부모님 병원 동행', '관사 하자 신고'],
      ['아이 학교 상담', '아이 전학 서류', '배우자 생일', '부모님 병원 동행', '주말 귀가 기차표'],
      ['아이 진학 상담', '부모님 병원 동행', '가족 여행 날짜 맞추기', '관사 이사 정리']
    ]
  };

  /* ---------- 첫 안내 8단계 (1년차 3월) ---------- */
  D.TUTORIAL = [
    { id: 'arrive', icon: 'room', scene: 'arrive', name: '전입 신고', btn: '신고하기',
      what: '중대장에게 전입 신고를 하고 행정반 책상에 명패를 놓습니다.',
      why: '소대장 자리가 정해져야 소대원이 보고할 곳을 압니다.' },
    { id: 'roster', icon: 'board', scene: 'roster', name: '인원 파악', btn: '인원표 보기',
      what: '소대 31명 가운데 휴가·교육·진료로 빠진 사람을 인원표에 빨간 자석으로 붙입니다.',
      why: '인원표의 정원과 오늘 움직일 수 있는 사람 수는 다릅니다.' },
    { id: 'meet', icon: 'team', scene: 'meet', name: '부소대장과 첫 이야기', btn: '이야기하기',
      what: '8년차 부소대장에게 소대가 해 온 훈련 순서를 듣습니다.',
      why: '이 소대의 훈련 순서는 부소대장이 가장 잘 압니다.' },
    { id: 'plan', icon: 'note', scene: 'plan', name: '교육 계획 세우기', btn: '계획 쓰기',
      what: '다음 달 소대 교육 계획을 주 단위로 나눠 씁니다.',
      why: '계획이 있어야 빠진 사람이 있을 때 무엇을 미룰지 정할 수 있습니다.' },
    { id: 'drill', icon: 'run', scene: 'drill', name: '첫 교육훈련', btn: '훈련하기',
      what: '연병장에서 분대별로 기본 동작을 반복합니다. 쉬는 시간과 물을 먼저 챙깁니다.',
      why: '처음 맡은 훈련에서 사고가 나지 않아야 다음 훈련을 믿고 맡깁니다.' },
    { id: 'check', icon: 'check', scene: 'check', name: '장비 점검', btn: '점검하기',
      what: '장비 점검표를 들고 소대 물품 수량을 장부와 맞춥니다.',
      why: '수량이 맞지 않으면 찾을 때까지 다른 일을 할 수 없습니다.' },
    { id: 'duty', icon: 'door', scene: 'duty', name: '첫 당직', btn: '당직 서기',
      what: '당직사관으로 밤새 순찰하고 당직 일지를 씁니다.',
      why: '밤사이 일은 당직 일지로 다음 날 사람들에게 전해집니다.' },
    { id: 'talk', icon: 'heart', scene: 'talk', name: '첫 병사 면담', btn: '면담하기',
      what: '전입 온 병사와 면담 탁자에 마주 앉아 집과 몸 상태를 묻습니다.',
      why: '병사가 말하기 어려운 일은 첫 면담에서 나오는 경우가 많습니다.' }
  ];
  D.TUTORIAL_DONE = '소대장 첫 달을 마쳤습니다.';

  /* ---------- 부대에 놓이는 물건(장면 키) ---------- */
  D.SCENE = [
    { id: 'arrive', name: '명패', step: 'arrive' },
    { id: 'roster', name: '인원 자석판', step: 'roster' },
    { id: 'meet', name: '부소대장 자리', step: 'meet' },
    { id: 'plan', name: '교육 계획 파일', step: 'plan' },
    { id: 'drill', name: '연병장 훈련 표지', step: 'drill' },
    { id: 'check', name: '장비 점검표', step: 'check' },
    { id: 'duty', name: '당직 책상', step: 'duty' },
    { id: 'talk', name: '면담 탁자', step: 'talk' },
    { id: 'books', name: '교범 책장', when: { study: 20 } },
    { id: 'trophy', name: '훈련 우수 상패', when: { drills: 40 } },
    { id: 'cert', name: '표창 액자', when: { honest: 2 } },
    { id: 'postcard', name: '전역한 병사의 엽서', when: { flag: 'parkHeard' } }
  ];

  /* ---------- 대표 해 ---------- */
  D.STAGES = [
    { id: 'y1', year: 1, short: '1', goal: '처음 맡은 소대원들의 믿음을 얻습니다.', opens: ['안내 8단계', '할 일 일곱 가지', '인원표·안전'] },
    { id: 'y2', year: 2, short: '2', goal: '평정을 쌓고 장기복무 지원을 정합니다.', opens: ['지휘 방식 고르기', '장기복무 지원', '군사교육 준비 카드'] },
    { id: 'y3', year: 3, short: '3', goal: '장기복무 선발 심사를 받습니다.', opens: ['부중대장', '감사', '첫 참모 일'] },
    { id: 'y5', year: 5, short: '5', goal: '중대를 맡아 사고 보고 없이 한 해를 보냅니다.', opens: ['사는 곳 고르기', '간부 칸이 생긴 인원표'] },
    { id: 'y7', year: 7, short: '7', goal: '전술훈련 평가를 통과하고 갈 길을 정합니다.', opens: ['전역 지원 기회', '갈림길'] },
    { id: 'y10', year: 10, short: '10', goal: '소령 진급 심사를 받습니다.', opens: ['길마다 다른 일', '소령 진급'] },
    { id: 'y12', year: 12, short: '12', goal: '연합연습을 사고 없이 넘깁니다.', opens: ['참모부 인원표'] },
    { id: 'y16', year: 16, short: '16', goal: '중령 진급 심사를 받습니다.', opens: ['후배 장교 카드', '중령 진급'] },
    { id: 'y20', year: 20, short: '20', goal: '20년을 채우고 다음 길을 정합니다.', opens: ['정년·전역 선택', '결말'] }
  ];
  /* 계급·자리 이름: pack 이 그해 계급과 길로 고른다 */
  D.POSTS = {
    y1: '2소대장', y2: '2소대장', y3: '부중대장', y5: '중대장', y7: '두 번째 중대장',
    y10: { front: '한마루대대 참모', staff: '가람사령부 참모', none: '대대 참모' },
    y12: { front: '한마루대대 작전과장', staff: '가람사령부 과장', none: '대대 작전과장', cpt: '대대 참모' },
    y16: { front: '솔뫼여단 참모', staff: '가람사령부 과장', none: '여단 참모' },
    y20: { ltc: '청솔대대장', maj: '솔뫼여단 참모' }
  };
  /* 건너뛴 해(한 문장). 계급·진급 소식은 pack 이 따로 붙인다 */
  D.SKIPS = [
    { from: 3, to: 5, text: '4년차에는 군사교육을 마치고 새 중대로 옮겼습니다.', fx: { skill: 10 } },
    { from: 5, to: 7, text: '6년차에는 같은 중대를 한 해 더 맡아 소대장 둘을 새로 받았습니다.', fx: { skill: 12 } },
    { from: 7, to: 10, text: '8~9년차에는 대대 참모부에서 훈련과 보고서를 오가며 지냈습니다.', staff: '8~9년차에는 사령부 참모부에서 정책 자료와 보고서를 오가며 지냈습니다.', fx: { skill: 18 } },
    { from: 10, to: 12, text: '11년차에는 상급 부대 회의에 부서 자료를 들고 다녔습니다.', fx: { skill: 12 } },
    { from: 12, to: 16, text: '13~15년차에는 두 번 전속하며 참모 자리를 옮겼습니다.', fx: { skill: 24 } },
    { from: 16, to: 20, text: '17~19년차에는 지휘관 교육을 받고 대대장 자리를 기다렸습니다.', maj: '17~19년차에는 참모 보직을 옮겨 가며 근무했습니다.', fx: { skill: 24 } }
  ];

  /* ---------- 반기 카드(3월·9월) ---------- */
  D.CARDS = [
    { id: 'pt', name: '체력단련', icon: 'run', cost: -0.6, from: 1,
      gain: { eval: 0.05 }, eff: '체력 5주에 +3, 평정 조금', risk: '아침 일과 전 한 시간이 사라집니다' },
    { id: 'talktime', name: '면담 시간 고정', icon: 'heart', cost: 0.9, from: 1,
      gain: { trust: 0.3, safe: 0.2 }, mod: { rate: { paper: 1.15 } }, eff: '신뢰 10주에 +3, 안전 5주에 +1', risk: '그 시간만큼 행정이 밀려 보고 일이 15% 늘어납니다' },
    { id: 'tactics', name: '전술 공부', icon: 'cap', cost: 1.0, from: 1,
      gain: { skill: 0.9 }, eff: '지휘력 10주에 +9', risk: '퇴근 뒤 교범을 펴는 밤이 늘어납니다' },
    { id: 'safety', name: '안전 점검 강화', icon: 'check', cost: 0.9, from: 1,
      gain: { safe: 0.35 }, mod: { rate: { check: 1.25 } }, eff: '안전 3주에 +1', risk: '점검 일이 25% 늘어납니다' },
    { id: 'rest', name: '연가 나눠 쓰기', icon: 'rest', cost: -1.2, from: 1, rest: true,
      gain: { skill: -0.1, eval: -0.05 }, eff: '체력 주마다 +1', risk: '자리를 비우는 날이 늘어 평정이 조금 깎이고 지휘력이 더디게 쌓입니다' },
    { id: 'school', name: '군사교육 준비', icon: 'note', cost: 1.1, from: 2,
      gain: { study: 1, skill: 0.15 }, eff: '교육 성적 주마다 +1(선발·진급 심사에 들어감)', risk: '주말마다 과제를 합니다' },
    { id: 'famtime', name: '가족 시간', icon: 'room', cost: 0.6, from: 2,
      gain: { fam: 0.5, eval: -0.05 }, eff: '가족 2주에 +1', risk: '저녁 회의에 빠지는 날이 생깁니다' },
    { id: 'share', name: '부사관과 업무 나누기', icon: 'team', cost: 0.5, from: 5,
      gain: { trust: 0.05 }, mod: { cost: { paper: 0.8, check: 0.85 } }, eff: '행정에 드는 체력 20%, 점검에 드는 체력 15% 줄어듦', risk: '부사관들의 일이 그만큼 늘어납니다' },
    { id: 'mentor', name: '후배 장교 가르치기', icon: 'kid', cost: 0.9, from: 12,
      gain: { trust: 0.25, skill: 0.2 }, eff: '신뢰 4주에 +1, 지휘력 5주에 +1', risk: '내 일을 밤에 합니다' }
  ];

  /* ---------- 지휘 방식(2년차부터), 사는 곳(5년차부터) ---------- */
  D.STYLES = [
    { id: 'direct', name: '직접 챙기기', warn: '면담·훈련을 제대로 할 때 더 오르고, 주마다 체력이 조금 더 듦',
      regen: -0.2, goodBonus: { talk: { trust: 1 }, drill: { safe: 1 } } },
    { id: 'delegate', name: '부사관에게 맡기기', warn: '행정·점검에 드는 체력이 줄고, 신뢰는 더디게 쌓임',
      cost: { paper: 0.8, check: 0.8 }, gainMod: { trust: -0.04 } }
  ];
  D.HOMES = [
    { id: 'bq', name: '혼자 간부 숙소', warn: '쉬는 날이 길고, 가족과는 멀어짐', regen: 0.2, gainMod: { fam: -0.12 } },
    { id: 'apt', name: '관사에 가족과', warn: '가족이 늘 가깝고, 출퇴근·집안일이 늘어남', regen: -0.1, gainMod: { fam: 0.15 }, mod: { family: 1.4 } },
    { id: 'split', name: '주말부부', warn: '평일 근무에 집중해 평정이 조금 오르고 당직 체력이 덜 듦. 가족과 체력은 깎임', regen: -0.15, gainMod: { fam: -0.25, eval: 0.04 }, cost: { duty: 0.85 } }
  ];
  D.ASSIGN_META = { style: { from: 2, first: 'direct' }, home: { from: 5, first: 'bq' } };

  /* 예고했던 일 (week 는 그해 1~48주) */
  D.WARN_EVENTS = [
    { id: 'dir_sgt', when: { style: 'direct', week: 14 }, p: 0.6, fx: { trust: -2 }, spawn: ['talk'],
      byTier: [
        { text: '부사관이 자기 일까지 내가 다 한다며 말이 줄었습니다.', okText: '부사관들이 직접 챙기는 간부라 일이 빠르다고 말합니다.' },
        { text: '행정보급관이 자기 일까지 중대장이 다 한다며 말이 줄었습니다.', okText: '부사관들이 직접 챙기는 중대장이라 일이 빠르다고 말합니다.' },
        { text: '과원들이 자기 일까지 내가 다 한다며 말이 줄었습니다.', okText: '직접 챙기는 참모라 일이 빠르다고 과원들이 말합니다.' },
        { text: '주임원사가 간부 일까지 대대장이 다 한다며 말이 줄었습니다.', okText: '간부들이 직접 챙기는 대대장이라 일이 빠르다고 말합니다.' }] },
    { id: 'dir_tired', when: { style: 'direct', week: 34 }, text: '일을 모두 직접 하다 보니 주말이 비지 않았습니다.', fx: { hp: -3 } },
    { id: 'del_ask', when: { style: 'delegate', week: 12 }, p: 0.6, text: '상급자가 부대 사정을 묻는데 바로 답하지 못했습니다.', fx: { eval: -3 }, spawn: ['paper'], okText: '맡겨 둔 사람이 정리해 둔 표로 바로 답했습니다.' },
    { id: 'del_miss', when: { style: 'delegate', week: 30 }, p: 0.5, text: '맡겨 둔 점검에서 빠진 항목이 뒤늦게 나왔습니다.', fx: { safe: -4 }, spawn: ['check'], okText: '맡겨 둔 점검표가 빈칸 없이 돌아왔습니다.' },
    { id: 'apt_move', when: { home: 'apt', week: 3 }, text: '관사 짐을 풀었습니다. 커튼 길이가 맞지 않아 주말에 다시 삽니다.', fx: { coin: -10 }, spawn: ['family'] },
    { id: 'split_train', when: { home: 'split', week: 20 }, text: '금요일 저녁 기차가 매진이었습니다. 토요일 아침에야 집에 갔습니다.', fx: { fam: -3, hp: -2 } },
    { id: 'bq_call', when: { home: 'bq', week: 26 }, p: 0.5, text: '부모님이 다음 휴가는 언제냐고 두 번째 묻습니다.', fx: { fam: -2 }, spawn: ['family'], okText: '부모님과 영상통화를 길게 했습니다.' }
  ];

  /* ---------- 노하우 ---------- */
  D.KNOWHOW = [
    { id: 'rosterKnow', name: '근무표 미리 짜기', icon: 'board', text: '당직·경계에 드는 체력이 25% 줄어듭니다.', mod: { cost: { duty: 0.75 } } },
    { id: 'drillCard', name: '훈련 안전 카드', icon: 'run', text: '빨리 처리한 일의 뒤탈이 25% 덜 납니다.', mod: { risk: 0.75 } },
    { id: 'paperTpl', name: '보고서 틀', icon: 'doc', text: '행정·보고에 드는 체력이 30% 줄어듭니다.', mod: { cost: { paper: 0.7 } } },
    { id: 'talkNote', name: '면담 수첩', icon: 'heart', text: '면담 마감이 1주 늘어납니다.', mod: { dueTask: { talk: 1 } } },
    { id: 'checkList', name: '점검 순서표', icon: 'check', text: '점검에 드는 체력이 30% 줄어듭니다.', mod: { cost: { check: 0.7 } } },
    { id: 'ncoTrust', name: '부사관에게 묻기', icon: 'team', text: '신뢰가 7주에 1씩 올라갑니다.', mod: { gain: { trust: 0.15 } } },
    { id: 'safeEye', name: '사고 나기 전에 보는 눈', icon: 'bulb', text: '안전이 5주에 1씩 올라갑니다.', mod: { gain: { safe: 0.2 } } },
    { id: 'sleepRule', name: '당직 다음 날은 일찍', icon: 'sun', text: '10주에 체력이 3 더 돌아옵니다.', mod: { regen: 0.3 } },
    { id: 'holiday', name: '연휴는 통째로', icon: 'medal', text: '설 연휴 주마다 체력이 3 더 돌아옵니다.', mod: { vacRegen: 3 } },
    { id: 'workSplit', name: '작업은 나눠서', icon: 'wrench', text: '작업·시설 일이 25% 덜 생깁니다.', mod: { rate: { work: 0.75 } } },
    { id: 'callSun', name: '일요일 저녁 전화', icon: 'room', text: '가족이 7주에 1씩 올라갑니다.', mod: { gain: { fam: 0.15 } } },
    { id: 'drillPlan', name: '한 달 치 훈련 묶기', icon: 'note', text: '교육훈련 마감이 1주 늘어납니다.', mod: { dueTask: { drill: 1 } } }
  ];

  /* 고른 선택이 남기는 지속 효과(읽히는 곳은 pack.js 머리 주석의 표) */
  D.FLAGS = {
    st0: { rate: { drill: 1.25, talk: 1.2, duty: 1.1, paper: 0.8, family: 0.7 } },
    st1: { rate: { check: 1.2, paper: 1.1, duty: 1.1, drill: 1.6, family: 1.1 } },
    st2: { rate: { paper: 1.6, drill: 0.8, talk: 0.8, duty: 0.9, work: 0.7, family: 1.2 } },
    st3: { rate: { talk: 1.4, paper: 1.3, drill: 0.8, work: 0.7, family: 1.0 } },
    adminLoad: { rate: { paper: 1.4 } }, quietFix: { gain: { hp: -0.3 } }, ncoSide: { cost: { drill: 1.1 } }, ltSide: { cost: { paper: 1.1 } },
    grad: { regen: -0.3 }, rearMove: { gainMul: { skill: 0.85 } }, hpCap: {}, roomJunior: {}
  };

  /* ---------- 올해 목표 ----------
     kind: res(자원 값) | yrDrills(올해 마친 훈련) | noAcc(올해 사고 보고 0건, 해 끝 판정) | sel(장기복무 선발) | maj(소령 진급) | ltc(중령 진급)
     y3·y12·y20 은 앞 결과에 따라 pack 이 다른 목표로 바꿈(alt) */
  D.GOALS = {
    y1: { text: '소대 신뢰 60', kind: 'res', id: 'trust', target: 60 },
    y2: { text: '평정 60', kind: 'res', id: 'eval', target: 60 },
    y3: { text: '장기복무 선발', kind: 'sel', target: 1, alt: { text: '중대 신뢰 60', kind: 'res', id: 'trust', target: 60 } },
    y5: { text: '사고 보고 0건으로 한 해', kind: 'noAcc', target: 1 },
    y7: { text: '훈련 4건 제대로 마치기', kind: 'yrDrills', target: 4 },
    y10: { text: '소령 진급', kind: 'maj', target: 1 },
    y12: { text: '연합연습 사고 0건과 평정 70', kind: 'ufs', target: 1, alt: { text: '소령 진급', kind: 'maj', target: 1 } },
    y16: { text: '중령 진급', kind: 'ltc', target: 1 },
    y20: { text: '대대 신뢰 70', kind: 'res', id: 'trust', target: 70, alt: { text: '평정 70', kind: 'res', id: 'eval', target: 70 } }
  };
  /* v28 새 판의 올해 목표(옛 저장본은 위 GOALS). 1·2·5·7·20년차를 고르는 창이 가르는 신뢰·평정·안전으로, 선발·진급 해는 그대로 */
  D.GOALS2 = {
    y1: { text: '소대 신뢰 78', kind: 'res', id: 'trust', target: 78 },
    y2: { text: '평정 66', kind: 'res', id: 'eval', target: 66 },
    y3: { text: '장기복무 선발', kind: 'sel', target: 1, alt: { text: '중대 신뢰 60', kind: 'res', id: 'trust', target: 60 } },
    y5: { text: '중대 안전 94', kind: 'res', id: 'safe', target: 94 },
    y7: { text: '평정 80', kind: 'res', id: 'eval', target: 80 },
    y10: { text: '소령 진급', kind: 'maj', target: 1 },
    y12: { text: '연합연습 사고 0건과 평정 70', kind: 'ufs', target: 1, alt: { text: '소령 진급', kind: 'maj', target: 1 } },
    y16: { text: '중령 진급', kind: 'ltc', target: 1 },
    y20: { text: '대대 신뢰 80', kind: 'res', id: 'trust', target: 80, alt: { text: '평정 70', kind: 'res', id: 'eval', target: 70 } }
  };

  /* ---------- 딜레마 ---------- */
  function FL(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function NFL(f) { return function (S) { return !(S.flags && S.flags[f]); }; }
  function FAM(S) { return S.assign && S.assign.home && S.assign.home !== 'bq'; }
  function SOLO(S) { return !FAM(S); }
  D.DILEMMAS = [
    /* ===== 소위·중위(1~3년차): 병사 한 사람과 소대 일정 ===== */
    { id: 'o_sgt', year: 1, week: 6, tag: '부소대장',
      title: '이 소대의 순서',
      text: '부소대장 {p:senior} 중사가 내 교육 계획을 보고 이 소대는 사격 전에 구급법부터 해 왔다고 말합니다. 내 계획은 순서가 반대입니다.',
      choices: [
        { label: '부소대장 순서대로 한다', fx: { trust: 4, hp: 2, skill: -1 }, flag: 'sgtWay', lean: 'people' },
        { label: '내 계획대로 한다', fx: { skill: 2, trust: -4 }, out: [{ p: 0.4, fx: { eval: -4 }, news: '첫 훈련에서 순서가 엉켜 시간이 넘쳤습니다.' }, { p: 0.6, fx: { eval: 1 }, news: '계획대로 마쳤습니다.' }], lean: 'mission' },
        { label: '반씩 섞고 이유를 설명한다', fx: { trust: 1, skill: 1, hp: -5 }, flag: 'explain', lean: 'rule' }
      ] },
    { id: 'o_leave2', year: 1, week: 12, tag: '휴가',
      title: '같은 주 휴가 둘',
      text: '병사 둘이 같은 주에 휴가를 냈습니다. 둘 다 보내면 그 주 경계 근무표에 빈칸이 생깁니다.',
      choices: [
        { label: '둘 다 보내고 내가 메운다', fx: { trust: 5, hp: -7 }, lean: 'people' },
        { label: '먼저 낸 한 명만 보낸다', fx: { trust: -3, safe: 2 }, lean: 'rule' },
        { label: '둘 다 다음 주로 미룬다', fx: { eval: 1, trust: -6, safe: 3 }, lean: 'mission' }
      ] },
    { id: 'o_talk_due', year: 1, week: 18, tag: '면담',
      title: '다섯 시 마감',
      text: '지난주 전입한 {p:student} 이병이 소대장님께 드릴 말씀이 있다고 합니다. 주간 교육 보고는 오늘 다섯 시까지 올려야 합니다.',
      choices: [
        { label: '지금 면담한다', fx: { trust: 3, safe: 4, eval: -3 }, flag: 'parkHeard', lean: 'people' },
        { label: '보고부터 끝낸다', fx: { eval: 1 }, out: [{ p: 0.3, delay: 6, fx: { hp: -5, trust: -2 }, news: '미뤄 둔 {p:student} 이병의 고충이 커져 다시 왔습니다.' }, { p: 0.7, fx: {} }], lean: 'mission' },
        { label: '둘 다 짧게 한다', fx: { hp: -2, trust: -1, eval: -1, safe: 1 }, lean: 'rule' }
      ] },
    { id: 'o_heat', year: 1, week: 20, tag: '안전',
      title: '더운 날 오후 훈련',
      text: '기온이 크게 오른 날입니다. 오후 야외 훈련이 계획돼 있고 대대 일정표에도 올라가 있습니다.',
      choices: [
        { label: '휴식을 늘려 진행한다', fx: { skill: 1, hp: -4, eval: -1 }, lean: 'rule' },
        { label: '실내 이론으로 바꾼다', fx: { safe: 5, eval: -3 }, lean: 'people' },
        { label: '계획대로 한다', fx: { eval: 2, safe: -8 }, out: [{ p: 0.35, fx: { safe: -6 }, flag: 'pushHard', news: '오후에 병사 한 명이 어지럽다며 그늘로 옮겨졌습니다.' }, { p: 0.65, fx: {} }], lean: 'mission' }
      ] },
    { id: 'o_count', year: 1, week: 30, tag: '점검',
      title: '한 개가 모자랍니다',
      text: '분기 점검에서 소대 물품 한 종이 장부보다 한 개 적습니다. 부소대장은 창고 어딘가에 있을 거라고 합니다.',
      choices: [
        { label: '바로 보고한다', fx: { eval: -4 }, honest: true, flag: 'countReport', lean: 'rule' },
        { label: '하루 더 찾아보고 보고한다', fx: { hp: -2 }, flag: 'countWait', out: [{ p: 0.6, fx: { trust: 1 }, news: '창고 뒤 선반에서 찾았습니다.' }, { p: 0.4, fx: { eval: -8 }, news: '끝내 찾지 못했고 보고가 하루 늦었습니다.' }], lean: 'people' },
        { label: '장부를 맞춰 둔다', fx: { eval: 2 }, flag: 'countBook', cover: { id: 'count', what: '물품 장부를 맞춘', p: 0.15, eval: -16 }, lean: 'mission' }
      ] },
    { id: 'o_snow', year: 1, week: 40, tag: '제설',
      title: '평가 날 아침의 눈',
      text: '밤새 눈이 왔습니다. 오전에 소대 교육 평가가 잡혀 있고, 연병장과 막사 앞길은 아직 하얗습니다.',
      choices: [
        { label: '제설 먼저, 평가 연기를 요청한다', fx: { trust: 2, safe: 3, eval: -3 }, lean: 'people' },
        { label: '평가 먼저 한다', fx: { eval: 2, safe: -6 }, lean: 'mission' },
        { label: '분대를 반씩 나눈다', fx: { hp: -4, eval: 1, safe: 1 }, lean: 'rule' }
      ] },

    { id: 'o_long', year: 2, week: 8, tag: '장기복무', real: '장기복무 장교의 의무복무는 10년이고, 임용 뒤 5년이 되는 해에 한 차례 전역을 지원할 수 있습니다.',
      title: '장기복무 지원서',
      text: '장기복무 지원 마감이 다가옵니다. 선발되면 의무복무가 10년으로 늘어납니다. 지원하지 않으면 의무복무를 마치고 전역합니다.',
      choices: [
        { label: '지원한다', fx: { eval: 1, fam: -3 }, flag: 'longApply', note: '3년차 끝에 선발 심사', lean: 'mission' },
        { label: '복무를 연장하고 지원서는 뒤에 한 번만 낸다', fx: { hp: 3, fam: 3, eval: -1 }, flag: 'longLater', note: '5년차 끝에 한 번만 심사', lean: 'self' },
        { label: '지원하고 민간 취업도 알아본다', fx: { hp: -6, fam: 2, coin: 15 }, flag: 'civPrep', note: '선발 확률 −10%p', lean: 'self' }
      ] },
    { id: 'o_duty_wed', year: 2, week: 20, tag: '당직',
      title: '결혼식 날의 당직',
      text: '다음 달 휴일 당직이 가족 결혼식 날과 겹쳤습니다. 동기 {p:mate} 중위는 바꿔 줄 수 있다고 합니다.',
      choices: [
        { label: '당직을 서고 수당을 받는다', fx: { eval: 2, coin: 5, fam: -8 }, lean: 'mission' },
        { label: '{p:mate} 중위와 바꾼다', fx: { fam: 4 }, flag: 'owedDuty', spawn: ['duty', 'duty'], out: [{ p: 0.25, delay: 4, fx: { eval: -6 }, news: '{p:mate} 중위도 그날 일이 생겨 당직 칸이 잠시 비었습니다.' }, { p: 0.75, fx: {} }], lean: 'people' },
        { label: '연가를 쓴다', fx: { fam: 5, trust: -2, hp: 2 }, lean: 'self' }
      ] },
    { id: 'o_teasing', year: 2, week: 28, tag: '병영',
      title: '털어놓은 이야기',
      text: '한 병사가 선임에게 계속 놀림을 받는다고 털어놓았습니다. 이런 일은 정식으로 보고해 처리해야 하고, 소대 일로 기록에 남습니다.',
      choices: [
        { label: '정식 절차로 보고하고 분리한다', fx: { safe: 10, trust: 1, eval: -4, hp: -2 }, honest: true, flag: 'teaseFormal', lean: 'rule' },
        { label: '둘을 불러 소대 안에서 푼다', fx: { hp: -2 }, flag: 'teaseTalk', out: [{ p: 0.5, fx: { trust: 3 }, news: '두 병사가 서로 사과했습니다.' }, { p: 0.5, delay: 8, fx: { eval: -10, safe: -6 }, news: '같은 일이 다시 일어나 중대까지 알려졌습니다.' }], lean: 'people' },
        { label: '중대장에게 말로만 알린다', fx: { eval: 1, safe: -4, trust: -1 }, flag: 'teaseVerbal', lean: 'mission' }
      ] },
    { id: 'o_eval_eve', year: 2, week: 34, tag: '평가',
      title: '평가 전날 빠진 분대장',
      text: '소대 전술 평가 전날, 분대장 한 명이 교육 입교로 빠졌습니다. 그 분대는 상병 셋과 이병 넷입니다.',
      choices: [
        { label: '상병 한 명을 분대장 대리로', fx: { skill: 1, trust: 2 }, out: [{ p: 0.5, fx: { eval: -3 }, news: '대리 분대장이 신호를 한 번 놓쳤습니다.' }, { p: 0.5, fx: { eval: 2 }, flag: 'deputy', news: '대리 분대장이 분대를 잘 이끌었습니다.' }], lean: 'people' },
        { label: '내가 그 분대를 맡는다', fx: { hp: -8, eval: 2 }, lean: 'mission' },
        { label: '평가 연기를 요청한다', fx: { eval: -4, safe: 3 }, lean: 'rule' }
      ] },
    { id: 'o_adminboy', year: 2, week: 40, tag: '인원', real: '병사 행정 보직이 줄어 장교·부사관의 행정 부담이 커졌다는 보도가 있습니다.',
      title: '전역한 행정병 자리',
      text: '중대 행정병이 전역했는데 후임이 없습니다. 그 일을 2소대장이 맡으라는 말이 나왔습니다.',
      choices: [
        { label: '맡는다', fx: { eval: 3 }, flag: 'adminLoad', note: '올해 남은 기간 보고 일 +40%', lean: 'mission' },
        { label: '소대 일이 많다고 말한다', fx: { eval: -3, hp: 2 }, lean: 'people' },
        { label: '소대 병사 한 명을 행정에 보낸다', fx: { hp: 1, trust: -2 }, flag: 'sentSoldier', note: '올해 남은 기간 소대 가용 −1', lean: 'self' }
      ] },

    { id: 'o_report100', year: 3, week: 14, tag: '보고',
      title: '92와 100',
      text: '교육 이수율을 100%로 쓰자는 분위기입니다. 실제로는 92%이고, 다른 중대 보고서는 모두 100%입니다.',
      choices: [
        { label: '92%로 쓴다', fx: { eval: -3 }, honest: true, flag: 'repHonest', lean: 'rule' },
        { label: '100%로 쓴다', fx: { eval: 2 }, flag: 'repInflate', cover: { id: 'inflate', what: '이수율을 높여 쓴', p: 0.15, eval: -12 }, lean: 'mission' },
        { label: '92%와 보충 교육 일정을 함께 낸다', fx: { eval: -1, hp: -4, trust: 2 }, flag: 'repPlan', spawn: ['drill', 'drill'], lean: 'people' }
      ] },
    { id: 'o_interview', year: 3, week: 20, tag: '진로', cond: function (S) { return !!S.flags.longApply && !S.flags.civPrep; },
      title: '선발 발표 전의 면접',
      text: '장기 선발 결과가 나오기 전입니다. 군 경력자를 뽑는 회사에서 면접을 보자는 연락이 왔습니다.',
      choices: [
        { label: '면접을 본다', fx: { hp: -2 }, flag: 'civPrep', note: '선발 확률 −10%p · 떨어져도 갈 곳', out: [{ p: 0.2, fx: { trust: -3 }, news: '면접 이야기가 중대에 퍼졌습니다.' }, { p: 0.8, fx: {} }], lean: 'self' },
        { label: '거절한다', fx: { hp: 1, eval: 1 }, lean: 'mission' },
        { label: '전역한 선배에게 회사 이야기를 먼저 들어 본다', fx: { hp: -3, fam: 2 }, flag: 'civAdvice', note: '선발 확률은 그대로 · 떨어져도 갈 곳', lean: 'self' }
      ] },
    { id: 'o_interview2', year: 3, week: 20, tag: '진로', cond: function (S) { return !!S.flags.longLater; },
      title: '먼저 전역한 동기',
      text: '지원을 미룬 사이 먼저 전역한 동기가 같이 일하자고 연락했습니다. 이 제안을 받아들이면 5년차 심사는 받지 않습니다.',
      choices: [
        { label: '제안을 받아들일 준비를 한다', fx: { hp: -2, fam: 2 }, flag: 'civPrep', note: '5년차 선발 확률 −10%p · 떨어져도 갈 곳', lean: 'self' },
        { label: '남아서 심사를 받는다', fx: { eval: 2, fam: -2 }, lean: 'mission' },
        { label: '그 회사에 후배 장교를 소개해 준다', fx: { trust: 2, hp: -1, eval: -1 }, lean: 'people' }
      ] },
    { id: 'o_scrape', year: 3, week: 28, tag: '사고',
      title: '민가 담장',
      text: '훈련 이동 중 중대 차량이 민가 담장을 긁었습니다. 운전병은 얼굴이 하얗게 질렸습니다.',
      choices: [
        { label: '바로 보고하고 배상 절차를 밟는다', fx: { eval: -4, trust: 1 }, honest: true, lean: 'rule' },
        { label: '운전병을 감싸려고 내 돈으로 합의한다', fx: { trust: 4, coin: -40 }, cover: { id: 'scrape', what: '차량 사고를 개인 합의로 덮은', p: 0.15, eval: -12 }, lean: 'people' },
        { label: '운전병에게 경위서를 쓰게 한다', fx: { trust: -4, eval: 1 }, lean: 'mission' }
      ] },
    { id: 'o_school', year: 3, week: 36, tag: '교육',
      title: '군사교육 입교 시기',
      text: '대위 진급 전에 받는 군사교육을 올해 들어갈지 내년에 들어갈지 정합니다. 올해 들어가면 부중대장 일을 일찍 넘깁니다.',
      choices: [
        { label: '올해 입교한다', fx: { trust: -3, study: 10 }, spawn: ['paper', 'paper'], flag: 'schoolEarly', lean: 'mission' },
        { label: '부중대장 일을 마무리하고 내년에 간다', fx: { trust: 3, safe: 2 }, flag: 'schoolLate', note: '진급 심사 교육 성적 −5', lean: 'people' },
        { label: '중대장에게 사정을 말하고 입교 날짜를 맞춰 본다', fx: { hp: -2, eval: 1 }, out: [{ p: 0.6, fx: { trust: 1 }, flag: 'schoolTalk', news: '중대장이 후임 배정 시기를 보아 입교 날짜를 정해 주었습니다.' }, { p: 0.4, fx: { eval: -2 }, news: '중대장이 이번에는 날짜를 바꿀 수 없다고 했습니다.' }], lean: 'rule' }
      ] },
    { id: 'o_parent', year: 3, week: 42, tag: '면담',
      title: '부모님 전화',
      text: '한 병사의 부모가 전화로 아들 근황을 자세히 알려 달라고 합니다. 병사 본인은 집에 말하지 말아 달라고 한 적이 있습니다.',
      choices: [
        { label: '규정 범위에서 설명한다', fx: { trust: 1, hp: -3 }, lean: 'people' },
        { label: '본인 동의가 있어야 한다고 안내한다', fx: { trust: 2 }, out: [{ p: 0.3, fx: { eval: -3 }, news: '부모가 대대에 민원을 넣었습니다.' }, { p: 0.7, fx: {} }], lean: 'rule' },
        { label: '병사에게 직접 전화하라고 권한다', fx: { hp: 1 }, out: [{ p: 0.4, fx: { trust: -2 }, news: '병사가 부담스러워했습니다.' }, { p: 0.6, fx: {} }], lean: 'self' }
      ] },

    /* ===== 대위 중대장(5~7년차): 간부들의 피로와 사고 책임 ===== */
    { id: 'o_backlog', year: 5, week: 4, tag: '정비',
      title: '전임자가 남긴 목록',
      text: '중대장으로 와 보니 전임자가 미룬 정비 목록이 두 장입니다. 그대로 보고하면 중대가 처음부터 나빠 보입니다.',
      choices: [
        { label: '보고하고 정비 계획을 세운다', fx: { safe: 10, eval: -4 }, honest: true, lean: 'rule' },
        { label: '조용히 하나씩 고친다', fx: { eval: 1 }, flag: 'quietFix', note: '올해 체력 10주에 −3', out: [{ p: 0.3, delay: 16, fx: { eval: -5 }, news: '중간 점검에서 남은 정비가 걸렸습니다. 이제 내 책임입니다.' }, { p: 0.7, fx: {} }], lean: 'people' },
        { label: '전임자 때 일로 기록한다', fx: { eval: 2, trust: -4 }, lean: 'self' }
      ] },
    { id: 'o_quarrel', year: 5, week: 10, tag: '간부',
      title: '일 나누기 다툼',
      text: '행정보급관과 소대장 한 명이 누가 물자 청구를 맡을지로 다퉜습니다. 둘 다 중대장실로 왔습니다.',
      choices: [
        { label: '행정보급관 편을 든다', fx: { trust: 4 }, flag: 'ncoSide', note: '올해 교육훈련에 드는 체력 +10%', lean: 'people' },
        { label: '소대장 편을 든다', fx: { trust: 2, eval: 1 }, flag: 'ltSide', note: '올해 행정·보고에 드는 체력 +10%', lean: 'mission' },
        { label: '둘을 불러 업무 표를 만든다', fx: { hp: -5, trust: 2 }, out: [{ p: 0.2, fx: { trust: -3 }, news: '표를 만들었지만 둘 다 불만입니다.' }, { p: 0.8, fx: {} }], lean: 'rule' }
      ] },
    { id: 'o_ncotired', year: 99, tag: '인원', real: '인원이 모자라 하사·중사가 위병소 근무에 들어가는 사례가 보도되었습니다.',
      title: '연달아 서는 근무',
      text: '중대 하사 셋이 이번 달에만 위병소와 당직을 열한 번 섰습니다. 한 명은 눈 밑이 검습니다.',
      choices: [
        { label: '내가 당직 순번에 들어간다', fx: { trust: 6, hp: -8 }, lean: 'people' },
        { label: '대대에 인원을 요청한다', fx: { eval: -3 }, out: [{ p: 0.3, fx: { safe: 4 }, flag: 'support', news: '대대에서 하사 한 명을 두 달 보내 주었습니다.' }, { p: 0.7, fx: {}, news: '대대도 사람이 없다는 답이 왔습니다.' }], lean: 'rule' },
        { label: '이번 달은 그대로 간다', fx: { safe: -8, eval: 1 }, flag: 'staffTired', note: '나중에 한 명이 전역을 고민함', lean: 'mission' }
      ] },
    { id: 'o_ankle', year: 99, tag: '사고',
      title: '발목 부상',
      text: '훈련 중 병사 한 명이 발목을 접질렸습니다. 의무대는 가벼운 염좌라고 합니다. 올해 중대 사고 보고는 아직 0건입니다.',
      choices: [
        { label: '정식 사고 보고를 한다', fx: { eval: -5, acc: 1 }, honest: true, lean: 'rule' },
        { label: '의무대 진료로만 처리한다', fx: { eval: 1 }, cover: { id: 'ankle', what: '훈련 부상을 보고하지 않은', p: 0.15, eval: -15 }, lean: 'mission' },
        { label: '보고하고 재발 방지 교육을 한다', fx: { safe: 8, eval: -5, hp: -4, acc: 1 }, honest: true, lean: 'people' }
      ] },
    { id: 'o_night_move', year: 5, week: 32, tag: '평가',
      title: '야간 기동',
      text: '대대 전술 평가에서 야간 기동을 밀어붙이면 점수가 높게 나온다고 합니다. 지난주 중대는 사흘 연속 야외에 있었습니다.',
      choices: [
        { label: '밀어붙인다', fx: { safe: -10 }, out: [{ p: 0.6, fx: { eval: 8 }, news: '야간 기동 점수가 대대에서 가장 높았습니다.' }, { p: 0.4, fx: { eval: -2 }, news: '지친 분대가 늦어 평가를 망쳤습니다.' }], lean: 'mission' },
        { label: '안전한 계획으로 간다', fx: { eval: 2, safe: 3 }, lean: 'rule' },
        { label: '간부 의견을 듣고 정한다', fx: { trust: 3, hp: -3 }, out: [{ p: 0.5, fx: { eval: 4 }, news: '간부들이 낸 안으로 평가를 마쳤고 점수가 올랐습니다.' }, { p: 0.5, fx: { eval: -1 }, news: '의견이 갈려 일정이 흔들렸고 점수가 조금 깎였습니다.' }], lean: 'people' }
      ] },
    { id: 'o_holiday_work', year: 5, week: 44, tag: '작업',
      title: '휴일 작업 지시',
      text: '연말 행사 준비로 휴일 작업 지시가 내려왔습니다. 병사들은 그날 외출 계획을 이미 냈습니다.',
      choices: [
        { label: '지시대로 한다', fx: { eval: 3, trust: -6 }, lean: 'mission' },
        { label: '평일 일과 안에 나눠 하겠다고 건의한다', fx: { hp: -1 }, out: [{ p: 0.3, fx: { trust: 4 }, news: '건의가 받아들여졌습니다.' }, { p: 0.7, fx: { eval: -3 }, news: '건의는 받아들여지지 않았습니다.' }], lean: 'rule' },
        { label: '자원자만 받고 나도 같이 한다', fx: { trust: 2, hp: -6, eval: -1 }, lean: 'people' }
      ] },

    { id: 'o_exit_window', year: 7, week: 6, tag: '전역', real: '장기복무 장교는 임용 뒤 5년이 되는 해에 한 차례 전역을 지원할 수 있습니다.',
      title: '한 번 있는 기회',
      text: '임용 5년이 되는 해입니다. 올해 한 번 전역을 지원할 수 있습니다. 지원하지 않으면 의무복무 10년을 채웁니다.',
      choices: [
        { label: '계속 복무하기로 한다', fx: { eval: 2, fam: -3 }, lean: 'mission' },
        { label: '전역 지원서를 써 둔다', fx: { fam: 4, eval: -2 }, flag: 'exitReady', note: '갈림길에서 전역하는 길이 열림', lean: 'self' },
        { label: '야간 대학원에 등록한다', fx: { skill: 2, coin: -30 }, flag: 'grad', note: '체력 10주에 −3 · 참모 길 조건이 낮아짐', lean: 'self' }
      ] },
    { id: 'o_move', year: 7, week: 14, tag: '전속', cond: FAM,
      title: '먼 곳으로 전속',
      text: '먼 지역 부대로 전속 명령이 났습니다. 아이가 올봄 학교에 막 들어갔습니다.',
      choices: [
        { label: '가족과 함께 이사한다', fx: { coin: -60, fam: 2, hp: -3 }, lean: 'self' },
        { label: '혼자 가고 주말에 오간다', fx: { fam: -4, eval: 1 }, flag: 'toSplit', note: '사는 곳이 주말부부로 바뀜', lean: 'mission' },
        { label: '전속을 미뤄 달라고 건의한다', fx: { hp: -1 }, out: [{ p: 0.3, fx: { fam: 5 }, news: '전속이 한 해 미뤄졌습니다.' }, { p: 0.7, fx: { eval: -4 }, news: '건의는 받아들여지지 않았습니다.' }], lean: 'rule' }
      ] },
    { id: 'o_move_solo', year: 7, week: 14, tag: '전속', cond: SOLO,
      title: '먼 곳으로 전속',
      text: '먼 지역 부대로 전속 명령이 났습니다. 숙소 짐은 상자 네 개입니다. 부모님은 더 멀어진다며 걱정합니다.',
      choices: [
        { label: '주말에 부모님께 들렀다 간다', fx: { fam: 4, hp: -4 }, lean: 'self' },
        { label: '바로 내려가 새 중대를 본다', fx: { eval: 2, fam: -3 }, lean: 'mission' },
        { label: '행정보급관에게 인수인계를 길게 한다', fx: { trust: 3, hp: -3 }, lean: 'people' }
      ] },
    { id: 'o_rival', year: 7, week: 22, tag: '동기',
      title: '동기의 실수',
      text: '소령 진급 심사를 같이 받을 동기 {p:mate} 대위의 중대 훈련 기록에서 틀린 곳을 내가 찾았습니다. 보고서는 내가 씁니다.',
      choices: [
        { label: '그대로 보고서에 쓴다', fx: { eval: 1, trust: -3 }, flag: 'rivalCut', honest: true, lean: 'rule' },
        { label: '{p:mate} 대위에게 먼저 알려 고칠 시간을 준다', fx: { hp: -1 }, out: [{ p: 0.2, fx: { eval: -4 }, news: '보고가 늦은 책임을 같이 졌습니다.' }, { p: 0.8, fx: { trust: 1 }, flag: 'rivalHelp', news: '{p:mate} 대위가 틀린 곳을 고쳐 다시 냈습니다.' }], lean: 'people' },
        { label: '모른 척한다', fx: { safe: -6, hp: 1 }, lean: 'self' }
      ] },
    { id: 'o_staffsgt', year: 7, week: 30, tag: '간부', cond: FL('staffTired'),
      title: '희망전역서',
      text: '2년 전 연달아 근무를 서던 하사가 희망전역서를 냈습니다. 그때 일이 계속 쌓였다고 합니다.',
      choices: [
        { label: '붙잡고 장기 선발 추천을 약속한다', fx: { hp: -2 }, out: [{ p: 0.5, fx: { trust: 3 }, news: '하사가 남기로 했습니다.' }, { p: 0.5, fx: { trust: -6 }, news: '추천이 받아들여지지 않아 약속을 지키지 못했습니다.' }], lean: 'mission' },
        { label: '전역 준비를 돕는다', fx: { trust: 4 }, flag: 'staffLeft', note: '올해 남은 기간 중대 가용 −1', lean: 'people' },
        { label: '절차만 안내한다', fx: { trust: -2, hp: 1 }, lean: 'rule' }
      ] },
    { id: 'o_staffsgt0', year: 7, week: 30, tag: '간부', cond: NFL('staffTired'),
      title: '하사의 장기 선발',
      text: '중대 하사 한 명이 장기 선발 서류에 붙일 중대장 추천서를 부탁했습니다. 추천 칸은 중대에 하나입니다.',
      choices: [
        { label: '그 하사를 추천한다', fx: { trust: 3, eval: -1 }, lean: 'people' },
        { label: '성적순으로 다른 하사를 추천한다', fx: { eval: 2, trust: -2 }, lean: 'rule' },
        { label: '두 사람을 불러 기준을 설명한다', fx: { hp: -4, trust: 1, eval: 1 }, lean: 'mission' }
      ] },

    /* ===== 대위·소령(10~12년차): 계획의 숫자와 실제 사람 ===== */
    { id: 'o_tf', year: 10, week: 8, tag: '진급',
      title: '과제팀 파견',
      text: '소령 진급 심사를 앞두고 상급 부대 과제팀에서 파견 나갈 사람을 찾습니다. 넉 달 동안 집에 늦게 갑니다.',
      choices: [
        { label: '자원한다', fx: { eval: 6, fam: -6 }, flag: 'tf', note: '소령 진급 확률 +5%p', lean: 'mission' },
        { label: '남아서 맡은 일을 한다', fx: { trust: 3, hp: 1 }, lean: 'people' },
        { label: '후배 대위를 대신 추천하고 나는 남는다', fx: { trust: 2, eval: -1 }, flag: 'tfJunior', lean: 'people' }
      ] },
    { id: 'o_fix_number', year: 10, week: 18, tag: '보고',
      title: '고쳐 달라는 숫자',
      text: '상급 부대 보고 마감 전날입니다. 과장이 훈련 이수 인원을 실제보다 높게 적어 달라고 합니다. 글로 남긴 지시는 없습니다.',
      choices: [
        { label: '말대로 고친다', fx: { eval: 4 }, cover: { id: 'fix', what: '보고 숫자를 고친', p: 0.2, eval: -18 }, lean: 'mission' },
        { label: '문서로 이의를 남긴다', fx: { hp: -1, trust: 2 }, honest: true, out: [{ p: 0.6, fx: { eval: -6 }, news: '과장이 한동안 말을 하지 않습니다.' }, { p: 0.4, fx: { eval: 1 }, news: '과장이 숫자를 그대로 두자고 했습니다.' }], lean: 'rule' },
        { label: '실제 숫자와 보완 계획을 같이 올린다', fx: { hp: -6 }, out: [{ p: 0.5, fx: { eval: 3 }, news: '보완 계획이 그대로 받아들여졌습니다.' }, { p: 0.5, fx: { eval: -2 }, news: '보완 계획은 다음 분기로 넘어갔습니다.' }], lean: 'people' }
      ] },
    { id: 'o_lt_leave', year: 10, week: 26, tag: '후배', real: '2025년 상반기 정년 전 희망전역 간부는 2,869명이었다는 보도가 있습니다.',
      title: '아끼던 중위',
      text: '아끼던 중위가 희망전역을 고민한다며 찾아왔습니다. 처우와 당직이 이유라고 합니다.',
      choices: [
        { label: '붙잡는다', fx: { hp: -2 }, out: [{ p: 0.5, fx: { trust: 2 }, news: '중위가 한 해 더 해 보겠다고 했습니다.' }, { p: 0.5, fx: { trust: -4 }, news: '남은 뒤에 더 지쳐 보입니다.' }], lean: 'mission' },
        { label: '전역 준비를 돕는다', fx: { trust: 4 }, flag: 'ltLeft', note: '올해 남은 기간 가용 −1', lean: 'people' },
        { label: '결정을 존중하고 절차만 안내한다', fx: { hp: 1, eval: -1 }, lean: 'rule' }
      ] },
    { id: 'o_my_leave', year: 10, week: 34, tag: '가족', cond: FAM, real: '간부 휴직자는 2021년 상반기 1,846명에서 2025년 상반기 3,884명으로 늘었다는 보도가 있습니다.',
      title: '둘째가 태어났습니다',
      text: '둘째가 태어났습니다. 육아휴직을 쓰면 소령 진급 심사 기간과 겹칩니다.',
      choices: [
        { label: '육아휴직 석 달', fx: { fam: 20 }, flag: 'parental', note: '심사 기간과 겹쳐 소령 진급 확률 −15%p', lean: 'self' },
        { label: '쓰지 않는다', fx: { fam: -12, eval: 1 }, lean: 'mission' },
        { label: '연가를 몰아 쓴다', fx: { fam: 8, hp: -3, eval: -1 }, lean: 'rule' }
      ] },
    { id: 'o_my_leave_solo', year: 10, week: 34, tag: '가족', cond: SOLO,
      title: '아버지의 수술',
      text: '아버지가 다음 달 수술을 받습니다. 형제들은 모두 멀리 삽니다. 그달에 진급 심사 서류 마감이 있습니다.',
      choices: [
        { label: '연가를 두 주 붙여 쓴다', fx: { fam: 12 }, flag: 'parental', note: '심사 기간과 겹쳐 소령 진급 확률 −15%p', lean: 'self' },
        { label: '주말에만 내려간다', fx: { fam: -6, eval: 1, hp: -3 }, lean: 'mission' },
        { label: '연가 사흘을 쓴다', fx: { fam: 6, hp: -3, eval: -1 }, lean: 'rule' }
      ] },
    { id: 'o_fail_once', year: 12, week: 2, tag: '진급', cond: function (S) { return S.majFail === 1; },
      title: '떨어진 다음 해',
      text: '지난해 소령 진급 명단에 이름이 없었습니다. 올해가 마지막 기회입니다. 같은 해 임관한 동기 여럿이 소령이 되었습니다.',
      choices: [
        { label: '상급 부대 참모 자리에 지원한다', fx: { fam: -8, hp: -3 }, flag: 'retryHQ', note: '소령 진급 확률 +8%p', lean: 'mission' },
        { label: '지금 자리에서 버틴다', fx: { hp: 3, trust: 2 }, lean: 'people' },
        { label: '희망전역을 낸다', fx: { fam: 6 }, end: 'quit', note: '올해 끝에 전역', lean: 'self' }
      ] },
    { id: 'o_copy_plan', year: 12, week: 12, tag: '계획',
      title: '작년 계획서',
      text: '작년 훈련 계획을 그대로 쓰면 하루면 끝납니다. 실제 인원은 작년보다 열한 명 적습니다.',
      choices: [
        { label: '그대로 쓴다', fx: { hp: 2 }, out: [{ p: 0.4, fx: { safe: -6, trust: -3 }, news: '중대마다 사람이 모자라 훈련이 어긋났습니다.' }, { p: 0.6, fx: {} }], lean: 'self' },
        { label: '인원에 맞게 새로 짠다', fx: { safe: 6, hp: -8 }, lean: 'rule' },
        { label: '담당자들에게 초안을 맡긴다', fx: { hp: -2, trust: -2 }, out: [{ p: 0.5, fx: { eval: 3 }, news: '담당자들이 낸 초안이 큰 수정 없이 통과했습니다.' }, { p: 0.5, fx: { eval: -2 }, news: '초안의 인원 계산이 틀려 다시 고쳐야 했습니다.' }], lean: 'people' }
      ] },
    { id: 'o_ufs_leave', year: 12, week: 20, tag: '연습',
      title: '연습 기간 휴가',
      text: '연합연습 준비로 부대 휴가를 한꺼번에 미루자는 안이 나왔습니다. 휴가를 받아 둔 병사가 마흔 명입니다.',
      choices: [
        { label: '한꺼번에 미룬다', fx: { eval: 3, trust: -8 }, lean: 'mission' },
        { label: '부대별로 일부는 보낸다', fx: { trust: 3, safe: -6 }, lean: 'people' },
        { label: '두 안을 지휘관에게 올린다', fx: { hp: -3, eval: -1, safe: 1 }, lean: 'rule' }
      ] },
    { id: 'o_blame', year: 12, week: 28, tag: '책임',
      title: '겹친 실수',
      text: '훈련 중 장비가 파손됐습니다. 내 시간 계산 실수와 훈련을 실행한 부대의 실수가 겹쳤습니다.',
      choices: [
        { label: '계획 실수를 인정한다', fx: { trust: 5, eval: -6 }, honest: true, lean: 'rule' },
        { label: '실행 부대 문제로 보고한다', fx: { eval: 1, trust: -8 }, cover: { id: 'blame', what: '내 계획 실수를 실행한 부대 탓으로 돌린', p: 0.15, eval: -12 }, lean: 'mission' },
        { label: '공동 원인으로 적고 개선안을 낸다', fx: { eval: -2, hp: -6, safe: 2 }, lean: 'people' }
      ] },
    { id: 'o_room', year: 12, week: 36, tag: '숙소', real: '육군은 간부숙소 1인 1실을 2027년 상반기까지 갖추는 계획을 밝혔다는 보도가 있습니다.',
      title: '빈 방 셋, 기다리는 사람 여섯',
      text: '간부 숙소에 빈 방이 셋 생겼습니다. 기다리는 사람은 여섯입니다. 신임 하사 셋, 가족과 떨어져 사는 상사 셋입니다.',
      choices: [
        { label: '신임 하사들에게 준다', fx: { trust: -2, safe: 2 }, flag: 'roomJunior', note: '다음 해부터 인원 빈칸이 조금 줄어듦', lean: 'mission' },
        { label: '가족과 떨어진 상사들에게 준다', fx: { trust: 3, eval: -1 }, flag: 'roomFamily', lean: 'people' },
        { label: '추첨으로 정한다', fx: { hp: -2, trust: 1 }, lean: 'rule' }
      ] },
    { id: 'o_noise', year: 12, week: 44, tag: '민원',
      title: '사격 소음 민원',
      text: '마을에서 야간 사격 소음 민원이 석 달째 들어옵니다. 다음 달에도 야간 사격이 있습니다.',
      choices: [
        { label: '주민 설명회에 직접 간다', fx: { hp: -5 }, flag: 'villageTalk', lean: 'people' },
        { label: '훈련 시간을 조정한다', fx: { eval: -2, safe: 2 }, lean: 'rule' },
        { label: '규정 안내 공문만 보낸다', fx: { hp: 1 }, out: [{ p: 0.5, fx: { eval: -4 }, news: '민원이 다시 들어왔습니다.' }, { p: 0.5, fx: {} }], lean: 'mission' }
      ] },

    /* ===== 소령·중령(16~20년차): 부하의 진로와 지휘관 책임 ===== */
    { id: 'o_private_help', year: 16, week: 10, tag: '지시',
      title: '주말의 집안 행사',
      text: '상급 지휘관 집안 행사에 부하 몇을 보내 일을 돕게 하자는 분위기입니다. 누가 먼저 말한 것인지는 모릅니다.',
      choices: [
        { label: '부하를 보낸다', fx: { eval: 4, trust: -8 }, cover: { id: 'abuse', what: '부하를 사적인 일에 보낸', p: 0.15, eval: -15 }, lean: 'mission' },
        { label: '나만 개인적으로 참석한다', fx: { hp: -2, eval: 1 }, lean: 'self' },
        { label: '정중히 사양한다', fx: { trust: 1 }, honest: true, out: [{ p: 0.5, fx: { eval: -6 }, news: '그 뒤로 회의 자리가 어색합니다.' }, { p: 0.5, fx: {} }], lean: 'rule' }
      ] },
    { id: 'o_seniority', year: 16, week: 20, tag: '보직', real: '소령의 연령정년이 해마다 단계적으로 높아져 소령 진급에 병목이 생겼다는 보도가 있습니다.',
      title: '선배와 후배',
      text: '주요 보직 하나를 정년이 늘어난 선배 소령에게 줄지, 진급을 앞둔 후배 대위에게 줄지 의견을 내야 합니다.',
      choices: [
        { label: '선배 소령에게 준다', fx: { trust: 3, eval: -1 }, flag: 'seniorPick', lean: 'mission' },
        { label: '후배 대위에게 준다', fx: { trust: -2, skill: 2 }, flag: 'juniorPick', lean: 'people' },
        { label: '평정 순위가 높은 사람에게 준다', fx: { eval: 1, trust: -1 }, lean: 'rule' }
      ] },
    { id: 'o_checkup', year: 99, tag: '건강', real: '2026년 국방부는 장기근속 간부의 종합건강검진비 지원을 새로 만든다고 발표했습니다.',
      title: '재검 소견',
      text: '장기근속자 종합건강검진에서 재검 소견이 나왔습니다. 쓰러진 적이 두 번 있습니다. 진급 심사는 넉 달 뒤입니다.',
      choices: [
        { label: '치료를 심사 뒤로 미룬다', fx: { eval: 2 }, flag: 'hpCap', note: '앞으로 체력 최대 90', lean: 'mission' },
        { label: '바로 치료한다', fx: { hp: 20 }, flag: 'treated', note: '올해 진급 확률 −10%p', lean: 'self' }
      ] },
    { id: 'o_budget', year: 16, week: 36, tag: '예산',
      title: '남은 예산',
      text: '연말에 남은 예산으로 낡은 안전 장비를 바꿀지, 훈련 평가에 쓸 장비를 살지 정합니다.',
      choices: [
        { label: '안전 장비를 바꾼다', fx: { safe: 10, eval: -2 }, lean: 'rule' },
        { label: '평가 장비를 산다', fx: { eval: 4, safe: -3 }, lean: 'mission' },
        { label: '반씩 나눈다', fx: { hp: -3, safe: 4, eval: 1 }, lean: 'people' }
      ] },
    { id: 'o_kid_exam', year: 16, week: 24, tag: '가족', cond: FAM,
      title: '아이의 시험',
      text: '아이가 고등학교 입학시험을 앞두고 있습니다. 같은 달에 상급 부대 전술 평가 준비가 몰립니다.',
      choices: [
        { label: '주말마다 집에 간다', fx: { fam: 8, eval: -3, hp: -3 }, lean: 'self' },
        { label: '평가 준비에 붙어 있는다', fx: { eval: 3, fam: -8 }, lean: 'mission' },
        { label: '밤마다 영상통화로 챙긴다', fx: { fam: 2, hp: -2 }, lean: 'people' }
      ] },
    { id: 'o_kid_exam_solo', year: 16, week: 24, tag: '가족', cond: SOLO,
      title: '부모님 칠순',
      text: '부모님 칠순 잔치가 상급 부대 전술 평가 준비 주와 겹칩니다. 형제들은 내 날짜에 맞추겠다고 합니다.',
      choices: [
        { label: '이틀 연가를 낸다', fx: { fam: 8, eval: -3 }, lean: 'self' },
        { label: '평가가 끝난 뒤로 미뤄 달라고 한다', fx: { eval: 3, fam: -6 }, lean: 'mission' },
        { label: '당일만 다녀온다', fx: { fam: 3, hp: -6 }, lean: 'people' }
      ] },

    { id: 'o_eval_write', year: 20, week: 12, tag: '평정', cond: function (S) { return S.rank === 'ltc'; },
      title: '가장 높은 칸은 하나',
      text: '중대장 넷의 근무평정을 씁니다. 가장 높은 칸에는 한 명만 넣을 수 있습니다. 2중대장은 이번이 진급 마지막 기회입니다.',
      choices: [
        { label: '성과가 가장 큰 1중대장', fx: { trust: 2, eval: -1 }, flag: 'evalMerit', lean: 'rule' },
        { label: '마지막 기회인 2중대장', fx: { eval: -2 }, flag: 'evalLast', out: [{ p: 0.7, fx: { trust: 4 }, news: '2중대장이 진급 예정자 명단에 올랐습니다.' }, { p: 0.3, fx: { trust: -2 }, news: '2중대장은 이번에도 명단에 없었습니다.' }], lean: 'people' },
        { label: '지난번에 못 받은 4중대장', fx: { trust: -2, hp: 1, eval: 1 }, lean: 'mission' }
      ] },
    { id: 'o_eval_write_m', year: 20, week: 12, tag: '평정', cond: function (S) { return S.rank !== 'ltc'; },
      title: '가장 높은 칸은 하나',
      text: '내 밑에서 일하는 과원 넷의 근무평정을 씁니다. 가장 높은 칸에는 한 명만 넣을 수 있습니다. 한 명은 이번이 진급 마지막 기회입니다.',
      choices: [
        { label: '성과가 가장 큰 과원', fx: { trust: 2, eval: -1 }, flag: 'evalMerit', lean: 'rule' },
        { label: '마지막 기회인 과원', fx: { eval: -2 }, flag: 'evalLast', out: [{ p: 0.7, fx: { trust: 4 }, news: '그 과원이 진급 예정자 명단에 올랐습니다.' }, { p: 0.3, fx: { trust: -2 }, news: '그 과원은 이번에도 명단에 없었습니다.' }], lean: 'people' },
        { label: '지난번에 못 받은 과원', fx: { trust: -2, hp: 1, eval: 1 }, lean: 'mission' }
      ] },
    { id: 'o_bn_accident', year: 20, week: 22, tag: '사고',
      alt: [{ when: function (S) { return S.rank !== 'ltc'; }, title: '부대 차량 접촉 사고', text: '내가 운행을 승인한 부대 차량이 부대 밖에서 접촉 사고를 냈습니다. 다친 사람은 경상입니다. 상급 부대가 승인 책임을 묻습니다.' }],
      title: '대대 차량 접촉 사고',
      text: '대대 차량이 부대 밖에서 접촉 사고를 냈습니다. 다친 사람은 경상입니다. 상급 부대가 지휘관 책임을 묻습니다.',
      choices: [
        { label: '공개 보고하고 재발 방지 교육을 한다', fx: { trust: 5, eval: -6, acc: 1 }, honest: true, lean: 'rule' },
        { label: '운전 간부 개인 과실로 정리한다', fx: { eval: 1, trust: -10 }, cover: { id: 'bnacc', what: '책임을 운전 간부 한 명에게 미룬', p: 0.15, eval: -15 }, lean: 'mission' },
        { label: '상급 부대 조사를 기다린다', fx: { trust: -3, hp: 1 }, lean: 'self' }
      ] },
    { id: 'o_bn_leave', year: 20, week: 30, tag: '인원', real: '간부 휴직자가 늘어 남은 간부의 일이 늘었다는 보도가 있습니다.',
      alt: [{ when: function (S) { return S.rank !== 'ltc'; }, text: '부서 간부 셋이 같은 달에 육아휴직을 신청했습니다. 셋이 빠지면 남은 간부의 당직이 한 달에 두 번씩 늘어납니다.' }],
      title: '휴직 신청 셋',
      text: '대대 간부 셋이 같은 달에 육아휴직을 신청했습니다. 셋이 빠지면 남은 간부의 당직이 한 달에 두 번씩 늘어납니다.',
      choices: [
        { label: '모두 승인한다', fx: { trust: 6, eval: -2 }, flag: 'leaveAll', note: '올해 남은 기간 가용 −3', lean: 'people' },
        { label: '시기를 나눠 달라고 부탁한다', fx: { trust: -2, eval: 1 }, lean: 'mission' },
        { label: '승인하고 당직 일부를 내가 맡는다', fx: { hp: -8, trust: 3 }, lean: 'self' }
      ] },
    { id: 'o_20years', year: 20, week: 40, tag: '전역', real: '군인연금은 20년 이상 복무하면 퇴역연금을 받습니다. 19년 6개월 이상 20년 미만은 20년으로 계산한다는 설명이 있습니다.', cond: function (S) { return S.rank === 'ltc' && S.honorOk; },
      title: '19년 6개월',
      text: '복무 19년 6개월을 넘겼습니다. 퇴역연금을 받을 수 있는 복무 기간을 채웠습니다. 대령 진급에 도전할지, 여기서 전역할지 정합니다.',
      choices: [
        { label: '대령 진급에 도전한다', fx: { fam: -8, eval: 2 }, flag: 'ltcGo', end: 'ltc', lean: 'mission' },
        { label: '명예전역을 신청한다', fx: { fam: 6 }, end: 'honor', lean: 'rule' },
        { label: '희망전역을 낸다', fx: { fam: 2, hp: -2 }, end: 'quit', note: '전직지원 상담 시작', lean: 'self' }
      ] },
    { id: 'o_20years_b', year: 20, week: 40, tag: '전역', real: '군인연금은 20년 이상 복무하면 퇴역연금을 받습니다. 19년 6개월 이상 20년 미만은 20년으로 계산한다는 설명이 있습니다.', cond: function (S) { return S.rank === 'ltc' && !S.honorOk; },
      title: '19년 6개월',
      text: '복무 19년 6개월을 넘겼습니다. 퇴역연금을 받을 수 있는 복무 기간을 채웠습니다. 기록에 남은 일이 있어 명예전역 대상은 아닙니다.',
      choices: [
        { label: '대령 진급에 도전한다', fx: { fam: -8, eval: 2 }, flag: 'ltcGo', end: 'ltc', lean: 'mission' },
        { label: '대대장 임기를 마치고 남는다', fx: { trust: 3, hp: -2 }, end: 'ltc', lean: 'people' },
        { label: '희망전역을 낸다', fx: { fam: 2, hp: -2 }, end: 'quit', note: '전직지원 상담 시작', lean: 'self' }
      ] },
    { id: 'o_20years_m', year: 20, week: 40, tag: '전역', real: '소령의 근속정년은 24년이고, 연령정년은 해마다 단계적으로 높아진다고 합니다.', cond: function (S) { return S.rank !== 'ltc'; },
      title: '소령으로 맞은 20년',
      text: '복무 19년 6개월을 넘겼습니다. 중령 진급 명단에는 이름이 없었고, 소령 근속정년까지는 몇 해가 남았습니다.',
      choices: [
        { label: '정년까지 참모로 남는다', fx: { eval: 2, fam: -4 }, end: 'maj20', lean: 'mission' },
        { label: '명예전역을 신청한다', fx: { fam: 6 }, end: 'honor', note: '평정 60 이상이고 문제 기록이 없어야 함', lean: 'rule' },
        { label: '희망전역을 낸다', fx: { fam: 2, hp: -2 }, end: 'quit', note: '전직지원 상담 시작', lean: 'self' }
      ] }
  ];

  /* ---------- 앞 선택이 돌아오는 소식 한 줄(조건이 맞을 때만, 그해 정한 주에) ---------- */
  D.EVENTS = [
    { id: 'e_first', year: 1, week: 7, text: '소대원 이름을 반쯤 외웠습니다. 인원표 빨간 자석 셋의 이름은 다 압니다.', fx: { trust: 1 }, spawn: ['talk'] },
    { id: 'e_sgtway', year: 2, week: 10, cond: FL('sgtWay'), text: '부소대장이 해 오던 순서대로 분대장 교육을 맡아 주었습니다.', fx: { hp: 3, trust: 1 } },
    { id: 'e_explain', year: 2, week: 10, cond: FL('explain'), text: '작년에 내가 이유를 설명해 준 훈련 순서를 다른 소대도 따라 쓰기 시작했습니다.', fx: { eval: 2 } },
    { id: 'e_parktalk', year: 2, week: 16, cond: FL('parkHeard'), text: '작년에 먼저 이야기를 들어 준 상병이 분대장을 해 보겠다고 했습니다.', fx: { trust: 2, safe: 2 } },
    { id: 'e_pushhard', year: 3, week: 8, cond: FL('pushHard'), text: '재작년 여름 오후 훈련이 대대 안전 교육 사례로 쓰였습니다. 소대 이름이 나왔습니다.', fx: { eval: -2 } },
    { id: 'e_owed', year: 3, week: 22, cond: FL('owedDuty'), text: '작년에 당직을 바꿔 준 동기가 이번에는 내 당직을 대신 서 주었습니다.', fx: { hp: 4 } },
    { id: 'e_deputy', year: 3, week: 6, cond: FL('deputy'), text: '작년 평가에서 분대장 대리를 맡았던 병사가 분대장 교육에 뽑혔습니다.', fx: { trust: 2, safe: 1 } },
    { id: 'e_school_e', year: 5, week: 6, cond: FL('schoolEarly'), text: '군사교육을 일찍 마쳐 둔 덕에 중대장 교육 과제가 한 줄 줄었습니다.', fx: { hp: 2 } },
    { id: 'e_school_l', year: 5, week: 6, cond: FL('schoolLate'), text: '내가 마무리를 지켜본 옛 중대 분대장들이 전역하며 안부 문자를 보냈습니다.', fx: { trust: 2 } },
    { id: 'e_school_t', year: 5, week: 6, cond: FL('schoolTalk'), text: '중대장과 맞춘 날짜에 군사교육을 마쳐 두었습니다. 입교 중에 중대 일이 밀린 것이 없었습니다.', fx: { trust: 1, eval: 1 } },
    { id: 'e_quietfix', year: 7, week: 4, cond: FL('quietFix'), text: '재작년 조용히 고친 정비 목록을 행정보급관이 끝까지 기억하고 있었습니다.', fx: { trust: 2 } },
    { id: 'e_ncoside', year: 7, week: 8, cond: FL('ncoSide'), text: '재작년 편을 들어 준 행정보급관이 새 중대의 행정보급관에게 미리 전화를 해 두었습니다.', fx: { trust: 2, hp: 1 } },
    { id: 'e_ltside', year: 7, week: 8, cond: FL('ltSide'), text: '재작년 편을 들어 준 소대장이 대위가 되어 같은 대대로 왔습니다.', fx: { eval: 1, trust: 1 } },
    { id: 'e_support', year: 7, week: 12, cond: FL('support'), text: '재작년 인원을 요청했던 기록이 대대 인원 배정 자료에 그대로 실렸습니다.', fx: { eval: 1, safe: 2 } },
    { id: 'e_rivalcut', year: 10, week: 14, cond: FL('rivalCut'), text: '동기와는 3년째 연락이 없습니다. 같은 회의에서 눈을 피했습니다.', fx: { trust: -1 } },
    { id: 'e_rivalhelp', year: 10, week: 14, cond: FL('rivalHelp'), text: '동기가 상급 부대 빈자리 정보를 먼저 알려 주었습니다.', fx: { eval: 3 } },
    { id: 'e_staffleft', year: 10, week: 20, cond: FL('staffLeft'), text: '전역 준비를 도와준 하사가 회사에 자리를 잡았다며 사진을 보냈습니다.', fx: { trust: 2 } },
    { id: 'e_grad', year: 10, week: 4, cond: FL('grad'), text: '야간 대학원 학위가 나왔습니다. 참모 회의에서 자료 정리를 맡는 일이 늘었습니다.', fx: { eval: 2 }, spawn: ['paper'] },
    { id: 'e_tf', year: 12, week: 4, cond: FL('tf'), text: '과제팀에서 같이 일한 사람들이 회의 때마다 먼저 인사합니다.', fx: { eval: 1 } },
    { id: 'e_ltleft', year: 12, week: 10, cond: FL('ltLeft'), text: '재작년 전역한 중위가 군 경력 채용 회사에 합격했다고 알려 왔습니다.', fx: { trust: 2 } },
    { id: 'e_parental', year: 12, week: 16, cond: FL('parental'), text: '휴가를 쓴 해의 이야기를 들은 후배 대위가 자기도 휴가를 내도 되는지 상의하러 왔습니다.', fx: { trust: 2 } },
    { id: 'e_retryhq', year: 16, week: 4, cond: FL('retryHQ'), text: '마지막 기회 때 지원한 상급 부대 자리에서 만난 사람들이 아직 연락을 줍니다.', fx: { eval: 1 } },
    { id: 'e_roomfam', year: 16, week: 8, cond: FL('roomFamily'), text: '숙소를 받은 상사 한 명이 전속을 미루고 부대에 남기로 했습니다.', fx: { trust: 2, safe: 2 } },
    { id: 'e_village', year: 16, week: 12, cond: FL('villageTalk'), text: '마을 이장이 이번 사격 일정을 먼저 물어 왔습니다. 민원이 줄었습니다.', fx: { eval: 2 } },
    { id: 'e_tfjunior', year: 12, week: 6, cond: FL('tfJunior'), text: '과제팀에 간 후배 대위가 돌아와 파견 때 일을 나눠 알려 주었습니다.', fx: { eval: 2 } },
    { id: 'e_ncorecord', year: 16, week: 14, cond: FL('ncoRecord'), text: '정리해 넘긴 하사들의 근무 기록이 상급 부대 인원 정책 자료에 쓰였습니다.', fx: { eval: 1, trust: 1 } },
    { id: 'e_senior', year: 20, week: 6, cond: function (S) { return !!S.flags.seniorPick && S.rank === 'ltc'; }, text: '4년 전 보직을 받은 선배 소령이 대대 일을 먼저 챙겨 줍니다. 그때 밀린 대위는 전역했습니다.', fx: { trust: 1, eval: 1 } },
    { id: 'e_senior_m', year: 20, week: 6, cond: function (S) { return !!S.flags.seniorPick && S.rank !== 'ltc'; }, text: '4년 전 보직을 받은 선배 소령이 내 일을 먼저 챙겨 줍니다. 그때 밀린 대위는 전역했습니다.', fx: { trust: 1, eval: 1 } },
    { id: 'e_junior', year: 20, week: 6, cond: FL('juniorPick'), text: '4년 전 보직을 맡긴 대위가 중대장 평가에서 1등을 했습니다.', fx: { eval: 3 } },
    { id: 'e_treated', year: 20, week: 4, cond: FL('treated'), text: '재검 뒤 치료를 받은 덕에 올해 검진은 깨끗했습니다.', fx: { hp: 6 } },
    { id: 'e_merit', year: 20, week: 34, cond: function (S) { return !!S.flags.evalMerit && S.rank === 'ltc'; }, text: '2중대장이 전역 지원서를 냈습니다. 평정 이야기는 하지 않았습니다.', fx: { trust: -2 } },
    { id: 'e_merit_m', year: 20, week: 34, cond: function (S) { return !!S.flags.evalMerit && S.rank !== 'ltc'; }, text: '마지막 기회였던 과원이 전역 지원서를 냈습니다. 평정 이야기는 하지 않았습니다.', fx: { trust: -2 } },
    { id: 'e_last', year: 20, week: 34, cond: function (S) { return !!S.flags.evalLast && S.rank === 'ltc'; }, text: '1중대장이 평정 기준을 물으러 왔습니다. 성과를 어떻게 봤는지 설명했습니다.', fx: { hp: -2, eval: 1 } },
    { id: 'e_last_m', year: 20, week: 34, cond: function (S) { return !!S.flags.evalLast && S.rank !== 'ltc'; }, text: '과원 한 명이 평정 기준을 물으러 왔습니다. 성과를 어떻게 봤는지 설명했습니다.', fx: { hp: -2, eval: 1 } }
  ];

  /* ---------- 7년차 갈림길 ---------- */
  D.FORK = {
    year: 7,
    paths: [
      { id: 'front', name: '전방 지휘 길', icon: 'flag',
        gain: '전방 한마루대대로 갑니다. 지휘관 자리에 가깝습니다.',
        eff: '지휘력이 빨리 쌓이고 진급 확률이 조금 높아집니다.',
        risk: '가족과 보내는 시간이 줄고, 경계·훈련 일이 늘고 겨울이 깁니다.',
        need: { text: '신뢰 55 이상', trust: 55 },
        mod: { skillRate: 1.25, gain: { fam: -0.2 }, rate: { duty: 1.15, drill: 1.1 }, promo: 0.06, ltcBonus: 0.04 },
        events: [
          { id: 'f_cold', year: 10, week: 40, tag: '전방', title: '혹한기 경계',
            text: '혹한기에 경계 근무를 늘리라는 지시가 내려왔습니다. 간부들은 컨테이너 대기실에서 잡니다.',
            choices: [
              { label: '간부 근무 시간을 늘린다', fx: { trust: 4, hp: -4 }, flag: 'ncoStrain', lean: 'people' },
              { label: '병사 근무 시간을 늘린다', fx: { trust: -4, safe: -5, eval: 1, hp: 2 }, lean: 'mission' },
              { label: '상급 부대에 인원을 요청한다', fx: { eval: -3, trust: 1 }, out: [{ p: 0.3, fx: { safe: 6 }, news: '두 달 동안 지원 인원이 왔습니다.' }, { p: 0.7, fx: {}, news: '지원은 오지 않았습니다.' }], lean: 'rule' }
            ] },
          { id: 'f_strain', year: 12, week: 8, tag: '전방', title: '지난겨울의 근무', cond: FL('ncoStrain'),
            text: '재작년 겨울 근무를 늘렸던 하사 둘 가운데 한 명이 전역 지원서를 냈습니다. 다른 한 명은 장기 선발을 신청했습니다.',
            choices: [
              { label: '전역하는 하사 송별을 챙긴다', fx: { trust: 3, hp: -2 }, lean: 'people' },
              { label: '남는 하사 추천서를 먼저 쓴다', fx: { eval: 1, trust: 1 }, lean: 'mission' },
              { label: '두 하사의 근무 기록을 정리해 인사 부서에 넘긴다', fx: { hp: -2, eval: 1, trust: 1 }, flag: 'ncoRecord', lean: 'rule' }
            ] },
          { id: 'f_clinic', year: 12, week: 6, tag: '전방', title: '세 시간 거리의 소아과', cond: FAM,
            text: '아이가 열이 나는데 가장 가까운 소아과가 차로 세 시간 거리입니다. 배우자는 도시로 나가자고 합니다.',
            choices: [
              { label: '가족은 도시로 이사한다', fx: { fam: 5, coin: -40 }, flag: 'toSplit', note: '사는 곳이 주말부부로 바뀜', lean: 'self' },
              { label: '그대로 버틴다', fx: { fam: -10, eval: 2 }, lean: 'mission' },
              { label: '후방 전속을 신청한다', fx: { fam: 10, eval: -2 }, flag: 'rearMove', note: '지휘력 쌓임 −15%', lean: 'self' }
            ] },
          { id: 'f_far', year: 12, week: 6, tag: '전방', title: '다섯 시간 왕복', cond: SOLO,
            text: '부모님 진료에 보호자로 가야 하는데 왕복 다섯 시간입니다. 그 주는 경계 근무 점검이 있습니다.',
            choices: [
              { label: '연가 이틀을 낸다', fx: { fam: 6, eval: -2 }, lean: 'self' },
              { label: '동생에게 부탁한다', fx: { fam: -4, eval: 1 }, lean: 'mission' },
              { label: '당일로 다녀온다', fx: { fam: 3, hp: -7 }, lean: 'people' }
            ] },
          { id: 'f_winter', year: 16, week: 38, tag: '전방', title: '영하 15도 예보',
            text: '혹한기 훈련 날 아침 기온이 영하 15도 아래로 내려간다는 예보입니다. 훈련은 여단 평가에 들어갑니다.',
            choices: [
              { label: '계획대로 진행한다', fx: { eval: 4, safe: -8 }, lean: 'mission' },
              { label: '일정을 줄인다', fx: { safe: 6, eval: -3 }, lean: 'rule' },
              { label: '장비와 방한복을 먼저 확인하고 진행한다', fx: { hp: -5, safe: 3, eval: 1 }, lean: 'people' }
            ] }
        ],
        ending: '7년차부터 전방 부대에서 근무했습니다.' },
      { id: 'staff', name: '참모 길', icon: 'doc',
        gain: '가람사령부 참모부로 갑니다. 큰 건물 사무실에서 계획과 보고서를 다룹니다.',
        eff: '평정이 조금씩 오르고 체력 회복이 늘며 소령 진급 확률이 조금 높아집니다.',
        risk: '지휘력이 느리게 쌓이고, 대대장 경쟁에서 현장 경험이 적다는 말을 듣습니다.',
        need: { text: '평정 60 이상(대학원이면 55)', eval: 60 },
        mod: { skillRate: 0.7, gain: { eval: 0.05 }, regen: 0.2, promo: 0.04, ltcBonus: -0.06 },
        events: [
          { id: 's_number', year: 10, week: 30, tag: '참모', title: '결론을 맞춰 달라는 말',
            text: '정책 보고서 초안을 올렸더니 상급자가 원하는 결론 쪽으로 맞춰 달라는 말이 돌아왔습니다. 자료는 반대 방향입니다.',
            choices: [
              { label: '결론에 맞춘다', fx: { eval: 5 }, cover: { id: 'policy', what: '보고서 결론을 자료와 다르게 맞춘', p: 0.15, eval: -15 }, lean: 'mission' },
              { label: '자료대로 쓴다', fx: { eval: -4, trust: 2 }, honest: true, lean: 'rule' },
              { label: '두 안을 다 실어 판단을 위로 넘긴다', fx: { hp: -6, eval: 1 }, lean: 'people' }
            ] },
          { id: 's_field', year: 12, week: 20, tag: '참모', title: '야전 작전과장 자리',
            text: '대대장 경쟁을 앞두고 야전 부대 작전과장 자리를 제안받았습니다. 가족은 지금 도시에 익숙해졌습니다.',
            choices: [
              { label: '야전으로 간다', fx: { skill: 6, fam: -5, hp: -4 }, flag: 'fieldExp', note: '중령 진급 확률 +8%p', lean: 'mission' },
              { label: '참모로 남는다', fx: { fam: 4, eval: 2 }, lean: 'self' }
            ] },
          { id: 's_night', year: 16, week: 14, tag: '참모', title: '밤새 고칠 자료',
            text: '내일 아침 상급 부대 업무 보고 자료를 처음부터 다시 쓰라는 말이 내려왔습니다. 과원은 셋입니다.',
            choices: [
              { label: '혼자 밤새 고친다', fx: { eval: 4, hp: -8 }, lean: 'mission' },
              { label: '과원들과 나눠 고친다', fx: { trust: 2, eval: 1 }, out: [{ p: 0.4, fx: { eval: -3 }, news: '나눠 쓴 자료의 말투가 맞지 않는다는 지적을 받았습니다.' }, { p: 0.6, fx: {} }], lean: 'people' },
              { label: '마감을 하루 늘려 달라고 한다', fx: { eval: -2, hp: 4 }, lean: 'rule' }
            ] }
        ],
        ending: '7년차부터 참모부에서 계획과 보고서를 맡았습니다.' },
      { id: 'exit', name: '전역하는 길', icon: 'room',
        gain: '올해 끝에 전역합니다. 남은 기간은 중대를 마무리합니다.',
        eff: '올해 끝에 결말',
        risk: '소령 진급과 대대장의 길은 여기서 끝납니다.',
        need: { text: '전역 지원서를 써 둠', flag: 'exitReady' },
        mod: {},
        events: [],
        ending: '' }
    ]
  };

  /* ---------- 「빈자리」 창 ----------
     빈 칸(slots) × 빠진 까닭(why). 같은 조합은 한 판에 한 번. 단계(tier)마다 누가 빠지고 누구를 부르는지가 다름 */
  D.GAP = {
    head: '빈자리',
    slots: [
      { id: 'duty', t: ['다음 주 당직 근무', '이번 주 중대 당직 근무', '당직 참모 근무', '주말 지휘 근무'] },
      { id: 'gate', t: ['위병소 근무', '위병소 야간 근무', '경계 근무 순번', '경계 순찰 근무'] },
      { id: 'coach', t: ['사격 훈련 조교 자리', '중대 훈련 통제관 자리', '훈련 평가관 자리', '평가 안내 장교 자리'] },
      { id: 'admin', t: ['행정반 근무', '중대 물자 청구 업무', '인원 현황 보고 업무', '회의 자료 준비 업무'] },
      { id: 'work', t: ['제설 작업 조장 자리', '막사 보수 감독 자리', '시설 공사 협의 자리', '연말 행사 준비 조'] }
    ],
    why: [
      { id: 'leave', who: ['분대장', '하사 한 명', '작전 장교', '중대장 한 명'], t: '휴가로' },
      { id: 'school', who: ['상병 한 명', '소대장 한 명', '과원 한 명', '참모 한 명'], t: '교육을 받으러 가서' },
      { id: 'sick', who: ['병사 한 명', '중사 한 명', '과원 한 명', '중대장 한 명'], t: '진료로' },
      { id: 'transfer', who: ['분대장', '하사 한 명', '소령 한 명', '주임원사'], t: '전출로' },
      { id: 'pulled', who: ['병사 둘', '소대 하나', '과원 둘', '중대 하나'], t: '다른 곳 지원으로' }
    ],
    text: '{slot}에 들어갈 {who}{이} {why} 빠졌습니다. 인원표에 빈칸이 {n}개입니다.',
    textAgain: '{slot}에 또 빈칸이 생겼습니다. {who}{이} {why} 빠졌습니다. 올해 들어 {k}번째입니다.',
    me: ['내가 그 칸에 들어간다', '중대장이 직접 선다', '그 일을 내가 맡는다', '대대장이 직접 챙긴다'],
    call: ['쉬는 분대장을 부른다', '비번인 하사를 부른다', '다른 부서에서 빌려 온다', '중대끼리 나누게 한다'],
    report: '일정을 미루고 인원 지원을 요청한다',
    reportBy: { duty: '당직표를 미루고 지원을 요청한다', gate: '근무 시간을 조정하고 지원을 요청한다', coach: '훈련 일정을 미루고 지원을 요청한다', admin: '제출 기한을 늦추고 지원을 요청한다', work: '작업 일정을 미루고 지원을 요청한다' },
    meHp: [-6, -7, -8, -10], callTrust: [-3, -4, -5, -6], callSafe: [-4, -5, -5, -6],
    supportNews: '인원 지원이 와서 한 달 동안 빈칸이 줄었습니다.', noSupport: '지원은 오지 않았습니다. 일정만 밀렸습니다.'
  };

  /* ---------- 「사고 보고」 창 ----------
     안전이 문턱 아래로 내려가면 온다. 종류 다섯(여름에는 온열 증상이 섞임) × 단계 */
  D.ACC = {
    head: '사고 보고',
    kinds: [
      { id: 'ankle', t: '훈련 중 병사 한 명이 발목을 접질렸습니다', after: '의무대는 가벼운 염좌라고 합니다' },
      { id: 'gear', t: '옮기던 장비 하나가 떨어져 부서졌습니다', after: '다친 사람은 없습니다' },
      { id: 'car', t: '차량 한 대가 주차장 기둥에 범퍼를 긁었습니다', after: '다친 사람은 없습니다' },
      { id: 'hand', t: '작업 중 병사 한 명이 손을 베었습니다', after: '의무대에서 두 바늘을 꿰맸습니다' },
      { id: 'heat', t: '오후 훈련 뒤 병사 한 명이 어지럼증으로 쉬었습니다', after: '그늘에서 물을 마시고 나아졌습니다', summer: true }
    ],
    unit: ['소대', '중대', '부대', '대대'],
    text: '{unit}에서 {kind}. {after}. 올해 {unit} 사고 보고는 지금까지 {n}건입니다.',
    report: '정식으로 보고한다', shrink: '범위를 줄여 보고한다', prevent: '보고하고 재발 방지 교육을 한다',
    coverWhat: '사고 범위를 줄여 보고한'
  };

  /* ---------- 선택 성향(결말 칭호 앞말) ---------- */
  D.LEAN = {
    rule: { name: '원칙', pre: '원칙대로 보고한', line: '어려운 자리에서 원칙과 보고를 먼저 골랐습니다.' },
    people: { name: '사람', pre: '사람을 먼저 챙긴', line: '어려운 자리에서 부하와 동료를 먼저 챙겼습니다.' },
    mission: { name: '임무', pre: '임무를 앞세운', line: '어려운 자리에서 임무와 평가를 먼저 골랐습니다.' },
    self: { name: '나와 가족', pre: '자기 삶을 지킨', line: '어려운 자리에서 내 몸과 가족을 먼저 챙겼습니다.' }
  };

  /* ---------- 바닥에 닿으면 오는 면담(한 해에 한 번씩) ----------
     texts[단계] 에서 아직 안 쓴 글부터. 가족 글은 혼자 사는 해(solo)와 가족과 사는 해(fam)가 다름 */
  D.LOW = [
    { res: 'eval', below: 25, title: '상급자 면담',
      texts: [
        ['중대장이 올라오는 보고가 계속 늦는다며 퇴근 뒤 따로 불렀습니다.', '중대장이 지난달 교육 결과 보고 셋을 펼쳐 놓고 빈칸을 하나씩 짚습니다.'],
        ['대대장이 중대 평가 결과를 펼쳐 놓고 이유를 묻습니다.', '대대장이 중대 월간 보고가 두 달째 늦었다며 회의 뒤 남으라고 합니다.'],
        ['과장이 이번 분기 보고서 셋이 모두 반려됐다며 면담을 잡았습니다.', '참모장이 지난 회의 자료의 숫자가 서로 맞지 않는다며 직접 불렀습니다.'],
        ['여단장이 대대 지휘 보고를 다시 받겠다고 합니다.', '여단장이 대대 훈련 평가 결과를 두고 따로 시간을 잡았습니다.']],
      choices: [{ label: '밀린 보고를 주말에 모두 끝낸다', fx: { hp: -8, eval: 14 } }, { label: '사정을 설명하고 기한을 받는다', fx: { eval: 8, trust: -3 } }] },
    { res: 'trust', below: 25, title: '따로 찾아온 사람',
      texts: [
        ['부소대장이 저녁에 숙소로 찾아왔습니다. 병사들이 간부에게 말을 꺼내지 않는다고 합니다.', '분대장 둘이 고충 상담을 나를 건너뛰고 중대장에게 바로 가져갔습니다.'],
        ['행정보급관이 간부들이 중대장실 문을 두드리지 않는다고 조용히 말합니다.', '소대장 한 명이 전출 희망서를 냈습니다. 이유 칸이 비어 있습니다.'],
        ['주임원사가 참모부에 대한 중대들의 불만을 모아 왔습니다.', '중대장들이 참모부 회의에서 내 자료에만 질문을 하지 않습니다.'],
        ['주임원사가 간부 숙소에서 들은 이야기를 전하러 왔습니다.', '중대장 넷 가운데 셋이 지휘 의견 조사에서 같은 칸에 표시했습니다.']],
      choices: [{ label: '한 사람씩 면담 날을 잡는다', fx: { hp: -6, trust: 15 } }, { label: '간부 회의에서 먼저 사과한다', fx: { trust: 9, eval: -3 } }] },
    { res: 'fam', below: 20, title: '가족 전화',
      solo: ['어머니가 요즘 목소리 듣기가 어렵다고 전화했습니다.', '아버지가 다음 휴가에는 꼭 집에 오라고 문자를 보냈습니다.', '부모님이 명절 날짜를 물으며 이번에도 당직이냐고 합니다.', '가족이 아버지 병원 진료를 대신 모시고 갔다고 알려 왔습니다.', '부모님이 요즘 얼굴 보기가 힘들다며 사진을 보내 달라고 합니다.'],
      fam: ['배우자가 이번 주말에도 못 오느냐고 묻습니다.', '아이가 전화를 받고 아무 말도 하지 않습니다.', '아이 학교 상담 날짜를 두 번째 놓쳤습니다.', '배우자가 우리 이야기 좀 하자고 문자를 보냈습니다.', '아이가 부대는 왜 그렇게 머냐고 묻습니다.'],
      choices: [{ label: '연가를 내고 집에 간다', fx: { fam: 16, eval: -4 } }, { label: '매일 저녁 전화하기로 한다', fx: { fam: 9, hp: -3 } }] }
  ];

  /* ---------- 한 해 정리에 뜨는 한 줄. y: [첫 연차, 끝 연차] 안에서만 ---------- */
  D.LETTERS = {
    trust: {
      high: [{ t: '소대장님 소대로 오고 싶다는 병사가 있습니다. ({p:senior} 중사)', y: [1, 3] }, { t: '중대장님 방은 문이 늘 열려 있어서 좋습니다. (한 소대장)', y: [5, 7] },
        { t: '참모님 자료 덕분에 우리 중대 훈련이 덜 꼬였습니다. (2중대장)', y: [10, 16] }, { t: '대대장님이 먼저 인사해 주셔서 병사들이 놀랐습니다. (주임원사)', y: [20, 20] }],
      mid: [{ t: '이번 달 근무표는 공평했습니다. (분대장 한 명)', y: [1, 3] }, { t: '면담 때 한 말 기억해 주셔서 고맙습니다. ({p:student} 이병)', y: [1, 2] },
        { t: '당직 순번표를 같이 짜 주셔서 하사들이 한숨 돌렸습니다. ({p:senior} 상사)', y: [7, 7], flag: 'jungTable' }, { t: '회의 끝나고 질문 받아 주셔서 고맙습니다. (1중대장)', y: [10, 20] }],
      low: [{ t: '요즘 간부들이 말을 아낍니다. 한번 들어 보십시오. ({p:senior} 중사)', y: [1, 3] }, { t: '요즘 소대장들이 중대장실에 잘 안 옵니다. ({p:senior} 상사)', y: [5, 7] },
        { t: '요즘 참모부에 말 꺼내기가 어렵다는 말이 돕니다. ({p:senior} 원사)', y: [10, 16] }, { t: '요즘 간부들이 대대장실 문을 두드리기 어려워합니다. (주임원사)', y: [20, 20] }]
    },
    eval: {
      high: [{ t: '보고서는 네가 쓴 것부터 읽는다. ({p:manager} 대위)', y: [1, 3] }, { t: '네 중대 훈련 기록은 믿고 본다. ({p:manager} 소령)', y: [5, 7] }, { t: '다음 보직 이야기가 벌써 나온다. ({p:manager} 소령)', y: [10, 12] }, { t: '여단 보고는 늘 숫자가 맞아서 좋다. ({p:manager} 중령)', y: [16, 16] }, { t: '대대 보고는 늘 숫자가 맞아서 좋다. ({p:manager} 대령)', y: [20, 20] }],
      mid: [{ t: '일정은 지키는데 숫자 설명이 짧다. 한 줄만 더 써라. ({p:manager} 대위)', y: [1, 3] }, { t: '훈련 결과는 좋은데 사고 원인 칸이 비었다. ({p:manager} 소령)', y: [5, 7] }, { t: '보고서는 짧아졌는데 근거 칸이 비었다. ({p:manager} 소령)', y: [10, 12] }, { t: '회의 자료는 좋은데 결론이 늦게 나온다. ({p:manager} 중령)', y: [16, 16] }, { t: '회의 자료는 좋은데 결론이 늦게 나온다. ({p:manager} 대령)', y: [20, 20] }],
      low: [{ t: '다음 평가 전에 나랑 한번 보자. ({p:manager} 대위)', y: [1, 3] }, { t: '이번 분기 평가 전에 따로 보자. ({p:manager} 소령)', y: [5, 12] }, { t: '이번 평가는 나도 감싸기 어렵다. ({p:manager} 중령)', y: [16, 16] }, { t: '이번 평가는 나도 감싸기 어렵다. ({p:manager} 대령)', y: [20, 20] }]
    },
    fam: {
      high: [{ t: '이번 주말 반찬 보냈어. 숙소 냉장고 비워 둬. (어머니)', solo: 1 }, { t: '이번 주말엔 아이가 먼저 네가 오는 날을 셌어. (배우자)', fam: 1, y: [7, 20] }],
      mid: [{ t: '다음 휴가 날짜 나오면 바로 알려 줘. (집)' }],
      low: [{ t: '요즘 통화가 너무 짧아. (집)' }]
    }
  };
  D.LETTER_TAGS = {
    tired: [{ t: '얼굴이 많이 상했다. 당직 다음 날은 좀 일찍 들어가. ({p:mate} 중위)', y: [1, 3] }, { t: '어제 회의 때 조시던데요. 괜찮으십니까? ({p:senior} 중사)', y: [1, 3] },
      { t: '요즘 중대장실 불이 제일 늦게 꺼진다더라. ({p:mate} 대위)', y: [5, 7] }, { t: '건강검진 날짜는 잡았어? 미루지 마. ({p:mate} 대위)', y: [10, 10] }, { t: '건강검진 날짜는 잡았어? 미루지 마. ({p:mate} 소령)', y: [12, 20] }],
    late: [{ t: '처음 소대장 하던 때 이야기를 신임 소위들한테 해 줬어. ({p:manager} 중령)', y: [16, 16] }, { t: '처음 소대장 하던 때 이야기를 신임 소위들한테 해 줬어. ({p:manager} 대령)', y: [20, 20] }, { t: '저도 이번에 소위로 임관했습니다. 소대장님 생각이 납니다. ({p:student} 소위)', y: [10, 20] }],
    short: [{ t: '인원표 빨간 자석이 줄지를 않네요. 그래도 버텼습니다. ({p:senior} 상사)', y: [5, 7] }]
  };

  /* ---------- 결말 ---------- */
  D.TITLES = {
    ltc: '대대장', maj20: '20년차 소령', honor: '명예전역한 {r}', quit: '{y}년차에 전역한 {r}', term: '의무복무를 마친 {r}',
    age: '근속정년으로 전역한 대위', disc: '감사 뒤 전역한 {r}', rest: '쉬어 가며 복무한 {r}'
  };
  /* 성향이 뚜렷할 때: {p} 자리에 LEAN.pre 가 들어감 */
  D.TITLES_L = {
    ltc: '{p} 대대장', maj20: '{p} 20년차 소령', honor: '{p} {r}, 명예전역', quit: '{p} {r}, {y}년차 전역', term: '{p} {r}, 의무복무 만료',
    age: '{p} 대위, 근속정년 전역'
  };
  D.END = {
    ltc: '대대장으로 20년차를 마쳤습니다. 처음 맡은 소대 병사들의 이름을 아직 몇 개 기억합니다.',
    ltcGo: '대대장으로 20년차를 마치고 대령 진급 심사 서류를 냈습니다.',
    maj20: '소령으로 20년차를 마쳤습니다. 정년까지 지금 자리에서 일하기로 했습니다.',
    honor: '20년을 채우고 명예전역을 신청했습니다. 연금 서류를 처음 읽어 봤습니다.',
    honorNo: '명예전역을 신청했지만 대상이 되지 않아 희망전역으로 바꿨습니다.',
    quit: '{y}년차에 전역해 다른 일을 시작했습니다. 전직지원 상담을 받았습니다.',
    quitPrep: '{y}년차에 전역했습니다. 미리 알아본 회사에서 다음 달부터 일합니다.',
    term: '의무복무를 마치고 전역했습니다. 소대장 시절 일지는 상자에 넣어 두었습니다.',
    termPrep: '의무복무를 마치고 전역했습니다. 미리 면접을 본 회사에 다음 달부터 출근합니다.',
    age: '소령 진급에서 두 번 빠져 근속정년으로 전역했습니다. 마지막 근무표를 후임에게 넘겼습니다.',
    disc: '감사 결과가 나온 뒤 전역했습니다. 줄이거나 덮어서 보고한 {n}건이 기록에 남았습니다.',
    front: '전방 부대에서 겨울을 여러 번 났습니다.', frontShort: '전방 부대에서 근무했습니다.', staff: '참모부에서 많은 보고서를 썼습니다.',
    acc0: '정식으로 올린 사고 보고는 한 건도 없었습니다.', accN: '정식으로 올린 사고 보고는 {n}건입니다.',
    covers: '범위를 줄이거나 덮은 일은 {n}건이었습니다.',
    rest1: '한 반기는 보직에서 빠져 치료를 받았습니다.', restN: '보직에서 {n}번 빠져 치료를 받았습니다.'
  };

  /* ---------- 용어 도감 ---------- */
  D.TERMS = [
    { id: 'long', name: '장기복무 선발', match: ['장기복무', '장기 선발'], text: '의무복무를 넘겨 계속 복무하도록 뽑는 것입니다. 장기복무 장교의 의무복무는 10년이고, 임용 뒤 5년이 되는 해에 한 차례 전역을 지원할 수 있습니다.' },
    { id: 'eval', name: '근무평정', match: ['평정'], text: '상급자가 간부의 근무를 평가한 기록입니다. 군사교육 성적, 상벌, 학력 등과 함께 진급 평가 항목에 들어갑니다.' },
    { id: 'minserve', name: '최저복무기간', match: ['최저근속'], text: '한 계급에서 진급하려면 반드시 채워야 하는 기간입니다. 장교의 진급 최저근속은 중위 1년, 대위 3년, 소령 11년, 중령 17년입니다.' },
    { id: 'quit', name: '희망전역', text: '정년 전에 본인이 신청해 전역하는 것입니다. 2025년 상반기 희망전역 간부는 2,869명으로 4년 전의 두 배를 넘었고 86%가 부사관과 위관장교였다는 보도가 있습니다.' },
    { id: 'honor', name: '명예전역', text: '20년 이상 근속하고 공적이 뚜렷한 간부가 정년 전에 전역하는 것입니다. 명예진급으로 한 계급 높여 예우하기도 하며, 연금은 진급 전 계급을 기준으로 합니다.' },
    { id: 'tenure', name: '근속정년', match: ['계급정년', '연령정년', '정년'], text: '군인사법이 정한 정년은 연령정년·근속정년·계급정년 세 가지입니다. 위관의 근속정년은 15년, 소령은 24년, 중령은 32년입니다.' },
    { id: 'leave', name: '연가', text: '군인의 연차휴가입니다. 한 해 21일 안에서 씁니다.' },
    { id: 'duty', name: '당직근무비', match: ['당직'], text: '당직을 선 간부에게 주는 돈입니다. 2025년 국방부는 평일·휴일 당직비 인상을 목표로 밝혔고, 2026년에는 일반직 공무원 수준으로 올린다고 발표했습니다.' },
    { id: 'bq', name: '간부숙소', match: ['간부 숙소', '숙소'], text: '간부가 사는 부대 안 숙소입니다. 육군은 1인 1실을 갖추는 계획을 밝혔습니다. 전방에서는 간부 숙소가 없어 작전대기실에서 자는 사례가 보도되었습니다.' },
    { id: 'gate', name: '위병소', text: '부대 출입문 경계 근무지입니다. 인원이 모자라 하사·중사가 위병소 근무에 들어가는 사례가 보도되었습니다.' },
    { id: 'ufs', name: '연합연습', text: '한미 연합 지휘소 연습입니다. 해마다 봄과 여름에 열리고, 2026년 여름 연습은 8월 17일부터 27일까지였습니다.' },
    { id: 'post', name: '소대장·중대장·대대장', match: ['소대장', '중대장', '대대장'], text: '부대를 지휘하는 직책 이름입니다. 계급과 직책은 따로입니다. 보병 소대장은 보통 소위·중위가, 중대장은 대위가 맡습니다.' },
    { id: 'transfer', name: '전속', text: '근무하는 부대를 옮기는 것입니다. 이사할 때 이사 화물비와 사다리차 이용료 일부를 지원하는 제도가 2026년에 생기거나 늘었습니다.' },
    { id: 'pension', name: '퇴역연금', match: ['연금', '19년 6개월'], text: '20년 이상 복무하고 퇴직하면 받는 군인연금입니다. 19년 6개월 이상 20년 미만은 20년으로 계산한다는 설명이 있습니다. 20년 미만은 퇴직일시금입니다.' },
    { id: 'career', name: '전직지원', match: ['전직지원금', '제대군인'], text: '전역하는 군인의 취업을 돕는 제도입니다. 연금 대상이 아닌 중장기복무 제대군인에게 최장 6개월 전직지원금을 주고, 제대군인지원센터에서 상담과 교육을 합니다.' },
    { id: 'nco', name: '행정보급관', match: ['행보관'], text: '중대에서 행정과 보급을 맡는 상사 자리를 부르는 말입니다. 중대장과 함께 중대 살림을 꾸립니다.' },
    { id: 'parental', name: '육아휴직', match: ['휴직'], text: '자녀를 돌보기 위한 휴직입니다. 간부 휴직자는 2021년 상반기 1,846명에서 2025년 상반기 3,884명으로 늘었고, 남은 간부의 일이 늘었다는 보도가 있습니다.' },
    { id: 'checkup', name: '종합건강검진', match: ['건강검진'], text: '2026년 국방부는 장기근속 간부의 종합건강검진비 지원을 새로 만든다고 발표했습니다.' }
  ];

  /* ---------- 제도 도감 (확인된 것만, 연도와 출처 종류를 밝힘) ---------- */
  D.BOOK = [
    { id: 'path', src: '공식', title: '장교 진급의 최저 기간', body: '군인사법 관련 생활법령 안내에 따르면 장교의 진급 최저근속은 중위 1년, 대위 3년, 소령 11년, 중령 17년입니다. 진급 평가에는 근무평정, 군사교육 성적, 상벌, 학력 같은 항목이 들어갑니다.' },
    { id: 'long', src: '공식', title: '의무복무와 전역 지원', body: '장기복무 장교의 의무복무는 10년이고, 임용 뒤 5년이 되는 해에 한 차례 전역을 지원할 수 있습니다. 장기복무 부사관은 7년입니다. 장기복무로 선발되지 않거나 지원하지 않으면 의무복무를 마치고 전역합니다.' },
    { id: 'tenure', src: '공식', title: '세 가지 정년', body: '군인사법의 정년은 연령정년, 근속정년, 계급정년입니다. 위관 장교의 근속정년은 15년, 연령정년은 43세입니다. 소령은 근속정년 24년이고, 연령정년은 2024~2026년 46세에서 해마다 단계적으로 높아져 50세가 될 예정입니다. 이 때문에 소령 진급에 병목이 생겼다는 보도가 있습니다.' },
    { id: 'short', src: '보도', title: '모자란 사람', body: '병사 행정 보직이 줄어 장교·부사관의 행정 부담이 커졌고, 하사·중사가 위병소 근무에 들어가는 사례가 보도되었습니다. 간부 휴직자는 2021년 상반기 1,846명에서 2025년 상반기 3,884명으로 늘었습니다. 2025년 상반기 정년 전 희망전역 간부는 2,869명이었습니다.' },
    { id: 'pay', src: '공식', title: '2026년 장교 기본급', body: '2026년 봉급표의 1호봉 기본급은 소위 약 215만 원, 중위 약 231만 원, 대위 약 281만 원, 소령 약 338만 원, 중령 약 411만 원입니다. 실제로 받는 돈에는 여러 수당이 더해집니다.' },
    { id: 'house', src: '보도', title: '숙소와 관사', body: '육군은 간부숙소 1인 1실을 2027년 상반기까지 갖추고 군인아파트를 늘리는 계획을 밝혔습니다. 2023년에는 전방 간부들이 숙소 없이 컨테이너 작전대기실에서 잔다는 보도가 있었습니다. 2026년 국방부는 이사 화물비 현실화와 사다리차 이용료 지원을 발표했습니다.' },
    { id: 'pension', src: '보도', title: '20년이라는 문턱', body: '군인연금은 20년 이상 복무하면 퇴역연금을 받습니다. 19년 6개월 이상 20년 미만은 20년으로 계산한다는 설명이 있습니다. 20년 미만으로 전역하면 퇴직일시금을 받습니다. 금액은 복무 기간과 소득에 따라 달라집니다.' },
    { id: 'career', src: '공식', title: '전역 뒤', body: '연금 대상이 아닌 중장기복무 제대군인은 전역 뒤 6개월 안에 신청하면 최장 6개월 동안 전직지원금을 받을 수 있습니다. 2024년 5월부터는 복무 기간과 관계없이 전역 예정 간부 모두에게 국민내일배움카드를 발급합니다.' },
    { id: 'leave', src: '공식', title: '연가와 당직', body: '군인의 연가는 한 해 21일 안에서 씁니다. 당직근무비는 2025년 국방부가 인상 목표를 밝혔고, 2026년에는 일반직 공무원 수준으로 올린다고 발표했습니다.' },
    { id: 'ufs', src: '공식', title: '연합연습', body: '한미 연합 지휘소 연습은 해마다 봄과 여름에 열립니다. 2026년 여름 연습은 8월 17일부터 27일까지였습니다. 연습 기간에는 휴가와 외출이 줄고 상황실 근무가 늘어납니다.' }
  ];

  
  /* ---------- v24: 판마다 다른 글 ----------
   * 1) 시작 조건별 첫 해 창 9개(vfix: 뽑기 밖, 그 조건일 때만)
   * 2) 갈라지는 줄기 셋: 이수율 보고(repHonest/repInflate/repPlan) · 놀림 건(teaseFormal/teaseTalk/teaseVerbal) · 모자란 물품(countReport/countWait/countBook)
   * 3) 결말 글 조각 D.END_BITS, 갈래 기록 D.BRANCHES */
  function SW(ax, id) { return function (S) { return !!(S.vary && S.vary.starts && S.vary.starts[ax] === id); }; }
  function CHS(id) { return function (S) { return S.chose ? S.chose['d:' + id] : undefined; }; }
  function SEEN(id) { return function (S) { return !!S.chose && S.chose['a:' + id] !== undefined; }; }
  function REL(id) { return function (S) { return (S.rel[id] || 0) >= 4 && !(S.vary && (S.vary.offP || []).indexOf(id) >= 0); }; }
  function PICK(id, list) { return function (S) { var i = CHS(id)(S); return list[i] || list[0]; }; }
  Object.assign(D.FLAGS, { repInflate: { rate: { paper: 1.1 } }, repPlan: { rate: { drill: 1.1 } } });
  D.DILEMMAS.push(
    /* 시작 조건: 임관 경로 */
    { id: 'st_rotc', year: 1, week: 31, tag: '보고', vfix: true, cond: SW('way', 'rotc'),
      title: '한 쪽으로 줄이라는 말',
      text: '학군단에서 배운 대로 월간 교육 계획서를 쪽마다 근거를 달아 열 쪽으로 만들었습니다. 중대 행정보급관은 내용은 맞는데 읽는 사람이 없을 길이라고 합니다. 제출은 사흘 뒤입니다.',
      choices: [
        { label: '한 쪽 요약본을 만들고 근거는 뒤에 붙인다', fx: { hp: -4, eval: 2, skill: 1 } },
        { label: '열 쪽 그대로 내고 요약은 말로 설명한다', fx: { hp: -1, eval: 1, trust: -1 } },
        { label: '소대 간부 둘에게 먼저 읽혀 보고 줄일 곳을 묻는다', fx: { hp: -2, trust: 2 },
          out: [{ p: 0.5, fx: { eval: 2 }, news: '간부들이 줄일 곳 세 군데를 짚어 주었습니다.' }, { p: 0.5, fx: {} }] }
      ] },
    { id: 'st_academy', year: 1, week: 31, tag: '병사', vfix: true, cond: SW('way', 'academy'),
      title: '조용한 아침 점호',
      text: '생도 때 배운 절차대로 아침 점호 보고를 받습니다. 병사들은 절차를 틀리지 않게 하지만 보고가 끝나면 아무 말도 하지 않습니다. 분대장 한 명이 점호 뒤에 편하게 말해도 되는지 묻습니다.',
      choices: [
        { label: '점호 절차는 두고 끝난 뒤 병사에게 한 마디씩 묻는다', fx: { hp: -3, trust: 3 } },
        { label: '절차를 줄이고 점호는 분대장에게 맡긴다', fx: { trust: 2, skill: -1, eval: -1 } },
        { label: '배운 방식 그대로 한 달 더 해 본다', fx: { skill: 2, trust: -3 },
          out: [{ p: 0.4, fx: { eval: 2 }, news: '점호가 흐트러지지 않는다는 말을 들었습니다.' }, { p: 0.6, fx: {} }] }
      ] },
    { id: 'st_civil', year: 1, week: 31, tag: '체력', vfix: true, cond: SW('way', 'civil'),
      title: '맨 뒤에서 달리는 소대장',
      text: '체력 검정 연습 구보에서 소대장이 맨 뒤에서 달립니다. 병사 한 명이 옆에서 속도를 맞춰 주겠다고 합니다. 병사들은 회사에 다니다 온 소대장이라 이야기가 편하다고 합니다.',
      choices: [
        { label: '병사와 매일 아침 따로 달린다', fx: { hp: -5, trust: 3, skill: 1 } },
        { label: '체력은 기록 관리만 하고 시간은 면담에 쓴다', fx: { trust: 2, eval: -2 } },
        { label: '소대 훈련에서 달리기 조를 속도별로 나눈다', fx: { hp: -2, eval: 1, trust: -1 } }
      ] },
    /* 시작 조건: 생활 습관 */
    { id: 'st_runner', year: 1, week: 35, tag: '체력', vfix: true, cond: SW('habit', 'runner'),
      title: '따라 뛰는 병사',
      text: '이른 아침에 혼자 뛰는 습관을 이어 가는데 병사 한 명이 따라 뛰기 시작했고 이제는 세 명입니다. 소대 아침 체조 시간과 겹쳐 중대장이 이유를 묻습니다.',
      choices: [
        { label: '아침 체조 시간에 소대와 같이 뛴다', fx: { hp: -3, trust: 3 } },
        { label: '혼자 뛰는 시간으로 지키고 병사들은 체조에 보낸다', fx: { hp: 4, trust: -2 } },
        { label: '원하는 병사만 모아 중대 체력단련 시간에 구보 조를 연다', fx: { hp: -2, eval: 2, trust: 1 } }
      ] },
    { id: 'st_reader', year: 1, week: 35, tag: '훈련', vfix: true, cond: SW('habit', 'reader'),
      title: '교범 쪽수가 달린 계획',
      text: '소대 훈련 계획서에 교범 쪽수를 달아 올렸더니 부소대장이 현장에서는 그 순서로 하지 않는다고 합니다. 평가는 다음 달이고 교범의 순서와 소대가 해 온 순서가 다릅니다.',
      choices: [
        { label: '교범 쪽을 보여 주며 순서를 설명한다', fx: { hp: -3, skill: 2, trust: -1 } },
        { label: '소대 순서에 교범 내용을 끼워 넣는다', fx: { hp: -2, skill: 1, trust: 2 } },
        { label: '두 순서로 한 번씩 연습해 보고 평가 순서를 정한다', fx: { hp: -5, skill: 1, eval: 2 } }
      ] },
    { id: 'st_family', year: 1, week: 35, tag: '당직', vfix: true, cond: SW('habit', 'family'),
      title: '금요일마다 겹치는 당직',
      text: '금요일 저녁에 가족과 통화하는 것이 일과인데 이번 달은 금요일 저녁 당직이 세 번 있습니다. 동기들도 금요일 당직은 피하고 싶어 합니다.',
      choices: [
        { label: '금요일 당직 하나를 주말 낮 당직과 바꾼다', fx: { fam: 3, eval: -1, hp: -2 } },
        { label: '당직 중 쉬는 시간에 짧게 통화한다', fx: { fam: 1, hp: -1 } },
        { label: '가족에게 통화를 일요일 오후로 옮기자고 한다', fx: { fam: -1, hp: 2 } }
      ] },
    /* 시작 조건: 함께하는 사람들 */
    { id: 'st_vet', year: 1, week: 42, tag: '서류', vfix: true, cond: SW('mate', 'vet'),
      title: '서명만 하시면 됩니다',
      text: '{p:senior} 중사가 이번 달 훈련 서류를 한 묶음 가져와 서명만 하시면 된다고 합니다. 서류는 열두 장이고 소대장 서명 칸이 모두 있습니다.',
      choices: [
        { label: '서류를 한 장씩 읽고 서명한다', fx: { hp: -4, skill: 1, trust: 1 } },
        { label: '믿고 한꺼번에 서명한다', fx: { eval: 1 },
          out: [{ p: 0.25, fx: { eval: -6 }, news: '서명한 서류 한 장에 날짜가 틀려 있었습니다.' }, { p: 0.75, fx: { trust: 2 } }] },
        { label: '서류마다 무슨 내용인지 {p:senior} 중사에게 설명해 달라고 한다', fx: { hp: -2, trust: 2, skill: 1 } }
      ] },
    { id: 'st_newbie', year: 1, week: 42, tag: '면담', vfix: true, cond: SW('mate', 'newbie'),
      title: '매번 같은 이야기',
      text: '신병 일곱 명이 같은 분기에 전입해 면담이 매주 이어집니다. 병사 한 명은 면담마다 집 걱정을 같은 말로 합니다. 면담 일정이 훈련 시간과 겹칩니다.',
      choices: [
        { label: '면담을 한 사람당 20분으로 끊는다', fx: { eval: 1, trust: -1, hp: -2 } },
        { label: '신병 면담을 분대장에게 나눠 맡긴다', fx: { trust: 1, hp: 2, safe: -2 } },
        { label: '집 걱정이 큰 병사는 중대 상담 시간에 연결한다', fx: { trust: 2, hp: -3 },
          out: [{ p: 0.5, fx: { safe: 2 }, news: '상담 뒤 그 병사의 면담 횟수가 줄었습니다.' }, { p: 0.5, fx: {} }] }
      ] },
    { id: 'st_strict', year: 1, week: 42, tag: '보고', vfix: true, cond: SW('mate', 'strict'),
      title: '빨간 줄 일곱 개',
      text: '중대장이 소대 훈련 결과 보고서를 쪽마다 읽고 빨간 줄을 쳐서 돌려보냈습니다. 이번 주 보고서에는 줄이 일곱 개입니다. 같은 종류의 보고서를 다음 주에도 올려야 합니다.',
      choices: [
        { label: '줄마다 고쳐 당일에 다시 낸다', fx: { hp: -5, eval: 3 } },
        { label: '줄을 친 이유를 물으러 가서 기준을 듣는다', fx: { hp: -2, eval: 1, trust: 1 },
          out: [{ p: 0.4, fx: { eval: 2 }, news: '중대장이 자주 치는 줄의 기준을 알려 주었습니다.' }, { p: 0.6, fx: {} }] },
        { label: '다음 주부터 쓸 보고서 틀을 만들어 둔다', fx: { hp: -4, eval: 1, skill: 1 } }
      ] },

    /* 줄기 1 · 이수율 보고(시작 창 o_report100): 5년차에 갈래마다 다른 일이 온다 */
    { id: 'repHonestAsk', year: 5, week: 22, tag: '보고', vfix: true, cond: function (S) { return !!S.flags.repHonest; },
      title: '이수율 열 개의 줄',
      text: '대대 교육 담당 {p:staffer} 대위가 중대별 교육 이수율을 한 표에 놓고 봅니다. 우리 중대는 3년 전부터 실제 숫자대로 92% 안팎으로 써 왔고 다른 중대는 모두 100%입니다. {p:staffer} 대위가 그 차이가 어디서 나는지 설명해 달라고 합니다.',
      choices: [
        { label: '미이수 병사별 사유를 표로 만들어 설명한다', fx: { hp: -4, eval: 2, trust: 1 } },
        { label: '다른 중대도 실제 이수 인원을 쓰자고 의견을 낸다', fx: { eval: -2, trust: 1 },
          out: [{ p: 0.5, fx: { eval: 4 }, news: '대대가 다음 분기 양식에 실제 이수 인원 칸을 넣었습니다.' }, { p: 0.5, fx: { eval: -3 }, news: '다른 중대장들이 의견을 낸 일을 불편해했습니다.' }] },
        { label: '보충 교육을 늘려 올해 이수율을 98% 위로 올린다', fx: { hp: -8, eval: 3, trust: -2 } }
      ] },
    { id: 'repInflateAudit', year: 5, week: 22, tag: '보고', vfix: true, cond: function (S) { return !!S.flags.repInflate; },
      title: '표본으로 뽑힌 이수 기록',
      text: '상급 부대 점검단이 대대 교육 기록에서 중대별 표본을 뽑는다고 합니다. 대대 교육 담당 {p:staffer} 대위는 3년 전 100%로 올린 우리 중대 이수 기록의 증빙이 있는지 묻습니다. 서류함에는 증빙이 반쯤 있습니다.',
      choices: [
        { label: '있는 증빙을 모으고 빠진 부분은 빠졌다고 말한다', fx: { hp: -5, eval: -3, trust: 1 } },
        { label: '그 해 교육 일지를 다시 만들어 맞춘다', fx: { eval: 2 },
          out: [{ p: 0.3, fx: { eval: -14 }, news: '일지의 날짜가 맞지 않는다는 지적을 받았습니다.' }, { p: 0.7, fx: {} }] },
        { label: '{p:staffer} 대위에게 먼저 사정을 말하고 정리할 방법을 묻는다', fx: { hp: -2, eval: -2 },
          out: [{ p: 0.6, fx: { eval: 3 }, news: '정리하는 방법을 알려 주어 점검 전에 기록을 보완했습니다.' }, { p: 0.4, fx: {} }] }
      ] },
    { id: 'repPlanFollow', year: 5, week: 22, tag: '교육', vfix: true, cond: function (S) { return !!S.flags.repPlan; },
      title: '사격 주에 겹친 보충 교육',
      text: '3년 전에 시작한 보충 교육 주간이 이번 분기에는 대대 사격 일정과 같은 주입니다. 보충 교육 대상은 병사 열한 명이고 그중 여섯 명이 사격 조에 들어 있습니다.',
      choices: [
        { label: '보충 교육을 사격 주 앞뒤 이틀로 나눈다', fx: { hp: -4, safe: 1, trust: 1 } },
        { label: '사격 일정을 다음 주로 옮겨 달라고 요청한다', fx: { eval: -1 },
          out: [{ p: 0.5, fx: { eval: 2 }, news: '대대에서 사격 일정을 옮겨 주었습니다.' }, { p: 0.5, fx: { eval: -2 }, news: '일정은 그대로였습니다.' }] },
        { label: '대상 병사를 사격 조에 먼저 넣고 보충 교육은 오후로 돌린다', fx: { safe: -3, eval: 2, trust: -1 } }
      ] },

    /* 줄기 2 · 놀림 건(시작 창 o_teasing): 3년차에 갈래마다 다른 일이 온다 */
    { id: 'teaseFormalBack', year: 3, week: 24, tag: '병영', vfix: true, cond: function (S) { return !!S.flags.teaseFormal; },
      title: '돌아온 자리 배정',
      text: '정식 절차로 분리해 두었던 병사 둘이 같은 생활관으로 돌아옵니다. 분대장 {p:student} 상병은 자리를 어떻게 정할지 이번 주 안에 알려 달라고 합니다.',
      choices: [
        { label: '자리를 떨어뜨려 배정하고 매주 둘을 따로 면담한다', fx: { hp: -4, safe: 3, trust: 1 } },
        { label: '분대장에게 자리 배정을 맡기고 한 주 뒤에 상황을 듣는다', fx: { hp: -1, safe: -2, trust: 2 } },
        { label: '한 병사를 다른 분대로 옮겨 달라고 중대에 요청한다', fx: { eval: -2, safe: 3, trust: -1 } }
      ] },
    { id: 'teaseTalkAgain', year: 3, week: 24, tag: '병영', vfix: true, cond: function (S) { return !!S.flags.teaseTalk; },
      title: '다시 줄어든 말수',
      text: '소대 안에서 풀었던 놀림 건의 병사가 다시 말수가 줄었다고 분대장 {p:student} 상병이 알려 옵니다. 이번에는 아무도 무슨 일인지 말하지 않습니다.',
      choices: [
        { label: '이번에는 정식 절차로 보고한다', fx: { safe: 6, eval: -3, trust: -1 } },
        { label: '그 병사만 따로 불러 이야기를 듣는다', fx: { hp: -4, trust: 3 } },
        { label: '분대 전체를 모아 생활 규칙을 다시 정한다', fx: { hp: -2, safe: 2, eval: 1, trust: -2 } }
      ] },
    { id: 'teaseVerbalAsk', year: 3, week: 24, tag: '병영', vfix: true, cond: function (S) { return !!S.flags.teaseVerbal; },
      title: '기록이 없는 보고',
      text: '중대장이 지난해 말로만 알린 놀림 건을 서면 보고서에서 찾았는데 없다며 어떻게 된 일인지 묻습니다. 분대장 {p:student} 상병은 그 병사가 아직도 가끔 혼자 있는다고 합니다.',
      choices: [
        { label: '날짜와 내용을 지금 적어 서면으로 올린다', fx: { hp: -3, eval: -2, safe: 4 } },
        { label: '그때 말로 알렸고 이미 끝난 일이라고 답한다', fx: { eval: 1, safe: -3, trust: -2 } },
        { label: '병사와 분대장에게 확인을 받아 기록을 만들어 올린다', fx: { hp: -5, trust: 2, safe: 2 } }
      ] },

    /* 줄기 3 · 모자란 물품(시작 창 o_count): 3년차에 갈래마다 다른 일이 온다 */
    { id: 'countReportBack', year: 3, week: 31, tag: '점검', vfix: true, cond: function (S) { return !!S.flags.countReport; },
      title: '다시 오는 점검 날',
      text: '첫해 분기 점검에서 모자란 물품을 바로 보고했던 일을 보급 담당이 기억합니다. 올해부터 소대 물품은 소대장이 매달 한 번 장부와 직접 대조하라고 합니다. {p:senior} 중사는 대조에 하루가 걸린다고 합니다.',
      choices: [
        { label: '매달 첫 주에 직접 센다', fx: { hp: -4, eval: 1, safe: 2 } },
        { label: '분대장들에게 분대별 대조를 맡긴다', fx: { trust: 2, hp: -1 },
          out: [{ p: 0.3, fx: { eval: -4 }, news: '분대 한 곳이 숫자를 잘못 적었습니다.' }, { p: 0.7, fx: {} }] },
        { label: '보급 담당과 대조 날을 훈련 없는 주로 같이 잡는다', fx: { hp: -2, eval: 1, trust: -1 } }
      ] },
    { id: 'countWaitBack', year: 3, week: 31, tag: '점검', vfix: true, cond: function (S) { return !!S.flags.countWait; },
      title: '또 하나 모자란 물품',
      text: '이번 분기 점검에서도 물품이 하나 모자랍니다. 첫해에 하루 더 찾아본 일을 아는 {p:senior} 중사가 이번에도 찾아볼까요 하고 먼저 묻습니다.',
      choices: [
        { label: '찾아보지 않고 바로 보고한다', fx: { eval: -2, hp: 1 } },
        { label: '반나절만 찾고 그 뒤에 보고한다', fx: { hp: -2 },
          out: [{ p: 0.5, fx: { trust: 1 }, news: '창고 안쪽 상자에서 찾았습니다.' }, { p: 0.5, fx: { eval: -3 }, news: '찾지 못해 보고가 반나절 늦었습니다.' }] },
        { label: '모자란 이유를 {p:senior} 중사와 따져 보고서에 쓴다', fx: { hp: -4, eval: 1, trust: 1 } }
      ] },
    { id: 'countBookBack', year: 3, week: 31, tag: '점검', vfix: true, cond: function (S) { return !!S.flags.countBook; },
      title: '장부와 창고가 다른 물품',
      text: '장부를 맞춰 두었던 물품이 이번에는 대대 정비 점검 대상에 올랐습니다. 장부와 창고 숫자가 다르다는 것을 아는 사람은 {p:senior} 중사와 나입니다.',
      choices: [
        { label: '장부를 실제 숫자로 고쳐 두고 점검 전에 보고한다', fx: { eval: -3, hp: -2 } },
        { label: '장부는 그대로 두고 점검을 받는다', fx: { eval: 1 },
          out: [{ p: 0.35, fx: { eval: -12 }, news: '점검에서 장부와 창고 숫자가 맞지 않는다는 지적을 받았습니다.' }, { p: 0.65, fx: {} }] },
        { label: '{p:senior} 중사와 모자란 물품을 채울 방법을 찾아본다', fx: { hp: -3, trust: -1 },
          out: [{ p: 0.5, fx: { eval: 2 }, news: '다른 소대에서 남는 물품을 빌려 올 수 있었습니다.' }, { p: 0.5, fx: { eval: -3 }, news: '채우지 못해 점검 때 설명이 길어졌습니다.' }] }
      ] }
  );

  /* ---------- 결말 글 조각 ---------- */
  D.END_BITS = [
    { g: 'start', id: 'rotc', when: SW('way', 'rotc'), text: '학군단을 마치고 임관해 첫 소대의 계획서는 학군단 때 배운 양식으로 썼습니다.' },
    { g: 'start', id: 'academy', when: SW('way', 'academy'), text: '사관학교를 마치고 임관해 첫 소대에서는 병사와 말을 트는 데 시간이 걸렸습니다.' },
    { g: 'start', id: 'civil', when: SW('way', 'civil'), text: '회사에서 일하다 임관해 병사들과는 말이 잘 통했고 체력 검정 연습 구보에서는 늘 뒤쪽이었습니다.' },
    { g: 'start', id: 'strict', when: SW('mate', 'strict'), text: '첫 중대장은 보고서마다 빨간 줄을 치는 사람이었습니다.' },
    { g: 'choice', id: 'quarrel', when: function (S) { return !!S.chose && S.chose['d:o_quarrel'] !== undefined && S.chose['d:o_quarrel'] < 2; },
      text: function (S) { return S.chose && S.chose['d:o_quarrel'] === 1 ? '5년차에 행정보급관과 소대장이 일을 나누다 다퉜을 때 소대장 편을 들었습니다.' : '5년차에 행정보급관과 소대장이 일을 나누다 다퉜을 때 행정보급관 편을 들었습니다.'; } },
    { g: 'choice', id: 'exitReady', pri: -1, when: function (S) { return !!S.flags.exitReady && ['ltc', 'maj20', 'honor'].indexOf(S.endKind || (S.rank === 'ltc' ? 'ltc' : 'maj20')) >= 0; }, text: '7년차에 전역 지원서를 써 두었지만 내지는 않았습니다.' },
    { g: 'choice', id: 'grad', when: function (S) { return !!S.flags.grad && (S.endY || 20) >= 10; }, text: '7년차에 야간 대학원에 등록해 학위를 마쳤습니다.' },
    { g: 'choice', id: 'tf', when: function (S) { return !!S.flags.tf; }, text: '10년차에 소령 진급 심사를 앞두고 상급 부대 과제팀에 자원해 파견을 다녀왔습니다.' },
    { g: 'choice', id: 'parental', when: function (S) { return !!S.flags.parental; }, text: '10년차에 육아휴직이나 연가를 길게 붙여 쓴 해가 있었습니다.' },
    { g: 'choice', id: 'retryHQ', when: function (S) { return !!S.flags.retryHQ; }, text: '소령 진급에서 한 번 빠진 뒤 마지막 기회에 상급 부대 참모 자리에 지원했습니다.' },
    { g: 'choice', id: 'room', when: function (S) { return !!S.flags.roomJunior || !!S.flags.roomFamily; },
      text: function (S) { return S.flags.roomJunior ? '12년차에 빈 간부 숙소 세 칸을 신임 하사들에게 배정했습니다.' : '12년차에 빈 간부 숙소 세 칸을 가족과 떨어져 사는 상사들에게 배정했습니다.'; } },
    { g: 'choice', id: 'hpCap', when: function (S) { return !!S.flags.hpCap; }, text: '재검 소견이 나왔을 때 치료를 진급 심사 뒤로 미뤘습니다.' },
    { g: 'stem', id: 'repHonest', when: function (S) { return !!S.flags.repHonest && CHS('repHonestAsk')(S) !== undefined; },
      text: PICK('repHonestAsk', ['3년차에 이수율을 92%로 쓴 일은 5년차에 대대 교육 담당이 다시 물었고, 미이수 병사별 사유를 표로 만들어 설명했습니다.', '3년차에 이수율을 92%로 쓴 일은 5년차에 대대 교육 담당이 다시 물었고, 다른 중대도 실제 이수 인원을 쓰자는 의견을 냈습니다.', '3년차에 이수율을 92%로 쓴 일은 5년차에 대대 교육 담당이 다시 물었고, 보충 교육을 늘려 98% 위로 올렸습니다.']) },
    { g: 'stem', id: 'repInflate', when: function (S) { return !!S.flags.repInflate && CHS('repInflateAudit')(S) !== undefined; },
      text: PICK('repInflateAudit', ['3년차에 이수율을 100%로 올려 쓴 일은 5년차 점검단 표본 점검을 앞두고 남은 증빙만 모아 빠진 부분은 빠졌다고 말했습니다.', '3년차에 이수율을 100%로 올려 쓴 일은 5년차 점검단 표본 점검을 앞두고 그 해 교육 일지를 다시 만들어 맞췄습니다.', '3년차에 이수율을 100%로 올려 쓴 일은 5년차 점검단 표본 점검을 앞두고 대대 교육 담당에게 먼저 사정을 말하고 정리 방법을 물었습니다.']) },
    { g: 'stem', id: 'repPlan', when: function (S) { return !!S.flags.repPlan && CHS('repPlanFollow')(S) !== undefined; },
      text: PICK('repPlanFollow', ['3년차에 보충 교육 일정을 함께 낸 뒤로, 5년차 사격 주에 겹친 보충 교육은 앞뒤 이틀로 나눠 진행했습니다.', '3년차에 보충 교육 일정을 함께 낸 뒤로, 5년차 사격 주에 겹친 보충 교육 때문에 사격 일정을 옮겨 달라고 대대에 요청했습니다.', '3년차에 보충 교육 일정을 함께 낸 뒤로, 5년차 사격 주에는 대상 병사를 사격 조에 먼저 넣고 보충 교육은 오후로 돌렸습니다.']) },
    { g: 'stem', id: 'teaseFormal', when: function (S) { return !!S.flags.teaseFormal && CHS('teaseFormalBack')(S) !== undefined; },
      text: PICK('teaseFormalBack', ['2년차에 병사 놀림 건을 정식 절차로 처리했고, 3년차에 분리했던 병사 둘이 돌아올 때 자리를 떨어뜨려 배정하고 매주 따로 면담했습니다.', '2년차에 병사 놀림 건을 정식 절차로 처리했고, 3년차에 분리했던 병사 둘이 돌아올 때 자리 배정을 분대장에게 맡기고 한 주 뒤에 상황을 들었습니다.', '2년차에 병사 놀림 건을 정식 절차로 처리했고, 3년차에 분리했던 병사 둘이 돌아올 때 한 병사를 다른 분대로 옮겨 달라고 중대에 요청했습니다.']) },
    { g: 'stem', id: 'teaseTalk', when: function (S) { return !!S.flags.teaseTalk && CHS('teaseTalkAgain')(S) !== undefined; },
      text: PICK('teaseTalkAgain', ['2년차에 놀림 건을 소대 안에서 풀었는데 3년차에 같은 병사의 말수가 다시 줄어 이번에는 정식 절차로 보고했습니다.', '2년차에 놀림 건을 소대 안에서 풀었는데 3년차에 같은 병사의 말수가 다시 줄어 그 병사만 따로 불러 이야기를 들었습니다.', '2년차에 놀림 건을 소대 안에서 풀었는데 3년차에 같은 병사의 말수가 다시 줄어 분대 전체와 생활 규칙을 다시 정했습니다.']) },
    { g: 'stem', id: 'teaseVerbal', when: function (S) { return !!S.flags.teaseVerbal && CHS('teaseVerbalAsk')(S) !== undefined; },
      text: PICK('teaseVerbalAsk', ['2년차에 놀림 건을 중대장에게 말로만 알렸다가 3년차에 기록이 없다는 말을 듣고 날짜와 내용을 적어 서면으로 올렸습니다.', '2년차에 놀림 건을 중대장에게 말로만 알렸다가 3년차에 기록이 없다는 말을 듣고 이미 끝난 일이라고 답했습니다.', '2년차에 놀림 건을 중대장에게 말로만 알렸다가 3년차에 기록이 없다는 말을 듣고 병사와 분대장에게 확인을 받아 기록을 만들었습니다.']) },
    { g: 'stem', id: 'countReport', when: function (S) { return !!S.flags.countReport && CHS('countReportBack')(S) !== undefined; },
      text: PICK('countReportBack', ['1년차 점검에서 모자란 물품을 바로 보고한 뒤, 3년차에 생긴 매달 장부 대조는 소대장이 직접 세는 것으로 정했습니다.', '1년차 점검에서 모자란 물품을 바로 보고한 뒤, 3년차에 생긴 매달 장부 대조는 분대장들에게 나눠 맡겼습니다.', '1년차 점검에서 모자란 물품을 바로 보고한 뒤, 3년차에 생긴 매달 장부 대조는 보급 담당과 훈련 없는 주로 날을 잡았습니다.']) },
    { g: 'stem', id: 'countWait', when: function (S) { return !!S.flags.countWait && CHS('countWaitBack')(S) !== undefined; },
      text: PICK('countWaitBack', ['1년차에 하루 더 찾아보고 보고한 일이 있어서, 3년차에 물품이 또 모자랐을 때는 찾지 않고 바로 보고했습니다.', '1년차에 하루 더 찾아보고 보고한 일이 있어서, 3년차에 물품이 또 모자랐을 때는 반나절만 찾고 보고했습니다.', '1년차에 하루 더 찾아보고 보고한 일이 있어서, 3년차에 물품이 또 모자랐을 때는 모자란 이유를 부소대장과 따져 보고서에 썼습니다.']) },
    { g: 'stem', id: 'countBook', when: function (S) { return !!S.flags.countBook && CHS('countBookBack')(S) !== undefined; },
      text: PICK('countBookBack', ['1년차에 장부를 맞춰 둔 물품은 3년차에 정비 점검 대상이 되었고 장부를 실제 숫자로 고쳐 점검 전에 보고했습니다.', '1년차에 장부를 맞춰 둔 물품은 3년차에 정비 점검 대상이 되었고 장부를 그대로 두고 점검을 받았습니다.', '1년차에 장부를 맞춰 둔 물품은 3년차에 정비 점검 대상이 되었고 모자란 물품을 채울 방법을 부소대장과 찾았습니다.']) },
    { g: 'person', id: 'yoon', when: function (S) { return REL('yoon')(S) && (SEEN('yoon3x')(S) || SEEN('yoon3n')(S)); }, text: '여단 참모가 된 {p:manager} 대령은 대대 대위들의 진급 추천 순서를 나에게 먼저 물었습니다.' },
    { g: 'person', id: 'kim', when: function (S) { return REL('kim')(S) && (SEEN('kim3x')(S) || SEEN('kim3n')(S)); }, text: '{p:mate} 소령과는 상급 부대 과제팀 자리가 하나뿐이던 일을 이야기한 뒤에도 연락을 이어 갑니다.' },
    { g: 'person', id: 'jung', when: function (S) { return REL('jung')(S) && (SEEN('jung3x')(S) || SEEN('jung3n')(S)); }, text: '전역을 앞둔 {p:senior} 원사는 중대 순번표를 후임 상사에게 넘겼습니다.' },
    { g: 'person', id: 'park', when: function (S) { return REL('park')(S) && (SEEN('park3x')(S) || SEEN('park3n')(S)); }, text: '{p:student} 소위가 소대장으로 전입해 첫 면담에서 훈련 계획서를 가져왔습니다.' }
  ];
  D.BRANCHES = [
    { id: 'repHonest', when: function (S) { return !!S.flags.repHonest; } }, { id: 'repInflate', when: function (S) { return !!S.flags.repInflate; } }, { id: 'repPlan', when: function (S) { return !!S.flags.repPlan; } },
    { id: 'teaseFormal', when: function (S) { return !!S.flags.teaseFormal; } }, { id: 'teaseTalk', when: function (S) { return !!S.flags.teaseTalk; } }, { id: 'teaseVerbal', when: function (S) { return !!S.flags.teaseVerbal; } },
    { id: 'countReport', when: function (S) { return !!S.flags.countReport; } }, { id: 'countWait', when: function (S) { return !!S.flags.countWait; } }, { id: 'countBook', when: function (S) { return !!S.flags.countBook; } }
  ];

  root.OFFICER_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
