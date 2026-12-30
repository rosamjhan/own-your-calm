# 숨결 (OWN YOUR CALM)

15문항으로 지금의 잠·몸·마음 상태를 살피고, 나에게 맞는 명상 세 가지와 7일 계획을 골라 주는 정적 웹앱입니다.

- 라이브: https://rosamjhan.github.io/own-your-calm/
- 모든 응답은 브라우저(localStorage)에만 저장되며 서버로 전송되지 않습니다.
- 추천 명상은 유튜브 링크로 연결됩니다.

## 구조

- `index.html` — 화면과 흐름(첫 화면의 한국어 / English 버튼으로 언어 전환, 선택은 localStorage `sb_lang` 에 저장, 기본값 한국어)
- `scoring.js` — 점수 계산과 추천·7일 계획 규칙
- `locales/ko.js` — 화면 문장(한국어)
- `locales/en.js` — 화면 문장(영어, 같은 키 구조)

영문판의 추천 영상은 한국어 유튜브 영상 그대로이며, 결과 화면 안내에 그 점을 밝혀 두었습니다.

## 로컬에서 실행

정적 파일이라 별도 빌드 없이 열면 됩니다.

```sh
python3 -m http.server 8000
# http://localhost:8000/
```
