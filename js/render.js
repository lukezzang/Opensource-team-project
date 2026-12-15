// render.js : data.js의 내용을 화면에 "그리는" 함수만 모아둔 파일 (리디자인 실험 버전)
//
// - 여기서는 화면 내용만 채우고, 클릭했을 때 무엇을 할지는 main.js가 정함
// - 어떤 버튼을 눌렀는지 main.js가 알 수 있도록, 버튼마다 data-id / data-floor 표시를 붙여둠
// - 이름(id, class)은 docs/naming.md 약속(.building-label, .floor-item, .space-card ...)을 최대한 그대로 사용


// ─────────────────────────────────────────────
// 0) 준비: 자주 쓰는 값과 작은 도우미 함수
// ─────────────────────────────────────────────

// 조용한 정도 4단계 (data.js의 quiet 글자와 똑같이). level = 막대를 몇 칸 채울지
const QUIET_LEVELS = [
  { name: "매우 조용함", level: 4 },
  { name: "조용함", level: 3 },
  { name: "보통", level: 2 },
  { name: "시끄러움", level: 1 }
];

function quietLevel(name) {
  const found = QUIET_LEVELS.find(function (q) {
    return q.name === name;
  });
  return found ? found.level : 0;
}

// 모든 공간을 한 줄로 펼친 목록. 공간마다 어느 건물·몇 층인지도 같이 붙여 둠
// id는 사진 주소로 함 (공간마다 사진이 하나씩 달라서 겹치지 않음)
const allSpaces = [];
buildings.forEach(function (building) {
  building.floors.forEach(function (floor) {
    floor.spaces.forEach(function (space) {
      allSpaces.push({
        id: space.photo,
        title: space.title,
        quiet: space.quiet,
        description: space.description,
        photo: space.photo,
        building: building,
        floor: floor.floor
      });
    });
  });
});

// 건물 하나에 공간이 몇 곳인지
function countSpaces(building) {
  let total = 0;
  building.floors.forEach(function (floor) {
    total += floor.spaces.length;
  });
  return total;
}

// 태그 만들기 도우미: el("p", "muted", "글자")
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// index.html 맨 위 아이콘 모음에서 아이콘 하나 꺼내기: icon("arrow")
function icon(name) {
  const SVG_NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(SVG_NS, "use");
  use.setAttribute("href", "#i-" + name);
  svg.appendChild(use);
  return svg;
}

// 동그라미 화살표
function arrowDot() {
  const dot = el("span", "arrow-dot");
  dot.appendChild(icon("arrow"));
  return dot;
}

// 조용한 정도 색 동그라미 (색은 CSS가 data-level을 보고 정함)
function quietSwatch(level) {
  const swatch = el("span", "q-swatch");
  swatch.dataset.level = level;
  swatch.setAttribute("aria-hidden", "true");
  return swatch;
}

// 조용한 정도 막대 4칸
function quietMeter(level) {
  const meter = el("span", "meter");
  meter.dataset.level = level;
  meter.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 4; i++) {
    meter.appendChild(document.createElement("i"));
  }
  return meter;
}


// ─────────────────────────────────────────────
// 1) 숫자 채우기 (건물 수, 층 수, 공간 수, 조용한 공간 수)
//    HTML의 data-stat="..." 자리에 숫자를 넣음
// ─────────────────────────────────────────────
function renderStats() {
  let floorTotal = 0;
  buildings.forEach(function (building) {
    floorTotal += building.floors.length;
  });

  const quietTotal = allSpaces.filter(function (space) {
    return quietLevel(space.quiet) >= 3;    // 매우 조용함 + 조용함
  }).length;

  const numbers = {
    buildings: buildings.length,
    floors: floorTotal,
    spaces: allSpaces.length,
    quiet: quietTotal
  };

  document.querySelectorAll("[data-stat]").forEach(function (node) {
    node.textContent = numbers[node.dataset.stat];
  });
}


