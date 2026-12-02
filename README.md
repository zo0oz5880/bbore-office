# 👑 뽈이 비서실

보람 님 전용 클레이 3D 비서실 웹페이지 (v2 · 화이트 + 클레이 카드 스타일).

- **오피스** — 클레이 미니어처 사무실 위의 핀(회의실 · 지휘실 · 협찬실 · 리뷰·포인트 · 응모방 · 부업·블로그 · 작업실 · 키링)을 누르면 그 파트의 요약 카드가 이미지 아래에 열립니다. 버튼으로 상세 탭 이동, 모션 ON/OFF·밤 테마 토글.
- **협찬실** — 스타일씨 구매 마감 임박(12/2·12/4) · 검수중(12/19·12/21 승인 예정) · 레뷰 체험단 · 카카오 선물하기 위시 대기 116건.
- **리뷰실** — 쿠팡 작성 695건 · 리뷰어 점수 13,942점 · 미작성 89건 · 랭킹 331,423등 · 도움 16명, 최근 완료/대기 내역.
- **응모방** — 핫딜헌터 12/2 마감 54건을 미니 완료 12건 · 키링 할당 8건(링크 포함) · 보람 님 직접 몫 7건 + 유튜브 9건으로 나눠 표시.
- **부업** — 뽈로그(애드포스트 재검수중 · AI 브리핑 1.3천 인용 · 독수리한마당 1·2편 · 다이소 블록) · 인포크링크 13블록 · 스레드 @homebody_memo 940명대.
- **회의실** — @미니 · @바다 · @키링 · @뽈이 · @피클들 · @전체 멘션 버튼과 안건 보드.
- **작업실** — 체험단·리뷰 / 뽈로그·스레드·릴스 / 핫딜헌터·응모 / 일상·루틴 보드. 할 일 추가·완료 체크·삭제.
- **메모** — 붙여 두는 메모.

데이터는 **Firebase Realtime Database**의 `bbori-office` 아래
`tasks` · `minutes` · `notes` · `theme` · `motion` · `sponsors` · `reviews` · `bueop` · `entries` · `wish` 키로 실시간 저장됩니다.
저장은 키 단위 `update()`라서 한 화면이 다른 노드를 지우지 않습니다. 연결이 끊기면 브라우저 `localStorage`(`bbori-office-v1`)에 먼저 쌓아 두었다가 다시 올립니다.

## Firebase 연결 정보

| 항목 | 값 |
| --- | --- |
| 프로젝트 | `bbore-office` (Spark 무료 요금제, Google Analytics/Gemini 미사용) |
| Realtime Database | `https://bbore-office-default-rtdb.firebaseio.com` (us-central1) |
| 데이터 경로 | `bbori-office` |
| 웹 앱 ID | `1:230117918413:web:cac0f33b322637f49c0b84` |
| 설정 위치 | `assets/app.js` 맨 위 `FIREBASE_CONFIG` (공개 웹 앱 설정 — 비밀값 아님) |

적용 중인 규칙(Realtime Database → 규칙):

```json
{
  "rules": {
    "bbori-office": {
      ".read": true,
      ".write": true
    }
  }
}
```

이 페이지는 로그인 없는 공개 GitHub Pages이고 위 경로를 인증 없이 열어 두었으므로, URL을 아는 사람은 이 목록을 읽고 쓸 수 있습니다.

## 구조

```
index.html              단일 페이지
assets/style.css        화이트 + 클레이 카드 스타일 (라이트/밤 테마)
assets/app.js           상태·렌더·이벤트, Firebase 실시간 어댑터, 2026-12-02 데이터 시드
assets/clay-office.jpg  클레이 3D 오피스 이미지 (1402×1122)
```

## 로컬에서 열기

`index.html`을 브라우저로 열면 됩니다. 별도 빌드 없음.

## 배포

GitHub Pages — branch `main`, root `/`.
