
/* =========================================
   MY PORTFOLIO
   JavaScript 전체 코드
========================================= */


/* 1. HTML 요소 선택 */

const root = document.documentElement;
const header = document.querySelector('header');

const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('.nav-menu');

const themeToggle = document.querySelector('#theme-toggle');
const scrollTopBtn = document.querySelector('#scroll-top');

const navLinks = document.querySelectorAll('a[href^="#"]');
const revealSections = document.querySelectorAll('.reveal');

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

const projectList = document.querySelector('#project-list');
const projectStatus = document.querySelector('#project-status');
const projectFilters = document.querySelector('#project-filters');
const heroTyping = document.querySelector('#hero-typing');


/* 2. 기본 설정 */

const GITHUB_USER = 'haru1208';

const SCROLL_TOP_POINT = 300;
const NAV_CHANGE_POINT = 60;

const selectedRepos = [
    'Codyssey-E1-1',
    'Codyssey-E1-2',
    'Codyssey-E1-3',
    'Codyssey-E1-3-Practice',
    'Codyssey-Basic-1-1'
];


/* 3. 프로젝트별 기술 태그 */

const projectSkills = {

    'Codyssey-E1-1': [
        'Docker',
        'Linux',
        'Git'
    ],

    'Codyssey-E1-2': [
        'Python',
        'Git',
        'JSON'
    ],

    'Codyssey-E1-3': [
        'Python',
        'Git'
    ],

    'Codyssey-E1-3-Practice': [
        'Python',
        'JSON',
        'MAC'
    ],

    'Codyssey-Basic-1-1': [
        'HTML',
        'CSS',
        'JavaScript',
        'GitHub API'
    ]

};


/* =========================================
   4. 햄버거 메뉴
========================================= */

const closeMenu = () => {

    if (!navMenu || !menuToggle) return;

    navMenu.classList.remove('active');

    menuToggle.setAttribute(
        'aria-expanded',
        'false'
    );

    menuToggle.setAttribute(
        'aria-label',
        '메뉴 열기'
    );

};


if (menuToggle && navMenu) {

    menuToggle.setAttribute('aria-expanded', 'false');

    menuToggle.addEventListener('click', () => {

        const isOpen = navMenu.classList.toggle('active');

        menuToggle.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

        menuToggle.setAttribute(
            'aria-label',
            isOpen ? '메뉴 닫기' : '메뉴 열기'
        );

    });

}


/* 메뉴 바깥 클릭 시 닫기 */

document.addEventListener('click', (event) => {

    if (
        navMenu?.classList.contains('active') &&
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        closeMenu();

    }

});


/* ESC 키로 닫기 */

document.addEventListener('keydown', (event) => {

    if (event.key === 'Escape') {
        closeMenu();
    }

});


/* 화면 크기가 커지면 메뉴 닫기 */

window.addEventListener('resize', () => {

    if (window.innerWidth >= 768) {
        closeMenu();
    }

});


/* =========================================
   5. 부드러운 스크롤
========================================= */

const scrollToSection = (target) => {

    if (!target) return;

    if (target.id === 'hero') {

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        return;

    }

    const headerHeight = header
        ? header.getBoundingClientRect().height
        : 0;

    const isMobile = window.matchMedia(
        '(max-width: 767px)'
    ).matches;

    const extraGap = isMobile ? 12 : 16;

    const heading = target.querySelector('h1, h2');

    const scrollTarget = heading || target;

    const targetPosition =
        window.scrollY +
        scrollTarget.getBoundingClientRect().top -
        headerHeight -
        extraGap;

    window.scrollTo({

        top: Math.max(0, targetPosition),

        behavior: 'smooth'

    });

};


/* 내부 메뉴 링크 클릭 */

navLinks.forEach((link) => {

    link.addEventListener('click', (event) => {

        const targetId = link.getAttribute('href');

        if (!targetId || !targetId.startsWith('#')) return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        closeMenu();

        scrollToSection(target);

    });

});


/* =========================================
   6. 스크롤 감지
========================================= */

const handleScroll = () => {

    const currentScroll = window.scrollY;

    if (header) {

        header.classList.toggle(
            'scrolled',
            currentScroll >= NAV_CHANGE_POINT
        );

    }

    if (scrollTopBtn) {

        scrollTopBtn.classList.toggle(
            'show',
            currentScroll >= SCROLL_TOP_POINT
        );

    }

};


window.addEventListener('scroll', handleScroll, {
    passive: true
});

handleScroll();


