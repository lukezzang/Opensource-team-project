# class / id 이름 약속

> 이 이름을 그대로 사용해 주세요. 바꾸고 싶으면 PR 댓글로 먼저 이야기해 주세요.

## 1. 메인 화면
| 이름 | 종류 | 설명 | 만드는 사람 |
|---|---|---|---|
| #map-view | id | 메인 화면 전체 | HTML |
| #map | id | 지도 영역 (position: relative) | HTML |
| #map-image | id | 지도 사진 (images/map.png) | HTML |
| .building-label | class | 지도 위 건물 버튼, data.js의 x·y(%) 위치에 absolute 배치 | JS |

## 2. 건물 화면
| 이름 | 종류 | 설명 | 만드는 사람 |
|---|---|---|---|
| #building-view | id | 건물 화면 전체 | HTML |
| #back-to-map | id | 지도로 돌아가는 버튼 | HTML |
| #building-name | id | 건물 이름 | HTML |
| #building-photo | id | 건물 외관 사진 | HTML |
| #floor-list | id | 층 버튼들이 들어가는 곳 | HTML |
| .floor-item | class | 층 버튼 하나 | JS |

## 3. 공간 화면
| 이름 | 종류 | 설명 | 만드는 사람 |
|---|---|---|---|
| #space-view | id | 공간 화면 전체 | HTML |
| #back-to-building | id | 건물로 돌아가는 버튼 | HTML |
| #space-list | id | 공간 카드들이 들어가는 곳 | HTML |
| .space-card | class | 공간 정보 카드 하나 | JS |

### 공간 카드 안쪽 (제안, JS가 이 모양으로 만들기)
```html
<article class="space-card">
  <img class="space-photo" src="..." alt="제1열람실 사진">
  <h3 class="space-title">제1열람실</h3>
  <p class="space-seats">좌석 120석</p>
  <p class="space-quiet">매우 조용함</p>
  <p class="space-desc">칸막이 책상, 콘센트 많음</p>
</article>
```

## 4. 공통
| 이름 | 종류 | 설명 |
|---|---|---|
| .hidden | class | display: none. 처음에는 #building-view, #space-view에 붙어 있음 |

