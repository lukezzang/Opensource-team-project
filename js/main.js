// main.js : 클릭을 처리하고 화면을 바꾸는 파일 (리디자인 실험 버전)
//
// 흐름: 건물 카드 / 지도 핀 / 건물 목록 중 하나 클릭 → 아래 익스플로러에 그 건물이 열림
//       → 층 버튼 클릭 → 그 층의 공간 카드
//       전체 공간 목록은 검색어·건물·조용한 정도·찜으로 거를 수 있음
//
// index.html에서 data.js → render.js → main.js 순서로 불러오므로
// 여기서는 data.js의 buildings, render.js의 함수와 allSpaces를 바로 쓸 수 있음


// ─────────────────────────────────────────────
// 0) 지금 상태를 기억해 두는 곳
// ─────────────────────────────────────────────
let currentBuilding = null;     // 지금 열려 있는 건물
let currentFloor = null;        // 지금 보고 있는 층 번호

const filters = {
  search: "",                   // 검색어
  building: "all",              // 건물 id 또는 "all"
  quiet: "all",                 // 조용한 정도 글자 또는 "all"
  favoritesOnly: false          // 찜한 공간만 보기
};


// ─────────────────────────────────────────────
// 1) 찜(하트) 목록: 브라우저에 저장해서 새로고침해도 남게 함
//    (개인정보 보호 모드 등에서 저장이 막혀 있어도 사이트는 그대로 동작하도록 try 사용)
// ─────────────────────────────────────────────
const FAVORITES_KEY = "ericaStudy.favorites";
const favorites = loadFavorites();

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch (error) {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(favorites)));
  } catch (error) {
    // 저장이 안 되는 환경이면 이번 방문 동안만 기억함
  }
}

function toggleFavorite(id, button) {
  if (favorites.has(id)) {
    favorites.delete(id);
  } else {
    favorites.add(id);
  }
  saveFavorites();

  // 같은 공간 카드가 위(층 목록)와 아래(전체 목록)에 둘 다 있을 수 있으므로 모두 바꿈
  document.querySelectorAll(".fav-btn").forEach(function (other) {
    if (other.dataset.fav === id) {
      other.setAttribute("aria-pressed", favorites.has(id) ? "true" : "false");
    }
  });

  // 하트가 톡 튀는 효과
  button.classList.remove("is-popping");
  void button.offsetWidth;                // 효과를 처음부터 다시 시작하게 하는 요령
  button.classList.add("is-popping");

  updateFavoriteCount();
  if (filters.favoritesOnly) applyFilters();
}

function updateFavoriteCount() {
  document.getElementById("fav-count").textContent = favorites.size;
}


// ─────────────────────────────────────────────
// 2) 건물 열기 → 층 고르기
// ─────────────────────────────────────────────
function findBuilding(id) {
  return buildings.find(function (b) {
    return b.id === id;
  });
}

// options.floor : 바로 열 층 (없으면 첫 번째 층)
// options.scroll: 익스플로러 위치로 스크롤할지
function openBuilding(id, options) {
  const building = findBuilding(id);
  if (!building) return;
  options = options || {};

  currentBuilding = building;
  renderBuilding(building);

  document.getElementById("explorer-empty").classList.add("hidden");
  const view = document.getElementById("building-view");
  view.classList.remove("hidden");
  // 나타나는 효과를 매번 다시 보이게
  view.style.animation = "none";
  void view.offsetWidth;
  view.style.animation = "";

  // 고른 건물을 카드·목록·지도 핀에 모두 표시
  document.querySelectorAll(".building-card, .building-row, .building-label").forEach(function (node) {
    node.setAttribute("aria-pressed", node.dataset.id === id ? "true" : "false");
  });

  const hasFloor = building.floors.some(function (f) {
    return f.floor === options.floor;
  });
  selectFloor(hasFloor ? options.floor : building.floors[0].floor);

  if (options.scroll) {
    document.getElementById("building-view").scrollIntoView({ behavior: smoothOrAuto(), block: "start" });
  }
}