// ─────────────────────────────────────────────
// 2) 건물 카드 (.building-card) — 큰 세로 사진 카드
// ─────────────────────────────────────────────
function renderBuildingCards() {
  const box = document.getElementById("building-cards");
  box.innerHTML = "";

  buildings.forEach(function (building) {
    const card = el("button", "building-card");
    card.type = "button";
    card.dataset.id = building.id;
    card.setAttribute("aria-pressed", "false");
    card.setAttribute("aria-label", building.name + " 층과 공간 보기");

    const photo = el("img");
    photo.src = building.photo;
    photo.alt = "";
    photo.loading = "lazy";
    card.appendChild(photo);

    card.appendChild(el("span", "card-badge", building.floors.length + "개 층"));

    const overlay = el("span", "card-overlay");
    const avatar = el("img", "card-avatar");
    avatar.src = building.floors[0].spaces[0].photo;   // 그 건물 첫 번째 공간 사진
    avatar.alt = "";
    avatar.loading = "lazy";
    overlay.appendChild(avatar);

    const text = el("span", "card-text");
    text.appendChild(el("strong", "", building.name));
    text.appendChild(el("span", "", "공부 공간 " + countSpaces(building) + "곳"));
    overlay.appendChild(text);
    overlay.appendChild(arrowDot());

    card.appendChild(overlay);
    box.appendChild(card);
  });
}


// ─────────────────────────────────────────────
// 3) 지도 옆 건물 목록 (.building-row)
// ─────────────────────────────────────────────
function renderBuildingList() {
  const list = document.getElementById("building-list");
  list.innerHTML = "";

  buildings.forEach(function (building) {
    const item = el("li");
    const row = el("button", "building-row");
    row.type = "button";
    row.dataset.id = building.id;
    row.setAttribute("aria-pressed", "false");

    const thumb = el("img");
    thumb.src = building.photo;
    thumb.alt = "";
    thumb.loading = "lazy";
    row.appendChild(thumb);

    const text = el("span", "row-text");
    text.appendChild(el("strong", "", building.name));
    text.appendChild(el("span", "", building.floors.length + "개 층 · 공간 " + countSpaces(building) + "곳"));
    row.appendChild(text);
    row.appendChild(arrowDot());

    item.appendChild(row);
    list.appendChild(item);
  });
}


// ─────────────────────────────────────────────
// 4) 지도 위 건물 핀 (.building-label)
//    data.js의 x, y(%)는 원본 지도 기준 → 지도 그림 위에 그대로 올림
//    (CSS가 지도 그림을 크게 확대해서 건물이 모인 부분만 보여줌)
// ─────────────────────────────────────────────
function renderMap() {
  const map = document.getElementById("map");

  // 혹시 다시 그릴 때 핀이 두 번 생기지 않도록, 기존 핀을 먼저 지움
  map.querySelectorAll(".building-label").forEach(function (oldPin) {
    oldPin.remove();
  });

  buildings.forEach(function (building) {
    const pin = el("button", "building-label", building.name);
    pin.type = "button";
    pin.dataset.id = building.id;
    pin.setAttribute("aria-pressed", "false");
    pin.style.left = building.x + "%";
    pin.style.top = building.y + "%";
    map.appendChild(pin);
  });
}


