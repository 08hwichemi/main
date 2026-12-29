// 대시보드에 보이는 앱 목록. 앱을 추가하거나 고칠 때는 이 파일만 바꾸면 됩니다.
// icon: 앱 아이콘 / shot: 화면 이미지 (생략하면 assets/shots/<id>.webp) / color: 카드 포인트 색
// gallery: 설명 창에서 넘겨 보는 화면들 (src, caption)
// links: 버튼 목록 (첫 번째가 큰 버튼, 비워 두면 "링크 준비 중")
window.PROJECTS = [
  {
    id: "claude-lecture", gallery: [{ src: "assets/shots/claude-lecture/1.webp", caption: "표지: 교사 AI 연수 · Claude 똑똑하게 쓰기" }, { src: "assets/shots/claude-lecture/2.webp", caption: "오늘의 순서: 일곱 단계로 진행" }, { src: "assets/shots/claude-lecture/3.webp", caption: "Claude 알기: 일의 무게에 맞는 모델 고르기" }, { src: "assets/shots/claude-lecture/4.webp", caption: "사용량 알기: 대화가 길수록 한 번 묻는 값이 커지는 이유" }, { src: "assets/shots/claude-lecture/5.webp", caption: "작업 지침: Claude가 먼저 요청 종류를 판단하게 하기" }, { src: "assets/shots/claude-lecture/6.webp", caption: "실습: 시험범위로 정하고 단원별 학습지 만들기" }],
    name: "Claude 똑똑하게 쓰기", icon: "assets/icons/claude-lecture.svg", color: "#c96442",
    shot: "assets/shots/claude-lecture.webp",
    category: "AI 활용", tagline: "교사 AI 연수 · 강의",
    description: "선생님들이 Claude를 업무와 수업에 바로 쓸 수 있도록 만든 교사 연수입니다. 처음 쓰는 분과 이미 써 본 분 모두를 위해 기초부터 심화까지 일곱 단계로 진행합니다. 화면과 모델 고르기 같은 기본기부터 사용량을 아끼는 법, 휘쌤이 실제로 쓰는 작업 지침까지 다루고, 연수 중에 함께 세팅한 뒤 학습지 만들기를 직접 실습합니다.",
    features: ["Claude 알기: 화면 구성, 모델·노력 수준 고르기, 질문하는 법", "사용량 알기: 한도가 줄어드는 원리와 아끼는 방법", "작업 지침: 실제로 쓰는 지침 원문과 A·B·C 원리", "커넥터와 Claude in Chrome으로 내 앱·웹 연결하기", "12단계 함께 세팅하기와 학습지 만들기 실습"],
    links: [{ label: "강의·연수 요청하기", url: "#contact" }]
  },
  {
    id: "worksheet-guide", gallery: [{ src: "assets/shots/worksheet-guide/1.webp?v=1223", caption: "화학이랑 놀자 세 권: 화학 · 물질과 에너지 · 화학 반응의 세계" }, { src: "assets/shots/worksheet-guide/2.webp?v=1223", caption: "화학이랑 놀자 · 화학" }, { src: "assets/shots/worksheet-guide/3.webp?v=1223", caption: "화학이랑 놀자 · 물질과 에너지" }, { src: "assets/shots/worksheet-guide/4.webp?v=1223", caption: "화학이랑 놀자 · 화학 반응의 세계" }, { src: "assets/shots/worksheet-guide/5.webp?v=1223", caption: "통합과학이랑 놀자 1 · 2" }, { src: "assets/shots/worksheet-guide/6.webp?v=1223", caption: "통합과학이랑 놀자 1" }, { src: "assets/shots/worksheet-guide/7.webp?v=1223", caption: "통합과학이랑 놀자 2" }],
    name: "과목별 학습지 만들기", icon: "assets/icons/worksheet-guide.svg", color: "#c2410c",
    shot: "assets/shots/worksheet-guide.webp?v=1223",
    category: "AI 활용", tagline: "Claude로 만드는 우리 과목 학습지",
    description: "프로그램 없이 Claude와 대화하며 수업에 바로 쓸 학습지를 만드는 방법입니다. 단원 내용과 원하는 구성을 알려 주면 표지·목차부터 개념 정리, 탐구 활동, 문항과 풀이까지 단계별 학습지가 완성됩니다. 화학, 국어 등 실제 수업용으로 만든 예시를 보여 드리며, 선생님 과목에 맞게 만드는 과정을 강의·연수에서 함께 실습합니다.",
    features: ["과목과 단원만 정하면 표지·목차까지 한 번에 구성", "개념 잡기 → 탐구 하기 → 실력 다지기 단계별 구성", "학생용과 교사용(풀이·정답 포함)을 함께 만들기", "캐릭터·말풍선 등 우리 반에 맞는 디자인 꾸미기", "예시: 화학 '화학 반응의 세계'(3개 단원 90쪽), 국어 학습지"],
    links: [{ label: "만드는 방법 문의하기", url: "#contact" }]
  },
  {
    id: "smartboard", gallery: [{ src: "assets/shots/smartboard/v2-01.webp", caption: "교무실 TV에 띄우는 새 첫 화면" }, { src: "assets/shots/smartboard/v2-02.webp", caption: "내 시간표와 다른 선생님 시간표" }, { src: "assets/shots/smartboard/v2-03.webp", caption: "공지·급식·뉴스·할 일" }, { src: "assets/shots/smartboard/v2-04.webp", caption: "테마 고르기: 색 12가지, 디자인 6가지" }, { src: "assets/shots/smartboard/v2-05.webp", caption: "테마 예시: 분홍 · 색면" }, { src: "assets/shots/smartboard/v2-06.webp", caption: "테마 예시: 다크 · 뜬 카드" }, { src: "assets/shots/smartboard/v2-07.webp", caption: "테마 예시: 민트 · 어두운 틀" }, { src: "assets/shots/smartboard/v2-08.webp", caption: "왼쪽 메뉴: 양식 만들기" }, { src: "assets/shots/smartboard/v2-09.webp", caption: "월간일정표" }, { src: "assets/shots/smartboard/v2-10.webp", caption: "좌석배치표" }, { src: "assets/shots/smartboard/v2-11.webp", caption: "대형 캘린더" }, { src: "assets/shots/smartboard/v2-12.webp", caption: "휴대폰: 첫 화면과 메뉴" }],
    shot: "assets/shots/smartboard-v2.webp",
    name: "스마트보드", icon: "assets/icons/smartboard.png", color: "#3b6cf6",
    category: "학교 운영", tagline: "교무실 TV 대시보드",
    description: "교무실 TV나 키오스크에 띄워 두는 학교 대시보드입니다. 시계·시간표·공지·급식·날씨·할 일이 한 화면에 모여 있어, 선생님들이 지나가다 봐도 오늘 필요한 정보를 바로 확인할 수 있습니다. 처음에는 구글 앱스크립트와 구글시트로 만들었고, 지금은 GitHub Pages와 Supabase로 옮겨 더 빠르고 안정적으로 돌아갑니다.",
    features: ["내 시간표·학년 시간표·월간 일정표를 한 화면에서 확인", "공지와 소담소담 게시판, 개인 할 일 목록", "급식·날씨·학사일정·뉴스 자동 표시", "야자·급식·아침 감독표와 교무 양식 모음", "선생님 계정 로그인, 휴대폰용 라이트 버전 제공"],
    links: [{ label: "바로 열기", url: "https://08hwichemi.github.io/smartboard/" },
            { label: "라이트 버전 설명서", url: "https://08hwichemi.github.io/smartboard/lite-guide.html" }]
  },
  {
    id: "movingclass", gallery: [{ src: "assets/shots/movingclass/1.webp", caption: "교사: 교시별 수업과 좌석 출석부" }, { src: "assets/shots/movingclass/2.webp", caption: "학생: 좌석 출석 · 출결 기록 · 수업 변경" }, { src: "assets/shots/movingclass/3.webp", caption: "담임: 반별 출결과 주간 출결" }, { src: "assets/shots/movingclass/4.webp", caption: "부광고톡: 선생님과 학생 대화" }, { src: "assets/shots/movingclass/5.webp", caption: "수업 세팅과 관리자 화면" }],
    name: "부광고ON", icon: "assets/icons/movingclass.png", color: "#2f855a",
    category: "학교 운영", tagline: "이동수업 출석·좌석 관리",
    description: "이동수업 교실에서 출석을 빠르게 확인하는 앱입니다. 학생은 휴대폰으로 자기 자리를 눌러 출석하고, 선생님은 교시별 출석부와 좌석 배치를 실시간으로 봅니다. 담임 선생님은 자기 반 학생들이 어느 교실에서 출석했는지 반별로 한눈에 확인할 수 있습니다.",
    features: ["학생이 직접 좌석을 눌러 출석", "교시별 출석부와 결석자 명단 실시간 갱신", "좌석 배치도에서 누가 앉았는지 확인", "담임용 반별 출결 보기", "수업 변경 요청과 메시지 기능"],
    links: [{ label: "바로 열기", url: "https://08hwichemi.github.io/movingclass/" }]
  },
  {
    id: "exam-proctor", gallery: [{ src: "assets/shots/exam-proctor/1.webp", caption: "자동 배정된 감독표" }, { src: "assets/shots/exam-proctor/2.webp", caption: "1단계·2단계: 시험 과목 입력" }, { src: "assets/shots/exam-proctor/3.webp", caption: "3단계: 교사 명단과 예외" }, { src: "assets/shots/exam-proctor/4.webp", caption: "개인별 시간표" }, { src: "assets/shots/exam-proctor/5.webp", caption: "교사별 시수표" }],
    name: "시험 감독 배정", icon: "assets/icons/exam-proctor.svg", color: "#4f46e5",
    category: "학교 운영", tagline: "시험 감독표 자동 배정",
    description: "정기고사 감독 배정을 자동으로 해 주는 프로그램입니다. 시험 과목과 교사 명단, 예외 사항을 차례로 넣으면 누적 감독 시수까지 고려해 공정하게 감독표를 짜 줍니다. 설치 없이 링크만 열면 되고, 모든 자료는 각자의 브라우저에만 저장되어 서버로 나가지 않습니다.",
    features: ["4단계(기본 설정 → 과목 → 교사·예외 → 결과)로 차례대로 입력", "엑셀에서 과목표·교사 명단을 붙여 넣기", "누적 시수를 반영한 자동 배정과 칸별 직접 수정·고정", "감독표·개인별 시간표·시수표를 엑셀로 저장", "다음 회차로 누적 시수를 이어 가기, 백업 파일로 복원"],
    links: [{ label: "바로 열기", url: "https://08hwichemi.github.io/exam-proctor/" }]
  },
  {
    id: "lab-manager", gallery: [{ src: "assets/shots/lab-manager/1.webp", caption: "기자재 위치를 입체 배치도로 안내" }, { src: "assets/shots/lab-manager/2.webp", caption: "기자재 찾기" }, { src: "assets/shots/lab-manager/3.webp", caption: "시약 찾기" }, { src: "assets/shots/lab-manager/4.webp", caption: "실험실 예약 현황" }],
    name: "과학실ON", icon: "assets/icons/lab-manager.png", color: "#f26b1d",
    category: "수업·과학", tagline: "기자재 찾기·실험실 예약",
    description: "과학실 기자재와 시약을 어디에 두었는지 바로 찾아 주는 앱입니다. 이름을 검색하면 배치도에서 그 물건이 든 장이 표시되고, 입체 배치도에서 출입문부터 가는 길과 몇 단 몇 번째 칸인지까지 알려 줍니다. 실험실 예약도 같은 앱에서 교시별로 확인하고 신청할 수 있습니다.",
    features: ["기자재·시약 이름 검색과 초성 목록", "평면·입체 배치도에서 장과 칸 위치 안내", "시약의 성상·위험도·보관 시약장 정보", "실험실별 교시 예약과 주간 예약 현황", "선생님 로그인 후 기자재·시약 목록 직접 수정"],
    links: [{ label: "바로 열기", url: "https://08hwichemi.github.io/lab-manager/" }]
  },
  {
    id: "v-lab", gallery: [{ src: "assets/shots/v-lab/1.webp?v=1227", caption: "과목별 실험 목록" }, { src: "assets/shots/v-lab/2.webp?v=1227", caption: "과목 고른 화면" }, { src: "assets/shots/v-lab/3.webp?v=1227", caption: "어둡게 보기" }, { src: "assets/shots/v-lab/4.webp?v=1227", caption: "물리: 케플러 법칙" }, { src: "assets/shots/v-lab/5.webp?v=1227", caption: "화학: 반응 속도" }, { src: "assets/shots/v-lab/6.webp?v=1227", caption: "화학: 분자 모형" }, { src: "assets/shots/v-lab/7.webp?v=1227", caption: "생명: 광합성" }, { src: "assets/shots/v-lab/8.webp?v=1227", caption: "지구: 판 경계" }, { src: "assets/shots/v-lab/9.webp?v=1227", caption: "환경: 산성비 게임" }, { src: "assets/shots/v-lab/10.webp?v=1227", caption: "떠 있는 계산기" }, { src: "assets/shots/v-lab/11.webp?v=1227", caption: "부록: 주기율표" }, { src: "assets/shots/v-lab/12.webp?v=1227", caption: "휴대폰 화면" }],
    name: "V-Lab", icon: "assets/icons/v-lab.png", color: "#0ea5a4",
    shot: "assets/shots/v-lab.webp?v=1227",
    category: "수업·과학", tagline: "가상 과학 실험실",
    description: "물리·화학·생명과학·지구과학·환경 가상 실험 40여 개를 한곳에 모은 실험실입니다. 설치 없이 브라우저에서 바로 열리고, 학생이 조건을 직접 바꿔 가며 결과를 관찰할 수 있어 실험 장비가 없거나 위험한 실험도 수업에서 다룰 수 있습니다. 실험마다 학습 목표와 사용 방법이 함께 들어 있습니다.",
    features: ["과목별 실험 목록과 검색, 최근 본 실험", "분자 모형·광합성·판 구조론·반응 속도 등 시뮬레이션", "그래프와 실험 기록표가 자동으로 만들어짐", "단위 환산·주기율표까지 담은 계산기와 부록", "전체 화면 모드로 수업 화면에 바로 띄우기"],
    links: [{ label: "바로 열기", url: "https://08hwichemi.github.io/v-lab/" }]
  },
  {
    id: "interview-on", gallery: [{ src: "assets/shots/interview-on/1.webp", caption: "학생 앱: 첫 화면 · 면접 후기 · 기출 질문" }, { src: "assets/shots/interview-on/2.webp", caption: "학생 앱: 모의 면접 질문 세팅 · 후기 쓰기" }, { src: "assets/shots/interview-on/3.webp", caption: "교사용 PC: 학생별 면접 준비와 질문지" }, { src: "assets/shots/interview-on/4.webp", caption: "교사용 PC: 학생 답안 연습장 확인" }],
    name: "면접ON", icon: "assets/icons/interview-on.png", color: "#7c4dff",
    category: "진로·진학", tagline: "대입 면접 준비 앱",
    description: "고등학생의 대입 면접 준비를 돕는 앱입니다. 선배들이 남긴 면접 후기와 대학별 기출 질문을 찾아보고, 자기 생활기록부에 맞춘 질문으로 실제 면접처럼 시간을 재며 답변을 녹음해 연습합니다. 선생님은 교사용 화면에서 모의면접을 진행하고 결과 리포트를 학생에게 돌려줍니다. 휴대폰 홈 화면에 앱처럼 설치해 쓸 수 있습니다.",
    features: ["선배들의 합격·불합격 면접 후기 (대학·전형·학과별 필터)", "대학별 기출 질문과 평가 역량 분류", "생기부 맞춤 질문으로 타이머·녹음 모의 면접", "예상 질문에 답을 미리 써 두는 답안 연습장", "선생님이 보내 주는 회차별 면접 리포트"],
    links: [{ label: "학생용 열기", url: "https://08hwichemi.github.io/interview-on/" },
            { label: "교사용 열기", url: "https://08hwichemi.github.io/interview-on/teacher/" }]
  },
  {
    id: "susi", gallery: [{ src: "assets/shots/susi/1.webp", caption: "내신과 판정 요약" }, { src: "assets/shots/susi/2.webp", caption: "지원 카드별 판정과 일정" }, { src: "assets/shots/susi/3.webp", caption: "전형 찾기 (7만여 건)" }, { src: "assets/shots/susi/4.webp", caption: "휴대폰 화면" }],
    name: "수시 지원 도우미", icon: "assets/icons/susi.svg", color: "#1f7a5a",
    category: "진로·진학", tagline: "수시 지원 계획 세우기",
    description: "고3 수시 지원 계획을 세우고 관리하는 도구입니다. 대입정보포털 어디가의 전형 자료 7만여 건이 들어 있어 대학·학과·지역으로 바로 찾을 수 있고, 내신 등급을 넣으면 전형마다 상향·적정·하향 판정이 표시됩니다. 학생과 선생님이 같은 계획서를 함께 보며 원서 접수부터 합격 발표까지 일정을 관리합니다.",
    features: ["전형 자료 71,821건 검색 (출처: 대입정보포털 어디가)", "내신 등급과 작년 입결로 카드별 판정 표시", "수능 최저·전형 방법·면접일 등 일정 한눈에 보기", "1단계·최종 합불과 충원 번호 기록", "학교 양식 엑셀로 저장, 선생님은 반 전체 관리"],
    links: [{ label: "바로 열기", url: "https://08hwichemi3.github.io/susi/" }]
  },
  {
    id: "file-organizer", gallery: [{ src: "assets/shots/file-organizer/1.webp", caption: "새 파일이 생기면 정리 창이 떠요" }, { src: "assets/shots/file-organizer/2.webp", caption: "정리 창" }, { src: "assets/shots/file-organizer/3.webp", caption: "자동 분류" }, { src: "assets/shots/file-organizer/4.webp", caption: "파일 찾기" }, { src: "assets/shots/file-organizer/5.webp", caption: "이름 한꺼번에 바꾸기" }],
    name: "AutoFolder", icon: "assets/icons/file-organizer.png", color: "#e0562b",
    category: "업무 자동화", tagline: "새 파일 자동 정리 (PC)",
    description: "바탕화면과 다운로드 폴더에 쌓이는 파일을 정리해 주는 Windows 프로그램입니다. 새 파일이 저장되면 작은 창이 떠서 추천 폴더를 보여 주고, 클릭 한두 번이면 원하는 곳으로 옮겨 줍니다. 쓰면 쓸수록 \"이런 파일은 여기로\"라는 규칙이 쌓여 점점 손이 덜 갑니다.",
    features: ["새 파일이 생기면 정리 창 자동 표시", "파일 이름을 보고 폴더 추천, 규칙 자동 학습", "쌓인 파일을 한꺼번에 자동 분류", "PC 전체 파일 빠른 검색과 이름 한꺼번에 바꾸기", "한 번 설치하면 스스로 업데이트"],
    links: [{ label: "설명서 보기", url: "https://08hwichemi.github.io/file-organizer-releases/" }, { label: "설치 파일 받기", url: "https://github.com/08hwichemi/file-organizer-releases/releases/latest" }]
  }
];
