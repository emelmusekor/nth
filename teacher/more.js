/* 첫 발령 · 4차에 더한 내용(지갑·물건·사람·주말·행사 날). 문구와 숫자는 이 파일에서 고칩니다. 전역 TEACHER_MORE.
 * 주 번호는 pack.js 와 같은 0부터 센 주(3월 첫 주 = 0). 한 해 48주, 방학은 8월(20~23)과 1월(40~43).
 * role 은 장면에서 그 사람이 보일 자리 키: kid(교실 아이), senior(옆 반 선생님), vice(교감 선생님). */
(function (root) {
  var isNode = typeof module !== 'undefined' && module.exports;
  function O(p, fx, news, extra) { var o = { p: p, fx: fx, news: news }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
  function C(label, fx, out, extra) { var c = { label: label, fx: fx }; if (out) c.out = out; if (extra) for (var k in extra) c[k] = extra[k]; return c; }
  function days(list) { var r = []; list.forEach(function (d) { d.stages.forEach(function (st) { var x = {}; for (var k in d) x[k] = d[k]; delete x.stages; x.id = d.id + '_' + st; x.stage = st; r.push(x); }); }); return r; }

  var M = {};

  /* ---------- 지갑 ---------- */
  M.WALLET = {
    name: '지갑', unit: '만 원',
    perYear: function (S) { var h = (S && S.cnt && S.cnt.hobong) || 9; return Math.round(6 + Math.min(h - 9, 28) * 0.35); },
    note: '월급에서 월세와 밥값을 내고 남은 돈이 한 해 동안 모입니다.'
  };

  /* ---------- 가게 ---------- */
  M.SHOP = [
    { id: 'pot', name: '창가 화분', price: 3, fromStage: 'y1', line: '교실 창가에 뭐라도 살아 있으면 좋겠어서.', eff: '7주에 체력 +1', mod: { regen: 0.15 } },
    { id: 'kettle', name: '전기 주전자와 머그', price: 4, fromStage: 'y1', line: '전화 받기 전에 따뜻한 물부터.', eff: '학부모 문의에 드는 체력 8% 줄어듦', mod: { cost: { parent: 0.92 } } },
    { id: 'stickers', name: '칭찬 스티커판', price: 3, fromStage: 'y1', line: '이름 칸마다 별이 하나씩 늘어 가는 판.', eff: '생활지도를 제대로 하면 아이들 신뢰 +1', mod: { goodBonus: { guide: { kid: 1 } } } },
    { id: 'books', name: '학급문고', price: 8, fromStage: 'y2', line: '쉬는 시간에 책 읽는 아이가 한 명만 생겨도 성공.', eff: '수업력 10주에 +1', mod: { gain: { skill: 0.1 } } },
    { id: 'fish', name: '구피 어항', price: 6, fromStage: 'y2', line: '아이들이 먹이 당번 싸움을 시작했습니다.', eff: '아이들 신뢰 10주에 +1', mod: { gain: { kid: 0.1 } } },
    { id: 'rug', name: '읽기 매트와 쿠션', price: 12, fromStage: 'y3', line: '신발은 벗고 올라오세요.', eff: '수업 준비에 드는 체력 10% 줄어듦', mod: { cost: { prep: 0.9 } } },
    { id: 'games', name: '보드게임 선반', price: 15, fromStage: 'y3', line: '비 오는 날 체육 대신 이걸로 버팁니다.', eff: '학부모 신뢰 10주에 +1', mod: { gain: { par: 0.1 } } },
    { id: 'photos', name: '우리 반 사진 벽', price: 10, fromStage: 'y4', line: '3월에 찍은 어색한 얼굴부터 붙였습니다.', eff: '해 첫 주 아이들 신뢰 +4', mod: { start: { kid: 4 } } },
    { id: 'cushion', name: '허리 쿠션 의자', price: 22, fromStage: 'y5', line: '허리가 먼저 알려 줬습니다.', eff: '4주에 체력 +1', mod: { regen: 0.25 } },
    { id: 'uke', name: '우쿨렐레', price: 18, fromStage: 'y5', line: '코드 세 개로 교무실 분위기가 바뀝니다.', eff: '교직원 신뢰 10주에 +1', mod: { gain: { staff: 0.1 } } },
    { id: 'bear', name: '반 마스코트 곰 인형', price: 14, fromStage: 'y8', line: '다툰 아이들이 곰 앞에서는 목소리가 작아집니다.', eff: '생활지도 일이 8% 덜 생김', mod: { rate: { guide: 0.92 } } },
    { id: 'printer', name: '내 프린터', price: 32, fromStage: 'y11', line: '공용 복사기 줄은 이제 안녕.', eff: '공문에 드는 체력 10% 줄어듦', mod: { cost: { doc: 0.9 } } }
  ];

  /* ---------- 사람 ---------- */
  M.PEOPLE = [
    { id: 'seoyun', role: 'kid', name: '서윤', line: '발표 시간이 되면 고개를 숙이는 아이.' },
    { id: 'geonwoo', role: 'kid', name: '건우', line: '쉬는 시간마다 누군가와 부딪치는 아이.' },
    { id: 'yoon', role: 'senior', name: '{p:senior}', line: '옆 반 선배. 복사기 사용법부터 알려 준 분.' },
    { id: 'vice', role: 'vice', name: '교감 선생님', line: '복도에서 가끔 먼저 말을 거시는 분.' }
  ];

  /* ---------- 사람 이야기(사람마다 세 토막) ---------- */
  M.ARCS = [
    /* 서윤 */
    { id: 'seoyun1', who: 'seoyun', stage: 'y2', week: 16, tag: '아이 하나', title: '손 안 드는 아이', bubble: 'dots',
      text: '서윤이는 질문을 받으면 고개를 숙입니다. 오늘 발표 순서가 서윤이 차례입니다.',
      choices: [
        C('차례를 뒤로 미룬다', { hp: -1, kid: 1 }, null, { flag: 'seoyun_wait', note: '서윤이가 숨을 돌림' }),
        C('쪽지로 읽게 한다', { hp: -3, skill: 1 }, [O(0.6, { kid: 3 }, '서윤이가 쪽지를 들고 작은 목소리로 읽었습니다.', { flag: 'seoyun_note' }), O(0.4, {}, '쪽지를 쥔 채 고개만 끄덕였습니다.')]),
        C('차례대로 시킨다', {}, [O(0.5, { kid: 4 }, '두 문장을 말하고 앉았습니다. 교실이 조용히 기다려 줬습니다.', { flag: 'seoyun_try' }), O(0.5, { kid: -4 }, '말을 못 하고 눈이 빨개졌습니다.')], { note: '다른 아이들과 같은 차례를 지킴' })
      ] },
    { id: 'seoyun2', who: 'seoyun', stage: 'y5', week: 26, tag: '졸업생', title: '교복 입은 서윤이', bubble: 'ask',
      text: '중학생이 된 서윤이가 점심시간에 교실 문 앞에 서 있습니다. 한참 머뭇거리다 학교가 힘들다고 말합니다.',
      alt: [
        { when: function (S) { return S.flags.seoyun_note; }, text: '중학생이 된 서윤이가 점심시간에 교실 문 앞에 서 있습니다. 쪽지를 쥐고 발표하던 그때처럼 한참 머뭇거리다 학교가 힘들다고 말합니다.' },
        { when: function (S) { return S.flags.seoyun_try; }, text: '중학생이 된 서윤이가 점심시간에 교실 문 앞에 서 있습니다. 떨면서도 두 문장을 말하고 앉던 그때처럼 한참 머뭇거리다 학교가 힘들다고 말합니다.' },
        { when: function (S) { return S.flags.seoyun_wait; }, text: '중학생이 된 서윤이가 점심시간에 교실 문 앞에 서 있습니다. 발표 차례를 미뤄 주던 그때처럼 한참 머뭇거리다 학교가 힘들다고 말합니다.' }
      ],
      choices: [
        C('차 한 잔 주고 듣는다', { hp: -4, skill: 1, kid: 1 }, [O(0.7, { kid: 3 }, '서윤이가 한 시간 가까이 이야기했습니다. 먼저 웃으며 일어났습니다.', { flag: 'seoyun_listen' }), O(0.3, { hp: -3 }, '이야기는 길었는데 결론은 나지 않았습니다.')], { lean: 'people' }),
        C('상담 선생님께 잇는다', { hp: -1 }, [O(0.7, { kid: 1 }, '서윤이가 상담실 문을 두드렸다고 문자가 왔습니다.'), O(0.3, {}, '서윤이는 떠넘긴 것 같다며 서운해했습니다.')]),
        C('"괜찮아질 거야"', { hp: 1, kid: -2 }, null, { note: '서윤이는 웃고 돌아갔습니다' }),
        C('그때 이야기를 꺼내며 천천히 묻는다', { hp: -2, skill: 1 }, [O(0.8, { kid: 3 }, '서윤이가 그때 이야기를 듣고 웃으며 학교 일을 털어놓았습니다.', { flag: 'seoyun_listen' }), O(0.2, {}, '서윤이는 고맙다고만 하고 돌아갔습니다.')], { lean: 'people', when: function (S) { return S.flags.seoyun_note || S.flags.seoyun_wait; } })
      ] },
    { id: 'seoyun3', who: 'seoyun', stage: 'y11', week: 20, tag: '제자', title: '스무 살 서윤', bubble: 'heart',
      photo: '서윤이가 교탁 앞에 처음 선 날',
      text: '교대에 간 서윤이가 방학에 찾아왔습니다. 스무 살입니다. 내년 참관 실습을 우리 반에서 하고 싶다고 합니다.',
      alt: [{ when: function (S) { return S.flags.seoyun_listen; }, text: '교대에 간 서윤이가 방학에 찾아왔습니다. 스무 살입니다. 중학교 때 교실 문 앞에서 이야기를 들어 준 일이 교대에 가는 데 힘이 됐다고 하며, 내년 참관 실습을 우리 반에서 하고 싶다고 합니다.' }],
      choices: [
        C('우리 반에서 하자', { hp: -4, skill: 3, kid: 2 }, null, { flag: 'seoyun_class' }),
        C('다른 반도 보라 권한다', { staff: 2, skill: 1, kid: -1 }),
        C('힘든 점도 말해 준다', { hp: -2 }, [O(0.5, { skill: 2 }, '서윤이가 이유를 처음 길게 말했습니다. 그래도 하겠답니다.'), O(0.5, { kid: -1 }, '서윤이가 잠깐 말이 없었습니다.')])
      ] },
    /* 건우 */
    { id: 'geonwoo1', who: 'geonwoo', stage: 'y1', week: 15, tag: '아이 하나', title: '쾅 닫힌 교실 문', bubble: 'angry',
      text: '건우가 문을 쾅 닫고 나가 복도에 앉았습니다. 수업 시작 종이 막 울렸습니다.',
      choices: [
        C('바로 따라 나간다', { hp: -5 }, [O(0.7, { kid: 6 }, '건우는 한참 말이 없다가 먼저 들어갔습니다.'), O(0.3, { kid: -3 }, '아이들이 5분 동안 기다렸습니다.')]),
        C('수업하고 쉬는 시간에', { hp: -1, kid: -2 }, [O(0.6, { kid: 2 }, '쉬는 시간에 건우가 먼저 와서 미안하다고 했습니다.', { flag: 'geonwoo_wait' }), O(0.4, { kid: -2 }, '건우는 끝까지 복도에 앉아 있었습니다.')]),
        C('옆 반에 잠깐 부탁', { hp: -1, staff: -1, kid: -1 }, [O(0.7, { kid: 2 }, '{p:senior}이 건우 옆에 앉아 주셨습니다.'), O(0.3, { staff: -1 }, '옆 반이 바쁜 날이었습니다.')])
      ] },
    { id: 'geonwoo2', who: 'geonwoo', stage: 'y4', week: 26, tag: '졸업생', title: '중학교 부반장', bubble: 'laugh',
      text: '교복 입은 건우가 교실 앞문으로 불쑥 들어옵니다. 부반장이 됐다며 쑥스럽게 웃고는 우리 반 아이 하나를 봐 달라고 합니다.',
      alt: [{ when: function (S) { return S.flags.geonwoo_wait; }, text: '교복 입은 건우가 교실 앞문으로 불쑥 들어옵니다. 쉬는 시간에 먼저 사과하러 왔던 때처럼 쑥스럽게 웃고는, 부반장이 됐다며 우리 반 아이 하나를 봐 달라고 합니다.' }],
      choices: [
        C('그 아이를 살펴본다', { hp: -3, kid: 2 }),
        C('건우에게 맡겨 본다', { hp: 1 }, [O(0.5, { kid: 3 }, '건우가 점심을 같이 먹어 줬다고 합니다.'), O(0.5, { kid: -2 }, '건우가 잊고 아무 말도 하지 않았습니다.')]),
        C('내 일이라고 웃는다', { skill: 1 }, null, { note: '건우가 어깨를 으쓱했습니다' }),
        C('"너라면 어떻게 하겠니" 하고 건우 생각부터 묻는다', { hp: -2, kid: 2 }, [O(0.7, { kid: 2 }, '건우가 그 아이에게 먼저 말을 걸어 보겠다고 했습니다.'), O(0.3, {}, '건우는 생각해 보겠다고만 했습니다.')], { when: function (S) { return S.flags.geonwoo_wait; } })
      ] },
    { id: 'geonwoo3', who: 'geonwoo', stage: 'y15', week: 26, tag: '제자', title: '교문 앞 음료수 상자', bubble: 'heart',
      photo: '복도에 앉아 있던 아이가 교문 앞에 서 있던 날',
      text: '제대한 건우가 교문 앞에서 기다립니다. 손에는 음료수 상자입니다. 복도에 앉혀 둔 날을 아직 기억한다고 합니다.',
      alt: [{ when: function (S) { return S.flags.geonwoo_wait; }, text: '제대한 건우가 교문 앞에서 기다립니다. 손에는 음료수 상자입니다. 복도에 앉아 있다가 쉬는 시간에 먼저 사과하러 갔던 날을 아직 기억한다고 합니다.' }],
      choices: [
        C('그날 이야기를 한다', { hp: -2, skill: 2 }, [O(0.7, { kid: 3 }, '건우가 그날 사실은 무서웠다고 말했습니다.'), O(0.3, {}, '둘 다 웃고 말았습니다.')]),
        C('음료수만 받는다', { hp: 2 }),
        C('운동장 벤치로 간다', { hp: -3, staff: 1 }, [O(0.6, { skill: 3 }, '건우가 앞으로 하고 싶은 일을 처음 말해 줬습니다.'), O(0.4, { hp: -2 }, '해가 질 때까지 이야기가 이어졌습니다.')])
      ] },
    /* {p:senior} */
    { id: 'yoon1', who: 'yoon', stage: 'y1', week: 7, tag: '동료', title: '같이 만든 시험지', bubble: 'note',
      text: '{p:senior}이 단원평가지를 같이 만들자고 합니다. 편하지만 우리 반 수준에 맞게 고칠 시간은 없습니다.',
      choices: [
        C('같이 만든다', { hp: 2, staff: 2, skill: -1 }, null, { flag: 'yoon_share' }),
        C('내 반 문항은 고친다', { hp: -5, skill: 2, staff: 1 }),
        C('번갈아 맡자고 한다', { hp: -2, staff: 1 }, [O(0.7, { staff: 2 }, '{p:senior}이 좋은 생각이라고 하셨습니다.'), O(0.3, { staff: -1 }, '{p:senior}은 조금 번거로워 보이셨습니다.')])
      ] },
    { id: 'yoon2', who: 'yoon', stage: 'y3', week: 26, tag: '동료', title: '복도에서 들은 말', bubble: 'sweat',
      text: '{p:senior}이 교무실에서 내 수업 이야기를 하셨다고 전해 들었습니다. 칭찬인지 흉인지 알 수 없습니다.',
      alt: [{ when: function (S) { return S.flags.yoon_share; }, text: '{p:senior}이 교무실에서 내 수업 이야기를 하셨다고 전해 들었습니다. 같이 만든 시험지를 그대로 쓴 일을 두고 하신 말씀인지 궁금합니다.' }],
      choices: [
        C('직접 물어본다', { hp: -3 }, [O(0.6, { staff: 3, skill: 1 }, '칭찬이었다고 합니다. 발문 순서를 좋게 보셨다고 해서 다음 시간에도 그렇게 했습니다.'), O(0.4, { staff: -3 }, '어색하게 말을 돌리셨습니다.')]),
        C('모른 척 인사한다', { hp: 1 }, null, { note: '무슨 말씀이었는지는 끝내 모름' }),
        C('커피를 건넨다', { coin: -2, staff: 2 }),
        C('같이 만든 시험지 이야기부터 꺼낸다', { hp: -2, staff: 2 }, [O(0.6, { staff: 2 }, '{p:senior}이 다음 시험지도 같이 보자고 하셨습니다.'), O(0.4, { staff: -1, skill: 1 }, '시험지를 그대로 쓴 일을 두고 하신 말씀이었습니다. 우리 반 문항은 따로 고쳐 보라고 하셨습니다.', { flag: 'yoonFix' })], { when: function (S) { return S.flags.yoon_share; } })
      ] },
    { id: 'yoon3', who: 'yoon', stage: 'y8', week: 6, tag: '동료', title: '전보 간 선배의 부탁', bubble: 'ask',
      photo: '{p:senior}과 마주 앉은 연수장 구석',
      text: '다른 학교로 전보 가신 {p:senior}을 연수장에서 만났습니다. 새 학교에서 부장을 맡아 일손이 모자란다고 합니다.',
      alt: [{ when: function (S) { return S.flags.yoon_share; }, text: '다른 학교로 전보 가신 {p:senior}을 연수장에서 만났습니다. 새 학교에서 부장을 맡아 일손이 모자란다고 하시며, 예전에 같이 만든 단원평가지 틀을 아직 쓰고 있다고 합니다.' }],
      choices: [
        C('도와 드린다', { hp: -6, staff: 5, skill: 1 }),
        C('밥을 산다', { coin: -3, staff: 2 }),
        C('다음에 하자고 한다', { hp: 1, staff: -2 }),
        C('같이 쓰던 평가지 틀을 정리해 보내 드린다', { hp: -2, staff: 3 }, null, { when: function (S) { return S.flags.yoon_share; } })
      ] },
    /* 교감 선생님 */
    { id: 'vice1', who: 'vice', stage: 'y3', week: 35, tag: '교감 선생님', title: '"내일 잠깐 보죠"', bubble: 'sweat',
      text: '교감 선생님이 수업을 한참 지켜보다 말없이 가셨습니다. 퇴근 무렵 메신저가 옵니다. 내일 잠깐 보자고.',
      choices: [
        C('먼저 찾아간다', { hp: -2 }, [O(0.7, { staff: 3 }, '수업이 좋았다는 말씀이었습니다. 한숨이 나왔습니다.'), O(0.3, { staff: 1 }, '창가 화분 얘기였습니다.')], { flag: 'viceEarly', lean: 'people' }),
        C('약속 시간을 기다린다', { hp: -3 }, [O(0.5, { staff: 2 }, '시간 맞춰 갔더니 차를 내주셨습니다.'), O(0.5, { hp: -3 }, '밤새 걱정만 했습니다.')]),
        C('옆 반에 물어본다', { staff: -1 }, [O(0.6, { staff: 1 }, '{p:senior}도 같은 메신저를 받았다고 합니다.'), O(0.4, {}, '다들 모르는 눈치였습니다. 밤이 길었습니다.')])
      ] },
    { id: 'vice2', who: 'vice', stage: 'y8', week: 35, tag: '교감 선생님', title: '불 켜진 교무실', bubble: 'sleepy',
      text: '밤 아홉 시, 교무실에 교감 선생님만 남아 계십니다. 오늘 민원 전화를 세 통 받으셨다고 합니다.',
      alt: [{ when: function (S) { return S.flags.viceEarly; }, text: '밤 아홉 시, 교무실에 교감 선생님만 남아 계십니다. 오늘 민원 전화를 세 통 받으셨다고 합니다. 예전에 내일 보자는 메신저에 먼저 찾아갔던 일이 생각납니다.' }],
      choices: [
        C('옆에서 같이 정리', { hp: -5, staff: 4 }),
        C('인사만 하고 간다', { hp: 1, staff: -1 }),
        C('내일 아침 간식을 둔다', { coin: -1, staff: 1 }, [O(0.8, { staff: 1 }, '다음 날 책상에 고맙다는 포스트잇이 붙어 있었습니다.'), O(0.2, {}, '간식은 아침 청소하시는 분이 드셨습니다.')])
      ] },
    { id: 'vice3', who: 'vice', stage: 'y20', week: 26, tag: '교감 선생님', title: '새 교감 선생님의 질문', bubble: 'idea',
      photo: '교감 선생님과 처음 마주 앉은 날',
      text: '새로 온 교감 선생님과 첫 면담입니다. 선생님은 이 학교에서 무엇을 하고 싶으세요?',
      choices: [
        C('수업 계획을 말한다', { hp: -2, skill: 2 }),
        C('업무 부담을 말한다', { hp: 2, staff: -1 }, [O(0.6, { staff: 1 }, '내년에 업무를 조금 덜어 보겠다고 하셨습니다.'), O(0.4, { staff: -2 }, '메모는 하셨는데 표정은 조금 굳었습니다.')]),
        C('잘 모르겠다고 한다', { staff: 1 }, null, { note: '교감 선생님이 웃으며 같이 생각해 보자고 하심' })
      ] }
  ];

  /* ---------- 주말 ---------- */
  M.WEEKEND = {
    weeks: [22], head: '이번 주말',
    opts: [
      { id: 'sleep', name: '늦잠과 낮잠', icon: 'rest', track: 'rest', fx: { hp: 8 }, bubble: 'sleepy',
        lines: ['알람을 끄고 오후 두 시까지 잤습니다.', '이불 속에서 시간이 두 번 사라졌습니다.', '낮잠 뒤 얼굴에 베개 자국이 선명합니다.'] },
      { id: 'friends', name: '동기 모임', icon: 'team', track: 'people', fx: { hp: 3, staff: 2 }, bubble: 'laugh',
        lines: ['학교 이야기는 금지라더니 첫 잔에 깨졌습니다.', '곱창 사진만 서른 장 남았습니다.', '막차를 놓쳤지만 웃느라 몰랐습니다.'] },
      { id: 'home', name: '본가 가기', icon: 'heart', track: 'people', fx: { hp: 5, coin: -1 }, bubble: 'heart',
        lines: ['엄마가 반찬을 세 통이나 싸 주셨습니다.', '현관에서 한 시간을 더 붙잡혔습니다.', '아빠는 한마디도 안 했는데 내 신발이 놓여 있었습니다.'] },
      { id: 'study', name: '수업 연구 모임', icon: 'book', track: 'learn', fx: { skill: 2, hp: -2 }, bubble: 'idea',
        lines: ['포스트잇이 벽 하나를 덮었습니다.', '모임이 끝난 뒤 집에서 PPT를 다시 열었습니다.', '내 수업이 이렇게 갈래가 많은 줄 몰랐습니다.'] },
      { id: 'swim', name: '동네 수영', icon: 'run', track: 'hobby', fx: { hp: 4 }, bubble: 'music',
        lines: ['레인에서 할머니 고수에게 추월당했습니다.', '자유형 열 바퀴, 마지막 두 바퀴는 거의 떠 있었습니다.', '샤워 뒤 바나나우유가 제일 맛있었습니다.'] },
      { id: 'picturebook', name: '그림책 모임', icon: 'star', track: 'hobby', fx: { hp: 2, kid: 1 }, bubble: 'heart',
        lines: ['고른 책 이야기를 하다 돌아가며 눈가가 붉어졌습니다.', '두 시간 만에 책 한 권을 읽고 한 줄로 말했습니다.', '다음 주 아이들에게 읽어 줄 책이 정해졌습니다.'] }
    ]
  };

  M.HOBBY_END = {
    hobby: '주말에는 동네 수영장이나 그림책 모임에 다녔습니다.',
    people: '주말에는 동기 모임에 나가거나 본가에 다녀왔습니다.',
    learn: '수업 연구 모임에서 만든 자료를 후배에게 넘겨주었습니다.',
    rest: '잘 쉰 주말 덕에 오래 일할 수 있었습니다.'
  };

  /* ---------- 행사 날 ---------- */
  M.DAYS = [].concat(
    days([
      { id: 'sports1', stages: ['y1', 'y11'], week: 10, name: '운동회', dress: 'sports', photo: '운동회 날, 만국기 아래', news: '운동회가 끝났습니다. 우리 반 응원 소리가 제일 컸습니다.',
        steps: [
          { text: '운동회 아침입니다. 이어달리기 마지막 주자를 정해야 하는데, 가장 빠른 아이가 오늘 컨디션이 안 좋아 보입니다.',
            choices: [C('빠른 아이를 믿는다', { hp: -1 }, [O(0.6, { kid: 4 }, '결승선에서 반 전체가 함성을 질렀습니다.'), O(0.4, { kid: -2 }, '마지막 바퀴에서 바통을 놓쳤습니다.')]), C('다른 아이로 바꾼다', { kid: -1 }), C('아이들이 정하게 한다', { hp: -2, kid: 2 })] },
          { text: '점심시간, 학부모님이 돗자리를 펴고 도시락을 나눠 주십니다.',
            choices: [C('감사히 받는다', { hp: 3, par: 2 }, [O(0.6, {}, '돗자리에 앉아 같이 먹었습니다.'), O(0.4, { staff: -3 }, '교감 선생님이 학부모가 주는 음식은 받지 않는 것이 원칙이라고 조용히 말씀하셨습니다.')]), C('마음만 받겠다고 사양한다', { par: -1, staff: 2 }, null, { flag: 'lunchNo' }), C('아이들 먼저 챙긴다', { hp: -2, kid: 2 })] }
        ] },
      { id: 'sports2', stages: ['y4', 'y25'], week: 10, name: '운동회', dress: 'sports', photo: '줄다리기가 끝난 운동장', news: '줄다리기에서 졌습니다. 아이들은 웃었고 내 손바닥은 까졌습니다.',
        steps: [
          { text: '줄다리기 편이 갈렸습니다. 우리 반이 약해 보인다며 아이들이 작전을 세우자고 합니다.',
            choices: [C('작전을 들어 준다', { hp: -2, kid: 3 }, [O(0.5, {}, '작전대로 발을 맞춰 한 판을 이겼습니다.', { flag: 'tugPlan' }), O(0.5, { staff: -3 }, '작전 회의가 길어져 입장이 늦었고 체육부장님이 손짓으로 재촉했습니다.', { flag: 'tugPlan' })]), C('힘껏 당기자고 한다', { hp: -1 }, [O(0.5, { kid: 4 }, '구령 하나에 반이 한 몸처럼 당겼습니다.'), O(0.5, { kid: -1 }, '두 판 만에 모래 위에 주저앉았습니다.')]), C('줄 잡는 법만 짧게 알려 준다', { hp: -1, skill: 1 }, [O(0.6, { kid: 1 }, '손 위치를 바꾸자 덜 미끄러졌습니다.'), O(0.4, {}, '설명을 듣다 출발 신호를 놓칠 뻔했습니다.')])] },
          { text: '시상대 앞, 다른 반 아이가 울음을 터뜨렸습니다.',
            choices: [C('옆에서 같이 앉는다', { hp: -2, par: 2 }), C('담임 선생님께 잇는다', { staff: 1 }), C('응원 구호를 한다', { hp: -1, kid: 2 }, [O(0.6, {}, '울던 아이도 구호를 따라 하며 웃었습니다.'), O(0.4, { staff: -2 }, '그 반 선생님이 아이를 데려가며 어색하게 웃었습니다.')])] }
        ] },
      { id: 'trip1', stages: ['y2', 'y15'], week: 34, name: '현장체험', dress: 'trip', photo: '버스 앞에서 줄 선 아이들', news: '체험학습에서 아이 서른 명이 모두 돌아왔습니다.',
        steps: [
          { text: '출발 전 버스 앞, 멀미하는 아이가 앞자리를 원합니다. 다른 아이들도 앞자리를 원합니다.',
            choices: [C('멀미하는 아이 먼저', { kid: 1 }), C('제비뽑기를 한다', { hp: -1, kid: 2 }), C('앞자리는 내가 앉는다', { hp: -2, kid: 3 })] },
          { text: '자유 시간 10분 전, 한 모둠이 아직 돌아오지 않습니다.',
            choices: [C('호루라기를 분다', { hp: -3 }, [O(0.7, { par: 1 }, '모둠이 뛰어서 돌아왔습니다. 숨이 찼습니다.'), O(0.3, { par: -1 }, '기념품 가게 앞에서 발견했습니다.')]), C('같이 나눠 찾는다', { staff: 1, hp: -2 })] },
          { text: '돌아오는 버스, 아이들이 모두 곯아떨어졌습니다.',
            choices: [C('조용히 노래를 튼다', { hp: 3 }), C('내일 일정을 정리한다', { hp: -1, skill: 2 }), C('학급 알림장에 오늘 사진을 올린다', { hp: -2, par: 2 }, null, { flag: 'tripPhoto' })] }
        ] },
      { id: 'trip2', stages: ['y5', 'y30'], week: 34, name: '현장체험', dress: 'trip', photo: '박물관 계단에 앉은 우리 반', news: '체험학습 사진을 학급 게시판에 붙였습니다.',
        steps: [
          { text: '박물관 입구, 안내원이 설명하는 동안 뒷줄 아이들이 떠듭니다.',
            choices: [C('손짓으로 조용히', { hp: -1 }), C('설명을 같이 듣는다', { skill: 1 }), C('뒷줄로 간다', { hp: -2, kid: 1 })] },
          { text: '점심 도시락에서 한 아이가 아무것도 꺼내지 않습니다.',
            choices: [C('내 간식을 나눈다', { coin: -1, kid: 3 }), C('조용히 이유를 묻는다', { hp: -2, kid: 2, par: 2 }, null, { flag: 'lunchAsk' }), C('친구들과 먹게 한다', { kid: 2 })] }
        ] },
      { id: 'fest1', stages: ['y3', 'y20'], week: 38, name: '학예회', dress: 'fest', photo: '무대 뒤에서 모인 우리 반', news: '학예회가 끝났습니다. 풍선 몇 개가 천장에 남았습니다.',
        steps: [
          { text: '리허설입니다. 대사를 외우지 못한 아이가 무대 가운데에 서 있습니다.',
            choices: [C('대사를 줄여 준다', { kid: 2 }, [O(0.6, {}, '짧아진 대사를 또박또박 말했습니다.'), O(0.4, { par: -2 }, '대사가 줄어든 것을 안 학부모님이 아쉽다는 문자를 보내셨습니다.')], { flag: 'lineCut' }), C('큰 글씨 쪽지를 둔다', { hp: -1, kid: 1 }), C('연습을 더 한다', { hp: -4, skill: 2, kid: 1 })] },
          { text: '막이 열리기 직전, 소품 칼이 하나 사라졌습니다.',
            choices: [C('종이로 급히 만든다', { hp: -3 }, [O(0.7, { kid: 3 }, '종이 칼이 제일 큰 박수를 받았습니다.'), O(0.3, {}, '칼날이 휘어져 관객이 웃었습니다.')]), C('손으로 연기한다', { skill: 1 })] }
        ] },
      { id: 'fest2', stages: ['y8', 'last'], week: 38, name: '학예회', dress: 'fest', photo: '합창을 마친 아이들', news: '합창이 끝나고 아이들이 서로 어깨를 두드렸습니다.',
        steps: [
          { text: '합창 연습 시간, 피아노를 칠 아이가 갑자기 못 치겠다고 합니다.',
            choices: [C('내가 반주한다', { hp: -3, kid: 2 }, null, { flag: 'pianoMe' }), C('녹음으로 간다', { hp: 1, kid: -1 }), C('다른 아이에게 부탁한다', { hp: -1, kid: 1 }, [O(0.5, {}, '부탁받은 아이가 쉬는 시간마다 연습했습니다.'), O(0.5, { kid: -2 }, '부탁받은 아이가 연습할 시간이 모자라 울상이 되었습니다.')])] },
          { text: '공연이 끝나자 학부모님들이 꽃을 들고 줄을 서십니다.',
            choices: [C('아이들에게 건넨다', { kid: 3 }), C('함께 사진을 찍는다', { par: 3, hp: -2 })] }
        ] },
      { id: 'grad1', stages: ['y3', 'y20'], week: 46, name: '졸업식', dress: 'grad', photo: '졸업식 날, 현수막 아래', news: '졸업식이 끝났습니다. 교실을 정리했습니다.',
        steps: [
          { text: '졸업식 날 아침, 강당에 의자를 놓습니다. 졸업생들이 편지를 건네고 달아납니다.',
            choices: [C('편지를 바로 읽는다', { hp: -2, kid: 2 }), C('주머니에 넣어 둔다', { hp: 1 })] },
          { text: '식이 끝나고 한 학부모님이 눈이 빨개진 채 인사를 하십니다.',
            choices: [C('같이 사진을 찍는다', { par: 2, hp: -1 }), C('고개 숙여 인사한다', { par: 1, hp: 1 }), C('아이 이야기를 한다', { par: 3, hp: -2 }, null, { flag: 'gradTalk' })] }
        ] },
      { id: 'grad2', stages: ['y8', 'last'], week: 46, name: '졸업식', dress: 'grad', photo: '꽃다발이 쌓인 교탁', news: '졸업식을 마친 교실에 풍선 하나가 남았습니다.',
        steps: [
          { text: '졸업식 전, 교실에서 마지막 인사를 합니다. 아이들이 말없이 서로를 봅니다.',
            choices: [C('한마디씩 한다', { hp: -3, kid: 3 }), C('노래를 틀어 준다', { kid: 2 }), C('사진부터 찍는다', { kid: 1, hp: 1 })] },
          { text: '운동장에서 한 아이가 돌아와 교실 열쇠를 묻습니다. 마지막으로 앉아 보고 싶답니다.',
            choices: [C('열쇠를 건넨다', { kid: 2 }), C('같이 올라간다', { hp: -2, kid: 4 })] }
        ] }
    ])
  );

  M.PHOTO_TEXT = { first: '처음으로 올해 목표를 이룬 날', deco: '{name}{을} 들인 날' };

  /* ---------- 성향(결말의 둘째 축) ---------- */
  M.LEAN = {
    row: '올해 고른 쪽',
    self:   { name: '내 몸 먼저', pre: '몸을 먼저 챙긴', line: '체력과 시간을 아끼는 쪽을 자주 골라 정년까지 큰 탈 없이 일했습니다.' },
    people: { name: '사람 먼저', pre: '사람을 먼저 챙긴', line: '아이와 학부모, 동료의 일을 먼저 받아 내 몸이 상하는 날이 많았습니다.' },
    craft:  { name: '수업과 실적', pre: '실력을 쌓아 온', line: '수업 연구와 연구실적, 연수처럼 쌓이는 일에 시간을 썼습니다.' },
    rule:   { name: '절차 지키기', pre: '절차를 지킨', line: '기록하고 보고하고 규정을 확인하는 쪽을 골라 일을 처리했습니다.' },
    even:   { name: '고루 하기', pre: '고루 해 온', line: '어느 한쪽으로 기울지 않고 상황마다 다르게 골랐습니다.' },
    /* 칭호와 뜻이 겹치는 조합은 앞말을 바꾸거나 뺀다('성향|칭호 원문') */
    fix: {
      'self|쉬어 가며 끝까지 근무한 교사': '',
      'craft|점수를 차곡차곡 쌓은 교사': '',
      'self|아이들이 먼저 찾는 선생님': '몸을 아끼며 일한',
      'people|아이들이 먼저 찾는 선생님': '',
      'rule|전형 공고를 끝까지 챙겨 본 교사': '',
      'self|전형 공고를 끝까지 챙겨 본 교사': '몸을 아끼며 일한',
      'people|전형 공고를 끝까지 챙겨 본 교사': '사람을 먼저 살핀'
    }
  };

  root.TEACHER_MORE = M;
  if (isNode) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