// ─────────────────────────────────────────────
// 5) 건물을 골랐을 때: 이름, 외관 사진, 정보, 조용한 정도 그래프, 층 버튼
// ─────────────────────────────────────────────
function renderBuilding(building) {
  document.getElementById("building-name").textContent = building.name;

  // 사진이 바뀔 때마다 나타나는 효과를 다시 보이도록 img를 새로 만듦
  const oldPhoto = document.getElementById("building-photo");
  const photo = el("img");
  photo.id = "building-photo";
  photo.src = building.photo;
  photo.alt = building.name + " 외관 사진";
  oldPhoto.replaceWith(photo);

  // 정보 줄: 층 수, 공간 수
  const meta = document.getElementById("building-meta");
  meta.innerHTML = "";
  const floorsInfo = el("span");
  floorsInfo.appendChild(icon("layers"));
  floorsInfo.appendChild(document.createTextNode(building.floors.length + "개 층"));
  const spacesInfo = el("span");
  spacesInfo.appendChild(icon("pin"));
  spacesInfo.appendChild(document.createTextNode("공부 공간 " + countSpaces(building) + "곳"));
  meta.appendChild(floorsInfo);
  meta.appendChild(spacesInfo);

  renderQuietBars(building);

  // 층 버튼 (.floor-item)
  const floorList = document.getElementById("floor-list");
  floorList.innerHTML = "";               // 이전에 보던 건물의 층 버튼 지우기

  building.floors.forEach(function (floor) {
    const button = el("button", "floor-item");
    button.type = "button";
    button.dataset.floor = floor.floor;     // main.js가 몇 층인지 알아보는 표시
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", floor.floor + "층, 공간 " + floor.spaces.length + "곳");
    button.appendChild(document.createTextNode(floor.floor + "층"));
    button.appendChild(el("span", "floor-count", String(floor.spaces.length)));
    floorList.appendChild(button);
  });
}

// 이 건물 공간들의 조용한 정도 분포 (점 하나 = 공간 하나)
function renderQuietBars(building) {
  const box = document.getElementById("building-quiet");
  box.innerHTML = "";

  const spaces = allSpaces.filter(function (space) {
    return space.building === building;
  });

  QUIET_LEVELS.forEach(function (q) {
    const count = spaces.filter(function (space) {
      return space.quiet === q.name;
    }).length;

    const row = el("div", "quiet-row");
    row.dataset.level = q.level;           // 점 색깔을 정하는 표시 (CSS)
    const label = el("span", "label");
    label.appendChild(quietMeter(q.level));
    label.appendChild(document.createTextNode(q.name));
    row.appendChild(label);

    const dots = el("span", "quiet-dots");
    if (count === 0) {
      dots.appendChild(el("i", "empty-dot"));
    }
    for (let i = 0; i < count; i++) {
      const dot = el("i");
      dot.style.setProperty("--d", i);
      dots.appendChild(dot);
    }
    row.appendChild(dots);
    row.appendChild(el("span", "num", String(count)));
    box.appendChild(row);
  });
}


// ─────────────────────────────────────────────
// 6) 공간 카드 (.space-card) 하나 만들기
//    options.showBuilding : 카드에 건물 이름까지 쓸지 (전체 공간 목록에서 사용)
//    options.isFavorite   : 찜한 공간인지
//    options.index        : 순서대로 나타나는 효과에 쓰는 번호
// ─────────────────────────────────────────────
function createSpaceCard(space, options) {
  const card = el("article", "space-card");
  card.style.setProperty("--i", Math.min(options.index, 12));

  // 사진 + 찜 버튼 (+ 이 층 보기 버튼)
  const media = el("div", "space-media");

  const photo = el("img", "space-photo");
  photo.src = space.photo;
  photo.alt = space.building.name + " " + space.floor + "층 " + space.title + " 사진 (누르면 크게 보기)";
  photo.loading = "lazy";
  photo.decoding = "async";
  media.appendChild(photo);

  const fav = el("button", "fav-btn");
  fav.type = "button";
  fav.dataset.fav = space.id;
  fav.setAttribute("aria-pressed", options.isFavorite ? "true" : "false");
  fav.setAttribute("aria-label", space.title + " 찜하기");
  fav.appendChild(icon("heart"));
  media.appendChild(fav);

  if (options.showBuilding) {
    const goto = el("button", "chip chip-glass space-goto");
    goto.type = "button";
    goto.dataset.building = space.building.id;
    goto.dataset.floor = space.floor;
    goto.appendChild(document.createTextNode(space.building.name + " " + space.floor + "층 보기"));
    goto.appendChild(icon("arrow"));
    media.appendChild(goto);
  }
  card.appendChild(media);

  // 아래 정보: 건물 동그라미 사진, 이름, 위치, 조용한 정도
  const info = el("div", "space-info");

  const avatar = el("img", "space-avatar");
  avatar.src = space.building.photo;
  avatar.alt = "";
  avatar.loading = "lazy";
  info.appendChild(avatar);

  const text = el("div", "space-text");
  // 제목 단계: 전체 공간 목록(h2 아래)은 h3, 층별 목록(h3 아래)은 h4
  text.appendChild(el(options.showBuilding ? "h3" : "h4", "space-title", space.title));
  const where = options.showBuilding
    ? space.building.name + " · " + space.floor + "층"
    : space.floor + "층";
  text.appendChild(el("p", "space-meta", where));
  info.appendChild(text);

  const level = quietLevel(space.quiet);
  const quiet = el("span", "space-quiet");
  quiet.dataset.level = level;
  quiet.appendChild(quietMeter(level));
  quiet.appendChild(document.createTextNode(space.quiet));
  info.appendChild(quiet);

  card.appendChild(info);

  // 설명: data.js에 설명이 있을 때만 표시
  if (space.description) {
    card.appendChild(el("p", "space-desc", space.description));
  }

  return card;
}


