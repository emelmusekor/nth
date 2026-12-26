/* 첫 주문 · 통장·물건·사람·주말·행사 날. 문구와 숫자는 이 파일에서 고칩니다. 전역 OWNER_MORE.
 * 주 번호는 pack.js 와 같은 0부터 센 주(3월 첫 주 = 0). 한 해 48주. 이야기는 4·14·24·34·44째 주(0부터), 행사 날은 8·18·28·38주 가운데, 주말은 26주만 씁니다.
 * role 은 장면 속 자리 키: manager(솔빛통닭 진 사장), peer(새봄), agency(702호 어르신), learner(도하).
 * 솔빛동 골목 끝 가게, 앱 달리미·콜마루, 번개대행 솔빛지사, 사람 이름은 모두 지어낸 것입니다.
 * 업종 낱말은 {menu}{을} 꼴로 적었고 pack 의 fill 이 채웁니다. 남의 주방에서 일하는 동안(S.chef)이면 내 가게가 없으므로 가게가 나오는 이야기는 cond 로 뺍니다.
 *
 * 깃발 표: 선택지에서 세우고(세우는 곳), 같은 사람의 다음 이야기가 창 글 alt 와 선택지 when 으로 읽습니다(읽는 곳).
 *   깃발          세우는 곳(선택지)                         읽는 곳
 *   jinCalc       jin1 '같이 계산표를 만든다'                 jin2 alt, jin3 alt
 *   jinCoupon     jin1 '쿠폰 쓰는 법을 묻는다'                jin2 alt
 *   jinRest       jin2 '매주 월요일을 쉰다'                   jin3 alt·선택지 when
 *   saebomTry     saebom1 '다음 주에 체험 근무를 한다'         saebom2 alt
 *   saebomPlan    saebom1 '시급·시간을 정해 두고 답한다'       saebom2 alt
 *   saebomLearn   saebom2 '조리 일을 본격적으로 가르친다'      saebom3 alt·선택지 when
 *   saebomLeave   saebom2 '근무 시간을 줄여 준비를 돕는다'      saebom3 alt
 *   hoPhone       ho1 '전화 주문을 계속 받는다'                ho2 alt
 *   hoApp         ho1 '앱으로 시키는 법을 알려 드린다'          ho2 alt
 *   hoExtra       ho1 '반찬을 한 가지 더 담는다'               ho2 alt·선택지 when
 *   dohaSeat      doha1 '창구에 의자와 수건을 둔다'            doha2 alt
 *   dohaSlow      doha1 '조리 시간을 늘려 설정한다'            doha2 alt
 *   dohaSync      doha2 '주문 순서를 도하와 맞춘다'            doha3 alt·선택지 when
 *   ownRider      관리자 딜레마 o_hire(S.flags)                 doha2 alt, doha3 alt
 * 선택지의 lean 은 sell 많이 팔기, margin 남기기, taste 맛·품질, people 사람, self 내 몸·가족 순입니다. */
