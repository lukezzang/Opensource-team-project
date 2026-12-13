// main.js : 클릭을 처리하고 화면을 바꾸는 파일
//
// 흐름: 지도(#map-view) → 건물 버튼 클릭 → 건물 화면(#building-view)
//       → 층 버튼 클릭 → 공간 화면(#space-view)
//       뒤로가기 버튼 2개로 한 단계씩 돌아감
//
// index.html에서 data.js → render.js → main.js 순서로 불러오므로
// 여기서는 data.js의 buildings, render.js의 함수들을 바로 쓸 수 있음

// 지금 보고 있는 건물 (층 버튼을 눌렀을 때 어느 건물의 층인지 알기 위해 기억해 둠)
let currentBuilding = null;

// 화면 3개의 id
const VIEW_IDS = ["map-view", "building-view", "space-view"];


// ─────────────────────────────────────────────
// 화면 전환: 보여줄 화면만 .hidden을 떼고, 나머지는 .hidden을 붙임
// ─────────────────────────────────────────────
function showView(viewId) {
  VIEW_IDS.forEach(function (id) {
    const view = document.getElementById(id);
    if (id === viewId) {
      view.classList.remove("hidden");
    } else {
      view.classList.add("hidden");
    }
  });

  // 화면이 바뀌면 맨 위부터 보이게 함
  window.scrollTo(0, 0);

  // 지도 화면으로 돌아오면 지도를 다시 건물들이 있는 곳으로 옮김
  // (화면이 숨겨지면 가로 스크롤 위치가 처음(왼쪽 끝)으로 돌아가기 때문)
  if (viewId === "map-view") {
    centerMapOnBuildings();
  }
}


// ─────────────────────────────────────────────
// 휴대폰에서 지도를 건물들이 있는 곳으로 가로 스크롤
//   - 좁은 화면에서는 CSS가 지도를 최소 640px로 두고 옆으로 밀어 보게 함
//   - 그대로 두면 지도 왼쪽 끝부터 보여서 건물 버튼이 화면 밖에 있음
//   - 그래서 건물들의 x 위치 평균(가운데)이 화면 가운데에 오도록 옮겨 줌
//   - 넓은 화면(PC)은 지도가 화면 안에 다 들어오므로 아무것도 안 함
// ─────────────────────────────────────────────
function centerMapOnBuildings() {
  const mapView = document.getElementById("map-view");
  const map = document.getElementById("map");

  // 지도가 화면보다 넓지 않으면(가로 스크롤이 없으면) 옮길 필요 없음
  if (mapView.scrollWidth <= mapView.clientWidth) return;

  // 건물들의 x 위치(%) 평균 구하기
  let sumX = 0;
  buildings.forEach(function (building) {
    sumX += building.x;
  });
  const averageX = sumX / buildings.length;

  // 스크롤 영역 안에서 지도가 시작하는 위치 (#map-view의 왼쪽 여백만큼 떨어져 있음)
  const mapLeft = map.getBoundingClientRect().left
    - mapView.getBoundingClientRect().left
    + mapView.scrollLeft;

  // 건물들의 가운데 지점이 화면 가운데에 오도록 스크롤
  // (끝을 넘어가는 값은 브라우저가 알아서 끝에 맞춰 줌)
  const target = mapLeft + map.offsetWidth * averageX / 100;
  mapView.scrollLeft = target - mapView.clientWidth / 2;
}


// ─────────────────────────────────────────────
// 1) 지도 위 건물 버튼 클릭 → 건물 화면
//    버튼은 render.js가 나중에 만들기 때문에, 버튼들을 감싸는 #map에 한 번만 클릭 처리를 걸어둠
// ─────────────────────────────────────────────
document.getElementById("map").addEventListener("click", function (event) {
  // 누른 곳이 건물 버튼(또는 그 안쪽)인지 확인. 지도 빈 곳을 눌렀으면 아무것도 안 함
  const label = event.target.closest(".building-label");
  if (!label) return;

  // 버튼에 붙여둔 data-id로 data.js에서 건물 찾기
  const building = buildings.find(function (b) {
    return b.id === label.dataset.id;
  });
  if (!building) return;

  currentBuilding = building;
  renderBuilding(building);
  showView("building-view");
});


// ─────────────────────────────────────────────
// 2) 층 버튼 클릭 → 그 층의 공간 카드 화면
// ─────────────────────────────────────────────
document.getElementById("floor-list").addEventListener("click", function (event) {
  const item = event.target.closest(".floor-item");
  if (!item || !currentBuilding) return;

  // data-floor에는 글자("3")로 저장되므로 숫자(3)로 바꿔서 비교
  const floorNumber = Number(item.dataset.floor);
  const floor = currentBuilding.floors.find(function (f) {
    return f.floor === floorNumber;
  });
    if (!floor) return;

  // 공간 화면 제목 바꾸기 (예: "학술정보관 2층")
  document.getElementById("space-heading").textContent =
    currentBuilding.name + " " + floor.floor + "층";

  renderSpaces(floor.spaces);
  showView("space-view");
});


// ─────────────────────────────────────────────
// 3) 뒤로가기 버튼 2개
// ─────────────────────────────────────────────
// 건물 화면 → 지도
document.getElementById("back-to-map").addEventListener("click", function () {
  showView("map-view");
});

// 공간 화면 → 건물 화면 (보던 건물 화면이 그대로 남아 있으므로 다시 그릴 필요 없음)
document.getElementById("back-to-building").addEventListener("click", function () {
  showView("building-view");
});


// ─────────────────────────────────────────────
// 페이지가 열리면 지도 위에 건물 버튼부터 그리고, 휴대폰이면 건물 쪽으로 스크롤
// ─────────────────────────────────────────────
renderMap(buildings);
centerMapOnBuildings();
