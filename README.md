# 문지영 포트폴리오 웹사이트

React 같은 프레임워크나 jQuery, Bootstrap 같은 라이브러리 없이 **순수 HTML, CSS, JavaScript만으로** 만든 반응형 자기소개 포트폴리오입니다.

이 과제의 핵심 목표는 화면을 예쁘게 만드는 것보다 **"사용자 이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 직접 코드로 구현해 보는 것이었습니다. 그래서 다크 모드, 프로젝트 목록, 문의 폼을 모두 "상태(변수)를 먼저 바꾸고, 그 상태를 보고 화면을 다시 그리는" 같은 방식으로 만들었습니다.

- 배포 URL: https://m00n240.github.io/all.2.1.1/
- 저장소: https://github.com/m00n240/all.2.1.1

---

## 1. 실행 방법

- 배포 URL에 접속하면 바로 볼 수 있습니다.
- 내 컴퓨터에서 볼 때는 VS Code에서 폴더를 열고, `index.html`을 오른쪽 클릭한 뒤 **Open with Live Server**로 엽니다.

---

## 2. 사용 기술

- **HTML5:** 시맨틱 태그(header, nav, main, section, article, footer), 접근성 속성(alt, label, aria-label)
- **CSS3:** CSS 변수, Flexbox, Grid, 미디어 쿼리(모바일 퍼스트), transition, box-shadow
- **JavaScript (ES6+):** const/let, 화살표 함수, 템플릿 리터럴, 구조분해 할당, map/filter/forEach, fetch, async/await, try/catch, Intersection Observer, localStorage
- **GitHub REST API:** 내 저장소 목록 불러오기
- **GitHub Pages:** 배포
- **Google Fonts:** Noto Sans KR (과제에서 허용)
- 외부 라이브러리와 프레임워크는 사용하지 않았습니다.

---

## 3. 폴더 구조와 파일 역할

```
all.2.1.1/
├── index.html        ← 페이지 뼈대 (내용과 구조)
├── css/
│   └── style.css     ← 모든 디자인 (색, 배치, 반응형, 다크 모드)
├── js/
│   └── main.js       ← 모든 동작 (클릭, 스크롤, 폼 검사, API 호출)
├── images/
│   └── profile.svg   ← 프로필 이미지
├── screenshots/      ← README용 화면 캡처
└── README.md
```

HTML, CSS, JS를 파일별로 나눠서 **구조, 디자인, 동작**을 분리했습니다. 세 파일 맨 위에도 각 파일이 맡은 역할을 주석으로 적어 두었습니다.

**한 문장 요약**
- **index.html = 구조:** 무엇이 어디에 있는지
- **style.css = 디자인:** 어떻게 보이는지
- **main.js = 동작:** 무엇을 하면 어떻게 바뀌는지

HTML 안에는 `style="..."`이나 `onclick="..."`을 하나도 쓰지 않았습니다.

**이렇게 나눈 이유 (유지보수):**
- 디자인을 바꿀 때는 CSS만 열면 됩니다. 실제로 색과 레이아웃을 여러 번 바꿨는데, 거의 CSS만 고쳤습니다. (다크 모드 버튼을 스위치 모양으로 바꿀 때만 HTML에 손잡이 `span` 하나를 넣고, JS는 아이콘 대신 `aria-pressed`를 바꾸도록 한 줄 고쳤습니다.)
- 동작은 모두 main.js의 `addEventListener`에 모여 있어서, 어떤 버튼이 무슨 일을 하는지 한 파일에서 찾을 수 있습니다. `onclick`이 HTML 곳곳에 흩어져 있으면 찾기도 고치기도 어렵습니다.
- JS는 스타일을 직접 바꾸지 않고 클래스만 붙였다 뗍니다. 그래서 "보이는 모양"은 항상 CSS 한 곳에서만 정해집니다.

---

## 4. 화면 구성

페이지는 위에서부터 다음 순서로 되어 있습니다.

1. **Header / Nav:** 화면 위에 떠 있는 알약 모양 메뉴 바. 로고, 메뉴(About, Skills, Projects, Contact), 다크 모드 스위치, 모바일용 햄버거 버튼
2. **Hero:** 첫 화면. 왼쪽 정렬로 인사말이 한 글자씩 타이핑되고, 프로젝트와 연락처로 가는 버튼이 있습니다. 오른쪽에는 흐릿한 라벤더 빛 장식이 있습니다.
3. **About:** 프로필 사진과 짧은 소개
4. **Skills:** 사용할 수 있는 기술 목록 (HTML, CSS, JavaScript, Python, Java, C++, Kotlin, Git)
5. **Projects:** GitHub API로 불러온 내 저장소 카드 목록과 언어별 필터
6. **Contact:** 이름, 이메일, 메시지를 입력하는 문의 폼
7. **Footer:** 저작권 표시와 GitHub 링크. 화면 오른쪽 아래에는 맨 위로 버튼이 있습니다.

---

## 5. HTML에서 구현한 것 (index.html)

