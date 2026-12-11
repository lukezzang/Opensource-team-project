// data.js : 사이트에 보여줄 정보를 모아둔 파일 (화면 그리기·클릭 처리는 하지 않음)
//
// 묶는 순서: 건물 → 그 안에 층(floors) → 그 안에 공간(spaces)
// 내용 출처: docs/naming.md 의 건물·공간·사진 경로 표 + 팀원들이 단톡방에 보낸 정보
// (팀 결정: 좌석 수(seats)는 넣지 않고 조용한 정도(quiet)로 대신함)
//
// [값 쓰는 규칙]
// - 글자는 따옴표 "" 안에, 숫자(층, x, y)는 따옴표 없이
// - quiet(조용한 정도)는 "매우 조용함" / "조용함" / "보통" / "시끄러움" 중 하나만
// - x, y : 지도 위 건물 버튼 위치 (지도 왼쪽 위 기준, 단위 %)
// - description(설명)은 없으면 "" 로 비워두기 → 화면에서 설명 줄이 아예 안 나옴

const buildings = [
  // ───────────── 융합교육관 ─────────────
  {
    id: "convergence",
    name: "융합교육관",
    photo: "images/convergence/outside.jpg",
    x: 67,
    y: 55,
    floors: [
      {
        floor: 1,
        spaces: [
          { title: "오픈스페이스 1", quiet: "조용함", description: "", photo: "images/convergence/1-1.jpg" },
          { title: "더베이크 카페", quiet: "시끄러움", description: "", photo: "images/convergence/1-2.jpg" },
          { title: "파라솔테이블", quiet: "시끄러움", description: "", photo: "images/convergence/1-3.jpg" },
          { title: "오픈스페이스 2", quiet: "조용함", description: "", photo: "images/convergence/1-4.jpg" }
        ]
      },
      {
        floor: 2,
        spaces: [
          { title: "오픈스페이스 1", quiet: "조용함", description: "", photo: "images/convergence/2-1.jpg" },
          { title: "오픈스페이스 2", quiet: "보통", description: "", photo: "images/convergence/2-2.jpg" },
          { title: "오픈스페이스 3", quiet: "보통", description: "", photo: "images/convergence/2-3.jpg" }
        ]
      },
      {
        floor: 3,
        spaces: [
          { title: "스터디룸1", quiet: "조용함", description: "", photo: "images/convergence/3-1.jpg" },
          { title: "휴게공간", quiet: "시끄러움", description: "", photo: "images/convergence/3-2.jpg" }
        ]
      },
      {
        floor: 4,
        spaces: [
          { title: "오픈스페이스 1", quiet: "보통", description: "", photo: "images/convergence/4.jpg" }
        ]
      },
      {
        floor: 5,
        spaces: [
          { title: "오픈스페이스 1", quiet: "조용함", description: "", photo: "images/convergence/5-1.jpg" },
          { title: "오픈스페이스 2", quiet: "보통", description: "", photo: "images/convergence/5-2.jpg" }
        ]
      }
    ]
  },

  // ───────────── 학술정보관 ─────────────
  {
    id: "library",
    name: "학술정보관",
    photo: "images/library/outside.jpg",
    x: 55,
    y: 46,
    floors: [
      {
        floor: 1,
        spaces: [
          { title: "로비·멀티스페이스", quiet: "보통", description: "", photo: "images/library/1.jpg" }
        ]
      },
      {
        floor: 2,
        spaces: [
          { title: "제1열람실", quiet: "조용함", description: "", photo: "images/library/2-1.jpg" },
          { title: "라운지", quiet: "보통", description: "제1열람실과 휴게실 사이 공간", photo: "images/library/2-2.jpg" }
        ]
      },
      {
        floor: 3,
        spaces: [
          { title: "동양서자료실 1~3", quiet: "조용함", description: "", photo: "images/library/3.jpg" }
        ]
      },
      {
        floor: 4,
        spaces: [
          { title: "제2열람실", quiet: "조용함", description: "", photo: "images/library/4-1.jpg" },
          { title: "집중열람실", quiet: "매우 조용함", description: "", photo: "images/library/4-2.jpg" },
          { title: "노상일 HOLMZ 라운지", quiet: "조용함", description: "", photo: "images/library/4-3.jpg" },
          { title: "그룹 스터디룸", quiet: "시끄러움", description: "", photo: "images/library/4-4.jpg" }
        ]
      }
    ]
  },

  // ───────────── 제2과학기술관 ─────────────
  {
    id: "science-2",
    name: "제2과학기술관",
    photo: "images/science-2/outside.jpg",
    x: 64,
    y: 30,
    floors: [
      {
        floor: 1,
        spaces: [
          { title: "과방 앞", quiet: "시끄러움", description: "", photo: "images/science-2/1-1.jpg" },
          // TODO: 공간 이름 확인되면 바꾸기 (naming.md에 "이름 확인 중"으로 되어 있음)
          { title: "(이름 확인 중)", quiet: "조용함", description: "", photo: "images/science-2/1-2.jpg" },
          { title: "오픈스페이스", quiet: "시끄러움", description: "", photo: "images/science-2/1-3.jpg" }
        ]
      }
    ]
  },

  // ───────────── 제1공학관 (공간들은 1층 해동학술정보실 안에 있음) ─────────────
  {
    id: "engineering-1",
    name: "제1공학관",
    photo: "images/engineering-1/outside.jpg",
    x: 64,
    y: 39,
    floors: [
      {
        floor: 1,
        spaces: [
          { title: "Stair Lounge", quiet: "조용함", description: "", photo: "images/engineering-1/1-1.jpg" },
          { title: "Stripe Lounge", quiet: "조용함", description: "", photo: "images/engineering-1/1-2.jpg" },
          { title: "Table Lounge", quiet: "조용함", description: "", photo: "images/engineering-1/1-3.jpg" },
          { title: "그룹스터디룸", quiet: "보통", description: "", photo: "images/engineering-1/1-4.jpg" }
        ]
      }
    ]
  }
];
