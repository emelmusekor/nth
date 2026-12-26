/* 첫 소대 · 통장·물건·사람·주말·행사 날. 문구와 숫자는 이 파일에서 고칩니다. 전역 OFFICER_MORE.
 * 주 번호는 pack.js 와 같은 0부터 센 주(3월 첫 주 = 0). 한 해 48주, 쉬는 달은 2월(44~47). 22·23주는 연합연습 주간이라 피했습니다.
 * role 은 장면 속 자리 키: manager(윤 대위·중령·대령), peer(김 중위), agency(정 중사·상사·원사), learner(박 이병·상병·소위).
 * 부대·사람 이름은 모두 지어낸 것입니다.
 *
 * 깃발 표: 선택지에서 세우고(세우는 곳), 같은 사람의 다음 이야기가 cond 로 두 갈래로 갈라지며 읽습니다(읽는 곳).
 * 읽는 이야기는 같은 stage·week 에 cond 가 서로 반대인 두 판본(x = 깃발 있음, n = 깃발 없음)으로 둡니다.
 *   깃발          세우는 곳(선택지)                         읽는 곳
 *   yoonPlan      yoon1 '윤 대위 말대로 고친다'            yoon2x / yoon2n
 *   yoonHonest    yoon2x·yoon2n '인원부터 세어 새로 짠다'   yoon3x / yoon3n
 *   kimLent       kim1 '병사 둘을 보낸다', '한 명 보내고 같이 간다'   kim2x / kim2n
 *   kimOwes       kim2x·kim2n '하사 둘을 보낸다', '한 명만 보내고 조건을 단다'   kim3x / kim3n
 *   jungSchool    jung1 '서명하고 대신 맡는다', '서명하고 시기만 늦춘다'   jung2x / jung2n
 *   jungTable     jung2x·jung2n 순번표를 받아들이거나 같이 만드는 선택지   jung3x / jung3n
 *   parkCoach     park1 '그 병사 훈련을 따로 짠다'          park2x / park2n
 *   parkTalk      park2x '행사에 가서 말한다', park2n '말할 수 있는 것만 답한다'   park3x / park3n
 * 안전(safe)을 fx 에 쓴 선택지에는 모두 rel 을 적었습니다. */
