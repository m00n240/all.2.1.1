/* =========================================================
   main.js : 페이지의 "동작"만 담당
   (구조는 index.html, 디자인은 css/style.css)
   핵심 흐름: 사용자 이벤트 → 상태 변경 → 화면 업데이트(render)
   ★ var 대신 const / let만 사용
   ★ HTML에 onclick 대신 addEventListener 사용
   ========================================================= */

/* ---------------------------------------------------------
   0. 설정값 (README에도 적어 둔 기준값)
   --------------------------------------------------------- */
const GITHUB_USERNAME = "m00n240";
const NAV_SCROLL_THRESHOLD = 60;     // 이만큼 스크롤하면 네비게이션 배경 변경 (px)
const TOP_BUTTON_THRESHOLD = 300;    // 이만큼 스크롤하면 맨 위로 버튼 표시 (px)
const REVEAL_THRESHOLD = 0.2;        // 섹션이 20% 보이면 애니메이션 시작
const THEME_KEY = "theme";           // 로컬스토리지에 저장할 이름
const TYPING_SPEED = 100;            // 타이핑 효과 속도 (ms)

/* ---------------------------------------------------------
   1. DOM 요소 선택 (querySelector / querySelectorAll)
   --------------------------------------------------------- */
const root = document.documentElement; // <html> 태그
const header = document.querySelector(".header");
const themeToggle = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const anchorLinks = document.querySelectorAll('a[href^="#"]'); // #으로 시작하는 모든 링크
const scrollTopBtn = document.querySelector("#scroll-top");
const revealSections = document.querySelectorAll(".reveal");
const typingTitle = document.querySelector("#typing");
const projectList = document.querySelector("#project-list");
const filterBar = document.querySelector("#filter-bar");
const contactForm = document.querySelector("#contact-form");
const formSuccess = document.querySelector("#form-success");

/* =========================================================
   2. 다크 모드
   이벤트(버튼 클릭) → 상태(theme) 변경 → 화면(data-theme) 변경
   ========================================================= */

// 처음 테마 정하기 (위에서부터 먼저 해당하는 것을 사용)
//   1순위: localStorage에 저장된 값 (사용자가 버튼으로 직접 고른 테마)
//   2순위: 컴퓨터의 다크 모드 설정 (prefers-color-scheme, 보너스)
//   3순위: 둘 다 없으면 "light"
const getInitialTheme = () => {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme) return savedTheme;

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
};

// 상태
let theme = getInitialTheme();

// 화면 그리기: 상태를 보고 화면을 맞춘다
const renderTheme = () => {
  root.setAttribute("data-theme", theme);
  // 스위치 손잡이 위치는 CSS가 [data-theme="dark"]를 보고 옮김 → JS는 상태만 알려 줌
  themeToggle.setAttribute("aria-pressed", theme === "dark");
  themeToggle.setAttribute("aria-label", theme === "dark" ? "라이트모드 전환" : "다크모드 전환");
};

// 이벤트 → 상태 변경 → 저장 → 다시 그리기
themeToggle.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, theme);
  renderTheme();
});

// 보너스: 사용자가 직접 고른 적이 없으면 시스템 설정 변화를 따라감
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
  if (localStorage.getItem(THEME_KEY)) return;
  theme = event.matches ? "dark" : "light";
  renderTheme();
});

renderTheme();

/* =========================================================
   3. 햄버거 메뉴
   ========================================================= */
menuToggle.addEventListener("click", () => {
  // toggle: 없으면 붙이고, 있으면 뗀다. 결과(true/false)를 돌려줌
  const isOpen = navMenu.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// 메뉴를 고르면 메뉴 닫기
const closeMenu = () => {
  navMenu.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", false);
  menuToggle.textContent = "☰";
};

/* =========================================================
   4. 부드러운 스크롤
   ========================================================= */
anchorLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href"); // 예: "#about"
    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault(); // 원래 동작(순간 이동)을 막고
    target.scrollIntoView({ behavior: "smooth" }); // 부드럽게 이동
    closeMenu();
  });
});

/* =========================================================
   5. 스크롤 이벤트: 네비게이션 배경 + 맨 위로 버튼
   ========================================================= */
const handleScroll = () => {
  const { scrollY } = window; // 구조분해 할당: window.scrollY를 꺼냄

  if (scrollY > NAV_SCROLL_THRESHOLD) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  if (scrollY > TOP_BUTTON_THRESHOLD) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
};

window.addEventListener("scroll", handleScroll);
handleScroll(); // 새로고침했을 때 이미 내려가 있는 경우 대비

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =========================================================
   6. 스크롤 애니메이션 (Intersection Observer)
   화면에 20% 들어오면 .visible을 붙여서 나타나게 함
   ========================================================= */
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add("visible");
      observer.unobserve(target); // 한 번 나타나면 더 볼 필요 없음
    });
  },
  { threshold: REVEAL_THRESHOLD }
);