- **시맨틱 태그:** `div`만 쓰지 않고 역할에 맞는 태그를 썼습니다. 태그 이름만 봐도 그 부분이 무슨 역할인지 알 수 있고, 화면 낭독기와 검색 엔진도 구조를 이해할 수 있습니다.
  - `header`: 페이지 맨 위 머리말 영역 (로고와 메뉴를 감쌈)
  - `nav`: 다른 위치로 이동하는 메뉴 링크 묶음
  - `main`: 페이지의 핵심 본문 (한 페이지에 하나)
  - `section`: 제목을 가진 주제별 영역 (Hero, About, Skills, Projects, Contact)
  - `article`: 혼자 떼어 내도 뜻이 통하는 독립된 내용 (프로젝트 카드 하나)
  - `footer`: 페이지 맨 아래 바닥글 (저작권, 링크)
- **article 사용 위치:** 프로젝트 카드 하나하나를 `<article class="project-card">`로 만들었습니다. 카드 하나만 떼어 내도 뜻이 통하는 독립된 내용(저장소 하나의 정보)이기 때문입니다. 카드는 GitHub API 데이터로 만들기 때문에 HTML이 아니라 main.js의 `createProjectCard()`에서 생성됩니다.
- **앵커 내비게이션:** 메뉴의 `href="#about"`처럼 `#아이디`로 각 섹션에 연결했습니다.
- **이미지 alt:** 프로필 사진에 `alt="문지영 프로필 사진"`처럼 의미 있는 설명을 넣었습니다.
- **label과 input 연결:** `<label for="email">`과 `<input id="email">`처럼 for와 id를 같게 맞췄습니다. 그래서 글자 "이메일"을 눌러도 입력칸이 선택됩니다.
- **JS 연결:** `<script src="js/main.js" defer>`로 연결했습니다. `defer`가 있어서 HTML을 다 읽은 뒤에 JS가 실행되므로, JS에서 요소를 찾을 때 오류가 나지 않습니다.
- **접근성:** 글자 없이 모양만 있는 버튼(다크 모드 스위치, 햄버거, 맨 위로)에는 `aria-label`을 넣어 화면 낭독기가 버튼 이름을 읽을 수 있게 했습니다. 다크 모드 스위치에는 `aria-pressed`도 넣어, 지금 켜져 있는지(다크 모드인지)를 알려 줍니다.

---

## 6. CSS에서 구현한 것 (css/style.css)

### CSS 변수와 다크 모드
- `:root`에 색, 글꼴, 간격, 그림자를 변수로 모아 두었습니다. 예: `--color-bg`, `--color-text`, `--color-primary`
- `[data-theme="dark"]`에서는 **같은 변수 이름에 어두운 값만 다시 넣었습니다.**
- 그래서 JS는 `<html>`에 `data-theme="dark"`를 붙이기만 하면 되고, 페이지 전체 색이 한 번에 바뀝니다. 색을 하나하나 바꾸는 코드가 필요 없습니다.
- **간격 변수도 같은 방식으로 씁니다.** `--space-xs`(0.5rem), `--space-sm`(1rem), `--space-md`(1.5rem), `--space-lg`(3rem), `--space-xl`(5rem)을 만들어 두고 여러 곳에서 같이 씁니다.
  - 카드 안쪽 여백: `.project-card { padding: var(--space-md); }`
  - 카드 사이 간격: `.project-list { gap: var(--space-md); }`
  - 섹션 제목 아래 여백: `.section-title { margin-bottom: var(--space-lg); }`
  - 메뉴 사이 간격: `.nav-menu { gap: var(--space-md); }`
  - 간격 느낌을 바꾸고 싶으면 `:root`의 숫자 하나만 고치면 모든 곳이 함께 바뀝니다.
- 이 밖에 `--radius`(모서리 둥글기), `--shadow`(그림자), `--transition`(애니메이션 속도)도 변수로 모아 두었습니다.

**변수 이름 규칙과 용도별 묶음**
- 이름은 `--용도-세부` 형태로 지었습니다. 앞부분만 봐도 어디에 쓰는 값인지 알 수 있습니다.
- **색 (`--color-*`):** `--color-bg`(배경), `--color-text`(글자), `--color-primary`(포인트), `--color-border`(테두리), `--color-error`(오류) 등
- **간격 (`--space-*`):** `xs` < `sm` < `md` < `lg` < `xl` 크기 순서
- **글꼴 (`--font-*`):** `--font-base`, `--font-size-base`
- **효과 (`--shadow*`, `--surface`, `--gloss`):** 그림자, 입체감, 광택
- **기타:** `--radius`, `--radius-pill`(알약 모양), `--header-height`, `--chapter-width`(챕터 왼쪽 칸 너비), `--transition`
- 다크 모드는 **색과 효과 묶음만** 다시 정의합니다. 간격과 글꼴은 라이트·다크가 같아서 다시 쓰지 않았습니다.

### Flexbox와 Grid
선택 기준은 **"한 방향(가로 또는 세로)으로 늘어놓으면 Flexbox, 가로·세로 두 방향으로 칸을 나누면 Grid"**입니다.

- **Flexbox 대표 예시:** 내비게이션 (로고는 왼쪽, 메뉴는 오른쪽으로 한 줄 배치)
- **Grid 대표 예시:** 프로젝트 카드 목록 (화면 폭에 맞춰 1~3열 바둑판 배치)

