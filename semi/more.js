/* 첫 웨이퍼 · 통장·물건·사람·주말·행사 날. 문구와 숫자는 이 파일에서 고칩니다. 전역 SEMI_MORE.
 * 주 번호는 pack.js 와 같은 0부터 센 주(2월 첫 주 = 0). 한 해 48주. 딜레마가 쓰는 주를 피해 이야기는 2·4·13·21·23·45주에 두었습니다.
 * role 은 장면 속 자리 키: manager(한 선배), peer(서), agency(문 책임), learner(진).
 * 회사·사람 이름은 모두 지어낸 것입니다. 문 책임은 내가 cs 이면 고객사 설비 엔지니어, 다른 직군이면 장비 회사 CS 엔지니어입니다.
 *
 * 깃발 표: 선택지에서 세우고(세우는 곳), 같은 사람의 다음 이야기가 창 글 alt 와 선택지 when 으로 읽습니다(읽는 곳).
 * 서 이야기는 S.flags.seoQuit(동기 서가 회사를 떠남, 딜레마가 켬. 없을 수도 있음)에 따라 글과 선택지가 달라집니다.
 *   깃발       세우는 곳(선택지)                              읽는 곳
 *   hanFollow  han1 '메모대로 순서를 지킨다'                   han2 alt·선택지 when, han3 에서는 읽지 않음
 *   hanOwn     han1 '내 방식으로 먼저 해 본다'                 han2 alt
 *   hanStop    han2 '세우고 한 번 더 확인한다'                 han3 alt·선택지 when
 *   hanPass    han2 '선배 말대로 넘긴다'                       han3 alt·선택지 when
 *   seoCheck   seo1 '내 기록을 같이 펴 본다'                   seo2 alt
 *   seoSkip    seo1 '오늘은 밥만 먹는다'                       seo2 alt
 *   seoJoint   seo2 '과제에 같이 나선다'                       seo3 alt
 *   seoMeet    seo2 '쉬는 날 만나 이야기 듣는다'               seo3 alt
 *   moonKeep   moon1 '필요한 점검 시간을 지킨다'               moon2 alt
 *   moonCut    moon1 '필수 항목만 하고 줄인다'          moon2 alt
 *   moonData   moon2 '데이터를 같이 놓고 읽는다'               moon3 alt
 *   moonPush   moon2 '문구를 고쳐 달라고 요청한다'             moon3 alt
 *   jinAsk     jin1 '모른다고 하고 같이 찾는다'                jin2 alt
 *   jinHand    jin1 '담당 선배에게 데려간다'                   jin2 alt
 *   jinShare   jin2 '내 이름도 올려 책임진다'                  jin3 alt
 *   jinOwn     jin2 '진 이름으로 올리고 내가 검토한다'           jin3 alt
 * 선택지의 lean 은 safe 멈추고 확인, line 생산·일정, team 동료·조, learn 배우고 파고들기, self 내 몸·가족 순입니다. */