(function (root) {
  var isNode = typeof module !== 'undefined' && module.exports;
  function O(p, fx, news, extra) { var o = { p: p, fx: fx, news: news }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
  function C(label, fx, out, extra) { var c = { label: label, fx: fx }; if (out) c.out = out; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  function days(list) { var r = []; list.forEach(function (d) { d.stages.forEach(function (st) { var x = {}; for (var k in d) x[k] = d[k]; delete x.stages; x.id = d.id + '_' + st; x.stage = st; r.push(x); }); }); return r; }
  function has(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function lacks(f) { return function (S) { return !(S.flags && S.flags[f]); }; }

  var M = {};

  M.WALLET = { name: '통장', unit: '만 원', perYear: function (S) { var t = [120, 130, 140, 170, 180, 220, 240, 270, 300]; return t[Math.max(0, Math.min(t.length - 1, S.si | 0))]; }, note: '봉급에서 생활비를 빼고 남는 돈이 반기마다 들어옵니다.' };

  M.SHOP = [
    { id: 'plant', name: '책상 화분', price: 5, fromStage: 'y1', line: '행정반 책상 모서리에 초록색 화분을 하나 놓았습니다.', eff: '7주에 체력 +1', mod: { regen: 0.15 } },
    { id: 'mug', name: '큰 머그컵', price: 5, fromStage: 'y1', line: '보고서를 쓰는 동안 차가 오래 식지 않습니다.', eff: '행정·보고에 드는 체력 8% 줄어듦', mod: { cost: { paper: 0.92 } } },
    { id: 'kettle', name: '전기 주전자', price: 8, fromStage: 'y1', line: '면담하러 온 병사에게 따뜻한 차를 바로 내줄 수 있습니다.', eff: '면담에 드는 체력 10% 줄어듦', mod: { cost: { talk: 0.9 } } },
    { id: 'lamp', name: '책상 스탠드', price: 10, fromStage: 'y1', line: '밤에 보고서를 볼 때 눈이 덜 아픕니다.', eff: '행정·보고 마감 +1주', mod: { dueTask: { paper: 1 } } },
    { id: 'fan', name: '선풍기', price: 8, fromStage: 'y1', line: '여름 작업 뒤 땀을 식히는 용도로 행정반에 두었습니다.', eff: '작업·시설에 드는 체력 8% 줄어듦', mod: { cost: { work: 0.92 } } },
    { id: 'heater', name: '작은 난로', price: 12, fromStage: 'y2', line: '겨울 당직실 발밑이 따뜻해집니다.', eff: '당직에 드는 체력 10% 줄어듦', mod: { cost: { duty: 0.9 } } },
    { id: 'boots', name: '새 전투화', price: 15, fromStage: 'y2', line: '밑창이 새것이라 훈련장에서 덜 미끄러집니다.', eff: '교육훈련에 드는 체력 10% 줄어듦', mod: { cost: { drill: 0.9 } } },
    { id: 'chair', name: '허리 받치는 의자', price: 40, fromStage: 'y3', line: '보고서를 세 시간 써도 허리가 버팁니다.', eff: '5주에 체력 +1', mod: { regen: 0.2 } },
    { id: 'bike', name: '출퇴근 자전거', price: 50, fromStage: 'y3', line: '관사에서 부대까지 자전거로 다닙니다.', eff: '집안일 10% 덜 생김', mod: { rate: { family: 0.9 } } },
    { id: 'coffee', name: '커피 메이커', price: 30, fromStage: 'y5', line: '야간 순찰 뒤 아침에도 정신이 듭니다.', eff: '빨리 넘길 때 생기는 위험 10% 줄어듦', mod: { risk: 0.9 } },
    { id: 'mat', name: '운동 매트와 덤벨', price: 25, fromStage: 'y5', line: '숙소 바닥에 매트를 깔고 퇴근 뒤 운동을 합니다.', eff: '해 첫 주 체력 +4', mod: { start: { hp: 4 } } },
    { id: 'frame', name: '가족 사진 액자', price: 20, fromStage: 'y5', line: '책상 위에 가족 사진을 세워 두었습니다.', eff: '해 첫 주 가족 +3', mod: { start: { fam: 3 } } },
    { id: 'shelf', name: '책장', price: 90, fromStage: 'y7', line: '교범과 훈련 기록을 칸마다 정리해 꽂았습니다.', eff: '교육훈련 마감 +1주', mod: { dueTask: { drill: 1 } } }
  ];

  M.PEOPLE = [
    { id: 'yoon', role: 'manager', name: '{p:manager} 선배', line: '청솔대대 3중대장 {p:manager} 대위. 훈련 계획서를 꼼꼼히 읽습니다. 이후 {p:manager} 소령, {p:manager} 중령, {p:manager} 대령으로 자리를 옮깁니다.' },
    { id: 'kim', role: 'peer', name: '{p:mate} 동기', line: '임관 동기. 같은 대대 다른 중대에 있고 일손이 모자랄 때 서로 전화합니다.' },
    { id: 'jung', role: 'agency', name: '{p:senior} 부사관', line: '첫 부소대장 {p:senior} 중사. 8년차 부사관이고 소대 사정을 가장 잘 압니다. 이후 {p:senior} 상사 행정보급관, {p:senior} 원사가 됩니다.' },
    { id: 'park', role: 'learner', name: '{p:student} 이병', line: '1년차에 전입한 병사. 이후 {p:student} 상병 분대장, 대학생, 신임 {p:student} 소위가 됩니다.' }
  ];

  M.ARCS = [
    /* 윤 대위 */
    { id: 'yoon1', who: 'yoon', stage: 'y1', week: 10, tag: '중대장', title: '첫 계획서', bubble: 'ask',
      text: '{p:manager} 대위가 내 첫 분기 교육 계획서를 읽고, 야간 사격 준비가 이틀에 몰려 있다고 합니다. 고치려면 이번 주 안에 다시 내야 합니다.',
      choices: [
        C('{p:manager} 대위 말대로 고친다', { hp: -4, eval: 2, skill: 0.6 }, null, { flag: 'yoonPlan' }),
        C('이유를 달아 그대로 낸다', { hp: -1, eval: -1, trust: 1, skill: 1 }, null, { rel: 0 }),
        C('부소대장과 같이 고친다', { hp: -2, trust: 2 })
      ] },
    { id: 'yoon2x', who: 'yoon', stage: 'y10', week: 14, tag: '작전과장', title: '훈련 계획 초안', bubble: 'note', cond: has('yoonPlan'),
      text: '{p:manager} 소령이 훈련 계획 초안을 맡기며, 소대장 때 계획서를 고쳐 냈던 것을 기억한다고 합니다. 실제 인원은 계획표보다 적습니다.',
      choices: [
        C('인원부터 세어 새로 짠다', { hp: -5, eval: 3, safe: 4 }, null, { flag: 'yoonHonest', rel: 1 }),
        C('지난 계획에서 줄인다', { hp: -2, eval: 1, safe: -3 }, null, { rel: -1 }),
        C('실무자들과 나눠 짠다', { hp: -3, trust: 3, eval: -1 })
      ] },
    { id: 'yoon2n', who: 'yoon', stage: 'y10', week: 14, tag: '작전과장', title: '훈련 계획 초안', bubble: 'note', cond: lacks('yoonPlan'),
      text: '{p:manager} 소령이 훈련 계획 초안을 맡기며, 계획표 숫자와 실제 인원을 직접 맞춰 보라고 합니다. 실제 인원은 계획표보다 적습니다.',
      choices: [
        C('인원부터 세어 새로 짠다', { hp: -7, eval: 2, safe: 4 }, null, { flag: 'yoonHonest', rel: 1 }),
        C('지난 계획에서 줄인다', { hp: -2, eval: -1, safe: -4 }, null, { rel: -1 }),
        C('실무자들과 나눠 짠다', { hp: -4, trust: 3, eval: -2 })
      ] },
    { id: 'yoon3x', who: 'yoon', stage: 'y20', week: 20, tag: '여단 참모', title: '진급 추천 순서', bubble: 'ask', cond: has('yoonHonest'),
      alt: [{ when: function (S) { return S.rank !== 'ltc'; }, text: '{p:manager} 대령이 여단 대위 둘의 진급 추천 순서를 내게 먼저 묻습니다. 예전에 실제 인원대로 계획을 냈던 일을 말합니다.' }],
      alt: [{ when: function (S) { return S.rank !== 'ltc'; }, text: '{p:manager} 대령이 여단 대위 둘의 진급 추천 순서를 내게 먼저 묻습니다. 예전에 실제 인원대로 계획을 냈던 일을 말합니다.' }],
      text: '여단 참모 {p:manager} 대령이 대대 대위 둘의 진급 추천 순서를 내게 먼저 묻습니다. 예전에 실제 인원대로 계획을 냈던 일을 말합니다.',
      choices: [
        C('현장 근무 대위를 올린다', { trust: 3, eval: -1 }),
        C('문서가 좋은 대위를 올린다', { eval: 3, trust: -3 }),
        C('두 사람 근거를 적어 올린다', { hp: -4, eval: 1, trust: 1 })
      ] },
    { id: 'yoon3n', who: 'yoon', stage: 'y20', week: 20, tag: '여단 참모', title: '진급 추천 순서', bubble: 'ask', cond: lacks('yoonHonest'),
      alt: [{ when: function (S) { return S.rank !== 'ltc'; }, text: '{p:manager} 대령이 여단 대위 둘의 진급 추천 순서를 정하라며, 추천 근거를 숫자와 서류로 먼저 내라고 합니다.' }],
      alt: [{ when: function (S) { return S.rank !== 'ltc'; }, text: '{p:manager} 대령이 여단 대위 둘의 진급 추천 순서를 정하라며, 추천 근거를 숫자와 서류로 먼저 내라고 합니다.' }],
      text: '여단 참모 {p:manager} 대령이 대대 대위 둘의 진급 추천 순서를 정하라며, 추천 근거를 숫자와 서류로 먼저 내라고 합니다.',
      choices: [
        C('현장 근무 대위를 올린다', { trust: 3, eval: -3 }),
        C('문서가 좋은 대위를 올린다', { eval: 2, trust: -3 }),
        C('두 사람 근거를 적어 올린다', { hp: -6, eval: 1, trust: 1 })
      ] },
    /* 김 중위 */
    { id: 'kim1', who: 'kim', stage: 'y1', week: 26, tag: '동기', title: '빌려 달라는 부탁', bubble: 'ask',
      text: '같은 대대 1중대 {p:mate} 소위가 사격장 정비 일손이 모자라다며 우리 소대 병사 두 명을 하루 빌릴 수 있느냐고 묻습니다.',
      choices: [
        C('병사 둘을 보낸다', { eval: 2, trust: -2, safe: -2 }, null, { flag: 'kimLent', rel: 1 }),
        C('한 명 보내고 같이 간다', { hp: -3, trust: 1, eval: 1 }, null, { flag: 'kimLent' }),
        C('소대 일정을 이유로 거절한다', { eval: -1, trust: 2 }, null, { rel: -1 })
      ] },
    { id: 'kim2x', who: 'kim', stage: 'y5', week: 19, tag: '동기', title: '중대장끼리', bubble: 'sweat', cond: has('kimLent'),
      text: '중대장이 된 {p:mate} 대위가 이번 달 근무표를 못 채웠다며 하사 둘을 2주만 보내 달라고 합니다. 소위 때 도와줬던 일을 먼저 꺼냅니다.',
      choices: [
        C('하사 둘을 보낸다', { trust: -3, eval: 2, safe: -3 }, null, { flag: 'kimOwes', rel: 1 }),
        C('한 명만 보내고 조건을 단다', { hp: -2, eval: 1, trust: -1 }, null, { rel: 0, flag: 'kimOwes' }),
        C('우리 중대 일정을 말한다', { hp: 1, eval: -1, trust: 2 }, null, { rel: -1 })
      ] },
    { id: 'kim2n', who: 'kim', stage: 'y5', week: 19, tag: '동기', title: '중대장끼리', bubble: 'sweat', cond: lacks('kimLent'),
      text: '중대장이 된 {p:mate} 대위가 이번 달 근무표를 못 채웠다며 하사 둘을 2주만 보내 달라고 합니다. 같은 대대라 거절하기도 어렵습니다.',
      choices: [
        C('하사 둘을 보낸다', { trust: -4, eval: 2, safe: -4 }, null, { flag: 'kimOwes', rel: 1 }),
        C('한 명만 보내고 조건을 단다', { hp: -3, eval: 1, trust: -1 }, null, { rel: 0, flag: 'kimOwes' }),
        C('우리 중대 일정을 말한다', { eval: -2, trust: 2 }, null, { rel: -1 })
      ] },
    { id: 'kim3x', who: 'kim', stage: 'y12', week: 16, tag: '동기', title: '하나뿐인 자리', bubble: 'ask', cond: has('kimOwes'),
      text: '동기 {p:mate} 소령이 상급 부대 과제팀 자리가 하나뿐이라며 양보를 청합니다. 예전에 하사를 보내 준 일을 말합니다.',
      choices: [
        C('양보한다', { trust: 2, eval: -3, fam: 2 }, null, { rel: 1 }),
        C('둘 다 지원한다', { eval: 2, hp: -3, trust: -2 }, null, { rel: 0 }),
        C('먼저 지원서를 낸다', { eval: 4, trust: -3 }, null, { rel: -1 })
      ] },
    { id: 'kim3n', who: 'kim', stage: 'y12', week: 16, tag: '동기', title: '하나뿐인 자리', bubble: 'ask', cond: lacks('kimOwes'),
      text: '동기 {p:mate} 소령이 상급 부대 과제팀 자리가 하나뿐이라며 내가 지원할 생각인지 먼저 묻습니다.',
      choices: [
        C('양보한다', { trust: 2, eval: -4, fam: 2 }, null, { rel: 1 }),
        C('둘 다 지원한다', { eval: 2, hp: -4, trust: -2 }, null, { rel: 0 }),
        C('먼저 지원서를 낸다', { eval: 4, trust: -4 }, null, { rel: -1 })
      ] },
    /* 정 중사 */
    { id: 'jung1', who: 'jung', stage: 'y3', week: 8, tag: '부사관', title: '입교 신청서', bubble: 'ask',
      text: '{p:senior} 중사가 부사관 전문 교육 입교 신청서에 확인 서명을 부탁합니다. 6주 동안 중대 빈자리가 생기고 중대 평가는 한 달 뒤입니다.',
      choices: [
        C('서명하고 대신 맡는다', { hp: -5, trust: 3, safe: 2 }, null, { flag: 'jungSchool', rel: 1 }),
        C('서명하고 시기만 늦춘다', { eval: 1, trust: -1, safe: 1 }, null, { rel: 0, flag: 'jungSchool' }),
        C('이번에는 보류한다', { eval: 3, trust: -4 })
      ] },
    { id: 'jung2x', who: 'jung', stage: 'y7', week: 18, tag: '행정보급관', title: '당직 순번표', bubble: 'note', cond: has('jungSchool'),
      text: '교육을 다녀온 {p:senior} 상사가 간부 당직이 한 사람에게 쏠린다며 순번표를 새로 만들어 왔습니다. 병사 휴가가 몰리는 달마다 쓰자고 합니다.',
      choices: [
        C('순번표를 받아들인다', { hp: -4, trust: 3, safe: 3 }, null, { flag: 'jungTable', rel: 1 }),
        C('일부만 고쳐 적용한다', { hp: -3, eval: 1, trust: 2 }),
        C('지금 방식을 유지한다', { eval: 1, trust: -3, safe: -3 }, null, { rel: -1 })
      ] },
    { id: 'jung2n', who: 'jung', stage: 'y7', week: 18, tag: '행정보급관', title: '당직 순번표', bubble: 'note', cond: lacks('jungSchool'),
      text: '{p:senior} 상사가 간부 당직이 한 사람에게 쏠린다며 순번표를 새로 짜자고 합니다. 병사 휴가가 몰리는 달마다 쓰자고 하는데 표는 아직 없습니다.',
      choices: [
        C('같이 순번표를 만든다', { hp: -5, trust: 3, safe: 3 }, null, { flag: 'jungTable', rel: 1 }),
        C('일부만 고쳐 적용한다', { hp: -3, eval: 1, trust: 1 }),
        C('지금 방식을 유지한다', { eval: 1, trust: -4, safe: -3 }, null, { rel: -1 })
      ] },
    { id: 'jung3x', who: 'jung', stage: 'y12', week: 34, tag: '원사', title: '후임에게 넘기는 표', bubble: 'heart', cond: has('jungTable'),
      text: '전역을 준비하는 {p:senior} 원사가 순번표를 후임 상사에게 넘기고 싶다며 설명 자리를 부탁합니다. 표는 정리되어 있습니다.',
      choices: [
        C('설명 자리를 만든다', { hp: -3, trust: 3, eval: 1 }),
        C('후임에게 서류만 보낸다', { hp: 1, trust: -1, safe: -1, eval: 1 }, null, { rel: -1 }),
        C('부대 전체 표로 넓힌다', { hp: -6, eval: 3, trust: 1 })
      ] },
    { id: 'jung3n', who: 'jung', stage: 'y12', week: 34, tag: '원사', title: '후임에게 넘기는 표', bubble: 'heart', cond: lacks('jungTable'),
      text: '전역을 준비하는 {p:senior} 원사가 후임 상사 교육에 쓸 시간을 내 달라고 합니다. 중대 순번표를 처음부터 같이 만들어야 합니다.',
      choices: [
        C('같이 표를 만든다', { hp: -5, trust: 3, eval: 1 }),
        C('후임에게 서류만 보낸다', { hp: 1, trust: -3, safe: -3 }, null, { rel: -1 }),
        C('부대 전체 표로 넓힌다', { hp: -8, eval: 3, trust: 1 })
      ] },
    /* 박 이병 */
    { id: 'park1', who: 'park', stage: 'y2', week: 34, tag: '분대장', title: '뒤처지는 분대원', bubble: 'ask',
      text: '분대장 {p:student} 상병이 분대원 한 명이 체력 검정에서 계속 뒤처진다고 말합니다. 소대 평가는 다음 달이고 그 병사는 말수가 줄었습니다.',
      choices: [
        C('그 병사 훈련을 따로 짠다', { hp: -4, trust: 3, skill: 0.5 }, null, { flag: 'parkCoach' }),
        C('{p:student} 상병에게 방법을 맡긴다', { hp: -1, trust: 1, eval: -1 }),
        C('평가 점수를 먼저 본다', { eval: 2, trust: -2 })
      ] },
    { id: 'park2x', who: 'park', stage: 'y5', week: 38, tag: '전역 뒤', title: '찾아온 대학생', bubble: 'heart', cond: has('parkCoach'),
      text: '대학생이 된 {p:student} 씨가 부대에 찾아와, 같은 분대원이 따로 훈련을 받은 덕에 학교 운동부에 들었다는 소식을 전합니다. 진로 행사에서 군 이야기를 해 달라고 합니다.',
      choices: [
        C('행사에 가서 말한다', { hp: -4, trust: 2, fam: -2 }, null, { flag: 'parkTalk' }),
        C('부대 소개 자료를 보낸다', { hp: -1, eval: 1 }),
        C('안부만 전한다', { hp: 1, trust: -1 })
      ] },
    { id: 'park2n', who: 'park', stage: 'y5', week: 38, tag: '전역 뒤', title: '찾아온 대학생', bubble: 'heart', cond: lacks('parkCoach'),
      text: '대학생이 된 {p:student} 씨가 학교 과제로 군 생활 인터뷰를 하고 싶다며 연락했습니다. 질문 목록에 부대 사정을 묻는 항목이 섞여 있습니다.',
      choices: [
        C('말할 수 있는 것만 답한다', { hp: -3, trust: 2, eval: 1 }, null, { flag: 'parkTalk' }),
        C('서면 질문에만 답한다', { hp: -1, trust: -1, eval: 1 }, null, { rel: 0 }),
        C('다른 사람을 소개한다', { hp: 1, trust: -2 })
      ] },
    { id: 'park3x', who: 'park', stage: 'y10', week: 12, tag: '소대장', title: '전입 온 소위', bubble: 'star', cond: has('parkTalk'),
      photo: '{p:student} 소위와 부대 정문에서',
      alt: [{ when: function (S) { return S.path === 'staff'; }, text: '대학을 마친 {p:student} 소위가 임관해 사령부로 인사하러 왔습니다. 학교 행사에서 만난 일을 꺼내며 소대 훈련 계획을 보여 줍니다.' },
        { when: function (S) { return !S.flags.parkCoach; }, text: '대학을 마친 {p:student} 소위가 내 대대 2중대 소대장으로 전입했습니다. 학교 과제 인터뷰에 답해 준 일을 꺼내며 첫 면담에서 훈련 계획을 보여 줍니다.' }],
      text: '대학을 마친 {p:student} 소위가 내 대대 2중대 소대장으로 전입했습니다. 학교 행사에서 만난 일을 꺼내며 첫 면담에서 훈련 계획을 보여 줍니다.',
      choices: [
        C('계획을 같이 고쳐 본다', { hp: -4, trust: 3, skill: 0.5 }),
        C('중대장에게 맡긴다', { hp: 1, trust: -1, eval: 1 }),
        C('내 방식을 알려 준다', { hp: -1, eval: 2, trust: -2 })
      ] },
    { id: 'park3n', who: 'park', stage: 'y10', week: 12, tag: '소대장', title: '전입 온 소위', bubble: 'star', cond: lacks('parkTalk'),
      photo: '{p:student} 소위와 부대 정문에서',
      alt: [{ when: function (S) { return S.path === 'staff'; }, text: '{p:student} 소위가 임관해 사령부로 인사하러 왔습니다. 이병 때 같은 소대에 있었다며 소대 훈련 계획서를 검토해 달라고 합니다.' }],
      text: '{p:student} 소위가 내 대대 2중대 소대장으로 전입했습니다. 이병 때 같은 소대에 있었다며 첫 면담에서 훈련 계획서를 검토해 달라고 합니다.',
      choices: [
        C('계획을 같이 고쳐 본다', { hp: -5, trust: 3, skill: 0.5 }),
        C('중대장에게 맡긴다', { hp: 1, trust: -2, eval: 1 }),
        C('내 방식을 알려 준다', { hp: -1, eval: 2, trust: -3 })
      ] }
  ];

  M.WEEKEND = {
    weeks: [30], head: '이번 주말',
    opts: [
      { id: 'sleep', name: '숙소에서 푹 자기', icon: 'rest', track: 'rest', fx: { hp: 8 }, bubble: 'sleepy',
        lines: ['알람을 끄고 점심때까지 잤습니다.', '당직 근무표를 보지 않고 하루를 보냈습니다.', '숙소 창문에 햇빛이 들어올 때 일어났습니다.'] },
      { id: 'walk', name: '부대 밖 산책과 목욕탕', icon: 'sun', track: 'hobby', fx: { hp: 3, fam: 1 }, bubble: 'music',
        lines: ['부대 밖으로 나가 동네 목욕탕에 갔습니다.', '근처 하천을 따라 한 시간쯤 걸었습니다.', '평상복을 입고 부대 밖 길을 걸었습니다.'] },
      { id: 'study', name: '전술 공부', icon: 'cap', track: 'learn', fx: { skill: 1, hp: -3 }, bubble: 'idea',
        lines: ['전술 교범의 한 단원을 읽고 메모했습니다.', '지난 훈련 평가표를 꺼내 다시 보았습니다.', '졸다가 책을 덮고 한 단원만 읽기로 했습니다.'] },
      { id: 'call', name: '가족과 영상통화', icon: 'heart', track: 'people', fx: { fam: 3, hp: -1 }, bubble: 'heart',
        lines: ['집에 전화를 걸어 밥은 먹었느냐는 말을 들었습니다.', '통화가 길어져 저녁 점호 전까지 이어졌습니다.', '영상통화 화면 너머로 집 안 모습이 보였습니다.'] },
      { id: 'sport', name: '간부 체육 대회 축구', icon: 'team', track: 'people', fx: { trust: 2, hp: -3 }, bubble: 'laugh',
        lines: ['간부 체육 대회에서 축구 한 경기를 뛰었습니다.', '경기 중에는 계급 이야기를 하는 사람이 없었습니다.', '다음 날 종아리가 뭉쳐서 계단이 힘들었습니다.'] },
      { id: 'book', name: '소설 한 권', icon: 'star', track: 'hobby', fx: { hp: 2, skill: 0.4 }, bubble: 'star',
        lines: ['소설 한 권을 들고 숙소 침대에 누웠습니다.', '중간쯤에서 책갈피를 꽂고 낮잠을 잤습니다.', '마지막 장을 덮은 뒤에야 저녁을 먹었습니다.'] }
    ]
  };

  M.HOBBY_END = {
    hobby: '쉬는 날에는 책을 읽거나 부대 밖을 걸으며 지냈습니다.',
    people: '가족과 통화하고 체육 대회에 나가면서 같이 일하는 사람들과 얼굴을 익혔습니다.',
    learn: '쉬는 날에는 교범을 읽고 지난 훈련 계획서를 고쳐 썼습니다.',
    rest: '주말에 숙소에서 푹 자는 날을 지켰습니다.'
  };

  M.DAYS = [].concat(
    days([
      { id: 'promo', stages: ['y2', 'y5', 'y12', 'y16', 'y20'], week: 3, needRankUp: true, name: '진급 신고', dress: 'dress',
        photo: '진급 신고를 마치고 계급장을 단 모습', news: '진급 신고 날이 지났습니다. 명패의 계급이 바뀌었습니다.',
        steps: [
          { text: '진급 신고를 하러 지휘관실에 갑니다.',
            texts: {
              '1lt': '중위 계급장을 달았습니다. 신고를 마치고 나오자 병사 몇이 계급장을 달아 주겠다고 합니다.',
              cpt: '대위로 진급했습니다. 행정보급관이 새 계급장 두 개를 책상에 올려 두었고 대대장실 신고 시간이 잡혔습니다.',
              maj: '소령으로 진급했습니다. 신고를 마치자 참모들이 회의실에서 한마디 해 달라고 부탁합니다.',
              ltc: '중령으로 진급했습니다. 여단장실에서 신고를 마치고 나오는 길에 후배 소령들이 복도에 서 있습니다.',
              col: '대령 진급 소식이 나왔습니다. 사령부에서 신고를 마치고 나오자 옛 부하들의 축하 문자가 와 있습니다.'
            },
            choices: [C('신고를 먼저 한다', { eval: 2, hp: -2 }), C('부하에게 먼저 알린다', { trust: 2, hp: -1 }), C('조용히 넘어간다', { hp: 2, eval: -1 })] },
          { text: '진급한 날 저녁 약속을 정해야 합니다.',
            texts: {
              '1lt': '신고를 마친 저녁, 소대원들이 진급 기념 회식을 하자고 합니다.',
              cpt: '대위로 진급한 날 저녁, 중대 간부들이 식사 자리를 제안합니다.',
              maj: '소령 진급 날 저녁, 동기들이 식사를 하자고 합니다. 보고서 마감도 같은 날입니다.',
              ltc: '중령 진급 소식을 들은 대대 간부들이 저녁 자리를 마련하겠다고 합니다.',
              col: '대령 진급 날 저녁, 예전 부하 간부들이 식사 자리를 마련하겠다고 합니다. 가족도 같은 날 저녁을 기다립니다.'
            },
            choices: [C('식사 자리를 연다', { coin: -8, trust: 2, hp: -1 }), C('가족과 먼저 보낸다', { fam: 3, coin: -2 }), C('다음 주 근무를 챙긴다', { eval: 1, hp: -2, safe: 2 })], light: false }
        ] },
      { id: 'command', stages: ['y5', 'y20'], week: 6, needCommand: true, name: '지휘관 취임식', dress: 'command',
        photo: '취임식에서 부대기를 넘겨받은 모습', news: '취임식을 마쳤습니다. 지휘관 방 명패가 새로 걸렸습니다.',
        steps: [
          { text: '취임식 날입니다. 전임 지휘관에게 부대기를 넘겨받습니다.',
            texts: {
              y5: '중대장 취임식 날입니다. 중대기를 넘겨받고 중대원 앞에서 인사를 합니다.',
              y20: '대대장 취임식 날입니다. 연병장에서 전임 대대장에게 부대기를 넘겨받습니다.'
            },
            light: false,
            choices: [C('준비한 말씀을 읽는다', { eval: 2, hp: -1 }), C('현장 이야기를 한다', { trust: 2, hp: -2 }), C('짧게 하고 마친다', { hp: 1, eval: -1, trust: 1 })] },
          { text: '취임식 뒤 간부들이 찾아옵니다.',
            texts: {
              y5: '취임식 뒤 소대장 셋이 현황 보고를 옵니다. 서류 두 건은 인수인계서에 없던 내용입니다.',
              y20: '취임식 뒤 중대장 넷이 인사하러 옵니다. 한 명이 가족과 떨어져 지내는 사정을 말합니다.'
            },
            choices: [C('현황을 먼저 다 듣는다', { hp: -3, eval: 2, safe: 3 }), C('사정부터 따로 묻는다', { hp: -1, trust: 3, eval: -1 }), C('다음 주로 미룬다', { hp: 2, safe: -3, trust: -2 })] }
        ] },
      { id: 'pttest', stages: ['y3', 'y10'], week: 12, name: '체력검정 날', dress: 'pt',
        photo: '체력검정 기록표를 든 모습', news: '체력검정이 끝났습니다. 기록표에는 종목별 등급이 적혔습니다.',
        steps: [
          { text: '체력검정을 봅니다. 달리기 출발선에 섰습니다.',
            texts: {
              y3: '소대원과 함께 체력검정을 봅니다. 달리기 출발선에서 병사 둘이 나보다 먼저 들어오겠다고 웃습니다.',
              y10: '참모들과 체력검정을 봅니다. 연습을 못 한 지 오래되어 달리기가 가장 걱정됩니다.'
            },
            choices: [C('끝까지 전력으로 뛴다', { hp: -4, eval: 2 }), C('무리하지 않고 뛴다', { hp: -1, trust: 1 }), C('기록원을 맡는다', { hp: 2, eval: -2 })] },
          { text: '결과가 나왔습니다. 한 사람이 기준에 모자랍니다.',
            texts: {
              y3: '결과가 나왔습니다. 한 병사가 턱걸이에서 한 개가 모자라 등급이 내려가게 생겼습니다.',
              y10: '결과가 나왔습니다. 후배 대위 한 명이 등급 기준에 한 번 모자라 재검정을 받아야 합니다.'
            },
            choices: [C('재검정을 도와준다', { hp: -3, trust: 3 }), C('기록대로 둔다', { hp: 1, eval: 1, trust: -2 }), C('훈련 시간을 늘린다', { hp: -2, skill: 0.5, eval: 1 })] }
        ] }
    ])
  );

  M.PHOTO_TEXT = { first: '처음으로 올해 목표를 이룬 날', deco: '{name}{을} 들인 날' };

  root.OFFICER_MORE = M;
  if (isNode) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
