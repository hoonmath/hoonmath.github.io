# GitHub 게시와 구글 검색 등록

## 현재 상태

- 홈페이지 소스와 모바일 대응 구현 완료.
- 실제 학생 로그인·성적 조회는 현재 범위에서 생략. 학생 공간에는 준비 안내만 표시.
- 검색 메타데이터·공유 이미지·구조화 데이터·사이트맵·robots.txt 준비.
- 사용자가 제공한 Google Search Console HTML 인증 태그를 홈페이지 `<head>`에 반영. 온라인 게시와 Google의 실제 소유권 확인은 아직 별도 진행 필요.
- GitHub 게시 여부와 Google 소유권 확인은 계정 연결 및 실제 결과 확인 전까지 완료로 간주하지 않음.
- 이후 공개 홈페이지의 게시와 인증 태그를 확인했으며, 사용자가 Search Console 등록 완료를 알림. '최서훈수학' 검색 이름 개선 변경은 새 `index.html` 업로드가 필요함.

## 검색 이름을 '최서훈수학'으로 반영하기

사이트 주소 `hoonmath.github.io`를 변경하지 않아도 한국어 이름으로 검색될 수 있습니다. 검색어를 별도로 신청하는 방식은 아니며, Google이 제목·본문·링크 등의 정보를 수집해 검색 결과를 구성합니다.

홈페이지 제목과 사이트 이름을 `최서훈수학`으로, WebSite 구조화 데이터의 대체 이름을 `최서훈 수학`, `HOONMATH`로 지정했습니다. 첫 화면에도 `최서훈수학 · HOONMATH`를 표시했습니다. 이것만으로 특정 검색어의 노출이나 순위가 보장되지는 않습니다.

이번 변경은 `index.html`에 들어 있으므로 저장소 최상위의 같은 파일을 새 버전으로 교체하면 됩니다. 또는 최신 공개 ZIP 내용으로 업데이트할 수 있습니다. 게시된 페이지의 제목이 `최서훈수학 | 목동 예섬학원 고등수학`으로 바뀌었는지 확인한 후, Search Console의 **URL 검사 → https://hoonmath.github.io/ → 색인 생성 요청**을 진행합니다. 색인 요청은 Google 계정에 연결된 Search Console에서 해야 합니다.

## 1. 권장: 소스와 자동 배포 파일 올리기

1. `https://github.com/hoonmath/hoonmath.github.io` 저장소에 이 프로젝트의 소스를 올립니다.
2. **Settings → Pages → Build and deployment → Source → GitHub Actions**를 선택합니다.
3. `main`에 코드를 올리거나 **Actions → Publish homepage → Run workflow**를 실행합니다.
4. 워크플로가 성공하면 `https://hoonmath.github.io/`를 확인합니다.
5. 홈페이지, 교재 이미지, `https://hoonmath.github.io/sitemap.xml`, `https://hoonmath.github.io/robots.txt`가 열리는지 확인합니다.

이 저장소에 들어 있는 `README.md`는 기존 소개 문서를 대체할 수 있습니다. `.github/workflows/pages.yml`도 함께 올려야 자동 배포가 동작합니다. `scripts/build.py`는 원본 PDF와 내부 문서 없이 공개 파일만 `dist/`에 모읍니다.

GitHub 연결을 사용하면 이 작업을 이어서 자동으로 처리할 수 있습니다. 연결 전에는 게시가 완료됐다고 표시하지 않습니다.

## 2. 대안: 완성된 정적 파일만 웹에서 올리기

GitHub 연결 없이 직접 올리려면 `artifacts/hoonmath-public-site.zip`을 사용합니다.

1. ZIP을 컴퓨터의 폴더에 압축 해제합니다. ZIP 파일 자체를 저장소에 올리면 홈페이지가 배포되지 않습니다.
2. 저장소의 **Code → Add file → Upload files**에서 압축 해제한 폴더 안의 `index.html`, `assets/`, `student/`, `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`을 올립니다.
3. `main` 브랜치에 **Commit changes**로 저장합니다.
4. **Settings → Pages → Source → Deploy from a branch**, **Branch → main**, **폴더 → /(root)**를 선택하고 **Save**를 누릅니다.
5. 게시 후 `https://hoonmath.github.io/`를 확인합니다.

이 방법은 이미 빌드된 공개 파일만 올리는 대안입니다. 권장 방법인 Actions 배포와 섞어서 설정할 필요는 없습니다.

## 3. Google Search Console 소유권 확인

사이트가 실제 게시된 뒤 진행합니다.

1. https://search.google.com/search-console 에 본인의 Google 계정으로 로그인합니다.
2. **속성 추가 → URL 접두어**를 선택합니다.
3. `https://hoonmath.github.io/`를 정확히 입력합니다. GitHub가 소유한 도메인 전체를 인증하는 '도메인' 방식 대신 본인 사이트의 URL 접두어를 사용합니다.
4. **다른 확인 방법 → HTML 태그**를 선택합니다.
5. 발급된 `<meta name="google-site-verification" content="실제인증값">` 전체를 복사합니다.
6. 이 태그를 홈페이지 `index.html`의 `<head>` 안에 넣고 다시 게시합니다. 이 채팅에 태그를 보내주면 코드 반영을 이어서 처리할 수 있습니다.
7. 공개 홈페이지의 원본 HTML에서 태그가 확인되면 Search Console에서 **확인**을 누릅니다.
8. 인증 후에도 태그를 유지합니다.

Google 계정 비밀번호, 복구 코드, 로그인 쿠키를 공유할 필요는 없습니다.

## 4. 사이트맵 제출과 색인 요청

소유권 확인 이후:

1. Search Console의 **Sitemaps**에서 `sitemap.xml`을 제출합니다.
2. **URL 검사**에서 `https://hoonmath.github.io/`를 검사합니다.
3. 필요하면 **실제 URL 테스트** 후 **색인 생성 요청**을 실행합니다.
4. 색인 상태와 오류를 Search Console에서 확인합니다.

현재 사이트맵에는 공개 소개 페이지 하나만 포함합니다. 페이지 내부의 `#curriculum` 같은 이동 위치는 별도 페이지로 등록하지 않습니다. 학생 공간은 `noindex` 처리하고 사이트맵에서도 제외했습니다. robots.txt로 접근을 막으면 Google이 noindex를 읽지 못할 수 있으므로 학생 안내 페이지에 대한 수집 차단은 추가하지 않았습니다. 실제 성적 데이터 보호는 robots.txt가 아니라 인증과 서버·데이터베이스 권한으로 구현해야 합니다.

사이트맵 준비, 소유권 확인, 사이트맵 제출, 색인 요청, 검색 결과 반영은 각각 다른 상태입니다. 요청만으로 검색 결과 반영이나 순위가 보장되지는 않습니다. Google 안내에 따르면 수집에는 며칠에서 몇 주가 걸릴 수 있습니다.

## 공식 자료

- GitHub Pages 배포: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Google 소유권 확인: https://support.google.com/webmasters/answer/9008080?hl=ko
- Google 색인 요청: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