// ─────────────────────────────────────────────
// 7) 공간 카드 여러 개를 상자 안에 그리기 + 사진 확대 연결
// ─────────────────────────────────────────────

// 사진 확대 기능 (오픈소스 medium-zoom). 한 번만 만들어 두고 계속 씀
// 라이브러리를 못 불러온 경우(인터넷 문제 등)에도 사이트는 그대로 동작하도록 확인
const zoom = typeof mediumZoom === "function"
  ? mediumZoom({ margin: 24 })
  : null;

function renderSpaces(boxId, spaces, options) {
  const box = document.getElementById(boxId);

  // 이 상자에 있던 사진들은 확대 대상에서 빼고 지움
  if (zoom) zoom.detach(box.querySelectorAll(".space-photo"));
  box.innerHTML = "";

  spaces.forEach(function (space, index) {
    const card = createSpaceCard(space, {
      showBuilding: options.showBuilding,
      isFavorite: options.favorites.has(space.id),
      index: index
    });
    box.appendChild(card);
  });

  // 새로 그린 사진들을 누르면 크게 보이게
  if (zoom) zoom.attach(box.querySelectorAll(".space-photo"));
}


// ─────────────────────────────────────────────
// 8) 필터 칩 (건물, 조용한 정도) + 남색 배너의 조용한 정도 버튼
// ─────────────────────────────────────────────
function renderFilterChips() {
  // 건물 칩
  const buildingBox = document.getElementById("building-filter");
  buildingBox.innerHTML = "";
  buildingBox.appendChild(makeFilterChip("전체", "all"));
  buildings.forEach(function (building) {
    buildingBox.appendChild(makeFilterChip(building.name, building.id));
  });

  // 조용한 정도 칩
  const quietBox = document.getElementById("quiet-filter");
  quietBox.innerHTML = "";
  quietBox.appendChild(makeFilterChip("전체", "all"));
  QUIET_LEVELS.forEach(function (q) {
    const chip = makeFilterChip(q.name, q.name);
    chip.prepend(quietSwatch(q.level));
    quietBox.appendChild(chip);
  });

  // 남색 배너 버튼: 조용한 정도 + 그 정도인 공간 수
  const shortcutBox = document.getElementById("quiet-shortcuts");
  shortcutBox.innerHTML = "";
  QUIET_LEVELS.forEach(function (q) {
    const count = allSpaces.filter(function (space) {
      return space.quiet === q.name;
    }).length;

    const chip = el("button", "chip");
    chip.type = "button";
    chip.dataset.value = q.name;
    chip.dataset.level = q.level;          // 버튼 색을 정하는 표시 (CSS)
    chip.appendChild(quietMeter(q.level));
    chip.appendChild(document.createTextNode(q.name));
    chip.appendChild(el("span", "chip-num", count + "곳"));
    shortcutBox.appendChild(chip);
  });
}

function makeFilterChip(label, value) {
  const chip = el("button", "chip", label);
  chip.type = "button";
  chip.dataset.value = value;
  chip.setAttribute("aria-pressed", value === "all" ? "true" : "false");
  return chip;
}
