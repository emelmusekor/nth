/* 첫 불길 · 통장·물건·사람·주말·행사 날. 문구와 숫자는 이 파일에서 고칩니다. 전역 FIREFIGHTER_MORE.
 * 주 번호는 pack.js 와 같은 0부터 센 주(3월 첫 주 = 0). 한 해 48주. 딜레마·큰 출동이 몰린 주를 피해 이야기는 3·5·9·11·17·19·25·29·37·43·45째 주(1부터 센 번호) 쪽에 두었습니다.
 * role 은 장면 속 자리 키: manager(서 소방장·소방위·소방경), peer(문 소방사), agency(강 대장), learner(진).
 * 소방서·센터·동네·사람 이름은 모두 지어낸 것입니다.
 *
 * 깃발 표: 선택지에서 세우고(세우는 곳), 같은 사람의 다음 이야기가 창 글 alt 와 선택지 when 으로 읽습니다(읽는 곳).
 * 문 이야기만 S.flags.munQuit(2년차 딜레마에서 문이 그만둠)에 따라 남은 판본(~s)과 그만둔 판본(~q)이 따로 있습니다.
 *   깃발          세우는 곳(선택지)                                   읽는 곳
 *   seoTaught     seo1 '남아서 같이 쓴다'                              seo2 alt·선택지 when
 *   seoTemplate   seo1 '서식 파일만 받아 간다'                         seo2 alt
 *   seoAsk        seo2 '팀원 의견부터 모은다'                          seo3 alt
 *   seoPlan       seo2 '부족한 훈련 위주로 짠다'                       seo3 alt·선택지 when
 *   munTogether   mun1 '같이 신청한다'                                 mun2s alt, mun2q alt
 *   munGroup      mun2s '비번 모임에 나간다'                           mun3s alt·선택지 when
 *   munVisit      mun2q '센터 견학을 연다'                             mun3q alt·선택지 when
 *   munMeet       mun2q '저녁에 만난다'                                mun3q alt
 *   kangExt       kang1 '직접 나가 안내한다'                           kang2 alt·선택지 when
 *   kangPaper     kang1 '안내 자료만 만들어 준다'                      kang2 alt
 *   kangMarket    kang2 '점검에 같이 돈다', '대원들과 같이 돈다'        kang3 alt·선택지 when
 *   kangReport    kang2 '보고만 받는다'                                kang3 alt
 *   jinAsk        jin1 '구급차를 보여 주며 말한다'                     jin2 alt
 *   jinGuide      jin1 '채용 안내문을 건넨다'                          jin2 alt
 *   jinShift      jin2 '당번을 바꿔 주고 말한다'                       jin3 alt·선택지 when
 *   jinCounsel    jin2 '센터 상담 안내를 전한다'                       jin3 alt
 * 선택지의 lean 은 rule 원칙·기록, field 현장·시민, team 동료·팀, prep 준비·훈련, self 내 몸·가족 순입니다. */