/* =========================================
   7. 맨 위로 이동 버튼
========================================= */

if (scrollTopBtn) {

    scrollTopBtn.addEventListener('click', () => {

        window.scrollTo({

            top: 0,

            behavior: 'smooth'

        });

    });

}


/* =========================================
   8. 다크 모드 + 시스템 설정 감지
========================================= */

/*
   동작 순서

   1. 저장된 수동 테마가 있는지 확인
   2. 저장된 테마가 있으면 해당 테마 적용
   3. 저장된 테마가 없으면 시스템 테마 적용
   4. 수동 버튼 클릭 시 테마 변경 및 저장
   5. 수동 설정이 없을 때만 시스템 테마 변경을 따라감
*/

const THEME_STORAGE_KEY = 'portfolio-theme-preference';

const darkQuery = window.matchMedia(
    '(prefers-color-scheme: dark)'
);

let hasManualTheme = false;

let theme = darkQuery.matches ? 'dark' : 'light';


/* 저장된 사용자 테마 확인 */

try {

    const savedTheme = localStorage.getItem(
        THEME_STORAGE_KEY
    );

    if (
        savedTheme === 'dark' ||
        savedTheme === 'light'
    ) {

        theme = savedTheme;

        hasManualTheme = true;

    }

} catch (error) {

    console.warn(
        '테마 설정을 불러오지 못했습니다.',
        error
    );

}


/* 테마 적용 함수 */

const renderTheme = () => {

    root.dataset.theme = theme;

    if (themeToggle) {

        themeToggle.textContent =
            theme === 'dark' ? 'Light Mode' : 'Dark Mode';

        themeToggle.setAttribute(
            'aria-label',
            theme === 'dark'
                ? '라이트 모드로 전환'
                : '다크 모드로 전환'
        );

        themeToggle.setAttribute(
            'aria-pressed',
            String(theme === 'dark')
        );

    }

};


/* 최초 테마 적용 */

renderTheme();


/* 수동 테마 전환 및 저장 */

if (themeToggle) {

    themeToggle.addEventListener('click', () => {

        hasManualTheme = true;

        theme = theme === 'dark'
            ? 'light'
            : 'dark';

        try {

            localStorage.setItem(
                THEME_STORAGE_KEY,
                theme
            );

        } catch (error) {

            console.warn(
                '테마 설정을 저장하지 못했습니다.',
                error
            );

        }

        renderTheme();

    });

}


/* 시스템 테마 변경 감지 */

const handleSystemThemeChange = (event) => {

    // 수동으로 선택한 테마가 있으면 유지
    if (hasManualTheme) return;

    theme = event.matches ? 'dark' : 'light';

    renderTheme();

};


if (typeof darkQuery.addEventListener === 'function') {

    darkQuery.addEventListener(
        'change',
        handleSystemThemeChange
    );

} else if (typeof darkQuery.addListener === 'function') {

    // 구형 브라우저 호환
    darkQuery.addListener(handleSystemThemeChange);

}


/* =========================================
   9. Hero 타이핑 효과
========================================= */

if (heroTyping) {

    const greeting = '안녕하세요!';

    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) {

        heroTyping.textContent = greeting;

        heroTyping.classList.add('typing-complete');

    } else {

        heroTyping.textContent = '';

        let typingIndex = 0;

        const typeNextCharacter = () => {

            heroTyping.textContent = greeting.slice(
                0,
                typingIndex
            );

            typingIndex += 1;

            if (typingIndex <= greeting.length) {

                window.setTimeout(
                    typeNextCharacter,
                    150
                );

            } else {

                heroTyping.classList.add('typing-complete');

            }

        };

        window.setTimeout(typeNextCharacter, 250);

    }

}


/* =========================================
   10. 스크롤 애니메이션
========================================= */

if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('show');

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.2
        }

    );

    revealSections.forEach((section) => {

        observer.observe(section);

    });

} else {

    revealSections.forEach((section) => {

        section.classList.add('show');

    });

}


/* =========================================
   11. 폼 유효성 검사
========================================= */