function selectFloor(floorNumber) {
  if (!currentBuilding) return;
  const floor = currentBuilding.floors.find(function (f) {
    return f.floor === floorNumber;
  });
  if (!floor) return;
  currentFloor = floorNumber;

  // 층 버튼 중 고른 것만 표시
  document.querySelectorAll("#floor-list .floor-item").forEach(function (button) {
    button.setAttribute("aria-pressed", Number(button.dataset.floor) === floorNumber ? "true" : "false");
  });

  // 공간 화면 제목 바꾸기 (예: "학술정보관 2층")
  document.getElementById("space-heading").textContent =
    currentBuilding.name + " " + floor.floor + "층";
  document.getElementById("space-count").textContent = "공간 " + floor.spaces.length + "곳";

  const spaces = allSpaces.filter(function (space) {
    return space.building === currentBuilding && space.floor === floorNumber;
  });
  renderSpaces("space-list", spaces, { showBuilding: false, favorites: favorites });

  updateAddress();
}

// 주소창에 ?building=library&floor=2 를 남겨서, 링크를 공유하면 같은 화면이 열리게 함
function updateAddress() {
  if (!currentBuilding) return;
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("building", currentBuilding.id);
    url.searchParams.set("floor", currentFloor);
    url.hash = "";
    history.replaceState(null, "", url);
  } catch (error) {
    // 파일로 바로 열었을 때 등 주소를 바꿀 수 없는 환경이면 그냥 넘어감
  }
}

function smoothOrAuto() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}


// ─────────────────────────────────────────────
// 3) 전체 공간: 검색·필터 적용
// ─────────────────────────────────────────────
function applyFilters() {
  const keyword = filters.search.trim().toLowerCase();

  const result = allSpaces.filter(function (space) {
    if (filters.building !== "all" && space.building.id !== filters.building) return false;
    if (filters.quiet !== "all" && space.quiet !== filters.quiet) return false;
    if (filters.favoritesOnly && !favorites.has(space.id)) return false;
    if (keyword) {
      // 공간 이름 + 건물 이름 + 층으로 검색 (예: "열람실", "학술", "4층")
      const haystack = (space.title + " " + space.building.name + " " + space.floor + "층").toLowerCase();
      if (haystack.indexOf(keyword) === -1) return false;
    }
    return true;
  });

  renderSpaces("all-spaces", result, { showBuilding: true, favorites: favorites });

  const count = document.getElementById("result-count");
  count.innerHTML = "";
  count.appendChild(document.createTextNode("전체 " + allSpaces.length + "곳 중 "));
  count.appendChild(el("strong", "", result.length + "곳"));

  document.getElementById("no-result").classList.toggle("hidden", result.length > 0);

  // 칩 눌림 상태 맞추기
  markPressed("building-filter", filters.building);
  markPressed("quiet-filter", filters.quiet);
  document.getElementById("fav-toggle").setAttribute("aria-pressed", filters.favoritesOnly ? "true" : "false");
}

function markPressed(boxId, value) {
  document.querySelectorAll("#" + boxId + " .chip").forEach(function (chip) {
    chip.setAttribute("aria-pressed", chip.dataset.value === value ? "true" : "false");
  });
}

function resetFilters() {
  filters.search = "";
  filters.building = "all";
  filters.quiet = "all";
  filters.favoritesOnly = false;
  document.getElementById("space-search").value = "";
  applyFilters();
}


// ─────────────────────────────────────────────
// 4) 클릭 연결
//    카드·버튼은 render.js가 나중에 만들기 때문에, 감싸는 상자에 한 번만 클릭 처리를 걸어둠
// ─────────────────────────────────────────────

// 건물 고르기: 건물 카드, 지도 옆 목록, 지도 핀 (세 군데 모두 같은 동작)
["building-cards", "building-list", "map"].forEach(function (boxId) {
  document.getElementById(boxId).addEventListener("click", function (event) {
    const target = event.target.closest("[data-id]");
    if (!target) return;
    openBuilding(target.dataset.id, { scroll: true });
  });
});

