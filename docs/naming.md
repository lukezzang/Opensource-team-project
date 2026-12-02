# 이름 규칙

## id (JS 담당과 맞춤)
| id | 용도 |
|---|---|
| main-screen / building-screen / space-screen | 화면 3개 |
| building-back / space-back | 뒤로가기 버튼 |
| building-name, building-photo, floor-list | 건물 화면 |
| space-title, space-photo, space-seats, space-quiet, space-description | 공간 상세 화면 |

## class (CSS 담당과 맞춤)
| class | 용도 |
|---|---|
| screen / active | 화면 공통 / 지금 보이는 화면 |
| map-wrap | 지도 + 버튼을 감싸는 상자 (position: relative) |
| building-btn | 지도 위 건물 버튼 |
| back-btn | 뒤로가기 버튼 공통 |
| building-layout | 사진 왼쪽 + 층 목록 오른쪽 |
| space-layout, space-info | 공간 상세 배치 |
| floor-item | 층 목록 한 줄 (JS가 만들어서 넣음) |

## data 속성
- data-building="건물 id" → data.js의 id와 철자 똑같이