if (contactForm) {

    contactForm.noValidate = true;

    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    const rules = {

        name: (value) => {

            return value.trim() === ''
                ? '이름을 입력해 주세요.'
                : '';

        },

        email: (value) => {

            if (value.trim() === '') {

                return '이메일을 입력해 주세요.';

            }

            if (!EMAIL_PATTERN.test(value)) {

                return '이메일 형식이 맞지 않아요.';

            }

            return '';

        },

        message: (value) => {

            return value.trim() === ''
                ? '메시지를 입력해 주세요.'
                : '';

        }

    };


    const checkField = (input) => {

        if (!input || !rules[input.name]) return true;

        const errorText = rules[input.name](input.value);

        const group = input.closest('.form-group');

        if (!group) return errorText === '';

        const errorElement = group.querySelector(
            '.error-message'
        );

        if (errorElement) {

            errorElement.textContent = errorText;

        }

        group.classList.toggle(
            'invalid',
            errorText !== ''
        );

        return errorText === '';

    };


    /* 입력 중 오류 확인 */

    contactForm.addEventListener('input', (event) => {

        checkField(event.target);

        if (formStatus) {

            formStatus.textContent = '';

        }

    });


    /* 제출 및 Formspree 전송 */

    contactForm.addEventListener('submit', async (event) => {

        event.preventDefault();

        const { name, email, message } = contactForm.elements;

        const results = [

            checkField(name),

            checkField(email),

            checkField(message)

        ];

        if (!results.every((result) => result)) {

            if (formStatus) {

                formStatus.textContent =
                    '입력 내용을 확인해 주세요.';

            }

            return;

        }


        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = submitButton
            ? submitButton.textContent
            : '';


        if (submitButton) {

            submitButton.disabled = true;

            submitButton.textContent = '전송 중...';

        }

        if (formStatus) {

            formStatus.textContent =
                '메시지를 전송하고 있어요...';

        }


        try {

            const response = await fetch(
                'https://formspree.io/f/mbgygdnz',
                {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: {
                        Accept: 'application/json'
                    }
                }
            );


            const result = await response.json();

            if (!response.ok) {

                const detail = result.errors
                    ?.map((item) => item.message)
                    .join(' ') || '';

                throw new Error(
                    detail || '메시지를 전송하지 못했습니다.'
                );

            }


            contactForm.reset();

            contactForm.querySelectorAll(
                '.form-group'
            ).forEach((group) => {

                group.classList.remove('invalid');

                const errorElement = group.querySelector(
                    '.error-message'
                );

                if (errorElement) {

                    errorElement.textContent = '';

                }

            });


            if (formStatus) {

                formStatus.textContent =
                    '메시지가 정상적으로 전송됐어요. 감사합니다!';

            }

        } catch (error) {

            console.error('문의 전송 오류:', error);

            if (formStatus) {

                formStatus.textContent =
                    '전송에 실패했어요. 잠시 후 다시 시도해 주세요.';

            }

        } finally {

            if (submitButton) {

                submitButton.disabled = false;

                submitButton.textContent = originalButtonText;

            }

        }

    });

}


/* =========================================
   12. GitHub 프로젝트 상태 관리
========================================= */

let projectState = {

    status: 'loading',

    repos: []

};


/* 현재 선택된 프로젝트 기술 필터 */

let activeProjectFilter = 'all';


/* 상태 변경 */

const setProjectState = (newState) => {

    projectState = {

        ...projectState,

        ...newState

    };

    renderProjects();

};


/* =========================================
   13. HTML 특수문자 처리
========================================= */

