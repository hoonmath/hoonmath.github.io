# 최서훈 수학

목동 예섬학원 고등수학 강사 최서훈의 개인 홈페이지입니다.

예정 주소: https://hoonmath.github.io/

## 구성

- 강사 소개, 수업 철학, 커리큘럼, 2025년 교재 제작 예시, 학습 방향, FAQ, 전화·문자 상담
- 모바일 메뉴와 하단 상담 버튼, 교재 분류 및 키보드를 지원하는 이미지 확대
- 휴대폰부터 데스크톱까지 반응형 배치, JavaScript 없이도 읽을 수 있는 본문
- 검색 제목·설명, canonical, 소셜 공유 이미지, JSON-LD, 사이트맵과 robots.txt
- GitHub Actions를 통한 Pages 자동 배포

현재 시간표와 성적 관리 기능은 이번 초안에서 생략했습니다. `student/`는 기능 준비 안내이며 실제 로그인·성적 조회를 제공하지 않습니다. 학생 정보를 입력하거나 저장하지 않습니다.

교재 이미지는 제공된 2025년 브로슈어에서 추출한 제작 사례입니다. 현재 운영 시간표·교재·과제량·성과를 임의로 만들지 않았습니다.

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 홈페이지 본문과 검색 정보 |
| `assets/style.css` | 반응형 디자인 |
| `assets/app.js` | 모바일 메뉴, 교재 분류, 이미지 확대 |
| `assets/images/` | 제공 자료에서 추출한 사진·교재, 공유 이미지 |
| `student/index.html` | 학생 공간 준비 안내 (검색 제외) |
| `robots.txt`, `sitemap.xml` | 검색 수집 안내 |
| `scripts/build.py` | 공개 파일만 `dist/`에 패키징 |
| `.github/workflows/pages.yml` | GitHub Pages 배포 |
| `docs/publishing-guide.md` | 게시·구글 소유권 확인 순서 |

## 게시

저장소의 **Settings → Pages → Source → GitHub Actions**를 선택하고 코드를 `main` 브랜치에 올리면 `Publish homepage` 워크플로가 사이트를 게시합니다.

배포에는 정적 파일만 포함되며 문서, 검사 스크립트, 원본 PDF, 실제 학생 자료는 업로드 산출물에 포함하지 않습니다. 문서와 소스 자체는 공개 GitHub 저장소에 올리면 공개됩니다.

## 로컬 미리보기

Python 3이 있는 환경에서:

```text
python scripts/build.py
python -m http.server 4173 --bind 127.0.0.1 --directory dist
```

브라우저에서 http://127.0.0.1:4173 으로 접속합니다. 정적 HTML이므로 `index.html`을 직접 열어도 기본 내용을 볼 수 있습니다.

## 검수

`scripts/check-site.cjs`는 Playwright Core와 로컬 Chrome으로 반응형 배치, 모바일 메뉴, 갤러리·확대, FAQ, 학생 안내, 검색 태그와 JavaScript 비활성 상태를 검수합니다.

```text
node scripts/check-site.cjs
```

기본 로컬 주소는 `http://127.0.0.1:4173`입니다. 환경변수 `PLAYWRIGHT_MODULE_PATH`, `CHROME_PATH`, `SITE_URL`로 테스트 환경을 지정할 수 있습니다. 결과·스크린샷은 Git에 포함되지 않는 `artifacts/`에 저장됩니다.

테스트 스크립트는 공유 이미지를 다시 생성합니다. 이미지가 변경되면 다시 빌드한 후 배포하세요.

## 이후 연결

학생 로그인과 성적 데이터베이스는 별도 인증·권한 설계 후 연결합니다. 학생별 성적·비밀번호·관리자 비밀 키는 공개 파일에 넣지 않습니다.

사용자가 제공한 Google Search Console 소유권 인증 태그를 `index.html`의 `<head>`에 반영했으며, 사용자가 Search Console 등록 완료를 알렸습니다. 공개 홈페이지에서 기존 소개 본문과 인증 태그도 확인했습니다. 이후 검색 이름을 '최서훈수학'으로 명확히 하도록 제목·본문·소셜 정보·WebSite 구조화 데이터를 수정했습니다. 이 변경을 게시한 뒤 URL 검사에서 색인 생성을 요청할 수 있습니다. 태그 반영, Search Console 등록, 검색 결과 반영은 서로 다른 단계입니다.
