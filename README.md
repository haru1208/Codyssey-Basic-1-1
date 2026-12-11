# 김선미의 포트폴리오 웹사이트

HTML, CSS, JavaScript를 활용하여 제작한 개인 포트폴리오 웹사이트입니다.

AI 올인원 과정에서 웹 개발을 배우며 직접 구현한 기능과 학습 프로젝트를 소개하기 위해 제작했습니다.

**Live Demo:** https://haru1208.github.io/Codyssey-Basic-1-1/

**GitHub Repository:** https://github.com/haru1208/Codyssey-Basic-1-1

---

## 1. 프로젝트 소개

### 프로젝트 목표

HTML, CSS, JavaScript를 사용하여 나를 소개하는 반응형 포트폴리오 웹사이트를 처음부터 제작했습니다.

외부 프레임워크나 라이브러리를 사용하지 않고 순수 HTML, CSS, JavaScript로 구현했으며, 사용자의 행동에 따라 상태가 변경되고 화면이 업데이트되는 웹 개발의 기본 원리를 이해하는 것을 목표로 했습니다.

**핵심 동작 원리**

`사용자 이벤트 → 상태 변경 → DOM 업데이트 → 화면 변화`

### 주요 구성

- Hero: 인사말 및 메인 소개
- About: 자기소개 및 관심 분야
- Skills: 학습 기술 소개
- Projects: GitHub 저장소 연동
- Contact: 문의 양식
- Footer: 하단 정보 및 링크

## 2. 개발 환경 및 사용 기술

| 구분 | 사용 기술 |
|---|---|
| 개발 언어 | HTML5, CSS3, JavaScript |
| 코드 편집기 | Visual Studio Code |
| 로컬 실행 | Live Server |
| 브라우저 | Google Chrome, Microsoft Edge |
| API | GitHub REST API |
| 데이터 저장 | LocalStorage |
| 문의 전송 | Formspree |
| 버전 관리 | Git |
| 저장소 | GitHub |
| 배포 | GitHub Pages |

외부 프레임워크 없이 순수 HTML, CSS, JavaScript를 사용했습니다.

## 3. 주요 기능

### 3-1. 반응형 웹 디자인

- 모바일, 태블릿, 데스크톱 환경 지원
- 모바일 퍼스트 방식으로 레이아웃 구성
- Flexbox를 활용한 내비게이션 배치
- CSS Grid를 활용한 기술 및 프로젝트 카드 배치
- CSS 변수로 색상, 글꼴, 간격 관리
- Hover, Transition, Box-shadow 효과 적용

### 3-2. 내비게이션 및 스크롤

- Home, About, Skills, Projects, Contact 메뉴 구성
- 모바일 햄버거 메뉴 구현
- 메뉴 클릭 시 해당 영역으로 부드럽게 이동
- 메뉴 외부 클릭 및 ESC 키로 모바일 메뉴 닫기
- 스크롤 위치에 따른 헤더 스타일 변경
- 맨 위로 이동하는 버튼 구현

### 3-3. 다크 모드

- 버튼 클릭으로 라이트 모드와 다크 모드 전환
- CSS 변수를 활용한 테마별 색상 관리
- LocalStorage를 활용한 테마 설정 관리
- 시스템 테마를 감지하여 초기 테마 적용
- 운영체제의 밝게 및 어둡게 설정에 따른 테마 전환

### 3-4. GitHub API 연동

GitHub REST API를 활용하여 저장소 정보를 가져오고 프로젝트 카드로 표시합니다.

- GitHub 저장소 정보 조회
- 프로젝트 이름 및 설명 표시
- 기술 태그 표시
- GitHub 저장소 링크 연결
- 프로젝트 기술별 필터링
- API 요청에 따른 상태 관리

**API 상태 관리**

| 상태 | 화면 표시 |
|---|---|
| Loading | 프로젝트를 불러오는 중이에요... |
| Success | 프로젝트 카드 목록 표시 |
| Error | 오류 안내 및 다시 시도 버튼 |
| Empty | 표시할 프로젝트가 없다는 안내 |

`fetch`, `async/await`, `try/catch`를 활용하여 비동기 요청과 오류를 처리했습니다.

### 3-5. Contact 문의 폼

- 이름, 이메일, 메시지 입력
- 빈 입력값 검사
- 이메일 형식 검사
- 입력 필드별 오류 메시지 표시
- 입력 중 오류 상태 갱신
- Formspree를 활용한 실제 이메일 전송
- 전송 성공 및 실패 상태 표시

## 4. 미션 필수 과제 구현

미션 가이드에서 요구한 항목을 기준으로 구현 내용을 정리했습니다.

### HTML