const escapeHTML = (value) => {

    return String(value ?? '').replace(

        /[&<>"']/g,

        (character) => {

            const entities = {

                '&': '&amp;',

                '<': '&lt;',

                '>': '&gt;',

                '"': '&quot;',

                "'": '&#39;'

            };

            return entities[character];

        }

    );

};


/* =========================================
   14. 프로젝트 카드 생성
========================================= */

const createCard = (repo) => {

    const name = escapeHTML(repo.name);

    const description = escapeHTML(
        repo.description || '아직 등록된 설명이 없습니다.'
    );

    const url = escapeHTML(repo.html_url);

    const tags = projectSkills[repo.name] || [

        repo.language || '기타'

    ];


    const tagHTML = tags.map((tag) => {

        return `
            <span class="project-tag">
                ${escapeHTML(tag)}
            </span>
        `;

    }).join('');


    return `

        <article class="project-item">

            <a
                class="project-card"
                href="${url}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="${name} GitHub 저장소 열기"
            >

                <h3>${name}</h3>

                <p class="project-description">
                    ${description}
                </p>

                <div class="project-tags">
                    ${tagHTML}
                </div>

                <span class="project-link">
                    View on GitHub →
                </span>

            </a>

        </article>

    `;

};


/* =========================================
   15. 기술 태그 필터 버튼 생성
========================================= */

const renderProjectFilters = () => {

    if (!projectFilters) return;

    const tags = [...new Set(

        projectState.repos.flatMap((repo) =>

            projectSkills[repo.name] || [
                repo.language || '기타'
            ]

        )

    )].sort((a, b) => a.localeCompare(b, 'ko'));


    const filters = ['all', ...tags];


    projectFilters.innerHTML = filters.map((filter) => {

        const label = filter === 'all'
            ? '전체'
            : filter;

        const isActive = activeProjectFilter === filter;


        return `

            <button
                type="button"
                class="project-filter${isActive ? ' active' : ''}"
                data-filter="${escapeHTML(filter)}"
                aria-pressed="${isActive}"
            >
                ${escapeHTML(label)}
            </button>

        `;

    }).join('');

};


/* 필터 버튼 클릭 */

if (projectFilters) {

    projectFilters.addEventListener('click', (event) => {

        const button = event.target.closest('[data-filter]');

        if (!button) return;

        activeProjectFilter = button.dataset.filter;

        renderProjectFilters();

        renderProjects();

    });

}


/* =========================================
   16. 프로젝트 화면 렌더링
========================================= */

const renderProjects = () => {

    if (!projectList || !projectStatus) return;

    const { status, repos } = projectState;


    /* 로딩 상태 */

    if (status === 'loading') {

        projectStatus.textContent =
            '프로젝트를 불러오는 중이에요...';

        projectList.innerHTML = '';

        if (projectFilters) {

            projectFilters.innerHTML = '';

        }

        return;

    }


    /* 에러 상태 */

    if (status === 'error') {

        projectStatus.innerHTML = `

            <p>프로젝트를 불러올 수 없습니다.</p>

            <button
                type="button"
                class="btn retry-btn"
            >
                다시 시도
            </button>

        `;

        projectList.innerHTML = '';

        if (projectFilters) {

            projectFilters.innerHTML = '';

        }

        return;

    }


    /* 빈 상태 */

    if (status === 'empty') {

        projectStatus.textContent =
            '표시할 프로젝트가 없습니다.';

        projectList.innerHTML = '';

        if (projectFilters) {

            projectFilters.innerHTML = '';

        }

        return;

    }


    /* 성공 상태 */

    projectStatus.textContent = '';

    renderProjectFilters();


    const visibleRepos = activeProjectFilter === 'all'

        ? repos

        : repos.filter((repo) => {

            const tags = projectSkills[repo.name] || [
                repo.language || '기타'
            ];

            return tags.includes(activeProjectFilter);

        });


    projectList.innerHTML = visibleRepos
        .map(createCard)
        .join('');


    if (visibleRepos.length === 0) {

        projectStatus.textContent =
            '선택한 기술 태그에 해당하는 프로젝트가 없습니다.';

    }

};


/* =========================================
   17. GitHub API 요청
========================================= */

const fetchProjects = async () => {

    setProjectState({

        status: 'loading',

        repos: []

    });


    try {

        const url =
            `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;


        const response = await fetch(url);


        if (!response.ok) {

            throw new Error(
                `GitHub API 요청 실패: ${response.status}`
            );

        }


        const data = await response.json();


        if (!Array.isArray(data)) {

            throw new Error(
                '올바르지 않은 API 응답입니다.'
            );

        }


        /* 지정한 저장소 5개만 선택 */

        const repos = data.filter((repo) => {

            return selectedRepos.includes(repo.name);

        });


        /* 지정한 순서대로 정렬 */

        repos.sort((a, b) => {

            return selectedRepos.indexOf(a.name) -
                selectedRepos.indexOf(b.name);

        });


        /* 성공 또는 빈 상태 */

        setProjectState({

            status: repos.length === 0
                ? 'empty'
                : 'success',

            repos

        });


        /* 누락된 저장소 확인 */

        const missingRepos = selectedRepos.filter((name) => {

            return !repos.some((repo) => repo.name === name);

        });


        if (missingRepos.length > 0) {

            console.warn(
                'GitHub에서 찾지 못한 저장소:',
                missingRepos
            );

        }


    } catch (error) {

        console.error('GitHub API 오류:', error);

        setProjectState({

            status: 'error',

            repos: []

        });

    }

};


/* =========================================
   18. 재시도 버튼
========================================= */

if (projectStatus) {

    projectStatus.addEventListener('click', (event) => {

        if (event.target.closest('.retry-btn')) {

            fetchProjects();

        }

    });

}


/* =========================================
   19. 페이지 시작
========================================= */

fetchProjects();
