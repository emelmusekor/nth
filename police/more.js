/* 첫 출동 · 통장·물건·사람·주말·행사 날. 문구와 숫자는 이 파일에서 고칩니다. 전역 POLICE_MORE.
 * 주 번호는 pack.js 와 같은 0부터 센 주(3월 첫 주 = 0). 한 해 48주. 딜레마가 몰린 짝수 주를 피해 이야기는 홀수 주에 두었습니다.
 * role 은 장면 속 자리 키: manager(오 경사·경위·경감), peer(윤 순경), agency(박 사장), learner(하).
 * 관서·동네·사람 이름은 모두 지어낸 것입니다.
 *
 * 깃발 표: 선택지에서 세우고(세우는 곳), 같은 사람의 다음 이야기가 창 글 alt 와 선택지 when 으로 읽습니다(읽는 곳).
 * 윤 이야기만 S.flags.yoonQuit(2년차 딜레마에서 윤이 그만둠)에 따라 남은 판본(~s)과 그만둔 판본(~q)이 따로 있습니다.
 *   깃발          세우는 곳(선택지)                                      읽는 곳
 *   ohNotes       oh1 '신고마다 적는다'                                  oh2 alt·선택지 when(수첩 메모로 채운다), oh2 '기억으로 맞춰 채운다'는 lacks
 *   ohForm        oh1 '오 경사 양식을 빌려 쓴다'                          oh2 alt
 *   ohHonest      oh2 '빈 곳은 비워 두고 낸다', '수첩 메모로 채운다'       oh3 alt·선택지 when(빈 시각 표기 칸을 만든다)
 *   ohFilled      oh2 '기억으로 맞춰 채운다'                              oh3 alt
 *   yoonStudy     yoon1s '스터디에 같이 나간다'                           yoon2s alt·선택지 when
 *   yoonMeet      yoon1q '저녁에 만나 이야기한다', '동기 모임에 불러낸다'   yoon2q alt
 *   yoonSwap      yoon2s '교대를 바꿔 준다', '바꿔 주고 휴무를 돌려받는다'  yoon3s alt·선택지 when
 *   yoonTalk      yoon2q '휴무 날 만나 말해 준다'                          yoon3q alt
 *   parkMarket    park1 '시장 입구를 하루 두 번 돈다'                      park2 alt·선택지 when
 *   parkForm      park2 '신청서를 같이 써 준다'                            park3 alt
 *   haAsk         ha1 '순찰 이야기를 해 준다'                              ha2 alt
 *   haShift       ha2 '근무를 바꿔 주고 이야기한다'                        ha3 alt·선택지 when
 * 선택지의 lean 은 rule 원칙·기록, cit 시민·현장, team 동료·팀, perf 실적·평정, self 내 몸 순입니다. */