| 요구사항 | 구현 내용 |
|---|---|
| 프로젝트 폴더 구조 | index.html, css, js, images 분리 |
| 시맨틱 태그 | header, nav, main, section, article, footer |
| 6개 주요 영역 | Hero, About, Skills, Projects, Contact, Footer |
| 메뉴 연결 | 앵커 링크를 통한 섹션 이동 |
| 이미지 접근성 | 이미지별 alt 속성 작성 |
| 폼 접근성 | label과 input 연결 |
| JavaScript 연결 | defer 속성 사용 |

### CSS

| 요구사항 | 구현 내용 |
|---|---|
| CSS 변수 | 색상, 글꼴, 간격 관리 |
| 다크 모드 변수 | 테마별 색상 분리 |
| Flexbox | 내비게이션 배치 |
| Grid | 카드 레이아웃 |
| 반응형 디자인 | 모바일 퍼스트 방식 |
| 미디어 쿼리 | 768px, 1024px 기준 |
| 모바일 메뉴 | 햄버거 메뉴 표시 |
| 시각 효과 | Hover, Transition, Box-shadow |

### JavaScript

| 요구사항 | 구현 내용 |
|---|---|
| 변수 선언 | const, let 사용 |
| 이벤트 처리 | addEventListener 사용 |
| 햄버거 메뉴 | classList를 이용한 메뉴 제어 |
| 부드러운 스크롤 | scrollTo를 활용한 이동 |
| 맨 위로 버튼 | 스크롤 위치에 따른 표시 |
| 헤더 변경 | 스크롤 위치에 따른 스타일 변경 |
| 다크 모드 | 테마 변경 및 저장 |
| 스크롤 애니메이션 | Intersection Observer |
| 폼 검사 | 입력값 및 이메일 형식 검사 |
| API 연동 | GitHub REST API 요청 |
| 상태 관리 | Loading, Success, Error, Empty |

### 기준값

미션 가이드에서 제시한 기준값을 적용했습니다.

| 항목 | 적용값 |
|---|---|
| 맨 위로 버튼 | 300px 이상 |
| 헤더 배경 변경 | 60px 이상 |
| 스크롤 애니메이션 | threshold: 0.2 |
| 태블릿 반응형 | 768px |
| 데스크톱 반응형 | 1024px |

## 5. 선택 과제 구현

기본 과제 외에 미션 가이드의 보너스 과제도 구현했습니다.

| 선택 과제 | 구현 내용 |
|---|---|
| 언어별 프로젝트 필터 | 기술 태그에 따른 프로젝트 분류 |
| 타이핑 효과 | Hero 영역 인사말이 한 글자씩 나타나는 효과 |
| 실제 폼 전송 | Formspree를 통한 이메일 전송 |
| 시스템 다크 모드 | matchMedia를 활용한 시스템 테마 감지 |

## 6. 프로젝트 폴더 구조

```text
Codyssey-Basic-1-1/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── images/
│   ├── sprout-logo.png
│   ├── hero-leaves.png
│   ├── hero-bottom.png
│   ├── profile.png
│   ├── desktop-main.png
│   ├── mobile-main.png
│   ├── projects-loading.png
│   ├── formspree-submission.png
│   ├── system-dark-mode.png
│   └── system-light-mode.png
│
└── README.md
```

## 7. 주요 화면

### 7-1. 데스크톱 메인 화면

데스크톱 환경에서의 홈페이지 전체 디자인과 메인 소개 영역입니다.

![데스크톱 메인 화면](images/desktop-main.png)

### 7-2. 모바일 메인 화면

모바일 화면에 맞춰 메뉴, 텍스트, 버튼 및 프로필 이미지의 배치를 조정했습니다.

![모바일 메인 화면](images/mobile-main.png)

### 7-3. GitHub API 로딩 상태

개발자 도구에서 네트워크 속도를 Slow 4G로 설정하여 API 요청 중 로딩 문구가 표시되는 것을 확인했습니다.

![GitHub API 로딩 화면](images/projects-loading.png)

### 7-4. 문의 폼 제출 결과

Formspree 대시보드에서 실제 문의 메시지가 정상적으로 접수된 결과입니다.

![Formspree 문의 접수 결과](images/formspree-submission.png)

### 7-5. 시스템 다크 모드

Windows 시스템 테마를 어둡게 설정하고 Microsoft Edge에서 홈페이지가 다크 모드로 변경되는 것을 확인했습니다.

![시스템 다크 모드](images/system-dark-mode.png)

### 7-6. 시스템 라이트 모드

Windows 시스템 테마를 밝게 설정하고 Microsoft Edge에서 홈페이지가 라이트 모드로 변경되는 것을 확인했습니다.

![시스템 라이트 모드](images/system-light-mode.png)

## 8. 테스트 및 검증

GitHub Pages에 배포한 실제 홈페이지에서 기능을 확인했습니다.

