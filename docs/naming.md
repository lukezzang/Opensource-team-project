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
| #space-heading | id | 공간 화면 제목 (예: 학술정보관 2층) | HTML (글자는 JS) |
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

---

# 건물 id · 공간 · 사진 경로

> data.js 작성할 때 이 표를 그대로 사용해 주세요.
> 건물 id = 사진 폴더 이름입니다. 외관 사진은 모두 `images/건물id/outside.jpg`
> 좌석 수(seats)와 설명(description)은 아직 비어 있어요.

## 지도 위 건물 버튼 위치 (data.js의 x, y · 단위 %)
> images/map.png 기준 대략적인 위치예요. 화면에 띄워 보고 조금씩 조정해 주세요.

| 건물 | id | x | y |
|---|---|---|---|
| 융합교육관 | convergence | 67 | 55 |
| 학술정보관 | library | 55 | 45 |
| 제2과학기술관 | science-2 | 64 | 30 |
| 제1공학관 | engineering-1 | 64 | 39 |

지도 출처: 카카오맵 (왼쪽 아래 kakao 로고는 지우지 않기)

## 융합교육관 — `convergence`
| 층 | 공간 이름 (title) | 조용한 정도 (quiet) | 사진 (photo) |
|---|---|---|---|
| 5 | 오픈스페이스 1 | 조용함 | images/convergence/5-1.jpg |
| 5 | 오픈스페이스 2 | 보통 | images/convergence/5-2.jpg |
| 4 | 오픈스페이스 1 | 보통 | images/convergence/4.jpg |
| 3 | 스터디룸1 | 조용함 | images/convergence/3-1.jpg |
| 3 | 휴게공간 | 시끄러움 | images/convergence/3-2.jpg |
| 2 | 오픈스페이스 1 | 조용함 | images/convergence/2-1.jpg |
| 2 | 오픈스페이스 2 | 보통 | images/convergence/2-2.jpg |
| 2 | 오픈스페이스 3 | 보통 | images/convergence/2-3.jpg |
| 1 | 오픈스페이스 1 | 조용함 | images/convergence/1-1.jpg |
| 1 | 더베이크 카페 | 시끄러움 | images/convergence/1-2.jpg |
| 1 | 파라솔테이블 | 시끄러움 | images/convergence/1-3.jpg |
| 1 | 오픈스페이스 2 | 조용함 | images/convergence/1-4.jpg |

## 학술정보관 — `library`
| 층 | 공간 이름 (title) | 조용한 정도 (quiet) | 사진 (photo) |
|---|---|---|---|
| 1 | 로비·멀티스페이스 | 보통 | images/library/1.jpg |
| 2 | 제1열람실 | 조용함 | images/library/2-1.jpg |
| 2 | 라운지 | 보통 | images/library/2-2.jpg |
| 3 | 동양서자료실 1~3 | 조용함 | images/library/3.jpg |
| 4 | 제2열람실 | 조용함 | images/library/4-1.jpg |
| 4 | 집중열람실 | 매우 조용함 | images/library/4-2.jpg |
| 4 | 노상일 HOLMZ 라운지 | 조용함 | images/library/4-3.jpg |
| 4 | 그룹 스터디룸 | 시끄러움 | images/library/4-4.jpg |

## 제2과학기술관 — `science-2`
| 층 | 공간 이름 (title) | 조용한 정도 (quiet) | 사진 (photo) |
|---|---|---|---|
| 1 | 과방 앞 | 시끄러움 | images/science-2/1-1.jpg |
| 1 | IC PBL 오픈스페이스 | 조용함 | images/science-2/1-2.jpg |
| 1 | 오픈스페이스 | 시끄러움 | images/science-2/1-3.jpg |

## 제1공학관 (해동학술정보실) — `engineering-1`
| 층 | 공간 이름 (title) | 조용한 정도 (quiet) | 사진 (photo) |
|---|---|---|---|
| 1 | Stair Lounge | 조용함 | images/engineering-1/1-1.jpg |
| 1 | Stripe Lounge | 조용함 | images/engineering-1/1-2.jpg |
| 1 | Table Lounge | 조용함 | images/engineering-1/1-3.jpg |
| 1 | 그룹스터디룸 | 보통 | images/engineering-1/1-4.jpg |