- **Flexbox를 쓴 곳 (한 줄로 나란히 놓을 때)**
  - Header 내비게이션: `.nav`에서 로고는 왼쪽, 메뉴와 버튼은 오른쪽 (`justify-content: space-between`)
  - Hero: 제목·설명·버튼을 세로로 쌓고 왼쪽 정렬(`align-items: flex-start`), 버튼 두 개는 `.hero-buttons`에서 가로로 나란히
  - About: `.about-content`에서 모바일은 사진 위·글 아래(세로), 768px 이상은 사진과 글을 가로로
  - Skills: `.skill-list`에서 기술 태그를 가로로 늘어놓고, 넘치면 다음 줄로 (`flex-wrap: wrap`)
  - Projects 필터 버튼 줄, Contact 폼의 입력칸 세로 정렬, Footer
- **Grid를 쓴 곳 (카드를 바둑판처럼 놓을 때):** Projects의 카드 목록(`.project-list`)에 `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`를 썼습니다.
  - `minmax(260px, 1fr)`: 카드는 최소 260px이고, 남는 공간은 똑같이 나눠 가집니다.
  - `auto-fit`: 화면 너비에 들어가는 만큼 열 개수가 자동으로 정해집니다. 그래서 미디어 쿼리 없이도 모바일은 1열, 넓은 화면은 2~3열이 됩니다.

### 반응형 (모바일 퍼스트)
- `index.html`에 `<meta name="viewport" content="width=device-width, initial-scale=1.0">`을 넣어 휴대폰에서 화면 폭에 맞게 보이도록 했습니다.
- 기본 CSS는 **모바일 화면 기준**으로 작성하고, 화면이 넓어지면 `@media (min-width: 768px)`, `@media (min-width: 1024px)`로 큰 화면용 규칙을 **덧붙였습니다.**

**단계별 변화와 의도**
- **기본 (~767px, 모바일):** 화면이 좁으니 메뉴는 햄버거 버튼 안에 숨기고, 모든 내용을 세로 1열로 쌓아 엄지로 스크롤하며 읽기 쉽게 했습니다. 메뉴는 `.nav-menu.active`일 때만 보입니다.
- **768px 이상 (태블릿):** 메뉴를 펼쳐 놓을 공간이 생기므로 햄버거를 숨기고 메뉴를 가로로 보여 줍니다. About은 사진과 글을 가로로 나란히 놓아 빈 공간을 줄였습니다.
- **1024px 이상 (데스크톱):** 섹션을 "챕터" 2단으로 바꿉니다. 왼쪽 칸에는 번호와 제목, 오른쪽 칸에는 내용이 오고, 제목은 섹션이 끝날 때까지 화면 위쪽에 붙어 따라옵니다(`position: sticky`). 넓은 화면의 빈 공간을 쓰면서 지금 어느 섹션을 보는지 계속 보이게 하려는 의도입니다. Hero 제목도 더 크게 키웠습니다.
- **프로젝트 카드:** Grid `auto-fit`이 화면 폭에 맞춰 1열 → 2열 → 3열로 자동으로 바뀝니다.

**모바일 기본 스타일 vs 확장 규칙 요약**
- **기본 스타일 (미디어 쿼리 밖):** 세로 1열 배치, 햄버거 메뉴, 작은 제목 → 모든 기기에 적용
- **확장 규칙 (`min-width` 안):** 768px부터 가로 메뉴와 2열 About, 1024px부터 챕터 2단과 큰 제목 → 넓은 화면에만 추가
- 원칙: "작은 화면에 필요한 것은 기본으로, 넓은 화면에만 필요한 것은 덧붙이기"

**브레이크포인트별 실제 표시 확인** (Chrome에서 직접 확인, 아래 12번에 캡처)
- **390px (휴대폰):** 햄버거 버튼만 보이고, 누르면 메뉴가 아래로 펼쳐짐. 제목은 두 줄, 카드 1열
- **768px (태블릿):** 햄버거가 사라지고 가로 메뉴 표시. About이 사진+글 가로 배치
- **1280px (데스크톱):** 가로 메뉴, 큰 제목, 프로젝트 카드 3열

**모바일 퍼스트로 작성한 이유**
1. **성능 (초기 렌더링이 빠름):** 휴대폰은 컴퓨터보다 CPU와 네트워크가 느린 편입니다. 모바일 퍼스트에서는 기본 스타일이 곧 모바일 스타일이라서, 휴대폰은 미디어 쿼리를 하나도 적용하지 않고 바로 화면을 그립니다. 반대로 데스크톱 퍼스트로 만들면, 휴대폰이 큰 화면용 스타일(가로 메뉴, 2열 배치 등)을 먼저 적용한 뒤 미디어 쿼리로 다시 덮어써야 합니다. 그만큼 스타일 계산이 늘어나서, 가장 느린 기기가 가장 많은 일을 하게 됩니다.
2. **가벼운 기본값:** 모바일은 1열의 단순한 배치라 기본 CSS가 짧고 단순합니다. 가로 메뉴나 2열 About 같은 복잡한 배치는 그것이 필요한 큰 화면에서만 추가됩니다.
3. **유지보수:** 큰 화면 규칙은 `min-width` 안에 **추가만** 하면 됩니다. 그래서 데스크톱 화면을 고치다가 모바일 화면을 깨뜨릴 위험이 적습니다. 또 "가장 작은 화면에서 꼭 필요한 내용"부터 정하게 되어 내용의 우선순위가 분명해집니다.