| 테스트 항목 | 확인 결과 |
|---|---|
| GitHub Pages 접속 | 정상 |
| 데스크톱 화면 | 정상 |
| 모바일 반응형 | 정상 |
| 모바일 햄버거 메뉴 | 정상 |
| 메뉴별 섹션 이동 | 정상 |
| 프로젝트 API 연동 | 정상 |
| 프로젝트 필터 | 정상 |
| API 로딩 상태 | 확인 |
| API 오류 및 재시도 | 확인 |
| Contact 입력값 검사 | 확인 |
| Formspree 문의 전송 | 정상 |
| 실제 문의 접수 내역 | 확인 |
| 모바일 문의 전송 | 정상 |
| 시스템 다크 모드 | 정상 |
| 시스템 라이트 모드 | 정상 |

시스템 테마 테스트는 Windows 10 환경에서 진행했으며, 최종 비교 스크린샷은 Microsoft Edge에서 촬영했습니다.

## 9. 개발 과정에서 어려웠던 점과 해결 과정

### 9-1. GitHub API 로딩 상태 확인

GitHub API 요청이 빠르게 완료되어 로딩 문구가 화면에 나타나는 시간이 매우 짧았습니다.

일반적인 새로고침으로는 로딩 화면을 캡처하기 어려워 Chrome 개발자 도구의 Network 탭에서 Slow 4G 환경을 설정했습니다.

네트워크 속도를 늦춘 상태에서 새로고침을 반복하며 로딩 문구가 표시되는 순간을 확인하고 캡처할 수 있었습니다.

### 9-2. 오프라인 환경에서 오류 및 재시도 테스트

Network 탭에서 Offline 설정을 이용해 네트워크 연결이 끊긴 상황을 재현했습니다.

이때 프로젝트 목록 대신 오류 안내와 다시 시도 버튼이 나타나는 것을 확인했습니다.

이후 네트워크를 다시 연결하고 재시도 버튼을 눌러 프로젝트 목록이 정상적으로 표시되는지 확인했습니다.

### 9-3. 시스템 다크 모드 적용 문제

Windows 시스템 설정을 변경해도 브라우저에 따라 홈페이지 테마가 바로 변경되지 않는 문제가 발생했습니다.

개발자 도구 Console에서 `matchMedia()`와 LocalStorage 값을 확인하며 원인을 찾아갔습니다.

저장된 테마 설정과 시스템 테마 감지 방식의 차이를 확인하고 코드를 수정한 뒤 Windows 10에서 밝게 및 어둡게 설정을 각각 테스트했습니다.

최종적으로 Microsoft Edge에서 시스템 테마에 따른 홈페이지 색상 변경을 확인했습니다.

### 9-4. GitHub Pages 배포 후 재검증

로컬 환경에서 정상적으로 작동하는 기능도 실제 배포 환경에서 다시 확인했습니다.

PC와 모바일에서 화면을 점검하고 프로젝트 API, 필터, 문의 폼 전송까지 테스트했습니다.

특히 Formspree 대시보드에서 실제 문의 내용이 접수된 것을 확인하여 문의 기능의 동작을 검증했습니다.

## 10. 프로젝트를 마치며

이번 프로젝트는 HTML과 CSS로 화면을 구성하는 것에서 시작해 JavaScript를 활용한 기능 구현, GitHub API 연동, 실제 문의 전송, GitHub Pages 배포까지 경험한 첫 번째 개인 포트폴리오 제작 과정이었습니다.

개발 과정에서 가장 시간이 오래 걸렸던 부분은 기능을 만드는 것보다 완성한 기능이 다양한 환경에서도 정상적으로 작동하는지 확인하는 테스트 과정이었습니다.

특히 GitHub API 로딩 화면은 표시 시간이 짧아 네트워크 속도를 조절해야 했고, 시스템 다크 모드는 Windows 설정과 브라우저의 테마 적용 상태를 비교하면서 원인을 찾아야 했습니다.

처음에는 오류가 발생하면 코드를 다시 수정하는 데 집중했지만, 이번 과정을 통해 개발자 도구의 Console과 Network 탭을 활용해 원인을 먼저 확인하는 방법을 배웠습니다.

또한 로컬 환경에서 잘 작동하는 것과 실제 배포된 홈페이지에서 잘 작동하는 것은 별도로 확인해야 한다는 점도 알게 되었습니다.

이번 프로젝트를 통해 웹페이지를 직접 제작하는 경험뿐 아니라 오류를 분석하고 수정하며 최종 결과물을 검증하는 과정까지 경험할 수 있었습니다.

앞으로도 이번 프로젝트에서 배운 내용을 바탕으로 새로운 기능을 직접 구현하고 개선해 나가고자 합니다.

---

**GitHub Repository**

https://github.com/haru1208/Codyssey-Basic-1-1/

**Live Website**

https://haru1208.github.io/Codyssey-Basic-1-1/
