/* 첫 영상 · 통장·물건·사람·주말·행사 날. 문구와 숫자는 이 파일에서 고칩니다. 전역 YOUTUBER_MORE.
 * 주 번호는 pack.js 와 같은 0부터 센 주(3월 첫 주 = 0). 한 해 48주, 휴가는 8월(20~23)과 2월(44~47).
 * role 은 장면 속 자리 키: manager(본업 회사 박 과장), peer(영상 편집자 지우), agency(MCN 담당자 한 매니저), learner(첫 댓글 시청자 새벽두시).
 * SHOP_ALL 은 분야 공통 물건과 분야별 물건을 모두 담고, pack 이 지금 분야 것만 골라 SHOP 으로 보입니다.
 * 회사·플랫폼·사람 이름은 모두 지어낸 것입니다. */
(function (root) {
  var isNode = typeof module !== 'undefined' && module.exports;
  function O(p, fx, news, extra) { var o = { p: p, fx: fx, news: news }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
  function C(label, fx, out, extra) { var c = { label: label, fx: fx }; if (out) c.out = out; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  function days(list) { var r = []; list.forEach(function (d) { d.stages.forEach(function (st) { var x = {}; for (var k in d) x[k] = d[k]; delete x.stages; x.id = d.id + '_' + st; x.stage = st; r.push(x); }); }); return r; }

  var M = {};

  M.WALLET = { name: '통장', unit: '만 원', perYear: function () { return 0; }, note: '월급과 채널 수입이 달마다 들어오고 생활비가 나갑니다.' };

  M.SHOP_ALL = [
    { id: 'plant', name: '책상 화분', price: 2, fromStage: 'y1', line: '편집 화면 옆에 초록색 하나를 놓았습니다.', eff: '7주에 체력 +1', mod: { regen: 0.15 } },
    { id: 'mug', name: '큰 머그컵', price: 2, fromStage: 'y1', line: '커피 두 잔이 한 번에 들어갑니다.', eff: '댓글·커뮤니티에 드는 체력 8% 줄어듦', mod: { cost: { reply: 0.92 } } },
    { id: 'ringlight', name: '링 조명', price: 5, fromStage: 'y1', line: '얼굴 그림자가 줄어듭니다.', eff: '썸네일·제목 마감 +1주', mod: { dueTask: { thumb: 1 } } },
    { id: 'curtain', name: '암막 커튼', price: 6, fromStage: 'y2', line: '낮에도 같은 밝기로 찍을 수 있습니다.', eff: '촬영에 드는 체력 8% 줄어듦', mod: { cost: { shoot: 0.92 } } },
    { id: 'chair', name: '허리 받치는 의자', price: 30, fromStage: 'y3', line: '편집을 세 시간 해도 허리가 버팁니다.', eff: '5주에 체력 +1', mod: { regen: 0.2 } },
    { id: 'monitor2', name: '두 번째 모니터', price: 25, fromStage: 'y3', line: '한쪽에는 타임라인, 한쪽에는 원본 영상.', eff: '편집에 드는 체력 10% 줄어듦', mod: { cost: { edit: 0.9 } } },
    { id: 'softbox', name: '소프트박스 조명 두 개', price: 18, fromStage: 'y4', line: '그림자가 부드럽게 퍼집니다.', eff: '촬영 일이 8% 덜 생김', mod: { rate: { shoot: 0.92 } } },
    { id: 'backdrop', name: '배경 선반 꾸미기', price: 12, fromStage: 'y4', line: '화면 뒤에 소품 선반을 짜 넣었습니다.', eff: '해 첫 주 시청자 신뢰 +2', mod: { start: { trust: 2 } } },
    { id: 'pc', name: '편집용 데스크톱', price: 150, fromStage: 'y6', line: '렌더링이 한 시간에서 10분으로 줄었습니다.', eff: '제작력 8주에 +1', mod: { gain: { skill: 0.12 } } },
    /* 분야별 */
    { id: 'gimbal', name: '짐벌', price: 14, fromStage: 'y2', field: 'travel', line: '걸으며 찍어도 화면이 덜 흔들립니다.', eff: '촬영에 드는 체력 10% 줄어듦', mod: { cost: { shoot: 0.9 } } },
    { id: 'drone', name: '드론', price: 70, fromStage: 'y4', field: 'travel', line: '높은 곳에서 본 장면이 영상에 들어갑니다.', eff: '촬영 일이 10% 덜 생김', mod: { rate: { shoot: 0.9 } } },
    { id: 'induction', name: '촬영용 인덕션', price: 12, fromStage: 'y2', field: 'cook', line: '조리대 대신 촬영대 위에서 불을 씁니다.', eff: '촬영에 드는 체력 10% 줄어듦', mod: { cost: { shoot: 0.9 } } },
    { id: 'topcam', name: '부감 촬영 거치대', price: 20, fromStage: 'y3', field: 'cook', line: '손과 도마가 한 화면에 들어옵니다.', eff: '기획·대본에 드는 체력 10% 줄어듦', mod: { cost: { plan: 0.9 } } },
    { id: 'asmrmic', name: '리얼사운드 마이크', price: 15, fromStage: 'y2', field: 'mukbang', line: '씹는 소리가 깨끗하게 녹음됩니다.', eff: '편집에 드는 체력 10% 줄어듦', mod: { cost: { edit: 0.9 } } },
    { id: 'bigtable', name: '원목 먹방 상', price: 28, fromStage: 'y3', field: 'mukbang', line: '그릇 여섯 개가 한 화면에 들어옵니다.', eff: '해 첫 주 시청자 신뢰 +3', mod: { start: { trust: 3 } } },
    { id: 'interface', name: '오디오 인터페이스', price: 22, fromStage: 'y2', field: 'sing', line: '목소리가 작은 소리까지 담깁니다.', eff: '편집에 드는 체력 10% 줄어듦', mod: { cost: { edit: 0.9 } } },
    { id: 'booth', name: '흡음재 부스', price: 35, fromStage: 'y3', field: 'sing', line: '옷장 대신 흡음재를 붙인 구석에서 녹음합니다.', eff: '촬영 일이 10% 덜 생김', mod: { rate: { shoot: 0.9 } } },
    { id: 'rack', name: '스쿼트 랙', price: 30, fromStage: 'y2', field: 'fitness', line: '집에서도 무거운 중량을 찍을 수 있습니다.', eff: '촬영에 드는 체력 10% 줄어듦', mod: { cost: { shoot: 0.9 } } },
    { id: 'mirror', name: '전신 거울', price: 8, fromStage: 'y3', field: 'fitness', line: '자세를 바로 확인하며 찍습니다.', eff: '촬영 일이 8% 덜 생김', mod: { rate: { shoot: 0.92 } } },
    { id: 'capture', name: '캡처 보드', price: 16, fromStage: 'y2', field: 'game', line: '화면과 목소리를 따로 받아 둡니다.', eff: '편집에 드는 체력 10% 줄어듦', mod: { cost: { edit: 0.9 } } },
    { id: 'gchair', name: '게이밍 의자', price: 22, fromStage: 'y3', field: 'game', line: '라이브를 두 시간 해도 덜 뻐근합니다.', eff: '7주에 체력 +1', mod: { regen: 0.15 } }
  ];

  M.PEOPLE = [
    { id: 'park', role: 'manager', name: '{p:manager}', line: '낮 직장 한빛물류 팀 과장. 점심시간에 가끔 내 채널 이야기를 묻습니다.' },
    { id: 'jiwoo', role: 'peer', name: '{p:mate}', line: '대학 동기. 프리랜서 영상 편집자이고 컷 편집이 빠릅니다.' },
    { id: 'han', role: 'agency', name: '{p:agency}', line: '한울 크리에이터스 담당자. 구독자 수보다 업로드 간격을 먼저 봅니다.' },
    { id: 'dawn', role: 'learner', name: '{p:student}', line: '첫 영상에 첫 댓글을 단 고등학생 시청자의 닉네임입니다.' }
  ];

  M.ARCS = [
    /* 박 과장 */
    { id: 'park1', who: 'park', stage: 'y1', week: 17, tag: '낮 직장', title: '점심시간의 질문', bubble: 'ask',
      text: '{p:manager}이 점심을 먹다가 요즘 퇴근하고 뭘 하느냐고 묻습니다. 영상을 올린다는 말을 아직 회사에서 한 적이 없습니다.',
      choices: [
        C('솔직히 말한다', { net: 1, chara: 0.5 }),
        C('취미라고만 말한다', { hp: 1 }),
        C('채널 주소를 알려 준다', { net: 1, subs: 8, hp: -1 })
      ] },
    { id: 'park2', who: 'park', stage: 'y5', week: 14, tag: '낮 직장', title: '겸직 확인', bubble: 'sweat', cond: function (S) { return (S.assign || {}).job !== 'full'; },
      text: '인사팀에서 겸직 신고서를 내라는 메일이 왔습니다. {p:manager}이 먼저 서류 작성법을 알려 주겠다고 합니다.',
      choices: [
        C('서류를 바로 낸다', { hp: -2, trust: 1 }),
        C('{p:manager}에게 먼저 묻는다', { net: 1, hp: -1 }),
        C('채널 수입을 정리해 둔다', { hp: -3, skill: 0.5, coin: 2 })
      ] },
    { id: 'park3', who: 'park', stage: 'y10', week: 28, tag: '낮 직장', title: '{p:manager}의 부탁', bubble: 'heart',
      text: '승진한 {p:manager}이 부서 행사 영상을 만들어 줄 수 있느냐고 묻습니다. 수고비는 정해지지 않았습니다.',
      choices: [
        C('편집만 해 준다', { hp: -3, net: 2 }),
        C('편집자 {p:mate}를 소개한다', { net: 2, coin: -2 }),
        C('일정이 안 된다고 한다', { hp: 1 })
      ] },
    /* 지우 */
    { id: 'jiwoo1', who: 'jiwoo', stage: 'y2', week: 12, tag: '친구', title: '컷 편집 시연', bubble: 'laugh',
      text: '{p:mate}가 내 영상을 받아 십 분 만에 컷 편집을 끝내 보여 줍니다. 내가 이틀 걸린 분량입니다.',
      choices: [
        C('편집 단축키를 배운다', { hp: -2, skill: 1 }),
        C('한 편만 맡겨 본다', { coin: -4, hp: 3 }),
        C('내가 계속 한다', { hp: -2, chara: 0.5 }, null, { rel: 0 })
      ] },
    { id: 'jiwoo2', who: 'jiwoo', stage: 'y6', week: 16, tag: '친구', title: '편집자 제안', bubble: 'ask',
      text: '{p:mate}가 프리랜서 일이 줄어서 내 채널 편집을 정기적으로 맡고 싶다고 합니다. 한 편당 단가를 먼저 묻습니다.',
      choices: [
        C('단가를 정해 맡긴다', { coin: -6, hp: 4, skill: 0.5 }),
        C('한 달 시험으로 맡긴다', { coin: -3, hp: 2 }),
        C('아직 내가 한다고 한다', { hp: -3, skill: 1 }, null, { rel: -1 })
      ] },
    { id: 'jiwoo3', who: 'jiwoo', stage: 'y12', week: 26, tag: '친구', title: '{p:mate}의 작은 사무실', bubble: 'star',
      photo: '{p:mate}의 편집실 문 앞에서',
      text: '{p:mate}가 편집자 두 명과 작은 사무실을 열었습니다. 첫 번째 의뢰인으로 내 채널 이름을 걸어도 되느냐고 묻습니다.',
      choices: [
        C('좋다고 한다', { net: 2, subs: 600 }),
        C('개업 선물을 보낸다', { coin: -3, net: 1 }),
        C('사무실에 놀러 간다', { hp: 2, net: 1 })
      ] },
    /* 한 매니저 */
    { id: 'han1', who: 'han', stage: 'y4', week: 26, tag: '소속사', title: '첫 연락', bubble: 'note',
      text: '한울 크리에이터스 {p:agency}가 메일을 보냈습니다. 채널 이야기를 한번 나눠 보자는 내용입니다.',
      choices: [
        C('미팅에 간다', { hp: -2, net: 2 }),
        C('메일로 먼저 묻는다', { hp: -1, trust: 1 }),
        C('나중에 답한다', { hp: 1 })
      ] },
    { id: 'han2', who: 'han', stage: 'y8', week: 22, tag: '소속사', title: '업로드 간격', bubble: 'sweat',
      text: '{p:agency}가 최근 두 달 업로드 간격이 들쭉날쭉하다고 알려 줍니다. 광고주는 일정이 일정한 채널을 먼저 찾는다고 합니다.',
      choices: [
        C('요일을 하나로 정한다', { hp: -3, trust: 2 }),
        C('분량을 줄여 맞춘다', { hp: -1, skill: -0.5, trust: 1 }),
        C('지금 방식대로 간다', { hp: 1, trust: -1 })
      ] },
    { id: 'han3', who: 'han', stage: 'y12', week: 8, tag: '소속사', title: '재계약 면담', bubble: 'ask', cond: function (S) { return S.path === 'mcn'; },
      text: '계약 만료를 앞두고 {p:agency}와 면담합니다. 다음 계약에서는 수익 배분 비율을 다시 정하자고 합니다.',
      choices: [
        C('조건을 꼼꼼히 따진다', { hp: -3, coin: 6 }),
        C('이대로 이어 간다', { hp: 1 }),
        C('독립 운영을 말해 본다', { hp: -2, net: 1, chara: 1 })
      ] },
    /* 새벽두시 */
    { id: 'dawn1', who: 'dawn', stage: 'y1', week: 38, tag: '시청자', title: '첫 댓글의 주인', bubble: 'heart',
      text: '닉네임 {p:student}가 올린 지 몇 달 된 영상에 또 댓글을 남겼습니다. 숙제하다가 봤는데 다음 편이 언제 나오느냐는 질문입니다.',
      choices: [
        C('다음 편 날짜를 알려 준다', { hp: -1, trust: 2 }),
        C('주제 의견을 묻는다', { hp: -1, trust: 1, chara: 0.5 }),
        C('하트만 누른다', { trust: 0.5 })
      ] },
    { id: 'dawn2', who: 'dawn', stage: 'y6', week: 30, tag: '시청자', title: '시험 기간의 쪽지', bubble: 'ask',
      text: '{p:student}가 대학 입시를 준비한다며 영상 만드는 일이 어떤 직업이냐고 묻습니다. 길게 쓴 글입니다.',
      choices: [
        C('긴 답장을 쓴다', { hp: -3, trust: 3 }),
        C('좋은 영상 두 편을 권한다', { hp: -1, trust: 1 }),
        C('공부가 먼저라고 한다', { chara: 0.5, trust: 1 })
      ] },
    { id: 'dawn3', who: 'dawn', stage: 'y12', week: 14, tag: '시청자', title: '{p:student}의 첫 채널', bubble: 'star',
      photo: '{p:student}의 첫 영상 화면',
      text: '대학생이 된 {p:student}가 자기 채널을 열었다며 링크를 보냈습니다. 첫 영상 설명란에 내 채널 이름이 적혀 있습니다.',
      choices: [
        C('첫 댓글을 단다', { trust: 2, subs: 300 }),
        C('영상 의견을 보낸다', { hp: -2, trust: 1, net: 2 }, null, { flag: 'dawnAdvice' }),
        C('커뮤니티에 소개한다', { hp: -1, subs: 500 }, [O(0.6, { trust: 1 }, '소개 글에 축하 댓글이 이어졌습니다.'), O(0.4, { trust: -2 }, '구독자 일부가 지인 밀어주기라는 댓글을 달았습니다.')])
      ] }
  ];

  M.WEEKEND = {
    weeks: [4, 14, 34], head: '이번 주말',
    opts: [
      { id: 'sleep', name: '푹 자기', icon: 'rest', track: 'rest', fx: { hp: 8 }, bubble: 'sleepy',
        lines: ['알람을 끄고 점심때까지 잤습니다.', '편집 프로그램을 켜지 않고 하루를 보냈습니다.', '꿈속에서도 자막을 달고 있었습니다.'] },
      { id: 'walk', name: '산책과 카페', icon: 'sun', track: 'hobby', fx: { hp: 5, coin: -1 }, bubble: 'music',
        lines: ['카메라 없이 동네를 한 바퀴 걸었습니다.', '카페 창가에서 휴대폰 대신 책을 폈습니다.', '걷다가 다음 영상 첫 문장이 떠올라 메모했습니다.'] },
      { id: 'watch', name: '다른 채널 영상 보기', icon: 'star', track: 'hobby', fx: { hp: 4, skill: 0.5 }, bubble: 'laugh',
        lines: ['조회가 높은 영상의 첫 30초를 돌려 보며 메모했습니다.', '구독자가 적은 채널에서 좋은 편집을 찾았습니다.', '재미있어서 내 영상 편집할 시간을 다 썼습니다.'] },
      { id: 'meetup', name: '크리에이터 모임', icon: 'team', track: 'people', fx: { hp: 2, net: 1, coin: -1 }, bubble: 'laugh',
        lines: ['서로 최근 영상을 보여 주며 의견을 나눴습니다.', '다들 알고리즘 이야기를 한참 하다 웃었습니다.', '옆자리 사람에게 조명 배치 방법을 배웠습니다.'] },
      { id: 'family', name: '가족 밥상', icon: 'heart', track: 'people', fx: { hp: 5, coin: -1 }, bubble: 'heart',
        lines: ['엄마가 내 채널 구독자가 몇 명이냐고 물었습니다.', '조카가 내 영상을 틀어 놓고 따라 말했습니다.', '밥그릇이 비기도 전에 반찬이 다시 올라왔습니다.'] },
      { id: 'course', name: '촬영·편집 강의', icon: 'cap', track: 'learn', fx: { skill: 2, hp: -3 }, bubble: 'idea',
        lines: ['색 보정 강의를 듣고 지난 영상에 적용해 봤습니다.', '컷 전환 강의를 배속으로 듣다가 필요한 부분에서 멈췄습니다.', '졸다가 눈을 뜨니 강의가 끝나 있었습니다.'] }
    ]
  };

  M.HOBBY_END = {
    hobby: '주말에는 산책을 하거나 다른 채널 영상을 보며 편집 방법을 메모했습니다.',
    people: '크리에이터 모임과 가족이 있어서 조회가 줄어든 달에도 이야기할 사람이 있었습니다.',
    learn: '주말마다 촬영과 편집 강의를 들으며 배운 것을 영상에 적용했습니다.',
    rest: '주말에 쉬는 날을 챙긴 덕에 오래 이어 갔습니다.'
  };

  M.DAYS = [].concat(
    days([
      { id: 'firstpay', stages: ['y3', 'y4', 'y5'], week: 10, needYpp: true, once: 'firstpay', name: '첫 정산 받는 날', dress: 'firstpay',
        photo: '첫 채널 수입이 찍힌 통장 화면', news: '첫 채널 수입이 들어왔습니다. 커피 한 잔 값은 되었습니다.',
        steps: [
          { light: false, text: '튜브온에서 첫 정산 알림이 왔습니다. 통장에 들어온 돈은 광고 수익이 처음 쌓인 달의 합입니다.',
            choices: [C('금액을 캡처해 커뮤니티에 고맙다고 올린다', { hp: -1, trust: 2 }), C('바로 장비에 쓴다', { coin: -3, skill: 1.5 }), C('통장에 그대로 둔다', { coin: 2 })] },
          { text: '정산 내역에는 세금으로 먼저 떼는 돈이 따로 적혀 있습니다. 내년 5월에 신고할 일이 생겼습니다.',
            choices: [C('내역을 파일로 정리한다', { hp: -2, coin: 2 }), C('나중에 보기로 한다', { hp: 1 }, [O(0.6, {}, '정산 알림은 메일함에 그대로 두었습니다.'), O(0.4, { hp: -4 }, '세금 신고 준비 때 지난 정산 내역을 찾느라 주말 하루를 썼습니다.', { delay: 20 })]), C('아는 사람에게 묻는다', { net: 2, hp: -1 })] }
        ] },
      { id: 'live1000', stages: ['y2', 'y3', 'y4'], week: 12, minSubs: 1000, once: 'live1000', name: '구독자 1,000명 기념 라이브', dress: 'live',
        photo: '1,000명 기념 라이브 화면 앞에서', news: '라이브가 끝났습니다. 동시 접속은 마흔 명을 넘지 못했지만 채팅은 끝까지 올라왔습니다.',
        steps: [
          { light: false, text: '구독자 1,000명이 되어 첫 라이브를 합니다. 접속자는 서른 명 남짓, 채팅이 천천히 올라옵니다.',
            choices: [C('채팅 이름을 불러 준다', { hp: -2, trust: 2 }), C('준비한 순서대로 한다', { chara: 0.5, hp: 1 }), C('질문 시간을 연다', { hp: -2, trust: 1, skill: 1.5 }, null, { note: '받은 질문이 다음 영상 주제가 됨' })] },
          { light: false, text: '한 시청자가 첫 영상부터 다 봤다며 좋아하는 장면을 말합니다. 나도 잊고 있던 장면입니다.',
            choices: [C('그 장면 이야기를 한다', { trust: 2, hp: -1 }), C('고맙다고만 한다', { hp: 1 }), C('다시 찍어 보겠다고 한다', { skill: 1.5, hp: -2 }, null, { note: '다음 영상 하나가 그 장면 다시 찍기가 됨' })] }
        ] },
      { id: 'expo', stages: ['y4', 'y8'], week: 30, name: '크리에이터 행사', dress: 'meet',
        photo: '크리에이터 행사장 부스 앞에서', news: '행사가 끝났습니다. 명함 스무 장을 받았고 발표 시간은 8분이었습니다.',
        steps: [
          { text: '크리에이터 행사장 부스 한 칸을 받았습니다. 지나가던 사람이 내 채널 이름을 보고 걸음을 멈춥니다.',
            choices: [C('먼저 인사를 건넨다', { hp: -2, net: 2 }), C('영상을 틀어 둔다', { hp: -1, trust: 1 }), C('명함을 나눠 준다', { coin: -1, net: 1 })] },
          { text: '짧은 발표 순서가 돌아왔습니다. 준비한 슬라이드 열 장 가운데 몇 장을 줄여야 합니다.',
            choices: [C('핵심만 말한다', { skill: 0.5, chara: 1 }), C('준비한 대로 다 말한다', { hp: -2, trust: 1 }), C('질문을 먼저 받는다', { net: 1, trust: 1 })] }
        ] },
      { id: 'silver', stages: ['y6', 'y8', 'y10', 'y12'], week: 26, minSubs: 100000, once: 'silver', name: '10만 구독 기념패 받는 날', dress: 'silver',
        photo: '10만 구독 기념패를 든 모습', news: '기념패가 책상 위에 올라왔습니다. 택배 상자는 아직 열어 두었습니다.',
        steps: [
          { text: '튜브온에서 10만 구독 기념패가 택배로 왔습니다. 상자를 열기 전에 포장 영상을 찍을지 정해야 합니다.',
            choices: [C('개봉 영상을 찍는다', { hp: -2, subs: 800, chara: 0.5 }), C('조용히 연다', { hp: 1 }), C('편집자에게 먼저 보여 준다', { net: 1 })] },
          { text: '기념패를 놓을 자리를 고릅니다. 첫 영상을 찍던 방 한구석이 가장 눈에 잘 들어옵니다.',
            choices: [C('촬영 배경에 둔다', { trust: 1, chara: 0.5 }), C('책상 위에 둔다', { hp: 1 }), C('본가에 보낸다', { hp: 1, net: 1 })] }
        ] },
      { id: 'fanmeet', stages: ['y10', 'y12'], week: 36, minSubs: 20000, name: '구독자 모임', dress: 'fanmeet',
        photo: '구독자 모임에서 함께 찍은 사진', news: '모임이 끝났습니다. 첫 영상부터 본 구독자 세 명이 끝까지 남아 있었습니다.',
        steps: [
          { text: '작은 공간을 빌려 구독자 모임을 엽니다. 서른 명이 왔고 이름표에 닉네임이 적혀 있습니다.',
            choices: [C('한 명씩 인사한다', { hp: -3, trust: 3 }), C('질문을 받는다', { hp: -2, trust: 2, chara: 0.5 }), C('같이 영상을 본다', { trust: 1, hp: -1 })] },
          { text: '마지막에 한 구독자가 앞으로 어떤 영상을 만들 거냐고 묻습니다. 계획은 아직 정리되지 않았습니다.',
            choices: [C('솔직하게 말한다', { trust: 2 }), C('다음 영상 주제를 알려 준다', { chara: 0.5, trust: 1 }), C('투표로 정한다', { trust: 1, net: 1 })] }
        ] }
    ])
  );

  M.PHOTO_TEXT = { first: '처음으로 올해 목표를 이룬 날', deco: '{name}{을} 들인 날' };

  root.YOUTUBER_MORE = M;
  if (isNode) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