revealSections.forEach((section) => revealObserver.observe(section));

/* =========================================================
   7. 타이핑 효과 (보너스)
   ========================================================= */
const startTyping = () => {
  const text = typingTitle.dataset.text; // data-text 값
  let index = 0;

  typingTitle.setAttribute("aria-label", text); // 화면낭독기는 전체 문장을 읽게
  typingTitle.textContent = "";
  typingTitle.classList.add("typing");

  const typeNext = () => {
    typingTitle.textContent = text.slice(0, index + 1);
    index += 1;

    if (index < text.length) {
      setTimeout(typeNext, TYPING_SPEED);
    } else {
      setTimeout(() => typingTitle.classList.remove("typing"), 1500);
    }
  };

  typeNext();
};

startTyping();

/* =========================================================
   8. 폼 유효성 검사
   이벤트(input/submit) → 상태(errors) 변경 → 에러 메시지 표시/숨김
   ========================================================= */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // 글자@글자.글자

// 상태
const formState = {
  submitted: false, // 한 번이라도 제출을 눌렀는지
  errors: { name: "", email: "", message: "" },
};

// 칸 하나 검사 → 에러 문구 돌려줌 (문제없으면 빈 문자열)
const validateField = (fieldName, value) => {
  const trimmed = value.trim();

  if (fieldName === "name" && !trimmed) return "이름을 입력하세요.";
  if (fieldName === "email") {
    if (!trimmed) return "이메일을 입력하세요.";
    if (!EMAIL_PATTERN.test(trimmed)) return "이메일 형식이 아닙니다.";
  }
  if (fieldName === "message" && !trimmed) return "메시지를 입력하세요.";
  return "";
};

// 화면 그리기: 상태(errors)를 보고 에러 메시지와 빨간 테두리를 맞춘다
const renderFormErrors = () => {
  Object.entries(formState.errors).forEach(([fieldName, error]) => {
    const input = contactForm.querySelector(`#${fieldName}`);
    const errorText = contactForm.querySelector(`#${fieldName}-error`);

    errorText.textContent = error;
    if (error) {
      input.classList.add("invalid");
    } else {
      input.classList.remove("invalid");
    }
  });
};

// 입력할 때마다: 제출을 한 번 누른 뒤부터는 실시간으로 다시 검사
contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    formSuccess.textContent = "";
    if (!formState.submitted) return;

    formState.errors[field.name] = validateField(field.name, field.value);
    renderFormErrors();
  });
});

// 제출할 때
contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // 새로고침(기본 동작) 막기
  formState.submitted = true;

  // 구조분해 할당: form.elements에서 세 칸을 꺼냄
  const { name, email, message } = contactForm.elements;

  formState.errors = {
    name: validateField("name", name.value),
    email: validateField("email", email.value),
    message: validateField("message", message.value),
  };
  renderFormErrors();

  // 에러가 하나라도 있으면 멈추고, 첫 번째 틀린 칸으로 이동
  const firstError = Object.keys(formState.errors).find((key) => formState.errors[key]);
  if (firstError) {
    contactForm.elements[firstError].focus();
    return;
  }

  // 통과: 성공 메시지 + 폼 비우기 + 상태 초기화
  formSuccess.textContent = `${name.value.trim()}님, 메시지 작성이 완료되었습니다. 감사합니다!`;
  contactForm.reset();
  formState.submitted = false;
});

/* =========================================================
   9. GitHub API 연동
   이벤트(페이지 로드/재시도/필터 클릭) → 상태(status, filter) 변경 → Projects 다시 그리기
   ========================================================= */

// 상태
// 프로젝트 영역의 상태 (이 객체 하나만 보고 화면을 그림)
//   status       : 지금 어떤 화면인지 → "loading" | "success" | "error" | "empty"
//   repos        : API에서 받아 정리한 저장소 목록
//   filter       : 선택한 언어 버튼 ("All"이면 전체)
//   errorMessage : 에러 화면에 보여 줄 이유
let projectState = {
  status: "loading",
  repos: [],
  filter: "All",
  errorMessage: "",
};

// 상태를 바꾸면 항상 다시 그린다 (React의 setState와 같은 생각)
const setProjectState = (newState) => {
  projectState = { ...projectState, ...newState };
  renderProjects();
};

