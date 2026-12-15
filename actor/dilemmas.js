/* 첫 대사 · 딜레마, 들어온 일, 큰 오디션, 결말 조각. ACTOR_DATA 에 보탭니다(data.js 다음에 불러옴).
   주 번호는 1부터. 사람 이름은 {p:역할}(peer 동기 배우, senior 선배 배우, boss 알바 사장님, dir 연출님, mgr 실장님, cd 캐스팅 팀장님).
   선택지 end: 'teach'|'make'|'quit' 은 그해 끝에 판이 끝납니다(선택지 note 에 적음). */
(function (root) {
  var D = root.ACTOR_DATA || (typeof module !== 'undefined' && module.exports && require('./data.js'));

  function FL(f) { return function (S) { return !!(S.flags && S.flags[f]); }; }
  function NFL(f) { return function (S) { return !(S.flags && S.flags[f]); }; }
  function SW(ax, id) { return function (S) { return !!(S.vary && S.vary.starts && S.vary.starts[ax] === id); }; }
  function CH(S, id) { return S.chose ? S.chose['d:' + id] : undefined; }
  function CHA(S, id) { return S.chose ? S.chose['a:' + id] : undefined; }
  function SEEN(id) { return function (S) { return !!S.chose && S.chose[id] !== undefined; }; }
  function REL(id) { return function (S) { return ((S.rel || {})[id] || 0) >= 4 && !(S.vary && (S.vary.offP || []).indexOf(id) >= 0); }; }
  /* v30: 무대(연극·뮤지컬)에 선 적이 있는 판. 극단 단원으로 시작했거나, 무대·뮤지컬 길이거나, 연극·뮤지컬 일을 받은 적이 있음 */
  function STAGED(S) {
    var f = S.flags || {}, st = (S.vary && S.vary.starts) || {}, k = S.kinds || {};
    return st.base === 'troupe' || S.path === 'stage' || S.path === 'musical' || !!(f.playCheap || f.dirJoin || f.dirPart || f.troupeStay || k.stage || k.musical);
  }
  function NSTAGED(S) { return !STAGED(S); }
  D.STAGED = STAGED;
  function CHI(id, list) { return function (S) { return list.indexOf(CH(S, id)) >= 0; }; }
  function UNPAID_A(S) { var c = CH(S, 'a_unpaid'); return c === 0 || c === 2 || c === 3; }
  var END_NOTE = '올해 끝에 판이 끝남';

  /* ---------- 딜레마(공통 20) ---------- */
  D.DILEMMAS = [
    { id: 'a_profile', year: 1, week: 6, tag: '프로필', title: '프로필 사진',
      text: '지원서에 붙일 프로필 사진이 필요합니다. 12만 원을 받는 배우 프로필 스튜디오가 있고, 사진을 전공한 친구는 공짜로 찍어 주겠다고 합니다. 통장에는 이번 달 생활비가 들어 있습니다.',
      alt: [{ when: SW('life', 'rent'), text: '지원서에 붙일 프로필 사진이 필요합니다. 12만 원을 받는 배우 프로필 스튜디오가 있고, 사진을 전공한 친구는 공짜로 찍어 주겠다고 합니다. 통장에는 이번 달 월세가 들어 있습니다.' },
        { when: SW('life', 'family'), text: '지원서에 붙일 프로필 사진이 필요합니다. 12만 원을 받는 배우 프로필 스튜디오가 있고, 사진을 전공한 친구는 공짜로 찍어 주겠다고 합니다. 통장에는 이번 달 집에 보낼 생활비가 들어 있습니다.' }],
      choices: [
        { label: '12만 원짜리 스튜디오에서 찍는다', fx: { coin: -12, rep: 3 }, note: '심사 쪽에 익숙한 사진', lean: 'craft' },
        { label: '친구에게 부탁하고 밥을 산다', fx: { coin: -2, hp: -3, range: 2 }, flag: 'friendPhoto', note: '여러 표정을 찍어 봄', lean: 'people' },
        { label: '휴대폰으로 찍고 오디션 준비에 돈을 쓴다', fx: { rep: -2, skill: 3, coin: -4 }, lean: 'self' }
      ] },
    { id: 'a_shift', year: 1, week: 14, tag: '알바', title: '겹친 근무표',
      text: '다음 주 화요일 공개 오디션과 카페 오픈 근무가 겹칩니다. 근무표는 이미 나왔고 {p:boss}은 바꿔 줄 사람이 있는지 먼저 알아보라고 했습니다.',
      choices: [
        { label: '바꿔 줄 사람을 먼저 구해 본다', fx: { aud: 1, rep: 1 }, flag: 'askBoss', note: '못 구하면 주말 근무를 대신 맡음', out: [{ p: 0.6, fx: { hp: -2 }, news: '같이 일하는 알바생이 근무를 바꿔 주었습니다.' }, { p: 0.4, fx: { hp: -5, coin: 3 }, news: '바꿔 줄 사람을 못 구해 주말 근무 하나를 대신 맡았습니다.' }], lean: 'people' },
        { label: '오디션을 포기하고 근무한다', fx: { coin: 6, rep: -1 }, lean: 'self' },
        { label: '영상 오디션으로 지원한다', fx: { hp: -5, aud: 1, skill: 2 }, note: '밤에 찍고 고름', out: [{ p: 0.5, fx: { rep: -2 }, news: '영상 오디션은 현장 오디션보다 연락이 적었습니다.' }, { p: 0.5, fx: {} }], lean: 'craft' }
      ] },
    { id: 'a_extra', year: 1, week: 22, tag: '보조출연', title: '새벽 콜타임',
      text: '보조출연 문자가 왔습니다. 내일 새벽 5시 콜타임, 일당이 정해져 있고 끝나는 시간은 모른다고 합니다. 모레는 단편 영화 오디션입니다.',
      choices: [
        { label: '간다', fx: { hp: -7, coin: 9, rep: 2 }, note: '현장을 처음 봄', lean: 'self' },
        { label: '오디션 준비를 한다', fx: { hp: -3, skill: 3, aud: 1, coin: -2 }, lean: 'craft' },
        { label: '{p:peer}에게 같이 가자고 한다', fx: { hp: -6, coin: 7 }, note: '대기 시간에 대사를 맞춤', out: [{ p: 0.5, fx: { skill: 2 } }, { p: 0.5, fx: { rep: -1 }, news: '대기 중에 떠든다는 말을 들었습니다.' }], lean: 'people' }
      ] },
    { id: 'a_line', year: 1, week: 38, tag: '첫 대사', title: '바뀐 대사',
      text: '단역으로 붙은 촬영장입니다. 한 줄짜리 대사를 외워 왔는데 감독이 리허설 직전에 대사를 바꿨습니다. 바뀐 문장은 발음이 어렵습니다.',
      alt: [{ when: FL('friendPhoto'), text: '친구가 찍어 준 사진으로 지원해 붙은 단역입니다. 한 줄짜리 대사를 외워 왔는데 감독이 리허설 직전에 대사를 바꿨습니다. 바뀐 문장은 발음이 어렵습니다.' }],
      choices: [
        { label: '바뀐 대로 연습해 한다', fx: { hp: -5, skill: 3 }, out: [{ p: 0.6, fx: { rep: 3 } }, { p: 0.4, fx: { rep: -2 }, news: '세 번 다시 찍었습니다.' }], lean: 'craft' },
        { label: '처음 대사로 해도 되는지 묻는다', fx: { rep: 1 }, note: '조연출이 감독에게 전함', out: [{ p: 0.5, fx: { rep: 2 } }, { p: 0.5, fx: { rep: -3 }, news: '감독은 바뀐 대사로 가자고 했습니다.' }], lean: 'rule' },
        { label: '발음하기 쉬운 말로 바꿔 보겠다고 제안한다', fx: { range: 3, hp: -2 }, out: [{ p: 0.4, fx: { rep: 4 }, news: '감독이 그 말을 그대로 쓰자고 했습니다.' }, { p: 0.6, fx: { rep: -3 } }], lean: 'people' }
      ] },
    { id: 'a_cheap', year: 2, week: 11, tag: '소극장', title: '두 달 연습, 회당 출연료',
      text: '골목극장 연극에 출연 제안이 왔습니다. 연습 두 달은 출연료가 없고 공연은 한 회에 3만6천 원입니다. 공연은 20회입니다.',
      choices: [
        { label: '출연한다', fx: { hp: -6, range: 4, works: 1, shows: 20, coin: 25 }, flag: 'playCheap', note: '두 달 동안 알바를 줄임', lean: 'craft' },
        { label: '거절하고 알바와 오디션을 이어 간다', fx: { coin: 12, aud: 1 }, lean: 'self' },
        { label: '연습 기간에도 교통비를 달라고 묻는다', fx: { rep: -1 }, out: [{ p: 0.5, fx: { coin: 35, works: 1, shows: 20, range: 3, hp: -6 }, flag: 'playCheap', news: '교통비를 받기로 하고 출연했습니다.' }, { p: 0.5, fx: { rep: -2 }, news: '다른 배우로 정해졌다는 답이 왔습니다.' }], lean: 'rule' }
      ] },
    { id: 'a_wait', year: 2, week: 20, tag: '대기', title: '사흘째 대기',
      text: '드라마 단역으로 사흘째 촬영장에 나왔습니다. 내 장면은 아직 찍지 않았고 출연료는 1회분이라고 들었습니다. 오늘도 해가 지고 있습니다.',
      choices: [
        { label: '끝날 때까지 계속 나온다', fx: { hp: -8, rep: 4 }, lean: 'people' },
        { label: '다음 촬영은 일정을 확인한 뒤 나오겠다고 한다', fx: { hp: -2, rep: -3 }, lean: 'self' },
        { label: '대기한 날도 계약서에 적어 달라고 한다', fx: { hp: -3, rep: -1 }, flag: 'waitWritten', out: [{ p: 0.5, fx: { coin: 15 }, news: '대기한 날 몫이 정산서에 따로 들어갔습니다.' }, { p: 0.5, fx: { rep: -2 }, news: '조연출이 다음부터는 따로 연락하겠다고 했습니다.' }], lean: 'rule' }
      ] },
    { id: 'a_short', year: 2, week: 34, tag: '단편', title: '학생 영화 주연',
      text: '영화과 학생 감독이 졸업 작품의 주연을 맡아 달라고 합니다. 출연료는 없고 촬영은 주말 네 번입니다. 새솔영화제에 낸다고 합니다.',
      choices: [
        { label: '받는다', fx: { hp: -6, range: 5, skill: 4, works: 1 }, flag: 'shortFilm', out: [{ p: 0.25, fx: { rep: 6 }, flag: 'festAward', news: '그 단편이 새솔영화제 단편 부문에 올랐습니다.', delay: 20 }, { p: 0.75, fx: {} }], lean: 'craft' },
        { label: '주말 알바가 있어 거절한다', fx: { coin: 10 }, lean: 'self' },
        { label: '교통비와 식비만은 달라고 하고 받는다', fx: { hp: -6, range: 4, works: 1, coin: 3 }, flag: 'shortFilm', out: [{ p: 0.6, fx: { skill: 2 } }, { p: 0.4, fx: { rep: -2 }, news: '학생 감독이 예산이 빠듯하다며 한 장면을 줄였습니다.' }], lean: 'rule' },
        { label: '{p:peer}를 대신 추천한다', fx: { rep: 1 }, lean: 'people' }
      ] },
    { id: 'a_agency', year: 3, week: 11, tag: '소속사', title: '모서리기획의 제안',
      text: '모서리기획 {p:mgr}이 전속계약을 제안했습니다. 계약 기간은 7년이고 출연료를 소속사가 먼저 받아 정산하며, 소속사 몫은 20%로 하자고 합니다. 오디션 연락은 늘 거라고 합니다.',
      choices: [
        { label: '서명한다', fx: { rep: 5, coin: -3 }, flag: 'agencyIn', note: '연락·서류 일이 줄고 출연료 20%가 소속사 몫', lean: 'self' },
        { label: '정산 날짜와 비율을 계약서에 적어 달라고 한다', fx: { hp: -3, rep: 1 }, out: [{ p: 0.6, fx: { rep: 3 }, flag: 'agencyIn', news: '정산 조항을 고친 계약서에 서명했습니다.' }, { p: 0.4, fx: { rep: -2 }, news: '{p:mgr}이 다른 배우와 먼저 계약하겠다고 했습니다.' }], flag: 'agencyAsk', lean: 'rule' },
        { label: '혼자 지원하며 지낸다', fx: { range: 2, hp: -2 }, lean: 'craft' },
        { label: '극단 다락에 남아 연극을 이어 간다', fx: { range: 3, coin: -4 }, flag: 'troupeStay', when: SW('base', 'troupe'), lean: 'people' }
      ] },
    { id: 'a_script', year: 3, week: 30, tag: '쪽대본', title: '계약에 없던 장면',
      text: '촬영 30분 전 쪽대본이 나왔습니다. 처음 받은 대본에 없던 위험한 장면이 들어 있습니다. 안전 장치를 어떻게 하는지는 아무도 말하지 않았습니다.',
      choices: [
        { label: '그대로 찍는다', fx: { hp: -4, rep: 2 }, note: '다칠 수 있음', out: [{ p: 0.4, fx: { hp: -9, rep: -2 }, news: '손목을 삐어 두 주 동안 촬영과 알바를 쉬었습니다.' }, { p: 0.6, fx: {} }], lean: 'self' },
        { label: '안전 장치를 확인한 뒤 찍겠다고 조연출에게 말한다', fx: { hp: -3, coin: -3 }, flag: 'askSafety', note: '촬영이 하루 밀려 알바 하루를 뺌', out: [{ p: 0.6, fx: { rep: 3, skill: 1 }, news: '무술 팀이 와서 동작을 다시 맞췄습니다.' }, { p: 0.4, fx: { rep: -1 }, news: '그 장면은 대역 배우가 찍었습니다.' }], lean: 'rule' },
        { label: '{p:senior}에게 전화해 어떻게 하는지 묻는다', fx: { hp: -3, rep: 1, skill: 1 }, note: '선배가 확인할 것을 알려 줌', lean: 'people' }
      ] },
    { id: 'a_hours', year: 5, week: 11, tag: '촬영 시간', title: '열여덟 시간째',
      alt: [{ when: FL('waitWritten'), text: '예능 프로그램 상황극 촬영이 새벽 6시에 시작해 밤 12시를 넘겼습니다. 대기와 이동을 합쳐 곧 18시간이 됩니다. 3년 전 대기한 날을 계약서에 적어 달라고 한 뒤로 정산서는 꼼꼼히 보지만, 남은 장면은 아직 두 개입니다.' }],
      text: '예능 프로그램 상황극 촬영이 새벽 6시에 시작해 밤 12시를 넘겼습니다. 대기와 이동을 합쳐 곧 18시간이 됩니다. 남은 장면이 두 개라고 합니다.',
      choices: [
        { label: '끝까지 찍는다', fx: { hp: -10, rep: 3 }, lean: 'people' },
        { label: '계약서의 하루 촬영 시간 한도(18시간)를 조연출에게 말한다', fx: { hp: -2, rep: -3 }, flag: 'hoursSaid', out: [{ p: 0.5, fx: { rep: 2 }, news: '남은 장면은 다음 날로 넘어갔습니다.' }, { p: 0.5, fx: { rep: -2 } }], lean: 'rule' },
        { label: '같은 장면 배우들과 함께 제작 팀에 말한다', fx: { hp: -4 }, out: [{ p: 0.6, fx: { rep: 1 }, news: '촬영이 한 시간 안에 끝났습니다.' }, { p: 0.4, fx: { rep: -4 }, news: '그 뒤로 그 제작 팀 연락이 뜸해졌습니다.' }], lean: 'people' },
        { label: '내 장면만 먼저 찍게 해 달라고 부탁한다', fx: { hp: -4, rep: -1 }, out: [{ p: 0.5, fx: { hp: 3 }, news: '조연출이 내 장면을 먼저 찍어 주어 일찍 들어갔습니다.' }, { p: 0.5, fx: { rep: -2 }, news: '같은 장면 배우들이 순서를 바꾼 것을 불편해했습니다.' }], lean: 'self' }
      ] },
    { id: 'a_cert', year: 5, week: 6, tag: '서류', title: '예술활동증명',
      text: '예술활동증명을 받아 두면 예술인 복지 지원을 신청할 수 있습니다. 출연 계약서와 출연료 입금 내역을 모아야 하는데 몇 장은 어디 있는지 모릅니다.',
      choices: [
        { label: '이번 주에 서류를 다 찾아 신청한다', fx: { hp: -6 }, out: [{ p: 0.7, fx: { coin: 30 }, news: '예술인 지원금이 들어왔습니다.', delay: 12 }, { p: 0.3, fx: {} }], lean: 'rule' },
        { label: '촬영이 끝난 뒤로 미룬다', fx: { rep: 1 }, lean: 'self' },
        { label: '{p:peer}와 같이 서류를 정리한다', fx: { hp: -4 }, out: [{ p: 0.6, fx: { coin: 30 }, news: '{p:peer}와 함께 예술인 지원금을 받았습니다.', delay: 12 }, { p: 0.4, fx: {} }], lean: 'people' }
      ] },
    { id: 'a_cut', year: 5, week: 30, tag: '편집', title: '빠진 분량',
      text: '방송을 보니 내가 찍은 장면 세 개가 편집으로 빠졌습니다. 정산서에는 남은 장면 몫만 적혀 있습니다. 계약서는 최근 바뀐 출연 표준계약서 양식입니다.',
      choices: [
        { label: '그냥 받아들인다', fx: { rep: 1 }, lean: 'self' },
        { label: '촬영한 몫을 달라고 계약서 조항을 들어 요청한다', fx: { hp: -4, rep: -2 }, flag: 'cutAsk', out: [{ p: 0.7, fx: { coin: 25 }, news: '빠진 장면 몫이 다음 정산에 들어왔습니다.', delay: 5 }, { p: 0.3, fx: { rep: -2 } }], lean: 'rule' },
        { label: '{p:mgr}에게 맡긴다', fx: { coin: -2 }, when: FL('agencyIn'), out: [{ p: 0.5, fx: { coin: 18 }, delay: 6, news: '소속사가 받아 낸 빠진 장면 몫이 들어왔습니다.' }, { p: 0.5, fx: {} }], lean: 'people' },
        { label: '다음 작품 오디션 영상에 그 장면 연습본을 쓴다', fx: { hp: -3, skill: 3, range: 2 }, lean: 'craft' }
      ] },
    { id: 'a_family', year: 5, week: 42, tag: '가족', title: '막공과 가족 행사',
      text: '연극 마지막 공연 날이 집안 어른의 팔순 잔치와 겹칩니다. 대신 설 배우는 없습니다. 가족 단체방에 사진이 올라오기 시작했습니다.',
      alt: [{ when: NSTAGED, title: '마지막 촬영과 가족 행사', text: '드라마 마지막 촬영 날이 집안 어른의 팔순 잔치와 겹칩니다. 내 장면은 오후에 몰려 있습니다. 가족 단체방에 사진이 올라오기 시작했습니다.' }],
      choices: [
        { label: '공연을 한다', fx: { rep: 2, shows: 1, hp: -2, coin: -5 }, note: '잔치에는 못 가고 선물을 보냄', lean: 'craft', when: STAGED },
        { label: '연출님께 사정을 말하고 낮 공연만 한다', fx: { rep: -3, hp: 3 }, flag: 'familyDay', lean: 'self', when: STAGED },
        { label: '공연 전 잠깐 들렀다가 극장으로 간다', fx: { hp: -6, rep: 1, shows: 1 }, flag: 'familyRun', out: [{ p: 0.3, fx: { rep: -2 }, news: '극장에 늦게 도착해 분장을 서둘렀습니다.' }, { p: 0.7, fx: {} }], lean: 'people', when: STAGED },
        { label: '촬영에 간다', fx: { rep: 2, hp: -2, coin: -5 }, note: '잔치에는 못 가고 선물을 보냄', lean: 'craft', when: NSTAGED },
        { label: '조연출에게 사정을 말하고 내 장면을 오전으로 옮겨 달라고 한다', fx: { hp: 2 }, flag: 'familyDay', out: [{ p: 0.5, fx: {}, news: '장면 순서를 바꿔 주어 저녁에 잔치에 갔습니다.' }, { p: 0.5, fx: { rep: -3 }, news: '촬영 순서는 바꿀 수 없다는 답이 왔습니다.' }], lean: 'self', when: NSTAGED },
        { label: '잔치에 잠깐 들렀다가 촬영장으로 간다', fx: { hp: -6, rep: 1 }, flag: 'familyRun', out: [{ p: 0.3, fx: { rep: -2 }, news: '촬영장에 늦게 도착해 조연출이 순서를 다시 짰습니다.' }, { p: 0.7, fx: {} }], lean: 'people', when: NSTAGED }
      ] },
    { id: 'a_clash', year: 7, week: 14, tag: '겹친 일정', title: '연습과 오디션',
      text: '극단 다락 연극 연습이 한창인데 드라마 조연 오디션 연락이 왔습니다. 오디션 날은 연습 일정과 하루 종일 겹칩니다. 연출을 맡은 {p:dir}은 이번 공연에 내가 빠지면 동선을 다시 짜야 한다고 했습니다.',
      alt: [{ when: NSTAGED, title: '촬영과 오디션', text: '드라마 촬영이 이어지는 중에 영화 조연 오디션 연락이 왔습니다. 오디션 날은 촬영 일정과 하루 종일 겹칩니다. 조연출은 내가 빠지면 그날 촬영 순서를 다시 짜야 한다고 했습니다.' }],
      choices: [
        { label: '연습에 간다', fx: { rep: 3, range: 2, skill: 2, hp: -5 }, note: '오디션은 놓침', lean: 'people', when: STAGED },
        { label: '촬영에 간다', fx: { rep: 3, skill: 2, hp: -5 }, note: '오디션은 놓침', lean: 'people', when: NSTAGED },
        { label: '오디션에 간다', fx: { aud: 1, rep: -4 }, out: [{ p: 0.35, fx: { works: 1, coin: 30, rep: 5 }, news: '조연 오디션에 붙었습니다.', delay: 4 }, { p: 0.65, fx: {} }], lean: 'self' },
        { label: '대신 연습할 배우를 구해 두고 오디션에 간다', fx: { hp: -6, aud: 1, coin: -6 }, out: [{ p: 0.3, fx: { works: 1, coin: 30, rep: 3 }, news: '조연 오디션에 붙었습니다.', delay: 4 }, { p: 0.7, fx: { rep: -1 } }], lean: 'rule', when: STAGED },
        { label: '촬영 순서를 바꿀 수 있는지 묻고 오디션에 간다', fx: { hp: -6, aud: 1, coin: -6 }, out: [{ p: 0.3, fx: { works: 1, coin: 30, rep: 3 }, news: '조연 오디션에 붙었습니다.', delay: 4 }, { p: 0.7, fx: { rep: -1 } }], lean: 'rule', when: NSTAGED }
      ] },
    { id: 'a_injury', year: 7, week: 35, tag: '부상', title: '접질린 발목',
      text: '공연 2막에서 발목을 접질렸습니다. 남은 공연은 여섯 번이고 병원비를 누가 내는지는 계약서에 없습니다.',
      alt: [{ when: NSTAGED, text: '촬영 중 계단 장면에서 발목을 접질렸습니다. 남은 촬영은 여섯 회차이고 병원비를 누가 내는지는 계약서에 없습니다.' }],
      choices: [
        { label: '붕대를 감고 남은 공연을 한다', fx: { hp: -12, shows: 6, rep: 1 }, note: '더 다칠 수 있음', out: [{ p: 0.5, fx: { hp: -8, rep: -2 }, news: '공연이 끝난 뒤 발목이 더 부어 두 주를 쉬었습니다.' }, { p: 0.5, fx: {} }], lean: 'craft', when: STAGED },
        { label: '두 번은 쉬고 병원비는 내가 낸다', fx: { hp: 4, coin: -15, shows: 4, rep: 1 }, lean: 'self', when: STAGED },
        { label: '제작사에 병원비와 대체 일정을 요청한다', fx: { hp: -2, shows: 4 }, flag: 'injuryAsk', out: [{ p: 0.5, fx: { rep: 1 }, news: '제작사가 병원비를 내고 대체 일정을 잡았습니다.' }, { p: 0.5, fx: { coin: -15, rep: -1 }, news: '제작사는 보험이 없다고 답했습니다.' }], lean: 'rule', when: STAGED },
        { label: '붕대를 감고 남은 촬영을 한다', fx: { hp: -12, rep: 1 }, note: '더 다칠 수 있음', out: [{ p: 0.5, fx: { hp: -8, rep: -2 }, news: '촬영이 끝난 뒤 발목이 더 부어 두 주를 쉬었습니다.' }, { p: 0.5, fx: {} }], lean: 'craft', when: NSTAGED },
        { label: '두 회차를 미루고 병원비는 내가 낸다', fx: { hp: 4, coin: -15 }, lean: 'self', when: NSTAGED },
        { label: '제작사에 병원비와 촬영 일정 조정을 요청한다', fx: { hp: -2 }, flag: 'injuryAsk', out: [{ p: 0.5, fx: { rep: 1 }, news: '제작사가 병원비를 내고 촬영 일정을 옮겼습니다.' }, { p: 0.5, fx: { coin: -15, rep: -1 }, news: '제작사는 보험이 없다고 답했습니다.' }], lean: 'rule', when: NSTAGED }
      ] },
    { id: 'a_contract10', year: 10, week: 6, tag: '소속사', title: '계약이 끝나는 해', cond: FL('agencyIn'),
      alt: [{ when: FL('agencyAsk'), text: '모서리기획과의 7년 계약이 올해 끝납니다. 3년차에 정산 날짜를 적어 둔 덕에 정산서는 날짜마다 맞았습니다. {p:mgr}은 같은 조건으로 다시 하자고 하고, 다른 소속사에서도 연락이 왔습니다.' }],
      text: '모서리기획과의 7년 계약이 올해 끝납니다. {p:mgr}은 같은 조건으로 다시 하자고 하고, 다른 소속사에서도 연락이 왔습니다.',
      choices: [
        { label: '같은 조건으로 다시 계약한다', fx: { rep: 3 }, lean: 'people' },
        { label: '다른 소속사로 옮긴다', fx: { hp: -4, rep: -2, coin: 20 }, lean: 'self' },
        { label: '계약을 끝내고 혼자 일한다', fx: { hp: -3, range: 3 }, flag: 'agencyOut', note: '연락·서류 일이 다시 늘어남', lean: 'craft' },
        { label: '지난 정산 내역을 받아 빠진 몫부터 찾는다', fx: { hp: -5, rep: -1 }, note: '계약은 같은 조건으로 이어 감', out: [{ p: 0.5, fx: { coin: 25 }, news: '지난 정산에서 빠진 몫을 찾아 받았습니다.', delay: 4 }, { p: 0.5, fx: {}, news: '정산 내역에서 빠진 몫은 없었습니다.' }], lean: 'rule' }
      ] },
    { id: 'a_junior', year: 13, week: 11, tag: '후배', title: '계약서에 없는 요구',
      text: '같은 작품에 나오는 후배가 촬영장에서 계약서에 없는 요구를 받았다고 털어놓았습니다. 어떻게 해야 할지 몰라 아무에게도 말하지 않았다고 합니다.',
      choices: [
        { label: '제작 팀에 내가 같이 가서 말한다', fx: { hp: -4 }, flag: 'juniorSpoke', out: [{ p: 0.6, fx: { rep: 5 }, news: '제작 팀이 그 요구를 거두었습니다.' }, { p: 0.4, fx: { rep: -2 }, news: '제작 팀은 확인해 보겠다고만 했습니다.' }], lean: 'people' },
        { label: '후배 소속사에 알리라고 하고 연락처를 준다', fx: { hp: -1, rep: 1 }, lean: 'rule' },
        { label: '신고할 수 있는 곳과 절차를 같이 찾아본다', fx: { hp: -3, rep: 2 }, flag: 'juniorReport', note: '후배가 절차를 알게 됨', lean: 'rule' },
        { label: '내 촬영에 집중한다', fx: { skill: 2, rep: -3 }, lean: 'self' }
      ] },
    { id: 'a_lead16', year: 16, week: 11, tag: '출연료', title: '묶인 출연료',
      text: '주연 제안이 왔습니다. 제작사는 출연료 총액이 정해져 있어 내 몫을 올리면 함께 나오는 신인 배우 몫이 줄어든다고 합니다.',
      choices: [
        { label: '내 몫을 줄여 신인 배우 몫을 올린다', fx: { coin: -20, rep: 5 }, flag: 'shareCut', lean: 'people' },
        { label: '제안받은 대로 한다', fx: { coin: 25 }, lean: 'self' },
        { label: '배역마다 출연료를 표로 정리해 제작사와 다시 이야기한다', fx: { hp: -6 }, out: [{ p: 0.5, fx: { coin: 15, rep: 4 }, news: '제작사가 표를 보고 출연료 총액을 조금 늘렸습니다.' }, { p: 0.5, fx: { rep: -1 }, news: '제작사는 총액을 바꿀 수 없다고 했습니다.' }], lean: 'rule' }
      ] },
    { id: 'a_class16', year: 16, week: 22, tag: '가르치는 일', title: '아이들 반',
      text: '연기 학원에서 초등학생 반 수업을 맡아 달라고 합니다. 주말 아침 두 시간이고 발표회도 해야 합니다.',
      choices: [
        { label: '맡는다', fx: { hp: -5, coin: 15 }, flag: 'kidsClass', note: '가르친 달이 쌓임', lean: 'people' },
        { label: '작품이 있어 거절한다', fx: { skill: 2 }, lean: 'craft' },
        { label: '수업 계획과 계약서를 먼저 받아 본다', fx: { hp: -2 }, out: [{ p: 0.6, fx: { coin: 12 }, flag: 'kidsClass', news: '조건을 맞추고 주말 반을 맡았습니다.' }, { p: 0.4, fx: {} }], lean: 'rule' }
      ] },
    { id: 'a_last20', year: 20, week: 30, tag: '20년차', title: '다음 작품과 쉬는 시간',
      text: '연말까지 일정이 차 있는데 내년 상반기 작품 제안이 또 왔습니다. 받으면 쉬는 달 없이 이어집니다.',
      choices: [
        { label: '받는다', fx: { hp: -8, coin: 30, works: 1 }, lean: 'craft' },
        { label: '석 달을 쉬기로 한다', fx: { hp: 10, rep: -2 }, lean: 'self' },
        { label: '그 역에 후배를 추천한다', fx: { rep: 4 }, flag: 'lastJunior', lean: 'people' }
      ] }
  ];

  /* ---------- 시작 조건 첫 해 창(9, 판마다 셋) ---------- */
  D.DILEMMAS.push(
    { id: 'w_school', year: 1, week: 26, tag: '동기', title: '졸업 공연 단체방', cond: SW('way', 'school'),
      text: '연극영화과 졸업 공연 단체방에 동기가 오디션 정보를 올렸습니다. 같은 배역에 우리 과 사람이 여럿 지원할 것 같습니다.',
      choices: [
        { label: '나도 지원한다', fx: { aud: 1, hp: -3 }, lean: 'craft' },
        { label: '다른 오디션을 찾아본다', fx: { hp: -2, range: 2 }, lean: 'self' },
        { label: '자유 연기를 같이 봐 주는 모임을 연다', fx: { hp: -4, skill: 3, rep: 1 }, flag: 'schoolGroup', lean: 'people' }
      ] },
    { id: 'w_late', year: 1, week: 26, tag: '옛 회사', title: '옛 회사에서 온 연락', cond: SW('way', 'late'),
      text: '다니던 회사 팀장님이 석 달짜리 계약직 자리를 제안했습니다. 돈은 넉넉하지만 그동안 평일 오디션은 볼 수 없습니다.',
      choices: [
        { label: '받는다', fx: { coin: 30, hp: -4, aud: -1 }, lean: 'self' },
        { label: '거절하고 오디션을 본다', fx: { aud: 1, skill: 2 }, lean: 'craft' },
        { label: '주 이틀만 일하겠다고 묻는다', fx: { coin: 15 }, out: [{ p: 0.5, fx: { hp: -2 } }, { p: 0.5, fx: { coin: -15 }, news: '주 이틀은 어렵다는 답이 왔습니다.' }], lean: 'rule' }
      ] },
    { id: 'w_child', year: 1, week: 26, tag: '아역', title: '그 역 아니에요?', cond: SW('way', 'child'),
      text: '오디션 대기실에서 누가 어릴 때 나온 드라마 이야기를 꺼냈습니다. 심사 쪽도 그 역을 기억하는 눈치입니다.',
      choices: [
        { label: '그때 이야기를 하며 분위기를 푼다', fx: { rep: 3, range: -2 }, lean: 'people' },
        { label: '이번 역과 다른 점을 보여 주는 자유 연기를 한다', fx: { hp: -4, range: 3 }, lean: 'craft' },
        { label: '프로필에서 그 작품을 뺀다', fx: { rep: -2, range: 2 }, lean: 'self' }
      ] },
    { id: 'w_parents', year: 1, week: 34, tag: '집', title: '언제까지 할 거니', cond: SW('life', 'parents'),
      text: '저녁을 먹다 부모님이 언제까지 오디션을 볼 거냐고 물었습니다. 아는 분 회사에 자리가 있다고 합니다. 출연작이 적은 해가 이어지면 집에 내는 생활비를 늘리자고 합니다.',
      choices: [
        { label: '3년만 해 보겠다고 말한다', fx: { hp: 1 }, flag: 'promise3', note: '3년차 끝에 출연작이 5편 안 되면 집에 내는 생활비 +10만 원', lean: 'people' },
        { label: '지금부터 생활비를 조금 보태겠다고 한다', fx: { coin: -10, hp: 2 }, flag: 'homeHelp', note: '집에 내는 생활비 +4만 원, 대신 해마다 늘어나는 몫이 절반', lean: 'self' },
        { label: '다음에 나오는 작품에 초대하겠다고 한다', fx: { hp: -2, rep: 1 }, flag: 'parentsCame', note: '출연작이 많은 해에 집에 내는 생활비가 더 많이 줄어듦', lean: 'craft' }
      ] },
    { id: 'w_rent', year: 1, week: 34, tag: '월세', title: '계약 갱신 날짜', cond: SW('life', 'rent'),
      text: '원룸 계약이 다음 달 끝납니다. 집주인은 월세를 5만 원 올리겠다고 합니다. 연습실에서 먼 반지하 방은 지금보다 싸다고 합니다.',
      choices: [
        { label: '올려 주고 산다', fx: { coin: -10 }, flag: 'rentUp', note: '달마다 지출 +5만 원', lean: 'self' },
        { label: '먼 방으로 옮긴다', fx: { hp: -6, coin: 8 }, flag: 'rentFar', note: '달마다 지출 −5만 원, 오가는 길이 길어 일마다 체력이 조금 더 듦', lean: 'craft' },
        { label: '동기와 함께 사는 집을 찾는다', fx: { hp: -3, coin: 5 }, flag: 'rentShare', note: '달마다 지출 −2만 원, 생활 시간이 달라 잠을 설칠 수 있음', out: [{ p: 0.4, fx: { hp: -6 }, news: '동기와 생활 시간이 달라 밤마다 잠을 설쳤습니다.' }, { p: 0.6, fx: {} }], lean: 'people' }
      ] },
    { id: 'w_family', year: 1, week: 34, tag: '집', title: '모자란 집 생활비', cond: SW('life', 'family'),
      text: '집에서 이번 달 생활비가 조금 모자란다는 연락이 왔습니다. 다음 주에는 연기 수업료를 내야 합니다.',
      choices: [
        { label: '모자란 만큼 보낸다', fx: { coin: -20, hp: 1 }, lean: 'people' },
        { label: '이번 달은 어렵다고 말한다', fx: { hp: -3 }, note: '다음 달에 함께 보냄', out: [{ p: 1, fx: { coin: -12 }, delay: 4, news: '지난달 못 보낸 생활비를 이번 달에 함께 보냈습니다.' }], lean: 'self' },
        { label: '수업을 한 달 쉬고 반만 보낸다', fx: { coin: -10, skill: -2 }, lean: 'rule' }
      ] },
    { id: 'w_troupe', year: 1, week: 42, tag: '극단', title: '청소 당번과 오디션', cond: SW('base', 'troupe'),
      text: '극단 다락에서 막내 단원은 공연 날 극장 청소를 맡습니다. 이번 공연 날에 드라마 단역 오디션이 잡혔습니다.',
      choices: [
        { label: '청소를 하고 오디션은 넘긴다', fx: { rep: 2, hp: -3 }, lean: 'people' },
        { label: '선배 단원에게 당번을 바꿔 달라고 한다', fx: { aud: 1 }, out: [{ p: 0.6, fx: {} }, { p: 0.4, fx: { rep: -2 }, news: '선배 단원이 다음 달 당번을 두 번 넘겼습니다.' }], lean: 'self' },
        { label: '새벽에 청소하고 오디션에 간다', fx: { hp: -8, aud: 1, rep: 1 }, lean: 'craft' }
      ] },
    { id: 'w_solo', year: 1, week: 42, tag: '공고', title: '한 주에 마감 세 개', cond: SW('base', 'solo'),
      text: '이번 주에 공고 마감이 세 개입니다. 하나는 지정 대사 영상, 하나는 자기소개 글, 하나는 현장 오디션입니다.',
      choices: [
        { label: '셋 다 낸다', fx: { hp: -9, aud: 2 }, lean: 'craft' },
        { label: '현장 오디션 하나만 제대로 준비한다', fx: { hp: -4, aud: 1, skill: 2 }, lean: 'self' },
        { label: '{p:peer}와 영상을 서로 찍어 준다', fx: { hp: -5, aud: 1, rep: 1 }, lean: 'people' }
      ] },
    { id: 'w_local', year: 1, week: 42, tag: '막차', title: '막차와 콜백', cond: SW('base', 'local'),
      text: '오디션이 길어져 지방으로 가는 막차 시간이 다가옵니다. 심사 쪽에서 한 번 더 보자며 기다려 달라고 합니다.',
      choices: [
        { label: '기다리고 찜질방에서 잔다', fx: { hp: -7, coin: -3 }, out: [{ p: 0.4, fx: { rep: 4, works: 1 }, news: '콜백에서 단역 한 자리에 붙었습니다.' }, { p: 0.6, fx: {} }], lean: 'craft' },
        { label: '막차를 탄다', fx: { rep: -2 }, lean: 'self' },
        { label: '다음 날 영상으로 보내도 되는지 묻는다', fx: { hp: -3 }, out: [{ p: 0.5, fx: { rep: 1 } }, { p: 0.5, fx: { rep: -1 } }], lean: 'rule' }
      ] }
  );

  /* ---------- 갈라지는 줄기 ---------- */
  D.DILEMMAS.push(
    /* 줄기 1: 학원 계약금 */
    { id: 'a_academy', year: 1, week: 30, tag: '기획사', title: '합격했으니 수업료부터',
      text: '처음 들어 본 기획사에서 오디션에 붙었다는 연락이 왔습니다. 데뷔하려면 먼저 연기 수업 석 달을 들어야 하고 수업료를 내야 한다고 합니다.',
      choices: [
        { label: '수업료를 낸다', fx: { coin: -30, skill: 2 }, lean: 'self' },
        { label: '거절한다', fx: { hp: 1 }, lean: 'craft' },
        { label: '출연 계약서를 먼저 보여 달라고 한다', fx: { hp: -2 }, note: '답이 없으면 그만둠', out: [{ p: 1, fx: { rep: 2 }, news: '기획사는 계약서 대신 수업료 안내만 다시 보냈습니다. 연락을 끊었습니다.' }], lean: 'rule' },
        { label: '{p:peer}에게 그 기획사를 아는지 묻는다', fx: { hp: -1 }, out: [{ p: 1, fx: { rep: 1 }, news: '{p:peer}도 같은 연락을 받았다고 했습니다. 둘 다 답하지 않기로 했습니다.' }], lean: 'people' }
      ] },
    { id: 's1_a2', year: 2, week: 16, tag: '기획사', vfix: true, cond: function (S) { return CH(S, 'a_academy') === 0; },
      title: '여섯 달째 수업만',
      text: '수업료를 낸 기획사에서 여섯 달째 수업만 받고 있습니다. 오디션 소식은 없고 다음 석 달 수업료를 내라는 문자가 왔습니다.',
      choices: [
        { label: '한 번 더 낸다', fx: { coin: -30, skill: 2 }, lean: 'self' },
        { label: '그만두고 남은 수업료를 돌려 달라고 한다', fx: { hp: -5 }, out: [{ p: 0.4, fx: { coin: 15 }, news: '남은 수업료 일부가 돌아왔습니다.' }, { p: 0.6, fx: {} }], lean: 'rule' },
        { label: '소비자 상담 창구에 물어본다', fx: { hp: -4, rep: 1 }, lean: 'rule' },
        { label: '그냥 그만둔다', fx: { hp: 1, range: -1 }, lean: 'craft' }
      ] },
    { id: 's1_b2', year: 2, week: 16, tag: '기획사', vfix: true, cond: function (S) { var c = CH(S, 'a_academy'); return c !== undefined && c !== 0; },
      title: '같은 기획사에 낸 동기',
      text: '{p:peer}가 지난해 그 기획사에 수업료를 냈다고 털어놓았습니다. 여섯 달째 오디션 소식이 없다고 합니다.',
      choices: [
        { label: '계약서와 입금 내역을 같이 정리해 준다', fx: { hp: -4, rep: 1 }, lean: 'people' },
        { label: '소비자 상담 창구를 알려 준다', fx: { hp: -1 }, lean: 'rule' },
        { label: '내 오디션 준비가 급해 이야기만 들어 준다', fx: { skill: 2, rep: -1 }, lean: 'self' }
      ] },
    /* 줄기 2: 출연료 체불 */
    { id: 'a_unpaid', year: 3, week: 22, tag: '체불', title: '석 달째 안 들어온 출연료',
      text: '단역으로 출연한 웹드라마의 출연료가 석 달째 들어오지 않았습니다. 제작사는 투자금이 늦어진다고만 합니다. 같은 작품 배우들 단체방에서도 말이 오갑니다.',
      alt: [{ when: FL('written'), text: '단역으로 출연한 웹드라마의 출연료가 석 달째 들어오지 않았습니다. 이번 작품은 지급일을 계약서에 적어 두었습니다. 제작사는 투자금이 늦어진다고만 합니다.' }],
      choices: [
        { label: '지급일을 적은 독촉 문서를 보낸다', fx: { hp: -4, rep: -2 }, out: [{ p: 0.6, fx: { coin: 30 }, news: '독촉 문서를 보낸 뒤 출연료가 들어왔습니다.', delay: 5 }, { p: 0.4, fx: {}, news: '제작사는 답이 없었습니다.' }], lean: 'rule', when: NFL('written') },
        { label: '조금 더 기다린다', fx: { rep: 1 }, lean: 'self' },
        { label: '단체방 배우들과 함께 신고 절차를 밟는다', fx: { hp: -6 }, out: [{ p: 0.5, fx: { coin: 30, rep: 2 }, news: '함께 신고한 배우들 몫이 한꺼번에 들어왔습니다.', delay: 8 }, { p: 0.5, fx: { rep: -1 }, news: '신고 결과가 나오기까지 오래 걸린다는 안내를 받았습니다.' }], lean: 'people' },
        { label: '계약서에 적힌 지급일을 들어 독촉 문서를 보낸다', fx: { hp: -3, rep: -1 }, note: '서면 계약이 있어 받을 가능성이 큼', out: [{ p: 0.85, fx: { coin: 30 }, news: '계약서의 지급일을 들어 독촉하자 출연료가 들어왔습니다.', delay: 4 }, { p: 0.15, fx: {}, news: '제작사는 답이 없었습니다.' }], lean: 'rule', when: FL('written') }
      ] },
    { id: 's2_a5', year: 5, week: 20, tag: '체불', vfix: true, cond: UNPAID_A,
      title: '그 제작사의 다음 오디션',
      text: '2년 전 출연료를 독촉했던 그 제작사가 새 작품 오디션을 엽니다. 배역은 나와 잘 맞습니다.',
      alt: [{ when: CHI('a_unpaid', [2]), text: '2년 전 출연료 문제로 함께 신고했던 그 제작사가 새 작품 오디션을 엽니다. 배역은 나와 잘 맞습니다.' }],
      choices: [
        { label: '지원한다', fx: { aud: 1, hp: -3 }, out: [{ p: 0.4, fx: { works: 1, coin: 20, rep: 2 }, news: '제작사가 지난 일은 지난 일이라며 배역을 맡겼습니다.' }, { p: 0.6, fx: { rep: -2 }, news: '서류에서 떨어졌습니다.' }], lean: 'craft' },
        { label: '지원하지 않는다', fx: { range: 1 }, lean: 'self' },
        { label: '출연료 지급일을 계약서 첫 장에 적는 조건으로 지원한다', fx: { aud: 1, hp: -4 }, out: [{ p: 0.3, fx: { works: 1, coin: 25, rep: 3 } }, { p: 0.7, fx: {} }], lean: 'rule' }
      ] },
    { id: 's2_b5', year: 5, week: 20, tag: '체불', vfix: true, cond: function (S) { return CH(S, 'a_unpaid') === 1; },
      title: '지난 몫은 반만',
      text: '출연료가 밀렸던 그 제작사가 새 작품에 출연해 달라고 합니다. 지난 출연료는 이번 작품이 끝나면 반만 주겠다고 합니다.',
      choices: [
        { label: '출연한다', fx: { hp: -6, works: 1, coin: 15 }, flag: 'unpaidAgain', lean: 'self' },
        { label: '지난 몫을 다 받기 전에는 안 한다고 한다', fx: { rep: -2 }, out: [{ p: 0.4, fx: { coin: 30 }, news: '지난 출연료가 다 들어왔습니다.', delay: 4 }, { p: 0.6, fx: {} }], lean: 'rule' },
        { label: '이번에는 신고 절차를 밟는다', fx: { hp: -5 }, out: [{ p: 0.5, fx: { coin: 30 }, delay: 8, news: '늦게 신고한 출연료가 들어왔습니다.' }, { p: 0.5, fx: {} }], lean: 'rule' }
      ] },
    { id: 's2_a10', year: 10, week: 26, tag: '체불', vfix: true, cond: UNPAID_A,
      title: '절차를 묻는 후배',
      text: '후배 배우가 출연료가 밀렸다며 예전에 내가 어떻게 받았는지 묻습니다. 그때 쓴 문서는 아직 노트북에 있습니다.',
      alt: [{ when: CHI('a_unpaid', [2]), text: '후배 배우가 출연료가 밀렸다며 예전에 내가 어떻게 받았는지 묻습니다. 그때 함께 밟은 신고 절차는 아직 기억합니다.' }],
      choices: [
        { label: '그때 쓴 문서와 절차를 보내 주고 같이 고친다', fx: { hp: -4, rep: 3 }, lean: 'people' },
        { label: '상담할 수 있는 곳만 알려 준다', fx: { rep: 1 }, lean: 'rule' },
        { label: '바빠서 다음에 보자고 한다', fx: { skill: 2, rep: -2 }, lean: 'self' }
      ] },
    { id: 's2_b10', year: 10, week: 26, tag: '체불', vfix: true, cond: function (S) { return CH(S, 'a_unpaid') === 1; },
      title: '또 늦어진 정산',
      text: '이번 작품 출연료도 정산이 늦어진다는 문자가 왔습니다. 7년 전에도 기다렸던 일이 떠오릅니다.',
      choices: [
        { label: '이번에는 바로 독촉 문서를 보낸다', fx: { hp: -4 }, out: [{ p: 0.7, fx: { coin: 40 }, delay: 4, news: '독촉 문서를 보낸 뒤 출연료가 들어왔습니다.' }, { p: 0.3, fx: {} }], lean: 'rule' },
        { label: '또 기다린다', fx: { rep: 1, coin: -10 }, lean: 'self' },
        { label: '같은 작품 배우들과 함께 묻는다', fx: { hp: -3, rep: 2 }, out: [{ p: 0.5, fx: { coin: 40 }, delay: 6, news: '배우들 몫이 함께 들어왔습니다.' }, { p: 0.5, fx: {} }], lean: 'people' }
      ] },
    /* 줄기 3: 같은 결의 역 */
    { id: 'a_type', year: 5, week: 18, tag: '같은 결', title: '같은 역 세 번째 제안',
      text: '세 번째로 비슷한 역 제안이 왔습니다. 늘 주인공의 눈치 없는 친구 역입니다. 출연료는 지난번보다 많고 촬영은 바로 다음 달입니다.',
      choices: [
        { label: '받는다', fx: { coin: 30, rep: 3, range: -5, works: 1 }, flag: 'typeTook', lean: 'self' },
        { label: '거절하고 다른 결의 오디션을 찾는다', fx: { range: 4, rep: -2 }, flag: 'typeNo', lean: 'craft' },
        { label: '받되 인물을 다르게 해석해 보자고 제안한다', fx: { coin: 25, works: 1, hp: -4 }, out: [{ p: 0.5, fx: { range: 2 }, news: '감독이 새 해석을 받아들였습니다.' }, { p: 0.5, fx: { range: -4, rep: -1 }, news: '결국 지난번처럼 찍었습니다.' }], lean: 'rule' }
      ] },
    { id: 's3_a10', year: 10, week: 16, tag: '같은 결', vfix: true, cond: function (S) { var c = CH(S, 'a_type'); return c === 0 || c === 2; },
      title: '그 역으로 들어온 광고',
      text: '5년 전 그 친구 역을 기억하는 광고 회사에서 같은 말투로 광고를 찍자고 합니다. 출연료가 큽니다.',
      choices: [
        { label: '찍는다', fx: { coin: 60, range: -4 }, lean: 'self' },
        { label: '다른 말투로 찍자고 제안한다', fx: { hp: -3 }, out: [{ p: 0.4, fx: { coin: 45, range: 2 } }, { p: 0.6, fx: { rep: -2 }, news: '광고 회사는 다른 배우를 찾았습니다.' }], lean: 'craft' },
        { label: '거절한다', fx: { range: 2, rep: -1 }, lean: 'craft' }
      ] },
    { id: 's3_b10', year: 10, week: 16, tag: '같은 결', vfix: true, cond: function (S) { return CH(S, 'a_type') === 1; },
      title: '전혀 다른 역의 작은 연극',
      text: '5년 전 같은 역을 거절한 뒤로 들어오는 역의 결이 조금씩 넓어졌습니다. 이번엔 골목극장에서 나이 든 시계공 역을 제안합니다.',
      choices: [
        { label: '받는다', fx: { range: 5, hp: -6, shows: 20, works: 1, coin: 15 }, lean: 'craft' },
        { label: '출연료가 적어 거절한다', fx: { coin: 10 }, lean: 'self' },
        { label: '연습 기간을 줄여 달라고 하고 받는다', fx: { range: 3, shows: 20, works: 1, coin: 15, hp: -3 }, out: [{ p: 0.6, fx: {} }, { p: 0.4, fx: { rep: -2 } }], lean: 'rule' }
      ] },
    { id: 's3_a13', year: 13, week: 30, tag: '같은 결', vfix: true, cond: function (S) { var c = CH(S, 'a_type'); return c === 0 || c === 2; },
      title: '다른 결 오디션에서 들은 말',
      text: '악역 오디션에서 심사하던 {p:cd}이 그 친구 역 하던 분이 맞느냐고 물었습니다. 얼굴을 보면 그 역이 먼저 떠오른다고 합니다.',
      choices: [
        { label: '연기 수업을 다시 다닌다', fx: { coin: -20, skill: 6, range: 3 }, lean: 'craft' },
        { label: '익숙한 역 제안을 계속 받는다', fx: { coin: 30, range: -2 }, lean: 'self' },
        { label: '{p:cd}에게 다른 역 오디션에 한 번 더 불러 달라고 한다', fx: { hp: -3 }, out: [{ p: 0.4, fx: { range: 4, rep: 2 } }, { p: 0.6, fx: { rep: -1 } }], lean: 'people' }
      ] },
    { id: 's3_b13', year: 13, week: 30, tag: '같은 결', vfix: true, cond: function (S) { return CH(S, 'a_type') === 1; },
      title: '다른 결로 다시 온 제안',
      text: '8년 전 거절했던 그 감독이 이번에는 전혀 다른 역으로 연락했습니다. 그때 거절한 이유를 기억한다고 합니다.',
      choices: [
        { label: '받는다', fx: { works: 1, coin: 40, rep: 3, range: 2, hp: -5 }, lean: 'craft' },
        { label: '일정이 차 있어 거절한다', fx: { hp: 3 }, lean: 'self' },
        { label: '같이 일해 온 배우도 오디션에 불러 달라고 한다', fx: { works: 1, coin: 30, rep: 4, hp: -4 }, lean: 'people' }
      ] }
  );

  /* ---------- 갈림길 뒤 길마다 두 창 ---------- */
  D.PATH_DLG = [
    { id: 'p_media7', path: 'media', year: 7, week: 26, tag: '매체', title: '홍보 일정',
      text: '드라마 홍보 일정이 잡혔습니다. 예능 녹화와 인터뷰가 촬영 사이사이에 들어가 잠잘 시간이 줄어듭니다.',
      choices: [
        { label: '다 나간다', fx: { hp: -8, rep: 5 }, lean: 'people' },
        { label: '인터뷰만 하고 예능은 거절한다', fx: { hp: -3, rep: -1 }, lean: 'self' },
        { label: '촬영 일정표를 보내고 홍보 날짜를 다시 잡아 달라고 한다', fx: { hp: -4, rep: 2 }, lean: 'rule' }
      ] },
    { id: 'p_media10', path: 'media', year: 10, week: 38, tag: '매체', title: '대역 장면',
      text: '물에 빠지는 장면을 대역 배우가 찍기로 했는데 감독은 얼굴이 보이게 직접 해 주면 좋겠다고 합니다.',
      choices: [
        { label: '직접 한다', fx: { hp: -9, rep: 4, skill: 3 }, lean: 'craft' },
        { label: '대역 배우에게 맡긴다', fx: { rep: -1 }, lean: 'self' },
        { label: '안전 요원이 있는 날에만 하겠다고 한다', fx: { hp: -5, rep: 2 }, lean: 'rule' }
      ] },
    { id: 'p_stage7', path: 'stage', year: 7, week: 26, tag: '무대', title: '재공연 출연료',
      text: '극단 다락이 지난해 공연을 다시 올립니다. {p:dir}은 극단 사정이 어려워 출연료를 지난번과 같게 하자고 합니다.',
      choices: [
        { label: '그대로 한다', fx: { shows: 25, coin: 20, rep: 3 }, lean: 'people' },
        { label: '회차 출연료를 조금 올려 달라고 한다', fx: { shows: 25, coin: 30, rep: -2 }, lean: 'rule' },
        { label: '이번 재공연은 빠지고 새 작품 오디션을 본다', fx: { aud: 1, range: 3, rep: -3 }, lean: 'craft' }
      ] },
    { id: 'p_stage10', path: 'stage', year: 10, week: 38, tag: '무대', title: '극단 운영 회의',
      text: '극단 다락 운영 회의에서 내년 작품을 정합니다. 관객이 많이 드는 작품과 단원들이 하고 싶어 하는 새 작품이 나뉘었습니다.',
      choices: [
        { label: '관객이 많이 드는 작품에 손을 든다', fx: { coin: 25, range: -2 }, lean: 'self' },
        { label: '새 작품에 손을 든다', fx: { range: 5, coin: -10 }, flag: 'newPlay', lean: 'craft' },
        { label: '두 작품을 반년씩 하자고 제안한다', fx: { hp: -6, rep: 3 }, lean: 'people' }
      ] },
    { id: 'p_musical7', path: 'musical', year: 7, week: 26, tag: '뮤지컬', title: '더블 캐스팅',
      text: '배역 하나를 다른 배우와 나눠 맡게 되었습니다. 회차를 어떻게 나눌지 제작사가 두 사람에게 먼저 정해 오라고 합니다.',
      choices: [
        { label: '주말 회차를 내가 맡겠다고 한다', fx: { shows: 30, rep: -2, coin: 20 }, lean: 'self' },
        { label: '반씩 나누고 서로 공연을 봐 준다', fx: { shows: 25, rep: 3, skill: 2 }, lean: 'people' },
        { label: '평일 회차를 더 맡고 그동안 노래 수업을 받는다', fx: { shows: 25, skill: 4, coin: -8, lesson: 1 }, lean: 'craft' }
      ] },
    { id: 'p_musical10', path: 'musical', year: 10, week: 38, tag: '뮤지컬', title: '쉬지 않은 목',
      text: '공연 석 달째, 고음에서 목이 갈라집니다. 공연이 끝날 때까지 한 달 남았습니다.',
      choices: [
        { label: '참고 이어 간다', fx: { hp: -10, shows: 20, rep: 2 }, out: [{ p: 0.3, fx: { hp: -8 }, news: '목 치료를 받으러 병원에 다녔습니다.' }, { p: 0.7, fx: {} }], lean: 'craft' },
        { label: '두 주 쉬고 커버 배우에게 맡긴다', fx: { hp: 8, shows: 8, rep: -3 }, lean: 'self' },
        { label: '음역을 낮춰 부르게 해 달라고 음악감독에게 묻는다', fx: { hp: -3, shows: 18 }, out: [{ p: 0.6, fx: { rep: 2 } }, { p: 0.4, fx: { rep: -2 } }], lean: 'rule' }
      ] },
    { id: 'p_voice7', path: 'voice', year: 7, week: 26, tag: '목소리', title: '녹음 시간',
      text: '외국 애니메이션 더빙이 하루 녹음으로 잡혔는데 대사 분량이 이틀치입니다. 녹음실은 다음 날 다른 팀 예약이 있습니다.',
      choices: [
        { label: '하루에 다 녹음한다', fx: { hp: -9, rep: 4, coin: 15 }, lean: 'people' },
        { label: '이틀로 나눠 달라고 한다', fx: { hp: -3, rep: -1, coin: 15 }, lean: 'rule' },
        { label: '분량을 줄여 달라고 하고 남은 몫은 다른 배우에게 넘긴다', fx: { hp: -2, coin: 8 }, lean: 'self' }
      ] },
    { id: 'p_voice10', path: 'voice', year: 10, week: 38, tag: '목소리', title: '빠진 이름',
      text: '내레이션을 맡은 다큐멘터리 끝 자막에 내 이름이 빠졌습니다. 다음 회차 녹음은 다음 주입니다.',
      choices: [
        { label: '다음 회차부터 넣어 달라고 한다', fx: { rep: 2, hp: -1 }, lean: 'rule' },
        { label: '넘어간다', fx: { rep: -1 }, lean: 'self' },
        { label: '녹음 팀 이름도 같이 넣자고 제안한다', fx: { rep: 3, hp: -2 }, lean: 'people' }
      ] }
  ];

  /* ---------- 다른 길로 가는 문(13·16년차 40주) ---------- */
  D.DILEMMAS.push(
    { id: 'e_door13', year: 13, week: 40, tag: '제안', vfix: true, title: '다른 자리',
      text: '두 곳에서 연락이 왔습니다. 연기 학원은 전임 강사 자리를, 회사를 차린 오랜 친구는 함께 일하자고 합니다.',
      choices: [
        { label: '배우로 남는다', fx: { skill: 3 }, lean: 'craft' },
        { label: '배우를 하면서 주말 학원 수업 하나를 맡는다', fx: { hp: -3, coin: 15 }, flag: 'weekendClass', lean: 'people' },
        { label: '학원 전임 강사가 된다', fx: { coin: 20 }, end: 'teach', note: END_NOTE, when: function (S) { return (S.cnt.teach || 0) >= 6 || (S.cnt.lesson || 0) >= 30; }, lean: 'people' },
        { label: '친구 회사에서 일한다', fx: { coin: 40 }, end: 'quit', note: END_NOTE, when: function (S) { return (S.minusYears || 0) >= 2 || (S.coin || 0) < 0; }, lean: 'self' }
      ] },
    { id: 'e_door16', year: 16, week: 40, tag: '제안', vfix: true, title: '맡아 달라는 일',
      text: '극단 다락 {p:dir}이 극단을 맡아 달라고 합니다. 같은 주에 연기 학원과 오랜 친구의 회사에서도 연락이 왔습니다.',
      choices: [
        { label: '배우로 남는다', fx: { rep: 2 }, lean: 'craft' },
        { label: '극단을 맡아 작품을 만든다', fx: { hp: -4 }, end: 'make', note: END_NOTE, when: function (S) { return S.path === 'stage' || S.res.rep >= 78 || !!(S.flags && S.flags.troupeStay); }, lean: 'people' },
        { label: '학원 전임 강사가 된다', fx: { coin: 20 }, end: 'teach', note: END_NOTE, when: function (S) { return (S.cnt.teach || 0) >= 6 || !!(S.flags && S.flags.kidsClass && S.flags.weekendClass); }, lean: 'people' },
        { label: '친구 회사에서 일한다', fx: { coin: 40 }, end: 'quit', note: END_NOTE, when: function (S) { return (S.minusYears || 0) >= 1 || (S.coin || 0) < 30; }, lean: 'self' }
      ] }
  );

  D.EVENTS = [
    { id: 'e_festAward', year: 3, week: 8, cond: FL('festAward'), echo: true, text: '새솔영화제에 오른 단편을 본 캐스팅 쪽에서 오디션 연락이 두 번 왔습니다.', fx: { aud: 2 } },
    { id: 'e_promise3', year: 3, week: 44, cond: function (S) { return FL('promise3')(S) && (S.cnt.works || 0) >= 5; }, echo: true, text: '부모님께 말한 3년이 되었습니다. 그동안 나온 작품 목록을 보여 드렸고, 부모님은 조금 더 해 보라고 했습니다.', fx: {} },
    { id: 'e_promise3b', year: 3, week: 44, cond: function (S) { return FL('promise3')(S) && (S.cnt.works || 0) < 5; }, echo: true, text: '부모님께 말한 3년이 되었습니다. 출연작이 다섯 편이 안 되어, 내년부터 집에 내는 생활비를 달마다 10만 원 늘리기로 했습니다.', fx: {} },
    { id: 'e_askBoss', year: 2, week: 7, cond: FL('askBoss'), echo: true, text: '카페 사장님은 근무표를 짤 때 오디션 날짜부터 물어봅니다.', fx: {} },
    { id: 'e_parentsCame', year: 3, week: 36, cond: FL('parentsCame'), echo: true, text: '부모님이 내가 나온 작품을 보러 왔습니다. 이번에는 친척 두 분과 함께였습니다.', fx: { rep: 1 } },
    { id: 'e_unpaidAgain', year: 7, week: 8, cond: FL('unpaidAgain'), echo: true, text: '반만 주겠다던 지난 출연료는 결국 들어오지 않았습니다.', fx: { coin: -5 } },
    { id: 'e_hoursSaid', year: 7, week: 20, cond: FL('hoursSaid'), echo: true, text: '촬영 시간 한도를 말했던 현장의 조연출이 다른 작품 오디션에 불렀습니다.', fx: { aud: 1, rep: 2 } },
    { id: 'e_shareCut', year: 20, week: 8, cond: FL('shareCut'), echo: true, text: '4년 전 출연료를 나눴던 신인 배우가 주연이 되어 같은 작품에 불렀습니다.', fx: { rep: 3, works: 1 } }
  ];
  D.FLAGS.typeTook = { gainMul: { range: 0.9 } };
  D.FLAGS.typeNo = { gainMul: { range: 1.1 } };
  D.FLAGS.rentUp = { gain: { coin: -1.25 } };
  D.FLAGS.rentFar = { gain: { coin: 1.25 }, cost: { all: 1.04 } };
  D.FLAGS.rentShare = { gain: { coin: 0.5 } };
  D.FLAGS.agencyOut = { rate: { contact: 1.2, profile: 1.2 } };
  D.FLAGS.newPlay = { rate: { rehearse: 1.15 } };
  D.FLAGS.schoolGroup = { gainMul: { skill: 1.03 } };

  /* ---------- 「들어온 일」 ---------- [설계]
     kind: 단계(ph)와 길(path)로 고름. pay 만 원(× PAY.stageK × 길 배율), lock 묶이는 주, fx 받을 때 바로, task 묶인 주에 생기는 일 */
  D.OFFERS = [
    { id: 'extra', name: '보조출연 사흘', ph: [0, 1], w: 3, pay: 9, lock: 1, fx: { rep: 1, skill: 1 }, task: 'shoot', text: '드라마 보조출연 사흘 일정이 들어왔습니다. 대사는 없고 일당은 정해져 있습니다.' },
    { id: 'bit', name: '드라마 단역', ph: [0, 1, 2], w: 3, pay: 15, lock: 2, fx: { rep: 3, skill: 2, works: 1 }, task: 'shoot', type: 'tv', text: '드라마 단역 한 회분 제안이 왔습니다. 대사는 세 줄이고 촬영은 이틀입니다.' },
    { id: 'short', name: '독립 영화', ph: [0, 1, 2], w: 2, pay: 6, lock: 3, fx: { range: 3, skill: 3, works: 1 }, task: 'shoot', type: 'film', text: '독립 영화 조연 제안이 왔습니다. 출연료는 적고 지방 촬영이 열흘입니다.' },
    { id: 'play', name: '소극장 연극', ph: [0, 1, 2, 3], w: 3, pay: 14, lock: 6, fx: { range: 3, skill: 4, works: 1, shows: 16 }, task: 'rehearse', type: 'stage', text: '골목극장 연극 제안이 왔습니다. 연습 한 달 반에 공연 16회입니다.' },
    { id: 'ad', name: '광고', ph: [1, 2, 3, 4], w: 2, pay: 30, lock: 1, fx: { rep: 2, range: -3 }, task: 'shoot', type: 'ad', text: '생활용품 광고 제안이 왔습니다. 하루 촬영이고 출연료가 넉넉합니다. 지난번 역과 비슷한 인물을 원합니다.' },
    { id: 'same', name: '같은 결의 조연', ph: [1, 2, 3, 4], w: 3, pay: 32, lock: 5, fx: { rep: 3, range: -5, works: 1 }, task: 'shoot', type: 'tv', same: 1, text: '지난번과 거의 같은 성격의 조연 제안이 왔습니다. 출연료는 지난번보다 많습니다.' },
    { id: 'support', name: '드라마 조연', ph: [2, 3, 4], w: 3, pay: 40, lock: 6, fx: { rep: 4, skill: 4, range: 1, works: 1 }, task: 'shoot', type: 'tv', text: '미니시리즈 조연 제안이 왔습니다. 촬영은 두 달 가까이 이어집니다.' },
    { id: 'musical', name: '뮤지컬', ph: [1, 2, 3, 4], w: 2, pay: 30, lock: 8, fx: { skill: 3, rep: 3, works: 1, shows: 30 }, task: 'rehearse', type: 'musical', path: 'musical', text: '창작 뮤지컬 앙상블 제안이 왔습니다. 연습 두 달에 공연이 석 달입니다.' },
    { id: 'voice', name: '더빙', ph: [1, 2, 3, 4], w: 1, pay: 16, lock: 2, fx: { skill: 3, rep: 2, works: 1 }, task: 'shoot', type: 'voice', path: 'voice', text: '외국 애니메이션 더빙 제안이 왔습니다. 녹음은 사흘입니다.' },
    { id: 'lead', name: '주요 배역', ph: [3, 4], w: 2, pay: 55, lock: 7, fx: { rep: 5, skill: 4, works: 1 }, task: 'shoot', type: 'tv', path: 'media', text: '드라마 주요 배역 제안이 왔습니다. 대본 리딩부터 넉 달입니다.' }
  ];
  /* 길마다 더 자주 오는 일(무게 배율) */
  D.OFFER_PATH = { media: { bit: 1.5, support: 2, same: 1.6, lead: 2.5, ad: 1.5, play: 0.4, musical: 0.3, voice: 0.3 },
    stage: { play: 3.5, short: 1.5, support: 0.5, same: 0.5, ad: 0.4, musical: 0.4, voice: 0.3 },
    musical: { musical: 4, play: 1.2, ad: 0.6, voice: 0.3 }, voice: { voice: 5, ad: 1.4, play: 0.5, musical: 0.3 } };
  D.OFFER_CH = {
    take: '받는다', takeBusy: '겹쳐도 받는다',
    open: '비워 두고 큰 오디션을 준비한다', ask: '일정과 출연료를 계약서에 적어 달라고 한다', pass: '{p:peer}에게 넘긴다',
    noteTake: '{n}주 일정이 묶임 · 출연료는 몇 주 뒤', noteBusy: '묶인 일정과 겹쳐 체력이 더 듦',
    noteOpen: '다음 큰 오디션 합격 확률 +{p}%', noteAsk: '되면 서면 계약(밀린 출연료를 받기 쉬움), 안 되면 일정이 빔(큰 오디션 +{o}%)', notePass: '동기와 가까워짐',
    after: { took: '지난번 일을 받은 뒤로 연락이 늘었습니다. ', open: '지난번 일은 비워 두었습니다. ', ask: '', pass: '' }
  };

  /* ---------- 「큰 오디션」 ---------- */
  D.BIG = {
    text: [
      '{w}의 조연 오디션 공고가 떴습니다. 캐스팅 쪽에서 직접 연락이 온 자리입니다.',
      '{w}의 비중 있는 배역 오디션에 불렸습니다. 2차 오디션은 감독 앞에서 대본을 읽습니다.',
      '{w}의 주요 배역 미팅 날짜가 잡혔습니다. 다른 배우 셋도 함께 본다고 합니다.'
    ],
    works: ['미니시리즈 「새솔역 막차」', '영화 「모서리동 이층집」', '연극 「다락 위 여섯 계단」', '드라마 「새솔동 사람들」', '창작 뮤지컬 「새솔 등대 불빛」', '애니메이션 영화 「구름 우체국 토리」', '영화 「골목 끝 정거장」', '드라마 「다락방 하숙생」'],
    open: '비워 둔 일정 덕에 준비할 시간이 있었습니다. ',
    locked: '촬영 일정이 묶여 있는 주입니다. ',
    choices: [
      { label: '대본을 받아 두 주 동안 준비한다', fx: { hp: -8 }, p: 0.08, lean: 'craft' },
      { label: '평소대로 준비해 간다', fx: { hp: -3 }, p: 0, lean: 'self' },
      { label: '연기 코치 수업을 받고 간다', fx: { hp: -4, coin: -20 }, p: 0.1, lean: 'rule' },
      { label: '{p:peer}에게 알려 주고 쉰다', fx: { hp: 3 }, skip: 1, lean: 'people' }
    ],
    lockChoices: [
      { label: '오디션 영상을 찍어 보낸다', fx: { hp: -5 }, p: -0.08, lean: 'craft' },
      { label: '촬영장에 양해를 구하고 오디션에 간다', fx: { hp: -6, rep: -4 }, p: 0, lean: 'self' },
      { label: '이번엔 보내지 않는다', fx: { hp: 2 }, skip: 1, lean: 'people' }
    ],
    okFx: { rep: 8, skill: 6, works: 1, big: 1 },
    badFx: { skill: 2 },
    okNote: '',
    okLine: ' 붙으면 큰 역을 맡고 {n}주 일정이 묶입니다. 출연료는 몇 주 뒤에 들어옵니다.'
  };

  /* ---------- 결말 조각(v24) ---------- */
  D.END_BITS = [
    { g: 'start', id: 'school', when: SW('way', 'school'), text: '연극영화과를 졸업하고 동기들과 같은 공고를 보며 시작했습니다.' },
    { g: 'start', id: 'late', when: SW('way', 'late'), text: '회사를 다니다 늦게 연기를 시작해 처음 몇 해는 오디션장에서 나이가 가장 많은 편이었습니다.' },
    { g: 'start', id: 'child', when: SW('way', 'child'), text: '어릴 때 드라마에 나왔던 얼굴로 다시 오디션을 보기 시작했습니다.' },
    { g: 'start', id: 'troupe', pri: -1, when: SW('base', 'troupe'), text: '극단 다락의 막내 단원으로 극장 청소부터 했습니다.' },
    { g: 'start', id: 'local', pri: -1, when: SW('base', 'local'), text: '지방에서 막차를 타고 오가며 오디션을 봤습니다.' },
    { g: 'choice', id: 'festAward', pri: 1, when: FL('festAward'), text: '출연료 없이 찍은 학생 영화가 새솔영화제에 오른 해가 있었습니다.' },
    { g: 'choice', id: 'agencyIn', pri: -1, when: FL('agencyIn'), text: '3년차에 모서리기획과 전속계약을 맺었습니다.' },
    { g: 'choice', id: 'agencyOut', when: FL('agencyOut'), text: '10년차에 소속사 계약을 끝내고 다시 혼자 지원서를 썼습니다.' },
    { g: 'choice', id: 'troupeStay', when: FL('troupeStay'), text: '소속사 제안을 받은 해에도 극단 다락에 남았습니다.' },
    { g: 'choice', id: 'hoursSaid', when: FL('hoursSaid'), text: '18시간을 넘긴 촬영장에서 계약서의 한도를 말한 적이 있습니다.' },
    { g: 'choice', id: 'juniorSpoke', pri: 1, when: FL('juniorSpoke'), text: '계약서에 없는 요구를 받은 후배와 함께 제작 팀을 찾아간 해가 있었습니다.' },
    { g: 'choice', id: 'shareCut', pri: 1, when: FL('shareCut'), text: '16년차 주연 작품에서는 내 출연료를 줄여 신인 배우 몫을 올렸습니다.' },
    { g: 'choice', id: 'injuryAsk', when: FL('injuryAsk'), text: '일하다 다친 발목의 병원비를 제작사에 요청했습니다.' },
    { g: 'choice', id: 'kidsClass', pri: -1, when: FL('kidsClass'), text: '주말마다 연기 학원 아이들 반을 맡았습니다.' },
    { g: 'choice', id: 'playCheap', pri: -1, when: FL('playCheap'), text: '2년차에 골목극장 연극에 출연해 무대에 스무 번 섰습니다.' },
    { g: 'choice', id: 'askSafety', when: FL('askSafety'), text: '쪽대본에 위험한 장면이 들어온 날 안전 장치부터 확인해 달라고 했습니다.' },
    { g: 'choice', id: 'cutAsk', when: FL('cutAsk'), text: '편집으로 빠진 장면 몫을 계약서 조항을 들어 요청한 해가 있었습니다.' },
    { g: 'choice', id: 'familyDay', when: FL('familyDay'), text: '집안 어른의 팔순 잔치 날에는 일정을 줄여 달라고 하고 가족에게 가려 했습니다.' },
    { g: 'choice', id: 'familyRun', when: FL('familyRun'), text: '집안 잔치에 잠깐 들렀다가 일터로 뛰어간 해가 있었습니다.' },
    { g: 'choice', id: 'written', pri: -1, when: function (S) { return (S.askOk || 0) >= 2; }, text: function (S) { return '들어온 일 가운데 ' + S.askOk + '번은 일정과 출연료를 계약서에 적고 시작했습니다.'; } },
    { g: 'choice', id: 'juniorReport', when: FL('juniorReport'), text: '계약서에 없는 요구를 받은 후배와 신고 절차를 함께 찾아보았습니다.' },
    { g: 'choice', id: 'lastJunior', pri: 1, when: FL('lastJunior'), text: '20년차에 들어온 역 하나는 후배에게 넘겼습니다.' },
    { g: 'choice', id: 'openMany', when: function (S) { return (S.openN || 0) >= 5; }, text: function (S) { return '들어온 일 가운데 ' + S.openN + '번은 비워 두고 큰 오디션을 기다렸습니다.'; } },
    { g: 'choice', id: 'takeAll', pri: -1, when: function (S) { return (S.takeN || 0) >= 12 && (S.openN || 0) <= 1; }, text: '들어온 일은 거의 다 받았고 쉬는 달이 드물었습니다.' },
    { g: 'stem', id: 'acadA', when: SEEN('d:s1_a2'), text: '1년차에 수업료를 낸 기획사에서는 끝내 오디션 소식이 오지 않았습니다.' },
    { g: 'stem', id: 'acadB', when: SEEN('d:s1_b2'), text: '1년차에 수업료를 내지 않은 기획사 이야기는 다음 해 동기에게서 다시 들었습니다.' },
    /* 줄기: 10년차 후배 창에서 고른 것에 맞춤(독촉 문서 0·3 / 신고 2) */
    { g: 'stem', id: 'unpaidA', when: function (S) { return CH(S, 's2_a10') === 0 && CH(S, 'a_unpaid') !== 2; }, text: '3년차에 출연료를 독촉할 때 쓴 문서 양식을 10년차에 출연료가 밀린 후배에게 보내 주었습니다.' },
    { g: 'stem', id: 'unpaidA2', when: function (S) { return CH(S, 's2_a10') === 0 && CH(S, 'a_unpaid') === 2; }, text: '3년차에 함께 밟은 신고 절차를 10년차에 출연료가 밀린 후배에게 알려 주었습니다.' },
    { g: 'stem', id: 'unpaidA3', when: function (S) { return CH(S, 's2_a10') === 1; }, text: '3년차에 밀린 출연료를 받아 낸 뒤, 10년차에는 같은 일을 겪는 후배에게 상담할 곳을 알려 주었습니다.' },
    { g: 'stem', id: 'unpaidA4', when: function (S) { return CH(S, 's2_a10') === 2; }, text: '3년차에 밀린 출연료를 받아 냈지만, 10년차에 같은 일을 묻는 후배에게는 바빠서 나중에 보자고 했습니다.' },
    { g: 'stem', id: 'unpaidB', when: SEEN('d:s2_b10'), text: '3년차에 기다렸던 출연료 정산은 10년차에도 다시 늦어졌습니다.' },
    { g: 'stem', id: 'typeA', when: SEEN('d:s3_a13'), text: '5년차에 받은 친구 역은 13년차 오디션장에서도 먼저 기억되었습니다.' },
    { g: 'stem', id: 'typeB', when: SEEN('d:s3_b13'), text: '5년차에 같은 역을 거절한 뒤로 들어오는 역의 결이 넓어졌습니다.' },
    /* 사람: 그 사람의 마지막 이야기에서 고른 것에 맞춤. 햇수는 이야기가 있었던 해만 씀 */
    { g: 'person', id: 'peer', when: function (S) { return REL('peer')(S) && SEEN('a:peer3')(S); }, text: '1년차 공개 오디션 대기실에서 만난 {p:peer}와 13년차에도 같은 역 오디션 대기실에 나란히 앉았습니다.' },
    { g: 'person', id: 'senior0', when: function (S) { return REL('senior')(S) && CHA(S, 'senior3') === 0; }, text: '16년차에 무대를 떠나는 {p:senior}의 배역을 이어받았습니다.' },
    { g: 'person', id: 'senior1', when: function (S) { return REL('senior')(S) && CHA(S, 'senior3') === 1; }, text: '16년차에 {p:senior}가 내려놓은 배역의 오디션을 보았습니다.' },
    { g: 'person', id: 'senior2', when: function (S) { return REL('senior')(S) && CHA(S, 'senior3') === 2; }, text: '16년차에 무대를 떠나는 {p:senior}에게 그 배역을 이을 후배 이름을 적어 건넸습니다.' },
    { g: 'person', id: 'senior3', when: function (S) { return REL('senior')(S) && CHA(S, 'senior3') === 3; }, text: '16년차에 {p:senior}의 마지막 시즌 작품에 출연료를 먼저 정하고 함께 섰습니다.' },
    { g: 'person', id: 'boss0', when: function (S) { return REL('boss')(S) && CHA(S, 'boss3') === 0; }, text: '10년차에 카페를 정리하는 {p:boss}에게 일정 전에 들러 인사했습니다.' },
    { g: 'person', id: 'boss1', when: function (S) { return REL('boss')(S) && CHA(S, 'boss3') === 1; }, text: '10년차에 카페를 정리하는 {p:boss}에게 내가 나온 작품의 초대권을 보냈습니다.' },
    { g: 'person', id: 'boss2', when: function (S) { return REL('boss')(S) && CHA(S, 'boss3') === 2; }, text: '10년차에 카페를 정리한 {p:boss}에게서 다음 일자리를 소개받았습니다.' },
    { g: 'person', id: 'dir0', when: function (S) { return REL('dir')(S) && CHA(S, 'dir3') === 0; }, text: '16년차에 {p:dir}의 부탁으로 극단 다락의 다음 시즌 연출을 맡았습니다.' },
    { g: 'person', id: 'dir1', when: function (S) { return REL('dir')(S) && CHA(S, 'dir3') === 1; }, text: '16년차에 극단 다락의 다음 시즌 출연료표를 {p:dir}과 함께 짰습니다.' },
    { g: 'person', id: 'dir2', when: function (S) { return REL('dir')(S) && CHA(S, 'dir3') === 2; }, text: '16년차에 극단 다락의 다음 시즌을 앞두고 {p:dir}과 식구들 의견부터 들었습니다.' },
    { g: 'person', id: 'dir3', when: function (S) { return REL('dir')(S) && CHA(S, 'dir3') === 3; }, text: '16년차에 {p:dir}과 다시 극단 다락 무대에 함께 섰습니다.' }
  ];
  D.BRANCHES = [
    { id: 'acadA', when: function (S) { return CH(S, 'a_academy') === 0; } },
    { id: 'acadB', when: function (S) { var c = CH(S, 'a_academy'); return c !== undefined && c !== 0; } },
    { id: 'unpaidA', when: UNPAID_A },
    { id: 'unpaidB', when: function (S) { return CH(S, 'a_unpaid') === 1; } },
    { id: 'typeA', when: function (S) { var c = CH(S, 'a_type'); return c === 0 || c === 2; } },
    { id: 'typeB', when: function (S) { return CH(S, 'a_type') === 1; } }
  ];
  root.ACTOR_DLG = 1;
})(typeof window !== 'undefined' ? window : globalThis);