(function (root) {
  var isNode = typeof module !== 'undefined' && module.exports;
  function C(label, fx, out, extra) { var c = { label: label, fx: fx }; if (out) c.out = out; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  function days(list) { var r = []; list.forEach(function (d) { d.stages.forEach(function (st) { var x = {}; for (var k in d) x[k] = d[k]; delete x.stages; x.id = d.id + '_' + st; x.stage = st; r.push(x); }); }); return r; }
  function has(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function lacks(f) { return function (S) { return !(S.flags && S.flags[f]); }; }

  var M = {};

  M.WALLET = { name: '통장', unit: '만 원', perYear: function (S) { var t = [110, 120, 140, 150, 180, 200, 230, 250, 280]; var v = t[Math.max(0, Math.min(t.length - 1, S.si | 0))]; return S.path === 'admin' ? Math.round(v * 0.85) : v; }, note: '봉급에서 생활비를 빼고 남는 돈이 반기마다 들어옵니다.' };

  M.SHOP = [
    { id: 'plant', name: '책상 화분', price: 5, fromStage: 'y1', line: '센터 사무실 내 자리 모서리에 작은 화분을 하나 놓았습니다.', eff: '체력 7주에 +1', mod: { regen: 0.15 } },
    { id: 'mug', name: '큰 머그컵', price: 5, fromStage: 'y1', line: '구급 일지를 쓰는 동안 차가 오래 식지 않습니다.', eff: '보고·구급 일지에 드는 체력 8% 줄어듦', mod: { cost: { paper: 0.92 } } },
    { id: 'kettle', name: '전기 주전자', price: 8, fromStage: 'y1', line: '대기실에서 따뜻한 물을 바로 마실 수 있습니다.', eff: '비응급·취객 구급에 드는 체력 10% 줄어듦', mod: { cost: { minor: 0.9 } } },
    { id: 'lamp', name: '책상 스탠드', price: 10, fromStage: 'y1', line: '밤에 구급 일지를 볼 때 눈이 덜 아픕니다.', eff: '보고·구급 일지 마감 +1주', mod: { dueTask: { paper: 1 } } },
    { id: 'fan', name: '선풍기', price: 8, fromStage: 'y1', line: '여름 벌집 출동을 마치고 들어와 땀을 식히는 용도로 두었습니다.', eff: '생활안전에 드는 체력 8% 줄어듦', mod: { cost: { bee: 0.92 } } },
    { id: 'heater', name: '작은 난로', price: 12, fromStage: 'y2', line: '겨울 당번 대기실 발밑이 따뜻해집니다.', eff: '당번 주 10번에 체력 +3', mod: { shiftRegen: { duty: 0.3 } } },
    { id: 'shoes', name: '새 기동화', price: 15, fromStage: 'y2', line: '밑창이 새것이라 오래 서 있어도 발이 덜 아픕니다.', eff: '구조 출동에 드는 체력 8% 줄어듦', mod: { cost: { rescue: 0.92 } } },
    { id: 'cushion', name: '허리 쿠션', price: 30, fromStage: 'y4', line: '구급차 보조석에 쿠션을 깔았습니다.', eff: '체력 5주에 +1', mod: { regen: 0.2 } },
    { id: 'bike', name: '출퇴근 자전거', price: 45, fromStage: 'y4', line: '집에서 센터까지 자전거로 다닙니다.', eff: '비번 주 5번에 체력 +2', mod: { shiftRegen: { off: 0.4 } } },
    { id: 'coffee', name: '커피 메이커', price: 30, fromStage: 'y6', line: '당번이 끝난 아침에 커피를 내려 마시며 넘긴 일을 한 번 더 봅니다.', eff: '빨리 넘긴 일의 뒤탈 10% 줄어듦', mod: { risk: 0.9 } },
    { id: 'mat', name: '운동 매트와 아령', price: 25, fromStage: 'y6', line: '집 바닥에 매트를 깔고 비번 날 운동을 합니다.', eff: '해 첫 주 체력 +4', mod: { start: { hp: 4 } } },
    { id: 'frame', name: '사진 액자', price: 20, fromStage: 'y6', line: '사무실 책상 위에 아끼는 사진 한 장을 액자에 넣어 세웠습니다.', eff: '휴무 주 10번에 체력 +3', mod: { shiftRegen: { rest: 0.3 } } },
    { id: 'shelf', name: '책장', price: 90, fromStage: 'y9', line: '구급 교육 자료와 훈련 교재를 칸마다 정리해 꽂았습니다.', eff: '훈련 마감 +1주', mod: { dueTask: { drill: 1 } } }
  ];

  M.PEOPLE = [
    { id: 'seo', role: 'manager', name: '서 소방장', names: { 6: '서 소방위', 12: '서 소방경' }, line: '푸른결119안전센터 2팀 첫 선임. 나보다 열다섯 살쯤 많고 현장 경험이 많습니다. 이후 서 소방위 팀장, 서 소방경 센터장이 되고 24년차에 퇴직합니다.' },
    { id: 'mun', role: 'peer', name: '문 소방사', names: { 4: '문 소방교', 9: '문 소방장', 16: '문 소방위' }, gone: ['munQuit', '문'], line: '소방학교 동기. 같은 센터 다른 팀에서 근무합니다. 서로 근무표가 맞을 때 같이 밥을 먹습니다.' },
    { id: 'kang', role: 'agency', name: '강 대장', line: '가온시장 모퉁이 철물점 주인이자 의용소방대장. 동네 사람이고 센터에 자주 들러 동네 사정을 알려 줍니다.' },
    { id: 'jin', role: 'learner', name: '진', names: { 9: '진 소방사', 12: '진 소방교', 16: '진 소방장' }, line: '1~6년차에는 동네 고등학생·수험생. 9년차에 진 소방사로 푸른결119안전센터에 신임으로 오고 이후 진 소방교, 진 소방장이 됩니다.' }
  ];

  M.ARCS = [
    /* 서 소방장 */
    { id: 'seo1', who: 'seo', stage: 'y1', week: 36, tag: '선임', title: '구급 일지 쓰기', bubble: 'ask',
      text: '당번이 끝난 아침, 서 소방장이 구급 일지 쓰는 요령을 알려 주겠다며 한 시간만 남으라고 합니다. 퇴근이 그만큼 늦어집니다.',
      choices: [
        C('남아서 같이 쓴다', { hp: -3, skill: 1, team: 2 }, null, { flag: 'seoTaught', lean: 'team' }),
        C('서식 파일만 받아 간다', { hp: -1, eval: 1, team: -1 }, null, { rel: 0, flag: 'seoTemplate', lean: 'self' }),
        C('비번에 따로 배운다', { hp: -2, skill: 1, ready: 1 }, null, { lean: 'prep' })
      ] },
    { id: 'seo2', who: 'seo', stage: 'y12', week: 10, tag: '센터장', title: '야간 훈련 일정', bubble: 'note',
      text: '서 소방경 센터장이 다음 분기 센터 훈련 일정을 짜 보라고 맡깁니다. 비번에 나오는 훈련을 어디까지 넣을지 정해야 합니다.',
      alt: [
        { when: has('seoTaught'), text: '구급 일지를 같이 써 주던 서 소방경 센터장이 다음 분기 훈련 일정을 짜 보라고 맡깁니다. 비번 훈련을 어디까지 넣을지 정해야 합니다.' },
        { when: has('seoTemplate'), text: '서식 파일만 받아 가던 나를 기억하는 서 소방경 센터장이 다음 분기 훈련 일정을 짜 보라고 맡깁니다. 비번 훈련 범위를 정해야 합니다.' }
      ],
      choices: [
        C('팀원 의견부터 모은다', { hp: -3, team: 2, ready: 1 }, null, { flag: 'seoAsk', lean: 'team' }),
        C('지난해 일정을 그대로 쓴다', { hp: -1, eval: 1, ready: -1 }, null, { rel: 0, lean: 'rule', when: lacks('seoTaught') }),
        C('서 소방경에게 먼저 상의한다', { hp: -2, eval: 1, team: 1 }, null, { lean: 'rule', when: has('seoTaught') }),
        C('부족한 훈련 위주로 짠다', { hp: -4, ready: 3, team: -1 }, null, { flag: 'seoPlan', lean: 'prep' })
      ] },
    { id: 'seo3', who: 'seo', stage: 'y24', week: 8, tag: '퇴직', title: '센터 훈련 방침', bubble: 'heart',
      text: '퇴직을 앞둔 서 소방경이 센터 훈련 방침을 정리해 두고 싶다며 내게 맡깁니다. 지금은 팀마다 방식이 다릅니다.',
      alt: [
        { when: has('seoPlan'), text: '퇴직을 앞둔 서 소방경이 예전에 내가 짠 훈련 일정을 꺼내며, 센터 훈련 방침 정리를 내게 맡깁니다.' },
        { when: has('seoAsk'), text: '퇴직을 앞둔 서 소방경이 팀원 의견을 모아 일정을 짜던 일을 꺼내며, 센터 훈련 방침 정리를 내게 맡깁니다.' }
      ],
      choices: [
        C('센터 훈련 방침으로 올린다', { hp: -4, ready: 3, eval: 1 }, null, { lean: 'prep', when: lacks('seoPlan') }),
        C('내 일정표를 방침으로 올린다', { hp: -3, ready: 3, eval: 1, team: 1 }, null, { lean: 'prep', when: has('seoPlan') }),
        C('팀장들과 같이 다시 정한다', { hp: -3, team: 3 }, null, { lean: 'team' }),
        C('퇴임식만 조용히 챙긴다', { hp: -1, team: 1, eval: -1, cit: -2 }, null, { lean: 'self' })
      ] },
    /* 문 소방사: 남은 판본 s, 그만둔 판본 q */
    { id: 'mun1', who: 'mun', stage: 'y2', week: 8, tag: '동기', title: '구급 교육 신청', bubble: 'ask',
      text: '같은 센터 다른 팀 문 소방사가 올해 구급 교육을 같이 신청하자고 합니다. 교육 날이 비번과 겹쳐 쉬는 날이 줄어듭니다.',
      choices: [
        C('같이 신청한다', { hp: -3, skill: 1, team: 2 }, null, { flag: 'munTogether', lean: 'team' }),
        C('나는 따로 신청한다', { hp: -3, skill: 3 }, null, { rel: -1, lean: 'prep' }),
        C('올해는 쉬겠다고 한다', { hp: 1, team: -1, ready: -4 }, null, { lean: 'self' })
      ] },
    { id: 'mun2s', who: 'mun', stage: 'y6', week: 18, tag: '동기', title: '비번 훈련 모임', bubble: 'sweat', cond: lacks('munQuit'),
      text: '문 소방교가 비번 날 센터 훈련 모임을 열자고 합니다. 장비 점검과 체력 단련을 같이 하는 모임이고 매달 한 번 나옵니다.',
      alt: [
        { when: has('munTogether'), text: '같이 구급 교육을 받았던 문 소방교가 비번 날 센터 훈련 모임을 열자고 합니다. 장비 점검과 체력 단련을 같이 합니다.' }
      ],
      choices: [
        C('비번 모임에 나간다', { hp: -4, ready: 3, team: 2 }, null, { flag: 'munGroup', lean: 'prep' }),
        C('한 달에 한 번만 나간다', { hp: -1, ready: -2, team: 1 }, null, { lean: 'self' }),
        C('당번 중 훈련에 합친다', { hp: -3, ready: 1, eval: 1, team: -1 }, null, { rel: 0, lean: 'rule' })
      ] },
    { id: 'mun2q', who: 'mun', stage: 'y6', week: 18, tag: '동기', title: '그만둔 동기', bubble: 'ask', cond: has('munQuit'),
      text: '소방을 그만둔 문 씨가 연락해 옵니다. 지금은 안전교육 일을 하는데 센터 요즘 이야기를 듣고 싶다며 견학도 가능하냐고 묻습니다.',
      alt: [
        { when: has('munTogether'), text: '같이 구급 교육을 받았던 문 씨가 연락해 옵니다. 지금은 안전교육 일을 하는데 센터 요즘 이야기를 듣고 견학도 하고 싶다고 합니다.' }
      ],
      choices: [
        C('센터 견학을 연다', { hp: -3, cit: 2, eval: 1 }, null, { flag: 'munVisit', lean: 'field' }),
        C('저녁에 만난다', { hp: -1, coin: -3, cit: 1 }, null, { flag: 'munMeet', lean: 'team' }),
        C('안부만 나눈다', { hp: 1, cit: -1 }, null, { lean: 'self' })
      ] },
    { id: 'mun3s', who: 'mun', stage: 'y20', week: 16, tag: '동기', title: '합동 훈련 날짜', bubble: 'note', cond: lacks('munQuit'),
      text: '문 소방위가 팀장끼리 합동 훈련을 하자고 합니다. 날짜가 내 팀 비번 훈련과 겹쳐서 한쪽은 옮겨야 합니다.',
      alt: [
        { when: has('munGroup'), text: '예전에 비번 모임을 같이 했던 문 소방위가 팀장끼리 합동 훈련을 하자고 합니다. 날짜가 내 팀 비번 훈련과 겹칩니다.' }
      ],
      choices: [
        C('합동 훈련으로 합친다', { hp: -4, ready: 3, team: 1 }, null, { lean: 'prep', when: lacks('munGroup') }),
        C('모임 일정표를 같이 쓴다', { hp: -3, ready: 3, team: 2 }, null, { lean: 'prep', when: has('munGroup') }),
        C('내 팀 일정을 지킨다', { hp: -2, ready: 1, eval: 1 }, null, { rel: -1, lean: 'rule' }),
        C('팀원 의견을 먼저 묻는다', { hp: -1, team: 2, ready: -1, eval: -1 }, null, { lean: 'team' })
      ] },
    { id: 'mun3q', who: 'mun', stage: 'y20', week: 16, tag: '동기', title: '지인의 행사 부탁', bubble: 'note', cond: has('munQuit'),
      text: '문 씨가 일하는 곳에서 소방차 체험 행사를 하고 싶다며 센터장 허락을 부탁합니다. 차량 사용은 소방서 승인이 필요합니다.',
      alt: [
        { when: has('munVisit'), text: '예전에 센터 견학을 했던 문 씨가 일하는 곳에서 소방차 체험 행사를 하고 싶다며 허락을 부탁합니다. 차량은 소방서 승인이 필요합니다.' },
        { when: has('munMeet'), text: '저녁을 같이 먹었던 문 씨가 일하는 곳에서 소방차 체험 행사를 하고 싶다며 허락을 부탁합니다. 차량은 소방서 승인이 필요합니다.' }
      ],
      choices: [
        C('센터 견학으로 연다', { hp: -3, cit: 2, eval: -1 }, null, { lean: 'field', when: lacks('munVisit') }),
        C('예전 견학처럼 이어서 연다', { hp: -2, cit: 3 }, null, { lean: 'field', when: has('munVisit') }),
        C('신청 절차를 안내한다', { hp: -1, eval: 1 }, null, { lean: 'rule' }),
        C('소방서 공식 행사를 소개한다', { hp: 1, cit: -1, eval: -2 }, null, { lean: 'self' })
      ] },
    /* 강 대장 */
    { id: 'kang1', who: 'kang', stage: 'y2', week: 42, tag: '의용소방대', title: '소화기 나눔', bubble: 'ask',
      text: '가온시장 철물점 강 대장이 겨울 앞두고 홀로 사는 어르신 집에 소화기를 나눠 준다며, 센터에서 같이 나가 안내해 달라고 합니다.',
      choices: [
        C('직접 나가 안내한다', { hp: -3, cit: 3 }, null, { flag: 'kangExt', lean: 'field' }),
        C('안내 자료만 만들어 준다', { hp: -1, eval: 1, cit: 1 }, null, { flag: 'kangPaper', lean: 'rule' }),
        C('동기와 둘이 나간다', { hp: -2, team: 2, cit: 1 }, null, { lean: 'team' })
      ] },
    { id: 'kang2', who: 'kang', stage: 'y9', week: 28, tag: '의용소방대', title: '시장 점검 날', bubble: 'sweat',
      text: '강 대장이 가온시장 상인회와 점검 날을 정했다며 센터에서 한 사람이 같이 돌아 달라고 합니다. 당번 날과 하루 겹칩니다.',
      alt: [
        { when: has('kangExt'), text: '소화기 나눔을 같이 했던 강 대장이 가온시장 점검 날을 정했다며 센터에서 한 사람이 같이 돌아 달라고 합니다. 당번 날과 하루 겹칩니다.' },
        { when: has('kangPaper'), text: '안내 자료를 받아 갔던 강 대장이 가온시장 점검 날을 정했다며 센터에서 한 사람이 같이 돌아 달라고 합니다. 당번 날과 겹칩니다.' }
      ],
      choices: [
        C('점검에 같이 돈다', { hp: -3, cit: 3 }, null, { flag: 'kangMarket', lean: 'field', when: lacks('kangExt') }),
        C('대원들과 같이 돈다', { hp: -3, cit: 3, team: 1 }, null, { flag: 'kangMarket', lean: 'field', when: has('kangExt') }),
        C('보고만 받는다', { hp: -1, eval: 1, cit: 1, team: -2 }, null, { rel: -1, flag: 'kangReport', lean: 'rule' }),
        C('후배에게 맡긴다', { hp: -2, team: 2, cit: 1 }, null, { lean: 'team' })
      ] },
    { id: 'kang3', who: 'kang', stage: 'y16', week: 36, tag: '의용소방대', title: '가을 축제 안전', bubble: 'star',
      text: '강 대장이 가온시장 가을 축제 안전 점검에 센터도 와 달라고 합니다. 점검표는 의용소방대가 쓰고 센터는 의견을 냅니다.',
      alt: [
        { when: has('kangMarket'), text: '시장 점검을 같이 돌았던 강 대장이 가을 축제 안전 점검에 센터도 와 달라고 합니다. 점검표는 의용소방대가 씁니다.' },
        { when: has('kangReport'), text: '점검 보고만 받아 가던 강 대장이 가을 축제 안전 점검에 센터도 와 달라고 합니다. 점검표는 의용소방대가 씁니다.' }
      ],
      choices: [
        C('점검에 직접 나가 말한다', { hp: -4, cit: 3, ready: 1 }, null, { lean: 'field' }),
        C('팀원 둘을 보낸다', { hp: -1, team: 1, cit: 1, ready: -2 }, null, { lean: 'team' }),
        C('서면 의견서를 보낸다', { hp: -1, eval: 2, cit: -2 }, null, { rel: 0, lean: 'rule' })
      ] },
    /* 진 */
    { id: 'jin1', who: 'jin', stage: 'y4', week: 24, tag: '수험생', title: '소방 공채 질문', bubble: 'ask',
      text: '센터에 자주 오는 고등학생 진이 소방 공채를 준비한다며 구급차를 보고 싶다고 합니다. 체력 시험은 어떻게 준비하는지도 묻습니다.',
      choices: [
        C('구급차를 보여 주며 말한다', { hp: -2, cit: 2 }, null, { flag: 'jinAsk', lean: 'field' }),
        C('채용 안내문을 건넨다', { hp: -1, cit: 1, eval: 1 }, null, { flag: 'jinGuide', lean: 'rule' }),
        C('바쁘니 다음에 오라고 한다', { hp: 1, cit: -2 }, null, { lean: 'self' })
      ] },
    { id: 'jin2', who: 'jin', stage: 'y9', week: 16, tag: '신임', title: '첫 훈련 주 뒤', bubble: 'sweat',
      text: '센터에 신임 진 소방사가 왔습니다. 첫 훈련 주가 끝난 뒤 몸이 무겁고 잠이 안 온다며 선임인 내게 어떻게 쉬느냐고 묻습니다.',
      alt: [
        { when: has('jinAsk'), text: '고등학생 때 센터에 자주 오던 진 소방사가 신임으로 왔습니다. 첫 훈련 주가 끝난 뒤 몸이 무겁다며 어떻게 쉬느냐고 묻습니다.' },
        { when: has('jinGuide'), text: '채용 안내문을 받아 갔던 진 소방사가 신임으로 왔습니다. 첫 훈련 주가 끝난 뒤 몸이 무겁다며 어떻게 쉬느냐고 묻습니다.' }
      ],
      choices: [
        C('당번을 바꿔 주고 말한다', { hp: -4, team: 3 }, null, { flag: 'jinShift', lean: 'team' }),
        C('내가 쉬는 방법을 알려 준다', { hp: -1, team: 1 }, null, { lean: 'self' }),
        C('센터 상담 안내를 전한다', { hp: -2, eval: 1 }, null, { flag: 'jinCounsel', lean: 'rule' })
      ] },
    { id: 'jin3', who: 'jin', stage: 'y16', week: 18, tag: '팀원', title: '구조 자격 시험 주', bubble: 'star',
      text: '진 소방장이 구조 자격 시험을 보고 싶다며 팀장인 내게 시험 주 당번 조정을 청합니다. 팀원 다섯이 당번을 나눠 맡습니다.',
      alt: [
        { when: has('jinShift'), text: '예전에 당번을 바꿔 준 일이 있는 진 소방장이 구조 자격 시험 주 당번을 조정해 달라고 합니다. 팀원 다섯이 당번을 나눠 맡습니다.' },
        { when: has('jinCounsel'), text: '상담 안내를 받았던 진 소방장이 구조 자격 시험 주 당번을 조정해 달라고 합니다. 팀원 다섯이 당번을 나눠 맡습니다.' }
      ],
      choices: [
        C('시험 주 당번을 모두 뺀다', { hp: -3, team: 2, ready: -1 }, null, { lean: 'team', when: lacks('jinShift') }),
        C('진 소방장과 당번을 맞바꾼다', { hp: -2, team: 2 }, null, { lean: 'team', when: has('jinShift') }),
        C('옆 팀에 하루 지원을 청한다', { hp: -1, eval: -1 }, [{ p: 0.7, fx: { team: 4 }, news: '옆 팀이 시험 주 하루를 맡아 주었습니다. 다음 달에 우리 팀이 갚기로 했습니다.' }, { p: 0.3, fx: { team: -1 }, news: '옆 팀도 인원이 모자라 진 소방장이 시험을 다음 회차로 미뤘습니다.' }], { lean: 'rule' }),
        C('근무표대로 한다', { eval: 1, ready: 1, team: -3 }, null, { lean: 'prep' })
      ] }
  ];

  M.WEEKEND = {
    weeks: [27], head: '이번 휴무',
    opts: [
      { id: 'sleep', name: '집에서 푹 자기', icon: 'rest', track: 'rest', fx: { hp: 8 }, bubble: 'sleepy',
        lines: ['출동 스피커가 없는 집에서 점심때까지 잤습니다.', '근무표를 펴 보지 않고 하루를 보냈습니다.', '창문에 해가 든 뒤에야 눈을 떴습니다.'] },
      { id: 'walk', name: '산책과 목욕탕', icon: 'sun', track: 'hobby', fx: { hp: 3, cit: 1 }, bubble: 'music',
        lines: ['관할 밖 동네 목욕탕에 갔습니다.', '물빛천 둑길을 따라 한 시간쯤 걸었습니다.', '평상복으로 걸으니 길가 소화전이 먼저 눈에 들어왔습니다.'] },
      { id: 'study', name: '승진 시험 공부', icon: 'cap', track: 'learn', fx: { skill: 1, hp: -3 }, bubble: 'idea',
        lines: ['소방학개론 한 단원을 읽고 메모했습니다.', '지난 모의시험 오답을 다시 풀어 보았습니다.', '졸다가 책을 덮고 한 단원만 더 읽기로 했습니다.'] },
      { id: 'call', name: '가족·친구와 저녁', icon: 'heart', track: 'people', fx: { hp: 2, team: 1, coin: -3 }, bubble: 'heart',
        lines: ['오랜만에 만난 사람에게서 밥은 잘 챙겨 먹느냐는 말을 들었습니다.', '친구가 센터 이야기를 물어서 한참 대답했습니다.', '식당을 나오니 해가 이미 져 있었습니다.'] },
      { id: 'sport', name: '직장 축구 모임', icon: 'team', track: 'people', fx: { team: 2, hp: -3 }, bubble: 'laugh',
        lines: ['센터 축구 모임에서 한 경기를 뛰었습니다.', '공이 오가는 동안 계급을 따지는 사람이 없었습니다.', '다음 날 종아리가 뭉쳐서 계단이 힘들었습니다.'] },
      { id: 'book', name: '소설 한 권', icon: 'star', track: 'hobby', fx: { hp: 2, skill: 1 }, bubble: 'star',
        lines: ['소설 한 권을 들고 소파에 누웠습니다.', '중간쯤에서 책갈피를 꽂고 낮잠을 잤습니다.', '마지막 장을 덮은 뒤에야 저녁을 먹었습니다.'] }
    ]
  };

  M.HOBBY_END = {
    hobby: '쉬는 날에는 책을 읽거나 동네 밖을 걸으며 지냈습니다.',
    people: '가족·친구를 만나고 센터 축구 모임에 나가면서 같이 일하는 사람들과 얼굴을 익혔습니다.',
    learn: '쉬는 날에는 승진 시험 문제집을 풀고 지난 구급 일지를 다시 읽었습니다.',
    rest: '휴무 날에는 푹 자는 날을 지켰습니다.'
  };

  M.DAYS = [].concat(
    days([
      { id: 'promo', stages: ['y4', 'y6', 'y9', 'y12', 'y16', 'y20', 'y24'], week: 0, needRankUp: true, name: '승진 임용식', dress: 'dress',
        photo: '임용장을 받고 새 계급장을 단 모습', news: '임용식을 마쳤습니다. 명패의 계급이 바뀌었습니다.',
        steps: [
          { text: '승진 임용식에 갑니다. 소방서장에게 임용장을 받습니다.',
            texts: {
              s1: '소방교 임용식에서 소방서장에게 임용장을 받습니다. 센터 팀원들이 단체 사진을 찍자고 합니다.',
              s2: '소방장 임용식 날입니다. 후배 소방사들이 새 계급장을 직접 달아 주고 싶다고 합니다.',
              s3: '소방위 임용식 날입니다. 이제 팀 하나를 맡습니다. 임용장을 받고 팀원들과 인사합니다.',
              s4: '소방경 임용식 날입니다. 임용장을 받고 나면 센터장 인사 발령이 이어집니다.'
            },
            choices: [C('임용장을 받고 센터 복귀', { eval: 2, hp: -2 }), C('팀원에게 먼저 인사', { team: 2, hp: -1 }), C('조용히 넘어간다', { hp: 1, eval: -1 })] }
        ] },
      { id: 'pttest', stages: ['y2', 'y9'], week: 3, name: '체력 측정 날', dress: 'pt',
        photo: '체력 측정 기록표를 든 모습', news: '체력 측정이 끝났습니다. 기록표에는 종목별 등급이 적혔습니다.',
        steps: [
          { text: '체력 측정을 봅니다. 달리기 출발선에 섰습니다.',
            texts: {
              y2: '체력 측정을 봅니다. 팀 선임들이 지켜보는 가운데 팔굽혀펴기를 합니다. 당번 뒤라 몸이 무겁습니다.',
              y9: '선임이 되고 처음으로 후배들과 같이 체력 측정을 봅니다. 후배가 먼저 들어오면 체면이 상합니다.'
            },
            choices: [C('끝까지 전력으로 뛴다', { hp: -4, eval: 2 }), C('무리하지 않고 뛴다', { hp: -1, team: 1 }), C('기록원을 자청한다', { hp: 2, eval: -2 })] }
        ] },
      { id: 'contest', stages: ['y6', 'y16'], week: 20, name: '소방기술경연 날', dress: 'suit', light: false,
        photo: '경연 번호표를 단 모습', news: '경연이 끝났습니다. 결과 발표 뒤 장비를 같이 정리했습니다.',
        steps: [
          { text: '소방서 기술경연 날입니다. 호스 연결 종목에 나갑니다.',
            texts: {
              y6: '소방서 기술경연 날입니다. 센터 대표로 호스 연결 종목에 나갑니다.',
              y16: '소방서 기술경연 날입니다. 팀원 다섯을 종목에 나눠 내보냅니다.'
            },
            choices: [C('내 종목에 전력을 쏟는다', { hp: -4, eval: 2, skill: 1 }), C('팀 호흡부터 맞춘다', { hp: -2, team: 2 }), C('실수 없이 차분하게 한다', { hp: -1, eval: 1 })] }
        ] }
    ])
  );

  M.PHOTO_TEXT = { first: '처음으로 올해 목표를 이룬 날', deco: '{name}{을} 들인 날' };

  root.FIREFIGHTER_MORE = M;
  if (isNode) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