(function (root) {
  var isNode = typeof module !== 'undefined' && module.exports;
  function C(label, fx, out, extra) { var c = { label: label, fx: fx }; if (out) c.out = out; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  function days(list) { var r = []; list.forEach(function (d) { d.stages.forEach(function (st) { var x = {}; for (var k in d) x[k] = d[k]; delete x.stages; x.id = d.id + '_' + st; x.stage = st; r.push(x); }); }); return r; }
  function has(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function lacks(f) { return function (S) { return !(S.flags && S.flags[f]); }; }
  function notChef(S) { return !S.chef; }

  var M = {};

  M.WALLET = { name: '통장', unit: '만 원', perYear: function () { return 0; }, note: '주문 정산이 달마다 들어오고 임대료·재료비·인건비가 나갑니다.' };

  M.SHOP = [
    { id: 'plant', name: '주방 입구 화분', price: 5, fromStage: 'y1', line: '주문서 꽂이 옆에 작은 화분을 하나 놓았습니다.', eff: '7주에 체력 +1', mod: { regen: 0.15 } },
    { id: 'clock', name: '벽시계', price: 5, fromStage: 'y1', line: '주방 벽에 큰 시계를 걸어 조리 시간을 한눈에 봅니다.', eff: '라이더 인계 마감 +1주', mod: { dueTask: { pickup: 1 } } },
    { id: 'mat', name: '주방 매트', price: 12, fromStage: 'y1', line: '조리대 앞 바닥에 두꺼운 매트를 깔았습니다.', eff: '점심·저녁 주문 몰림에 드는 체력 7% 줄어듦', mod: { cost: { lunch: 0.93, dinner: 0.93 } } },
    { id: 'fan', name: '선풍기', price: 8, fromStage: 'y1', line: '밑손질하는 동안 뒤에서 바람이 불어옵니다.', eff: '밑손질·발주에 드는 체력 8% 줄어듦', mod: { cost: { prep: 0.92 } } },
    { id: 'kettle', name: '전기 주전자', price: 8, fromStage: 'y1', line: '집에서 늦은 밤 리뷰 답글을 쓸 때 따뜻한 차를 마십니다.', eff: '리뷰 답글에 드는 체력 10% 줄어듦', mod: { cost: { review: 0.9 } } },
    { id: 'chair', name: '라이더 대기 의자', price: 15, fromStage: 'y1', line: '픽업 창구 옆에 접이식 의자를 두었습니다. 기다리는 라이더가 앉을 수 있습니다.', eff: '라이더 인계에 드는 체력 15% 줄어듦', mod: { cost: { pickup: 0.85 } } },
    { id: 'cooler', name: '라이더용 물·얼음 상자', price: 20, fromStage: 'y2', line: '창구 옆 상자에 생수와 얼음물을 채워 둡니다.', eff: '라이더 인계에 드는 체력 10% 줄어듦', mod: { cost: { pickup: 0.9 } } },
    { id: 'radio', name: '주방 라디오', price: 10, fromStage: 'y2', line: '점심 몰림 때 라디오 소리가 있으면 손이 덜 급합니다.', eff: '점심 주문 몰림에 드는 체력 8% 줄어듦', mod: { cost: { lunch: 0.92 } } },
    { id: 'heater', name: '작은 난로', price: 15, fromStage: 'y2', line: '겨울 아침 밑손질 때 발밑을 데웁니다.', eff: '5주에 체력 +1', mod: { regen: 0.2 } },
    { id: 'knife', name: '좋은 칼', price: 40, fromStage: 'y3', line: '날이 잘 서서 손질이 빨라집니다. 숫돌도 같이 샀습니다.', eff: '밑손질·발주에 드는 체력 12% 줄어듦', mod: { cost: { prep: 0.88 } } },
    { id: 'light', name: '메뉴 사진 조명', price: 35, fromStage: 'y3', line: '메뉴 사진을 찍을 때 쓰는 작은 조명입니다. 사진이 밝게 나옵니다.', eff: '해 첫 주 노출 +3', mod: { start: { reach: 3 } } },
    { id: 'lamp', name: '책상 스탠드', price: 12, fromStage: 'y4', line: '집에서 밤에 정산 장부를 볼 때 눈이 덜 아픕니다.', eff: '정산·세금 마감 +1주', mod: { dueTask: { books: 1 } } },
    { id: 'shelf', name: '책장', price: 80, fromStage: 'y6', line: '레시피 노트와 장부, 위생 서류를 칸마다 나눠 꽂았습니다.', eff: '메뉴 사진·가격 마감 +1주', mod: { dueTask: { menu: 1 } } }
  ];

  M.PEOPLE = [
    { id: 'jin', role: 'manager', name: '진 사장', line: '이웃 솔빛통닭 사장. 20년 된 가게를 하는 선배 사장입니다. 재료 거래처와 장부 보는 법을 잘 알고, 10년차 가을에 가게를 넘길지 묻습니다.' },
    { id: 'saebom', role: 'peer', name: '새봄', line: '하람대 학생으로 1년차에 알바로 옵니다. 6년차에 정직원이 되고 8년차부터 점장 후보가 되며, 12년차에는 가게를 넘겨받을 수도 있습니다.' },
    { id: 'ho', role: 'agency', name: '702호 어르신', line: '솔빛마을 아파트에 사는 단골. 앱 대신 전화로 주문하고 리뷰는 쓰지 않습니다. 오래 이어지는 손님입니다.' },
    { id: 'doha', role: 'learner', name: '도하', line: '우리 가게에 자주 오는 라이더. 6년차부터 번개대행 솔빛지사 소속이 되고, 4년차에 가게 전담 라이더 제안을 받을 수 있습니다.' }
  ];

  M.ARCS = [
    /* 진 사장: 선배 사장의 계산과 정리 */
    { id: 'jin1', who: 'jin', stage: 'y2', week: 14, tag: '이웃 사장', title: '한 건에 남는 돈', bubble: 'ask',
      text: '솔빛통닭 진 사장이 문 닫는 시간에 들러 묻습니다. 어제 주문이 몇 건인지는 알아도, 한 건에 얼마가 남는지는 아느냐고 합니다.',
      choices: [
        C('같이 계산표를 만든다', { hp: -3, skill: 0.5, bond: 2 }, null, { flag: 'jinCalc', lean: 'margin' }),
        C('쿠폰 쓰는 법을 묻는다', { hp: -1, reach: 3, coin: -6 }, null, { flag: 'jinCoupon', lean: 'sell' }),
        C('계산보다 메뉴를 다듬는다', { hp: -2, skill: 0.6, star: 1, coin: -3 }, null, { rel: 0, lean: 'taste' })
      ] },
    { id: 'jin2', who: 'jin', stage: 'y6', week: 24, tag: '이웃 사장', title: '쉬는 날 정하기', bubble: 'note', cond: notChef,
      text: '진 사장은 20년째 매주 월요일에 문을 닫는다고 합니다. 나도 쉬는 날을 정해 손님에게 알리는 편이 좋다고 권합니다.',
      alt: [
        { when: has('jinCalc'), text: '한 건에 남는 돈을 같이 계산해 준 진 사장이 쉬는 날을 정하라고 권합니다. 월요일을 닫아도 장부는 맞는다고 합니다.' },
        { when: has('jinCoupon'), text: '쿠폰 이야기를 나눴던 진 사장이 쉬는 날을 정하라고 권합니다. 쉬는 날을 알려도 단골은 다른 날에 온다고 합니다.' }
      ],
      choices: [
        C('매주 월요일을 쉰다', { hp: 5, coin: -8, reach: -2 }, null, { flag: 'jinRest', lean: 'self' }),
        C('쉬는 날 없이 연다', { hp: -5, coin: 8, reach: 2 }, null, { rel: 0, lean: 'sell' }),
        C('쉬는 날에 알바를 쓴다', { hp: -1, bond: 2, coin: -10 }, null, { lean: 'people' }),
        C('쉬는 날에 새 메뉴를 만든다', { hp: -1, skill: 0.8, coin: -3 }, null, { lean: 'taste' })
      ] },
    { id: 'jin3', who: 'jin', stage: 'y12', week: 14, tag: '선배 사장', title: '넘길 때 챙길 것', bubble: 'heart', cond: notChef,
      text: '장사에서 손을 뗀 진 사장이 가게를 넘길 때 챙길 것을 적어 왔습니다. 거래처, 단골 명단, 같이 일하는 사람, 설비 순서입니다.',
      alt: [
        { when: has('jinRest'), text: '매주 월요일 쉬는 법을 알려 줬던 진 사장이 가게를 넘길 때 챙길 것을 적어 왔습니다. 거래처, 단골 명단, 사람, 설비 순서입니다.' },
        { when: has('jinCalc'), text: '한 건에 남는 돈을 같이 계산해 줬던 진 사장이 가게를 넘길 때 챙길 것을 적어 왔습니다. 거래처, 단골 명단, 사람, 설비 순서입니다.' }
      ],
      choices: [
        C('거래처와 단골 명단을 정리한다', { hp: -4, bond: 2, coin: -2 }, null, { lean: 'people' }),
        C('설비와 권리금 시세를 알아본다', { hp: -3, coin: 3, bond: -1 }, null, { lean: 'margin' }),
        C('쉬는 날부터 늘린다', { hp: 4, coin: -6, reach: -2 }, null, { lean: 'self', when: lacks('jinRest') }),
        C('쉬는 요일을 직원에게 맡긴다', { hp: 3, coin: -4, bond: 1 }, null, { lean: 'self', when: has('jinRest') }),
        C('메뉴를 다시 손본다', { hp: -3, skill: 1, coin: -4 }, null, { lean: 'taste' })
      ] },
    /* 새봄: 처음 일하는 사람에서 가게를 맡을 사람으로 */
    { id: 'saebom1', who: 'saebom', stage: 'y1', week: 14, tag: '알바 문의', title: '하람대 학생', bubble: 'ask',
      text: '하람대 원룸촌에 사는 새봄이 포장 주문을 찾으러 왔다가 알바 자리가 있느냐고 묻습니다. 평일 저녁 시간이 된다고 합니다.',
      choices: [
        C('다음 주에 체험 근무를 한다', { hp: -3, bond: 2, coin: -3 }, null, { flag: 'saebomTry', lean: 'people' }),
        C('시급·시간을 정해 두고 답한다', { hp: -1, bond: 1, coin: -2 }, null, { flag: 'saebomPlan', lean: 'margin' }),
        C('아직은 혼자 해 보겠다', { hp: -4, coin: 3, bond: -1 }, null, { rel: -1, flag: 'saebomNo', lean: 'self' })
      ] },
    { id: 'saebom2', who: 'saebom', stage: 'y6', week: 4, tag: '직원', title: '졸업 뒤의 일', bubble: 'ask', cond: notChef,
      text: '새봄이 곧 졸업합니다. 다른 곳에 지원할 수도 있다며, 이 가게에서 일을 계속 배울 수 있을지 조심스럽게 묻습니다.',
      alt: [
        { when: has('saebomTry'), text: '체험 근무 때부터 일해 온 새봄이 곧 졸업합니다. 다른 곳에 지원할 수도 있다며, 가게 일을 계속 배울 수 있을지 묻습니다.' },
        { when: has('saebomPlan'), text: '시급과 시간을 정해 두고 일을 시작한 새봄이 곧 졸업합니다. 다른 곳에 지원할 수도 있다며, 일을 계속 배울 수 있을지 묻습니다.' }
      ],
      choices: [
        C('조리 일을 본격적으로 가르친다', { hp: -4, skill: 0.8, bond: 2, coin: -4 }, null, { flag: 'saebomLearn', lean: 'taste' }),
        C('근무 시간을 줄여 준비를 돕는다', { hp: -3, bond: 3, coin: -5 }, null, { flag: 'saebomLeave', lean: 'people' }),
        C('당분간 지금처럼 일한다', { hp: -2, coin: 2, bond: -1 }, null, { lean: 'margin' })
      ] },
    { id: 'saebom3', who: 'saebom', stage: 'y8', week: 34, tag: '점장 후보', title: '하루 맡겨 보기', bubble: 'star', cond: notChef,
      text: '새봄이 가게 하루를 맡아 보고 싶다고 합니다. 발주와 마감과 정산을 혼자 해 보는 날이고, 나는 그날 가게에 나오지 않습니다.',
      alt: [
        { when: has('saebomLearn'), text: '조리를 배워 온 새봄이 가게 하루를 맡아 보고 싶다고 합니다. 발주와 마감과 정산을 혼자 해 보는 날이고, 나는 나오지 않습니다.' },
        { when: has('saebomLeave'), text: '졸업 준비를 도왔던 새봄이 가게 하루를 맡아 보고 싶다고 합니다. 발주와 마감과 정산을 혼자 해 보는 날이고, 나는 나오지 않습니다.' }
      ],
      choices: [
        C('가게를 하루 통째로 맡긴다', { hp: 4, bond: 3, star: -2, coin: -3 }, null, { lean: 'people', when: lacks('saebomLearn') }),
        C('조리는 믿고 맡긴다', { hp: 4, bond: 3, coin: -2 }, null, { lean: 'people', when: has('saebomLearn') }),
        C('나는 가게에 남아 지켜본다', { hp: -3, star: 1, bond: 1 }, null, { lean: 'taste' }),
        C('마감 매뉴얼부터 같이 쓴다', { hp: -3, clean: 3, coin: -2 }, null, { lean: 'margin' })
      ] },
    /* 702호 어르신: 앱 밖 단골 */
    { id: 'ho1', who: 'ho', stage: 'y3', week: 44, tag: '단골', title: '전화 주문', bubble: 'heart',
      text: '솔빛마을 702호 어르신이 앱은 어렵다며 전화로 {menu}{을} 주문합니다. 달마다 두세 번 시키는 단골이고 리뷰는 쓰지 않습니다.',
      choices: [
        C('전화 주문을 계속 받는다', { hp: -2, bond: 3, coin: -2 }, null, { flag: 'hoPhone', lean: 'people' }),
        C('앱으로 시키는 법을 알려 드린다', { hp: -2, reach: 2, bond: 1, coin: -1 }, null, { flag: 'hoApp', lean: 'sell' }),
        C('반찬을 한 가지 더 담는다', { coin: -4, bond: 2, hp: -1 }, null, { flag: 'hoExtra', lean: 'taste' })
      ] },
    { id: 'ho2', who: 'ho', stage: 'y8', week: 14, tag: '단골', title: '문 앞 배달', bubble: 'sweat', cond: notChef,
      text: '702호 어르신이 무릎이 불편해 문을 열고 나오기 힘들다며, 음식을 문 앞에 두고 벨만 눌러 달라고 합니다. 결제는 이체로 한다고 합니다.',
      alt: [
        { when: has('hoPhone'), text: '전화로 주문해 오던 702호 어르신이 무릎이 불편해 문을 열고 나오기 힘들다며, 음식을 문 앞에 두고 벨만 눌러 달라고 합니다.' },
        { when: has('hoApp'), text: '앱으로 주문하게 된 702호 어르신이 무릎이 불편하다며, 음식을 문 앞에 두고 벨만 눌러 달라고 합니다. 결제는 앱에서 합니다.' },
        { when: has('hoExtra'), text: '반찬을 더 담아 드렸던 702호 어르신이 무릎이 불편해 문을 열고 나오기 힘들다며, 음식을 문 앞에 두고 벨만 눌러 달라고 합니다.' }
      ],
      choices: [
        C('라이더에게 메모로 전한다', { hp: -1, bond: 2 }, null, { lean: 'people' }),
        C('죽을 따로 끓여 담는다', { hp: -3, skill: 0.6, coin: -4 }, null, { lean: 'taste', when: lacks('hoExtra') }),
        C('반찬과 죽을 같이 챙긴다', { hp: -3, skill: 0.6, coin: -5, bond: 1 }, null, { lean: 'taste', when: has('hoExtra') }),
        C('이체 확인 방법을 정해 둔다', { hp: -1, coin: 2, bond: -1 }, null, { lean: 'margin' })
      ] },
    { id: 'ho3', who: 'ho', stage: 'y10', week: 44, tag: '단골', title: '처음 온 가게', bubble: 'heart', cond: notChef,
      text: '702호 어르신이 처음으로 가게에 직접 찾아옵니다. 전화로만 주문하다가 어떤 곳에서 만드는지 궁금해졌다고 합니다.',
      choices: [
        C('자리에 앉히고 차를 낸다', { hp: -2, bond: 3, coin: -2 }, null, { lean: 'people' }),
        C('주방을 보여 드린다', { hp: -3, clean: 3, star: 1 }, null, { lean: 'taste' }),
        C('쿠폰 카드를 드린다', { reach: 2, bond: 1, coin: -5 }, null, { lean: 'sell' })
      ] },
    /* 도하: 배달원 쪽 사정 */
    { id: 'doha1', who: 'doha', stage: 'y3', week: 14, tag: '라이더', title: '비 오는 날 대기', bubble: 'sweat',
      text: '비 오는 날 도하가 우비를 입은 채 픽업 창구 앞에 서 있습니다. 조리가 밀려 15분째이고, 다음 콜을 놓칠까 걱정합니다.',
      choices: [
        C('창구에 의자와 수건을 둔다', { hp: -1, bond: 2, coin: -5 }, null, { flag: 'dohaSeat', lean: 'people' }),
        C('조리 시간을 늘려 설정한다', { hp: -1, star: 1, reach: -3 }, null, { flag: 'dohaSlow', lean: 'taste' }),
        C('주문을 더 받아 둔다', { coin: 6, star: -3, bond: -2 }, null, { lean: 'sell' })
      ] },
    { id: 'doha2', who: 'doha', stage: 'y4', week: 34, tag: '라이더', title: '등급과 콜', bubble: 'ask',
      text: '도하가 라이더 등급 이야기를 합니다. 한 건에 기다린 시간이 길면 하루에 도는 건수가 줄어서 가게를 가려 콜을 받게 된다고 합니다.',
      alt: [
        { when: has('ownRider'), text: '가게 전담이 된 도하가 등급 걱정은 줄었다며, 점심과 저녁 사이에 가게 일을 더 도울 수 있다고 말합니다. 주급은 가게가 냅니다.' },
        { when: has('dohaSeat'), text: '창구 의자에 앉아 쉬던 도하가 등급 이야기를 합니다. 기다린 시간이 길면 하루에 도는 건수가 줄어 가게를 가려 콜을 받게 된다고 합니다.' },
        { when: has('dohaSlow'), text: '조리 시간 설정을 늘린 뒤 덜 기다리게 됐다는 도하가 등급 이야기를 합니다. 건수가 줄면 가게를 가려 콜을 받게 된다고 합니다.' }
      ],
      choices: [
        C('주문 순서를 도하와 맞춘다', { hp: -3, star: 2, bond: 2 }, null, { flag: 'dohaSync', lean: 'people' }),
        C('조리 속도를 높인다', { hp: -5, star: 2, skill: 0.6 }, null, { lean: 'taste' }),
        C('배달 대행 단가를 비교한다', { hp: -2, coin: 3, bond: -1 }, null, { lean: 'margin' })
      ] },
    { id: 'doha3', who: 'doha', stage: 'y15', week: 14, tag: '라이더', title: '라이더 교육', bubble: 'star', cond: notChef,
      text: '번개대행 솔빛지사에서 일하는 도하가 신입 라이더 교육 때 우리 가게 픽업 요령을 알려도 되느냐고 묻습니다. 주방을 보여 줘야 합니다.',
      alt: [
        { when: has('ownRider'), text: '가게 전담으로 오래 일한 도하가 신입 라이더들에게 우리 가게 픽업 요령을 알려도 되느냐고 묻습니다. 주방을 보여 줘야 합니다.' },
        { when: has('dohaSync'), text: '예전에 주문 순서를 같이 맞춰 본 도하가 신입 라이더 교육 때 우리 가게 픽업 요령을 알려도 되느냐고 묻습니다. 주방을 보여 줘야 합니다.' }
      ],
      choices: [
        C('주방을 보여 주고 직접 설명한다', { hp: -4, bond: 3, star: 1 }, null, { lean: 'people' }),
        C('주문·포장 순서를 글로 쓴다', { hp: -3, skill: 0.8, coin: -2 }, null, { lean: 'taste' }),
        C('지사 전화 주문을 받아 본다', { hp: -2, reach: 3, coin: -3 }, null, { lean: 'sell', when: lacks('dohaSync') }),
        C('픽업 순서를 지사와 정해 둔다', { hp: -2, star: 2, coin: -3 }, null, { lean: 'margin', when: has('dohaSync') })
      ] }
  ];

  M.WEEKEND = {
    weeks: [26], head: '가게 쉬는 날',
    opts: [
      { id: 'sleep', name: '집에서 푹 자기', icon: 'rest', track: 'rest', fx: { hp: 8 }, bubble: 'sleepy',
        lines: ['주문 알림이 울리지 않는 집에서 점심때까지 잤습니다.', '태블릿을 켜 보지 않고 하루를 보냈습니다.', '창문에 해가 든 뒤에야 눈을 떴습니다.'] },
      { id: 'market', name: '새벽 시장 구경', icon: 'run', track: 'learn', fx: { skill: 0.8, hp: -2 }, bubble: 'idea',
        lines: ['새벽 물결시장에서 철마다 나오는 재료를 눈여겨보았습니다.', '채소 가게 사장님이 시세가 오르는 이유를 설명해 주었습니다.', '산 것은 별로 없고 메모만 가득 찼습니다.'] },
      { id: 'walk', name: '산책하기', icon: 'sun', track: 'hobby', fx: { hp: 4 }, bubble: 'music',
        lines: ['솔빛공원을 한 바퀴 걸었습니다.', '배달 가방을 멘 사람들이 지나갈 때마다 시계를 보게 되었습니다.', '벤치에 앉아 하늘을 한참 보았습니다.'] },
      { id: 'call', name: '가족·친구와 저녁', icon: 'heart', track: 'people', fx: { hp: 2, bond: 1, coin: -3 }, bubble: 'heart',
        lines: ['가족과 저녁을 먹으며 가게 이야기는 한 번만 했습니다.', '친구가 요즘 장사 잘되느냐고 물어서 한참 대답했습니다.', '식당을 나오니 해가 이미 져 있었습니다.'] },
      { id: 'cook', name: '집에서 새 메뉴 연습', icon: 'book', track: 'learn', fx: { skill: 1, hp: -3, coin: -2 }, bubble: 'idea',
        lines: ['{menu}{을} 새 양념으로 한 번 만들어 보았습니다.', '간을 세 번 고치고 나서야 먹을 만했습니다.', '식구들이 맛을 보고 솔직하게 말해 주었습니다.'] },
      { id: 'open', name: '쉬는 날에도 문을 연다', icon: 'team', track: 'work', fx: { coin: 6, hp: -4 }, bubble: 'sweat',
        lines: ['쉬는 날이라 적어 두었던 팻말을 떼고 문을 열었습니다.', '점심과 저녁 주문을 혼자 모두 받았습니다.', '마감하고 나니 다리가 풀렸습니다.'] }
    ]
  };

  M.HOBBY_END = {
    hobby: '쉬는 날에는 공원을 걷거나 집에서 쉬며 머리를 식혔습니다.',
    people: '쉬는 날마다 가족·친구와 밥을 먹으며 가게 밖 이야기를 나눴습니다.',
    learn: '쉬는 날에는 시장을 둘러보고 집에서 새 메뉴를 만들어 레시피 노트를 채웠습니다.',
    rest: '쉬는 날에는 푹 자는 날을 지켰습니다.',
    work: '쉬는 날에도 문을 열어 가게를 지켰고 통장은 조금 더 쌓였습니다.'
  };

  M.DAYS = [].concat(
    days([
      { id: 'edu', stages: ['y2', 'y8'], week: 8, name: '위생교육 날', dress: 'cap',
        photo: '위생교육 수료증을 든 모습', news: '위생교육을 마쳤습니다. 해마다 받는 3시간 교육의 수료증을 받았습니다.',
        steps: [
          { text: '영업자가 해마다 듣는 위생교육 날입니다. 낮 영업을 쉬고 교육장에 앉았습니다.',
            texts: {
              y2: '2년차 위생교육 날입니다. 낮 영업을 쉬고 교육장에 앉았습니다. 강사가 식품 보관 온도와 손 씻는 순서를 설명합니다.',
              y8: '8년차 위생교육 날입니다. 낮 영업을 쉬고 교육장에 앉았습니다. 새로 바뀐 표시 기준이 화면에 올라옵니다.'
            },
            choices: [C('끝까지 듣고 질문한다', { hp: -2, clean: 2, coin: -3 }), C('필요한 부분만 메모한다', { hp: -1, clean: 1, coin: -3 }), C('쉬는 시간에 가게 일을 본다', { hp: -2, coin: -1, clean: -1 })] },
          { text: '교육이 끝나고 수료증을 받습니다. 옆자리 사장이 가게 점검표를 어떻게 쓰는지 보여 줍니다.',
            choices: [C('점검표를 사진으로 받아 간다', { hp: -1, clean: 3 }), C('옆자리 사장과 이야기한다', { hp: -1, bond: 2 }), C('가게로 바로 돌아간다', { coin: 2, hp: -2 })] }
        ] },
      { id: 'fest', stages: ['y3', 'y10'], week: 28, name: '동네 축제 부스 날', dress: 'fest',
        photo: '솔빛로 축제 부스 앞에서', news: '축제가 끝났습니다. 부스 앞 줄은 길었고 가게 이름을 아는 사람이 늘었습니다.',
        steps: [
          { text: '솔빛로 상인회가 여는 축제 날입니다. 진 사장 부스 바로 옆 자리에서 시식 메뉴를 내놓습니다.',
            texts: {
              y3: '솔빛로 축제 날입니다. 상인회가 정해 준 부스 자리가 진 사장 부스 바로 옆입니다. 시식용 {menu}{을} 작게 나눠 담았습니다.',
              y10: '솔빛로 축제 날입니다. 이번에는 새봄이 부스 일을 도와 줍니다. 진 사장 부스 옆에서 시식용 {menu}{을} 담습니다.'
            },
            choices: [C('시식을 넉넉히 준다', { hp: -3, reach: 4, coin: -6 }), C('작은 양을 정해 준다', { hp: -2, reach: 2, coin: -3 }), C('쿠폰만 나눠 준다', { hp: -1, reach: 2, coin: -2 })] },
          { text: '해가 지자 줄이 길어집니다. 시식은 떨어지고 포장 문의가 늘어납니다.',
            choices: [C('가게로 가서 더 만들어 온다', { hp: -4, reach: 3, coin: -3 }), C('남은 양만큼만 낸다', { hp: -1, star: 1 }), C('옆 부스 진 사장과 일손을 나눈다', { hp: -2, bond: 2 })] }
        ] },
      { id: 'pitch', stages: ['y4', 'y6'], week: 18, name: '설명회 날', dress: 'suit', light: false,
        photo: '설명회장 이름표를 단 모습', news: '설명회가 끝났습니다. 받아 온 자료가 가방에 한 묶음 있습니다.',
        steps: [
          { text: '사장을 대상으로 한 설명회에 갑니다. 발표 자료가 화면에 올라옵니다.',
            texts: {
              y4: '배달 앱 상생 설명회에 갑니다. 달리미 담당자가 수수료 구간과 점주 부담 배달비 방식을 표로 설명합니다. 신규 가게 우대 기간도 안내합니다.',
              y6: '사장을 대상으로 한 상담 자리에 갑니다. 지금 정한 길에 맞는 설명을 듣습니다.',
              y6_keep: '단골과 포장을 늘리는 사장들의 모임 상담회에 갑니다. 앱 비중을 낮춘 가게들이 주문 구성을 표로 보여 줍니다.',
              y6_second: '2호점 상담회에 갑니다. 임대료와 인건비와 점장 월급을 한 장에 모은 표를 받았습니다. 한 곳 더 열 때 필요한 돈이 적혀 있습니다.',
              y6_brand: '같은 주방에서 두 번째 배달 브랜드를 내는 사장들의 설명회에 갑니다. 포장 용기와 메뉴 구성, 위생 관리 방법을 듣습니다.',
              y6_fran: '가맹 상담회에 갑니다. 본부 담당자가 가맹금과 재료 공급 가격, 가맹 계약서의 주요 조항을 하나씩 설명합니다.'
            },
            choices: [C('끝까지 질문한다', { hp: -3, skill: 0.4, bond: 1 }), C('표만 사진으로 찍어 둔다', { hp: -1, coin: 1 }), C('명함만 받고 일찍 나온다', { hp: 1, coin: -1, reach: -1 })] },
          { text: '쉬는 시간에 다른 가게 사장들과 이야기를 나눕니다. 한 건에 남는 돈이 얼마냐고 서로 묻습니다.',
            choices: [C('내 숫자를 솔직히 말한다', { hp: -1, bond: 2 }), C('남의 숫자만 듣는다', { coin: 1, bond: -1 }), C('자료를 더 받아서 돌아온다', { hp: -2, skill: 0.3 })] }
        ] }
    ])
  );

  M.PHOTO_TEXT = { first: '처음으로 올해 목표를 이룬 날', deco: '{name}{을} 들인 날' };

  root.OWNER_MORE = M;
  if (isNode) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
