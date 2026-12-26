/* 첫 콜 · 통장·물건·사람·주말·행사 날. 문구와 숫자는 이 파일에서 고칩니다. 전역 RIDER_MORE.
 * 주 번호는 pack.js 와 같은 0부터 센 주(3월 첫 주 = 0). 한 해 48주. 이야기는 4·14·24·34·44째 주, 행사 날은 8·18·28·38째 주, 주말은 26째 주에 둡니다.
 * role 은 장면 속 자리 키: manager(오 지사장), peer(도하), agency(진 사장), learner(새봄 → 은재).
 * 앱·가게·지사·동네·사람 이름은 모두 지어낸 것입니다. 앱 회사 이야기는 라이더들 사이의 이야기로만 씁니다.
 *
 * 깃발 표: 선택지에서 세우고(세우는 곳), 같은 사람의 다음 이야기가 창 글 alt 와 선택지 when 으로 읽습니다(읽는 곳).
 *   깃발          세우는 곳(선택지)                                   읽는 곳
 *   ohCalc        oh1 '단가표를 받아 계산해 본다'                      oh2 alt
 *   ohTry         oh1 '하루 지사 콜을 받아 본다'                       oh2 alt
 *   ohHelp        oh2 '주말 하루 배차를 돕는다', '팀장으로 주말 배차표를 짠다'  oh3 alt
 *   ohAsk         oh2 '단가가 왜 이런지 묻는다'                        oh3 alt
 *   dohaRoute     doha1 '도하를 따라 한 바퀴 돈다'                     doha2 alt
 *   dohaMemo      doha1 '길 메모만 받아 적는다'                        doha2 alt
 *   dohaSafe      doha2 '한 앱으로 안전하게 간다'                      doha3 alt
 *   dohaPlan      doha2 '근무표를 같이 짠다'                           doha3 alt
 *   jinWait       jin1 '물을 받고 기다린다'                            jin2 alt
 *   jinLog        jin1 '대기 시간을 적어 둔다'                         jin2 alt·선택지 when
 *   jinTable      jin2 '접수 시간을 같이 정한다'                       jin3 alt
 *   jinFirst      jin2 '가게 콜을 먼저 받는다'                         jin3 alt
 *   saebomHelp    saebom1 '포장 순서를 같이 정리한다'                  saebom2 alt
 *   saebomTime    saebom1 '주문 많은 시간을 알려 준다'                 saebom2 alt
 *   eunjaeCalc    eunjae1 '비용 계산을 같이 해 본다'                   eunjae2 alt
 *   eunjaeTime    eunjae1 '돈 되는 시간대를 알려 준다'                 eunjae2 alt
 *   eunjaeGear    eunjae1 '안전 장비부터 챙기게 한다'                  eunjae2 alt
 *   eunjaeNight   eunjae2 '같이 나가 이동 길을 맞춘다'                 eunjae3 alt
 *   eunjaeLimit   eunjae2 '밤 콜은 두 시간만 하게 한다'                eunjae3 alt
 * 길·시작 조건 읽기: oh2 는 S.path 'branch', oh3 은 S.flags.brLead 로 선택지를 바꿉니다.
 * 선택지의 lean 은 call 콜 먼저, safe 안전 먼저, people 사람 먼저, calc 계산 먼저, self 내 몸·생활 먼저 입니다. */
