// render.js : data.js의 내용을 화면에 "그리는" 함수만 모아둔 파일
//
// - 여기서는 화면 내용만 채우고, 클릭했을 때 무엇을 할지는 main.js가 정함
// - 어떤 버튼을 눌렀는지 main.js가 알 수 있도록, 버튼마다 data-id / data-floor 표시를 붙여둠
// - 이름(id, class)은 docs/naming.md 약속을 그대로 사용

// 아직 비어 있는 값 대신 보여줄 글자
const EMPTY_TEXT = "정보 준비 중";


// ─────────────────────────────────────────────
// 1) 메인 화면: 지도 위에 건물 버튼(.building-label) 만들기
// ─────────────────────────────────────────────
function renderMap(buildings) {
  const map = document.getElementById("map");

  // 혹시 다시 그릴 때 버튼이 두 번 생기지 않도록, 기존 버튼을 먼저 지움
  map.querySelectorAll(".building-label").forEach(function (oldButton) {
    oldButton.remove();
  });

  buildings.forEach(function (building) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "building-label";
    button.textContent = building.name;
    button.dataset.id = building.id;        // main.js가 어떤 건물인지 알아보는 표시

    // data.js의 x, y(%)를 지도 왼쪽 위 기준 위치로 사용
    button.style.left = building.x + "%";
    button.style.top = building.y + "%";

    map.appendChild(button);
  });
}


// ─────────────────────────────────────────────
// 2) 건물 화면: 건물 이름, 외관 사진, 층 버튼(.floor-item) 채우기
// ─────────────────────────────────────────────
function renderBuilding(building) {
  document.getElementById("building-name").textContent = building.name;

  const photo = document.getElementById("building-photo");
  photo.src = building.photo;
  photo.alt = building.name + " 외관 사진";

  const floorList = document.getElementById("floor-list");
  floorList.innerHTML = "";               // 이전에 보던 건물의 층 버튼 지우기

  building.floors.forEach(function (floor) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "floor-item";
    button.textContent = floor.floor + "층 (공간 " + floor.spaces.length + "곳)";
    button.dataset.floor = floor.floor;     // main.js가 몇 층인지 알아보는 표시

    floorList.appendChild(button);
  });
}


// ─────────────────────────────────────────────
// 3) 공간 화면: 그 층의 공간마다 카드(.space-card) 만들기
//    카드 모양은 docs/naming.md의 "공간 카드 안쪽"과 같음
// ─────────────────────────────────────────────
function renderSpaces(spaces) {
  const spaceList = document.getElementById("space-list");
  spaceList.innerHTML = "";               // 이전에 보던 층의 카드 지우기

  spaces.forEach(function (space) {
    const card = document.createElement("article");
    card.className = "space-card";

    // 공간 사진
    const photo = document.createElement("img");
    photo.className = "space-photo";
    photo.src = space.photo;
    photo.alt = space.title + " 사진";
    photo.loading = "lazy";               // 화면에 보일 때 사진을 불러와서 첫 화면이 빨라짐
    card.appendChild(photo);

    // 공간 이름
    const title = document.createElement("h3");
    title.className = "space-title";
    title.textContent = space.title;
    card.appendChild(title);

    // 좌석 수 (비어 있으면 "정보 준비 중")
    const seats = document.createElement("p");
    seats.className = "space-seats";
    seats.textContent = space.seats ? "좌석 " + space.seats + "석" : "좌석 " + EMPTY_TEXT;
    card.appendChild(seats);

    // 조용한 정도
    const quiet = document.createElement("p");
    quiet.className = "space-quiet";
    quiet.textContent = space.quiet;
    card.appendChild(quiet);

    // 설명 (비어 있으면 "정보 준비 중")
    const desc = document.createElement("p");
    desc.className = "space-desc";
    desc.textContent = space.description || "설명 " + EMPTY_TEXT;
    card.appendChild(desc);

    spaceList.appendChild(card);
  });
}