(function (root) {
  var isNode = typeof module !== 'undefined' && module.exports;
  function C(label, fx, out, extra) { var c = { label: label, fx: fx }; if (out) c.out = out; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  function days(list) { var r = []; list.forEach(function (d) { d.stages.forEach(function (st) { var x = {}; for (var k in d) x[k] = d[k]; delete x.stages; x.id = d.id + '_' + st; x.stage = st; r.push(x); }); }); return r; }
  function has(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function lacks(f) { return function (S) { return !(S.flags && S.flags[f]); }; }
  function both(a, b) { return function (S) { return !!(S.flags && S.flags[a] && S.flags[b]); }; }
  function isCs(S) { return S.job === 'cs'; }
  function notCs(S) { return S.job !== 'cs'; }
  function csAnd(f) { return function (S) { return S.job === 'cs' && !!(S.flags && S.flags[f]); }; }

  var M = {};

  M.WALLET = { name: '통장', unit: '만 원', perYear: function (S) { var t = [110, 120, 140, 160, 180, 200, 230, 250, 280]; return t[Math.max(0, Math.min(t.length - 1, S.si | 0))]; }, note: '월급에서 생활비를 빼고 남는 돈이 반기마다 들어옵니다.' };

  M.SHOP = [
    { id: 'plant', name: '책상 화분', price: 5, fromStage: 'y1', line: '모니터 옆에 작은 화분을 하나 놓았습니다.', eff: '한 달에 체력 +1', mod: { regen: 0.25 } },
    { id: 'mug', name: '큰 머그컵', price: 5, fromStage: 'y1', line: '식은 커피를 다시 데우지 않아도 됩니다.', eff: '기록 일에 드는 체력 10% 줄어듦', mod: { cost: { log: 0.9, hist: 0.9, rep: 0.9, srep: 0.9 } } },
    { id: 'kettle', name: '전기 주전자', price: 8, fromStage: 'y1', jobs: ['eq'], line: '당직 때 따뜻한 물을 바로 마실 수 있습니다.', eff: '당직 주 회복 +1', mod: { shiftRegen: { duty: 1 } } },
    { id: 'lamp', name: '책상 스탠드', price: 10, fromStage: 'y1', jobs: ['pe'], line: '데이터를 오래 볼 때 눈이 덜 아픕니다.', eff: '유연근무 주 회복 +1', mod: { shiftRegen: { flex: 1 } } },
    { id: 'fan', name: '선풍기', price: 8, fromStage: 'y1', jobs: ['op'], line: '오후조 근무를 마치고 집에 와 땀을 식힙니다.', eff: '오후조 주 회복 +1', mod: { shiftRegen: { eve: 1 } } },
    { id: 'blind', name: '암막 커튼', price: 12, fromStage: 'y1', jobs: ['op'], line: '야간 근무가 끝난 낮에도 방이 어두워 잠들기 쉽습니다.', eff: '야간조 주 회복 +1', mod: { shiftRegen: { night: 1 } } },
    { id: 'heater', name: '작은 난로', price: 12, fromStage: 'y2', jobs: ['eq', 'cs'], line: '겨울 새벽 호출을 기다리는 동안 발밑이 따뜻해집니다.', eff: '온콜·당직 주 회복 +1', mod: { shiftRegen: { oncall: 1, duty: 1 } } },
    { id: 'shoes', name: '편한 운동화', price: 15, fromStage: 'y2', line: '하루 종일 서 있어도 발이 덜 아픕니다.', eff: '서서 하는 일(로트·점검)에 드는 체력 10% 줄어듦', mod: { cost: { lot: 0.9, check: 0.9, pm: 0.9, cpm: 0.9, inst: 0.9 } } },
    { id: 'bag', name: '출장용 큰 가방', price: 20, fromStage: 'y2', jobs: ['cs'], line: '공구와 갈아입을 옷을 한 번에 넣을 수 있습니다.', eff: '출장 주 회복 +1', mod: { shiftRegen: { trip: 1 } } },
    { id: 'cushion', name: '허리 쿠션', price: 30, fromStage: 'y4', line: '의자에 쿠션을 대고 앉으니 허리가 덜 뻐근합니다.', eff: '한 달에 체력 +1', mod: { regen: 0.25 } },
    { id: 'bike', name: '출퇴근 자전거', price: 45, fromStage: 'y4', jobs: ['op', 'pe'], line: '집에서 회사까지 자전거로 다닙니다.', eff: '휴무·유연근무 주 회복 +1', mod: { shiftRegen: { rest: 1, flex: 1 } } },
    { id: 'coffee', name: '커피 메이커', price: 30, fromStage: 'y6', line: '아침 회의 전에 한 잔 내려 마십니다.', eff: '빨리 넘길 때 생기는 위험 10% 줄어듦', mod: { risk: 0.9 } },
    { id: 'mat', name: '운동 매트', price: 25, fromStage: 'y6', line: '집 바닥에 매트를 깔고 퇴근 뒤 스트레칭을 합니다.', eff: '해 첫 주 체력 +4', mod: { start: { hp: 4 } } },
    { id: 'frame', name: '사진 액자', price: 20, fromStage: 'y6', line: '책상 위에 가까운 사람들과 찍은 사진을 세워 두었습니다.', eff: '해 첫 주 신뢰 +3', mod: { start: { team: 3 } } },
    { id: 'shelf', name: '책장', price: 90, fromStage: 'y9', line: '장비 매뉴얼과 논문 출력물을 칸마다 정리해 꽂았습니다.', eff: '한 달에 체력 +2', mod: { regen: 0.5 } }
  ];

  M.PEOPLE = [
    { id: 'han', role: 'manager', name: '한 선배', line: '같은 파트 선배. 나보다 열다섯 살쯤 많고 라인 사정을 가장 잘 압니다. 내가 16년차쯤일 때 퇴직을 앞둡니다.' },
    { id: 'seo', role: 'peer', name: '서', line: '입사 동기. 나와 다른 직군으로 들어와 같은 건물에서 일합니다. 점심 때 가끔 같이 밥을 먹습니다.' },
    { id: 'moon', role: 'agency', name: '문 책임', line: '내가 장비 회사 CS 엔지니어이면 고객사 설비 엔지니어, 다른 직군이면 장비 회사 CS 엔지니어. 장비를 쓰는 쪽과 만든 쪽 사이를 오갑니다.' },
    { id: 'jin', role: 'learner', name: '진', line: '1~6년차에는 사내 교육에서 만난 실습생·신입. 9년차부터 내 후배로 같이 일합니다.' }
  ];

  M.ARCS = [
    /* 한 선배 */
    { id: 'han1', who: 'han', stage: 'y1', week: 2, tag: '선배', title: '작업 순서 메모', bubble: 'note',
      text: '한 선배가 자기가 써 온 작업 순서 메모를 건네며 한 달만 그대로 따라 해 보라고 합니다. 처음에는 일이 느려집니다.',
      choices: [
        C('메모대로 순서를 지킨다', { hp: -2, safe: 2, out: -1 }, null, { flag: 'hanFollow', lean: 'safe' }),
        C('내 방식으로 먼저 해 본다', { hp: -1, skill: 1, safe: -1 }, null, { rel: -1, flag: 'hanOwn', lean: 'learn' }),
        C('동기와 같이 보며 맞춘다', { hp: -1, team: 2, out: -1 }, null, { lean: 'team' })
      ] },
    { id: 'han2', who: 'han', stage: 'y6', week: 21, tag: '선배', title: '넘겨도 되는 값', bubble: 'sweat',
      text: '일정이 급한 주에 한 선배가 이 정도 값은 그냥 넘겨도 된다고 합니다. 내가 보기에는 한 번 더 확인할 값입니다.',
      alt: [
        { when: has('hanFollow'), text: '한 선배가 쓴 순서대로 일해 온 내게, 한 선배가 순서에 없는 이 값은 넘겨도 된다고 합니다. 내가 보기에는 확인할 값입니다.' },
        { when: has('hanOwn'), text: '내 방식으로 일해 온 걸 아는 한 선배가 이 정도 값은 넘겨도 된다고 합니다. 이번에는 내 판단으로 정해야 합니다.' }
      ],
      choices: [
        C('세우고 한 번 더 확인한다', { hp: -2, out: -2, safe: 3 }, null, { rel: 0, flag: 'hanStop', lean: 'safe' }),
        C('선배 말대로 넘긴다', { hp: 1, out: 2, safe: -3 }, null, { flag: 'hanPass', lean: 'line' }),
        C('확인 요청을 위에 올린다', { hp: -1, team: -1, safe: 1 }, null, { rel: -1, lean: 'team' }),
        C('순서 메모에 이 값을 넣는다', { hp: -2, skill: 1, team: 1, out: -1 }, null, { lean: 'learn', when: has('hanFollow') })
      ] },
    { id: 'han3', who: 'han', stage: 'y16', week: 13, tag: '퇴직', title: '선배 메모 정리', bubble: 'heart',
      text: '내년에 퇴직하는 한 선배가 자기 작업 메모를 우리 파트 문서로 남기고 싶다며 정리를 맡깁니다. 양이 많습니다.',
      alt: [
        { when: has('hanStop'), text: '예전에 라인을 세워 확인했던 일을 기억하는 한 선배가 퇴직 전에 작업 메모를 파트 문서로 남기려 하고, 정리를 맡깁니다.' },
        { when: has('hanPass'), text: '예전에 선배 말대로 넘긴 일을 아는 한 선배가 퇴직 전에 작업 메모를 파트 문서로 남기려 하고, 정리를 맡깁니다.' }
      ],
      choices: [
        C('기준과 까닭까지 정리한다', { hp: -4, safe: 2, skill: 1 }, null, { lean: 'learn' }),
        C('멈춰야 하는 값 목록을 만든다', { hp: -3, safe: 3, out: -1 }, null, { lean: 'safe', when: has('hanStop') }),
        C('넘긴 사례를 적고 기준을 고친다', { hp: -3, safe: 3, team: -1, out: -1 }, null, { lean: 'safe', when: has('hanPass') }),
        C('메모를 그대로 올리고 내 일로 돌아간다', { out: 2, safe: -2 }, null, { lean: 'line' }),
        C('파트원에게 나눠 쓰게 하고 한 선배에게 검토를 부탁한다', { hp: -1, team: 3, out: -1, skill: -1 }, null, { lean: 'team' })
      ] },
    /* 서 */
    { id: 'seo1', who: 'seo', stage: 'y2', week: 13, tag: '동기', title: '라인이 선 일', bubble: 'ask',
      text: '다른 직군으로 들어온 동기 서가 어제 라인이 선 일을 이야기합니다. 서는 원인이 내 쪽 작업 방식에 있는 것 같다고 합니다.',
      choices: [
        C('내 기록을 같이 펴 본다', { hp: -2, safe: 2, team: 1 }, null, { flag: 'seoCheck', lean: 'safe' }),
        C('서 쪽 기록도 보자고 한다', { hp: -1, skill: 1, team: -1 }, null, { rel: 0, lean: 'learn' }),
        C('오늘은 밥만 먹는다', { hp: 1, team: 1, safe: -1 }, null, { flag: 'seoSkip', lean: 'self' })
      ] },
    { id: 'seo2', who: 'seo', stage: 'y9', week: 23, tag: '동기', title: '같이 하는 개선 과제', bubble: 'ask',
      text: '다른 직군 파트에 있는 서가 두 직군이 같이 하는 개선 과제를 제안합니다. 회의가 늘어 내 일정이 빠듯해집니다.',
      alt: [
        { when: has('seoQuit'), text: '회사를 떠난 서가 연락해 옵니다. 새로 다니는 곳 이야기를 하며 한번 보자고 합니다. 만나려면 쉬는 날을 써야 합니다.' },
        { when: has('seoCheck'), text: '예전에 라인이 선 일을 같이 확인했던 서가 두 직군이 같이 하는 개선 과제를 제안합니다. 회의가 늘어 일정이 빠듯해집니다.' },
        { when: has('seoSkip'), text: '예전에 라인이 선 일을 두고 밥만 먹고 헤어졌던 서가 같이 하는 개선 과제를 제안합니다. 회의가 늘어 일정이 빠듯해집니다.' }
      ],
      choices: [
        C('과제에 같이 나선다', { hp: -3, team: 2, skill: 1 }, null, { flag: 'seoJoint', lean: 'learn', when: lacks('seoQuit') }),
        C('내 직군 일만 맡는다', { hp: -1, out: 1, team: -1 }, null, { rel: -1, lean: 'line', when: lacks('seoQuit') }),
        C('쉬는 날 만나 이야기 듣는다', { hp: -2, coin: -3, team: 1 }, null, { flag: 'seoMeet', lean: 'team', when: has('seoQuit') }),
        C('안부 연락만 한다', { hp: 1, team: -1 }, null, { lean: 'self', when: has('seoQuit') }),
        C('서의 새 회사 사람들과 하는 기술 세미나에 같이 간다', { hp: -3, skill: 2, coin: -2 }, null, { lean: 'learn', when: has('seoQuit') }),
        C('회사 협업 과제로 정식 등록해 달라고 위에 올린다', { hp: -2, imp: 1, out: -2 }, null, { lean: 'safe', when: lacks('seoQuit') })
      ] },
    { id: 'seo3', who: 'seo', stage: 'y20', week: 45, tag: '동기', title: '인원을 빌려 달라는 부탁', bubble: 'sweat',
      text: '서가 파트장이 되어 합동 회의에서 우리 파트 인원 한 명을 이번 분기만 빌려 달라고 합니다. 우리 파트도 빠듯합니다.',
      alt: [
        { when: both('seoQuit', 'seoMeet'), text: '예전에 쉬는 날 만나 이야기를 들었던 서가 연락해 옵니다. 새로 다니는 곳에서 우리 파트원 한 명을 만나 보고 싶다고 합니다.' },
        { when: has('seoQuit'), text: '회사를 떠난 서가 연락해 옵니다. 새로 다니는 곳에서 우리 파트원 한 명을 만나 보고 싶다고 합니다.' },
        { when: has('seoJoint'), text: '같이 개선 과제를 했던 서가 파트장이 되어 합동 회의에서 우리 파트 인원 한 명을 이번 분기만 빌려 달라고 합니다.' }
      ],
      choices: [
        C('한 명을 빌려준다', { hp: -1, team: 2, out: -2 }, null, { lean: 'team', when: lacks('seoQuit') }),
        C('우리 일정을 먼저 말한다', { out: 1, team: -2 }, null, { lean: 'line', when: lacks('seoQuit') }),
        C('파트원에게 전하고 만날지는 본인이 정하게 한다', { team: 2 }, [{ p: 0.4, fx: { out: -3 }, news: '파트원이 서가 있는 회사로 옮겼습니다.' }, { p: 0.6, fx: {} }], { lean: 'team', when: has('seoQuit') }),
        C('먼저 내가 서를 만나 본다', { hp: -2, safe: 1, coin: -2 }, null, { lean: 'safe', when: has('seoQuit') }),
        C('정중히 거절한다', { hp: 1, team: -1 }, null, { lean: 'self', when: has('seoQuit') }),
        C('보내는 대신 그쪽 일 하나를 받아 오는 조건을 단다', { hp: -3, team: 1, out: 1 }, null, { lean: 'learn', when: lacks('seoQuit') })
      ] },
    /* 문 책임: 내가 cs 이면 고객사 설비 엔지니어, 아니면 장비 회사 CS 엔지니어 */
    { id: 'moon1', who: 'moon', stage: 'y4', week: 4, tag: '고객·협력', title: '정기 점검 시간', bubble: 'ask',
      text: '장비 회사 CS 엔지니어 문 책임이 정기 점검 때 부품을 더 오래 살펴봐야 한다며 장비를 세워 두는 시간을 늘려 달라고 합니다.',
      alt: [
        { when: isCs, text: '고객사 설비 엔지니어 문 책임이 장비 정기 점검 시간을 줄여 달라고 합니다. 고객 라인을 오래 세워 둘 수 없다고 합니다.' }
      ],
      choices: [
        C('필요한 점검 시간을 지킨다', { safe: 2, out: -2, team: 1 }, null, { flag: 'moonKeep', lean: 'safe' }),
        C('필수 항목만 하고 줄인다', { hp: -1, out: 2, safe: -2 }, null, { rel: -1, flag: 'moonCut', lean: 'line' }),
        C('양쪽 일정을 다시 맞춰 본다', { hp: -2, team: 2, out: -1 }, null, { lean: 'team' })
      ] },
    { id: 'moon2', who: 'moon', stage: 'y12', week: 21, tag: '고객·협력', title: '서비스 리포트 문구', bubble: 'note',
      text: '장비가 선 뒤 장비 회사 CS 엔지니어 문 책임이 서비스 리포트에 사용 조건 탓이라고 쓰려 합니다. 내 쪽 데이터와 맞는지 봐야 합니다.',
      alt: [
        { when: csAnd('moonKeep'), text: '점검 시간을 지켜 준 일이 있는 고객사 설비 엔지니어 문 책임이 장비가 선 원인을 우리 장비 탓이라고 보고서에 쓰려 합니다.' },
        { when: csAnd('moonCut'), text: '점검 시간을 줄였던 일이 있는 고객사 설비 엔지니어 문 책임이 장비가 선 원인을 우리 장비 탓이라고 보고서에 쓰려 합니다.' },
        { when: isCs, text: '고객사 설비 엔지니어 문 책임이 장비가 선 원인을 우리 장비 탓이라고 보고서에 쓰려 합니다. 내 서비스 기록과 맞는지 봐야 합니다.' },
        { when: has('moonKeep'), text: '정기 점검 시간을 지켜 준 일을 아는 장비 회사 문 책임이 서비스 리포트에 사용 조건 탓이라고 쓰려 합니다. 데이터를 봐야 합니다.' },
        { when: has('moonCut'), text: '정기 점검 시간을 줄였던 일을 아는 장비 회사 문 책임이 서비스 리포트에 사용 조건 탓이라고 쓰려 합니다. 데이터를 봐야 합니다.' }
      ],
      choices: [
        C('데이터를 같이 놓고 읽는다', { hp: -2, safe: 2, team: 2 }, null, { flag: 'moonData', lean: 'safe' }),
        C('문구를 고쳐 달라고 요청한다', { hp: -1, out: 1, team: -2 }, null, { rel: -1, flag: 'moonPush', lean: 'line' }),
        C('합동 회의에 올려 윗선이 정하게 한다', { hp: 1, team: 1, out: -2 }, null, { lean: 'team' })
      ] },
    { id: 'moon3', who: 'moon', stage: 'y25', week: 13, tag: '고객·협력', title: '장비 사례집', bubble: 'star',
      text: '마지막 해입니다. 장비 회사 문 책임이 여러 해 같이 겪은 장비 사건을 사례집으로 묶자고 합니다. 안 풀린 일도 넣을지 정해야 합니다.',
      alt: [
        { when: has('moonData'), text: '데이터를 같이 읽었던 문 책임이 여러 해 겪은 장비 사건을 사례집으로 묶자고 합니다. 안 풀린 일도 넣을지 정해야 합니다.' },
        { when: has('moonPush'), text: '리포트 문구를 두고 다퉜던 문 책임이 여러 해 겪은 장비 사건을 사례집으로 묶자고 합니다. 안 풀린 일도 넣을지 정해야 합니다.' },
        { when: isCs, text: '마지막 해입니다. 고객사 설비 엔지니어 문 책임이 여러 해 같이 겪은 장비 사건을 사례집으로 묶자고 합니다. 안 풀린 일도 넣을지 정해야 합니다.' }
      ],
      choices: [
        C('안 풀린 일까지 넣는다', { hp: -3, safe: 3, out: -1 }, null, { lean: 'safe' }),
        C('정리가 끝난 사례만 넣는다', { hp: -1, out: 1, safe: -1 }, null, { lean: 'line' }),
        C('후배와 문 책임이 쓰게 한다', { hp: -1, team: 2, safe: -1 }, null, { lean: 'team' })
      ] },
    /* 진 */
    { id: 'jin1', who: 'jin', stage: 'y4', week: 45, tag: '실습생', title: '왜 이 값인가요', bubble: 'ask',
      text: '사내 교육에서 만난 실습생 진이 현장을 돌아보다가 이 값을 왜 이렇게 정하느냐고 묻습니다. 나도 잘 설명하지 못하는 부분입니다.',
      choices: [
        C('모른다고 하고 같이 찾는다', { hp: -2, skill: 1, out: -1 }, null, { flag: 'jinAsk', lean: 'learn' }),
        C('아는 대로 짧게 답한다', { hp: -1, team: 1, safe: -1 }, null, { lean: 'line' }),
        C('담당 선배에게 데려간다', { hp: -1, team: 2, out: -1 }, null, { flag: 'jinHand', lean: 'team' })
      ] },
    { id: 'jin2', who: 'jin', stage: 'y12', week: 2, tag: '후배', title: '진의 개선 제안서', bubble: 'note',
      text: '내 후배 진이 개선 제안서를 쓰고 내 이름도 같이 올려 달라고 합니다. 올리면 결과가 나쁠 때 내 책임도 됩니다.',
      alt: [
        { when: has('jinAsk'), text: '실습생 때 질문이 많던 진이 개선 제안서를 쓰고 내 이름도 같이 올려 달라고 합니다. 결과가 나쁘면 내 책임도 됩니다.' },
        { when: has('jinHand'), text: '실습생 때 담당 선배에게 데려갔던 진이 개선 제안서를 쓰고 내 이름도 같이 올려 달라고 합니다. 결과가 나쁘면 내 책임도 됩니다.' }
      ],
      choices: [
        C('내 이름도 올려 책임진다', { hp: -2, team: 2, safe: 1 }, null, { flag: 'jinShare', lean: 'team' }),
        C('진 이름으로 올리고 내가 검토한다', { hp: -1, skill: 1, team: -1 }, null, { flag: 'jinOwn', lean: 'learn' }),
        C('파트장 검토를 먼저 받는다', { hp: -1, out: -1, safe: 1 }, null, { lean: 'safe' })
      ] },
    { id: 'jin3', who: 'jin', stage: 'y20', week: 21, tag: '후배', title: '다른 팀 자리', bubble: 'heart',
      text: '진이 다른 팀 자리를 알아봤다며 내 의견을 묻습니다. 진이 가면 우리 파트에 빈자리가 생깁니다.',
      alt: [
        { when: has('jinShare'), text: '내 이름까지 올려 제안서를 냈던 진이 다른 팀 자리를 알아봤다며 의견을 묻습니다. 진이 가면 우리 파트에 빈자리가 생깁니다.' },
        { when: has('jinOwn'), text: '자기 이름으로 제안서를 냈던 진이 다른 팀 자리를 알아봤다며 의견을 묻습니다. 진이 가면 우리 파트에 빈자리가 생깁니다.' }
      ],
      choices: [
        C('가 보라고 추천서를 쓴다', { hp: -1, team: 2, out: -2 }, null, { lean: 'team' }),
        C('남아 달라고 말한다', { hp: -1, out: 2, team: -2 }, null, { rel: 0, lean: 'line' }),
        C('인수인계 계획을 같이 짠다', { hp: -2, team: 1, safe: 1 }, null, { lean: 'safe' })
      ] }
  ];

  M.WEEKEND = {
    weeks: [27], head: '이번 쉬는 날',
    opts: [
      { id: 'sleep', name: '집에서 푹 자기', icon: 'rest', track: 'rest', fx: { hp: 8 }, bubble: 'sleepy',
        lines: ['알람을 끄고 점심때까지 잤습니다.', '회사 메신저를 열지 않고 하루를 보냈습니다.', '낮잠을 두 번 자고 저녁에 일어났습니다.'] },
      { id: 'walk', name: '산책과 목욕탕', icon: 'sun', track: 'hobby', fx: { hp: 4 }, bubble: 'music',
        lines: ['동네 목욕탕에서 뜨거운 물에 오래 있었습니다.', '강가를 따라 한 시간쯤 걸었습니다.', '평상복을 입고 걸으니 회사 일이 생각나지 않았습니다.'] },
      { id: 'study', name: '자격·학위 공부', icon: 'cap', track: 'learn', fx: { skill: 1, hp: -3 }, bubble: 'idea',
        lines: ['반도체 공정 교재 한 장을 읽고 메모했습니다.', '지난 시험 문제를 다시 풀어 보았습니다.', '졸다가 책을 덮고 한 단원만 읽기로 했습니다.'] },
      { id: 'call', name: '가족·친구와 저녁', icon: 'heart', track: 'people', fx: { hp: 1, team: 1, coin: -3 }, bubble: 'heart',
        lines: ['저녁을 먹다가 요즘도 그렇게 바쁘냐는 말을 들었습니다.', '친구가 회사 이야기를 물어서 한참 대답했습니다.', '식당에서 나오니 해가 이미 져 있었습니다.'] },
      { id: 'sport', name: '사내 동호회 운동', icon: 'team', track: 'people', fx: { team: 2, hp: -3 }, bubble: 'laugh',
        lines: ['사내 풋살 동호회에서 두 경기를 뛰었습니다.', '직군이 다른 사람들과 같은 팀이 되어 공을 돌렸습니다.', '다음 날 종아리가 뭉쳐서 계단이 힘들었습니다.'] },
      { id: 'book', name: '소설 한 권', icon: 'star', track: 'hobby', fx: { hp: 3, coin: -1 }, bubble: 'star',
        lines: ['소설 한 권을 들고 침대에 누웠습니다.', '중간쯤에서 책갈피를 꽂고 낮잠을 잤습니다.', '마지막 장을 덮은 뒤에야 저녁을 먹었습니다.'] }
    ]
  };

  M.HOBBY_END = {
    hobby: '쉬는 날에는 소설을 읽거나 강가를 걸으며 지냈습니다.',
    people: '가족·친구를 만나고 사내 동호회에 나가면서 다른 직군 사람들과 얼굴을 익혔습니다.',
    learn: '쉬는 날에는 공정 교재와 자격 시험 문제집을 풀며 공부했습니다.',
    rest: '쉬는 날에는 푹 자는 날을 지켰습니다.'
  };

  M.DAYS = [].concat(
    days([
      { id: 'award', stages: ['y6', 'y16'], week: 17, name: '개선 사례 발표회', dress: 'suit',
        photo: '발표 자료를 들고 단상 옆에 선 모습', news: '발표회가 끝났습니다. 개선 사례가 사내 게시판에 올라갔습니다.',
        steps: [
          { text: '개선 사례 발표회 날입니다. 발표 순서를 기다립니다.',
            texts: {
              y6: '처음으로 내가 한 개선 사례를 5분 동안 발표합니다.',
              y16: '우리 파트원이 만든 사례를 내가 대신 소개합니다.'
            },
            choices: [C('자료를 마지막까지 고친다', { hp: -2, safe: 1, out: -1 }), C('발표를 파트원에게 맡긴다', { hp: 1, team: 2, out: -1 }), C('준비한 대로 발표한다', { hp: -1, out: 1 })] },
          { text: '질문 시간입니다. 청중이 개선 효과의 근거를 묻습니다.',
            texts: {
              y6: '효과를 어떻게 확인했느냐는 질문이 나옵니다. 확인 기간이 짧습니다.',
              y16: '다른 라인에도 쓸 수 있느냐는 질문입니다. 아직 해 본 적이 없습니다.'
            },
            choices: [C('확인 기간이 짧다고 말한다', { safe: 2, out: -1 }), C('효과가 분명하다고 답한다', { out: 2, safe: -1 }), C('자료를 모아 나중에 보낸다', { hp: -2, skill: 1, team: 1 })] }
        ] },
      { id: 'sports', stages: ['y4', 'y20'], week: 35, name: '체육대회', dress: 'pt',
        photo: '부서 체육복을 입고 서 있는 모습', news: '체육대회가 끝났습니다. 부서별 점수판에 우리 부서 이름이 올랐습니다.',
        steps: [
          { text: '체육대회 날입니다. 부서별 줄다리기에 나갈 사람을 정합니다.',
            texts: {
              y4: '체육대회 날입니다. 줄다리기에 나갈 사람을 정하는데 선배들이 키가 큰 나를 부릅니다. 어젯밤 늦게까지 일했습니다.',
              y20: '체육대회 날입니다. 우리 부서 선수를 정하는 자리에서 팀원 몇 명이 나서기를 꺼립니다.'
            },
            choices: [C('줄다리기에 나간다', { hp: -3, team: 2 }), C('심판을 맡는다', { hp: 1, team: -1 }), C('응원석에서 간식을 챙긴다', { hp: 0, team: 1, coin: -2 })] },
          { text: '점심 뒤 이어달리기 주자가 한 명 비었습니다.',
            texts: {
              y4: '점심 뒤 이어달리기 마지막 주자가 한 명 비었다고 합니다. 선배들이 내 쪽을 봅니다.',
              y20: '점심 뒤 이어달리기에 처음 나온 신입이 많이 긴장하고 있습니다. 주자 순서를 바꿀 수 있습니다.'
            },
            choices: [C('내가 마지막을 달린다', { hp: -3, team: 2 }), C('다른 사람을 추천한다', { hp: 1, team: -1 }), C('같이 달리고 끝나면 음료를 산다', { hp: -2, team: 2, coin: -3 })] }
        ] },
      { id: 'safety', stages: ['y2', 'y12'], week: 9, name: '안전의 날', dress: 'vest',
        photo: '안전 조끼를 입고 훈련 줄에 선 모습', news: '안전의 날 훈련이 끝났습니다. 훈련 기록에 이름이 적혔습니다.',
        steps: [
          { text: '안전의 날입니다. 비상 대피 훈련을 합니다.',
            texts: {
              y2: '비상 대피 훈련입니다. 방진복을 입은 채 출구까지 걸어갑니다.',
              y12: '파트 대피 훈련에서 인원 점검을 내가 맡습니다.'
            },
            choices: [C('절차대로 천천히 걷는다', { safe: 2, out: -1 }), C('출구까지 서둘러 간다', { hp: -1, out: 1, safe: -1 }), C('뒤처진 사람을 챙긴다', { hp: -2, team: 2 })] },
          { text: '훈련이 끝나고 안전 담당자가 질문을 합니다.',
            texts: {
              y2: '장비 알람이 울릴 때 할 일을 묻습니다. 헷갈리는 항목이 있습니다.',
              y12: '올해 바뀐 비상 정지 절차를 묻습니다. 한 항목이 헷갈립니다.'
            },
            choices: [C('헷갈린다고 말하고 묻는다', { skill: 1, team: -1 }), C('아는 대로 답한다', { out: 1, safe: -1 }), C('선배에게 대신 답하게 한다', { hp: 1, safe: -1 })] }
        ] }
    ])
  );

  M.PHOTO_TEXT = { first: '처음으로 올해 목표를 이룬 날', deco: '{name}{을} 들인 날' };

  root.SEMI_MORE = M;
  if (isNode) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
