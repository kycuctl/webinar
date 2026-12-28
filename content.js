/* 웨비나 페이지 설정과 요약 내용. 문구와 주소는 이 파일만 고치면 됩니다. */
window.WEBINAR = {
  // ▼ 배포 후 채워 넣을 값
  api: "https://script.google.com/macros/s/AKfycbyrhN8Kw58xKNOFKewmJazsK8P5p_eAKPhnokA7cqtnKLhF3r3klUZ4ISnagELr2iIy/exec",            // Apps Script 웹 앱 주소 (https://script.google.com/macros/s/…/exec)
  surveyUrl: "https://docs.google.com/forms/d/e/1FAIpQLSd-6WL5f8umsOroVcU9c3vt-QdvEIUg-5e3qvPCNRskrPgQAw/viewform",      // 만족도 조사 구글 폼 주소
  applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLScT2K2nsXnM_E-V6UtjJL3JjZHiR7OKnEzjDud-3S4PUgExSA/viewform",       // 참여 신청 구글 폼 주소
  // ▼ 행사 정보
  youtubeId: "HNQaTbfDnlY",   // 재생할 영상 (지금은 1차 가편집본. 방송 때는 라이브 "UX90fnu4NF4"로)
  chatId: "UX90fnu4NF4",      // 실시간 채팅을 가져올 라이브 방송
  start: "2027-01-13T14:00:00+09:00",
  end: "2027-01-13T16:00:00+09:00",
  surveyNote: "1월 14일(목) 16:00까지",
  applyNote: "1월 11일(월) 12:00까지",
  retention: "만족도 조사 종료 후 1개월",
  // from: 방송 시작 후 몇 분에 시작하는지. 네 값을 모두 넣으면 요약이 방송에 맞춰 자동으로 넘어갑니다.
  sessions: [
    { id: 1, tab: "세션 1", from: 5, name: "문일철 교수", org: "KAIST 산업및시스템공학과", photo: "images/moon.webp",
      title: "KAIST 수업 내 AI 적용 수업 사례", ready: false,
      bio: "서울대학교 컴퓨터공학 학사, 카네기멜론대학교 Societal Computing 박사(2008)" },
    { id: 2, tab: "세션 2", from: 45, name: "이수경 소장", org: "AI전략연구소", photo: "images/lee.webp",
      title: "성인학습자를 위한 AI 교육 사례", ready: true,
      lead: "AI 교육의 중심이 ‘사용법’에서 ‘내 일의 문제 해결’로 옮겨 왔고, 이제는 ‘어디까지 맡길까’를 가르칠 때입니다.",
      stages: { p: [3, 4, 7, 9, 14], rows: [
        ["GPT 활용", "어떻게 써요?", "쓰는 사람", "답변"],
        ["업무 적용 실습", "내 일에는요?", "적용하는 사람", "업무 문서"],
        ["바이브코딩", "만들 수 있어요?", "만드는 사람", "나만의 도구"] ] },
      points: [
        { h: "출발점은 기능이 아니라 불편한 일", p: [6, 7, 8], t: "강의장에서 신기해하던 사람도 월요일이면 예전 방식으로 돌아갑니다. 그래서 2단계 수업은 “무엇이 가장 힘드세요?”부터 묻고, 업무를 작게 나눠 반복되고 오래 걸리는 일을 찾습니다." },
        { h: "일을 아는 사람이 도구를 만든다", p: [9, 10, 11, 12], t: "바이브코딩에서는 내가 말하고 AI가 코드를 짭니다. 교육행정 공무원은 15시간 과정에서 한 사람에 앱 하나씩, 공공기관 직원은 하루 7시간 과정에서 업무 도구를 만들었습니다." },
        { h: "어려운 것은 코딩이 아니라 판단", p: [13], t: "문제 정하기, 범위 정하기, 결과 확인하기, 자료 지키기. 이 네 가지는 사람이 맡아야 합니다." },
        { h: "묻는 AI에서 일을 맡기는 AI로", p: [15, 16, 17], t: "채팅은 답을 주고, 에이전트는 목표를 받아 계획하고 실행하고 점검합니다. 발표자도 기획·조사·검토를 서로 다른 AI에게 나눠 맡기고 있습니다." },
        { h: "2027년은 날마다 맡기는 해", p: [18, 19], t: "2026년이 한번 써 보는 해였다면 2027년은 날마다 맡기는 해가 된다는 전망입니다. 학습자에게는 사용법보다 맡기는 기준이 필요해집니다." }
      ],
      split: { h: "맡길 수고, 남길 수고", p: [20, 21], cols: [
        ["AI에게 맡긴다", "반복·취합, 서식·초안", "회의록 정리, 규정 문의 답변 초안"],
        ["나눠서 함께 한다", "정리는 AI, 방향은 사람", "사업 성과보고서, 강의계획서"],
        ["사람이 직접 한다", "문제 정의·판단, 확인·책임", "학생 고충 상담, 성적과 최종 결재"] ] },
      proposals: { h: "성인학습자 AI 교육, 세 가지 제안", p: [22], items: [
        "페인포인트에서 시작한다", "만들고 고치는 과정으로 잇는다", "확인하고 책임지는 법도 가르친다" ] }
    },
    { id: 3, tab: "세션 3", from: 85, name: "최동연 교수", org: "건양사이버대학교 교육혁신처장·교육혁신사업단장", photo: "images/choi.webp",
      title: "건양사이버대학교 AI·XR 교육 사례", ready: false, bio: "" },
    { id: 4, tab: "종합토론", from: 105, title: "AI 시대의 교육 방향", talk: [
        "AI가 들어온 교육, 앞으로 어떻게 변할 것인가?",
        "그 변화 속에서 학습자와 교육기관은 무엇을 준비해야 하는가?" ],
      who: "최동연, 문일철, 이수경" }
  ]
};
