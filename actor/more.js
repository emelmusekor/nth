/* 첫 대사 · 통장·물건·사람·주말·행사 날. 문구와 숫자는 이 파일에서 고칩니다. 전역 ACTOR_MORE.
 * 주 번호는 pack.js 와 같은 0부터 센 주(3월 첫 주 = 0). 한 해 48주, 방학 없음. 이야기는 2·8·23·27·39·45주, 주말 14·38주, 행사 날 7·18·30·44주.
 * role 은 장면 속 자리 키: peer(동기 배우), senior(선배 배우), boss(카페 사장님), dir(극단 다락 연출).
 * 극단·극장·기획사·영화제·동네 이름은 모두 지어낸 것입니다. 작품은 종류로만 부릅니다.
 * 이름 자리 뒤 조사: peer·senior 는 가/는/를/와, boss·dir 은 이/은/을/과.
 *
 * 깃발 표: 선택지에서 세우고(세우는 곳), 같은 사람의 다음 이야기가 창 글 alt 와 선택지 when 으로 읽습니다(읽는 곳).
 *   깃발          세우는 곳(선택지)                         읽는 곳
 *   peerRead      peer1 '대사를 서로 봐 준다'                peer2 alt, peer3 선택지 when
 *   peerSolo      peer1 '각자 준비해서 간다'                 peer2 alt
 *   peerGave      peer2 '연극을 하고 광고를 넘긴다'          peer3 alt
 *   peerKept      peer2 '광고를 하고 연극은 포기'            peer3 alt
 *   (passPeer)    엔진이 세움(들어온 일을 동기에게 넘김)      peer2 alt, peer3 alt
 *   seniorWatch   senior1 '알바를 바꿔 구경 간다'            senior2 alt
 *   seniorLate    senior1 '알바를 끝내고 늦게 간다'          senior2 alt
 *   seniorStage   senior2 '소극장 오디션에 간다'             senior3 alt, 선택지 when
 *   seniorKeep    senior2 '들어온 일을 먼저 한다'            senior3 alt
 *   bossTell      boss1 '정해지면 바로 알린다'               boss2 alt
 *   bossMore      boss1 '근무를 늘려 달라 한다'              boss2 alt
 *   bossBend      boss2 '근무를 바꿔 촬영에 간다'            boss3 alt
 *   bossKeep      boss2 '근무를 지키고 거절한다'             boss3 alt
 *   dirAud        dir1 '오디션을 본다'                       dir2 alt
 *   dirAsk        dir1 '출연료와 일정을 묻는다'              dir2 alt
 *   dirCrew       dir1 '무대 뒤 일부터 돕는다'               dir2 alt
 *   dirJoin       dir2 '연습 두 달을 비운다'                 dir3 alt, 선택지 when
 *   dirPart       dir2 '주말 연습만 하겠다 한다'             dir3 alt
 *   dirRefer      dir2 '후배를 대신 소개한다'                dir3 alt
 * 선택지의 lean 은 self 생계·몸, people 함께 일하는 사람, craft 작품·연기, rule 계약서·절차 순입니다. */