(function (root) {
  var isNode = typeof module !== 'undefined' && module.exports;
  function O(p, fx, news, extra) { var o = { p: p, fx: fx, news: news }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
  function C(label, fx, out, extra) { var c = { label: label, fx: fx }; if (out) c.out = out; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  function days(list) { var r = []; list.forEach(function (d) { d.stages.forEach(function (st) { var x = {}; for (var k in d) x[k] = d[k]; delete x.stages; x.id = d.id + '_' + st; x.stage = st; r.push(x); }); }); return r; }
  function has(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function lacks(f) { return function (S) { return !(S.flags && S.flags[f]); }; }
  function onPatrol(S) { return S.path !== 'inv' && S.path !== 'riot'; }   // 지구대에 남은 길(수사·기동으로 간 사람에게는 지구대 사람 이야기가 맞지 않음)

  var M = {};

  M.WALLET = { name: '통장', unit: '만 원', perYear: function (S) { var t = [110, 120, 140, 150, 180, 200, 230, 250, 280]; return t[Math.max(0, Math.min(t.length - 1, S.si | 0))]; }, note: '봉급에서 생활비를 빼고 남는 돈이 반기마다 들어옵니다.' };

  M.SHOP = [
    { id: 'plant', name: '책상 화분', price: 5, fromStage: 'y1', line: '지구대 내 자리 모서리에 작은 화분을 하나 놓았습니다.', eff: '20주에 체력 +3', mod: { regen: 0.15 } },
    { id: 'mug', name: '큰 머그컵', price: 5, fromStage: 'y1', line: '보고서를 쓰는 동안 차가 오래 식지 않습니다.', eff: '기록·보고에 드는 체력 8% 줄어듦', mod: { cost: { paper: 0.92 } } },
    { id: 'kettle', name: '전기 주전자', price: 8, fromStage: 'y1', line: '민원실에 온 사람에게 따뜻한 물을 바로 내줄 수 있습니다.', eff: '민원·습득물에 드는 체력 10% 줄어듦', mod: { cost: { desk: 0.9 } } },
    { id: 'lamp', name: '책상 스탠드', price: 10, fromStage: 'y1', line: '밤에 보고서를 볼 때 눈이 덜 아픕니다.', eff: '기록·보고 마감 +1주', mod: { dueTask: { paper: 1 } } },
    { id: 'fan', name: '선풍기', price: 8, fromStage: 'y1', line: '여름 단속을 마치고 들어와 땀을 식히는 용도로 두었습니다.', eff: '교통에 드는 체력 8% 줄어듦', mod: { cost: { road: 0.92 } } },
    { id: 'heater', name: '작은 난로', price: 12, fromStage: 'y2', line: '겨울 야간에 지구대 발밑이 따뜻해집니다.', eff: '야간 주 열 번에 체력 +3', mod: { shiftRegen: { night: 0.3 } } },
    { id: 'shoes', name: '새 근무화', price: 15, fromStage: 'y2', line: '밑창이 새것이라 오래 서 있어도 발이 덜 아픕니다.', eff: '긴급 신고에 드는 체력 8% 줄어듦', mod: { cost: { c1: 0.92 } } },
    { id: 'cushion', name: '허리 쿠션', price: 30, fromStage: 'y4', line: '순찰차 운전석에 쿠션을 깔았습니다.', eff: '5주에 체력 +1', mod: { regen: 0.2 } },
    { id: 'bike', name: '출퇴근 자전거', price: 45, fromStage: 'y4', line: '집에서 지구대까지 자전거로 다닙니다.', eff: '비번 주 열 번에 체력 +4', mod: { shiftRegen: { off: 0.4 } } },
    { id: 'coffee', name: '커피 메이커', price: 30, fromStage: 'y6', line: '야간 근무가 끝난 아침에도 정신이 듭니다.', eff: '빨리 넘길 때 생기는 위험 10% 줄어듦', mod: { risk: 0.9 } },
    { id: 'mat', name: '운동 매트와 아령', price: 25, fromStage: 'y6', line: '집 바닥에 매트를 깔고 퇴근 뒤 운동을 합니다.', eff: '해 첫 주 체력 +4', mod: { start: { hp: 4 } } },
    { id: 'frame', name: '사진 액자', price: 20, fromStage: 'y6', line: '쉬는 날 찍은 사진을 액자에 넣어 책상 위에 두었습니다.', eff: '휴무 주 열 번에 체력 +3', mod: { shiftRegen: { rest: 0.3 } } },
    { id: 'shelf', name: '책장', price: 90, fromStage: 'y9', line: '법령집과 교육 자료를 칸마다 정리해 꽂았습니다.', eff: '교육·훈련 마감 +1주', mod: { dueTask: { train: 1 } } }
  ];

  M.PEOPLE = [
    { id: 'oh', role: 'manager', name: '오 경사', names: { 4: '오 경위', 16: '오 경감' }, line: '누리지구대 3팀 첫 사수. 나보다 열다섯 살쯤 많고 현장 경험이 많습니다. 이후 오 경위 팀장, 오 경감 지구대장이 되고 24년차에 퇴직합니다.' },
    { id: 'yoon', role: 'peer', name: '윤 순경', names: { 4: '윤 경장', 12: '윤 경사', 20: '윤 경위' }, gone: ['yoonQuit', '윤'], line: '중앙경찰학교 동기. 같은 지구대 다른 팀에서 근무합니다. 서로 근무표가 맞을 때 같이 밥을 먹습니다.' },
    { id: 'park', role: 'agency', name: '박 사장', line: '한결시장 상인회 일을 보는 상인. 동네 사람이고 지구대에 자주 들러 시장 사정을 알려 줍니다.' },
    { id: 'ha', role: 'learner', name: '하 학생', names: { 9: '하 순경', 12: '하 경장', 16: '하 경사' }, line: '1~6년차에는 동네 고등학생·수험생. 9년차에 하 순경으로 누리지구대에 신임으로 오고 이후 하 경장, 하 경사가 됩니다.' }
  ];

  M.ARCS = [
    /* 오 경사 */
    { id: 'oh1', who: 'oh', stage: 'y1', week: 15, tag: '사수', title: '현장 메모', bubble: 'ask',
      text: '오 경사가 신고 때마다 수첩에 시각과 한 줄을 적는 습관을 알려 주며 해 보겠느냐고 합니다. 한 건에 5분쯤 더 듭니다.',
      choices: [
        C('신고마다 적는다', { hp: -3, skill: 1, eval: 1 }, null, { flag: 'ohNotes', lean: 'rule' }),
        C('큰 신고만 적는다', { hp: -1, cit: 1, eval: -1 }, null, { rel: 0, lean: 'self' }),
        C('오 경사 양식을 빌려 쓴다', { hp: -2, team: 2 }, null, { flag: 'ohForm', lean: 'team' })
      ] },
    { id: 'oh2', who: 'oh', stage: 'y6', week: 25, tag: '팀장', title: '분기 처리 자료', bubble: 'note', cond: onPatrol,
      text: '오 경위 팀장이 서에서 요청한 지난 분기 신고 처리 자료를 맡깁니다. 일지에 시각이 비어 있는 날이 몇 군데 있습니다.',
      alt: [
        { when: has('ohNotes'), text: '오 경위 팀장이 서에서 요청한 지난 분기 신고 처리 자료를 맡깁니다. 일지에 빈 시각이 있지만 내 수첩에 적어 둔 것이 있습니다.' },
        { when: has('ohForm'), text: '오 경위 팀장이 서에서 요청한 지난 분기 신고 처리 자료를 맡깁니다. 일지에 빈 시각이 있지만 오 경위 양식에 적어 둔 메모가 있습니다.' }
      ],
      choices: [
        C('빈 곳은 비워 두고 낸다', { hp: -1, eval: -2, team: 1 }, null, { flag: 'ohHonest', lean: 'rule' }),
        C('기억으로 맞춰 채운다', { hp: -2, eval: 2, cit: -1 }, null, { rel: 0, flag: 'ohFilled', lean: 'perf', when: lacks('ohNotes') }),
        C('수첩 메모로 채운다', { hp: -2, eval: 1, skill: 1 }, null, { flag: 'ohHonest', lean: 'rule', when: has('ohNotes') }),
        C('오 경위와 같이 확인한다', { hp: -3, team: 2 }, null, { lean: 'team' })
      ] },
    { id: 'oh3', who: 'oh', stage: 'y24', week: 11, tag: '퇴직', title: '일지 보관 방식', bubble: 'heart', cond: onPatrol,
      text: '퇴직을 앞둔 오 경감이 지구대 일지 보관 방식을 정리해 두고 싶다며 내게 맡깁니다. 지금은 팀마다 양식이 다릅니다.',
      alt: [
        { when: has('ohHonest'), text: '퇴직을 앞둔 오 경감이 예전에 빈 시각을 빈칸으로 낸 일을 꺼내며, 지구대 일지 보관 방식 정리를 내게 맡깁니다.' },
        { when: has('ohFilled'), text: '퇴직을 앞둔 오 경감이 내 옛 자료의 시각이 서 기록과 맞지 않아 다시 확인받은 일을 꺼내며, 일지 보관 방식 정리를 맡깁니다.' }
      ],
      choices: [
        C('전 팀 양식을 하나로 맞춘다', { hp: -5, eval: 2, team: -1 }, null, { lean: 'rule', when: lacks('ohHonest') }),
        C('빈 시각 표기 칸을 만든다', { hp: -3, eval: 2, cit: 1 }, null, { lean: 'rule', when: has('ohHonest') }),
        C('팀장들과 같이 정한다', { hp: -3, team: 3 }, null, { lean: 'team' }),
        C('지금 양식을 두고 설명만 쓴다', { hp: -1, eval: -1 }, null, { lean: 'self' })
      ] },
    /* 윤 순경: 남은 판본 s, 그만둔 판본 q */
    { id: 'yoon1s', who: 'yoon', stage: 'y4', week: 5, tag: '동기', title: '시험 공부 모임', bubble: 'ask', cond: lacks('yoonQuit'),
      text: '같은 지구대 윤 경장이 경사 승진 시험을 같이 준비하자며 쉬는 날 스터디에 나오라고 합니다. 매주 한 번입니다.',
      alt: [{ when: function (S) { return !(S.assign && S.assign.promo === 'exam'); }, text: '같은 지구대 윤 경장이 경사 승진 시험 스터디를 연다며 쉬는 날 나와 보라고 합니다. 나는 시험 없이 근속과 심사를 기다리는 중입니다. 매주 한 번입니다.' }],
      choices: [
        C('스터디에 같이 나간다', { hp: -4, skill: 1, team: 2 }, null, { flag: 'yoonStudy', lean: 'perf' }),
        C('문제집만 서로 바꾼다', { hp: -1, skill: 1 }, null, { lean: 'self' }),
        C('혼자 공부한다', { hp: -2, skill: 2, team: -1 }, null, { rel: -1, lean: 'rule' })
      ] },
    { id: 'yoon1q', who: 'yoon', stage: 'y4', week: 5, tag: '동기', title: '그만둔 동기', bubble: 'ask', cond: has('yoonQuit'),
      text: '경찰을 그만둔 윤 씨가 연락해 옵니다. 다른 일을 하고 있는데 가끔 지구대 근무가 생각난다며 요즘 이야기를 듣고 싶다고 합니다.',
      choices: [
        C('저녁에 만나 이야기한다', { hp: -2, coin: -3, skill: 1 }, null, { flag: 'yoonMeet', lean: 'team' }),
        C('문자로 안부만 나눈다', { hp: 1, team: -1 }, null, { lean: 'self' }),
        C('동기 모임에 불러낸다', { hp: -3, coin: -4, team: 3 }, null, { flag: 'yoonMeet', lean: 'team' })
      ] },
    { id: 'yoon2s', who: 'yoon', stage: 'y12', week: 15, tag: '동기', title: '교대 바꿔 달라는 부탁', bubble: 'sweat', cond: lacks('yoonQuit'),
      text: '윤 경사가 아이 학교 행사가 내 쪽 야간 주와 겹친다며 교대를 바꿔 달라고 합니다. 바꾸면 내 휴무 하루가 밀립니다.',
      alt: [
        { when: has('yoonStudy'), text: '승진 스터디를 같이 했던 윤 경사가 아이 학교 행사가 야간 주와 겹친다며 교대를 바꿔 달라고 합니다. 내 휴무 하루가 밀립니다.' }
      ],
      choices: [
        C('교대를 바꿔 준다', { hp: -4, team: 3 }, null, { flag: 'yoonSwap', lean: 'team', when: lacks('yoonStudy') }),
        C('바꿔 주고 휴무를 돌려받는다', { hp: -2, team: 2, eval: -1 }, null, { flag: 'yoonSwap', lean: 'team', when: has('yoonStudy') }),
        C('다음 달 교대로 하자고 한다', { hp: -1, team: -1, eval: 1 }, null, { rel: -1, lean: 'self' }),
        C('팀장에게 같이 조정을 청한다', { team: 1, eval: -1 }, null, { lean: 'rule' })
      ] },
    { id: 'yoon2q', who: 'yoon', stage: 'y12', week: 15, tag: '동기', title: '공채 준비생 소개', bubble: 'sweat', cond: has('yoonQuit'),
      text: '윤 씨가 아는 대학생이 경찰 공채를 준비한다며 현장 이야기를 해 줄 수 있느냐고 묻습니다. 만나려면 휴무 날을 써야 합니다.',
      alt: [
        { when: has('yoonMeet'), text: '지난번 저녁 자리에서 만났던 윤 씨가 아는 대학생이 경찰 공채를 준비한다며 현장 이야기를 해 달라고 합니다. 휴무 날을 써야 합니다.' }
      ],
      choices: [
        C('휴무 날 만나 말해 준다', { hp: -4, cit: 2 }, null, { flag: 'yoonTalk', lean: 'cit' }),
        C('지구대 견학으로 잡는다', { hp: -2, eval: 1, team: -1 }, null, { lean: 'perf' }),
        C('채용 안내만 알려 준다', { hp: 1, cit: -1 }, null, { lean: 'self' })
      ] },
    { id: 'yoon3s', who: 'yoon', stage: 'y20', week: 25, tag: '동기', title: '평정 의견 맞추기', bubble: 'note', cond: lacks('yoonQuit'),
      text: '윤 경위와 같은 서 팀장들이 근무성적 평정 의견을 맞춥니다. 우 등급 인원이 정해져 있어 한 명은 낮게 받습니다.',
      alt: [
        { when: has('yoonSwap'), text: '예전에 교대를 바꿔 줬던 윤 경위와 팀장들이 평정 의견을 맞춥니다. 우 등급 인원이 정해져 있어 한 명은 낮게 받습니다.' }
      ],
      choices: [
        C('근거를 적어 올린다', { hp: -4, eval: 1, team: 1 }, null, { lean: 'rule' }),
        C('돌아가며 올리자고 한다', { hp: -1, team: 2, eval: -1 }, null, { lean: 'team' }),
        C('내 팀원을 먼저 올린다', { eval: 2, team: -3 }, null, { lean: 'perf', when: lacks('yoonSwap') }),
        C('윤 경위와 순서를 먼저 맞춘다', { hp: -2, eval: 2, team: -1 }, null, { lean: 'team', when: has('yoonSwap') })
      ] },
    { id: 'yoon3q', who: 'yoon', stage: 'y20', week: 25, tag: '동기', title: '지인의 접수 부탁', bubble: 'note', cond: has('yoonQuit'),
      text: '윤 씨가 사무실 직원이 사기를 당한 것 같다며 지구대에서 접수를 도와 달라고 합니다. 접수는 정해진 절차대로 받아야 합니다.',
      alt: [
        { when: has('yoonTalk'), text: '대학생을 소개했던 윤 씨가 사무실 직원이 사기를 당한 것 같다며 접수를 도와 달라고 합니다. 접수는 정해진 절차대로 받아야 합니다.' }
      ],
      choices: [
        C('민원실 접수를 안내한다', { hp: -1, eval: 1 }, null, { lean: 'rule' }),
        C('직접 만나 사정을 듣는다', { hp: -3, cit: 2, eval: -1 }, null, { lean: 'cit' }),
        C('수사팀 연락처를 건넨다', { hp: 1, cit: -1 }, null, { lean: 'self' })
      ] },
    /* 박 사장 */
    { id: 'park1', who: 'park', stage: 'y2', week: 29, tag: '상인회', title: '야시장 순찰', bubble: 'ask',
      text: '한결시장 상인회 박 사장이 가을 야시장 기간에 시장 입구를 지구대가 자주 돌아 줄 수 있느냐고 묻습니다. 순찰 구역이 하나 늘어납니다.',
      choices: [
        C('시장 입구를 하루 두 번 돈다', { hp: -3, cit: 3 }, null, { flag: 'parkMarket', lean: 'cit' }),
        C('상인회에 112 신고 요령을 안내한다', { hp: -1, cit: 1, eval: 1 }, null, { lean: 'rule' }),
        C('구역끼리 순번을 짠다', { hp: -2, team: 2, cit: -1 }, null, { lean: 'team' })
      ] },
    { id: 'park2', who: 'park', stage: 'y12', week: 19, tag: '상인회', title: '이웃 가게 영상', bubble: 'sweat', cond: function (S) { return S.path !== 'riot'; },
      text: '박 사장이 가게 앞에서 물건이 없어졌다며 이웃 가게 CCTV를 같이 봐 달라고 합니다. 영상은 정해진 절차를 거쳐야 볼 수 있습니다.',
      alt: [
        { when: has('parkMarket'), text: '시장 입구를 같이 돌던 박 사장이 가게 앞에서 물건이 없어졌다며 이웃 가게 CCTV를 봐 달라고 합니다. 영상은 절차를 거쳐야 합니다.' }
      ],
      choices: [
        C('신청서를 같이 써 준다', { hp: -3, cit: 1, eval: 2 }, null, { flag: 'parkForm', lean: 'rule' }),
        C('가게마다 동의를 구한다', { hp: -4, cit: 3 }, null, { lean: 'cit', when: lacks('parkMarket') }),
        C('상인회 연락망을 쓴다', { hp: -2, cit: 2, eval: -1 }, null, { lean: 'cit', when: has('parkMarket') }),
        C('서에서 접수하라고 안내한다', { hp: -1, cit: -1, eval: 1 }, null, { rel: 0, lean: 'self' })
      ] },
    { id: 'park3', who: 'park', stage: 'y20', week: 35, tag: '상인회', title: '시장 안전 점검', bubble: 'star', cond: onPatrol,
      text: '박 사장이 상인회 안전 점검에 와서 지구대 의견을 말해 달라고 합니다. 점검표는 상인회가 쓰고 지구대는 의견만 냅니다.',
      alt: [
        { when: has('parkForm'), text: 'CCTV 신청서를 같이 썼던 박 사장이 상인회 안전 점검에 와서 지구대 의견을 말해 달라고 합니다. 점검표는 상인회가 씁니다.' }
      ],
      choices: [
        C('점검에 직접 나가 말한다', { hp: -4, cit: 3, eval: 1 }, null, { lean: 'cit' }),
        C('팀원 둘을 보낸다', { hp: -1, team: 1, cit: 1 }, null, { lean: 'team' }),
        C('서면 의견서를 보낸다', { hp: -1, eval: 2, cit: -2 }, null, { rel: 0, lean: 'perf' })
      ] },
    /* 하 */
    { id: 'ha1', who: 'ha', stage: 'y4', week: 11, tag: '수험생', title: '공채 준비 질문', bubble: 'ask',
      text: '지구대에 자주 오는 하 학생이 경찰 공채를 준비한다며 순찰 일이 어떤지 묻습니다. 체력 시험은 어떻게 준비하는지도 묻습니다.',
      choices: [
        C('순찰 이야기를 해 준다', { hp: -2, cit: 2 }, null, { flag: 'haAsk', lean: 'cit' }),
        C('공채 안내문을 건넨다', { hp: -1, cit: 1, eval: 1 }, null, { lean: 'rule' }),
        C('바쁘니 다음에 오라고 한다', { hp: 1, cit: -2 }, null, { lean: 'self' })
      ] },
    { id: 'ha2', who: 'ha', stage: 'y9', week: 3, tag: '신임', title: '야간 뒤 잠', bubble: 'sweat', cond: onPatrol,
      text: '누리지구대에 신임 하 순경이 왔습니다. 첫 야간 주가 끝난 뒤 잠이 안 온다며 선임인 내게 어떻게 쉬느냐고 묻습니다.',
      alt: [
        { when: has('haAsk'), text: '고등학생 때 지구대에 자주 오던 하 순경이 신임으로 왔습니다. 첫 야간 주가 끝난 뒤 잠이 안 온다며 어떻게 쉬느냐고 묻습니다.' }
      ],
      choices: [
        C('근무를 바꿔 주고 이야기한다', { hp: -4, team: 3 }, null, { flag: 'haShift', lean: 'team' }),
        C('내가 쉬는 방법을 알려 준다', { hp: -1, team: 1 }, null, { lean: 'self' }),
        C('상담 센터 안내를 전한다', { hp: -2, eval: 1 }, null, { lean: 'rule' })
      ] },
    { id: 'ha3', who: 'ha', stage: 'y16', week: 29, tag: '팀원', title: '수사경과 시험 주', bubble: 'star', cond: onPatrol,
      text: '하 경사가 수사경과 시험을 보고 싶다며 팀장인 내게 시험 주 근무를 조정해 달라고 합니다. 팀원 다섯이 야간을 나눠 맡습니다.',
      alt: [
        { when: has('haShift'), text: '예전에 근무를 바꿔 준 일이 있는 하 경사가 수사경과 시험 주 근무를 조정해 달라고 합니다. 팀원 다섯이 야간을 나눠 맡습니다.' }
      ],
      choices: [
        C('시험 주 근무를 모두 뺀다', { hp: -3, team: 2, eval: -1 }, null, { lean: 'team', when: lacks('haShift') }),
        C('하 경사와 야간을 맞바꾼다', { hp: -2, team: 2 }, null, { lean: 'team', when: has('haShift') }),
        C('시험 전날만 빼 주고 나눠 선 팀원들에게 밥을 산다', { hp: -1, team: 2, coin: -6 }, null, { lean: 'rule' }),
        C('근무표대로 한다', { eval: 1, team: -3 }, null, { lean: 'perf' })
      ] }
  ];

  M.WEEKEND = {
    weeks: [27], head: '이번 휴무',
    opts: [
      { id: 'sleep', name: '집에서 푹 자기', icon: 'rest', track: 'rest', fx: { hp: 8 }, bubble: 'sleepy',
        lines: ['알람을 끄고 점심때까지 잤습니다.', '야간 근무표를 보지 않고 하루를 보냈습니다.', '창문에 햇빛이 들어올 때 일어났습니다.'] },
      { id: 'walk', name: '동네 밖 산책과 목욕탕', icon: 'sun', track: 'hobby', fx: { hp: 3, cit: 1 }, bubble: 'music',
        lines: ['관할 밖 동네의 목욕탕에 갔습니다.', '하천길을 따라 한 시간쯤 걸었습니다.', '평상복을 입고 걸으니 길이 낯설게 느껴졌습니다.'] },
      { id: 'study', name: '승진 시험 공부', icon: 'cap', track: 'learn', fx: { skill: 1, hp: -3 }, bubble: 'idea',
        lines: ['형사법 한 단원을 읽고 메모했습니다.', '지난 모의시험 오답을 다시 풀어 보았습니다.', '졸다가 책을 덮고 한 단원만 읽기로 했습니다.'] },
      { id: 'call', name: '가족·친구와 저녁', icon: 'heart', track: 'people', fx: { hp: 1, team: 1, coin: -3 }, bubble: 'heart',
        lines: ['가족과 저녁을 먹으며 밥은 잘 챙겨 먹느냐는 말을 들었습니다.', '친구가 근무 이야기를 물어서 한참 대답했습니다.', '식당에서 나오니 해가 이미 져 있었습니다.'] },
      { id: 'sport', name: '직장 축구 모임', icon: 'team', track: 'people', fx: { team: 2, hp: -3 }, bubble: 'laugh',
        lines: ['직장 축구 모임에서 한 경기를 뛰었습니다.', '공이 오가는 동안 계급을 따지는 사람이 없었습니다.', '다음 날 종아리가 뭉쳐서 계단이 힘들었습니다.'] },
      { id: 'book', name: '소설 한 권', icon: 'star', track: 'hobby', fx: { hp: 2, skill: 1 }, bubble: 'star',
        lines: ['소설 한 권을 들고 침대에 누웠습니다.', '중간쯤에서 책갈피를 꽂고 낮잠을 잤습니다.', '마지막 장을 덮은 뒤에야 저녁을 먹었습니다.'] }
    ]
  };

  M.HOBBY_END = {
    hobby: '쉬는 날에는 책을 읽거나 동네 밖을 걸으며 지냈습니다.',
    people: '가족·친구를 만나고 직장 축구 모임에 나가면서 같이 일하는 사람들과 얼굴을 익혔습니다.',
    learn: '쉬는 날에는 승진 시험 문제집을 풀고 지난 보고서를 다시 읽었습니다.',
    rest: '휴무 날에는 푹 자는 날을 지켰습니다.'
  };

  M.DAYS = [].concat(
    days([
      { id: 'promo', stages: ['y4', 'y6', 'y9', 'y12', 'y16', 'y20', 'y24'], week: 1, needRankUp: true, name: '승진 임용식', dress: 'dress',
        photo: '임용장을 받고 새 계급장을 단 모습', news: '임용식을 마쳤습니다. 명패의 계급이 바뀌었습니다.',
        steps: [
          { text: '승진 임용식에 갑니다. 서장에게 임용장을 받습니다.',
            texts: {
              p1: '경장 임용식에서 서장에게 임용장을 받습니다. 지구대 팀원들이 단체 사진을 찍자고 합니다.',
              p2: '경사 임용식 날입니다. 후배 순경들이 새 계급장을 직접 달아 주고 싶다고 합니다.',
              p3: '경위 임용식 날입니다. 이제 팀 하나를 맡습니다. 임용장을 받고 팀원들과 인사합니다.',
              p4: '경감 임용식 날입니다. 임용장을 받고 나면 지구대장 인사 발령이 이어집니다.'
            },
            choices: [C('임용장을 받고 바로 근무', { eval: 2, hp: -2 }), C('팀원에게 먼저 인사', { team: 2, hp: -1 }), C('조용히 넘어간다', { hp: 2, eval: -1 })] },
          { text: '임용식을 마친 저녁 약속을 정해야 합니다.',
            texts: {
              p1: '경장이 된 날 저녁, 팀원들이 근처 식당에서 식사를 하자고 합니다.',
              p2: '경사가 된 날 저녁, 동기들이 식사를 하자고 합니다. 다음 날 보고서 마감이 있습니다.',
              p3: '경위가 된 날 저녁, 예전 팀원들이 식사 자리를 마련하겠다고 합니다. 오늘은 일찍 들어가 쉬고 싶기도 합니다.',
              p4: '경감이 된 날 저녁, 지구대 팀장들이 식사 자리를 제안합니다. 내일 첫 조회 준비가 남았습니다.'
            },
            choices: [C('팀 식사 자리를 연다', { coin: -8, team: 2, hp: -1 }), C('가족·친구와 먼저 보낸다', { coin: -3, hp: 2, team: -1 }), C('다음 날 근무를 챙긴다', { eval: 1, hp: -2, cit: 1 })] }
        ] },
      { id: 'pttest', stages: ['y2', 'y9'], week: 13, name: '체력검정 날', dress: 'pt',
        photo: '체력검정 기록표를 든 모습', news: '체력검정이 끝났습니다. 기록표에는 종목별 등급이 적혔습니다.',
        steps: [
          { text: '체력검정을 봅니다. 달리기 출발선에 섰습니다.',
            texts: {
              y2: '체력검정을 봅니다. 팀 선배들이 지켜보는 가운데 팔굽혀펴기를 합니다. 야간 근무 뒤라 몸이 무겁습니다.',
              y9: '선임이 되고 처음으로 후배들과 같이 체력검정을 봅니다. 후배가 먼저 들어오면 체면이 상합니다.'
            },
            choices: [C('끝까지 전력으로 뛴다', { hp: -4, eval: 2 }), C('무리하지 않고 뛴다', { hp: -1, team: 1 }), C('기록원을 맡는다', { hp: 2, eval: -2 })] },
          { text: '결과가 나왔습니다. 한 사람이 기준에 모자랍니다.',
            texts: {
              y2: '결과가 나왔습니다. 동기 한 명이 윗몸일으키기에서 한 개가 모자라 재검정을 받게 됐습니다.',
              y9: '결과가 나왔습니다. 후배 한 명이 달리기에서 기준 시간을 넘겨 재검정 대상입니다.'
            },
            choices: [C('재검정을 도와준다', { hp: -3, team: 3 }), C('기록대로 둔다', { eval: 1, team: -2 }), C('훈련 시간을 늘린다', { hp: -2, skill: 1, eval: 1 })] }
        ] },
      { id: 'crowd', stages: ['y6', 'y16'], week: 31, name: '큰 행사 질서 유지', dress: 'vest',
        photo: '반사 조끼를 입고 행사장에 선 모습', news: '행사가 끝났습니다. 사람이 빠진 거리를 팀원들과 정리했습니다.',
        steps: [
          { text: '한결시 가을 축제 날입니다. 사람이 많이 모이는 시간대 질서 유지를 맡습니다.',
            texts: {
              y6: '한결시 가을 축제 날입니다. 팀이 행사장 출입구 한 곳을 맡았고 나는 출입구 안내를 맡습니다.',
              y16: '한결시 가을 축제 날입니다. 팀장으로 팀원 다섯을 출입구와 무대 앞에 나눠 세워야 합니다.'
            },
            choices: [C('한 곳에서 계속 안내한다', { hp: -4, cit: 3 }), C('무전 지시를 기다린다', { hp: -1, team: 1, cit: -1 }), C('혼잡한 곳부터 돌아본다', { hp: -3, eval: 2, cit: 1 })] },
          { text: '저녁이 되자 사람이 더 모입니다. 무전으로 연락이 옵니다.',
            texts: {
              y6: '저녁이 되자 사람이 더 모입니다. 무전으로 출입구 하나를 더 열겠다는 연락이 옵니다.',
              y16: '저녁이 되자 팀원 한 명이 다섯 시간째 서 있다며 교대를 청합니다. 지원 인력은 아직 안 왔습니다.'
            },
            choices: [C('옆 팀에 지원을 부탁한다', { team: 2, hp: -1 }), C('내가 자리를 맡는다', { hp: -4, cit: 2, team: 1 }), C('상황을 보고하고 기다린다', { eval: 1, hp: 1, cit: -2 })] }
        ] }
    ])
  );

  M.PHOTO_TEXT = { first: '처음으로 올해 목표를 이룬 날', deco: '{name}{을} 들인 날' };

  root.POLICE_MORE = M;
  if (isNode) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