(function (root) {
  var isNode = typeof module !== 'undefined' && module.exports;
  function C(label, fx, out, extra) { var c = { label: label, fx: fx }; if (out) c.out = out; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  function days(list) { var r = []; list.forEach(function (d) { d.stages.forEach(function (st) { var x = {}; for (var k in d) x[k] = d[k]; delete x.stages; x.id = d.id + '_' + st; x.stage = st; r.push(x); }); }); return r; }
  function has(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function lacks(f) { return function (S) { return !(S.flags && S.flags[f]); }; }
  function pathIs(p) { return function (S) { return S.path === p; }; }
  function pathNot(p) { return function (S) { return S.path !== p; }; }

  var M = {};

  M.WALLET = { name: '통장', unit: '만 원', perYear: function () { return 0; }, note: '콜 수입이 주마다 들어오고 생활비·오토바이 값·보험이 달마다 나갑니다.' };

  M.SHOP = [
    { id: 'plant', name: '작은 화분', price: 5, fromStage: 'y1', line: '방 창가에 작은 화분을 하나 놓았습니다.', eff: '7주에 체력 +1', mod: { regen: 0.15 } },
    { id: 'mount', name: '튼튼한 거치대', price: 7, fromStage: 'y1', line: '핸들에 단단히 고정되어 휴대폰 화면이 흔들리지 않습니다.', eff: '동네 콜에 드는 체력 8% 줄어듦', mod: { cost: { call: 0.92 } } },
    { id: 'gloves', name: '방한 장갑', price: 6, fromStage: 'y1', line: '손가락 끝까지 두툼해서 겨울 아침에도 핸들이 덜 차갑습니다.', eff: '궂은 날 콜에 드는 체력 8% 줄어듦', mod: { cost: { storm: 0.92 } } },
    { id: 'kettle', name: '전기 주전자', price: 8, fromStage: 'y1', line: '집에 돌아와 따뜻한 물을 바로 마실 수 있습니다.', eff: '정산·장부에 드는 체력 10% 줄어듦', mod: { cost: { book: 0.9 } } },
    { id: 'raincoat', name: '튼튼한 우비', price: 9, fromStage: 'y1', line: '상의와 하의가 나뉘어 있고 소매 끝이 조여집니다.', eff: '궂은 날 콜에 드는 체력 12% 줄어듦', mod: { cost: { storm: 0.88 } } },
    { id: 'helmet', name: '새 헬멧', price: 15, fromStage: 'y1', line: '턱끈이 잘 맞고 안쪽 패드가 푹신해서 오래 써도 머리가 덜 아픕니다.', eff: '서둘러 처리한 뒤탈 위험 10% 줄어듦', mod: { risk: 0.9 } },
    { id: 'charger', name: '보조 배터리', price: 9, fromStage: 'y2', line: '휴대폰이 꺼질 걱정 없이 하루를 돕니다.', eff: '묶음 콜 마감 +1주', mod: { dueTask: { bundle: 1 } } },
    { id: 'seat', name: '안장 방석', price: 14, fromStage: 'y2', line: '안장 위에 얹는 방석이라 오래 타도 허리가 덜 뻐근합니다.', eff: '먼 콜에 드는 체력 10% 줄어듦', mod: { cost: { far: 0.9 } } },
    { id: 'boots', name: '방수 신발', price: 12, fromStage: 'y2', line: '가게 앞에서 오래 서 있어도 발이 젖지 않습니다.', eff: '조리 대기에 드는 체력 10% 줄어듦', mod: { cost: { wait: 0.9 } } },
    { id: 'fan', name: '선풍기', price: 10, fromStage: 'y2', line: '여름 밤 방에 돌아와 땀을 식히는 용도로 두었습니다.', eff: '단지·원룸 배달에 드는 체력 8% 줄어듦', mod: { cost: { apt: 0.92 } } },
    { id: 'heater', name: '작은 난로', price: 25, fromStage: 'y3', line: '겨울 밤 방 안이 금세 따뜻해집니다.', eff: '5주에 체력 +1', mod: { regen: 0.2 } },
    { id: 'lamp', name: '책상 스탠드', price: 12, fromStage: 'y3', line: '밤에 정산 내역을 맞출 때 눈이 덜 아픕니다.', eff: '정산·장부 마감 +1주', mod: { dueTask: { book: 1 } } },
    { id: 'shelf', name: '공구 책장', price: 60, fromStage: 'y6', line: '공구와 부품 상자, 정비 책을 칸마다 나누어 꽂았습니다.', eff: '오토바이 점검에 드는 체력 10% 줄어듦', mod: { cost: { maint: 0.9 } } }
  ];

  M.PEOPLE = [
    { id: 'oh', role: 'manager', name: '오 지사장', line: '번개대행 솔빛지사 지사장. 40대이고 배차표를 늘 직접 확인합니다. 가게와 라이더 사이에서 단가를 맞추는 일을 합니다.' },
    { id: 'doha', role: 'peer', name: '도하', line: '쉼터에서 자주 만나는 전업 3년차 선배 라이더. 6년차부터 지사에서 일하고 10년차에 지사 팀장이 됩니다.' },
    { id: 'jin', role: 'agency', name: '진 사장', line: '솔빛통닭 사장. 50대이고 20년 된 치킨집을 합니다. 픽업 때마다 물을 한 병씩 건넵니다.' },
    { id: 'saebom', role: 'learner', name: '새봄', line: '골목 끝 새 가게 알바. 하람대 학생이고 주문서 보는 일이 아직 서툽니다. 1~4년차에 나옵니다.' },
    { id: 'eunjae', role: 'learner', name: '은재', line: '6년차부터 오는 부업 신입 라이더. 하람대 학생이고 시험이 없는 주에 나옵니다.' }
  ];

  M.ARCS = [
    /* 도하 */
    { id: 'doha1', who: 'doha', stage: 'y1', week: 14, tag: '선배 라이더', title: '점심 전 지름길', bubble: 'ask',
      text: '점심 피크 전 쉼터에서 선배 라이더 도하가 바람고개 쪽 지름길을 알려 주겠다고 합니다. 같이 돌면 점심 콜 몇 개를 놓칩니다.',
      choices: [
        C('도하를 따라 한 바퀴 돈다', { hp: -3, skill: 3, grade: -2, rep: 2 }, null, { flag: 'dohaRoute', lean: 'people' }),
        C('길 메모만 받아 적는다', { hp: -1, skill: 1, safe: 1 }, null, { flag: 'dohaMemo', lean: 'calc' }),
        C('점심 콜부터 받는다', { hp: -4, grade: 3, coin: 3, rep: -1 }, null, { rel: -1, lean: 'call' }),
        C('오늘은 쉬고 다음에 듣는다', { hp: 2, grade: -1 }, null, { lean: 'self' })
      ] },
    { id: 'doha2', who: 'doha', stage: 'y4', week: 4, tag: '선배 라이더', title: '두 앱 쓰는 요령', bubble: 'note',
      text: '도하가 다음 달부터 번개대행 솔빛지사로 옮긴다며, 두 앱을 같이 켜는 요령을 마지막으로 알려 주겠다고 합니다.',
      alt: [
        { when: has('dohaRoute'), text: '같이 바람고개 길을 돌았던 도하가 다음 달부터 지사로 옮긴다며, 두 앱을 같이 켜는 요령을 알려 주겠다고 합니다.' },
        { when: has('dohaMemo'), text: '내가 길 메모를 받아 적을 때 지켜보던 도하가 다음 달 지사로 옮긴다며, 두 앱 쓰는 요령을 알려 주겠다고 합니다.' }
      ],
      choices: [
        C('두 앱을 같이 켠다', { hp: -4, coin: 6, grade: -2, safe: -2 }, null, { lean: 'call' }),
        C('한 앱으로 안전하게 간다', { hp: -1, safe: 3, coin: 1 }, null, { flag: 'dohaSafe', lean: 'safe' }),
        C('근무표를 같이 짠다', { hp: -2, coin: 3, rep: 2, safe: 1 }, null, { flag: 'dohaPlan', lean: 'calc' }),
        C('점심만 하고 쉰다', { hp: 3, coin: -3, grade: -3 }, null, { lean: 'self' })
      ] },
    { id: 'doha3', who: 'doha', stage: 'y10', week: 24, tag: '지사 팀장', title: '구역을 나누는 날', bubble: 'sweat',
      text: '지사 팀장이 된 도하가 배차표를 짜다 말고, 내 구역 콜 가운데 일부를 지사 신입에게 넘기면 어떻겠느냐고 묻습니다.',
      alt: [
        { when: has('dohaSafe'), text: '한 앱으로 안전하게 일하라던 도하가 지사 팀장이 되어, 내 구역 콜 가운데 일부를 신입에게 넘기면 어떻겠느냐고 묻습니다.' },
        { when: has('dohaPlan'), text: '근무표를 같이 짰던 도하가 지사 팀장이 되어, 내 구역 콜 가운데 일부를 신입에게 넘기면 어떻겠느냐고 묻습니다.' }
      ],
      choices: [
        C('구역 일부를 신입에게 넘긴다', { hp: 3, coin: -6, rep: 3, grade: -2 }, null, { lean: 'people' }),
        C('내 구역을 그대로 지킨다', { hp: -3, coin: 6, grade: 3, rep: -1 }, null, { rel: -1, lean: 'call' }),
        C('신입 안전 교육을 같이 연다', { hp: -3, safe: 3, rep: 3, coin: -2 }, null, { lean: 'safe' }),
        C('건수 기록표로 따져 본다', { hp: -1, coin: 3, skill: 1, rep: -1 }, null, { rel: 0, lean: 'calc' })
      ] },
    /* 오 지사장 */
    { id: 'oh1', who: 'oh', stage: 'y3', week: 34, tag: '지사장', title: '지사 단가표', bubble: 'note',
      text: '번개대행 솔빛지사 오 지사장이 쉼터에 들러 지사 단가표와 배차 규칙이 적힌 종이를 건넵니다. 읽어 보고 이야기하자고 합니다.',
      choices: [
        C('단가표를 받아 계산해 본다', { hp: -2, coin: 3, skill: 1 }, null, { flag: 'ohCalc', lean: 'calc' }),
        C('하루 지사 콜을 받아 본다', { hp: -4, coin: 4, rep: 2, grade: -2 }, null, { flag: 'ohTry', lean: 'call' }),
        C('종이를 쉼터 동료에게 돌린다', { hp: -1, rep: 4, coin: -1 }, null, { lean: 'people' }),
        C('지금은 앱만 하겠다고 한다', { hp: 1, grade: 2, rep: -2 }, null, { lean: 'self' })
      ] },
    { id: 'oh2', who: 'oh', stage: 'y8', week: 24, tag: '지사장', title: '사람 구하는 주말', bubble: 'ask',
      text: '오 지사장이 주말에 라이더 둘이 빠졌다며 배차를 도와 달라고 합니다. 지사는 사람을 더 구하는 중입니다.',
      alt: [
        { when: has('ohCalc'), text: '단가표를 같이 따져 보았던 오 지사장이 주말에 라이더 둘이 빠졌다며 배차를 도와 달라고 합니다.' },
        { when: has('ohTry'), text: '하루 지사 콜을 해 본 나를 기억하는 오 지사장이 주말에 라이더 둘이 빠졌다며 배차를 도와 달라고 합니다.' }
      ],
      choices: [
        C('주말 하루 배차를 돕는다', { hp: -4, rep: 3, coin: 5 }, null, { flag: 'ohHelp', lean: 'people', when: pathNot('branch') }),
        C('팀장으로 주말 배차표를 짠다', { hp: -5, rep: 4, coin: 4 }, null, { flag: 'ohHelp', lean: 'people', when: pathIs('branch') }),
        C('사람 구하는 글을 써 준다', { hp: -2, rep: 3, coin: -1 }, null, { lean: 'people' }),
        C('단가가 왜 이런지 묻는다', { hp: -1, skill: 1, coin: 2, rep: -1 }, null, { rel: 0, flag: 'ohAsk', lean: 'calc' }),
        C('내 시간이 안 된다고 한다', { hp: 2, rep: -2 }, null, { lean: 'self' })
      ] },
    { id: 'oh3', who: 'oh', stage: 'y12', week: 4, tag: '지사장', title: '신입 배차 맡기', bubble: 'heart',
      text: '오 지사장이 신입 라이더 셋의 배차를 한 달 동안 나에게 맡기고 싶다고 합니다. 내 콜은 그만큼 줄어듭니다.',
      alt: [
        { when: has('ohHelp'), text: '주말 배차를 도운 일을 기억하는 오 지사장이 신입 라이더 셋의 배차를 한 달 맡기고 싶다고 합니다. 내 콜은 줄어듭니다.' },
        { when: has('ohAsk'), text: '단가 이유를 물었던 나를 기억하는 오 지사장이 신입 라이더 셋의 배차를 한 달 맡기고 싶다고 합니다. 내 콜은 줄어듭니다.' }
      ],
      choices: [
        C('한 달 동안 맡는다', { hp: -3, rep: 4, coin: -4, grade: -3 }, null, { lean: 'people', when: lacks('brLead') }),
        C('팀장 일을 신입에게 나눈다', { hp: -2, rep: 4, coin: -3, grade: -2 }, null, { lean: 'people', when: has('brLead') }),
        C('내 단골 콜을 신입과 나눈다', { hp: -1, rep: 2, coin: -3, safe: 2 }, null, { lean: 'safe' }),
        C('내 콜만 계속 받는다', { hp: -3, coin: 8, grade: 3, rep: -3 }, null, { rel: -1, lean: 'call' }),
        C('신입 단가표를 정리한다', { hp: -2, coin: 2, skill: 1, rep: 1 }, null, { lean: 'calc' })
      ] },
    /* 진 사장 */
    { id: 'jin1', who: 'jin', stage: 'y2', week: 14, tag: '솔빛통닭', title: '물 한 병', bubble: 'ask',
      text: '솔빛통닭 튀김이 밀려 픽업이 20분 늦어집니다. 진 사장이 미안하다며 찬물을 한 병 건네는데, 다음 콜은 이미 떠 있습니다.',
      choices: [
        C('물을 받고 기다린다', { hp: 1, rep: 3, grade: -2 }, null, { flag: 'jinWait', lean: 'people' }),
        C('대기 시간을 적어 둔다', { hp: -1, coin: 1, skill: 1, rep: -1 }, null, { rel: 0, flag: 'jinLog', lean: 'calc' }),
        C('다음 콜로 먼저 간다', { hp: -3, grade: 2, coin: 3, rep: -3 }, null, { rel: -1, lean: 'call' }),
        C('기다리며 오토바이를 살핀다', { hp: -1, safe: 3, grade: -2, rep: 1 }, null, { lean: 'safe' })
      ] },
    { id: 'jin2', who: 'jin', stage: 'y6', week: 24, tag: '솔빛통닭', title: '가게 사정', bubble: 'sweat',
      text: '진 사장이 재료값이 올라 배달비 부담이 커졌다며, 주문 접수 시간을 줄일지 고민한다고 합니다. 줄이면 내 콜도 줄어듭니다.',
      alt: [
        { when: has('jinWait'), text: '찬물을 건네 주던 진 사장이 재료값이 올라 배달비 부담이 커졌다며, 주문 접수 시간을 줄일지 고민한다고 합니다.' },
        { when: has('jinLog'), text: '대기 시간을 적어 두는 나를 아는 진 사장이 재료값이 올라 주문 접수 시간을 줄일지 고민한다고 합니다.' }
      ],
      choices: [
        C('접수 시간을 같이 정한다', { hp: -2, rep: 4, coin: -2 }, null, { flag: 'jinTable', lean: 'people' }),
        C('대기 기록을 보여 준다', { hp: -1, rep: 2, coin: 3 }, null, { lean: 'calc', when: has('jinLog') }),
        C('배달비를 같이 계산해 본다', { hp: -2, rep: 1, coin: 2, skill: 1 }, null, { lean: 'calc', when: lacks('jinLog') }),
        C('가게 콜을 먼저 받는다', { hp: -4, coin: 4, grade: 2, rep: 1 }, null, { flag: 'jinFirst', lean: 'call' }),
        C('피크 뒤에 오겠다고 한다', { hp: 2, rep: -2, coin: -1 }, null, { lean: 'self' })
      ] },
    { id: 'jin3', who: 'jin', stage: 'y10', week: 14, tag: '솔빛통닭', title: '가게를 어떻게 할지', bubble: 'heart',
      text: '진 사장이 20년 된 가게를 올해 안에 어떻게 할지 정해야 한다며, 쉬는 시간에 단골 라이더인 나에게 조용히 의견을 묻습니다.',
      alt: [
        { when: has('jinTable'), text: '접수 시간을 같이 정했던 진 사장이 20년 된 가게를 올해 안에 어떻게 할지 정해야 한다며, 나에게 의견을 묻습니다.' },
        { when: has('jinFirst'), text: '가게 콜을 먼저 받아 주던 진 사장이 20년 된 가게를 올해 안에 어떻게 할지 정해야 한다며, 나에게 의견을 묻습니다.' }
      ],
      choices: [
        C('단골 손님에게 먼저 알린다', { hp: -2, rep: 4, coin: -1 }, null, { lean: 'people' }),
        C('배달 건수 기록을 건넨다', { hp: -1, coin: 2, rep: 1, skill: 1 }, null, { lean: 'calc' }),
        C('마지막까지 가게 콜을 받는다', { hp: -4, coin: 5, grade: 2, rep: 2 }, null, { lean: 'call' }),
        C('내 일정부터 정리한다', { hp: 2, rep: -1 }, null, { lean: 'self' })
      ] },
    /* 새봄 */
    { id: 'saebom1', who: 'saebom', stage: 'y1', week: 34, tag: '골목 끝 새 가게', title: '미안해하는 알바', bubble: 'sweat',
      text: '골목 끝 새 가게 알바 새봄이 포장이 늦어 미안하다고 합니다. 하람대 수업 사이에 일해서 주문서 보는 일이 아직 서툽니다.',
      choices: [
        C('포장 순서를 같이 정리한다', { hp: -2, rep: 3, grade: -1 }, null, { flag: 'saebomHelp', lean: 'people' }),
        C('주문 많은 시간을 알려 준다', { hp: -1, rep: 2, skill: 1 }, null, { flag: 'saebomTime', lean: 'calc' }),
        C('괜찮다고 하고 다음 콜로 간다', { hp: -2, grade: 2, coin: 2, rep: -1 }, null, { rel: 0, lean: 'call' })
      ] },
    { id: 'saebom2', who: 'saebom', stage: 'y3', week: 14, tag: '골목 끝 새 가게', title: '시험 기간 알바', bubble: 'ask',
      text: '새봄이 시험 기간이라 저녁 알바를 줄이고 싶다며, 주문이 몰리는 시간을 피해 픽업해 줄 수 있느냐고 묻습니다.',
      alt: [
        { when: has('saebomHelp'), text: '포장 순서를 같이 정리했던 새봄이 시험 기간이라 저녁 알바를 줄이고 싶다며, 몰리는 시간을 피해 픽업해 줄 수 있느냐고 묻습니다.' },
        { when: has('saebomTime'), text: '주문 많은 시간을 알려 준 나에게 새봄이 시험 기간이라 저녁 알바를 줄이고 싶다며, 그 시간을 피해 픽업해 줄 수 있느냐고 묻습니다.' }
      ],
      choices: [
        C('몰리는 시간을 피해 간다', { hp: -1, rep: 3, grade: -2, coin: -2 }, null, { lean: 'people' }),
        C('주문 시간표를 만들어 준다', { hp: -2, rep: 2, skill: 1, coin: -1 }, null, { lean: 'calc' }),
        C('내 콜 순서는 그대로 둔다', { hp: -2, grade: 2, coin: 3, rep: -2 }, null, { rel: -1, lean: 'call' })
      ] },
    /* 은재 */
    { id: 'eunjae1', who: 'eunjae', stage: 'y6', week: 34, tag: '부업 신입', title: '첫 한 달 정산', bubble: 'ask',
      text: '은재가 부업 첫 한 달 정산을 보여 줍니다. 건수는 늘었는데 오토바이 값과 보험료를 빼면 통장에 남는 돈이 생각보다 적다고 합니다.',
      choices: [
        C('비용 계산을 같이 해 본다', { hp: -2, rep: 3, skill: 1 }, null, { flag: 'eunjaeCalc', lean: 'calc' }),
        C('돈 되는 시간대를 알려 준다', { hp: -1, rep: 1, coin: 2 }, null, { flag: 'eunjaeTime', lean: 'call' }),
        C('안전 장비부터 챙기게 한다', { hp: -1, safe: 3, rep: 2 }, null, { flag: 'eunjaeGear', lean: 'safe' }),
        C('쉬는 날을 먼저 정하게 한다', { hp: 1, rep: 1, coin: -1 }, null, { lean: 'self' })
      ] },
    { id: 'eunjae2', who: 'eunjae', stage: 'y8', week: 4, tag: '부업 신입', title: '시험 끝난 주의 밤', bubble: 'sweat',
      text: '은재가 시험이 끝난 주에 밤 콜을 몰아서 받겠다며, 나도 같이 나가면 좋겠다고 합니다. 나는 낮 일정이 있습니다.',
      alt: [
        { when: has('eunjaeCalc'), text: '비용 계산을 같이 했던 은재가 시험이 끝난 주에 밤 콜을 몰아서 받겠다며, 나도 같이 나가면 좋겠다고 합니다.' },
        { when: has('eunjaeTime'), text: '돈 되는 시간대를 물어보던 은재가 시험이 끝난 주에 밤 콜을 몰아서 받겠다며, 나도 같이 나가면 좋겠다고 합니다.' },
        { when: has('eunjaeGear'), text: '안전 장비부터 챙기던 은재가 시험이 끝난 주에 밤 콜을 몰아서 받겠다며, 나도 같이 나가면 좋겠다고 합니다.' }
      ],
      choices: [
        C('같이 나가 이동 길을 맞춘다', { hp: -4, rep: 3, safe: 1, coin: 3 }, null, { flag: 'eunjaeNight', lean: 'people' }),
        C('밤 콜은 두 시간만 하게 한다', { hp: -1, safe: 3, rep: 1, coin: -2 }, null, { flag: 'eunjaeLimit', lean: 'safe' }),
        C('밤 단가를 따져 보고 말한다', { hp: -1, coin: 2, skill: 1 }, null, { lean: 'calc' }),
        C('나는 낮에만 일한다', { hp: 2, coin: -2, rep: -1 }, null, { lean: 'self' })
      ] },
    { id: 'eunjae3', who: 'eunjae', stage: 'y15', week: 14, tag: '후배 라이더', title: '물려줄 것', bubble: 'heart',
      text: '은재가 이 일을 정식으로 이어 가겠다며, 내가 오래 쓴 것 가운데 하나를 물려받고 싶다고 합니다. 점검표와 단골 목록, 단가표가 있습니다.',
      alt: [
        { when: has('eunjaeNight'), text: '밤 콜을 같이 돌았던 은재가 이 일을 정식으로 이어 가겠다며, 내가 오래 쓴 것 가운데 하나를 물려받고 싶다고 합니다.' },
        { when: has('eunjaeLimit'), text: '밤 콜을 두 시간만 하던 은재가 이 일을 정식으로 이어 가겠다며, 내가 오래 쓴 것 가운데 하나를 물려받고 싶다고 합니다.' }
      ],
      choices: [
        C('오토바이 점검표를 건넨다', { hp: -1, safe: 3, rep: 2 }, null, { lean: 'safe' }),
        C('단골 가게 목록을 건넨다', { hp: -1, rep: 4, coin: -3 }, null, { lean: 'people' }),
        C('단가 계산표를 건넨다', { hp: -2, rep: 2, coin: -3, skill: 1 }, null, { lean: 'calc' }),
        C('편하게 하라고만 말한다', { hp: 2, rep: 1, safe: -1 }, null, { lean: 'self' })
      ] }
  ];

  M.WEEKEND = {
    weeks: [26], head: '이번 쉬는 날',
    opts: [
      { id: 'sleep', name: '푹 자기', icon: 'rest', track: 'rest', fx: { hp: 8 }, bubble: 'sleepy',
        lines: ['앱을 켜지 않고 점심때까지 잤습니다.', '알림 소리가 없는 방에서 해가 높이 뜬 뒤에 일어났습니다.', '휴대폰을 서랍에 넣어 두고 하루를 보냈습니다.'] },
      { id: 'wash', name: '오토바이 세차와 정비', icon: 'star', track: 'hobby', fx: { safe: 3, hp: -1, coin: -1 }, bubble: 'idea',
        lines: ['{bike}{을} 닦으며 타이어와 브레이크를 하나씩 살폈습니다.', '브레이크 레버와 거울 각도를 다시 맞췄습니다.', '새 걸레가 금세 까매졌습니다.'] },
      { id: 'ride', name: '오토바이 없이 산책', icon: 'sun', track: 'hobby', fx: { hp: 3, skill: 1 }, bubble: 'music',
        lines: ['솔빛공원을 한 바퀴 걸었습니다.', '평소에 타고만 지나던 골목을 걸으니 간판이 새로 보였습니다.', '걷다 보니 지름길 하나가 눈에 들어왔습니다.'] },
      { id: 'study', name: '자격증 책 읽기', icon: 'cap', track: 'learn', fx: { skill: 2, hp: -3 }, bubble: 'book',
        lines: ['이륜차 정비 책을 한 단원 읽고 메모했습니다.', '지난 문제를 다시 풀어 보았습니다.', '졸다가 책을 덮고 한 단원만 더 읽기로 했습니다.'] },
      { id: 'call', name: '친구·가족과 저녁', icon: 'heart', track: 'people', fx: { hp: 2, rep: 2, coin: -3 }, bubble: 'heart',
        lines: ['식당에서 저녁을 먹으며 밥은 챙겨 먹느냐는 말을 들었습니다.', '친구가 배달 일이 어떠냐고 물어서 한참 대답했습니다.', '식당을 나오니 해가 이미 져 있었습니다.'] },
      { id: 'extra', name: '점심 콜 두어 시간', icon: 'run', track: 'work', fx: { coin: 6, hp: -4, grade: 1 }, bubble: 'sweat',
        lines: ['쉬는 날이지만 점심 피크에 두어 시간 앱을 켰습니다.', '평소 가는 가게가 아닌 곳으로 콜이 이어졌습니다.', '정산 화면에 오늘 번 금액이 작게 찍혔습니다.'] }
    ]
  };

  M.HOBBY_END = {
    hobby: '쉬는 날에는 오토바이를 닦거나 동네를 걸으며 지냈습니다.',
    people: '쉬는 날에는 가족과 친구를 만나 저녁을 먹으며 일 이야기를 나누었습니다.',
    learn: '쉬는 날에는 정비 책을 읽고 문제를 풀며 지냈습니다.',
    rest: '쉬는 날에는 앱을 끄고 푹 자는 날을 지켰습니다.',
    work: '쉬는 날에도 점심 피크에 두어 시간씩 콜을 받으며 지냈습니다.'
  };

  M.DAYS = [].concat(
    days([
      { id: 'edu', stages: ['y2', 'y10'], week: 8, name: '교통안전 교육 날', dress: 'vest',
        photo: '교육 수료증을 받은 모습', news: '교육을 마쳤습니다. 수료증에는 이수 시간이 적혔습니다.',
        steps: [
          { text: '교통안전 교육 날입니다. 3시간 교육이 열리는 강의실에 들어갑니다.',
            texts: {
              y2: '교통안전 교육 날입니다. 처음 들은 뒤 두 번째로 앉는 3시간 교육입니다. 강의실 앞자리가 비어 있습니다.',
              y10: '교통안전 교육 날입니다. 이번에는 신입 라이더들의 첫 시간을 돕는 선배 자리에 앉았습니다.'
            },
            choices: [C('끝까지 자리를 지킨다', { safe: 3, coin: -3, hp: -1 }), C('쉬는 시간마다 이야기한다', { rep: 3, hp: -1, grade: -1 }), C('점심 콜 하나를 받는다', { coin: 3, safe: -2, hp: -2 })] },
          { text: '교육이 끝난 오후입니다. 남은 시간을 어떻게 쓸지 정합니다.',
            choices: [C('오토바이를 점검한다', { safe: 4, coin: -2, hp: -1 }), C('저녁 피크에 나간다', { coin: 5, hp: -4, grade: 2 }), C('집에 가서 쉰다', { hp: 4, grade: -2 })] }
        ] },
      { id: 'rain', stages: ['y3', 'y8'], week: 18, name: '장마 대비의 날', dress: 'rain',
        photo: '우비를 입고 쉼터 앞에 선 모습', news: '장마 대비 모임이 끝났습니다. 쉼터 게시판에 대기 장소 지도가 붙었습니다.',
        steps: [
          { text: '솔빛공원 쉼터에서 장마 대비 모임이 열렸습니다. 지사와 라이더들이 우비와 타이어를 같이 살펴봅니다.',
            texts: {
              y3: '솔빛공원 쉼터에서 장마 대비 모임이 열렸습니다. 지사 사람들이 우비 입는 법과 타이어 홈 보는 법을 알려 줍니다.',
              y8: '솔빛공원 쉼터에서 장마 대비 모임이 열렸습니다. 이번에는 신입에게 타이어 홈 보는 법을 알려 주는 쪽에 섰습니다.'
            },
            choices: [C('타이어 점검을 받는다', { safe: 4, hp: -1, coin: -1 }), C('우비를 새로 맞춘다', { coin: -4, safe: 2, hp: 1 }), C('우비 입는 법을 배운다', { skill: 1, rep: 2, hp: -1 })] },
          { text: '모임 끝에 비 오는 날 쉬어 갈 수 있는 대기 장소 지도가 나눠집니다.',
            choices: [C('지도를 외워 둔다', { skill: 2, hp: -2 }), C('단체방에 들어간다', { rep: 3, coin: -1 }), C('받아 두고 돌아간다', { hp: 2, rep: -1 })] }
        ] },
      { id: 'meet', stages: ['y4', 'y12'], week: 28, name: '라이더 모임 날', dress: 'suit', light: false,
        photo: '이름표를 달고 모임에 앉은 모습', news: '솔빛 라이더 모임이 끝났습니다. 건의 사항 종이가 앱 회사 쪽으로 전해졌습니다.',
        steps: [
          { text: '솔빛 라이더 모임이 쉼터에서 이야기 모임을 엽니다. 앱 회사 사람도 와서 배차와 등급 방식을 설명합니다.',
            texts: {
              y4: '솔빛 라이더 모임이 쉼터에서 이야기 모임을 엽니다. 앱 회사 사람이 와서 배차와 등급 방식을 설명합니다.',
              y12: '솔빛 라이더 모임이 쉼터에서 이야기 모임을 엽니다. 이번에는 라이더들의 발언을 정리하는 순서를 내가 맡았습니다.'
            },
            choices: [C('설명을 듣고 질문한다', { skill: 2, grade: 1, hp: -2 }), C('동료 이야기를 들어 준다', { rep: 3, hp: -1, safe: 1 }), C('설명만 듣고 먼저 나온다', { coin: 3, hp: -1, rep: -2 })] },
          { text: '모임 끝에 건의 사항을 적어 내는 종이가 돌아갑니다.',
            choices: [C('배차 방식을 적는다', { grade: 2, rep: 1, hp: -1 }), C('쉼터 시설을 적는다', { rep: 2, safe: 1, coin: -1 }), C('적지 않고 돌아간다', { hp: 2, rep: -1 })] }
        ] }
    ])
  );

  M.PHOTO_TEXT = { first: '처음으로 올해 목표를 이룬 날', deco: '{name}{을} 들인 날' };

  root.RIDER_MORE = M;
  if (isNode) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