(function (root) {
  var isNode = typeof module !== 'undefined' && module.exports;
  function O(p, fx, news, extra) { var o = { p: p, fx: fx, news: news }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
  function C(label, fx, out, extra) { var c = { label: label, fx: fx }; if (out) c.out = out; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  function days(list) { var r = []; list.forEach(function (d) { d.stages.forEach(function (st) { var x = {}; for (var k in d) x[k] = d[k]; delete x.stages; x.id = d.id + '_' + st; x.stage = st; r.push(x); }); }); return r; }
  function has(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function lacks(f) { return function (S) { return !(S.flags && S.flags[f]); }; }
  function start(axis, v) { return function (S) { return !!(S.vary && S.vary.starts && S.vary.starts[axis] === v); }; }
  /* v30: 행사 날은 그 일을 한 판에만. 무대에 선 적(dilemmas.js 의 STAGED), 영상 작품을 찍은 적 */
  function staged(S) { var D = root.ACTOR_DATA; return D && D.STAGED ? D.STAGED(S) : true; }
  function filmed(S) { var f = S.flags || {}, k = S.kinds || {}; return !!(f.shortFilm || f.festAward || k.film) || S.path === 'media'; }

  var M = {};

  M.WALLET = {
    name: '통장', unit: '만 원',
    perYear: function () { return 0; },
    note: '달마다 생계 일 수입이 들어오고 고정 지출이 나갑니다. 출연료는 일을 마치고 몇 주 뒤에 들어옵니다.'
  };

  M.SHOP = [
    { id: 'plant', name: '책상 화분', price: 3, fromStage: 'y1', line: '대본을 읽다 고개를 들면 초록색이 보입니다.', eff: '7주에 체력 +1', mod: { regen: 0.15 } },
    { id: 'mug', name: '텀블러', price: 4, fromStage: 'y1', line: '알바 중에도 물을 거르지 않게 됩니다.', eff: '알바 근무에 드는 체력 8% 줄어듦', mod: { cost: { parttime: 0.92 } } },
    { id: 'lamp', name: '책상 스탠드', price: 6, fromStage: 'y1', line: '밤에 지원서를 쓸 때 눈이 덜 아픕니다.', eff: '오디션 준비 마감 +1주', mod: { dueTask: { audition: 1 } } },
    { id: 'steamer', name: '가습기', price: 8, fromStage: 'y1', line: '자는 동안 목이 마르지 않습니다.', eff: '연기·발성 수업에 드는 체력 10% 줄어듦', mod: { cost: { lesson: 0.9 } } },
    { id: 'mat', name: '운동 매트', price: 10, fromStage: 'y2', line: '아침마다 스트레칭을 열 분씩 합니다.', eff: '해 첫 주 체력 +3', mod: { start: { hp: 3 } } },
    { id: 'stand', name: '보면대', price: 12, fromStage: 'y2', line: '대본을 올려 두면 두 손이 자유롭습니다.', eff: '연습·리딩에 드는 체력 8% 줄어듦', mod: { cost: { rehearse: 0.92 } } },
    { id: 'mirror2', name: '전신 거울', price: 20, fromStage: 'y3', line: '자세를 처음부터 끝까지 한눈에 봅니다.', eff: '오디션 준비에 드는 체력 10% 줄어듦', mod: { cost: { audition: 0.9 } } },
    { id: 'speaker', name: '작은 스피커', price: 15, fromStage: 'y3', line: '녹음한 대사를 틀어 놓고 상대 역을 듣습니다.', eff: '연습·리딩 마감 +1주', mod: { dueTask: { rehearse: 1 } } },
    { id: 'bike', name: '자전거', price: 30, fromStage: 'y5', line: '촬영장까지 걸어 다니던 길이 짧아졌습니다.', eff: '5주에 체력 +1', mod: { regen: 0.2 } },
    { id: 'coat', name: '겨울 외투', price: 25, fromStage: 'y5', line: '새벽 야외 촬영에서 손이 덜 곱습니다.', eff: '촬영·공연에 드는 체력 8% 줄어듦', mod: { cost: { shoot: 0.92 } } },
    { id: 'frame', name: '공연 사진 액자', price: 18, fromStage: 'y7', line: '프로필에 넣을 장면을 벽에서 바로 고릅니다.', eff: '프로필·지원서 마감 +1주', mod: { dueTask: { profile: 1 } } },
    { id: 'shelf', name: '대본 책장', price: 55, fromStage: 'y10', line: '지난 작품 대본이 칸마다 꽂혀 있습니다.', eff: '빨리 넘길 때 생기는 위험 15% 줄어듦', mod: { risk: 0.85 } }
  ];

  M.PEOPLE = [
    { id: 'peer', role: 'peer', name: '{p:peer}', line: '같은 해 공개 오디션 대기실에서 만난 동기 배우. 같은 역 오디션에 자주 같이 갑니다.' },
    { id: 'senior', role: 'senior', name: '{p:senior}', line: '열다섯 해쯤 먼저 시작한 선배 배우. 오래 조연과 연극을 해 왔습니다.' },
    { id: 'boss', role: 'boss', name: '{p:boss}', line: '알바하는 동네 카페 사장님. 근무표를 같이 짭니다.' },
    { id: 'dir', role: 'dir', name: '{p:dir}', line: '극단 다락 연출. 골목극장에서 연극을 올립니다.' }
  ];

  M.ARCS = [
    /* {p:peer} */
    { id: 'peer1', who: 'peer', stage: 'y1', week: 8, tag: '동기 배우', title: '같은 역 오디션', bubble: 'ask',
      text: '공개 오디션 대기실에서 만난 {p:peer}가 다음 주 같은 역 오디션에도 간다고 합니다. 같이 준비하자고 합니다.',
      choices: [
        C('대사를 서로 봐 준다', { hp: -3, skill: 2, rep: 1 }, null, { flag: 'peerRead', lean: 'people' }),
        C('각자 준비해서 간다', { hp: -2, skill: 3 }, null, { rel: -1, flag: 'peerSolo', lean: 'craft' }),
        C('그 주 알바를 늘린다', { hp: -4, coin: 9, rep: -1 }, null, { lean: 'self' })
      ] },
    { id: 'peer2', who: 'peer', stage: 'y5', week: 27, tag: '동기 배우', title: '겹친 일정', bubble: 'sweat',
      text: '{p:peer}가 요즘 일이 끊겼다고 합니다. 내게 온 광고 촬영과 소극장 연극 연습이 겹쳐 한 곳은 놓아야 합니다.',
      alt: [
        { when: has('passPeer'), text: '전에 일을 넘겨받은 {p:peer}가 이번엔 내 일정부터 묻습니다. 광고 촬영과 연극 연습이 겹쳐 한 곳은 놓아야 합니다.' },
        { when: has('peerRead'), text: '같이 대사를 읽던 {p:peer}가 요즘 일이 끊겼다고 합니다. 광고 촬영과 연극 연습이 겹쳐 한 곳은 놓아야 합니다.' },
        { when: has('peerSolo'), text: '각자 오디션을 다니던 {p:peer}가 일이 끊겼다고 합니다. 광고 촬영과 연극 연습이 겹쳐 한 곳은 놓아야 합니다.' }
      ],
      choices: [
        C('광고를 하고 연극은 포기', { hp: -3, coin: 15, range: -2 }, null, { rel: 0, flag: 'peerKept', lean: 'self' }),
        C('연극을 하고 광고는 {p:peer}에게 넘긴다', { hp: -4, skill: 2, range: 3, rep: 1 }, null, { flag: 'peerGave', lean: 'people' }),
        C('제작팀에 일정을 묻는다', { hp: -2, rep: 1 }, [O(0.5, { coin: 12, range: 1 }, '촬영을 하루 옮겨 주어 두 곳을 다 갔습니다.'), O(0.5, { rep: -3 }, '일정은 바꿀 수 없다는 답이 왔습니다.')], { lean: 'rule' })
      ] },
    { id: 'peer3', who: 'peer', stage: 'y13', week: 2, tag: '동기 배우', title: '대기실에서 다시', bubble: 'laugh',
      photo: '{p:peer}와 대기실에서 찍은 한 장',
      text: '13년째 오디션 대기실입니다. {p:peer}와 이번엔 같은 역을 두고 앉았습니다. 이름이 불리길 함께 기다립니다.',
      alt: [
        { when: has('peerGave'), text: '오래전 광고를 넘겨받았던 {p:peer}와 이번엔 같은 역을 두고 대기실에 앉았습니다. 이름이 불리길 함께 기다립니다.' },
        { when: has('peerKept'), text: '광고를 내가 했던 해를 서로 알고 있는 {p:peer}와 같은 역을 두고 대기실에 앉았습니다. 이름이 불리길 기다립니다.' },
        { when: has('passPeer'), text: '전에 일을 넘겨받은 {p:peer}와 이번엔 같은 역을 두고 대기실에 앉았습니다. 이름이 불리길 함께 기다립니다.' }
      ],
      choices: [
        C('끝나고 저녁을 같이 먹자', { hp: 2, coin: -4, rep: 1 }, null, { lean: 'people' }),
        C('대본을 서로 맞춰 본다', { hp: -3, skill: 2, rep: 1 }, null, { lean: 'craft' }),
        C('결과 연락 방식을 정한다', { hp: -1, rep: 2, coin: 3 }, null, { lean: 'rule' }),
        C('옛 대사 노트를 보여 준다', { hp: -2, skill: 1, rep: 2 }, null, { lean: 'craft', when: has('peerRead') })
      ] },
    /* {p:senior} */
    { id: 'senior1', who: 'senior', stage: 'y2', week: 2, tag: '선배 배우', title: '연습 구경 초대', bubble: 'idea',
      text: '{p:senior}가 소극장 연습을 구경하러 와 보라고 합니다. 연습 시간이 알바 근무 시작과 겹칩니다.',
      choices: [
        C('알바를 바꿔 구경 간다', { hp: -4, skill: 3, coin: -5, rep: 1 }, null, { flag: 'seniorWatch', lean: 'craft' }),
        C('알바를 끝내고 늦게 간다', { hp: -5, skill: 1, coin: 6 }, null, { flag: 'seniorLate', lean: 'self' }),
        C('다음 연습 일정을 묻는다', { hp: -1, rep: 1 }, null, { lean: 'rule' })
      ] },
    { id: 'senior2', who: 'senior', stage: 'y7', week: 8, tag: '선배 배우', title: '같은 역만 온다', bubble: 'note',
      text: '{p:senior}가 요즘 나한테 같은 결의 역만 들어온다고 짚습니다. 소극장 오디션이 이번 주에 있습니다.',
      alt: [
        { when: has('seniorWatch'), text: '연습을 보러 오던 때를 기억하는 {p:senior}가 요즘 같은 결의 역만 들어온다고 짚습니다. 소극장 오디션이 이번 주에 있습니다.' },
        { when: has('seniorLate'), text: '늦게 와서 뒷자리에 앉던 나를 기억하는 {p:senior}가 같은 결의 역만 들어온다고 짚습니다. 소극장 오디션이 이번 주에 있습니다.' }
      ],
      choices: [
        C('소극장 오디션에 간다', { hp: -3, range: 3, coin: -4 }, null, { flag: 'seniorStage', lean: 'craft' }),
        C('들어온 일을 먼저 한다', { hp: -2, coin: 13, rep: 2, range: -2 }, null, { rel: 0, flag: 'seniorKeep', lean: 'self' }),
        C('영상으로 보내도 되나 묻는다', { hp: -2, range: 1, rep: 1 }, null, { lean: 'rule' })
      ] },
    { id: 'senior3', who: 'senior', stage: 'y16', week: 27, tag: '선배 배우', title: '마지막 시즌', bubble: 'heart',
      photo: '{p:senior}와 마지막 시즌 포스터 앞에서',
      text: '{p:senior}가 이번 시즌을 끝으로 무대에서 내려옵니다. 자기 배역을 이어서 맡을 후배를 찾고 있습니다.',
      alt: [
        { when: has('seniorStage'), text: '소극장 오디션에 오라고 말해 주던 {p:senior}가 이번 시즌을 끝으로 무대에서 내려옵니다. 배역을 이을 후배를 찾습니다.' },
        { when: has('seniorKeep'), text: '내가 받은 일부터 하던 때도 지켜본 {p:senior}가 이번 시즌을 끝으로 내려옵니다. 배역을 이을 후배를 찾습니다.' }
      ],
      choices: [
        C('그 배역을 내가 맡는다', { hp: -6, skill: 3, range: 2, coin: -5 }, null, { lean: 'craft', when: has('seniorStage') }),
        C('그 배역 오디션을 본다', { hp: -5, skill: 2, range: 1, rep: -1 }, null, { lean: 'craft', when: lacks('seniorStage') }),
        C('후배 이름을 적어 건넨다', { hp: -1, rep: 3 }, null, { lean: 'people' }),
        C('출연료를 먼저 정하고 마지막 시즌에 함께 선다', { hp: -2, coin: 10, rep: 1 }, null, { lean: 'rule' })
      ] },
    /* {p:boss} */
    { id: 'boss1', who: 'boss', stage: 'y1', week: 23, tag: '카페 사장님', title: '다음 달 근무표', bubble: 'note',
      text: '{p:boss}이 다음 달 근무표를 짭니다. 오디션 날짜는 며칠 전에야 정해지는데 미리 알려 달라고 합니다.',
      alt: [
        { when: start('life', 'rent'), text: '월세날이 가까운 나를 아는 {p:boss}이 다음 달 근무표를 짭니다. 오디션 날짜를 미리 알려 달라고 합니다.' }
      ],
      choices: [
        C('정해지면 바로 알린다', { hp: -2, coin: -4, rep: 1 }, null, { flag: 'bossTell', lean: 'people' }),
        C('근무를 늘려 달라 한다', { hp: -5, coin: 10, rep: -1 }, null, { flag: 'bossMore', lean: 'self' }),
        C('교대표를 같이 만든다', { hp: -3, rep: 2, coin: 2 }, null, { lean: 'rule' })
      ] },
    { id: 'boss2', who: 'boss', stage: 'y3', week: 39, tag: '카페 사장님', title: '근무 중에 온 전화', bubble: 'ask',
      text: '{p:boss}이 근무 중 울린 전화를 대신 받아 두었다고 합니다. 단역 촬영 제안인데 날짜가 근무일과 겹칩니다.',
      alt: [
        { when: has('bossTell'), text: '오디션 날을 미리 알려 온 나를 아는 {p:boss}이 근무 중 온 전화를 받아 두었습니다. 단역 촬영 날이 근무일과 겹칩니다.' },
        { when: has('bossMore'), text: '근무를 늘려 달라던 나를 기억하는 {p:boss}이 대신 받은 전화를 전합니다. 단역 촬영 날이 근무일과 겹칩니다.' }
      ],
      choices: [
        C('근무를 바꿔 촬영에 간다', { hp: -4, rep: 3, coin: 3 }, null, { flag: 'bossBend', lean: 'craft' }),
        C('근무를 지키고 거절한다', { hp: 1, coin: 7, rep: -2 }, null, { flag: 'bossKeep', lean: 'self' }),
        C('제작 쪽에 날짜를 묻는다', { hp: -2, rep: 1, coin: 2 }, null, { lean: 'rule' })
      ] },
    { id: 'boss3', who: 'boss', stage: 'y10', week: 23, tag: '카페 사장님', title: '마지막 영업일', bubble: 'heart',
      photo: '{p:boss}의 카페 앞에서 찍은 한 장',
      text: '예전에 알바하던 카페의 {p:boss}이 카페를 정리하고 동네를 옮긴다고 합니다. 마지막 영업일에 나는 일정이 잡혀 있습니다.',
      alt: [
        { when: has('bossBend'), text: '근무를 바꿔 촬영에 보내 주던 {p:boss}이 카페를 정리하고 동네를 옮깁니다. 마지막 영업일에 나는 일정이 잡혀 있습니다.' },
        { when: has('bossKeep'), text: '근무를 지키던 나를 믿고 가게를 맡기던 {p:boss}이 카페를 정리합니다. 마지막 영업일에 나는 일정이 잡혀 있습니다.' }
      ],
      choices: [
        C('일정 전에 들러 인사한다', { hp: -3, rep: 1, coin: -2 }, null, { lean: 'people' }),
        C('내가 나온 작품의 초대권을 보내 드린다', { hp: -1, rep: 2, coin: -4 }, null, { lean: 'craft' }),
        C('다음 일자리를 소개받는다', { hp: -2, coin: 9 }, null, { lean: 'self' })
      ] },
    /* {p:dir} */
    { id: 'dir1', who: 'dir', stage: 'y2', week: 27, tag: '극단 연출', title: '막내 역 오디션', bubble: 'ask',
      text: '{p:dir}이 극단 다락의 다음 연극 오디션을 알립니다. 골목극장에서 올리고 연습은 두 달이라고 합니다.',
      alt: [
        { when: start('base', 'troupe'), text: '극단 막내 단원인 내게 {p:dir}이 다음 연극 오디션을 알립니다. 골목극장에서 올리고 연습은 두 달이라고 합니다.' }
      ],
      choices: [
        C('오디션을 본다', { hp: -4, skill: 2, rep: 1 }, null, { flag: 'dirAud', lean: 'craft' }),
        C('출연료와 일정을 묻는다', { hp: -1, rep: 2 }, null, { flag: 'dirAsk', lean: 'rule' }),
        C('무대 뒤 일부터 돕는다', { hp: -5, rep: 2, range: 1, skill: 1 }, null, { flag: 'dirCrew', lean: 'people' })
      ] },
    { id: 'dir2', who: 'dir', stage: 'y7', week: 39, tag: '극단 연출', title: '객원 출연 제안', bubble: 'note',
      text: '{p:dir}이 극단 다락 정기 공연에 객원으로 서 달라고 합니다. 다른 일 없이 두 달을 비워야 합니다.',
      alt: [
        { when: has('dirAud'), text: '오디션을 보던 때부터 지켜본 {p:dir}이 정기 공연에 객원으로 서 달라고 합니다. 다른 일 없이 두 달을 비워야 합니다.' },
        { when: has('dirAsk'), text: '출연료를 먼저 묻던 나를 기억하는 {p:dir}이 이번엔 조건표를 내밉니다. 정기 공연 객원, 두 달을 비워야 합니다.' },
        { when: has('dirCrew'), text: '무대 뒤를 돕던 나를 아는 {p:dir}이 정기 공연에 객원으로 서 달라고 합니다. 두 달을 비워야 합니다.' }
      ],
      choices: [
        C('연습 두 달을 비운다', { hp: -6, skill: 3, range: 3, coin: -12 }, null, { flag: 'dirJoin', lean: 'craft' }),
        C('주말 연습만 하겠다 한다', { hp: -4, skill: 1, range: 1, coin: 5 }, null, { flag: 'dirPart', lean: 'self' }),
        C('후배를 대신 소개한다', { hp: -1, rep: 2, range: -1 }, null, { flag: 'dirRefer', lean: 'people' })
      ] },
    { id: 'dir3', who: 'dir', stage: 'y16', week: 45, tag: '극단 연출', title: '다음 시즌 연출', bubble: 'star',
      photo: '{p:dir}과 골목극장 앞에서',
      text: '{p:dir}이 극단 다락의 다음 시즌 연출을 맡아 달라고 합니다. 식구들의 출연료와 일정을 함께 정해야 합니다.',
      alt: [
        { when: has('dirJoin'), text: '두 달 연습을 함께했던 {p:dir}이 다음 시즌 연출을 맡아 달라고 합니다. 식구들의 출연료와 일정을 함께 정해야 합니다.' },
        { when: has('dirPart'), text: '주말 연습에 와 주던 때를 기억하는 {p:dir}이 다음 시즌 연출을 맡아 달라고 합니다. 출연료와 일정을 정해야 합니다.' },
        { when: has('dirRefer'), text: '내가 소개한 후배가 극단에 남아 있다고 전한 {p:dir}이 다음 시즌 연출을 부탁합니다. 출연료와 일정을 정해야 합니다.' }
      ],
      choices: [
        C('연출을 맡는다', { hp: -7, skill: 3, rep: 3, coin: -8 }, null, { lean: 'craft' }),
        C('출연료표부터 짠다', { hp: -3, rep: 1, coin: 6 }, null, { lean: 'rule' }),
        C('식구들 의견부터 듣는다', { hp: -4, rep: 2, coin: 3, range: 1 }, null, { lean: 'people' }),
        C('두 달 연습 때처럼 같이 선다', { hp: -5, skill: 2, range: 2 }, null, { lean: 'craft', when: has('dirJoin') })
      ] }
  ];

  M.WEEKEND = {
    weeks: [14, 38], head: '쉬는 날',
    opts: [
      { id: 'sleep', name: '푹 자기', icon: 'rest', track: 'rest', fx: { hp: 7, rep: -1 }, bubble: 'sleepy',
        lines: ['알람을 끄고 점심때까지 잤습니다. 오디션 문자 하나를 늦게 봤습니다.', '대본을 펴지 않고 하루를 보냈습니다. 단체방 연락에 늦게 답했습니다.', '일어나 보니 창밖이 어두웠습니다. 부재중 전화가 하나 있었습니다.'] },
      { id: 'walk', name: '산책과 영화 한 편', icon: 'sun', track: 'hobby', fx: { hp: 5, coin: -2 }, bubble: 'music',
        lines: ['새솔동 천변을 한 시간 걷고 극장에 들어갔습니다.', '영화 속 단역의 표정을 끝까지 따라 보았습니다.', '엔딩 크레딧이 끝날 때까지 앉아 있었습니다.'] },
      { id: 'watch', name: '다른 극단 공연 보기', icon: 'cap', track: 'learn', fx: { skill: 2, hp: -2, coin: -3 }, bubble: 'idea',
        lines: ['다른 극단 공연을 맨 앞줄에서 보았습니다.', '조연이 대사 없이 서 있는 장면을 수첩에 적었습니다.', '공연 뒤 극장 앞에서 대사 한 줄을 속으로 따라 해 보았습니다.'] },
      { id: 'call', name: '가족·친구와 저녁', icon: 'heart', track: 'people', fx: { hp: 4, coin: -3, rep: 1 }, bubble: 'heart',
        lines: ['요즘 어떤 일을 하느냐는 질문에 세 번 설명했습니다.', '친구가 내 프로필 사진을 휴대폰에 저장해 두었다고 했습니다.', '식당을 나오니 해가 이미 져 있었습니다.'] },
      { id: 'gym', name: '운동하기', icon: 'star', track: 'rest', fx: { hp: 6, coin: -3 }, bubble: 'sweat',
        lines: ['복식 호흡을 하며 러닝머신을 걸었습니다.', '스트레칭 시간이 달리기 시간보다 길었습니다.', '샤워를 하고 나오니 목이 조금 풀려 있었습니다.'] },
      { id: 'extra', name: '하루짜리 보조출연', icon: 'team', track: 'people', fx: { coin: 8, hp: -4, rep: 1 }, bubble: 'laugh',
        lines: ['새벽 콜타임에 맞춰 촬영장에 도착했습니다.', '대기 시간에 옆자리 사람과 도시락을 나눠 먹었습니다.', '카메라 뒤쪽을 두 번 지나가는 일로 하루가 끝났습니다.'] }
    ]
  };

  M.HOBBY_END = {
    hobby: '쉬는 날에는 천변을 걷고 영화를 한 편씩 보았습니다.',
    people: '쉬는 날에는 가족이나 친구와 저녁을 먹었습니다.',
    learn: '쉬는 날에는 다른 극단의 공연을 보러 다녔습니다.',
    rest: '쉬는 날에는 잠을 푹 자거나 운동을 했습니다.'
  };

  M.DAYS = [].concat(
    days([
      { id: 'openaud', stages: ['y1'], week: 7, name: '공개 오디션', dress: 'audition', photo: '대기 번호표를 든 손', news: '공개 오디션이 끝났습니다. 번호표는 가방 안쪽에 넣어 두었습니다.',
        steps: [
          { text: '공개 오디션 날, 접수대에서 대기 번호표를 받았습니다. 내 앞에 사십 명이 앉아 있습니다.',
            choices: [C('차례까지 대사를 외운다', { hp: -3, skill: 1 }), C('옆 사람과 이야기한다', { hp: -1, rep: 1 }), C('밖에서 숨을 고른다', { hp: 2, rep: -1 })] },
          { text: '이름이 불렸습니다. 심사하는 분들 앞에서 지정 대사를 읽어야 합니다. 시간은 짧습니다.',
            choices: [C('크고 또렷하게 읽는다', { hp: -3, rep: 2 }), C('내 호흡대로 읽는다', { hp: -1, skill: 2, rep: -1 }), C('한 번 더 해도 되나 묻는다', { hp: -1, skill: 1, rep: 1 })] }
        ] },
      { id: 'openaud', stages: ['y3'], week: 7, name: '공개 오디션', dress: 'audition', photo: '프로필 사진이 붙은 접수 서류', news: '공개 오디션이 끝났습니다. 접수대 직원이 내 프로필을 다시 봐 주었습니다.',
        steps: [
          { text: '3년째 오는 공개 오디션입니다. 접수대 직원이 프로필 사진을 보고 번호표를 건넵니다.',
            choices: [C('프로필을 다시 확인한다', { hp: -1, rep: 2 }), C('대기실에서 대사를 맞춘다', { hp: -3, skill: 2 }), C('근처 카페에서 쉰다', { hp: 2, coin: -3 })] },
          { text: '지정 대사를 읽은 뒤, 같은 대사를 다른 감정으로 한 번 더 해 보라는 요청이 옵니다.',
            choices: [C('요청대로 바꿔 본다', { hp: -3, skill: 2, range: 1 }), C('내 해석으로 다시 한다', { hp: -2, skill: 1, rep: 1 }), C('이유를 먼저 묻는다', { hp: -1, rep: 1, range: 1 })] }
        ] },
      { id: 'opening', stages: ['y2'], week: 18, cond: staged, name: '개막 날', dress: 'costume', photo: '분장실 거울 앞에서', news: '개막 공연이 끝났습니다. 객석은 절반쯤 찼습니다.',
        steps: [
          { text: '연극 개막 날, 분장실 거울 앞에서 분장을 합니다. 막이 오르기까지 삼십 분이 남았습니다.',
            choices: [C('대사를 한 번 더 훑는다', { hp: -2, skill: 2 }), C('무대를 미리 돌아본다', { hp: -1, skill: 1, rep: 1 }), C('동료들과 인사한다', { hp: 1, rep: 1 })] },
          { text: '막이 내리고 커튼콜입니다. 객석 박수 소리 속에서 인사 순서가 돌아옵니다.',
            choices: [C('깊게 인사한다', { hp: 1, rep: 1 }), C('동료 손을 잡는다', { rep: 2, hp: -1 }), C('객석을 보며 동선을 되짚는다', { skill: 1, hp: -1 })] }
        ] },
      { id: 'opening', stages: ['y7'], week: 18, cond: staged, name: '개막 날', dress: 'costume', photo: '전구가 하나 나간 분장실 거울', news: '개막 공연이 끝났습니다. 거울 전구는 다음 날 새것으로 바뀌었습니다.',
        steps: [
          { text: '조연으로 서는 연극의 개막 날입니다. 분장실 거울 앞 전구 하나가 나가 있습니다.',
            choices: [C('전구부터 갈아 끼운다', { hp: -2, rep: 2 }), C('밝은 쪽 거울을 쓴다', { hp: -1, skill: 1 }), C('분장은 짧게 하고 쉰다', { hp: 3, rep: -1 })] },
          { text: '공연 중 상대 배우가 대사를 건너뛰었습니다. 장면이 잠깐 비어 버렸습니다.',
            choices: [C('대사를 이어서 받친다', { hp: -3, skill: 2, rep: 1 }), C('말 없이 기다려 본다', { hp: -1, rep: -1, skill: 1 }), C('내 대사로 길을 돌린다', { hp: -2, range: 2 })] }
        ] },
      { id: 'opening', stages: ['y13'], week: 18, cond: staged, name: '개막 날', dress: 'costume', photo: '후배와 나란히 선 분장실', news: '개막 공연이 끝났습니다. 분장실에서 후배가 먼저 인사를 건넸습니다.',
        steps: [
          { text: '후배들과 함께 서는 연극의 개막 날입니다. 분장실에서 후배가 대본을 들고 다시 와 묻습니다.',
            choices: [C('같이 장면을 맞춰 준다', { hp: -3, rep: 2 }), C('한마디만 해 준다', { hp: -1, rep: 1 }), C('내 준비를 마저 한다', { hp: 1, skill: 1, rep: -1 })] },
          { text: '커튼콜에서 후배가 내 쪽으로 반 걸음 비켜 서 줍니다.',
            choices: [C('후배를 앞으로 보낸다', { rep: 3, hp: -1 }), C('같이 한 걸음 나간다', { rep: 2, hp: 1 }), C('내 자리에서 인사한다', { skill: 1, hp: 2, rep: -1 })] }
        ] },
      { id: 'festival', stages: ['y5'], week: 30, cond: filmed, name: '새솔영화제 무대 인사', dress: 'formal', photo: '상영관 앞에 선 무대 인사', news: '영화제 상영이 끝났습니다. 극장 로비에서 명함을 두 장 받았습니다.',
        steps: [
          { text: '새솔영화제에서 내가 나온 단편 영화가 상영됩니다. 상영이 끝나면 무대 인사를 해야 합니다.',
            choices: [C('인사말을 외워 둔다', { hp: -2, skill: 1 }), C('관객석에서 같이 본다', { hp: -1, rep: 1 }), C('로비에서 숨을 고른다', { hp: 2, rep: -1 })] },
          { text: '무대 인사에서 감독이 내 이름을 소개합니다. 관객 몇 분이 질문 쪽지를 들었습니다.',
            choices: [C('질문에 길게 답한다', { hp: -3, rep: 2 }), C('짧게 인사만 한다', { hp: 2 }), C('감독 이야기를 돌려 말한다', { hp: -1, rep: 1, range: 1 })] }
        ] },
      { id: 'festival', stages: ['y10'], week: 30, cond: filmed, name: '새솔영화제 무대 인사', dress: 'formal', photo: '질문 쪽지가 쌓인 무대 인사', news: '영화제 무대 인사가 끝났습니다. 질문 쪽지 한 장을 수첩에 끼웠습니다.',
        steps: [
          { text: '내가 조연으로 나온 영화가 새솔영화제에서 상영됩니다. 상영 뒤 무대 인사에서는 객석 질문을 직접 받는다고 합니다.',
            choices: [C('예상 질문을 적어 둔다', { hp: -2, skill: 1 }), C('감독과 답을 맞춘다', { hp: -1, rep: 1 }), C('받는 대로 답한다', { hp: 1, range: 1, rep: -1 })] },
          { text: '한 관객이 이번 역할을 어떻게 준비했는지 묻습니다. 답이 짧으면 어색해집니다.',
            choices: [C('연습 과정을 설명한다', { hp: -3, rep: 1, skill: 1 }), C('인물을 어떻게 읽었는지 말한다', { hp: -1, range: 2 }), C('감독에게 마이크를 넘긴다', { hp: 1, rep: -1 })] }
        ] },
      { id: 'festival', stages: ['y16'], week: 30, name: '새솔영화제 무대 인사', dress: 'formal', photo: '후배 곁에 선 무대 인사', news: '영화제 무대 인사가 끝났습니다. 후배가 내 쪽을 보며 웃었습니다.',
        steps: [
          { text: '지난봄 후배가 부탁해 그 후배가 주연한 단편 영화에 조연으로 나왔습니다. 그 영화가 새솔영화제에서 상영되고 무대 인사 순서가 돌아옵니다.',
            choices: [C('후배를 먼저 소개한다', { rep: 2, hp: -1 }), C('내 역할만 이야기한다', { skill: 1, hp: 1 }), C('감독과 함께 서자 한다', { rep: 1, hp: -2, range: 1 })] },
          { text: '객석에서 후배가 떨리는 목소리로 첫 질문에 답합니다. 마이크가 내 쪽으로 옵니다.',
            choices: [C('말을 이어 받쳐 준다', { hp: -2, rep: 3 }), C('웃으며 기다려 준다', { hp: 1, rep: 1 }), C('처음 촬영장에 갔던 날을 이야기한다', { hp: -1, skill: 1, range: 1 })] }
        ] },
      { id: 'curtain', stages: ['y20'], week: 44, name: '20년차 기념 무대', dress: 'formal', photo: '기념 무대 막이 오르기 전', news: '기념 무대가 끝났습니다. 대기실 거울 앞에 꽃다발이 놓여 있었습니다.',
        steps: [
          { text: '20년차 기념 무대 날입니다. 막이 오르기 전 객석에 그동안 함께 일한 사람들이 앉아 있습니다.',
            choices: [C('대본을 마지막으로 훑는다', { hp: -2, skill: 2 }), C('아는 얼굴들과 먼저 인사한다', { hp: -1, rep: 2 }), C('무대 뒤에서 호흡만 한다', { hp: 2, rep: -1 })] },
          { text: '공연이 끝나고 객석이 일어섭니다. 한마디를 해 달라고 합니다.',
            choices: [C('함께한 이름을 부른다', { hp: -1, rep: 3 }), C('짧게 인사만 한다', { hp: 2, rep: 1 }), C('다음 작품 이야기를 한다', { hp: -2, skill: 2, range: 1 })] }
        ] }
    ])
  );

  M.LEAN = {
    row: '올해 고른 쪽',
    self:   { name: '생계 먼저', pre: '생계를 먼저 챙긴', line: '배우로 일하는 동안 통장과 몸을 먼저 살피며 들어온 일을 골랐습니다.' },
    people: { name: '사람 먼저', pre: '곁의 동료를 먼저 챙긴', line: '배우로 일하는 동안 함께 일하는 사람의 사정을 먼저 듣고 일정을 맞추었습니다.' },
    craft:  { name: '작품 먼저', pre: '작품을 먼저 보고 고른', line: '배우로 일하는 동안 작품과 연기에 시간을 들여 역을 골랐습니다.' },
    rule:   { name: '계약서 먼저', pre: '계약서를 먼저 읽은', line: '배우로 일하는 동안 계약서와 정산 날짜, 약속한 일정을 확인하며 일했습니다.' },
    even:   { name: '두루', pre: '두루 살핀', line: '배우로 일하는 동안 어느 한쪽에 기울지 않고 상황에 맞춰 골랐습니다.' },
    fix: {
      'self|오래 일한 조연 배우': '몸을 먼저 챙긴',
      'craft|작품을 만드는 사람': '연기에 시간을 들여 온',
      'people|연기를 가르치는 사람': '곁의 동료를 먼저 챙긴',
      'rule|작품을 만드는 사람': '계약서를 먼저 읽고 일해 온'
    }
  };

  M.PHOTO_TEXT = { first: '처음으로 올해 목표를 이룬 날', deco: '{name}{을} 들인 날' };

  root.ACTOR_MORE = M;
  if (isNode) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
