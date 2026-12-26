/* 첫 웨이퍼 · 딜레마와 사건. data.js 다음에 불러와 SEMI_DATA 에 붙입니다.
   job: 'op'|'eq'|'pe'|'cs' 가 적힌 딜레마는 지금 그 직군일 때만 옵니다(pack 이 cond 로 바꿈).
   year 99 는 정해진 주가 없고 pack 이 조건이 되면 부릅니다.
   깃발을 읽는 곳: 아래 EVENTS 의 cond(돌아오는 소식), 다른 딜레마의 alt·when, pack.js(home·end). */
(function (root) {
  var D = root.SEMI_DATA || (typeof module !== 'undefined' && module.exports && require('./data.js'));
  function FL(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function NFL(f) { return function (S) { return !(S.flags && S.flags[f]); }; }
  function JB(j) { return function (S) { return S.job === j; }; }
  function FAM(S) { return S.home === 'fam'; }

  D.DILEMMAS = [
    /* ===================== 오퍼레이터 ===================== */
    { id: 'o_gown', job: 'op', year: 1, week: 8, tag: '클린룸',
      title: '첫 주의 방진복',
      text: '교대 10분 전입니다. 방진복을 순서대로 입으면 에어샤워 앞 줄에 서서 늦습니다. 조장은 시작 시각을 지키라고 했고, 선배는 순서를 지키라고 했습니다.',
      choices: [
        { label: '순서대로 입고 늦는다', fx: { safe: 2, team: -2, hp: -1 }, lean: 'safe' },
        { label: '두건만 서둘러 쓰고 들어간다', fx: { out: 2, hp: 1 }, pass: { what: '방진복 순서를 건너뛴', p: 0.2 }, lean: 'line' },
        { label: '동기와 서로 봐 주며 빨리 입는다', fx: { team: 2, hp: -2 }, flag: 'gownPair', lean: 'team' }
      ] },
    { id: 'o_interlock', job: 'op', year: 1, week: 16, tag: '인터락',
      title: '빨간 램프',
      text: '담당 장비에 인터락이 걸려 멈췄습니다. 설비 엔지니어는 다른 장비에 가 있어 40분 뒤에 온다고 합니다. 옆 장비 선배가 예전에는 이렇게 넘겼다며 화면 버튼을 가리킵니다.',
      choices: [
        { label: '엔지니어를 기다린다', fx: { out: -3, hp: -2 }, stop: true, stopFx: {}, flag: 'ilWait', note: '설비 엔지니어와 알게 됨(다음 해 이상한 값을 바로 보일 길이 열림)', lean: 'safe' },
        { label: '선배가 알려 준 대로 넘긴다', fx: { out: 3, team: 2 }, pass: { what: '인터락을 절차 없이 넘긴', p: 0.4 }, flag: 'ilPass', lean: 'line' },
        { label: '조장에게 알리고 로트를 다른 장비로 돌릴지 묻는다', fx: { hp: -3, team: 1 }, out: [{ p: 0.6, fx: { out: 1 }, news: '조장이 다른 장비 빈 시간을 찾아 주었습니다.' }, { p: 0.4, fx: { out: -2 }, news: '다른 장비도 꽉 차 있어 로트가 기다렸습니다.' }], lean: 'team' }
      ] },
    { id: 'o_rookieMiss', job: 'op', year: 1, week: 30, tag: '신입',
      title: '같은 조 신입',
      text: '나보다 한 달 늦게 온 신입이 측정값 하나를 다른 칸에 적었습니다. 지금 말하면 조원들 앞에서 신입이 곤란해지고, 두면 다음 공정에서 그 값을 그대로 씁니다.',
      alt: [{ when: FL('gownPair'), text: '방진복을 같이 봐 주던 동기가 측정값 하나를 다른 칸에 적었습니다. 지금 말하면 조원들 앞에서 곤란해지고, 두면 다음 공정에서 그 값을 그대로 씁니다.' }],
      choices: [
        { label: '그 자리에서 바로 말한다', fx: { safe: 3, team: -2 }, lean: 'safe' },
        { label: '조용히 고쳐 적어 준다', fx: { team: 2 }, pass: { what: '다른 사람의 기록을 말없이 고친', p: 0.3 }, lean: 'team' },
        { label: '조장에게 알려 조 전체에 다시 설명하게 한다', fx: { hp: -2, safe: 2, team: -1 }, flag: 'rookieTold', lean: 'learn' }
      ] },
    { id: 'o_nightSwap', job: 'op', year: 2, week: 10, tag: '교대',
      title: '야간조 바꿔 주기',
      text: '같은 조 선배가 다음 달 아이 행사가 있다며 야간조 한 주를 바꿔 달라고 합니다. 바꾸면 야간조가 두 주 이어집니다.',
      choices: [
        { label: '바꿔 준다', fx: { team: 4, hp: -6 }, flag: 'swapGive', lean: 'team' },
        { label: '내 몸이 버티기 어렵다고 거절한다', fx: { hp: 1, team: -3 }, lean: 'self' },
        { label: '조장에게 근무표에서 나눠 맡을 사람을 찾아 달라고 한다', fx: { hp: -2, team: 1, out: -1 }, out: [{ p: 0.5, fx: { team: 2 }, news: '다른 조 사람이 하루씩 나눠 맡아 주었습니다.' }, { p: 0.5, fx: { team: -1 }, news: '나눌 사람이 없어 선배가 행사를 줄였습니다.' }], lean: 'safe' }
      ] },
    { id: 'o_oddData', job: 'op', year: 2, week: 26, tag: '데이터',
      title: '조금 이상한 값',
      text: '측정값이 기준 안에는 들지만 지난주보다 한쪽으로 조금씩 밀리고 있습니다. 엔지니어에게 말하면 내 장비 관리 탓으로 들릴 수 있습니다.',
      alt: [{ when: FL('ilWait'), text: '측정값이 기준 안에는 들지만 지난주보다 한쪽으로 밀리고 있습니다. 지난해 인터락 때 기다려 준 일로 알게 된 설비 엔지니어가 오늘 근무입니다.' }],
      choices: [
        { label: '엔지니어에게 바로 말하고 장비를 세운다', fx: { out: -3, safe: 3 }, stop: true, stopFx: {}, flag: 'oddTold', note: '2년 뒤 소식: 품질 +2, 조 신뢰 +1', lean: 'safe' },
        { label: '기준 안이니 한 번 더 지켜본다', fx: { out: 2 }, pass: { what: '밀리는 측정값을 지켜보기만 한', p: 0.35 }, lean: 'line' },
        { label: '알게 된 설비 엔지니어에게 값만 먼저 보여 준다', fx: { hp: -1, safe: 2, team: -1 }, out: [{ p: 0.6, fx: { skill: 2 }, news: '설비 엔지니어가 밸브 마모를 짚어 주고 다음 PM에 넣었습니다.' }, { p: 0.4, fx: { out: -2 }, news: '설비 엔지니어가 바로 세우자고 해서 로트가 기다렸습니다.' }], lean: 'learn', when: FL('ilWait') },
        { label: '일지에 적고 다음 조에 넘긴다', fx: { hp: -1, team: 2 }, out: [{ p: 0.4, fx: { safe: -3 }, news: '다음 조도 지켜보기만 해서 값이 더 밀렸습니다.' }, { p: 0.6, fx: { safe: 1 } }], lean: 'team', when: NFL('ilWait') }
      ] },
    { id: 'o_teachGrad', job: 'op', year: 4, week: 12, tag: '신입 교육',
      title: '새로 온 신입들',
      text: '올해부터 학력 제한 없이 뽑은 신입이 조에 넷 들어왔습니다. 조장이 신입 교육을 맡아 줄 수 있느냐고 묻습니다. 맡으면 내 장비 시간이 줄어듭니다.',
      choices: [
        { label: '맡는다', fx: { team: 4, hp: -5, out: -1 }, flag: 'gradTeach', lean: 'team' },
        { label: '내 장비를 지키겠다고 한다', fx: { out: 2, team: -2 }, lean: 'line' },
        { label: '교육 자료를 만들어 조원이 돌아가며 가르치자고 한다', fx: { hp: -3, skill: 2, imp: 1 }, flag: 'gradDoc', lean: 'learn' }
      ] },
    { id: 'o_sample', job: 'op', year: 4, week: 26, tag: '품질 시험',
      title: '반으로 줄인 시험',
      text: '시험 장비 하나가 고장 나 줄이 깁니다. 조장이 이번 달만 품질 시험 웨이퍼 수를 반으로 줄이자고 합니다.',
      choices: [
        { label: '줄인 대로 한다', fx: { out: 3 }, pass: { what: '시험 웨이퍼 수를 줄인', p: 0.3 }, lean: 'line' },
        { label: '원래대로 하고 근무 뒤에 남는다', fx: { hp: -6, safe: 2 }, lean: 'safe' },
        { label: '다른 라인 시험 장비의 빈 시간을 알아본다', fx: { hp: -2, team: 1 }, out: [{ p: 0.5, fx: { out: 2 }, news: '다른 라인 장비에 새벽 빈 시간이 있었습니다.' }, { p: 0.5, fx: { out: -2 }, news: '빈 시간이 없어 로트가 하루 기다렸습니다.' }], lean: 'team' }
      ] },
    { id: 'o_skipCheck', job: 'op', year: 6, week: 10, tag: '점검',
      title: '오래 걸리는 점검 한 줄',
      text: '급한 로트가 내려왔습니다. 점검표 마지막 항목 하나가 20분 걸립니다. 지난 석 달 동안 그 항목에서 문제가 나온 적은 없습니다.',
      alt: [{ when: FL('ilPass'), text: '급한 로트가 내려왔습니다. 점검표 마지막 항목 하나가 20분 걸립니다. 1년차 때 인터락을 넘기던 선배가 이번에도 건너뛰자고 합니다.' }],
      choices: [
        { label: '그 항목까지 지킨다', fx: { out: -3, safe: 3, hp: -2 }, stop: true, stopFx: {}, flag: 'y_fullCheck', note: '올해 품질 시험 일이 20% 늘어남', lean: 'safe' },
        { label: '이번 한 번은 건너뛴다', fx: { out: 4 }, pass: { what: '점검 항목을 건너뛴', p: 0.4 }, lean: 'line' },
        { label: '조장 결재를 받아 점검 순서를 바꾼다', fx: { hp: -3, out: 1, team: 1 }, flag: 'skipAsk', lean: 'team' }
      ] },
    { id: 'o_cert', job: 'op', year: 6, week: 30, tag: '자격',
      title: '설비 기초 자격 과정',
      text: '사내 설비 기초 자격 과정에 지원할 수 있습니다. 붙으면 간단한 점검을 직접 할 수 있지만, 석 달 동안 휴무 날 하루씩 교육을 갑니다.',
      choices: [
        { label: '지원한다', fx: { skill: 3, hp: -5, edu: 1 }, flag: 'certGo', note: '3년 뒤 소식: 숙련 +2, 생산 +1', lean: 'learn' },
        { label: '지금은 쉬는 날을 지킨다', fx: { hp: 3 }, lean: 'self' },
        { label: '조원과 번갈아 가자고 조장에게 말한다', fx: { team: 2, skill: 1, hp: -2 }, lean: 'team' }
      ] },
    { id: 'o_auto', job: 'op', year: 9, week: 8, tag: '자동화',
      title: '새 자동화 설비',
      text: '반송과 투입을 기계가 대신하는 설비가 3라인에 들어옵니다. 조원 둘은 다른 라인으로 옮겨야 합니다. 새 시스템 교육 지원자를 받는다고 합니다.',
      choices: [
        { label: '새 시스템 교육에 지원한다', fx: { skill: 4, hp: -4, edu: 1 }, flag: 'autoLearn', lean: 'learn' },
        { label: '지금 장비 숙련을 지킨다', fx: { safe: 2, out: 1 }, lean: 'safe' },
        { label: '옮길 조원 의견을 모아 조장에게 올린다', fx: { team: 4, hp: -3, out: -1 }, lean: 'team' }
      ] },
    { id: 'o_rumor', job: 'op', year: 12, week: 10, tag: '책임',
      title: '다른 조에서 도는 말',
      text: '지난주 보류된 로트를 두고 다른 조에서 우리 조가 넘긴 것이라는 말이 돕니다. 일지를 보면 시간대가 애매합니다.',
      choices: [
        { label: '회의에서 바로 해명한다', fx: { out: 2, team: -3 }, lean: 'line' },
        { label: '두고 본다', fx: { team: 1, safe: -2 }, lean: 'self' },
        { label: '두 조 일지를 맞춰 품질 회의에 낸다', fx: { hp: -4, safe: 3, team: 1 }, flag: 'rumorData', lean: 'safe' }
      ] },
    { id: 'o_leadNight', job: 'op', year: 16, week: 14, tag: '야간 인원',
      title: '야간조 빈자리',
      text: '야간조 둘이 아파 빠졌습니다. 오늘 밤 생산 계획은 그대로입니다.',
      alt: [{ when: function (S) { return S.path === 'lead'; }, text: '조장으로 맡은 야간조 둘이 아파 빠졌습니다. 오늘 밤 생산 계획은 그대로이고 근무표는 내 손에 있습니다.' }],
      choices: [
        { label: '내가 들어가 선다', fx: { hp: -8, team: 3, out: 2 }, lean: 'team' },
        { label: '남은 조원에게 연장을 부탁한다', fx: { out: 3, team: -4 }, flag: 'y_shortCrew', lean: 'line' },
        { label: '오늘 밤 투입량을 줄이자고 위에 요청한다', fx: { out: -4, safe: 2, team: 2 }, stop: true, stopFx: {}, flag: 'nightCut', note: '4년 뒤 소식: 조 신뢰 +2', lean: 'safe' }
      ] },
    { id: 'o_newLine', job: 'op', year: 20, week: 16, tag: '새 라인',
      title: '새 라인으로 보낼 사람',
      text: '새 라인 셋업에 3라인 조원 셋을 보내 달라는 요청이 왔습니다. 가장 손이 빠른 사람들이 가고 싶어 합니다.',
      choices: [
        { label: '가고 싶어 하는 셋을 보낸다', fx: { out: -4, team: 3 }, flag: 'newLineSend', note: '5년 뒤 소식: 조 신뢰 +2', lean: 'team' },
        { label: '우리 라인 사정을 들어 하나만 보낸다', fx: { out: 2, team: -3 }, lean: 'line' },
        { label: '새 라인 교육 자료를 만들어 함께 보낸다', fx: { hp: -5, skill: 2, imp: 1 }, lean: 'learn' }
      ] },
    { id: 'o_lastNight', job: 'op', year: 25, week: 28, tag: '마지막 해',
      title: '휴무 날의 전화',
      text: '처음으로 혼자 야간조를 맡은 후배 조장이 전화를 걸어 왔습니다. 장비 둘이 같이 멈췄다고 합니다. 나는 휴무입니다.',
      choices: [
        { label: '회사로 나간다', fx: { hp: -6, safe: 2 }, lean: 'safe' },
        { label: '전화로 순서만 같이 짚는다', fx: { hp: -2, team: 2 }, lean: 'team' },
        { label: '설비 당직에게 넘기라고 하고 쉰다', fx: { hp: 3, team: -2 }, lean: 'self' }
      ] },

    /* ===================== 설비 엔지니어 ===================== */
    { id: 'e_follow', job: 'eq', year: 1, week: 8, tag: '첫 달',
      title: '선배를 따라다니는 첫 달',
      text: '한 선배는 말없이 장비를 열고 닫습니다. 무엇을 왜 하는지 물을 틈이 잘 안 납니다.',
      choices: [
        { label: '질문 목록을 들고 다니며 쉬는 시간에 묻는다', fx: { skill: 3, hp: -3 }, flag: 'followAsk', lean: 'learn' },
        { label: '묻지 않고 선배 일부터 거든다', fx: { team: 3, hp: -2 }, lean: 'team' },
        { label: '퇴근 뒤 매뉴얼을 혼자 읽는다', fx: { skill: 2, hp: -2, team: -1 }, lean: 'self' }
      ] },
    { id: 'e_sign', job: 'eq', year: 1, week: 16, tag: '세울까',
      title: '이번 주 생산 목표',
      text: '식각 장비 하나에서 압력이 조금씩 흔들립니다. 지금 세우고 점검하면 이번 주 생산 목표에 구멍이 납니다. 파트장은 판단을 나에게 맡겼습니다.',
      choices: [
        { label: '세우고 점검한다', fx: { out: -4, safe: 3, hp: -3 }, stop: true, stopFx: {}, flag: 'signStop', note: '다음 해 소식: 품질 +2', lean: 'safe' },
        { label: '임시로 조이고 다음 주에 본다', fx: { out: 3 }, pass: { what: '흔들리는 장비를 다음 주로 미룬', p: 0.4 }, lean: 'line' },
        { label: '압력 기록을 붙여 파트장에게 세울 날을 정해 달라고 한다', fx: { hp: -1, team: -2 }, out: [{ p: 0.5, fx: { safe: 2, skill: 1 }, news: '파트장이 주말 점검 시간을 잡아 주었습니다.' }, { p: 0.5, fx: { out: -3 }, news: '결정이 늦어지는 사이 장비가 한 번 섰습니다.' }], lean: 'team' }
      ] },
    { id: 'e_part', job: 'eq', year: 1, week: 30, tag: '부품',
      title: '검증이 덜 된 부품',
      text: '원래 부품은 열흘 뒤에 들어옵니다. 창고에 맞는 크기의 대체 부품이 있지만 이 장비에서 써 본 기록은 없습니다.',
      choices: [
        { label: '원래 부품을 기다린다', fx: { out: -4, safe: 3, team: -1 }, stop: true, stopFx: {}, lean: 'safe' },
        { label: '대체 부품을 쓴다', fx: { out: 3 }, pass: { what: '검증이 덜 된 부품을 쓴', p: 0.35 }, lean: 'line' },
        { label: '장비 회사에 검증 자료를 받아 조건을 달고 쓴다', fx: { hp: -3, skill: 2, out: 1 }, out: [{ p: 0.7, fx: { safe: 1 } }, { p: 0.3, fx: { out: -2 }, news: '검증 자료가 늦게 와서 장비가 사흘 섰습니다.' }], flag: 'partProof', lean: 'learn' }
      ] },
    { id: 'e_vendor', job: 'eq', year: 2, week: 10, tag: '책임 공방',
      title: '장비 탓, 레시피 탓',
      text: '같은 에러가 세 번째입니다. 장비 회사 엔지니어는 레시피 문제라 하고, 공정 엔지니어는 장비 문제라 합니다. 둘 다 나를 쳐다봅니다.',
      choices: [
        { label: '장비 데이터를 처음부터 다시 본다', fx: { skill: 3, hp: -5 }, lean: 'learn' },
        { label: '장비 회사 판단대로 레시피 쪽으로 정리한다', fx: { out: 2, team: -3 }, pass: { what: '원인을 다른 쪽으로 정리한', p: 0.3 }, lean: 'line' },
        { label: '셋이 장비 앞에 모이는 자리를 만든다', fx: { team: 3, hp: -3, out: -1 }, flag: 'vendorMeet', lean: 'team' }
      ] },
    { id: 'e_sound', job: 'eq', year: 2, week: 26, tag: '소리',
      title: '데이터는 정상',
      text: '야간 당직입니다. 화면 데이터는 모두 정상인데 장비 안에서 처음 듣는 소리가 납니다. 이 장비는 오늘 밤 급한 로트를 돌리고 있습니다.',
      choices: [
        { label: '세우고 열어 본다', fx: { out: -4, hp: -3 }, out: [{ p: 0.5, fx: { safe: 4, skill: 2 }, news: '안쪽 밸브 하나가 헐거워져 있었습니다.' }, { p: 0.5, fx: { team: -2 }, news: '열어 보니 이상이 없었습니다. 로트만 늦었습니다.' }], stop: true, lean: 'safe' },
        { label: '데이터를 믿고 아침까지 돌린다', fx: { out: 3 }, pass: { what: '이상한 소리가 나는 장비를 돌린', p: 0.35 }, lean: 'line' },
        { label: '한 선배에게 전화해 같이 듣는다', fx: { team: 2, hp: -2, skill: 1 }, flag: 'soundCall', lean: 'team' }
      ] },
    { id: 'e_holiday', job: 'eq', year: 4, week: 12, tag: '휴가',
      title: '휴가와 PM',
      text: '오래 잡아 둔 휴가 주에 담당 장비 셋의 정기 점검이 몰려 있습니다.',
      alt: [{ when: FAM, text: '가족과 잡아 둔 휴가 주에 담당 장비 셋의 정기 점검이 몰려 있습니다.' }],
      choices: [
        { label: '휴가를 미룬다', fx: { hp: -5, out: 2, safe: 1 }, lean: 'line' },
        { label: '휴가를 가고 동료에게 부탁한다', fx: { hp: 6, team: -3 }, lean: 'self' },
        { label: '휴가 전 두 주 동안 점검을 앞당겨 한다', fx: { hp: -6, safe: 3 }, flag: 'pmEarly', lean: 'safe' }
      ] },
    { id: 'e_alarmLimit', job: 'eq', year: 4, week: 26, tag: '알람 기준',
      title: '너무 자주 울리는 알람',
      text: '알람이 너무 자주 울린다며 오퍼레이터들이 알람 기준을 넓혀 달라고 합니다. 넓히면 알람은 줄지만 이상을 늦게 알게 됩니다.',
      choices: [
        { label: '넓혀 준다', fx: { team: 3, out: 2 }, pass: { what: '알람 기준을 넓힌', p: 0.3 }, lean: 'team' },
        { label: '그대로 둔다', fx: { safe: 2, team: -3 }, lean: 'safe' },
        { label: '자주 울리는 원인부터 찾는다', fx: { hp: -5, skill: 2 }, lean: 'learn' }
      ] },
    { id: 'e_ilStd', job: 'eq', year: 6, week: 10, tag: '표준',
      title: '사람마다 다른 기준',
      text: '인터락이 걸렸을 때 풀어도 되는 기준을 선배마다 다르게 씁니다. 표준을 만들자고 하면 오래 일한 선배들의 방식이 틀렸다고 말하는 셈이 됩니다.',
      choices: [
        { label: '표준안을 써서 회의에 낸다', fx: { safe: 4, team: -3, hp: -3 }, flag: 'ilStd', lean: 'safe' },
        { label: '그대로 둔다', fx: { team: 2 }, pass: { what: '제각각인 인터락 기준을 둔', p: 0.25 }, lean: 'team' },
        { label: '지난 고장 사례를 모아 파트장에게 먼저 보인다', fx: { skill: 3, hp: -3, team: 1 }, lean: 'learn' }
      ] },
    { id: 'e_newSoft', job: 'eq', year: 6, week: 30, tag: '새 판',
      title: '새 소프트웨어 판',
      text: '장비 회사가 새 소프트웨어 판을 넣으면 같은 고장이 줄어든다고 합니다. 넣으려면 장비를 하루 세워야 하고, 다른 팹에서 써 본 기록은 아직 짧습니다.',
      choices: [
        { label: '넣는다', fx: { out: -2, skill: 1 }, out: [{ p: 0.6, fx: { out: 3 }, news: '새 판을 넣은 뒤 같은 고장이 나지 않았습니다.' }, { p: 0.4, fx: { safe: -3 }, news: '새 판에서 처음 보는 에러가 떴습니다.' }], lean: 'learn' },
        { label: '기록이 쌓일 때까지 미룬다', fx: { safe: 2, team: -1 }, lean: 'safe' },
        { label: '다른 팹 엔지니어에게 먼저 물어보고 정한다', fx: { hp: -2, team: 2 }, lean: 'team' }
      ] },
    { id: 'e_robot', job: 'eq', year: 9, week: 8, tag: '자동화',
      title: '자동화 과제',
      text: '장비 점검을 로봇으로 돕는 과제에 들어오라는 제안을 받았습니다. 2년 동안 현장 일에서 빠집니다.',
      choices: [
        { label: '들어간다', fx: { skill: 4, team: -2, edu: 1 }, flag: 'robotJoin', lean: 'learn' },
        { label: '현장에 남는다', fx: { safe: 2, out: 2 }, lean: 'safe' },
        { label: '후배를 추천한다', fx: { team: 3, hp: -1 }, lean: 'team' }
      ] },
    { id: 'e_cost', job: 'eq', year: 12, week: 10, tag: '비용',
      title: '부품 교체 주기',
      text: '올해 부품 비용을 줄이라는 지시가 내려왔습니다. 가장 쉬운 방법은 소모품 교체 주기를 늘리는 것입니다.',
      choices: [
        { label: '지금 주기를 지킨다', fx: { safe: 2, out: -3 }, lean: 'safe' },
        { label: '주기를 늘린다', fx: { out: 4 }, pass: { what: '부품 교체 주기를 늘린', p: 0.35 }, lean: 'line' },
        { label: '장비별 고장 기록으로 주기를 다시 짜서 낸다', fx: { hp: -5, skill: 3, out: 1 }, flag: 'cycleData', lean: 'learn' }
      ] },
    { id: 'e_abroad', job: 'eq', year: 16, week: 14, tag: '파견',
      title: '해외 기술 협력',
      text: '해외 장비 회사와 함께 일하는 1년 파견 자리가 났습니다. 파트에서는 나를 먼저 추천했습니다.',
      alt: [{ when: FAM, text: '해외 장비 회사와 함께 일하는 1년 파견 자리가 났습니다. 파트에서는 나를 먼저 추천했습니다. 아이 학교가 걸립니다.' }],
      choices: [
        { label: '간다', fx: { skill: 5, team: -2, hp: -3 }, flag: 'y_abroad', note: '올해 회복이 한 달에 1 줄어듦', lean: 'learn' },
        { label: '지금 자리를 지킨다', fx: { hp: 3, out: -1 }, lean: 'self' },
        { label: '파트원을 대신 보낸다', fx: { team: 3, skill: -1 }, lean: 'team' }
      ] },
    { id: 'e_oldTool', job: 'eq', year: 20, week: 16, tag: '오래된 장비',
      title: '스무 해 된 장비',
      text: '스무 해 된 장비를 한 번 더 살릴지 새 장비로 바꿀지 파트 의견을 내야 합니다. 살리면 부품을 구하기 어렵고, 바꾸면 석 달 동안 셋업을 합니다.',
      choices: [
        { label: '살려 쓴다', fx: { out: 3 }, pass: { what: '부품을 구하기 어려운 장비를 살려 쓴', p: 0.3 }, lean: 'line' },
        { label: '바꾸자고 한다', fx: { out: -4, safe: 3 }, lean: 'safe' },
        { label: '장비 회사와 단계별 교체 계획을 짠다', fx: { hp: -4, team: 2, skill: 1 }, lean: 'learn' }
      ] },
    { id: 'e_lastPM', job: 'eq', year: 25, week: 28, tag: '마지막 해',
      title: '처음 맡았던 장비',
      text: '처음 맡았던 장비의 마지막 정기 점검입니다. 장비는 내년에 내보냅니다. 후배가 혼자 해 보겠다고 합니다.',
      choices: [
        { label: '후배에게 맡긴다', fx: { team: 3 }, out: [{ p: 0.7, fx: { skill: 1 } }, { p: 0.3, fx: { safe: -2 }, news: '후배가 놓친 항목 하나를 다음 날 다시 봤습니다.' }], lean: 'team' },
        { label: '마지막 점검을 신입 교육 날로 돌린다', fx: { hp: -3, team: 2, out: -2, edu: 1 }, lean: 'learn' },
        { label: '내 손으로 마무리한다', fx: { hp: -5, safe: 3, team: -1 }, lean: 'line' }
      ] },

    /* ===================== 공정 엔지니어 ===================== */
    { id: 'p_recipe', job: 'pe', year: 1, week: 8, tag: '레시피',
      title: '선배의 레시피 묶음',
      text: '선배가 지금 쓰는 조건 묶음을 건넵니다. 다음 주 회의 전까지 외워 오라고 합니다.',
      choices: [
        { label: '숫자부터 외운다', fx: { out: 2, hp: -2 }, lean: 'line' },
        { label: '조건마다 까닭을 선배에게 묻는다', fx: { skill: 3, team: -1, hp: -2 }, flag: 'recipeWhy', lean: 'learn' },
        { label: '지난 평가 기록부터 찾아 읽는다', fx: { safe: 2, skill: 1, hp: -3 }, lean: 'safe' }
      ] },
    { id: 'p_partial', job: 'pe', year: 1, week: 16, tag: '평가',
      title: '석 달 뒤의 결과',
      text: '조건을 나눈 평가 결과는 석 달 뒤에 나옵니다. 지금 나온 앞 공정 데이터로 보면 B 조건이 나아 보입니다. 팀은 다음 달 양산에 넣을 조건을 정해야 합니다.',
      choices: [
        { label: '전체 결과를 기다리자고 한다', fx: { out: -3, safe: 2 }, stop: true, stopFx: {}, flag: 'partialWait', note: '다음 해 소식: 품질 +3', lean: 'safe' },
        { label: '지금 데이터로 B를 정한다', fx: { out: 3 }, pass: { what: '일부 데이터로 조건을 정한', p: 0.35 }, lean: 'line' },
        { label: '다른 팹 백업 평가로 결과를 앞당기자고 한다', fx: { hp: -3, team: 2 }, spawn: ['split'], lean: 'team' }
      ] },
    { id: 'p_hypo', job: 'pe', year: 1, week: 30, tag: '가설',
      title: '맞춰 가는 그래프',
      text: '보고서를 쓰다 보니 처음 세운 가설에 맞는 데이터만 골라 그래프를 그리고 있었습니다. 내일이 팀 보고입니다.',
      choices: [
        { label: '가설이 틀렸을 수 있다고 고쳐 쓴다', fx: { safe: 3, out: -2, hp: -3 }, flag: 'hypoFix', lean: 'safe' },
        { label: '그대로 보고한다', fx: { out: 2 }, pass: { what: '골라 그린 그래프로 보고한', p: 0.3 }, lean: 'line' },
        { label: '선배에게 먼저 보여 주고 의견을 듣는다', fx: { team: 2, skill: 1, hp: -1 }, out: [{ p: 0.5, fx: { safe: -3 }, news: '선배도 그래프를 그대로 넘겼고, 팀 보고에서 빠진 데이터를 묻는 질문이 나왔습니다.' }, { p: 0.5, fx: { safe: 1 }, news: '선배가 빠진 데이터를 짚어 주었습니다.' }], lean: 'team' }
      ] },
    { id: 'p_eqBlame', job: 'pe', year: 2, week: 10, tag: '책임 공방',
      title: '장비는 정상이라는데',
      text: '산포가 커진 장비가 하나 있습니다. 장비 파트는 장비가 정상이라 하고, 우리 팀은 장비 탓이라 봅니다.',
      choices: [
        { label: '장비 파트와 데이터를 같이 본다', fx: { team: 3, hp: -3 }, flag: 'eqTogether', lean: 'team' },
        { label: '장비 탓으로 보고한다', fx: { out: 2, team: -3 }, pass: { what: '원인을 장비 쪽으로 넘긴', p: 0.3 }, lean: 'line' },
        { label: '조건을 나눈 작은 평가로 가린다', fx: { skill: 3, hp: -4, out: -1 }, spawn: ['split'], lean: 'learn' }
      ] },
    { id: 'p_flex', job: 'pe', year: 2, week: 26, tag: '유연근무',
      title: '쉬기로 한 날',
      text: '유연근무로 일찍 퇴근하기로 한 날, 평가 로트가 장비에 들어간다는 연락이 왔습니다. 이 단계는 직접 보고 싶었습니다.',
      choices: [
        { label: '계획대로 퇴근한다', fx: { hp: 4, safe: -1 }, lean: 'self' },
        { label: '남아서 본다', fx: { hp: -4, skill: 2 }, lean: 'line' },
        { label: '동료에게 볼 것을 적어 주고 나눠 맡는다', fx: { team: 1, hp: 2 }, out: [{ p: 0.4, fx: { safe: -3 }, news: '동료가 놓친 단계가 있어 평가 로트를 다시 넣었습니다.' }, { p: 0.6, fx: {} }], flag: 'flexShare', lean: 'team' }
      ] },
    { id: 'p_aggressive', job: 'pe', year: 4, week: 12, tag: '생산량',
      title: '조건을 세게',
      text: '생산량을 올리려면 공정 시간을 줄여야 한다는 요청이 왔습니다. 줄이면 품질 여유가 그만큼 줄어듭니다.',
      choices: [
        { label: '요청대로 줄인다', fx: { out: 5 }, pass: { what: '품질 여유를 줄여 조건을 바꾼', p: 0.4 }, lean: 'line' },
        { label: '지금 조건을 지킨다', fx: { safe: 2, out: -2, team: -2 }, lean: 'safe' },
        { label: '작은 평가로 먼저 보고 정하자고 한다', fx: { hp: -4, skill: 2 }, spawn: ['split'], flag: 'splitSmall', lean: 'learn' }
      ] },
    { id: 'p_otherFab', job: 'pe', year: 4, week: 26, tag: '다른 팹',
      title: '다른 팹의 조건',
      text: '다른 팹이 같은 공정 조건을 조금 바꿔 쓰고 결과가 좋다고 합니다. 그대로 가져오면 평가를 건너뛸 수 있습니다.',
      choices: [
        { label: '그대로 가져온다', fx: { out: 3 }, pass: { what: '평가 없이 다른 팹 조건을 가져온', p: 0.35 }, lean: 'line' },
        { label: '우리 장비로 평가부터 한다', fx: { hp: -3, out: -1 }, spawn: ['split'], lean: 'safe' },
        { label: '다른 팹 담당자와 차이를 같이 본다', fx: { hp: -2, team: 2, skill: 1 }, lean: 'team' }
      ] },
    { id: 'p_irreversible', job: 'pe', year: 6, week: 10, tag: '변경 승인',
      title: '되돌릴 수 없는 변경',
      text: '한 번 바꾸면 이미 들어간 웨이퍼를 되돌릴 수 없는 공정 변경에 내 승인이 필요합니다. 데이터는 좋지만 표본이 적습니다.',
      choices: [
        { label: '승인한다', fx: { out: 4, skill: 1 }, pass: { what: '표본이 적은 변경을 승인한', p: 0.35 }, lean: 'line' },
        { label: '보류한다', fx: { out: -3, safe: 4 }, stop: true, stopFx: {}, flag: 'y_holdChange', note: '올해 회의·보고 일이 늘어남', lean: 'safe' },
        { label: '일부 장비에만 먼저 넣고 결과를 보자고 한다', fx: { hp: -4, skill: 2, out: 1 }, flag: 'condHold', lean: 'learn' }
      ] },
    { id: 'p_talk', job: 'pe', year: 6, week: 30, tag: '발표',
      title: '사내 학술 발표',
      text: '팀장이 지난 개선 결과를 사내 학술 발표에 내 보라고 합니다. 준비하는 데 퇴근 뒤 두 주가 듭니다.',
      choices: [
        { label: '낸다', fx: { skill: 3, hp: -5, imp: 1 }, flag: 'talkGo', note: '3년 뒤 소식: 팀 신뢰 +1, 숙련 +1', lean: 'learn' },
        { label: '이번엔 사양한다', fx: { hp: 2, out: 1 }, lean: 'self' },
        { label: '후배와 같이 쓰고 후배가 발표하게 한다', fx: { team: 3, hp: -2 }, lean: 'team' }
      ] },
    { id: 'p_newGen', job: 'pe', year: 9, week: 8, tag: '세대 교체',
      title: '다음 세대 양산',
      text: '다음 세대 제품의 양산 관리를 우리 팀과 옆 팀 가운데 한 곳이 맡습니다. 팀장이 내 뜻을 묻습니다.',
      choices: [
        { label: '맡겠다고 한다', fx: { out: 3, skill: 2, hp: -4 }, flag: 'genLead', lean: 'line' },
        { label: '옆 팀에 넘긴다', fx: { team: 3, out: -1 }, lean: 'team' },
        { label: '지금 세대 문제를 먼저 마무리하자고 한다', fx: { safe: 3, out: -2 }, lean: 'safe' }
      ] },
    { id: 'p_std', job: 'pe', year: 12, week: 10, tag: '표준화',
      title: '팹마다 다른 기준',
      text: '두 팹의 공정 기준을 하나로 맞추는 회의입니다. 우리 안을 밀면 다른 팹이 조건을 다시 맞춰야 합니다.',
      choices: [
        { label: '우리 안을 민다', fx: { out: 3, team: -3 }, lean: 'line' },
        { label: '다른 팹 안을 따른다', fx: { team: 3, out: -2 }, lean: 'team' },
        { label: '두 안을 같은 평가로 비교하자고 한다', fx: { hp: -5, skill: 3, safe: 1 }, flag: 'stdBoth', lean: 'learn' }
      ] },
    { id: 'p_phd', job: 'pe', year: 16, week: 14, tag: '후배',
      title: '반박하는 후배',
      text: '박사 과정을 마치고 온 후배가 회의에서 내 분석의 가정을 반박했습니다. 자료를 보면 후배 말에도 일리가 있습니다.',
      choices: [
        { label: '그 자리에서 받아들인다', fx: { skill: 2, team: 2, out: -1 }, lean: 'learn' },
        { label: '경험으로 다시 반박한다', fx: { out: 2, team: -3 }, lean: 'line' },
        { label: '둘이 추가 분석을 해서 다음 회의에 낸다', fx: { hp: -4, team: 3, skill: 1 }, flag: 'phdTogether', lean: 'team' }
      ] },
    { id: 'p_yieldDrop', job: 'pe', year: 20, week: 16, tag: '수율',
      title: '두 해 전의 승인',
      text: '수율이 한 주 동안 조금 떨어졌습니다. 원인으로 보이는 조건 가운데 하나가 두 해 전 내가 승인한 변경입니다.',
      choices: [
        { label: '내 변경이 원인일 수 있다고 먼저 보고한다', fx: { safe: 3, team: -2, out: -1 }, lean: 'safe' },
        { label: '다른 원인부터 확인한다', fx: { out: 2 }, pass: { what: '내가 승인한 변경을 뒤로 미룬', p: 0.3 }, lean: 'line' },
        { label: '팀원과 데이터를 나눠 다시 본다', fx: { hp: -4, team: 2, skill: 1 }, lean: 'team' }
      ] },
    { id: 'p_lastLecture', job: 'pe', year: 25, week: 28, tag: '마지막 해',
      title: '마지막 목요일 강의',
      text: '마지막 목요일 팀 강의를 맡았습니다. 한 시간 동안 무엇을 남길지 정합니다.',
      choices: [
        { label: '실패한 평가 사례를 이야기한다', fx: { safe: 2, hp: -2 }, lean: 'safe' },
        { label: '잘 된 조건을 정리해 준다', fx: { out: 2 }, lean: 'line' },
        { label: '후배들 질문만 받는다', fx: { team: 3, hp: -1 }, lean: 'team' }
      ] },

    /* ===================== CS 엔지니어 ===================== */
    { id: 'c_badge', job: 'cs', year: 1, week: 8, tag: '출입',
      title: '고객사 출입 교육',
      text: '고객사 출입 교육 마지막 과목이 내일입니다. 오늘 고객 장비가 멈췄다는 연락이 왔습니다. 선임은 혼자 들어가 있습니다.',
      choices: [
        { label: '임시 출입으로라도 오늘 들어간다', fx: { out: 2, team: 1 }, pass: { what: '출입 교육을 마치기 전에 들어간', p: 0.3 }, lean: 'line' },
        { label: '교육을 다 마치고 내일 들어간다', fx: { safe: 2, team: -1 }, flag: 'badgeRule', lean: 'safe' },
        { label: '선임에게 전화로 할 일을 묻고 밖에서 부품을 챙긴다', fx: { team: 2, hp: -2, out: -2 }, lean: 'team' }
      ] },
    { id: 'c_temp', job: 'cs', year: 1, week: 16, tag: '임시조치',
      title: '멈춘 고객 장비',
      text: '고객사 장비가 멈췄습니다. 부품 하나를 갈면 바로 돌아가지만 왜 망가졌는지는 남습니다. 원인을 찾으려면 장비를 하루 더 세워야 합니다.',
      choices: [
        { label: '부품만 갈고 돌린다', fx: { team: 2, out: 2 }, pass: { what: '원인을 남긴 채 고객 장비를 돌린', p: 0.4 }, lean: 'line' },
        { label: '하루 더 세우고 원인을 찾는다', fx: { team: -3, safe: 3, hp: -4 }, stop: true, stopFx: {}, flag: 'tempRoot', note: '다음 해 소식: 품질 +2, 고객 신뢰 +2', lean: 'safe' },
        { label: '고객 엔지니어와 세울 시간을 정하고 본사에 원격 분석을 맡긴다', fx: { hp: -2, team: 1 }, spawn: ['hq'], lean: 'team' }
      ] },
    { id: 'c_report', job: 'cs', year: 1, week: 30, tag: '리포트',
      title: '고쳐 써 달라는 리포트',
      text: '같이 나간 동료가 서비스 리포트에서 우리가 늦게 도착한 시각을 지워 달라고 합니다. 고객사는 리포트로 다운타임을 셉니다.',
      choices: [
        { label: '사실대로 쓴다', fx: { safe: 2, team: -3 }, flag: 'reportFix', lean: 'safe' },
        { label: '동료 말대로 쓴다', fx: { team: 2, out: 1 }, pass: { what: '리포트의 도착 시각을 고친', p: 0.35 }, lean: 'team' },
        { label: '서비스팀장에게 먼저 어떻게 쓸지 묻는다', fx: { hp: -1, team: -1, safe: 1 }, lean: 'learn' }
      ] },
    { id: 'c_oncall', job: 'cs', year: 2, week: 10, tag: '온콜',
      title: '주말 온콜',
      text: '선임이 이번 주말 온콜을 대신 받아 달라고 합니다. 나는 다음 주가 설치 출장입니다.',
      choices: [
        { label: '받아 준다', fx: { team: 3, hp: -6 }, flag: 'oncallTake', lean: 'team' },
        { label: '출장 전이라 거절한다', fx: { hp: 2, team: -2 }, lean: 'self' },
        { label: '원격으로만 보고 출동은 선임이 하는 조건으로 받는다', fx: { hp: -2, team: 1, out: 1 }, lean: 'line' }
      ] },
    { id: 'c_parts', job: 'cs', year: 2, week: 26, tag: '재고',
      title: '재고를 줄이라는 본사',
      text: '본사는 지역 부품 재고를 줄이라고 합니다. 고객사는 같은 부품을 오늘 갈아 달라고 합니다. 남은 것은 하나뿐입니다.',
      choices: [
        { label: '오늘 바로 간다', fx: { team: 3, out: -2 }, lean: 'line' },
        { label: '본사 기준대로 다음 입고까지 기다린다', fx: { out: 2, team: -3 }, lean: 'safe' },
        { label: '고객에게 일정과 까닭을 설명하고 다시 정한다', fx: { hp: -3, team: 1, skill: 1 }, flag: 'partsExplain', lean: 'team' }
      ] },
    { id: 'c_english', job: 'cs', year: 4, week: 12, tag: '영어',
      title: '해외 설치 선발',
      text: '해외 설치팀 선발에서 영어 시험 점수가 기준에 모자라 밀렸습니다. 다음 선발은 1년 뒤입니다.',
      alt: [{ when: function (S) { return (S.cnt.eng || 0) >= 20; }, text: '해외 설치팀 선발 명단이 나왔습니다. 그동안 한 영어 공부로 점수는 넘었지만 자리가 하나 모자라 다음 차례가 되었습니다.' }],
      choices: [
        { label: '1년 동안 공부해 다시 본다', fx: { skill: 2, hp: -4, eng: 8 }, flag: 'engStudy', lean: 'learn' },
        { label: '국내 필드서비스에 남는다', fx: { hp: 3, team: 1 }, lean: 'self' },
        { label: '영어가 되는 선임과 짝으로 가는 조건을 제안한다', fx: { team: 2, out: 1 }, out: [{ p: 0.5, fx: { skill: 3 }, news: '선임과 짝으로 해외 설치에 다녀왔습니다.' }, { p: 0.5, fx: { team: -1 }, news: '짝 조건은 받아들여지지 않았습니다.' }], lean: 'team' }
      ] },
    { id: 'c_otherCust', job: 'cs', year: 4, week: 26, tag: '정보',
      title: '다른 고객사에서는',
      text: '고객 엔지니어가 우리 회사의 다른 고객사에서는 같은 고장을 어떻게 고쳤는지 묻습니다. 다른 고객사 정보는 말할 수 없게 되어 있습니다.',
      choices: [
        { label: '다른 고객사 이야기는 할 수 없다고 말한다', fx: { safe: 2, team: -2 }, lean: 'safe' },
        { label: '회사 이름은 빼고 고친 방법만 말한다', fx: { team: 3 }, pass: { what: '다른 고객사 사례를 이름만 빼고 말한', p: 0.3 }, lean: 'team' },
        { label: '본사에 공개해도 되는 사례 자료를 요청한다', fx: { hp: -2, skill: 1 }, spawn: ['hq'], lean: 'learn' }
      ] },
    { id: 'c_upgrade', job: 'cs', year: 6, week: 10, tag: '업그레이드',
      title: '권할까',
      text: '고객 장비에 새 업그레이드를 넣으면 회사 매출이 오르고 고장도 조금 줄어듭니다. 고객사는 올해 예산이 빠듯하다고 했습니다.',
      choices: [
        { label: '적극 권한다', fx: { out: 4, team: -3 }, lean: 'line' },
        { label: '꼭 필요한 부분만 말한다', fx: { team: 2, out: -1 }, lean: 'safe' },
        { label: '고장 데이터를 보여 주고 고객이 정하게 한다', fx: { hp: -3, team: 2, out: 1 }, flag: 'upgradeData', lean: 'learn' }
      ] },
    { id: 'c_spare', job: 'cs', year: 6, week: 30, tag: '부품',
      title: '고객사에 둘 부품',
      text: '고객사가 비상용 부품을 우리 창고 대신 자기 팹에 두고 싶어 합니다. 두면 빨리 고칠 수 있지만 부품 관리 책임이 흐려집니다.',
      choices: [
        { label: '고객사에 둔다', fx: { team: 3, out: -1 }, pass: { what: '관리 책임을 정하지 않고 부품을 고객사에 둔', p: 0.25 }, lean: 'team' },
        { label: '우리 창고에 둔다', fx: { safe: 2, team: -2 }, lean: 'safe' },
        { label: '관리 책임을 문서로 정하고 둔다', fx: { hp: -3, team: 2, safe: 1 }, lean: 'learn' }
      ] },
    { id: 'c_security', job: 'cs', year: 9, week: 8, tag: '보안',
      title: '보낼 수 없는 로그',
      text: '고객사 보안 규정 때문에 장비 로그를 본사에 보낼 수 없습니다. 본사 기술 지원 없이는 원인을 찾는 데 며칠이 더 걸립니다. 동료는 규정에 없는 방법으로라도 일부를 보내자고 합니다.',
      choices: [
        { label: '규정대로 현장에서 혼자 찾는다', fx: { hp: -6, skill: 3, team: -1 }, lean: 'safe' },
        { label: '규정 밖에서 일부를 본사에 보낸다', fx: { out: 3, team: 1 }, pass: { what: '고객사 보안 규정을 어기고 자료를 보낸', p: 0.45 }, lean: 'line' },
        { label: '고객사 보안 담당에게 반출 절차를 정식으로 요청한다', fx: { hp: -2, out: -1, team: 2 }, flag: 'secProc', lean: 'team' }
      ] },
    { id: 'c_rival', job: 'cs', year: 12, week: 10, tag: '경쟁',
      title: '다른 장비 회사',
      text: '경쟁 장비 회사가 같은 고객사에 장비를 들였습니다. 서비스팀장은 이번에 밀리면 다음 증설은 없다고 합니다.',
      choices: [
        { label: '서비스 비용을 깎아 준다', fx: { team: 2, out: -3 }, lean: 'line' },
        { label: '호출에 더 빨리 간다', fx: { team: 3, hp: -5 }, lean: 'safe' },
        { label: '고객 엔지니어 교육을 늘린다', fx: { team: 2, skill: 2, hp: -3 }, flag: 'rivalEdu', lean: 'learn' }
      ] },
    { id: 'c_trip', job: 'cs', year: 16, week: 14, tag: '출장',
      title: '석 달 해외 설치',
      text: '해외 고객사 팹 설치에 석 달 동안 갈 사람이 필요합니다. 지역 서비스 인원이 빠듯합니다.',
      alt: [{ when: FAM, text: '해외 고객사 팹 설치에 석 달 동안 갈 사람이 필요합니다. 가족은 지난해에도 내가 두 달 비웠다고 말합니다.' }],
      choices: [
        { label: '내가 간다', fx: { out: 4, hp: -5 }, flag: 'y_abroad', note: '올해 회복이 한 달에 1 줄어듦', lean: 'line' },
        { label: '후배를 보낸다', fx: { team: 2, skill: -1 }, flag: 'tripJunior', lean: 'team' },
        { label: '거절한다', fx: { hp: 3, out: -2 }, lean: 'self' }
      ] },
    { id: 'c_install', job: 'cs', year: 20, week: 16, tag: '설치',
      title: '두 주 당겨 달라는 설치',
      text: '새로 생긴 고객사 팹에 우리 장비 수십 대가 들어갑니다. 고객사는 설치 일정을 두 주 당겨 달라고 합니다.',
      choices: [
        { label: '일정을 당긴다', fx: { out: 4, team: 2, hp: -5 }, pass: { what: '설치 확인 절차를 줄여 일정을 당긴', p: 0.35 }, lean: 'line' },
        { label: '절차대로 간다고 말한다', fx: { team: -3, safe: 3 }, flag: 'instRule', note: '5년 뒤 소식: 품질 +2, 고객 신뢰 +2', lean: 'safe' },
        { label: '먼저 들일 장비만 당기고 나머지는 원래 날짜로 나눈다', fx: { hp: -3, out: 2, skill: 1 }, spawn: ['inst'], note: '설치 일 하나가 더 생김', lean: 'learn' }
      ] },
    { id: 'c_lastCall', job: 'cs', year: 25, week: 28, tag: '마지막 해',
      title: '처음 설치한 장비',
      text: '마지막 고객 호출입니다. 처음 설치했던 장비이고, 고객사는 이 장비를 내년에 내보낸다고 합니다.',
      choices: [
        { label: '끝까지 고쳐 놓는다', fx: { hp: -4, team: 2, skill: 1 }, lean: 'learn' },
        { label: '후배에게 맡기고 옆에서 본다', fx: { team: 4, hp: -1, out: -2 }, lean: 'team' },
        { label: '부품만 갈고 리포트에 남긴다', fx: { out: 2, hp: 1 }, lean: 'self' }
      ] },

    /* ===================== 공통 ===================== */
    { id: 'x_firstPay', year: 1, week: 40, tag: '첫해',
      title: '성과급 소문',
      text: '연말 성과급이 크게 나온다는 소문이 돕니다. 실제 액수는 사람마다 다르다는데, 동기들은 벌써 쓸 곳을 정합니다.',
      choices: [
        { label: '나오면 저축한다', fx: { coin: 20, hp: 1 }, lean: 'self' },
        { label: '자격·어학 강의를 끊는다', fx: { coin: -10, skill: 2 }, flag: 'firstPayEdu', lean: 'learn' },
        { label: '동기들과 저녁을 산다', fx: { coin: -8, team: 3 }, lean: 'team' }
      ] },
    { id: 'x_glove', year: 1, week: 22, tag: '클린룸',
      title: '찢어진 장갑',
      text: '클린룸 안에서 장갑 끝이 찢어진 것을 봤습니다. 갈아 끼우려면 밖으로 나가 방진복을 다시 입어야 해서 20분이 걸립니다.',
      choices: [
        { label: '나가서 갈아 끼운다', fx: { out: -2, safe: 2 }, stop: true, lean: 'safe' },
        { label: '테이프로 감고 하던 일을 마친다', fx: { out: 2 }, pass: { what: '찢어진 장갑으로 일을 마친', p: 0.25 }, lean: 'line' },
        { label: '옆 사람에게 여분 장갑이 있는지 묻는다', fx: { hp: -1 }, out: [{ p: 0.5, fx: { team: 2 }, news: '옆 사람 주머니에 여분 장갑이 있었습니다.' }, { p: 0.5, fx: { out: -3 }, news: '여분이 없어 결국 밖으로 나갔다 왔습니다.' }], lean: 'team' }
      ] },
    { id: 'x_dataAsk', year: 2, week: 42, tag: '기록',
      title: '통째로 달라는 파일',
      text: '옆 팀이 내가 정리한 기록 파일을 통째로 달라고 합니다. 파일에는 아직 확인하지 않은 값도 섞여 있습니다.',
      choices: [
        { label: '그대로 보낸다', fx: { team: 2, out: 1 }, pass: { what: '확인하지 않은 값이 섞인 기록을 보낸', p: 0.25 }, lean: 'team' },
        { label: '확인한 부분만 보낸다', fx: { safe: 1, team: -2 }, lean: 'safe' },
        { label: '하루 걸려 다 확인하고 보낸다', fx: { hp: -4, safe: 2, skill: 1 }, lean: 'learn' }
      ] },
    { id: 'x_checkup', year: 2, week: 18, tag: '건강',
      title: '재검 통지',
      text: '건강검진에서 재검 통지가 왔습니다. 병원은 평일 낮에만 됩니다.',
      choices: [
        { label: '쉬는 날을 하루 써서 바로 간다', fx: { hp: 4, out: -2 }, flag: 'checkupGo', lean: 'self' },
        { label: '바쁜 철이 끝나면 간다', fx: { out: 2 }, out: [{ p: 0.3, delay: 10, fx: { hp: -8 }, news: '미룬 재검에서 치료가 필요하다는 말을 들었습니다.' }, { p: 0.7, fx: {} }], lean: 'line' },
        { label: '동료와 근무를 바꿔 간다', fx: { hp: 3, team: -2 }, lean: 'team' }
      ] },
    { id: 'x_safetyEdu', year: 2, week: 34, tag: '안전 교육',
      title: '대리 서명',
      text: '분기 안전 교육이 근무 시간과 겹쳤습니다. 동료가 출석부에 이름만 대신 적어 주겠다고 합니다.',
      choices: [
        { label: '근무를 조정하고 교육을 듣는다', fx: { out: -2, safe: 2, edu: 1 }, flag: 'safetyEdu', lean: 'safe' },
        { label: '이름만 적어 달라고 한다', fx: { out: 2 }, pass: { what: '안전 교육 출석을 대신 적은', p: 0.4 }, lean: 'line' },
        { label: '다음 차수로 미뤄 달라고 담당에게 말한다', fx: { hp: -1, team: -1 }, spawn: ['edu'], lean: 'self' }
      ] },
    { id: 'x_home', year: 4, week: 6, tag: '사는 곳',
      title: '어디서 살까',
      text: '전세 계약이 끝납니다. 회사 근처 원룸을 다시 얻을지, 가정을 꾸려 같이 살 집을 구할지 정해야 합니다. 같이 살 집은 통근이 40분 늘어납니다.',
      choices: [
        { label: '회사 근처에서 혼자 산다', fx: { hp: 3, coin: -10 }, home: 'one', lean: 'self' },
        { label: '가정을 꾸려 같이 살 집을 구한다', fx: { coin: -30, team: 1, hp: -2 }, home: 'fam', lean: 'team' }
      ] },
    { id: 'x_offer4', year: 4, week: 20, tag: '이직 제안',
      title: '경력 이직 제안',
      text: '다른 반도체 회사에서 같은 직무 경력자를 뽑는다며 연락이 왔습니다. 연봉을 더 준다고 합니다.',
      choices: [
        { label: '옮기겠다고 답한다', fx: { coin: 30, team: -4 }, end: 'quit', lean: 'self', note: '올해 끝에 판이 끝남: 회사를 옮김(9년차 갈림길과 25년차 결말을 내려놓음)', when: function (S) { return S.res.team < 50 || S.collapses >= 1; } },
        { label: '지금 자리에 남는다', fx: { team: 2 }, lean: 'team' },
        { label: '조건만 들어 두고 답을 미룬다', fx: { hp: 1, team: -1 }, flag: 'offerHeard', note: '몇 해 뒤 다시 연락이 올 수 있음', lean: 'line' },
        { label: '제안을 알리고 회사에 교육 지원을 요청한다', fx: { hp: -1, skill: 2, edu: 1, team: -2 }, lean: 'learn' }
      ] },
    { id: 'x_overtime', year: 4, week: 30, tag: '특근',
      title: '주말 특근',
      text: '물량이 몰려 이번 달 주말 특근 신청을 받습니다. 수당이 붙고 생산 평가에 들어갑니다.',
      alt: [{ when: JB('cs'), text: '고객사 증설로 이번 달 주말 출동 신청을 받습니다. 수당이 붙고 실적 평가에 들어갑니다.' }],
      choices: [
        { label: '두 번 신청한다', fx: { coin: 12, out: 3, hp: -7 }, lean: 'line' },
        { label: '쉬겠다고 한다', fx: { hp: 3, out: -2 }, lean: 'self' },
        { label: '한 번만 하고 나머지는 동료와 나눈다', fx: { coin: 6, team: 2, hp: -3 }, lean: 'team' }
      ] },
    { id: 'x_studyNight', year: 4, week: 38, tag: '공부',
      title: '퇴근 뒤 공부',
      text: '야간 대학 과정과 사내 자격 과정 모집이 함께 떴습니다. 둘 다 퇴근 뒤 시간을 씁니다.',
      choices: [
        { label: '야간 과정을 시작한다', fx: { skill: 3, hp: -6, edu: 2 }, flag: 'studyNight', lean: 'learn' },
        { label: '지금은 잠을 지킨다', fx: { hp: 4 }, lean: 'self' },
        { label: '주말 사내 과정만 듣는다', fx: { edu: 1, hp: -2, out: 1 }, lean: 'line' }
      ] },
    { id: 'x_rotate', year: 6, week: 16, tag: '로테이션',
      title: '다른 파트에서 1년',
      text: '다른 파트로 1년 동안 옮겨 일해 보라는 로테이션 제안이 왔습니다. 돌아오면 내 담당은 다른 사람에게 가 있습니다.',
      alt: [{ when: JB('cs'), text: '본사 기술지원팀에서 1년 동안 일해 보라는 제안이 왔습니다. 돌아오면 내 고객사는 다른 사람에게 가 있습니다.' }],
      choices: [
        { label: '간다', fx: { skill: 3, edu: 2, out: -2 }, flag: 'rotateGo', lean: 'learn' },
        { label: '내 담당을 지킨다', fx: { out: 2, safe: 1 }, lean: 'safe' },
        { label: '한 해 뒤에 가겠다고 한다', fx: { team: 2 }, lean: 'team' }
      ] },
    { id: 'x_union', year: 6, week: 26, tag: '성과급',
      title: '의견 모으기',
      text: '성과급 지급 방식을 두고 의견을 모은다며 조사 문서가 왔습니다. 같은 부서 사람들은 내가 의견을 정리해 주기를 바랍니다.',
      choices: [
        { label: '의견을 모아 정리한다', fx: { team: 4, hp: -4 }, lean: 'team' },
        { label: '내 의견만 낸다', fx: { hp: 1 }, lean: 'self' },
        { label: '각자 내자고 하고 내 일에 집중한다', fx: { out: 2, team: -2 }, lean: 'line' }
      ] },
    { id: 'x_leak', year: 6, week: 44, tag: '보안',
      title: '가져가자는 자료',
      text: '다른 회사로 옮기는 동료가 마지막 날 공정 자료 몇 개를 같이 챙겨 가자고 넌지시 말합니다. 나도 언젠가 쓸 수 있다고 합니다.',
      choices: [
        { label: '거절하고 보안 담당에게 알린다', fx: { safe: 3, team: -4 }, flag: 'leakReport', lean: 'safe' },
        { label: '거절만 하고 말을 줄인다', fx: { team: 1 }, lean: 'team' },
        { label: '못 들은 척 넘긴다', fx: { hp: 1 }, pass: { what: '자료 반출 이야기를 듣고 넘긴', p: 0.3 }, lean: 'self' }
      ] },
    { id: 'x_credit', year: 6, week: 36, tag: '개선 제안',
      title: '앞에 적을 이름',
      text: '옆자리 동료와 같이 낸 개선 제안이 포상 후보에 올랐습니다. 제안서에는 한 사람 이름만 앞에 적을 수 있습니다.',
      choices: [
        { label: '내 이름을 앞에 쓴다', fx: { out: 3, team: -3 }, lean: 'line' },
        { label: '동료 이름을 앞에 쓴다', fx: { team: 3, out: -1 }, flag: 'creditGive', note: '3년 뒤 소식: 개선 제안 +1, 신뢰 +1', lean: 'team' },
        { label: '둘이 나눠 발표하게 해 달라고 담당에게 묻는다', fx: { hp: -2, team: 1, imp: 1 }, lean: 'learn' }
      ] },
    { id: 'x_junior', year: 9, week: 12, tag: '후배',
      title: '후배의 첫 실수',
      text: '내가 맡은 후배 진이 첫 실수를 했습니다. 큰 피해는 없었지만 보고서가 필요합니다. 보고서에는 쓴 사람의 이름이 남습니다.',
      choices: [
        { label: '내 이름으로 보고서를 쓴다', fx: { team: 3, hp: -3, out: -1 }, lean: 'team' },
        { label: '후배가 쓰게 하고 옆에서 봐 준다', fx: { skill: 1, hp: -2 }, flag: 'juniorWrite', lean: 'learn' },
        { label: '보고 없이 조용히 정리한다', fx: { hp: 1, team: 1 }, pass: { what: '후배의 실수를 보고 없이 정리한', p: 0.35 }, lean: 'self' }
      ] },
    { id: 'x_mentorAsk', year: 9, week: 30, tag: '사내 강사',
      title: '사내 강사 제안',
      text: '신입 교육 과정에서 내 직무 강의를 맡아 달라는 제안이 왔습니다. 강의 준비는 근무 시간 밖에 합니다.',
      choices: [
        { label: '맡는다', fx: { team: 3, skill: 1, hp: -5 }, flag: 'mentorTeach', note: '3년 뒤 소식: 신뢰 +2', lean: 'team' },
        { label: '현장 일이 먼저라 거절한다', fx: { out: 2 }, lean: 'line' },
        { label: '강의 대신 직무 안내 자료를 써서 넘긴다', fx: { hp: -3, imp: 1, out: -1 }, lean: 'learn' }
      ] },
    { id: 'x_promoExam', year: 9, week: 40, tag: '평가',
      title: '승진 평가 자료',
      text: '승진 평가 자료를 냅니다. 올해 개선 성과 숫자를 조금 크게 적으면 눈에 띌 수 있습니다.',
      choices: [
        { label: '숫자를 크게 적는다', fx: { out: 4 }, pass: { what: '평가 자료의 숫자를 부풀린', p: 0.35 }, lean: 'line' },
        { label: '있는 그대로 적는다', fx: { safe: 2, out: -1 }, flag: 'promoHonest', lean: 'safe' },
        { label: '후배 몫도 같이 적는다', fx: { team: 3, out: -2 }, lean: 'team' }
      ] },
    { id: 'x_lateMsg', year: 9, week: 44, tag: '후배',
      title: '밤 열한 시의 답장',
      text: '같은 파트 후배가 요즘 밤 열한 시에도 메신저에 바로 답을 합니다. 일을 시킨 사람은 나를 포함해 여럿입니다.',
      choices: [
        { label: '밤에는 답하지 말라고 직접 말한다', fx: { team: 2, out: -1 }, lean: 'team' },
        { label: '급한 일이 많은 철이라 두고 본다', fx: { out: 2, team: -1 }, lean: 'line' },
        { label: '밤 메신저를 막는 파트 규칙을 제안한다', fx: { hp: -2, safe: 1, imp: 1, out: -1 }, flag: 'msgRule', note: '3년 뒤 소식: 체력 +2', lean: 'safe' }
      ] },
    { id: 'x_offer12', year: 12, week: 6, tag: '이직 제안',
      title: '두 번째 연락',
      text: '8년 전 조건을 들어 두었던 회사에서 다시 연락이 왔습니다. 이번에는 팀을 맡기겠다고 합니다.',
      cond: function (S) { var N = S.leanN || {}, L = S.lean || {}; return !!(S.flags && S.flags.offerHeard) && (N.self || 0) >= 4 && (L.self || 0) / N.self >= 0.4; },
      choices: [
        { label: '옮긴다', fx: { coin: 40, team: -4 }, end: 'quit', lean: 'self', note: '올해 끝에 판이 끝남: 회사를 옮김(지금 고른 길과 25년차 결말을 내려놓음)', when: function (S) { return S.res.team < 60 || S.collapses >= 1 || S.res.hp < 45; } },
        { label: '남는다', fx: { team: 2 }, lean: 'team' },
        { label: '남되 일하는 조건을 회사에 말한다', fx: { hp: 3, out: -2 }, lean: 'line' }
      ] },
    { id: 'x_audit', year: 12, week: 22, tag: '고객 감사',
      title: '감사 전날의 빈칸',
      text: '내일 고객 감사가 있습니다. 지난달 기록 몇 줄이 비어 있습니다. 그날 한 일은 기억합니다.',
      choices: [
        { label: '빈칸 그대로 둔다', fx: { safe: 1, out: -3 }, lean: 'safe' },
        { label: '기억대로 채워 넣는다', fx: { out: 3 }, pass: { what: '감사 전날 기록 빈칸을 채운', p: 0.4 }, lean: 'line' },
        { label: '감사 담당에게 빈칸과 까닭을 미리 말한다', fx: { hp: -2, team: 2, out: -1 }, flag: 'auditTold', lean: 'team' }
      ] },
    { id: 'x_newFab', year: 12, week: 34, tag: '새 팹',
      title: '새 팹 셋업 차출',
      text: '새 팹 장비 셋업에 1년 동안 사람을 보내야 합니다. 경력자 가운데 나를 먼저 찾습니다.',
      alt: [{ when: JB('cs'), text: '고객사 새 팹에 장비 수십 대를 들이는 설치 현장을 1년 동안 맡을 사람을 찾습니다. 나를 먼저 찾습니다.' }],
      choices: [
        { label: '간다', fx: { skill: 4, out: 2, team: -3 }, flag: 'y_newFab', note: '올해 회복이 한 달에 1 줄어듦', lean: 'learn' },
        { label: '지금 자리를 지킨다', fx: { hp: 2, team: 1 }, lean: 'self' },
        { label: '후배를 보내고 내가 뒤를 맡는다', fx: { team: 3, hp: -3 }, lean: 'team' }
      ] },
    { id: 'x_juniorQuit', year: 12, week: 42, tag: '후배',
      title: '그만두겠다는 후배',
      text: '후배 진이 몸이 버티지 못하겠다며 그만두겠다고 합니다.',
      alt: [{ when: FL('juniorWrite'), text: '3년 전 첫 실수 보고서를 같이 썼던 후배 진이 몸이 버티지 못하겠다며 그만두겠다고 합니다.' }],
      choices: [
        { label: '붙잡는다', fx: { team: 2, hp: -3 }, out: [{ p: 0.5, fx: { team: 2 }, flag: 'jinStay', news: '진이 한 해 더 해 보겠다고 했습니다.' }, { p: 0.5, fx: { team: -2 }, news: '진은 결국 사표를 냈습니다.' }], lean: 'team' },
        { label: '보내 준다', fx: { hp: 1, out: -2 }, lean: 'self' },
        { label: '덜 바쁜 자리로 옮기게 위에 요청한다', fx: { hp: -1, out: -3 }, out: [{ p: 0.6, fx: { team: 3 }, flag: 'jinStay', news: '진이 덜 바쁜 자리로 옮겨 남았습니다.' }, { p: 0.4, fx: {}, news: '빈 자리가 없다는 답이 왔습니다.' }], lean: 'safe' }
      ] },
    { id: 'x_teamPlan', year: 16, week: 8, tag: '생산 계획',
      title: '계획과 사람',
      text: '올해 생산 계획이 작년보다 높게 내려왔습니다. 지금 인원으로는 쉬는 주를 줄여야 맞출 수 있습니다.',
      alt: [{ when: JB('cs'), text: '올해 설치·서비스 계획이 작년보다 높게 내려왔습니다. 지금 인원으로는 출장 사이 쉬는 주를 줄여야 맞출 수 있습니다.' }],
      choices: [
        { label: '계획대로 간다', fx: { out: 4, team: -4, hp: -3 }, lean: 'line' },
        { label: '쉬는 주를 지키고 남는 만큼만 한다', fx: { team: 4, out: -3 }, lean: 'team' },
        { label: '계획을 줄이자는 근거를 모아 위에 낸다', fx: { hp: -4, safe: 2, out: -1 }, flag: 'y_planCut', lean: 'safe' }
      ] },
    { id: 'x_eval', year: 16, week: 20, tag: '평가',
      title: '팀원 평가',
      text: '팀원 다섯의 연말 평가를 매깁니다. 위에서 정한 비율 때문에 한 명은 낮은 등급을 받아야 합니다.',
      choices: [
        { label: '올해 숫자대로 매긴다', fx: { out: 2, team: -3 }, lean: 'line' },
        { label: '지난해 낮았던 사람을 피해 돌아가며 매긴다', fx: { team: 2, safe: -1 }, lean: 'team' },
        { label: '기록을 근거로 매기고 한 명씩 설명한다', fx: { hp: -4, safe: 2, team: 1 }, flag: 'evalRecord', lean: 'safe' }
      ] },
    { id: 'x_ppe', year: 16, week: 26, tag: '안전 점검',
      title: '찍힌 사진 한 장',
      text: '현장 안전 점검에서 우리 부서 사람이 보호구를 빠뜨린 사진이 찍혔습니다. 다음 주에 부서 이름으로 공지가 나갑니다.',
      choices: [
        { label: '그 사람을 불러 직접 이야기한다', fx: { safe: 2, team: -1 }, lean: 'safe' },
        { label: '부서 전체 안전 교육을 다시 잡는다', fx: { hp: -4, safe: 2, team: 1, edu: 1 }, flag: 'ppeEdu', note: '4년 뒤 소식: 품질 +2', lean: 'team' },
        { label: '공지 전에 사정을 적은 자료를 낸다', fx: { out: 2, safe: -1 }, lean: 'line' }
      ] },
    { id: 'x_parent', year: 16, week: 32, tag: '가족',
      title: '부모님 수술',
      text: '부모님이 수술을 받게 되었습니다. 회복까지 두 주 동안 누군가 곁에 있어야 합니다.',
      choices: [
        { label: '휴가를 낸다', fx: { hp: 2, out: -3 }, lean: 'self' },
        { label: '퇴근 뒤에만 간다', fx: { hp: -6, out: 1 }, lean: 'line' },
        { label: '다른 가족과 날짜를 나눈다', fx: { hp: -2, team: 1 }, lean: 'team' }
      ] },
    { id: 'x_stdOwn', year: 16, week: 42, tag: '표준 문서',
      title: '누가 쓸까',
      text: '부서 표준 절차서를 다시 써야 합니다. 쓰는 사람 이름이 남고, 다음 사고가 나면 그 문서부터 봅니다.',
      choices: [
        { label: '내가 쓴다', fx: { safe: 3, hp: -5 }, flag: 'stdOwn', lean: 'safe' },
        { label: '후배에게 맡기고 검토만 한다', fx: { team: 2, skill: 1 }, lean: 'team' },
        { label: '바쁜 철이 끝나면 쓰자고 미룬다', fx: { out: 2, safe: -2 }, lean: 'line' }
      ] },
    { id: 'x_nearMiss', year: 20, week: 10, tag: '사고',
      title: '큰 사고가 날 뻔한 날',
      text: '배관 연결부에서 화학물질이 조금 샜다가 감지기가 잡았습니다. 다친 사람은 없습니다. 라인을 세우고 조사하면 이틀이 걸립니다.',
      alt: [{ when: JB('pe'), text: '배관 연결부에서 화학물질이 조금 샜다가 감지기가 잡았습니다. 다친 사람은 없습니다. 우리 팀 공정이 도는 구간이라 조사하려면 그 구간을 이틀 세워야 합니다.' },
        { when: JB('cs'), text: '고객사 팹에 설치한 우리 장비의 배관 연결부에서 화학물질이 조금 샜다가 감지기가 잡았습니다. 다친 사람은 없습니다. 원인을 조사하려면 고객사에 장비를 이틀 세워 달라고 해야 합니다.' }],
      choices: [
        { label: '세우고 조사한다', fx: { out: -5, safe: 4, hp: -3 }, stop: true, flag: 'nearStop', note: '5년 뒤 소식: 품질 +2', lean: 'safe' },
        { label: '연결부만 바꾸고 보고서로 마친다', fx: { out: 3 }, pass: { what: '새는 일을 보고서로만 마친', p: 0.45 }, lean: 'line' },
        { label: '비상 절차 교육부터 다시 잡는다', fx: { team: 3, hp: -4, out: -2 }, lean: 'team' }
      ] },
    { id: 'x_nightSenior', year: 20, week: 30, tag: '근무',
      title: '야간을 빼 달라는 선배',
      text: '정년을 두 해 앞둔 선배가 올해는 야간조를 빼 달라고 부탁합니다. 빼 주면 그 자리를 젊은 조원이 메웁니다.',
      alt: [{ when: JB('eq'), text: '정년을 두 해 앞둔 선배가 올해는 야간 당직을 빼 달라고 부탁합니다. 빼 주면 그 자리를 젊은 파트원이 메웁니다.' },
        { when: JB('pe'), title: '주말 당번을 빼 달라는 선배', text: '정년을 두 해 앞둔 선배가 올해는 주말 평가 확인 당번을 빼 달라고 부탁합니다. 빼 주면 그 자리를 젊은 팀원이 메웁니다.' },
        { when: JB('cs'), title: '온콜을 빼 달라는 선배', text: '정년을 두 해 앞둔 선배가 올해는 온콜과 해외 출장을 빼 달라고 부탁합니다. 빼 주면 그 자리를 젊은 팀원이 메웁니다.' }],
      choices: [
        { label: '빼 준다', fx: { team: 2, out: -2, hp: -2 }, lean: 'team' },
        { label: '정한 순서대로 돌린다', fx: { out: 2, team: -2 }, lean: 'line' },
        { label: '두 사람이 직접 근무를 바꾸게 둔다', fx: { hp: 1, team: -1 }, out: [{ p: 0.5, fx: { team: 2 }, news: '두 사람이 반씩 나눠 맡기로 했습니다.' }, { p: 0.5, fx: { out: -2 }, news: '아무도 바꾸지 않아 근무표에 빈칸이 생겼습니다.' }], lean: 'self' }
      ] },
    { id: 'x_lateOffer', year: 20, week: 24, tag: '제안',
      title: '정년 뒤 자리',
      text: '협력 회사에서 몇 년 뒤 기술 고문으로 와 달라는 제안이 왔습니다. 지금 회사에 알리면 말이 돌 수 있습니다.',
      choices: [
        { label: '조건을 들어 둔다', fx: { hp: 1, team: -1 }, lean: 'self' },
        { label: '거절하고 회사에도 제안이 온 일을 알린다', fx: { team: 3, hp: -1 }, lean: 'team' },
        { label: '후배를 소개한다', fx: { team: 2, out: -1, skill: 1 }, lean: 'learn' }
      ] },
    { id: 'x_kidJob', year: 20, week: 36, tag: '가족',
      title: '같은 일을 하고 싶다는 아이',
      text: '고등학생 아이가 반도체 회사에 가고 싶다며 무슨 일을 하는지 묻습니다.',
      alt: [{ when: function (S) { return S.home !== 'fam'; }, text: '조카가 반도체 회사에 가고 싶다며 무슨 일을 하는지 묻습니다.' }],
      choices: [
        { label: '힘든 근무 이야기까지 다 한다', fx: { hp: -1, safe: 1 }, lean: 'safe' },
        { label: '좋은 점 위주로 말한다', fx: { hp: 2 }, lean: 'self' },
        { label: '견학 행사에 데려간다', fx: { hp: -2, team: 2 }, lean: 'team' }
      ] },
    { id: 'x_dataTool', year: 20, week: 44, tag: '새 도구',
      title: 'AI 분석 도구',
      text: '데이터로 이상을 미리 잡는 AI 분석 도구를 부서에 들인다고 합니다. 먼저 써 볼 사람을 찾습니다.',
      choices: [
        { label: '앞장서 써 본다', fx: { skill: 3, hp: -4 }, lean: 'learn' },
        { label: '결과를 몇 달 지켜본다', fx: { safe: 2, out: -1 }, lean: 'safe' },
        { label: '팀원 교육부터 잡는다', fx: { team: 3, hp: -3, edu: 1 }, flag: 'toolTeach', lean: 'team' }
      ] },
    { id: 'x_record', year: 25, week: 8, tag: '기록',
      title: '남길 기록',
      text: '은퇴 전 내 일을 정리한 기록을 남기라는 요청을 받았습니다. 잘 된 일만 쓰면 짧고, 실패한 일까지 쓰면 길어집니다.',
      choices: [
        { label: '실패한 일까지 쓴다', fx: { safe: 3, hp: -5 }, lean: 'safe' },
        { label: '잘 된 일 위주로 짧게 쓴다', fx: { out: 2, hp: 1 }, lean: 'line' },
        { label: '후배와 같이 쓴다', fx: { team: 3, hp: -3 }, lean: 'team' }
      ] },
    { id: 'x_lastStop', year: 25, week: 20, tag: '마지막 해',
      title: '마지막 해의 판단',
      text: '분기 마감 주에 장비 하나의 값이 흔들립니다. 세우면 이번 분기 목표가 모자랍니다. 다들 마지막 해인 나의 판단을 기다립니다.',
      choices: [
        { label: '세운다', fx: { out: -5, safe: 4 }, stop: true, stopFx: {}, flag: 'lastStop', note: '결말에 한 줄 남음', lean: 'safe' },
        { label: '분기 마감까지 돌린다', fx: { out: 4 }, pass: { what: '흔들리는 장비를 마감까지 돌린', p: 0.4 }, lean: 'line' },
        { label: '후배가 판단하게 하고 뒤에서 본다', fx: { team: 3, hp: -2 }, out: [{ p: 0.6, fx: { safe: 2 }, news: '후배가 세우자고 했고, 다음 날 원인이 나왔습니다.' }, { p: 0.4, fx: { out: -3 }, news: '후배가 망설이는 사이 로트 하나가 보류되었습니다.' }], lean: 'team' }
      ] },
    { id: 'x_lastPass', year: 25, week: 34, tag: '지난 일',
      title: '오래된 회의록',
      text: '신입 교육 자료를 고르다 예전 장비 정지 회의록을 다시 봤습니다. 그때 원인은 끝내 적히지 않았습니다.',
      alt: [{ when: function (S) { return (S.passes || []).length > 0; }, text: '신입 교육 자료를 고르다 예전에 내가 다음으로 넘긴 일이 회의록에 남아 있는 것을 봤습니다. 그 일은 내 이름 없이 적혀 있습니다.' }],
      choices: [
        { label: '그때 일을 밝히고 고쳐 적는다', fx: { safe: 3, team: -2 }, lean: 'safe' },
        { label: '지난 일이라 둔다', fx: { hp: 1 }, lean: 'self' },
        { label: '이름을 빼고 사례로 교육 자료에 넣는다', fx: { team: 2, skill: 1, hp: -2 }, lean: 'learn' }
      ] },
    { id: 'x_farewell', year: 25, week: 42, tag: '인수인계',
      title: '마지막 인수인계',
      text: '마지막 달입니다. 내 일을 넘길 사람이 둘입니다.',
      choices: [
        { label: '문서로 하나하나 남긴다', fx: { safe: 2, hp: -4 }, lean: 'safe' },
        { label: '한 달 동안 옆에 두고 직접 보여 준다', fx: { team: 3, hp: -4 }, lean: 'team' },
        { label: '필요한 것만 짧게 넘긴다', fx: { hp: 3, team: -1 }, lean: 'self' }
      ] },
    /* 쓰러짐이 두 번 넘은 뒤(6년차부터, pack 이 부름) */
    { id: 'x_body', year: 99, tag: '몸',
      title: '몸이 보내는 신호',
      text: '몇 해 사이 두 번 병가를 냈습니다. 의사는 지금 같은 근무를 이어 가면 같은 일이 또 온다고 합니다.',
      choices: [
        { label: '휴직하고 일을 바꾼다', fx: { hp: 20, team: -3 }, end: 'burn', lean: 'self', note: '올해 끝에 판이 끝남: 회사를 떠남(남은 해와 25년차 결말을 내려놓음)' },
        { label: '야간·당직을 줄여 달라고 요청한다', fx: { hp: 8, out: -4 }, flag: 'nightLess', note: '야간·당직·온콜 주 회복 +1', lean: 'safe', when: function (S) { return S.job === 'op' || S.job === 'eq'; } },
        { label: '온콜과 출장을 줄여 달라고 요청한다', fx: { hp: 8, out: -4 }, flag: 'nightLess', note: '온콜 주 회복 +1', lean: 'safe', when: JB('cs') },
        { label: '퇴근 시각을 지키는 근무로 바꿔 달라고 요청한다', fx: { hp: 8, out: -4 }, flag: 'dayLess', note: '한 달에 체력 +1', lean: 'safe', when: JB('pe') },
        { label: '버틴다', fx: { out: 2, hp: -3 }, lean: 'line' }
      ] }
  ];

  /* ---------- 사건(choices 없는 것은 소식 한 줄, echo 는 읽기 창) ---------- */
  /* ---------- v24: 판마다 다른 글 ----------
   * 1) 시작 조건별 첫 해 창 9개(vfix, 직군과 상관없는 글) 2) 갈라지는 줄기 셋: 통째로 달라는 파일(x_dataAsk → 6·16년차), 후배의 첫 실수(x_junior → 20·25년차), 승진 평가 자료(x_promoExam → 20년차)
   * 3) 결말 글 조각 D.END_BITS, 갈래 기록 D.BRANCHES */
  function SW(ax, id) { return function (S) { return !!(S.vary && S.vary.starts && S.vary.starts[ax] === id); }; }
  function CH(S, id) { return S.chose ? S.chose['d:' + id] : undefined; }
  function dataA(S) { return CH(S, 'x_dataAsk') === 0; }
  function dataB(S) { var c = CH(S, 'x_dataAsk'); return c === 1 || c === 2; }
  function jrA(S) { return CH(S, 'x_junior') === 1; }
  function jrB(S) { var c = CH(S, 'x_junior'); return c === 0 || c === 2; }
  function proA(S) { return CH(S, 'x_promoExam') === 1; }
  function proB(S) { var c = CH(S, 'x_promoExam'); return c === 0 || c === 2; }
  D.DILEMMAS.push(
    /* 시작 조건: 입사 경로 */
    { id: 'st_grad', year: 1, week: 34, tag: '회의', vfix: true, cond: SW('way', 'grad'),
      title: '학교에서 쓰던 방식',
      text: '아침 회의에서 논문으로 배운 방식으로 값을 설명했더니 {p:boss}이 현장에서는 그 값을 어디서 가져오느냐고 묻습니다. 아직 대답할 자료가 없습니다.',
      choices: [
        { label: '아는 범위만 답하고 자료는 다음 회의에 가져간다', fx: { hp: -3, skill: 2, team: -1 }, lean: 'learn' },
        { label: '현장 값을 며칠 직접 모아 비교표를 만든다', fx: { hp: -6, skill: 3, safe: 1 }, lean: 'learn' },
        { label: '선배에게 현장 값을 얻는 방법부터 배운다', fx: { hp: -2, team: 3, skill: 1 }, lean: 'team' }
      ] },
    { id: 'st_tech', year: 1, week: 34, tag: '절차', vfix: true, cond: SW('way', 'tech'),
      title: '절차서에 없는 요령',
      text: '실습 때 몸에 익은 손 요령이 새 절차서에는 없습니다. 요령대로 하면 작업이 20분 빨라지지만 절차서와 다릅니다. 품질 점검이 다음 주입니다.',
      choices: [
        { label: '요령대로 하고 점검 때 설명한다', fx: { out: 3, safe: -2 }, lean: 'line' },
        { label: '절차서대로 한다', fx: { out: -2, safe: 2 }, lean: 'safe' },
        { label: '요령을 문서로 정리해 {p:qa}에게 절차서에 넣을지 묻는다', fx: { hp: -4, skill: 2, team: 1 }, lean: 'learn' }
      ] },
    { id: 'st_other', year: 1, week: 34, tag: '회의', vfix: true, cond: SW('way', 'other'),
      title: '전 회사에서는',
      text: '회의에서 전 회사에서는 이렇게 했다고 말했더니 몇 사람은 고개를 끄덕이고 몇 사람은 표정이 굳습니다. 이 회사 기록 양식은 아직 다 모릅니다.',
      choices: [
        { label: '전 회사 방식을 표로 정리해 다음 회의에 낸다', fx: { hp: -4, team: 2, safe: -1 }, lean: 'learn' },
        { label: '이 회사 양식부터 배우고 말은 줄인다', fx: { hp: -2, safe: 2, team: -1 }, lean: 'safe' },
        { label: '표정이 굳은 선배에게 따로 의견을 묻는다', fx: { hp: -2, team: 3 }, lean: 'team' }
      ] },
    /* 시작 조건: 사는 곳과 몸 */
    { id: 'st_near', year: 1, week: 38, tag: '퇴근 뒤', vfix: true, cond: SW('life', 'near'),
      title: '가까워서 오는 부탁',
      text: '회사 근처에 살아 퇴근 뒤에도 일지 입력 부탁이 자주 옵니다. 오늘도 저녁 여덟 시에 {p:peer}이 입력 하나만 도와 달라고 연락했습니다.',
      choices: [
        { label: '회사에 가서 입력을 도와준다', fx: { hp: -5, team: 3 }, lean: 'team' },
        { label: '내일 아침 첫 일로 하겠다고 말한다', fx: { hp: -1, team: -1 }, lean: 'self' },
        { label: '입력 순서를 정리해 보내고 직접 하게 한다', fx: { hp: -3, team: 1, skill: 1 }, lean: 'learn' }
      ] },
    { id: 'st_far', year: 1, week: 38, tag: '통근', vfix: true, cond: SW('life', 'far'),
      title: '길이 막힌 아침',
      text: '먼 곳에서 통근해 버스 안에서 자격 공부를 합니다. 오늘은 길이 막혀 아침 인수인계에 늦을 것 같습니다.',
      choices: [
        { label: '버스에서 내려 지하철로 갈아탄다', fx: { hp: -4, team: 1 }, lean: 'team' },
        { label: '{p:peer}에게 인수인계를 먼저 시작해 달라고 연락한다', fx: { hp: -1, team: -1 }, lean: 'self' },
        { label: '늦는다고 알리고 도착한 뒤 기록으로 이어받는다', fx: { hp: -2, safe: -1, skill: 1 }, lean: 'learn' }
      ] },
    { id: 'st_night', year: 1, week: 38, tag: '인수인계', vfix: true, cond: SW('life', 'night'),
      title: '빠진 한 줄',
      text: '야간 체질이라 새벽 근무가 편한데, 새벽 인수인계 메모에서 내 쪽 한 줄이 빠진 것을 아침 팀이 찾았습니다. 큰일은 아니었습니다.',
      choices: [
        { label: '아침 팀에 직접 전화로 말하고 메모 양식을 바꾼다', fx: { hp: -3, safe: 2, team: 1 }, lean: 'safe' },
        { label: '메모에 한 줄을 더 적어 두고 넘어간다', fx: { hp: -1, safe: 1 }, lean: 'self' },
        { label: '인계 때 메모 말고 말로 한 번 더 확인하자고 {p:peer}와 정한다', fx: { hp: -3, team: 3 }, lean: 'team' }
      ] },
    /* 시작 조건: 함께하는 사람들 */
    { id: 'st_kind', year: 1, week: 44, tag: '질문', vfix: true, cond: SW('mate', 'kind'),
      title: '선배를 찾는 줄',
      text: '잘 가르쳐 주는 선배에게 물으려는 신입이 많아 점심마다 줄이 생깁니다. 내 질문은 오후에 따로 시간을 내야 하는데 그 시간에는 일이 밀려 있습니다.',
      choices: [
        { label: '질문을 적어 두었다가 퇴근 뒤 시간을 잡는다', fx: { hp: -4, skill: 3 }, lean: 'learn' },
        { label: '같은 질문을 가진 동기들과 묶어 한 번에 묻는다', fx: { hp: -2, team: 3, skill: 1 }, lean: 'team' },
        { label: '일을 먼저 끝내고 질문은 다음 주로 미룬다', fx: { out: 2, skill: -1 }, lean: 'line' }
      ] },
    { id: 'st_strict', year: 1, week: 44, tag: '품질', vfix: true, cond: SW('mate', 'strict'),
      title: '돌려받은 기록',
      text: '품질 담당 {p:qa}이 내 기록을 돌려보내며 소수점 자리까지 맞추라고 합니다. 판정에는 영향이 없는 자리입니다. 다시 고치려면 한 시간이 듭니다.',
      choices: [
        { label: '요구대로 다 고친다', fx: { hp: -4, safe: 3, out: -1 }, lean: 'safe' },
        { label: '판정에 영향이 없는 이유를 설명하고 그대로 둔다', fx: { hp: -2, safe: -2, skill: 1 }, lean: 'learn' },
        { label: '자리 수 기준을 양식에 적어 달라고 요청한다', fx: { hp: -3, team: 1, safe: 1 }, lean: 'team' }
      ] },
    { id: 'st_lone', year: 1, week: 44, tag: '인원', vfix: true, cond: SW('mate', 'lone'),
      title: '혼자 맡은 구역',
      text: '조원이 적어 이번 주 한 구역을 혼자 맡았습니다. 평소 둘이 하던 확인을 한 번만 하게 됩니다. 생산은 맞출 수 있지만 조원들은 이미 지쳐 있습니다.',
      choices: [
        { label: '확인을 두 번 하고 생산 일부를 미룬다', fx: { hp: -5, safe: 3, out: -2 }, lean: 'safe' },
        { label: '확인을 한 번만 하고 생산을 맞춘다', fx: { hp: -3, out: 4 }, lean: 'line',
          out: [{ p: 0.75, fx: {}, news: '그 주 확인에서 이상은 나오지 않았습니다.' }, { p: 0.25, fx: { safe: -6, team: -3 }, news: '한 번만 본 값에서 어긋난 곳이 나중에 드러났습니다.' }] },
        { label: '조장에게 확인을 같이 해 줄 사람을 요청한다', fx: { hp: -1, team: -1 }, lean: 'team' }
      ] },

    /* 줄기 1 · 통째로 달라는 파일 — 갈래 A: 그대로 보냄(x_dataAsk 1번) */
    { id: 's1_a6', year: 6, week: 22, tag: '기록', vfix: true, cond: dataA,
      title: '인용된 값',
      text: '2년 전 통째로 넘긴 기록 파일의 값 하나가 옆 팀 개선 보고서에 그대로 인용되었습니다. 아직 확인하지 않은 값입니다. 보고서는 이번 달 말에 윗선에 올라갑니다.',
      choices: [
        { label: '옆 팀에 미확인 값이라고 알리고 보고서에서 빼 달라고 한다', fx: { hp: -3, team: -2, safe: 2 }, lean: 'safe' },
        { label: '그 값을 직접 다시 확인해 근거를 붙여 준다', fx: { hp: -6, skill: 8, safe: 2 }, lean: 'learn' },
        { label: '그대로 두고 보고서가 올라가기를 기다린다', fx: { hp: 1, team: 1, safe: -3 }, lean: 'self',
          out: [{ p: 0.3, fx: { safe: -6, team: -3 }, news: '윗선 검토에서 값의 출처를 묻는 질문이 나왔습니다.' }, { p: 0.7, fx: {}, news: '보고서는 별말 없이 지나갔습니다.' }] }
      ] },
    { id: 's1_a16', year: 16, week: 28, tag: '표준', vfix: true, cond: dataA,
      title: '출처를 알 수 없는 값',
      text: '파트 표준 문서의 값 가운데 출처가 확인되지 않은 것이 있다는 지적이 감사 전에 들어왔습니다. 처음 내가 통째로 넘긴 파일에서 시작된 값일 수 있습니다.',
      choices: [
        { label: '다음 감사 때까지 그대로 둔다', fx: { hp: 1, out: 1, safe: -3 }, lean: 'line' },
        { label: '표준 문서 전체 값을 다시 확인하고 개정판을 낸다', fx: { hp: -7, safe: 9, team: -1 }, lean: 'safe' },
        { label: '지적받은 값만 표기를 바꾼다', fx: { hp: -2, safe: 1, out: 1 }, lean: 'self' }
      ] },
    /* 갈래 B: 확인한 만큼만 보냄·다 확인하고 보냄(x_dataAsk 2·3번) */
    { id: 's1_b6', year: 6, week: 22, tag: '기록', vfix: true, cond: dataB,
      title: '출처를 묻는 옆 팀',
      text: '2년 전 확인을 거쳐 넘긴 기록 파일을 다른 팀이 근거로 쓰려다 값의 출처를 묻습니다. 확인한 기록을 찾아 정리해야 합니다.',
      choices: [
        { label: '확인한 기록 가운데 필요한 부분만 짧게 정리해 보낸다', fx: { hp: -2, team: 1, safe: 1 }, lean: 'team' },
        { label: '확인 방법과 값의 범위를 문서로 정리해 파트 자료로 올린다', fx: { hp: -6, skill: 8, safe: 2 }, lean: 'learn' },
        { label: '요청한 팀이 직접 확인하라고 한다', fx: { hp: 1, team: -3 }, lean: 'self' }
      ] },
    { id: 's1_b16', year: 16, week: 28, tag: '표준', vfix: true, cond: dataB,
      title: '출처를 묻는 신입',
      text: '신입이 파트 표준 문서의 값마다 출처를 묻습니다. 처음부터 확인한 기록을 남겨 온 덕에 대부분은 답할 수 있습니다. 답하지 못하는 값이 몇 개 있습니다.',
      choices: [
        { label: '답하지 못하는 값은 선배에게 넘긴다', fx: { hp: -1, team: -1 }, lean: 'self' },
        { label: '표준 문서 전체의 출처 표를 만든다', fx: { hp: -7, safe: 9 }, lean: 'safe' },
        { label: '신입과 같이 답하지 못한 값 목록을 만들어 확인한다', fx: { hp: -4, team: 2, safe: 3 }, lean: 'team' }
      ] },

    /* 줄기 2 · 후배의 첫 실수 — 갈래 A: 후배가 쓰게 하고 옆에서 봄(juniorWrite) */
    { id: 's2_a20', year: 20, week: 26, tag: '보고서', vfix: true, cond: jrA,
      title: '스스로 쓰는 보고서',
      text: '9년차에 후배 보고서를 후배가 직접 쓰게 한 뒤로 파트에서는 각자 보고서를 쓰는 일이 자리를 잡았습니다. 이번 분기 생산 목표가 빠듯한데 보고서 검토에 시간이 듭니다.',
      choices: [
        { label: '검토를 파트장이 한꺼번에 하도록 넘긴다', fx: { hp: -1, out: 2, team: -1 }, lean: 'team' },
        { label: '보고서는 쓴 사람이 책임지게 하고 내 시간은 분기 목표에 쓴다', fx: { hp: -3, out: 8, team: -2 }, lean: 'line' },
        { label: '보고서 쓰는 시간을 정해 두고 그 안에서만 쓰게 한다', fx: { hp: -3, team: 2, out: 1 }, lean: 'team' }
      ] },
    { id: 's2_a25', year: 25, week: 14, tag: '인계', vfix: true, cond: function (S) { return jrA(S) && !S.endKind; },
      title: '파트 일을 맡아 보겠다는 후배들',
      text: '마지막 해입니다. 후배들이 한 달씩 번갈아 파트 일을 판단해 보고 싶다고 합니다. 내가 보고서를 쓰게 하고 옆에서 봐 주던 방식이 이어진 결과입니다.',
      choices: [
        { label: '지금까지처럼 중요한 판단은 내가 한다', fx: { hp: -2, out: 2, team: -3 }, lean: 'line' },
        { label: '후배 한 명이 한 달 동안 판단하고 나는 옆에서만 본다', fx: { hp: -4, team: 7, out: -2 }, lean: 'team' },
        { label: '후배들과 일정을 같이 짜되 안전과 품질 판단만 내가 맡는다', fx: { hp: -3, team: 3, safe: 2 }, lean: 'safe' }
      ] },
    /* 갈래 B: 내 이름으로 보고서를 쓰거나 조용히 정리함(x_junior 1·3번) */
    { id: 's2_b20', year: 20, week: 26, tag: '보고서', vfix: true, cond: jrB,
      title: '내게 몰리는 보고서',
      text: '후배 일을 내가 대신 정리하던 습관이 이어져 파트원 몇이 보고서를 내게 맡깁니다. 이번 분기 생산 목표도 빠듯합니다.',
      choices: [
        { label: '몰리는 보고서를 모두 받아 쓴다', fx: { hp: -6, team: 3, out: -2 }, lean: 'team' },
        { label: '쓰는 것은 각자 하게 하고 내 시간은 분기 목표에 쓴다', fx: { hp: -3, out: 8, team: -3 }, lean: 'line' },
        { label: '보고서 양식을 줄여 누구나 쓸 수 있게 한다', fx: { hp: -4, team: 2, out: 1 }, lean: 'learn' }
      ] },
    { id: 's2_b25', year: 25, week: 14, tag: '인계', vfix: true, cond: function (S) { return jrB(S) && !S.endKind; },
      title: '아직 내 판단을 기다리는 파트원',
      text: '마지막 해입니다. 파트원 몇이 어려운 일이 생기면 먼저 내 얼굴을 봅니다. 내가 대신 처리해 온 일이 많았기 때문입니다.',
      choices: [
        { label: '마지막까지 내가 처리한다', fx: { hp: -2, out: 2, team: -3 }, lean: 'line' },
        { label: '일을 하나씩 후배에게 넘기는 계획을 짜고 같이 한다', fx: { hp: -5, team: 9 }, lean: 'team' },
        { label: '어려운 일 목록과 판단 기준을 문서로 남긴다', fx: { hp: -3, safe: 3, team: 2 }, lean: 'safe' }
      ] },

    /* 줄기 3 · 승진 평가 자료 — 갈래 A: 있는 그대로 적음(promoHonest) */
    { id: 's3_a20', year: 20, week: 36, tag: '평가', vfix: true, cond: proA,
      title: '다시 나온 평가 면담',
      text: '9년차 승진 평가 때 개선 성과를 있는 그대로 적었던 일이 올해 평가 면담에서 다시 거론됩니다. 다른 사람들은 숫자가 더 컸다는 말도 들립니다. 이번 평가 자료를 어떻게 적을지 정해야 합니다.',
      choices: [
        { label: '이번에도 있는 그대로 적는다', fx: { safe: 2, out: -1 }, lean: 'safe' },
        { label: '성과를 근거와 함께 크게 정리하되 부풀리지는 않는다', fx: { hp: -5, out: 8 }, lean: 'line' },
        { label: '내 몫과 같이 한 사람 몫을 나눠 적는다', fx: { hp: -2, team: 3, out: -2 }, lean: 'team' }
      ] },
    /* 갈래 B: 숫자를 크게 적거나 후배 몫도 적음(x_promoExam 1·3번) */
    { id: 's3_b20', year: 20, week: 36, tag: '평가', vfix: true, cond: proB,
      title: '근거를 묻는 감사',
      text: '9년차 평가 자료에 적은 숫자를 올해 감사에서 근거 자료와 맞춰 보겠다고 인사 담당 {p:hr}이 연락했습니다. 근거 자료는 일부만 남아 있습니다.',
      choices: [
        { label: '근거를 모아 숫자를 정정해서 낸다', fx: { hp: -5, safe: 3, out: -2 }, lean: 'safe' },
        { label: '남은 근거로 설명서를 쓰고 숫자는 그대로 둔다', fx: { hp: -3, out: 6, safe: -1 }, lean: 'line',
          out: [{ p: 0.65, fx: {}, news: '설명서가 받아들여져 감사가 끝났습니다.' }, { p: 0.35, fx: { safe: -6, team: -3 }, news: '맞지 않는 숫자가 감사 보고서에 적혔습니다.' }] },
        { label: '같이 적은 후배들에게 근거 자료를 같이 찾자고 한다', fx: { hp: -3, team: 2 }, lean: 'team' }
      ] }
  );

  function F(k) { return function (S) { return !!(S.flags && S.flags[k]); }; }
  function REL(id) { return function (S) { return (S.rel[id] || 0) >= 4 && !(S.vary && (S.vary.offP || []).indexOf(id) >= 0); }; }
  function SEEN(id) { return function (S) { return !!S.chose && S.chose[id] !== undefined; }; }
  D.END_BITS = [
    { g: 'start', id: 'grad', when: SW('way', 'grad'), text: '대학원을 마치고 들어와 값의 이론은 알았지만 현장에서 값을 읽는 법은 처음부터 다시 배웠습니다.' },
    { g: 'start', id: 'tech', when: SW('way', 'tech'), text: '현장 실습을 거쳐 들어와 손은 빨랐고, 새 지식은 퇴근 뒤에 따로 채웠습니다.' },
    { g: 'start', id: 'other', when: SW('way', 'other'), text: '다른 업계에서 옮겨 와 조원들과는 빨리 가까워졌고, 이 회사의 기록 양식은 따로 익혔습니다.' },
    { g: 'start', id: 'far', when: SW('life', 'far'), text: '먼 곳에서 통근하며 버스 안에서 자격 공부를 했습니다.' },
    { g: 'start', id: 'near', when: SW('life', 'near'), text: '회사 근처에 살아서 늦게 끝난 날에도 금방 집에 가서 쉴 수 있었습니다.' },
    { g: 'start', id: 'night', when: SW('life', 'night'), text: '밤 근무가 몸에 맞아 야간 조에서 알람을 받는 날이 많았습니다.' },
    { g: 'start', id: 'kind', when: SW('mate', 'kind'), text: '처음 몇 해는 선배가 일지 쓰는 법과 값 읽는 법을 하나씩 짚어 주었습니다.' },
    { g: 'start', id: 'strict', when: SW('mate', 'strict'), text: '품질 담당이 엄격해서 작은 값 차이도 기록으로 남기는 습관이 들었습니다.' },
    { g: 'start', id: 'lone', when: SW('mate', 'lone'), text: '조원이 적은 조에서 시작해 한 사람이 맡는 일이 많았습니다.' },
    { g: 'choice', id: 'studyNight', when: F('studyNight'), text: '퇴근 뒤 야간 과정을 다닌 학기가 있었습니다.' },
    { g: 'choice', id: 'rotateGo', when: F('rotateGo'), text: '6년차에 다른 파트에서 1년을 일하고 돌아왔습니다.' },
    { g: 'choice', id: 'leakReport', when: F('leakReport'), text: '다른 회사로 가는 동료가 자료를 가져가자고 했을 때 거절하고 보안 담당에게 알린 일이 있습니다.' },
    { g: 'choice', id: 'creditGive', when: F('creditGive'), text: '개선 제안서의 앞 이름은 같이 낸 동료에게 양보했습니다.' },
    { g: 'choice', id: 'mentorTeach', when: F('mentorTeach'), text: '사내 신입 교육에서 직무 강의를 맡은 해가 있었습니다.' },
    { g: 'choice', id: 'msgRule', when: F('msgRule'), text: '밤 메신저로 일을 시키지 않는 파트 규칙을 만들어 자리 잡게 했습니다.' },
    { g: 'choice', id: 'auditTold', when: F('auditTold'), text: '고객 감사 전날 빈칸이 있다는 것을 감사 담당에게 미리 말한 적이 있습니다.' },
    { g: 'choice', id: 'stdOwn', when: F('stdOwn'), text: '부서 표준 절차서를 직접 다시 써서 내 이름을 남겼습니다.' },
    { g: 'choice', id: 'nearStop', when: F('nearStop'), text: '큰 사고가 날 뻔한 날에는 일을 멈추고 조사부터 했습니다.' },
    { g: 'choice', id: 'toolTeach', when: F('toolTeach'), text: 'AI 분석 도구가 들어왔을 때는 팀원 교육부터 잡았습니다.' },
    { g: 'stem', id: 'dataA', when: function (S) { return dataA(S) && SEEN('d:s1_a6')(S); }, text: '2년차에 확인 없이 통째로 넘긴 파일의 값은 6년차에 다른 팀 보고서에서 다시 만났습니다.' },
    { g: 'stem', id: 'dataB', when: function (S) { return dataB(S) && SEEN('d:s1_b6')(S); }, text: '2년차에 확인을 거쳐 넘긴 기록은 6년차에 다른 팀이 값의 출처를 물어 올 때 근거가 되었습니다.' },
    { g: 'stem', id: 'jrA', when: SEEN('d:s2_a20'), text: '9년차에 후배가 보고서를 직접 쓰게 한 뒤로 파트에서는 각자 보고서를 쓰는 일이 자리를 잡았습니다.' },
    { g: 'stem', id: 'jrB', when: SEEN('d:s2_b20'), text: '9년차 후배의 첫 실수를 내가 대신 정리한 뒤로 보고서가 내게 몰리는 해가 이어졌습니다.' },
    { g: 'stem', id: 'proA', when: SEEN('d:s3_a20'), text: '9년차 승진 평가에 성과를 있는 그대로 적은 일은 20년차 평가 면담에서 다시 거론되었습니다.' },
    { g: 'stem', id: 'proB', when: SEEN('d:s3_b20'), text: '9년차 평가 자료에 적은 숫자는 20년차 감사에서 근거 자료와 맞춰 보았습니다.' },
    { g: 'person', id: 'han', when: function (S) { return REL('han')(S) && SEEN('a:han3')(S); }, text: '퇴직한 한 선배의 작업 메모는 파트 문서로 남았습니다.' },
    { g: 'person', id: 'seo', when: function (S) { return REL('seo')(S) && SEEN('a:seo3')(S); }, text: '동기 서와는 직군이 달라도 점심에 가끔 만나 서로 일 이야기를 했습니다.' },
    { g: 'person', id: 'moon', when: function (S) { return REL('moon')(S) && SEEN('a:moon3')(S); }, text: '문 책임과는 장비 사례집을 같이 묶은 뒤에도 가끔 장비 이야기를 주고받았습니다.' },
    { g: 'person', id: 'jin', when: function (S) { return REL('jin')(S) && SEEN('a:jin3')(S); }, text: '진은 사내 교육에서 만난 뒤 내 후배가 되어 한동안 같이 일했습니다.' }
  ];
  D.BRANCHES = [
    { id: 'dataA', when: dataA }, { id: 'dataB', when: dataB },
    { id: 'jrA', when: jrA }, { id: 'jrB', when: jrB },
    { id: 'proA', when: proA }, { id: 'proB', when: proB }
  ];

  D.EVENTS = [
    { id: 'e_first', year: 1, week: 7, text: '첫 주에 헷갈리던 장비 화면 이름을 이제 다 압니다.', fx: { skill: 2 } },
    { id: 'e_gownPair', year: 2, week: 4, cond: FL('gownPair'), echo: true, title: '서로 봐 주기', text: '동기와 서로 방진복을 봐 주던 방식을 신입들도 따라 합니다.', fx: { team: 2 } },
    { id: 'e_rookieTold', year: 2, week: 6, cond: FL('rookieTold'), echo: true, title: '측정값 칸', text: '지난해 조장이 다시 설명한 뒤로 측정값을 다른 칸에 적는 일이 없었습니다.', fx: { safe: 2 } },
    { id: 'e_swapGive', year: 2, week: 30, cond: FL('swapGive'), echo: true, title: '바꿔 준 야간', text: '야간조를 바꿔 주었던 선배가 내 휴무 하루를 대신 서 주었습니다.', fx: { hp: 4 } },
    { id: 'e_oddTold', year: 4, week: 4, cond: FL('oddTold'), echo: true, title: '밀리던 값', text: '재작년 세웠던 장비에서 부품 마모가 일찍 잡혔다는 이야기를 들었습니다.', fx: { safe: 2, team: 1 } },
    { id: 'e_gradTeach', year: 6, week: 4, cond: FL('gradTeach'), echo: true, title: '가르친 신입', text: '2년 전 가르친 신입이 이제 다른 신입에게 장비 화면을 설명합니다.', fx: { team: 2 } },
    { id: 'e_gradDoc', year: 6, week: 4, cond: FL('gradDoc'), echo: true, title: '교육 자료', text: '조에서 만든 신입 교육 자료를 다른 조도 빌려 갔습니다.', fx: { imp: 1, out: 1 } },
    { id: 'e_skipAsk', year: 9, week: 4, cond: FL('skipAsk'), echo: true, title: '바꾼 점검 순서', text: '조장 결재로 바꾼 점검 순서가 라인 표준에 들어갔습니다.', fx: { safe: 2 } },
    { id: 'e_autoLearn', year: 12, week: 4, cond: FL('autoLearn'), echo: true, title: '새 시스템', text: '3년 전 배운 자동화 시스템 덕에 다른 라인에서 문의가 옵니다.', fx: { skill: 2, team: 1 } },
    { id: 'e_rumorData', year: 16, week: 4, cond: FL('rumorData'), echo: true, title: '두 조 일지', text: '두 조 일지를 맞춰 보던 방식이 교대 일지 양식에 들어갔습니다.', fx: { safe: 2 } },
    { id: 'e_followAsk', year: 2, week: 4, cond: FL('followAsk'), echo: true, title: '질문 목록', text: '지난해 들고 다닌 질문 목록을 한 선배가 신입용으로 복사해 갔습니다.', fx: { team: 2 } },
    { id: 'e_signStop', year: 2, week: 6, cond: FL('signStop'), echo: true, title: '세웠던 장비', text: '지난해 세워 점검한 장비는 그 뒤로 한 번도 서지 않았습니다.', fx: { safe: 2 } },
    { id: 'e_partProof', year: 2, week: 8, cond: FL('partProof'), echo: true, title: '검증 자료', text: '장비 회사가 보내 준 검증 자료가 파트 부품 목록에 붙었습니다.', fx: { skill: 1 } },
    { id: 'e_vendorMeet', year: 4, week: 4, cond: FL('vendorMeet'), echo: true, title: '세 사람 회의', text: '재작년 장비 앞에서 셋이 모인 뒤로 장비 회사 엔지니어가 먼저 연락합니다.', fx: { team: 2 } },
    { id: 'e_soundCall', year: 4, week: 8, cond: FL('soundCall'), echo: true, title: '그날 밤 전화', text: '한 선배가 그날 밤 전화 이야기를 신입들에게 했다고 들었습니다.', fx: { team: 1 } },
    { id: 'e_pmEarly', year: 6, week: 4, cond: FL('pmEarly'), echo: true, title: '앞당긴 점검', text: '2년 전 휴가 전에 앞당겨 점검한 장비 셋은 그해 한 번도 서지 않았습니다.', fx: { safe: 2 } },
    { id: 'e_ilStd', year: 9, week: 4, cond: FL('ilStd'), echo: true, title: '인터락 기준', text: '3년 전 낸 인터락 기준안이 파트 표준이 되었습니다. 반대하던 선배도 지금은 그 표를 씁니다.', fx: { safe: 3, team: 1 } },
    { id: 'e_robotJoin', year: 12, week: 4, cond: FL('robotJoin'), echo: true, title: '점검 로봇', text: '3년 전 들어간 자동화 과제의 로봇이 이제 장비 점검을 돕습니다.', fx: { skill: 2, out: 1 } },
    { id: 'e_cycleData', year: 16, week: 4, cond: FL('cycleData'), echo: true, title: '다시 짠 주기', text: '4년 전 장비별로 다시 짠 교체 주기 덕에 부품 비용과 고장이 함께 줄었습니다.', fx: { out: 2, safe: 1 } },
    { id: 'e_recipeWhy', year: 2, week: 4, cond: FL('recipeWhy'), echo: true, title: '조건의 까닭', text: '지난해 조건마다 까닭을 물어 둔 공책이 팀 공유 문서가 되었습니다.', fx: { team: 1, skill: 1 } },
    { id: 'e_partialWait', year: 2, week: 6, cond: FL('partialWait'), echo: true, title: '기다린 결과', text: '지난해 기다린 전체 결과에서 B 조건은 뒤 공정에서 문제가 있었습니다. 기다린 덕에 바꾸지 않았습니다.', fx: { safe: 3 } },
    { id: 'e_hypoFix', year: 2, week: 8, cond: FL('hypoFix'), echo: true, title: '고쳐 쓴 보고서', text: '고쳐 쓴 보고서를 본 팀장이 다음 평가 설계를 맡겼습니다.', fx: { skill: 1, out: 1 } },
    { id: 'e_eqTogether', year: 4, week: 4, cond: FL('eqTogether'), echo: true, title: '장비 파트와', text: '재작년 같이 데이터를 본 장비 파트 엔지니어가 이상을 먼저 알려 줍니다.', fx: { team: 2 } },
    { id: 'e_flexShare', year: 4, week: 8, cond: FL('flexShare'), echo: true, title: '나눠 맡은 확인', text: '평가 확인을 나눠 맡는 방식이 팀에 자리 잡았습니다.', fx: { hp: 2 } },
    { id: 'e_splitSmall', year: 6, week: 4, cond: FL('splitSmall'), echo: true, title: '작은 평가', text: '2년 전 먼저 해 본 작은 평가 결과로 시간 조건을 반만 줄였습니다. 생산도 품질도 지켰습니다.', fx: { out: 2, safe: 1 } },
    { id: 'e_condHold', year: 9, week: 4, cond: FL('condHold'), echo: true, title: '일부 장비부터', text: '3년 전 일부 장비에만 먼저 넣은 변경이 문제없이 모든 장비로 넓혀졌습니다.', fx: { safe: 2, out: 1 } },
    { id: 'e_genLead', year: 12, week: 4, cond: FL('genLead'), echo: true, title: '끝난 세대 양산', text: '3년 전 맡은 세대 양산이 끝났습니다. 다음 세대 회의에 내 자료가 쓰입니다.', fx: { out: 2 } },
    { id: 'e_stdBoth', year: 16, week: 4, cond: FL('stdBoth'), echo: true, title: '두 안의 평가', text: '4년 전 두 팹 안을 같이 평가한 결과가 지금 기준이 되었습니다.', fx: { team: 2, safe: 1 } },
    { id: 'e_phdTogether', year: 20, week: 4, cond: FL('phdTogether'), echo: true, title: '함께 쓴 분석', text: '4년 전 반박하던 후배와 같이 쓴 분석이 팀 교육 자료가 되었습니다.', fx: { team: 2 } },
    { id: 'e_badgeRule', year: 2, week: 4, cond: FL('badgeRule'), echo: true, title: '출입 기록', text: '고객사 보안 점검에서 우리 회사 사람 가운데 출입 기록이 가장 깔끔했다는 말을 들었습니다.', fx: { team: 2 } },
    { id: 'e_tempRoot', year: 2, week: 6, cond: FL('tempRoot'), echo: true, title: '하루 더 세운 장비', text: '지난해 하루 더 세워 찾은 원인 덕에 같은 모델 장비 넷의 같은 고장을 막았습니다.', fx: { safe: 2, team: 2 } },
    { id: 'e_reportFix', year: 2, week: 8, cond: FL('reportFix'), echo: true, title: '시각 기록', text: '고객사가 우리 리포트의 시각 기록을 그대로 믿고 다운타임을 셉니다.', fx: { team: 1 } },
    { id: 'e_oncallTake', year: 2, week: 36, cond: FL('oncallTake'), echo: true, title: '대신 받은 온콜', text: '온콜을 대신 받아 주었던 선임이 내 출장 주에 호출 둘을 맡아 주었습니다.', fx: { hp: 3 } },
    { id: 'e_partsExplain', year: 4, week: 4, cond: FL('partsExplain'), echo: true, title: '설명한 일정', text: '재작년 부품 일정을 설명했던 고객 엔지니어가 이번에는 먼저 여유를 두고 요청합니다.', fx: { team: 2 } },
    { id: 'e_engStudy', year: 6, week: 4, cond: FL('engStudy'), echo: true, title: '해외 설치', text: '2년 전 시작한 영어 공부로 해외 설치팀에 다녀왔습니다.', fx: { skill: 3 } },
    { id: 'e_upgradeData', year: 9, week: 4, cond: FL('upgradeData'), echo: true, title: '고객이 정한 업그레이드', text: '3년 전 데이터를 보고 업그레이드를 미룬 고객사가 올해 스스로 업그레이드를 요청했습니다.', fx: { out: 2, team: 1 } },
    { id: 'e_secProc', year: 12, week: 4, cond: FL('secProc'), echo: true, title: '반출 절차', text: '3년 전 정식으로 요청한 로그 반출 절차가 고객사 규정에 들어갔습니다. 이제 사흘 걸리던 일이 하루면 됩니다.', fx: { out: 2, team: 1 } },
    { id: 'e_rivalEdu', year: 16, week: 4, cond: FL('rivalEdu'), echo: true, title: '교육한 엔지니어', text: '4년 전 교육한 고객 엔지니어들이 다음 증설 장비를 우리 회사 것으로 고르자고 했다고 들었습니다.', fx: { team: 2, out: 1 } },
    { id: 'e_tripJunior', year: 20, week: 4, cond: FL('tripJunior'), echo: true, title: '대신 보낸 후배', text: '4년 전 대신 해외 설치에 보낸 후배가 이제 설치 책임을 맡습니다.', fx: { team: 2 } },
    { id: 'e_firstPayEdu', year: 2, week: 10, cond: FL('firstPayEdu'), echo: true, title: '끊었던 강의', text: '지난해 끊은 강의를 마쳤습니다.', fx: { edu: 1 } },
    { id: 'e_checkupGo', year: 4, week: 6, cond: FL('checkupGo'), echo: true, title: '바로 간 재검', text: '재작년 바로 간 재검 덕에 일찍 치료를 마쳤습니다.', fx: { hp: 3 } },
    { id: 'e_safetyEdu', year: 4, week: 10, cond: FL('safetyEdu'), echo: true, title: '들었던 교육', text: '재작년 들었던 비상 대피 교육대로 가스 경보 때 같이 일하던 사람들을 먼저 내보냈습니다.', fx: { safe: 2, team: 1 } },
    { id: 'e_offerHeard', year: 6, week: 6, cond: FL('offerHeard'), echo: true, title: '들어 둔 조건', text: '조건을 들어 두었던 회사에서 아직 자리가 있다는 메일이 왔습니다.', fx: { hp: 1 } },
    { id: 'e_studyNight', year: 6, week: 8, cond: FL('studyNight'), echo: true, title: '야간 과정', text: '2년 전 시작한 야간 과정을 마쳤습니다.', fx: { skill: 3, edu: 1 } },
    { id: 'e_rotateGo', year: 9, week: 6, cond: FL('rotateGo'), echo: true, title: '다른 파트에서 본 것', text: '로테이션 때 알게 된 사람들이 다른 파트 일을 먼저 알려 줍니다.', fx: { team: 2 } },
    { id: 'e_leakReport', year: 9, week: 10, cond: FL('leakReport'), echo: true, title: '알린 일', text: '3년 전 알린 일은 조용히 처리되었습니다. 그 뒤 보안 교육에서 비슷한 사례가 소개되었습니다.', fx: { safe: 1 } },
    { id: 'e_juniorWrite', year: 12, week: 6, cond: FL('juniorWrite'), echo: true, title: '진의 보고서', text: '후배 진이 신입에게 보고서 쓰는 법을 가르칩니다. 내가 했던 말을 그대로 씁니다.', fx: { team: 2 } },
    { id: 'e_promoHonest', year: 12, week: 8, cond: FL('promoHonest'), echo: true, title: '그대로 적은 자료', text: '3년 전 있는 그대로 적은 평가 자료가 다시 볼 때도 숫자가 맞았습니다.', fx: { safe: 1, out: 1 } },
    { id: 'e_auditTold', year: 16, week: 6, cond: FL('auditTold'), echo: true, title: '미리 말한 빈칸', text: '4년 전 감사 때 빈칸을 미리 말한 일로 고객사 감사 담당이 먼저 기록 양식을 같이 고치자고 합니다.', fx: { team: 2, safe: 1 } },
    { id: 'e_jinStay', year: 16, week: 8, cond: FL('jinStay'), echo: true, title: '남은 후배', text: '그만두려던 후배 진이 이제 자기 후배를 받았습니다.', fx: { team: 2 } },
    { id: 'e_planCut', year: 20, week: 4, cond: FL('was_planCut'), echo: true, title: '줄인 계획', text: '4년 전 줄인 계획 때 팀을 떠난 사람이 없었습니다.', fx: { team: 1 } },
    { id: 'e_evalRecord', year: 20, week: 6, cond: FL('evalRecord'), echo: true, title: '기록으로 매긴 평가', text: '4년 전 낮은 등급을 받았던 팀원이 그때 설명한 기준으로 후배를 평가하겠다고 합니다.', fx: { team: 2 } },
    { id: 'e_stdOwn', year: 20, week: 8, cond: FL('stdOwn'), echo: true, title: '내 이름의 절차서', text: '4년 전 쓴 절차서대로 해서 장비 정지를 한 시간 안에 풀었다는 보고가 올라왔습니다.', fx: { safe: 2 } },
    { id: 'e_nearStop', year: 25, week: 4, cond: FL('nearStop'), echo: true, title: '세웠던 이틀', text: '5년 전 이틀 세우고 찾은 원인이 다른 팹 배관 점검 기준에 들어갔습니다.', fx: { safe: 2, team: 1 } },
    { id: 'e_toolTeach', year: 25, week: 6, cond: FL('toolTeach'), echo: true, title: '분석 도구', text: '5년 전 팀원 교육부터 잡은 분석 도구를 이제 신입도 첫 주에 씁니다.', fx: { team: 1 } },
    /* v23: 표시도 되풀이도 없던 창에 단 소식 */
    { id: 'e_certGo', year: 9, week: 16, cond: FL('certGo'), echo: true, title: '설비 기초 자격', text: '3년 전 딴 설비 기초 자격으로 간단한 점검은 이제 직접 합니다.', fx: { skill: 2, out: 1 } },
    { id: 'e_talkGo', year: 9, week: 8, cond: FL('talkGo'), echo: true, title: '발표를 본 사람', text: '3년 전 사내 학술 발표를 본 다른 팹 엔지니어가 같은 조건을 물어 왔습니다.', fx: { team: 1, skill: 1 } },
    { id: 'e_creditGive', year: 9, week: 14, cond: FL('creditGive'), echo: true, title: '앞자리 이름', text: '3년 전 앞자리를 양보한 동료가 이번 제안서에는 내 이름을 앞에 적었습니다.', fx: { imp: 1, team: 1 } },
    { id: 'e_mentorTeach', year: 12, week: 14, cond: FL('mentorTeach'), echo: true, title: '강의를 들은 신입', text: '3년 전 내 직무 강의를 들은 신입 둘이 우리 쪽으로 지원해 왔습니다.', fx: { team: 2 } },
    { id: 'e_msgRule', year: 12, week: 16, cond: FL('msgRule'), echo: true, title: '밤 메신저 규칙', text: '3년 전 낸 밤 메신저 규칙이 자리 잡아 밤에 오는 연락이 줄었습니다.', fx: { hp: 2 } },
    { id: 'e_nightCut', year: 20, week: 12, cond: FL('nightCut'), echo: true, title: '줄인 투입량', text: '4년 전 야간 투입량을 줄이자고 한 일 뒤로 조장 회의에 야간 인원 기준이 생겼습니다.', fx: { team: 2 } },
    { id: 'e_ppeEdu', year: 20, week: 14, cond: FL('ppeEdu'), echo: true, title: '다시 잡은 교육', text: '4년 전 다시 잡은 안전 교육 뒤로 우리 부서 보호구 지적이 없었습니다.', fx: { safe: 2 } },
    { id: 'e_newLineSend', year: 25, week: 10, cond: FL('newLineSend'), echo: true, title: '새 라인의 조원들', text: '5년 전 새 라인으로 보낸 조원 셋이 그 라인에서 조장과 교육 담당이 되었습니다.', fx: { team: 2 } },
    { id: 'e_instRule', year: 25, week: 12, cond: FL('instRule'), echo: true, title: '절차대로 한 설치', text: '5년 전 절차대로 설치한 장비들이 첫해를 큰 고장 없이 넘겼다고 고객사가 알려 왔습니다.', fx: { safe: 2, team: 2 } }
  ];

  /* ---------- 「라인이 섰다」 창: 직군마다, 단계(0: 2~4년차, 1: 6~12년차, 2: 16년차부터)마다 글 둘. 한 판에 같은 글은 한 번 ---------- */
  D.BLAME = {
    head: '라인이 섰다', tag: '책임',
    text: {
      op: [['새벽 세 시, 담당 장비가 멈췄습니다. 설비 엔지니어는 웨이퍼 용기를 잘못 올렸다고 하고, 내 일지에는 그런 기록이 없습니다.', '보류된 로트 셋이 내 근무 시간에 지나갔습니다. 품질 담당은 오퍼레이터 확인이 빠졌다고 하고, 장비 화면에는 경고가 없었습니다.'],
        [ '같은 장비가 한 달에 세 번 섰습니다. 설비 파트는 조가 장비를 거칠게 쓴다고 하고, 조원들은 정기 점검이 늦었다고 합니다.', '다른 조 근무 때 시작된 문제가 내 조 시간에 터졌습니다. 어느 조 일지에 적을지 회의가 열렸습니다.'],
        ['조원 실수로 보이는 정지가 났습니다. 조장인 내가 경위서를 써야 하는데, 장비 기록에도 이상한 줄이 있습니다.', '라인 전체가 두 시간 섰습니다. 회의에서 오퍼레이터 교육 부족이라는 말이 먼저 나왔습니다.']],
      eq: [['고친 지 이틀 된 장비가 다시 섰습니다. 공정 엔지니어는 내 점검이 덜 됐다고 하고, 나는 조건이 바뀐 것을 의심합니다.', '야간 당직 때 멈춘 장비를 두고 오퍼레이터는 알람을 제때 불렀다고 하고, 호출 기록은 20분 늦습니다.'],
        ['같은 모델 장비 셋이 같은 증상으로 섰습니다. 장비 회사는 우리 PM 방식 탓이라 하고, 파트는 장비 설계 탓이라 봅니다.', '새로 바꾼 부품을 넣은 장비에서 산포가 커졌습니다. 공정 팀은 부품을, 구매 팀은 설치 방법을 의심합니다.'],
        ['파트원이 점검한 장비가 섰습니다. 파트장으로서 원인을 정해 보고해야 합니다. 파트원은 지시대로 했다고 합니다.', '라인 정지 회의에서 설비 파트 책임이라는 말이 먼저 나왔습니다. 데이터는 아직 반반입니다.']],
      pe: [['내가 바꾼 조건이 들어간 뒤 불량이 늘었습니다. 장비 파트는 조건 탓이라 하고, 나는 장비 한 대만 튀는 것을 봤습니다.', '평가 로트가 보류되었습니다. 오퍼레이터는 계획서대로 했다고 하고, 계획서에는 내가 빠뜨린 줄이 있을 수도 있습니다.'],
        ['수율이 한 주 동안 떨어졌습니다. 앞 공정 팀은 우리 공정을, 우리는 앞 공정을 의심합니다.', '팹 두 곳 가운데 우리 팹만 불량이 늘었습니다. 다른 팹은 우리 조건 관리 탓이라 합니다.'],
        ['팀원이 낸 조건 변경 뒤 라인이 섰습니다. 팀장으로서 원인을 정해야 합니다.', '고객 불만이 들어온 제품을 거슬러 올라가니 우리 공정을 지난 로트였습니다. 다른 공정도 같이 지났습니다.']],
      cs: [['우리 회사 장비가 고객 팹에서 섰습니다. 고객 엔지니어는 장비 결함이라 하고, 로그에는 고객 쪽 조건 변경이 보입니다.', '설치하고 한 달 된 장비가 섰습니다. 고객사는 설치 불량이라 하고, 우리 설치 기록에는 빠진 것이 없습니다.'],
        ['고객사 장비 넷이 같은 날 섰습니다. 고객사는 우리 부품을, 우리는 고객사 유틸리티 공급을 의심합니다.', '고객사 감사에서 우리 장비가 다운타임 1위로 나왔습니다. 고객사는 서비스 대응이 느렸다고 합니다.'],
        ['후배가 맡은 고객 장비가 섰습니다. 지역 책임자로서 고객사에 원인을 설명해야 합니다.', '고객사 경영진 회의에 우리 장비 정지가 올라갔습니다. 본사는 현장 대응 문제로 정리하자고 합니다.']]
    },
    labels: { own: '내 쪽부터 확인해 인정할 것은 인정한다', dig: '데이터를 모아 원인을 끝까지 밝힌다', pass: '다른 쪽 원인으로 정리하고 다시 돌린다', up: '합동 회의에 올려 판단을 맡긴다' },
    /* v23: 직군마다 선택지 글과 손익이 다르다(순서는 own·dig·pass·up 그대로, 자동은 0 또는 3을 고름).
       passP: 넘긴 일로 남는 확률, pm: 미룬 정기 점검 증감(설비), evalAdd: 평가 결과 하나 추가(공정), down: 고객 다운타임 시간(CS), spawn: 생기는 일 */
    choices: {
      op: [
        { act: 'own', label: '내 일지부터 펴고 빠진 확인은 인정한다', fx: { safe: 2, team: 3, out: -3 }, lean: 'safe' },
        { act: 'dig', label: '장비 기록과 두 조 일지를 맞춰 원인을 끝까지 찾는다', fx: { hp: -5, out: -2, skill: 2 }, out: [{ p: 0.6, delay: 4, fx: { safe: 3 }, news: '끝까지 맞춰 본 일지로 같은 정지를 막았습니다.' }, { p: 0.4, delay: 4, fx: {} }], lean: 'learn' },
        { act: 'pass', label: '설비 쪽 원인으로 적고 장비를 다시 돌린다', fx: { out: 4, team: -2 }, passP: 0.4, lean: 'line' },
        { act: 'up', label: '조장에게 올려 두 조 합동 확인을 잡는다', fx: { hp: -2, team: 2, out: -1 }, spawn: 'log', note: '일지 일 하나가 생김', lean: 'team' }
      ],
      eq: [
        { act: 'own', label: '내 점검 기록부터 다시 보고 빠진 항목은 인정한다', fx: { safe: 3, team: 1, out: -2 }, lean: 'safe' },
        { act: 'dig', label: '장비를 세우고 PM 하듯 열어 원인을 찾는다', fx: { hp: -6, out: -4, skill: 3 }, out: [{ p: 0.7, delay: 4, fx: { safe: 3, out: 2 }, news: '열어 본 장비가 그 뒤로 같은 증상 없이 돌았습니다.' }, { p: 0.3, delay: 4, fx: {} }], pm: -1, note: '미룬 정기 점검 1건 줄어듦', lean: 'learn' },
        { act: 'pass', label: '임시조치로 살리고 원인은 장비 회사 쪽으로 적는다', fx: { out: 4, team: -1 }, passP: 0.45, pm: 1, note: '미룬 정기 점검 1건 늘어남', lean: 'line' },
        { act: 'up', label: '장비 회사에 합동 분석을 요청한다', fx: { hp: -2, team: 1, out: -1 }, spawn: 'vend', note: '장비사 협의 일 하나가 생김', lean: 'team' }
      ],
      pe: [
        { act: 'own', label: '내 조건 변경부터 원인 후보에 올린다', fx: { safe: 2, team: 2, out: -2 }, lean: 'safe' },
        { act: 'dig', label: '조건을 나눈 재평가를 넣어 원인을 가린다', fx: { hp: -4, out: -2, skill: 2 }, evalAdd: 1, note: '평가 결과 하나가 8~14주 뒤에 옴(품질 +2, 생산 +2, 숙련 +1)', lean: 'learn' },
        { act: 'pass', label: '앞 공정 쪽 원인으로 보고하고 조건은 그대로 둔다', fx: { out: 3, team: -3 }, passP: 0.4, lean: 'line' },
        { act: 'up', label: '수율 팀과 합동 분석 회의를 연다', fx: { hp: -2, team: 2 }, spawn: 'meet', note: '회의 일 하나가 생김', lean: 'team' }
      ],
      cs: [
        { act: 'own', label: '우리 쪽 설치·서비스 기록부터 고객과 같이 본다', fx: { safe: 2, team: 3, out: -3 }, lean: 'safe' },
        { act: 'dig', label: '장비를 하루 더 세우고 원인을 끝까지 찾는다', fx: { hp: -5, skill: 2, team: -2 }, down: 4, out: [{ p: 0.6, delay: 4, fx: { team: 4, safe: 2 }, news: '하루 더 세워 찾은 원인을 고객사가 받아들였습니다.' }, { p: 0.4, delay: 4, fx: {} }], note: '고객 다운타임 +4시간', lean: 'learn' },
        { act: 'pass', label: '고객사 조건 탓으로 리포트를 쓰고 장비를 돌린다', fx: { out: 3, team: -3 }, passP: 0.4, lean: 'line' },
        { act: 'up', label: '본사에 원격 분석을 맡기고 고객에게 일정만 알린다', fx: { hp: -1, out: -1 }, spawn: 'hq', out: [{ p: 0.5, delay: 4, fx: { team: 2 }, news: '본사 분석이 원인을 짚어 고객사가 받아들였습니다.' }, { p: 0.5, delay: 4, fx: { team: -2 }, news: '본사 답이 늦어 고객사가 다시 독촉했습니다.' }], note: '본사 문의 일 하나가 생김', lean: 'team' }
      ]
    },
    notes: { dig: '나중에 60% 품질 +3', up: '보고 일 하나가 생김' },
    news: { own: '먼저 인정한 일로 회의가 짧게 끝났습니다.', dig: '원인을 찾는 데 한 주가 걸렸습니다.', pass: '라인은 바로 다시 돌았습니다.', up: '합동 회의 날짜가 잡혔습니다.', digOk: '끝까지 찾은 원인이 같은 정지를 막았습니다.' }
  };

  /* ---------- 직군마다 「두 일」 창: 급한 일 둘이 손에 있을 때(한 해 한 번) ---------- */
  D.DUAL = {
    op: { head: '급한 로트', tag: '순서', keys: ['lot', 'check', 'alarm', 'defect'],
      text: ['「{a}」{과} 「{b}」{이} 함께 들어왔습니다. 생산 회의에서 급한 로트를 먼저 돌리라는 말이 내려왔습니다.', '야간조에 「{a}」{과} 「{b}」{이} 겹쳤습니다. 조원 하나는 쉬는 중입니다.', '교대 30분 전, 「{a}」{과} 「{b}」{이} 남았습니다. 다음 조는 벌써 방진복을 입고 있습니다.'],
      help: '조장에게 순서를 묻는다', helpNote: '하나는 조장이 다른 조원에게 넘김', split: '둘 다 짧게 확인하고 넘긴다', splitPass: '둘 다 짧게 넘긴' },
    eq: { head: '두 장비', tag: '순서', keys: ['trouble', 'pm', 'preq', 'down'],
      text: ['「{a}」{과} 「{b}」{이} 함께 들어왔습니다. 몸은 하나이고 두 장비는 건물 끝과 끝에 있습니다.', '당직 밤에 「{a}」{과} 「{b}」{이} 겹쳤습니다. 한 선배는 전화를 받지 않습니다.', '「{a}」{을} 보던 중에 「{b}」 연락이 왔습니다. 생산 회의는 한 시간 뒤입니다.'],
      help: '장비 회사 엔지니어에게 하나를 맡긴다', helpNote: '하나는 장비 회사가 맡음(비용·신뢰)', split: '둘 다 임시조치로 살린다', splitPass: '두 장비를 임시조치로 넘긴' },
    pe: { head: '회의 둘', tag: '순서', keys: ['res', 'cond', 'meet', 'split'],
      text: ['「{a}」{과} 「{b}」{이} 같은 오후에 잡혔습니다. 둘 다 내가 자료를 들고 가야 합니다.', '「{a}」{을} 준비하는데 「{b}」 일이 급하다는 메일이 왔습니다.', '유연근무 주에 「{a}」{과} 「{b}」{이} 겹쳤습니다.'],
      help: '장비 파트에 하나를 넘긴다', helpNote: '하나는 장비 파트가 맡음', split: '둘 다 짧게 정리해 넘긴다', splitPass: '두 일을 짧게 정리해 넘긴' },
    cs: { head: '두 고객', tag: '순서', keys: ['call', 'cpm', 'inst'],
      text: ['「{a}」{과} 「{b}」{이} 같은 시각에 왔습니다. 두 고객사는 차로 한 시간 떨어져 있습니다.', '온콜 밤에 「{a}」{과} 「{b}」 연락이 이어졌습니다.', '설치 출장 중에 「{a}」{과} 「{b}」{이} 들어왔습니다. 몸은 출장지에 있습니다.'],
      help: '본사에 원격 지원을 요청한다', helpNote: '하나는 본사가 원격으로 봄(시간이 더 걸림)', split: '둘 다 임시조치만 한다', splitPass: '두 고객 장비를 임시조치로 넘긴' },
    first: '「{a}」부터', second: '「{b}」부터'
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