// 저장소 설명 같은 외부 글을 innerHTML에 넣기 전에 <, > 같은 문자를 안전하게 바꿈
const escapeHTML = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// 저장소 하나 → 카드 HTML (템플릿 리터럴)
// 입력: fetchRepos()에서 정리한 저장소 객체 하나
//   { name: 저장소 이름(문자열), url: 저장소 주소(문자열), description: 설명(문자열 또는 null),
//     language: 주 언어(문자열 또는 null), stars: 별 개수(숫자), updatedAt: 수정일(ISO 날짜 문자열) }
// 출력: <article class="project-card"> ... </article> 문자열
const createProjectCard = ({ name, url, description, language, stars, updatedAt }) => `
  <article class="project-card">
    <h3 class="project-name">
      <a href="${url}" target="_blank" rel="noopener">${escapeHTML(name)}</a>
    </h3>
    <p class="project-desc">${description ? escapeHTML(description) : "설명이 없습니다."}</p>
    <div class="project-meta">
      <span>💻 ${language ?? "기타"}</span>
      <span>⭐ ${stars}</span>
      <span>🕒 ${new Date(updatedAt).toLocaleDateString("ko-KR")}</span>
    </div>
  </article>
`;

// 필터 버튼 그리기 (보너스)
const renderFilters = () => {
  const { status, repos, filter } = projectState;

  if (status !== "success") {
    filterBar.innerHTML = "";
    return;
  }

  // 저장소 언어 목록 (중복 제거, 비어 있는 언어 제외)
  const languages = ["All", ...new Set(repos.map((repo) => repo.language).filter(Boolean))];

  filterBar.innerHTML = languages
    .map(
      (language) => `
        <button class="filter-btn ${language === filter ? "active" : ""}" data-language="${language}">
          ${language}
        </button>
      `
    )
    .join("");
};

// Projects 영역 그리기: 상태에 따라 다른 화면
const renderProjects = () => {
  const { status, repos, filter, errorMessage } = projectState;

  renderFilters();

  if (status === "loading") {
    projectList.innerHTML = `
      <div class="status-box">
        <div class="spinner"></div>
        <p>불러오는 중...</p>
      </div>
    `;
    return;
  }

  if (status === "error") {
    projectList.innerHTML = `
      <div class="status-box">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <p>${errorMessage}</p>
        <button class="btn btn-primary" id="retry-btn">다시 시도</button>
      </div>
    `;
    // 방금 만든 버튼에 이벤트 연결
    document.querySelector("#retry-btn").addEventListener("click", fetchRepos);
    return;
  }

  // filter: 선택한 언어의 저장소만 남김
  const visibleRepos = filter === "All" ? repos : repos.filter((repo) => repo.language === filter);

  if (status === "empty" || visibleRepos.length === 0) {
    projectList.innerHTML = `
      <div class="status-box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>
    `;
    return;
  }

  // map: 저장소 배열 → 카드 HTML 배열 → join으로 하나의 문자열
  projectList.innerHTML = visibleRepos.map(createProjectCard).join("");
};

// 필터 버튼 클릭 (버튼이 나중에 생기므로 부모에 이벤트를 걸어 둠 = 이벤트 위임)
filterBar.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  setProjectState({ filter: button.dataset.language });
});

// API 호출 (fetch + async/await + try/catch)
const fetchRepos = async () => {
  setProjectState({ status: "loading", errorMessage: "" });

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
    );

    // [오류 종류별 메시지 기준]
    // fetch는 서버가 403, 404로 답해도 에러를 던지지 않으므로 response.ok로 직접 확인한다.
    //   403        : 로그인 없이 쓰는 GitHub API의 요청 한도(시간당 60회)를 넘음
    //   404        : 사용자(GITHUB_USERNAME)를 찾을 수 없음
    //   그 밖의 코드 : 서버 응답 오류 + 상태 코드 표시
    //   TypeError  : 서버에 닿지도 못함(인터넷 끊김 등) → 아래 catch에서 처리
    if (!response.ok) {
      if (response.status === 403) {
        throw new Error("요청 한도 초과. 잠시 후 다시 시도하세요.");
      }
      if (response.status === 404) {
        throw new Error("GitHub 사용자를 찾을 수 없습니다.");
      }
      throw new Error(`서버 응답 오류 (${response.status})`);
    }

    const data = await response.json();

    // 필요한 값만 꺼내서(구조분해 할당) 새 객체로 정리
    const repos = data.map(({ name, html_url, description, language, stargazers_count, updated_at }) => ({
      name,
      url: html_url,
      description,
      language,
      stars: stargazers_count,
      updatedAt: updated_at,
    }));

    setProjectState({
      status: repos.length > 0 ? "success" : "empty",
      repos,
      filter: "All",
    });
  } catch (error) {
    // TypeError = 인터넷이 끊기는 등 요청 자체가 실패한 경우
    setProjectState({
      status: "error",
      errorMessage: error instanceof TypeError ? "네트워크 연결을 확인하세요." : error.message,
    });
  }
};

fetchRepos();
