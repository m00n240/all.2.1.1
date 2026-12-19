# 문지영 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript만으로 만든 반응형 자기소개 포트폴리오입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

## 배포 URL

https://m00n240.github.io/all.2.1.1/

## 사용 기술

- HTML5 (시맨틱 마크업)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리)
- JavaScript ES6+ (fetch, async/await, 구조분해 할당, 배열 메서드)
- GitHub REST API
- GitHub Pages
- Google Fonts (Noto Sans KR)
- 외부 라이브러리 없음

## 디자인

#EEECF5, #9C93B1, #6C6082, #3E354E 네 가지 라벤더·보라 팔레트로 얼음처럼 차갑고 세련된 느낌을 냈습니다. 깊은 보라(#3E354E)를 버튼 같은 포인트에, 라벤더 그레이(#9C93B1)를 제목 밑줄과 hover 테두리 같은 작은 장식에 썼습니다. 카드·버튼은 위가 밝은 그라데이션과 안쪽 하이라이트(inset box-shadow), 겹친 그림자로 살짝 입체적이고 반질한 느낌을 냈습니다. 다크 모드는 아주 짙은 보라 바탕에 라벤더 그레이 포인트를 씁니다.

## 주요 기능

- 반응형 레이아웃: 모바일 퍼스트, 768px(태블릿)과 1024px(데스크톱) 브레이크포인트
- 햄버거 메뉴: 모바일에서 메뉴를 열고 닫기 (`classList.toggle('active')`)
- 부드러운 스크롤: 메뉴 클릭 시 해당 섹션으로 부드럽게 이동
- 네비게이션 스타일 변경: 스크롤하면 헤더 배경색 변경
- 맨 위로 버튼: 일정 거리 이상 스크롤하면 나타나고, 누르면 맨 위로 이동
- 다크 모드: 토글 버튼으로 전환, 로컬스토리지에 저장되어 새로고침 후에도 유지
- 스크롤 애니메이션: Intersection Observer로 섹션이 화면에 들어오면 나타남
- 폼 유효성 검사: 필수값 검사, 이메일 형식 검사, 입력칸 아래 에러 메시지, 제출 시 성공 메시지
- GitHub API 연동: 저장소 목록을 카드로 표시하고 로딩, 성공, 에러(재시도 버튼), 빈 상태를 각각 화면에 표시

### 보너스 과제

- 프로젝트 언어별 필터링 (`array.filter()`)
- Hero 섹션 타이핑 효과
- 시스템 다크 모드 감지 (`prefers-color-scheme`)

## 기준값

- 네비게이션 배경 변경: 스크롤 **60px** 이상
- 맨 위로 버튼 표시: 스크롤 **300px** 이상
- 스크롤 애니메이션 임계값(threshold): **0.2** (섹션이 20% 보이면 시작)

## 상태 → 렌더링 흐름

1. 다크 모드: 토글 버튼 클릭 → `theme` 상태 변경 → `renderTheme()`이 `data-theme` 속성을 바꿔 전체 색상 변경
2. API 호출: 페이지 로드 또는 재시도 클릭 → `projectState.status`가 loading, success, error, empty 중 하나로 변경 → `renderProjects()`가 Projects 영역을 다시 그림
3. 폼 입력: 입력 또는 제출 → `formState.errors` 변경 → `renderFormErrors()`가 에러 메시지 표시 또는 숨김
4. 필터: 언어 버튼 클릭 → `projectState.filter` 변경 → 해당 언어의 프로젝트만 다시 그림

## 폴더 구조

```
all.2.1.1/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── profile.svg
└── screenshots/
```

## 스크린샷

### 데스크톱
![데스크톱 화면](screenshots/desktop.png)

### 모바일
![모바일 화면](screenshots/mobile.png)

### 다크 모드
![다크 모드 화면](screenshots/dark.png)
