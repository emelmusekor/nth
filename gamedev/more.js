/* 첫 출시 · 통장·물건·사람·주말·행사 날. 문구와 숫자는 이 파일에서 고칩니다. 전역 GAMEDEV_MORE.
 * 주 번호는 pack.js 와 같은 0부터 센 주(3월 첫 주 = 0). 한 해 48주, 휴가는 8월(20~23)과 2월(44~47).
 * role 은 장면 속 자리 키: manager(낮 직장 윤 팀장), peer(그림 그리는 친구 도현), agency(퍼블리셔 서 PD), learner(첫 팬 하람).
 * 지갑은 통장과 같은 것입니다(S.coin). 달마다 드나드는 돈은 data.js 의 PAY·SALES 를 따릅니다.
 * 회사·스토어·사람 이름은 모두 지어낸 것입니다. */
(function (root) {
  var isNode = typeof module !== 'undefined' && module.exports;
  function O(p, fx, news, extra) { var o = { p: p, fx: fx, news: news }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
  function C(label, fx, out, extra) { var c = { label: label, fx: fx }; if (out) c.out = out; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  function days(list) { var r = []; list.forEach(function (d) { d.stages.forEach(function (st) { var x = {}; for (var k in d) x[k] = d[k]; delete x.stages; x.id = d.id + '_' + st; x.stage = st; r.push(x); }); }); return r; }

  var M = {};

  M.WALLET = {
    name: '통장', unit: '만 원',
    perYear: function (S) { var i = (S && S.si) || 0; return Math.round(10 + Math.min(i, 8) * 3); },
    note: '월급과 판매 수익이 달마다 들어오고 생활비가 나갑니다.'
  };

  M.SHOP = [
    { id: 'plant', name: '책상 화분', price: 2, fromStage: 'y1', line: '모니터 옆 초록색 하나.', eff: '7주에 체력 +1', mod: { regen: 0.15 } },
    { id: 'mug', name: '큰 머그컵', price: 2, fromStage: 'y1', line: '커피 두 잔이 한 번에 들어갑니다.', eff: '평가·제보 답하기에 드는 체력 8% 줄어듦', mod: { cost: { reply: 0.92 } } },
    { id: 'lamp', name: '스탠드 조명', price: 5, fromStage: 'y1', line: '밤에 켜 두면 화면이 덜 눈부십니다.', eff: '홍보·스토어 페이지 마감 +1주', mod: { dueTask: { post: 1 } } },
    { id: 'keyboard', name: '기계식 키보드', price: 12, fromStage: 'y2', line: '누를 때마다 딸깍 소리가 납니다.', eff: '버그 잡기 일이 8% 덜 생김', mod: { rate: { bug: 0.92 } } },
    { id: 'headset', name: '헤드셋', price: 10, fromStage: 'y2', line: '효과음 한 칸 차이가 들립니다.', eff: '해 첫 주 플레이어 반응 +4', mod: { start: { fans: 4 } } },
    { id: 'whiteboard', name: '벽 화이트보드', price: 6, fromStage: 'y2', line: '할 일 목록을 손으로 지웁니다.', eff: '버그 잡기에 드는 체력 15% 줄어듦', mod: { cost: { bug: 0.85 } } },
    { id: 'monitor2', name: '두 번째 모니터', price: 25, fromStage: 'y3', line: '한쪽에는 코드, 한쪽에는 게임.', eff: '코드 상태 8주에 +1', mod: { gain: { code: 0.12 } } },
    { id: 'chair', name: '허리 받치는 의자', price: 30, fromStage: 'y3', line: '열두 시간 앉아도 허리가 버팁니다.', eff: '5주에 체력 +1', mod: { regen: 0.2 } },
    { id: 'pad', name: '게임 패드 묶음', price: 9, fromStage: 'y4', line: '친구가 와도 같이 시험할 수 있습니다.', eff: '빨리 넘길 때 생기는 위험 15% 줄어듦', mod: { risk: 0.85 } },
    { id: 'testphone', name: '시험용 중고 휴대폰', price: 20, fromStage: 'y4', line: '오래된 기종에서 깨지는 글자를 미리 봅니다.', eff: '플레이어 반응 8주에 +1', mod: { gain: { fans: 0.12 } } },
    { id: 'standdesk', name: '높이 조절 책상', price: 45, fromStage: 'y5', line: '오후에는 서서 코드를 읽습니다.', eff: '기능 만들기에 드는 체력 10% 줄어듦', mod: { cost: { make: 0.9 } } },
    { id: 'pc', name: '새 데스크톱', price: 150, fromStage: 'y6', line: '빌드가 3분에서 40초로 줄었습니다.', eff: '개발력 8주에 +1', mod: { gain: { skill: 0.12 } } }
  ];

  M.PEOPLE = [
    { id: 'yun', role: 'manager', name: '{p:manager}', line: '낮 직장 한빛물류 운영팀 팀장. 퇴근 시간은 칼같이 지킵니다.' },
    { id: 'dohyun', role: 'peer', name: '{p:mate}', line: '대학 동기. 낮에는 디자인 회사, 밤에는 도트 그림을 그립니다.' },
    { id: 'seo', role: 'agency', name: '{p:agency}', line: '인디 퍼블리셔 바람개비 게임즈 담당자. 일정표를 먼저 묻습니다.' },
    { id: 'haram', role: 'learner', name: '{p:learner}', line: '첫 게임에 첫 댓글을 단 중학생. 버그 제보가 누구보다 빠릅니다.' }
  ];

  M.ARCS = [
    /* 윤 팀장 */
    { id: 'yun1', who: 'yun', stage: 'y1', week: 19, tag: '낮 직장', title: '정시 퇴근', bubble: 'idea',
      text: '{p:manager}이 여섯 시가 되자 "오늘 일 다 했으면 들어가요" 하고 먼저 일어납니다. 책상에는 내일 볼 보고서가 남아 있습니다.',
      choices: [
        C('보고서를 끝내고 간다', { hp: -3, skill: -0.5, coin: 5 }, null, { flag: 'yunReport' }),
        C('바로 퇴근해 개발한다', { hp: -1, skill: 1 }, null, { flag: 'yunLeave' }),
        C('내일 아침 일찍 온다', { hp: -2, coin: 2 })
      ] },
    { id: 'yun2', who: 'yun', stage: 'y5', week: 15, tag: '낮 직장', title: '사내 앱 부탁', bubble: 'ask',
      alt: [
        { when: function (S) { return !!S.flags.yunLeave; }, text: '{p:manager}이 창고 재고를 세는 작은 앱을 만들어 줄 수 있느냐고 묻습니다. 정시에 퇴근해 게임을 만드는 걸 회사 사람들도 다 압니다.' },
        { when: function (S) { return !!S.flags.yunReport; }, text: '{p:manager}이 창고 재고를 세는 작은 앱을 만들어 줄 수 있느냐고 묻습니다. 보고서를 끝내고 가던 사람이라 믿고 맡기려는 눈치입니다.' }
      ],
      text: '{p:manager}이 창고 재고를 세는 작은 앱을 만들어 줄 수 있느냐고 묻습니다. 게임 만드는 걸 회사 사람들도 다 압니다.',
      choices: [
        C('주말에 만들어 준다', { hp: -5, skill: 1, coin: 10 }, null, { flag: 'yunApp' }),
        C('도구만 알려 준다', { hp: -1 }, [O(0.6, { skill: 0.5 }, '팀장님이 직접 만들어 보고 자랑했습니다.'), O(0.4, { hp: -2 }, '결국 저녁마다 질문 전화가 왔습니다.')]),
        C('정중히 거절한다', { hp: 1 })
      ] },
    { id: 'yun3', who: 'yun', stage: 'y10', week: 20, tag: '낮 직장', title: '{p:manager}의 메일', bubble: 'heart',
      alt: [
        { when: function (S) { return !!S.flags.yunApp; }, text: '퇴직한 {p:manager}이 메일을 보냈습니다. 내가 만들어 준 재고 앱을 후임이 아직 쓴다고 합니다. 손주가 내 게임을 하는 사진도 붙어 있습니다. "그때 정시 퇴근 시키길 잘했네" 라고 적었습니다.' }
      ],
      photo: '{p:manager}이 보낸 아이 사진과 게임 화면',
      text: '퇴직한 {p:manager}이 메일을 보냈습니다. 손주가 내 게임을 하는 사진이 붙어 있습니다. "그때 정시 퇴근 시키길 잘했네" 라고 적었습니다.',
      choices: [
        C('긴 답장을 쓴다', { hp: -1, fans: 2 }),
        C('새 게임 열쇠를 보낸다', { fans: 3 }),
        C('사진을 책상에 붙인다', { hp: 2 })
      ] },
    /* 도현 */
    { id: 'dohyun1', who: 'dohyun', stage: 'y2', week: 20, tag: '친구', title: '잼 팀 이름', bubble: 'laugh',
      text: '{p:mate}이 다음 게임잼에 같이 나가자며 팀 이름부터 정하자고 합니다. 후보가 열 개입니다.',
      choices: [
        C('같이 나간다', { hp: -3, fans: 1, skill: 1 }, null, { flag: 'jamTeam' }),
        C('이름만 지어 준다', { hp: 1 }),
        C('혼자 나가 보겠다 한다', { hp: -3, skill: 2 }, null, { rel: -1 })
      ] },
    { id: 'dohyun2', who: 'dohyun', stage: 'y6', week: 18, tag: '친구', title: '{p:mate}의 그림 폴더', bubble: 'ask',
      alt: [
        { when: function (S) { return !!S.flags.jamTeam; }, text: '{p:mate}이 그동안 그린 배경 그림 폴더를 보여 줍니다. 같이 나간 게임잼에서 쓴 그림도 들어 있습니다. 어디에도 쓰이지 않은 그림이 이백 장입니다.' }
      ],
      text: '{p:mate}이 그동안 그린 배경 그림 폴더를 보여 줍니다. 어디에도 쓰이지 않은 그림이 이백 장입니다.',
      choices: [
        C('다음 게임에 쓰자고 한다', { hp: -2, fans: 2 }, null, { flag: 'useArt' }),
        C('에셋으로 팔아 보자 한다', { hp: -3 }, [O(0.5, { coin: 30 }, '에셋 묶음이 한 달에 몇 개씩 팔리기 시작했습니다.'), O(0.5, {}, '아직 팔린 것이 없습니다.')]),
        C('그림만 오래 구경한다', { hp: 2 })
      ] },
    { id: 'dohyun3', who: 'dohyun', stage: 'y12', week: 22, tag: '친구', title: '처음 그린 고양이', bubble: 'heart',
      alt: [
        { when: function (S) { return !!S.flags.paidArt; }, text: '{p:mate}이 1년차에 그려 준 고양이 그림 원본을 액자에 넣어 왔습니다. 액자 뒤에는 그때 적어 둔 쓰는 범위 종이가 붙어 있습니다. 귀 한쪽 색이 다릅니다.' },
        { when: function (S) { return !!S.flags.hiredDohyun; }, text: '{p:mate}이 1년차에 그려 준 고양이 그림 원본을 액자에 넣어 왔습니다. 같이 일해 온 사이라 귀 한쪽 색이 다른 것도 웃으며 말합니다.' },
        { when: function (S) { return !!S.flags.useArt; }, text: '{p:mate}이 1년차에 그려 준 고양이 그림 원본을 액자에 넣어 왔습니다. 다음 게임에 쓰자던 배경 그림은 지금도 게임 안에 있습니다. 귀 한쪽 색이 다릅니다.' }
      ],
      photo: '{p:mate}이 처음 그려 준 고양이 그림',
      text: '{p:mate}이 1년차에 그려 준 고양이 그림 원본을 액자에 넣어 왔습니다. 귀 한쪽 색이 다릅니다. 그때는 몰랐습니다.',
      choices: [
        C('작업실 벽에 건다', { hp: 2, fans: 1 }),
        C('그때 이야기를 한다', { hp: 1, fans: 2 }),
        C('고친 판을 같이 그린다', { hp: -2, skill: 1, fans: 2 })
      ] },
    /* 서 PD */
    { id: 'seo1', who: 'seo', stage: 'y3', week: 14, tag: '퍼블리셔', title: '게임쇼에서 받은 명함', bubble: 'note',
      text: '{p:agency}가 체험판을 끝까지 해 보고 명함을 건넵니다. 출시 일정과 위시리스트 수를 먼저 묻습니다.',
      choices: [
        C('숫자를 그대로 말한다', { fans: 1 }, null, { flag: 'seoHonest' }),
        C('출시하고 다시 보자 한다', { hp: 1 }),
        C('스토어 페이지를 같이 본다', { hp: -2, wish: 120 })
      ] },
    { id: 'seo2', who: 'seo', stage: 'y8', week: 18, tag: '퍼블리셔', title: '마일스톤 점검', bubble: 'sweat',
      alt: [
        { when: function (S) { return !!S.flags.seoHonest; }, text: '{p:agency}가 이번 마일스톤 빌드에서 약속한 기능 두 개가 빠졌다고 합니다. 처음 만났을 때 숫자를 그대로 말해 준 사람이라 이유부터 묻습니다. 다음 정산은 마일스톤을 채워야 나옵니다.' }
      ],
      text: '{p:agency}가 이번 마일스톤 빌드에서 약속한 기능 두 개가 빠졌다고 합니다. 다음 정산은 마일스톤을 채워야 나옵니다.',
      choices: [
        C('두 주 안에 채운다', { hp: -6, code: -1, coin: 20 }),
        C('범위를 다시 정하자 한다', { hp: -2 }, [O(0.6, { code: 2 }, '빠진 기능 하나를 다음 업데이트로 넘겼습니다.'), O(0.4, { fans: -1 }, '일정은 그대로이고 기능만 하나 줄었습니다.')]),
        C('있는 그대로 보여 준다', { hp: -1, fans: 1 })
      ] },
    { id: 'seo3', who: 'seo', stage: 'y12', week: 30, tag: '퍼블리셔', title: '{p:agency}의 독립', bubble: 'star',
      alt: [
        { when: function (S) { return !!S.flags.pub; }, text: '{p:agency}가 작은 퍼블리셔를 새로 차렸다며 첫 계약 상대로 나를 떠올렸다고 합니다. 이번에는 계약서를 같이 써 보자고 합니다.' },
        { when: function (S) { return !!S.flags.selfPub; }, text: '{p:agency}가 작은 퍼블리셔를 새로 차렸다며 첫 계약 상대로 나를 떠올렸다고 합니다. 혼자 낸 첫 게임을 계속 지켜봤다고 합니다.' }
      ],
      photo: '{p:agency}가 새로 차린 회사 간판 앞',
      text: '{p:agency}가 작은 퍼블리셔를 새로 차렸다며 첫 계약 상대로 나를 떠올렸다고 합니다.',
      choices: [
        C('축하 화분을 보낸다', { coin: -2, fans: 1 }),
        C('다음 게임 이야기를 한다', { hp: -2, skill: 1, fans: 2 }),
        C('개업식에 간다', { hp: -2, fans: 2 })
      ] },
    /* 하람 */
    { id: 'haram1', who: 'haram', stage: 'y2', week: 33, tag: '플레이어', title: '중학생의 버그 제보', bubble: 'ask',
      alt: [
        { when: function (S) { return !!S.flags.askedFeedback; }, text: '{p:learner}이 버그 제보를 보냈습니다. 작년에 내가 아쉬운 점을 물었을 때 답해 준 사람입니다. 어디서, 무엇을 눌렀더니, 어떻게 되었는지 세 줄로 정리되어 있습니다.' }
      ],
      text: '{p:learner}이 버그 제보를 보냈습니다. 어디서, 무엇을 눌렀더니, 어떻게 되었는지 세 줄로 정리되어 있습니다.',
      choices: [
        C('고맙다고 답하고 고친다', { hp: -3, code: 2, fans: 1 }),
        C('제보 양식을 만들어 쓴다', { hp: -2, code: 1, skill: 1 }, null, { flag: 'haramForm' }),
        C('크레딧에 이름을 넣는다', { fans: 3 }, null, { flag: 'haramCredit' })
      ] },
    { id: 'haram2', who: 'haram', stage: 'y6', week: 33, tag: '플레이어', title: '고등학생 {p:learner}의 질문', bubble: 'idea',
      alt: [
        { when: function (S) { return !!S.flags.haramForm; }, text: '고등학생이 된 {p:learner}이 자기도 AI로 게임을 만들고 있다며 오류 화면을 보냅니다. 예전에 내가 만든 제보 양식 그대로 정리한 글입니다.' }
      ],
      text: '고등학생이 된 {p:learner}이 자기도 AI로 게임을 만들고 있다며 오류 화면을 보냅니다. 내가 4년 전에 본 오류와 같습니다.',
      choices: [
        C('고치는 법을 알려 준다', { hp: -2, fans: 2 }),
        C('오류 읽는 법부터 알려 준다', { hp: -3, fans: 2, skill: 0.5 }),
        C('개발자 모임을 소개한다', { fans: 1 })
      ] },
    { id: 'haram3', who: 'haram', stage: 'y12', week: 6, tag: '플레이어', title: '{p:learner}의 첫 게임', bubble: 'star',
      alt: [
        { when: function (S) { return !!S.flags.haramCredit; }, text: '대학생이 된 {p:learner}이 첫 게임 출시 예정 페이지를 열었다고 알려 왔습니다. 감사 인사 칸에 내 이름이 있습니다. 내 게임 크레딧에 {p:learner}의 이름을 넣었던 일도 적혀 있습니다.' }
      ],
      photo: '{p:learner}의 첫 게임 스토어 페이지',
      text: '대학생이 된 {p:learner}이 첫 게임 출시 예정 페이지를 열었다고 알려 왔습니다. 감사 인사 칸에 내 이름이 있습니다.',
      choices: [
        C('제일 먼저 찜한다', { fans: 2 }),
        C('개발 일지에 소개한다', { hp: -1, fans: 3 }),
        C('체험판을 해 보고 의견을 보낸다', { hp: -3, fans: 2, skill: 1 })
      ] }
  ];

  M.LEAN = {
    row: '올해 고른 쪽',
    axes: { code: 'craft', wish: 'people' },
    self:   { name: '내 몫 지키기', pre: '몸과 통장을 챙긴', line: '무리한 일정은 줄이고 몸과 통장을 먼저 지키며 12년을 이어 갔습니다.' },
    people: { name: '플레이어 먼저', pre: '플레이어를 먼저 본', line: '댓글과 버그 제보에 먼저 답하며 게임을 만들어 왔습니다.' },
    craft:  { name: '실력 쌓기', pre: '코드를 깊이 판', line: '당장의 반응보다 코드와 개발력이 쌓이는 쪽을 자주 골랐습니다.' },
    rule:   { name: '규정 지키기', pre: '약속을 지킨', line: '신고서와 계약서, 사용 범위처럼 적어 둘 것은 적어 가며 게임을 냈습니다.' },
    even:   { name: '두루 살피기', pre: '이것저것 살핀', line: '몸, 플레이어, 코드, 약속을 한쪽으로 몰지 않고 그때그때 살폈습니다.' },
    // v18: 성향 앞말이 칭호와 겹치거나 부딪치는 조합만 따로 준다
    fix: {
      'people|출시하지 못한 개발자': '만들고 싶은 게임을 오래 붙든',
      'rule|출시하지 못한 개발자': '신고와 서류를 챙긴',
      'craft|코드를 읽고 고칠 줄 아는 개발자': '손을 오래 움직인',
      'craft|버그가 적은 게임을 만드는 개발자': '한 줄씩 확인해 온',
      'self|통장을 지켜 낸 개발자': '몸을 먼저 챙긴',
      'self|쉬어 가며 12년을 만든 개발자': '통장과 일정을 챙긴'
    }
  };

  M.WEEKEND = {
    weeks: [14, 30, 44], head: '이번 주말',
    opts: [
      { id: 'sleep', name: '푹 자기', icon: 'rest', track: 'rest', fx: { hp: 8 }, bubble: 'sleepy',
        lines: ['알람을 끄고 두 번 더 잤습니다.', '토요일은 해가 높이 뜬 뒤에야 시작했습니다.', '꿈에서도 오류 문구를 읽고 있었습니다.'] },
      { id: 'walk', name: '산책과 카페', icon: 'sun', track: 'hobby', fx: { hp: 5, coin: -1 }, bubble: 'music',
        lines: ['카페 구석 자리에서 노트북 대신 소설책을 폈습니다.', '공원 벤치에서 비둘기 네 마리를 세었습니다.', '걷다가 다음 스테이지 모양이 떠올라 메모했습니다.'] },
      { id: 'play', name: '남의 게임 하기', icon: 'star', track: 'hobby', fx: { hp: 4, skill: 0.5 }, bubble: 'laugh',
        lines: ['요즘 잘 팔리는 인디 게임을 처음부터 끝까지 했습니다.', '첫 1분 만에 조작을 알려 주는 방법을 공책에 적었습니다.', '재미있어서 개발할 시간을 다 써 버렸습니다.'] },
      { id: 'meetup', name: '개발자 모임', icon: 'team', track: 'people', fx: { hp: 2, code: 1, coin: -1 }, bubble: 'laugh',
        lines: ['서로 만든 게임을 돌려 하며 버그를 찾아 줬습니다.', '다들 AI가 지운 파일 이야기를 하며 웃었습니다.', '옆자리 사람에게 빌드 자동화 방법을 배웠습니다.'] },
      { id: 'family', name: '가족 밥상', icon: 'heart', track: 'people', fx: { hp: 5, coin: -1 }, bubble: 'heart',
        lines: ['엄마가 게임은 언제 나오느냐고 세 번 물었습니다.', '조카가 내 게임을 하다가 첫 판에서 울었습니다.', '밥그릇이 비기도 전에 반찬이 다시 올라왔습니다.'] },
      { id: 'course', name: '온라인 강의', icon: 'cap', track: 'learn', fx: { skill: 2, hp: -3 }, bubble: 'idea',
        lines: ['셰이더 강의를 배속으로 듣다가 필요한 부분에서 멈췄습니다.', '강의 예제를 내 게임에 붙여 봤습니다.', '졸다가 눈을 뜨니 영상이 끝나 있었습니다.'] }
    ]
  };

  M.HOBBY_END = {
    hobby: '주말에는 산책을 하거나 남의 게임을 하며 메모를 남겼습니다.',
    people: '개발자 모임과 가족이 있어서 판매가 멈춘 달에도 상의할 사람이 있었습니다.',
    learn: '주말에 들은 강의 노트가 폴더 하나를 채웠고 후배 개발자가 가끔 빌려 갑니다.',
    rest: '주말에 쉬는 날을 챙긴 덕에 오래 이어 갔습니다.'
  };

  M.DAYS = [].concat(
    days([
      { id: 'jam', stages: ['y2'], week: 7, name: '게임잼', dress: 'jam', photo: '게임잼 마지막 날 발표 화면 앞에서', news: '게임잼이 끝났습니다. 48시간 동안 잔 시간은 다섯 시간입니다.',
        steps: [
          { text: '게임잼 첫날 밤, 주제가 발표되었습니다. "무게". 같은 테이블 사람들이 벌써 종이에 그림을 그립니다.',
            choices: [C('상자 미는 게임을 떠올린다', { skill: 1 }), C('처음 보는 장르로 간다', { hp: -2, skill: 2 }), C('일단 잔다', { hp: 3 })] },
          { text: '발표 두 시간 전, 게임이 시작 화면에서 멈춥니다. AI에게 물어볼 시간도 빠듯합니다.',
            choices: [C('멈춘 곳만 막는다', { code: -1, fans: 1 }), C('오류 문구를 읽고 고친다', { hp: -3, code: 2 }), C('영상으로 발표한다', { fans: -1 }, [O(0.5, { fans: 2 }, '영상 발표가 오히려 깔끔했다는 말을 들었습니다.'), O(0.5, {}, '직접 해 보고 싶다는 사람이 많았습니다.')])] }
        ] },
      { id: 'jam2', stages: ['y5', 'y10'], week: 31, name: '게임잼', dress: 'jam', photo: '게임잼 시상 순간', news: '게임잼이 끝났습니다. 이번에는 처음부터 끝까지 게임이 멈추지 않았습니다.',
        steps: [
          { text: '이번 잼에는 처음 나온 사람이 많습니다. 옆자리 대학생이 AI 도구 설정을 몰라 헤맵니다.',
            choices: [C('설정을 도와준다', { hp: -2, fans: 2 }), C('내 게임에 집중한다', { skill: 1 }), C('같은 팀을 하자고 한다', { hp: -3, fans: 2, skill: 1 })] },
          { text: '심사 결과 발표입니다. 내 팀 이름이 불릴지 모릅니다.',
            choices: [C('담담하게 기다린다', {}, [O(0.4, { fans: 3 }, '1등으로 이름이 불렸습니다. 작은 트로피를 받았습니다.', { flag: 'jamWin' }), O(0.6, { skill: 1 }, '상은 못 받았지만 심사평을 받아 적었습니다.')]), C('다른 팀 게임을 해 본다', { skill: 1, fans: 1 }), C('뒤풀이 자리를 잡는다', { hp: 1 })] }
        ] },
      { id: 'fest', stages: ['y4', 'y8'], week: 13, name: '체험판 축제', dress: 'fest', photo: '체험판 축제 방송 화면', news: '체험판 축제가 끝났습니다. 위시리스트 숫자가 하루에 몇 번씩 바뀌었습니다.',
        steps: [
          { text: '플레이포트 신작 체험판 축제가 시작되었습니다. 개발자가 직접 하는 방송 시간이 30분 주어졌습니다.',
            choices: [C('직접 해 보이며 설명한다', { hp: -3, wish: 300 }), C('개발 과정을 보여 준다', { hp: -2, wish: 200, fans: 1 }), C('녹화 영상을 튼다', { wish: 120 })] },
          { text: '방송 채팅에 "체험판이 왜 이렇게 짧냐"는 말이 몇 번 올라옵니다.',
            choices: [C('출시판 분량을 말한다', { wish: 100 }), C('한 판을 더 열어 준다', { hp: -4, wish: 200, code: -1 }), C('웃고 넘어간다', { hp: 1 })] }
        ] },
      { id: 'expo', stages: ['y5', 'y10'], week: 34, name: '게임쇼', dress: 'expo', photo: '게임쇼 인디 부스에서 시연하는 사람들', news: '게임쇼가 끝났습니다. 패드 하나가 고장 나고 명함이 스무 장 늘었습니다.',
        steps: [
          { text: '부산 게임쇼 인디 부스 한 칸입니다. 시연용 컴퓨터 두 대 앞에 줄이 생기기 시작합니다.',
            choices: [C('옆에서 하나하나 설명한다', { hp: -4, fans: 2, wish: 150 }), C('설명 카드를 세워 둔다', { hp: -1, wish: 100 }), C('플레이하는 모습만 본다', { skill: 1 })] },
          { text: '초등학생 하나가 같은 판을 다섯 번째 하고 있습니다. 뒤에 선 사람들이 기다립니다.',
            choices: [C('끝까지 하게 둔다', { fans: 2, hp: -1 }), C('다음 사람에게 넘기게 한다', { wish: 80 }), C('스티커를 주고 보낸다', { coin: -1, fans: 1 })] }
        ] },
      { id: 'launch', stages: ['y4', 'y8'], week: 22, name: '출시일', dress: 'launch', photo: '출시 버튼을 누른 밤', news: '출시를 마쳤습니다. 첫 평가가 달리기까지 40분이 걸렸습니다.',
        steps: [
          { text: '출시일 밤입니다. 출시 단추를 누르기 전에 마지막 빌드를 한 번 더 확인할지 고민됩니다.',
            choices: [C('한 번 더 해 본다', { hp: -3, code: 2 }), C('바로 누른다', { hp: 1 }), C('친구와 같이 누른다', { fans: 1 })] },
          { text: '첫 구매 알림이 왔습니다. 첫 평가가 달리기까지 기다립니다.',
            choices: [C('새로고침을 계속한다', { hp: -2 }), C('공지 글을 쓴다', { hp: -1, fans: 2 }), C('일단 잔다', { hp: 4 })] }
        ] },
      { id: 'launch3', stages: ['y12'], week: 18, name: '출시일', dress: 'launch', photo: '세 번째 출시 밤의 책상', news: '출시를 마쳤습니다. 이번에는 첫 평가가 10분 만에 달렸습니다.',
        steps: [
          { text: '세 번째 출시일입니다. 위시리스트 알림을 받은 첫 게임 플레이어들이 몰려옵니다.',
            choices: [C('방송을 켜고 같이 본다', { hp: -3, fans: 3 }), C('조용히 버그 제보를 본다', { code: 2 }), C('예전 출시일 사진을 꺼낸다', { hp: 2 })] },
          { text: '출시 세 시간 뒤, 한 나라에서 결제가 안 된다는 제보가 옵니다.',
            choices: [C('스토어에 바로 문의한다', { hp: -2, fans: 1 }), C('공지로 먼저 알린다', { fans: 2 }), C('아침까지 기다린다', { hp: 2, fans: -1 })] }
        ] },
      { id: 'sale', stages: ['y5', 'y10'], week: 36, name: '겨울 세일', dress: 'launch', photo: '겨울 세일 첫날의 매출 그래프', news: '겨울 세일 첫 주가 지났습니다. 그래프가 평소보다 세 칸 높습니다.',
        steps: [
          { text: '플레이포트 겨울 세일이 시작됩니다. 할인율을 정해야 합니다. 지난 세일에는 30%였습니다.',
            choices: [C('30% 그대로', { coin: 10 }), C('50%로 크게', { coin: 20 }, [O(0.6, { wish: 100 }, '할인 목록 첫 화면에 걸렸습니다.'), O(0.4, { fans: -2 }, '제값 주고 산 사람이 아쉽다는 글을 남겼습니다.')]), C('할인하지 않는다', { fans: 1 })] },
          { text: '세일 첫날 밤, 오랜만에 평가가 열 개 넘게 달렸습니다.',
            choices: [C('하나하나 답한다', { hp: -3, fans: 3 }), C('고맙다는 공지를 쓴다', { hp: -1, fans: 2 }), C('그래프만 본다', { hp: 1 })] }
        ] },
      { id: 'move', stages: ['y6'], week: 8, name: '작업실 옮기는 날', dress: 'jam', photo: '새 작업실 첫날 책상', news: '짐을 다 옮겼습니다. 모니터 선 하나가 아직 상자 속 어딘가에 있습니다.',
        steps: [
          { text: '새 자리로 짐을 옮기는 날입니다. 모니터와 패드, 공책 열두 권이 상자 여섯 개에 들어갔습니다.',
            choices: [C('혼자 옮긴다', { hp: -4 }), C('친구를 부른다', { hp: -1, fans: 1 }), C('용달을 부른다', { coin: -8 })] },
          { text: '새 책상에 앉았습니다. 첫 빌드를 돌려 보니 소리가 나오지 않습니다.',
            choices: [C('선부터 다시 꽂는다', { hp: -1 }), C('설정을 하나씩 본다', { skill: 1 }), C('내일 하기로 한다', { hp: 2 })] }
        ] },
      { id: 'award', stages: ['y10', 'y12'], week: 42, name: '인디 게임 시상식', dress: 'award', photo: '시상식 객석에서 한 장', news: '시상식이 끝났습니다. 이름이 불리지 않아도 박수는 오래 쳤습니다.',
        steps: [
          { text: '인디 게임 시상식에 후보로 초대받았습니다. 재킷을 꺼내 입으니 어깨가 조금 낍니다.',
            choices: [C('맨 앞자리에 앉는다', { fans: 1 }), C('뒷자리에서 본다', { hp: 1 }), C('다른 후보와 인사한다', { fans: 2, hp: -1 })] },
          { text: '내 게임이 있는 부문의 결과 발표입니다.',
            choices: [C('손을 모으고 기다린다', {}, [O(0.4, { fans: 4 }, '이름이 불렸습니다. 소감은 두 문장이었습니다.', { flag: 'awarded' }), O(0.6, { fans: 1 }, '다른 게임이 받았습니다. 그 게임을 오늘 밤 사기로 했습니다.')]), C('수상작을 바로 찾아본다', { skill: 1 }), C('친구에게 문자를 보낸다', { hp: 1 })] }
        ] }
    ])
  );

  M.PHOTO_TEXT = { first: '처음으로 올해 목표를 이룬 날', deco: '{name}{을} 들인 날' };

  root.GAMEDEV_MORE = M;
  if (isNode) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
