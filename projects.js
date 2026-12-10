// 대시보드에 보이는 앱 목록. 앱을 추가하거나 고칠 때는 이 파일만 바꾸면 됩니다.
// icon: 앱 아이콘 / shot: 화면 이미지 (생략하면 assets/shots/<id>.webp) / color: 카드 포인트 색
// links: 버튼 목록 (첫 번째가 큰 버튼, 비워 두면 "링크 준비 중")
window.PROJECTS = [
  {
    id: "smartboard", name: "스마트보드", icon: "assets/icons/smartboard.png", color: "#3b6cf6",
    category: "학교 운영", tagline: "교무실 TV 대시보드",
    description: "시계, 시간표, 공지, 급식, 날씨, 할 일을 한 화면에 모아 교무실 TV나 키오스크에 띄워 둡니다. 원래 구글 앱스크립트와 구글시트로 돌아가던 것을 GitHub Pages와 Supabase로 옮겼습니다.",
    features: ["선생님별 시간표와 감독표, 공지를 함께 관리", "급식·날씨·학사일정 자동 표시", "선생님 계정 로그인, 휴대폰용 라이트 버전"],
    links: [{ label: "바로 열기", url: "https://08hwichemi.github.io/smartboard/" },
            { label: "라이트 버전", url: "https://08hwichemi.github.io/smartboard/lite.html" }]
  },
  {
    id: "interview-on", name: "면접ON", icon: "assets/icons/interview-on.png", color: "#7c4dff",
    category: "진로·진학", tagline: "대입 면접 준비 앱",
    description: "고등학생의 대입 면접 준비를 돕는 웹앱입니다. 대학별 면접 후기와 기출 질문을 찾아보고, 실제 면접처럼 시간을 재며 답변을 녹음해 연습합니다. 선생님은 모의면접을 진행하고 피드백을 돌려줍니다.",
    features: ["선배들의 합격·불합격 면접 후기", "대학별 기출 질문 검색", "타이머와 녹음으로 모의 면접 연습", "선생님용 화면에서 면접 리포트 작성"],
    links: [{ label: "학생용 열기", url: "https://08hwichemi.github.io/interview-on/" },
            { label: "교사용 열기", url: "https://08hwichemi.github.io/interview-on/teacher/" }]
  },
  {
    id: "v-lab", name: "V-Lab", icon: "assets/icons/v-lab.png", color: "#0ea5a4",
    category: "수업·과학", tagline: "가상 과학 실험실",
    description: "물리·화학·생명과학·지구과학 가상 실험을 한곳에 모아 설치 없이 브라우저에서 바로 실행합니다. 수업 시간에 실험 장비 없이도 원리를 직접 조작하며 확인할 수 있습니다.",
    features: ["과목별 실험 목록과 검색", "실험마다 바로 쓰는 계산기·환산 도구", "부록 자료(주기율표 등) 함께 제공"],
    links: [{ label: "바로 열기", url: "https://08hwichemi.github.io/v-lab/" }]
  },
  {
    id: "lab-manager", name: "과학실ON", icon: "assets/icons/lab-manager.png", color: "#f26b1d",
    category: "수업·과학", tagline: "기자재 찾기·실험실 예약",
    description: "과학실 배치도를 눌러 기자재와 시약이 어느 장, 몇 번째 칸에 있는지 바로 찾습니다. 실험실 예약 현황을 보고 빈 시간에 예약할 수 있습니다.",
    features: ["배치도에서 장·칸 위치까지 안내", "기자재·시약 이름으로 검색", "실험실 예약과 예약 현황"],
    links: [{ label: "바로 열기", url: "https://08hwichemi.github.io/lab-manager/" }]
  },
  {
    id: "movingclass", name: "부광고ON", icon: "assets/icons/movingclass.png", color: "#2f855a",
    category: "학교 운영", tagline: "이동수업 출석·좌석 관리",
    description: "이동수업 교실에서 학생이 자기 자리를 눌러 출석하고, 선생님은 교시별 출석부와 좌석 배치를 실시간으로 확인합니다. 담임 선생님은 반별 출결도 한눈에 봅니다.",
    features: ["학생이 직접 좌석 출석", "교시별 출석부와 결석자 명단 실시간 갱신", "담임용 반별 출결 보기"],
    links: [{ label: "바로 열기", url: "https://08hwichemi.github.io/movingclass/" }]
  },
  {
    id: "exam-proctor", name: "시험 감독 배정", icon: "assets/icons/exam-proctor.svg", color: "#4f46e5",
    category: "학교 운영", tagline: "시험 감독표 자동 배정",
    description: "설치 없이 링크만 열면 쓰는 시험 감독 배정 프로그램입니다. 과목과 교사 명단, 예외 사항을 넣으면 누적 시수까지 고려해 감독표를 자동으로 짜고 엑셀로 내려받습니다.",
    features: ["4단계로 차례대로 입력", "누적 시수를 반영한 공정한 배정", "감독표·시수표·개인별 시간표 엑셀 저장", "모든 자료는 브라우저에만 저장"],
    links: [{ label: "바로 열기", url: "https://08hwichemi.github.io/exam-proctor/" }]
  },
  {
    id: "susi", name: "수시 지원 도우미", icon: "assets/icons/susi.svg", color: "#1f7a5a",
    category: "진로·진학", tagline: "수시 지원 계획 세우기",
    description: "수시 지원 계획을 세우고 관리하는 도구입니다. 선생님용과 학생용이 한 페이지에 있고, 로그인한 사람에 따라 화면이 달라집니다. 7만 건이 넘는 전형 자료가 들어 있어 바로 찾아볼 수 있습니다.",
    features: ["전형 자료 71,821건 내장 (출처: 대입정보포털 어디가)", "학생별 수시 지원 계획서 작성", "선생님이 학생 계획을 함께 확인"],
    links: [{ label: "바로 열기", url: "https://08hwichemi3.github.io/susi/" }]
  },
  {
    id: "worksheet-guide", name: "AI 학습지 만들기", icon: "assets/icons/worksheet-guide.svg", color: "#c2410c",
    shot: "assets/shots/worksheet-guide.svg",
    category: "AI 활용 가이드", tagline: "Claude로 학습지 만드는 방법",
    description: "프로그램이 아니라, Claude를 이용해 수업용 학습지를 직접 만드는 방법을 단계별로 알려 주는 안내서입니다. 단원과 활동을 정하는 것부터 디자인을 다듬어 인쇄하는 것까지 따라 할 수 있습니다.",
    features: ["Claude에게 학습지를 요청하는 방법", "단원·활동에 맞춰 구성 다듬기", "인쇄용으로 디자인 정리하기"],
    links: []
  },
  {
    id: "file-organizer", name: "AutoFolder", icon: "assets/icons/file-organizer.png", color: "#e0562b",
    category: "업무 자동화", tagline: "새 파일 자동 정리 (PC)",
    description: "바탕화면이나 다운로드 폴더에 새 파일이 저장되면 작은 창을 띄워, 클릭 한두 번으로 원하는 폴더에 넣어 줍니다. 쓰면서 규칙이 쌓여 점점 손이 덜 갑니다.",
    features: ["새 파일이 생기면 정리 창 자동 표시", "파일 이름에 맞춰 폴더 추천", "한 번 설치하면 스스로 업데이트"],
    links: [{ label: "설치 파일 받기", url: "https://github.com/08hwichemi/file-organizer-releases/releases/latest" }]
  }
];