### hover, transition, box-shadow
- 버튼, 카드, 기술 태그에 마우스를 올리면 살짝 위로 떠오르고(`transform: translateY`) 그림자가 진해집니다.
- 모든 변화에 `transition`을 넣어 툭 바뀌지 않고 부드럽게 바뀝니다.
- 카드에는 `box-shadow`로 그림자를 넣었습니다.

### 디자인
- **색:** #EEECF5, #9C93B1, #6C6082, #3E354E 네 가지 라벤더·보라 팔레트로 차분하고 세련된 느낌을 냈습니다.
  - 깊은 보라(#3E354E)는 버튼 같은 포인트에 썼습니다.
  - 라벤더 그레이(#9C93B1)는 제목 밑줄과 hover 테두리 같은 작은 장식에 썼습니다.
- **입체감과 광택:** 카드와 버튼은 위가 밝고 아래가 살짝 어두운 그라데이션을 썼습니다. 여기에 안쪽 위 하이라이트(`inset box-shadow`)와 여러 겹의 그림자를 더해 살짝 입체적이고 반질한 느낌을 냈습니다. 입력칸은 반대로 안쪽 그림자를 넣어 들어간 느낌을 냈습니다.
- **다크 모드:** 아주 짙은 보라 바탕에 라벤더 그레이 포인트를 씁니다.

### 레이아웃 구조
- **떠 있는 알약 메뉴 바:** 헤더를 화면 끝까지 꽉 채우지 않고, 위에서 조금 띄운 둥근 알약 모양(`border-radius: 999px`)으로 만들었습니다. 처음에는 투명하고, 60px 넘게 내리면 알약 바에 배경·테두리·그림자가 생깁니다. 모바일 메뉴는 알약 바 바로 아래에 둥근 상자로 펼쳐집니다.
- **왼쪽 정렬 Hero:** 가운데 정렬 대신 글을 왼쪽에 모으고, 설명 앞에 세로 포인트 선을 넣었습니다. 오른쪽의 흐릿한 빛 장식은 내용이 아니라서 HTML이 아니라 CSS `::before`로만 그렸습니다.
- **챕터 번호:** 섹션 제목 위의 01, 02, 03, 04 번호는 CSS `counter`로 자동으로 붙였습니다(`counter-reset` → `counter-increment` → `counter()`). HTML에 번호를 직접 쓰지 않아서, 섹션 순서를 바꿔도 번호가 저절로 맞춰집니다.
- **챕터 2단 (1024px 이상):** 섹션을 Grid 2칸(`220px` | 나머지)으로 나눠 왼쪽에 번호·제목, 오른쪽에 내용을 둡니다. 제목은 `position: sticky`로 따라옵니다.
- **모양 통일:** 버튼, 기술 태그, 필터 버튼, 다크 모드 스위치를 모두 알약 모양으로 맞췄고, 프로젝트 카드 위쪽에는 라벤더 포인트 선을 넣었습니다.

### 다크 모드 스위치
- 달·해 아이콘 대신 **알약 모양 스위치**를 만들었습니다. 홈(`.theme-switch`) 안에서 동그란 손잡이(`.switch-knob`)가 좌우로 움직입니다.
- 라이트 모드: 손잡이가 왼쪽, 꽉 찬 동그라미 / 다크 모드: 손잡이가 오른쪽으로 이동하고 가운데가 빈 고리 모양으로 바뀜
- 손잡이 위치는 JS가 바꾸지 않습니다. JS는 `<html data-theme="dark">`만 바꾸고, CSS의 `[data-theme="dark"] .switch-knob { transform: translateX(24px); }`가 손잡이를 옮깁니다. "JS는 상태만, 모양은 CSS"라는 원칙을 그대로 지켰습니다.

---

## 7. JavaScript에서 구현한 것 (js/main.js)

main.js는 기능별로 번호를 붙여 나눠 두었습니다.

1. 설정값과 요소 찾기
2. 다크 모드
3. 햄버거 메뉴
4. 부드러운 스크롤
5. 스크롤 이벤트
6. 스크롤 애니메이션
7. 타이핑 효과
8. 폼 검사
9. GitHub API

### 공통 규칙
- `var`는 쓰지 않고 `const`와 `let`만 썼습니다. 바뀌지 않는 값은 `const`, 바뀌는 상태만 `let`입니다.
- 모든 이벤트는 HTML의 `onclick`이 아니라 JS의 `addEventListener`로 연결했습니다.
- 요소는 `querySelector` / `querySelectorAll`로 찾았습니다.
- 글자를 바꿀 때는 `textContent`, 카드처럼 HTML을 통째로 넣을 때는 `innerHTML`을 썼습니다.
- 화면 모양은 `classList.add` / `remove` / `toggle`로 클래스를 붙이고 떼서 바꿨습니다. 스타일을 JS에서 직접 바꾸지 않고 CSS에 맡겼습니다.

### ① 햄버거 메뉴 (click 이벤트)
- 햄버거 버튼을 누르면 `navMenu.classList.toggle("active")`로 메뉴를 열고 닫습니다.
- 버튼 모양도 ☰ ↔ ✕로 바뀌고, `aria-expanded` 값도 같이 바꿉니다.
- 메뉴 항목을 누르면 `closeMenu()`로 메뉴가 자동으로 닫힙니다.

### ② 부드러운 스크롤 (click + preventDefault)
- `#`으로 시작하는 모든 링크에 클릭 이벤트를 걸었습니다.
- `event.preventDefault()`로 원래 동작(해당 위치로 순간 이동)을 막습니다.
- 대신 `scrollIntoView({ behavior: "smooth" })`로 부드럽게 이동합니다.

### ③ 스크롤 이벤트 (scroll 이벤트)
- 스크롤할 때마다 `handleScroll()`이 `window.scrollY`(내려간 거리)를 확인합니다.
- **60px**보다 많이 내려가면 헤더에 `.scrolled`를 붙여 알약 메뉴 바에 배경색·테두리·그림자가 생깁니다. 처음엔 투명해서 Hero와 자연스럽게 이어지고, 내리면 글자가 잘 보이게 배경이 생깁니다.
- **300px**보다 많이 내려가면 맨 위로 버튼에 `.show`를 붙여 나타나게 합니다. 이 버튼을 누르면 `scrollTo({ top: 0, behavior: "smooth" })`로 맨 위로 올라갑니다.
- 새로고침했을 때 이미 아래에 있는 경우를 대비해 처음에도 한 번 실행합니다.

### ④ 스크롤 애니메이션 (Intersection Observer)
- **요약:** 섹션이 화면에 **20%(threshold 0.2)** 보이면 0.8초 동안 아래에서 위로 떠오르며 나타납니다(`REVEAL_THRESHOLD = 0.2`).
- 섹션마다 `.reveal` 클래스를 붙여 처음에는 투명하고 조금 아래에 있게 했습니다.
- `IntersectionObserver`가 섹션이 화면에 **20%(threshold 0.2)** 들어온 것을 감지하면 `.visible`을 붙여 나타나게 합니다.
- 0.2로 정한 이유: 값이 너무 작으면 거의 안 보일 때 애니메이션이 끝나 버리고, 너무 크면 한참 내려야 나타나서 0.2가 자연스러웠습니다.
- 한 번 나타난 섹션은 `unobserve`로 감시를 멈춰서 불필요한 계산을 줄였습니다.

### ⑤ 다크 모드 (click + localStorage)
- 처음 테마는 `getInitialTheme()`에서 다음 순서로 정합니다. 같은 순서를 코드에도 주석으로 적어 두었습니다.
  1. localStorage에 저장된 값 (사용자가 버튼으로 직접 고른 테마)
  2. 저장된 값이 없으면 컴퓨터의 다크 모드 설정(`prefers-color-scheme`)
  3. 둘 다 없으면 라이트
- 스위치를 누르면 `theme` 상태를 바꾸고, `localStorage`에 저장하고, `renderTheme()`으로 화면에 반영합니다.
- 그래서 **새로고침해도 고른 테마가 유지됩니다.**
- **저장·복원 흐름 한 줄 요약:** 클릭 → `theme` 변경 → localStorage 저장 → 화면 반영 / 새로고침 → localStorage에서 꺼냄 → 화면 반영
- **시스템 설정이 바뀔 때:**
  - 버튼으로 직접 고른 적이 **없으면** (localStorage가 비어 있으면): 컴퓨터를 다크 모드로 바꾸는 순간 사이트도 바로 따라 바뀝니다.
  - 버튼으로 직접 고른 적이 **있으면**: 사용자의 선택이 우선이므로 시스템 설정이 바뀌어도 그대로 둡니다.

### ⑥ 폼 유효성 검사 (submit + input + preventDefault)
- **submit 이벤트:** 제출하면 `event.preventDefault()`로 페이지가 새로고침되는 것을 막고 세 칸을 검사합니다.
- **검사 내용:**
  - 이름과 메시지: 비어 있으면 안 됩니다. 공백만 있는 것도 비어 있는 것으로 봅니다(`trim()`).
  - 이메일: 비어 있으면 안 되고, `글자@글자.글자` 형식이어야 합니다(정규식 사용).
- **에러 표시:** 틀린 칸 바로 아래에 짧은 에러 문구가 나오고, 입력칸 테두리가 빨갛게 바뀝니다(`.invalid`). 커서는 첫 번째로 틀린 칸으로 이동합니다.
  - 이름이 비었을 때: "이름을 입력하세요."
  - 이메일이 비었을 때: "이메일을 입력하세요."
  - 이메일 형식이 틀렸을 때: "이메일 형식이 아닙니다."
  - 메시지가 비었을 때: "메시지를 입력하세요."
- **input 이벤트:** 한 번 제출을 누른 뒤부터는 입력할 때마다 다시 검사해서, 고치면 에러가 바로 사라집니다.
- **오류 표시 정책 (제출 전과 후)**
  - **제출 전:** 입력하는 중에는 에러를 보여 주지 않습니다. 아직 다 쓰지도 않았는데 빨간 글씨가 뜨면 불편하기 때문입니다. (`formState.submitted`가 `false`)
  - **제출 순간:** 세 칸을 모두 검사해서 틀린 칸에 에러를 한꺼번에 보여 줍니다.
  - **제출 후:** `formState.submitted`가 `true`가 되어, 그때부터는 입력할 때마다 실시간으로 다시 검사합니다. 고치는 즉시 에러가 사라집니다.
  - **성공 후:** 폼을 비우고 `submitted`를 다시 `false`로 돌려, 처음 상태로 돌아갑니다.
- **성공:** 모두 맞으면 "○○님, 메시지 작성이 완료되었습니다. 감사합니다!" 메시지를 보여 주고 폼을 비웁니다. (서버가 없는 과제라 실제로 보내지는 않으므로 "전송"이라는 말은 쓰지 않았습니다.)
- 브라우저 기본 검사 말풍선 대신 직접 만든 검사를 보여 주려고 form에 `novalidate`를 넣었습니다.

### ⑦ GitHub API 연동 (fetch + async/await)
- 페이지가 열리면 `fetchRepos()`가 `https://api.github.com/users/m00n240/repos`에 요청을 보냅니다.
- `async/await`로 응답을 기다리고, `try/catch`로 에러를 잡습니다.
- **비동기 흐름 (성공과 실패로 나눠 보기)**
  - **시작:** `status`를 `"loading"`으로 → 스피너 표시
  - **성공 경로 (try):** 응답 OK → `response.json()` → 필요한 값만 정리 → 저장소가 있으면 `"success"`(카드), 없으면 `"empty"`(빈 메시지)
  - **실패 경로 (catch):** 응답 코드가 403·404 등이면 `throw`로 catch에 넘김, 인터넷이 끊기면 fetch가 스스로 `TypeError`를 던짐 → `status`를 `"error"`로 → 에러 메시지와 다시 시도 버튼 표시
- 받은 데이터에서 필요한 값(이름, 주소, 설명, 언어, 별 개수, 수정일)만 구조분해 할당으로 꺼내 정리합니다.
- **화면 상태 4가지를 모두 따로 보여 줍니다.**
  - **로딩 (`loading`):** 스피너 + "불러오는 중..."
  - **성공 (`success`):** 저장소 카드 목록. `map()`으로 저장소 하나하나를 카드 HTML로 바꿉니다.
  - **에러 (`error`):** "프로젝트를 불러올 수 없습니다." + 짧은 이유 + **다시 시도** 버튼 (누르면 다시 요청)
  - **빈 상태 (`empty`):** "표시할 프로젝트가 없습니다."
- **오류 종류별 메시지 기준** (main.js의 `fetchRepos()` 안에도 같은 내용을 주석으로 적어 두었습니다)
  - `fetch`는 403, 404 응답이 와도 에러로 처리하지 않습니다. 그래서 `response.ok`를 직접 확인하고, 문제가 있으면 `throw`로 catch에 넘깁니다.
  - **403:** GitHub API는 로그인 없이 시간당 60번까지만 요청할 수 있습니다. → "요청 한도 초과. 잠시 후 다시 시도하세요."
  - **404:** 사용자 이름이 틀렸거나 없는 경우 → "GitHub 사용자를 찾을 수 없습니다."
  - **그 밖의 응답 오류 (500 등):** → "서버 응답 오류 (상태 코드)"
  - **인터넷이 끊긴 경우:** 서버에 닿지도 못하면 fetch가 `TypeError`를 던집니다. → "네트워크 연결을 확인하세요."
- **카드 생성 함수 `createProjectCard()`의 입력과 출력**
  - 입력: `fetchRepos()`가 API 응답에서 필요한 값만 골라 만든 객체 하나. 구조분해 할당으로 바로 꺼내 씁니다.
    - `name`: 저장소 이름 (문자열)
    - `url`: 저장소 주소 (문자열)
    - `description`: 설명 (문자열, 없으면 null → "설명이 없습니다."로 표시)
    - `language`: 주 언어 (문자열, 없으면 null → "기타"로 표시)
    - `stars`: 별 개수 (숫자)
    - `updatedAt`: 마지막 수정일 (날짜 문자열 → `toLocaleDateString("ko-KR")`로 한국식 날짜 표시)
  - 출력: `<article class="project-card">…</article>` HTML 문자열
  - 사용: `visibleRepos.map(createProjectCard).join("")`로 카드 여러 개를 한 문자열로 만들어 `innerHTML`에 넣습니다.
- **배열이 변하는 순서 (filter → map)**
  1. `data`: GitHub API가 준 원본 배열 (값이 매우 많음)
  2. `repos`: `map()`으로 필요한 6개 값만 남긴 배열 → `projectState.repos`에 저장
  3. `visibleRepos`: `filter()`로 선택한 언어만 남긴 배열 ("All"이면 `repos` 그대로)
  4. 카드 HTML 문자열: `map(createProjectCard)`로 카드 HTML로 바꾸고 `join("")`으로 하나로 합침 → 화면에 표시
- **보안:** 저장소 설명처럼 외부에서 온 글은 `escapeHTML()`로 `<`, `>` 같은 문자를 바꾼 뒤에 `innerHTML`에 넣었습니다. 설명에 HTML 코드가 들어 있어도 실행되지 않게 하기 위해서입니다.

---

## 8. 상태 → 렌더링 흐름 (과제 핵심)

모든 기능을 **"이벤트가 일어나면 → 상태(변수)를 바꾸고 → render 함수가 상태를 보고 화면을 그린다"** 순서로 만들었습니다. 화면을 여기저기 직접 고치지 않고, 항상 상태만 바꾸고 화면은 render 함수에 맡깁니다.

### 한눈에 보는 흐름도

```
[이벤트]                         [상태 변경]                         [렌더]
버튼 클릭 (다크 모드)       →    theme = "dark"/"light"          →   renderTheme()
                                 + localStorage 저장                  <html data-theme> 변경

페이지 로드 / 다시 시도     →    setProjectState({status})       →   renderProjects()
  └ fetchRepos()                 loading → success/empty/error        스피너 / 카드 / 빈 메시지 / 에러+재시도

필터 버튼 클릭              →    setProjectState({filter})       →   renderProjects()
                                                                      해당 언어 카드만 + 버튼 .active

폼 submit / input           →    formState.errors = {...}        →   renderFormErrors()
                                                                      칸 아래 에러 문구 + 빨간 테두리
```

### 더 단순하게: 3단계

1. **이벤트:** 사용자가 무언가를 함 (클릭, 입력, 제출, 페이지 로드)
2. **상태 변경:** 변수(`theme`, `projectState`, `formState`)만 바꿈
3. **렌더:** render 함수가 상태를 읽고 정해진 영역만 다시 그림

### 상태가 바뀌면 어디가 다시 그려지는지

- `theme`이 바뀌면 → `renderTheme()` → `<html>`의 `data-theme`과 스위치의 `aria-pressed`만 바뀜 (색과 스위치 손잡이 위치는 CSS가 자동 반영)
- `projectState`가 바뀌면 → `renderProjects()` → **Projects 영역(`#project-list`)과 필터 줄(`#filter-bar`)만** 다시 그림
- `formState.errors`가 바뀌면 → `renderFormErrors()` → **각 입력칸 아래 에러 문구와 빨간 테두리만** 바뀜

**예측 가능성:** 화면은 항상 "지금 상태"만 보고 그려집니다. 그래서 같은 상태면 언제나 같은 화면이 나오고, 화면이 이상하면 상태 값 하나만 확인하면 원인을 찾을 수 있습니다. 또 `projectState`는 반드시 `setProjectState()`로만 바꾸게 해서, 상태를 바꾸고 다시 그리는 것을 깜빡하는 실수가 생기지 않습니다.

### 상태 객체 요약

| 상태 | 들어 있는 값 | 바꾸는 이벤트 | 그리는 함수 |
|---|---|---|---|
| `theme` | `"light"` / `"dark"` | 다크 모드 스위치 클릭 | `renderTheme()` |
| `projectState.status` | `loading` / `success` / `error` / `empty` | 페이지 로드, 다시 시도 | `renderProjects()` |
| `projectState.repos` | 정리된 저장소 목록 | API 응답 성공 | `renderProjects()` |
| `projectState.filter` | `"All"` 또는 언어 이름 | 필터 버튼 클릭 | `renderProjects()` |
| `projectState.errorMessage` | 에러 이유 문구 | API 실패 | `renderProjects()` |
| `formState.errors` | 칸별 에러 문구 | 폼 제출, 입력 | `renderFormErrors()` |

### 기능별 자세한 설명

1. **다크 모드**
   - 이벤트: 다크 모드 스위치 클릭
   - 상태: `theme` ("light" ↔ "dark")
   - 렌더: `renderTheme()`이 `<html>`의 `data-theme`과 스위치의 `aria-pressed`를 바꿈 → CSS가 색을 바꾸고 손잡이를 오른쪽으로 옮김
2. **GitHub 프로젝트 목록**
   - 이벤트: 페이지 로드, 다시 시도 버튼 클릭
   - 상태: `projectState.status` ("loading" / "success" / "error" / "empty")
   - 렌더: `renderProjects()`가 상태에 맞는 화면(스피너, 카드, 에러, 빈 메시지)을 그림
   - 상태는 항상 `setProjectState()`로만 바꿉니다. 이 함수가 상태를 바꾼 뒤 자동으로 `renderProjects()`를 부릅니다.
3. **언어 필터 (보너스)**
   - 이벤트: 언어 버튼 클릭
   - 상태: `projectState.filter` ("All", "JavaScript", "Python" …)
   - 렌더: `renderProjects()`가 `filter()`로 그 언어의 저장소만 골라 다시 그리고, 선택한 버튼에 `.active`를 붙임
   - 필터 버튼은 데이터를 받은 뒤에 만들어집니다. 그래서 부모(`#filter-bar`)에 이벤트를 한 번만 걸고, `closest()`로 어떤 버튼이 눌렸는지 찾았습니다(이벤트 위임).
   - **위임을 쓴 이유와 효과:** 필터 버튼은 다시 그릴 때마다 새로 만들어집니다. 버튼마다 이벤트를 걸면 그릴 때마다 다시 걸어야 하지만, 부모에 한 번만 걸어 두면 버튼이 몇 개든, 몇 번 다시 그려지든 그대로 동작합니다. 이벤트 연결이 한 곳뿐이라 코드도 짧고 관리하기 쉽습니다.
4. **문의 폼**
   - 이벤트: 제출(submit), 입력(input)
   - 상태: `formState.errors` (칸마다 에러 문구, 문제없으면 빈 문자열)
   - 렌더: `renderFormErrors()`가 에러 문구와 빨간 테두리를 표시하거나 숨김

---

## 9. 기준값 정리

- **네비게이션 배경 변경:** 스크롤 **60px** 이상 (`NAV_SCROLL_THRESHOLD`)
- **맨 위로 버튼 표시:** 스크롤 **300px** 이상 (`TOP_BUTTON_THRESHOLD`)
- **스크롤 애니메이션 threshold:** **0.2** (섹션이 20% 보이면 시작, `REVEAL_THRESHOLD`)
- **반응형 기준:** **768px** (태블릿), **1024px** (데스크톱, 챕터 2단 시작)
- **챕터 왼쪽 칸 너비:** **220px** (`--chapter-width`)
- **타이핑 속도:** 한 글자에 **100ms** (`TYPING_SPEED`)

숫자들은 main.js 맨 위에 상수로 모아 두었습니다. 값을 바꾸고 싶으면 그곳 한 군데만 고치면 됩니다.

---

## 10. 보너스 과제

- **프로젝트 언어별 필터링:** 저장소 언어 목록을 중복 없이 뽑아(`new Set`) 버튼으로 만들고, 클릭하면 `filter()`로 걸러서 보여 줍니다.
- **타이핑 효과:** Hero 제목의 `data-text` 문장을 `setTimeout`으로 0.1초마다 한 글자씩 보여 주고, 끝나면 커서가 잠시 깜빡이다 사라집니다. 화면 낭독기에는 `aria-label`로 전체 문장을 알려 줍니다.
- **시스템 다크 모드 감지:** 처음 방문할 때 컴퓨터가 다크 모드면 자동으로 다크 테마로 시작합니다(`prefers-color-scheme`). 버튼으로 직접 고른 적이 없다면, 시스템 설정이 바뀔 때도 따라갑니다.

---

## 11. 과제 요구사항 체크리스트

- [x] 폴더 구조: index.html, css/, js/, images/
- [x] 시맨틱 태그: header, nav, main, section, article, footer
- [x] 섹션: Hero, About, Skills, Projects, Contact, Footer
- [x] 앵커 내비게이션, 의미 있는 alt, label for–id 연결
- [x] CSS 변수(:root)와 다크 모드 변수([data-theme="dark"])
- [x] Flexbox 내비게이션, Grid 카드(auto-fit, minmax)
- [x] 모바일 퍼스트, 768px·1024px 브레이크포인트, 모바일 햄버거 메뉴
- [x] 버튼·카드 hover와 transition, 카드 box-shadow
- [x] defer, const/let만 사용, onclick 없이 addEventListener
- [x] querySelector/All, textContent/innerHTML, classList add/remove/toggle
- [x] click, submit, scroll, input 이벤트와 preventDefault
- [x] 햄버거 토글, 부드러운 스크롤, 맨 위로 버튼(300px), 네비 배경 변경(60px)
- [x] 다크 모드 localStorage 저장, Intersection Observer(threshold 0.2)
- [x] 폼 검사(필수값, 이메일 형식, 칸 옆 에러, 성공 메시지)
- [x] 화살표 함수, 템플릿 리터럴, 구조분해 할당, map/filter/forEach
- [x] fetch + async/await, 로딩·성공·에러(재시도)·빈 상태, try/catch, 403 처리
- [x] 상태 → 렌더링 흐름 3개 이상 (4개 구현)
- [x] 인라인 style 없음, 최신 Chrome에서 동작

---

## 12. 스크린샷

### 데스크톱
![데스크톱 화면](screenshots/desktop.png)

### 모바일
![모바일 화면](screenshots/mobile.png)

### 다크 모드
![다크 모드 화면](screenshots/dark.png)

### 브레이크포인트별 화면
- 태블릿 (768px): 햄버거 대신 가로 메뉴

![태블릿 화면](screenshots/tablet.png)

- 데스크톱 (1024px 이상): 섹션이 챕터 2단으로 바뀜 (왼쪽 번호·제목, 오른쪽 내용)

![챕터 2단 화면](screenshots/chapter.png)

### 인터랙션 실행 결과
- 모바일 햄버거 메뉴를 연 상태 (☰ → ✕)

![햄버거 메뉴 열림](screenshots/menu-open.png)

- Python 필터를 누른 상태: Python 저장소만 보이고 버튼이 강조됨. 스크롤해서 알약 메뉴 바에 배경이 생기고 오른쪽 아래 맨 위로 버튼이 나타난 상태도 함께 보임

![필터 적용](screenshots/filter-python.png)

- 폼을 빈 칸과 잘못된 이메일로 제출한 상태: 칸 아래 에러 문구와 빨간 테두리

![폼 에러](screenshots/form-error.png)

### 프로젝트 영역 상태별 화면
- 로딩 (`loading`): 스피너와 "불러오는 중..."

![로딩 상태](screenshots/state-loading.png)

- 성공 (`success`): 저장소 카드 목록과 언어 필터

![성공 상태](screenshots/state-success.png)

- 에러 (`error`, 403 예시): 오류 이유와 다시 시도 버튼

![에러 상태](screenshots/state-error.png)

- 빈 상태 (`empty`): "표시할 프로젝트가 없습니다."

![빈 상태](screenshots/state-empty.png)