// 층 버튼
document.getElementById("floor-list").addEventListener("click", function (event) {
  const item = event.target.closest(".floor-item");
  if (!item) return;
  // data-floor에는 글자("3")로 저장되므로 숫자(3)로 바꿔서 비교
  selectFloor(Number(item.dataset.floor));
});

// ← 지도로
document.getElementById("back-to-map").addEventListener("click", function () {
  document.getElementById("campus-map").scrollIntoView({ behavior: smoothOrAuto(), block: "start" });
});

// 공간 카드 안 버튼들: 찜(하트), "○○ ○층 보기"
document.addEventListener("click", function (event) {
  const fav = event.target.closest(".fav-btn");
  if (fav) {
    toggleFavorite(fav.dataset.fav, fav);
    return;
  }

  const goto = event.target.closest(".space-goto");
  if (goto) {
    openBuilding(goto.dataset.building, { floor: Number(goto.dataset.floor), scroll: true });
  }
});

// 필터: 건물 칩, 조용한 정도 칩
document.getElementById("building-filter").addEventListener("click", function (event) {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  filters.building = chip.dataset.value;
  applyFilters();
});

document.getElementById("quiet-filter").addEventListener("click", function (event) {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  filters.quiet = chip.dataset.value;
  applyFilters();
});

// 검은 배너의 조용한 정도 버튼 → 전체 공간을 그 조건으로 거르고 그곳으로 이동
document.getElementById("quiet-shortcuts").addEventListener("click", function (event) {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  filters.quiet = chip.dataset.value;
  applyFilters();
  document.getElementById("spaces").scrollIntoView({ behavior: smoothOrAuto(), block: "start" });
});

// 찜한 공간만
document.getElementById("fav-toggle").addEventListener("click", function () {
  filters.favoritesOnly = !filters.favoritesOnly;
  applyFilters();
});

// 초기화
document.getElementById("filter-reset").addEventListener("click", resetFilters);

// 검색: 글자를 칠 때마다 바로 거름
document.getElementById("space-search").addEventListener("input", function (event) {
  filters.search = event.target.value;
  applyFilters();
});

// 상단 돋보기 → 전체 공간의 검색칸으로 이동
document.getElementById("nav-search").addEventListener("click", function () {
  document.getElementById("spaces").scrollIntoView({ behavior: smoothOrAuto(), block: "start" });
  // 스크롤이 끝날 즈음 검색칸에 커서를 둠 (휴대폰 키보드가 스크롤을 방해하지 않도록 조금 기다림)
  setTimeout(function () {
    document.getElementById("space-search").focus({ preventScroll: true });
  }, 450);
});


// ─────────────────────────────────────────────
// 5) 꾸밈 효과
// ─────────────────────────────────────────────

// 스크롤하면 상단 메뉴 아래에 얇은 선과 그림자
const header = document.getElementById("site-header");
function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// .reveal 부분이 화면에 들어오면 나타나게 함
function setupReveal() {
  const targets = document.querySelectorAll(".reveal");

  // 오래된 브라우저면 그냥 다 보이게
  if (!("IntersectionObserver" in window)) {
    targets.forEach(function (node) {
      node.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);     // 한 번 나타나면 더 볼 필요 없음
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  targets.forEach(function (node) {
    observer.observe(node);
  });
}


// ─────────────────────────────────────────────
// 6) 페이지가 열리면 그리기 시작
// ─────────────────────────────────────────────
renderStats();
renderBuildingCards();
renderBuildingList();
renderMap();
renderFilterChips();
updateFavoriteCount();
applyFilters();
setupReveal();

// 주소에 ?building=...&floor=... 가 있으면 그 건물·층을 바로 열어 줌 (공유한 링크로 들어온 경우)
(function openFromAddress() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("building");
  if (id && findBuilding(id)) {
    openBuilding(id, { floor: Number(params.get("floor")), scroll: true });
  }
})();
