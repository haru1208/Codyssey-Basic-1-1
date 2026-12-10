
/* =========================================
   1. HTML 요소 찾기
========================================= */

const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.querySelector('#theme-toggle');
const scrollTopBtn = document.querySelector('#scroll-top');
const header = document.querySelector('header');

const navLinks = document.querySelectorAll('a[href^="#"]');

const root = document.documentElement;
const revealSections = document.querySelectorAll('.reveal');

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

const projectList = document.querySelector('#project-list');


// =========================================
// 2. 햄버거 메뉴 기능
// =========================================

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});


// =========================================
// 3. 부드러운 스크롤
// =========================================

navLinks.forEach((link) => {

    link.addEventListener('click', (event) => {

        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: 'smooth'
        });

        navMenu.classList.remove('active');

    });

});


// =========================================
// 4. 스크롤 위치 감지
// =========================================

window.addEventListener('scroll', () => {

    if (window.scrollY >= 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    if (window.scrollY >= 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }

});


// =========================================
// 5. 맨 위로 이동
// =========================================

scrollTopBtn.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


// =========================================
// 6. 다크 모드 기능
// =========================================

let theme = localStorage.getItem('theme') || 'light';

const renderTheme = () => {

    root.dataset.theme = theme;

    themeToggle.textContent =
        theme === 'dark' ? 'Light Mode' : 'Dark Mode';

};

renderTheme();

themeToggle.addEventListener('click', () => {

    theme = theme === 'dark' ? 'light' : 'dark';

    localStorage.setItem('theme', theme);

    renderTheme();

});


// =========================================
// 7. 스크롤 애니메이션
// =========================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.2
});

revealSections.forEach((section) => {
    observer.observe(section);
});


// =========================================
// 8. 폼 유효성 검사
// =========================================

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

    const errorText = rules[input.name](input.value);

    const group = input.closest('.form-group');

    group.querySelector('.error-message').textContent = errorText;

    group.classList.toggle('invalid', errorText !== '');

    return errorText === '';

};


contactForm.addEventListener('input', (event) => {

    checkField(event.target);

    formStatus.textContent = '';

});


contactForm.addEventListener('submit', (event) => {

    event.preventDefault();

    const { name, email, message } = contactForm.elements;

    const results = [name, email, message].map(checkField);

    if (!results.every((ok) => ok)) {
        formStatus.textContent = '';
        return;
    }

    formStatus.textContent = '입력 내용이 모두 확인되었습니다.';

    contactForm.reset();

});


// =========================================
// 9. GitHub API 프로젝트 불러오기
// =========================================

const selectedRepos = [
    'Codyssey-E1-1',
    'Codyssey-E1-2',
    'Codyssey-E1-3',
    'Codyssey-Basic-1-1'
];


let projectState = {
    status: 'loading',
    repos: []
};


const setProjectState = (newState) => {

    projectState = {
        ...projectState,
        ...newState
    };

    renderProjects();

};


// =========================================
// 10. 프로젝트 카드 생성
// =========================================

const createCard = ({
    name,
    description,
    language,
    html_url
}) => `

    <a class="project-card"
       href="${html_url}"
       target="_blank"
       rel="noopener noreferrer">

        <h3>${name}</h3>

        <p>${description ?? '아직 설명이 없어요.'}</p>

        <span>${language ?? '기타'}</span>

        <span class="project-link">
            View on GitHub →
        </span>

    </a>

`;


// =========================================
// 11. 프로젝트 화면 렌더링
// =========================================

const renderProjects = () => {

    const { status, repos } = projectState;


    if (status === 'loading') {

        projectList.innerHTML = `
            <p class="status">
                프로젝트를 불러오는 중이에요...
            </p>
        `;

    }

    else if (status === 'error') {

        projectList.innerHTML = `
            <div class="status">

                <p>프로젝트를 불러올 수 없습니다.</p>

                <button type="button"
                        class="btn retry-btn">
                    다시 시도
                </button>

            </div>
        `;

    }

    else if (status === 'empty') {

        projectList.innerHTML = `
            <p class="status">
                표시할 프로젝트가 없습니다.
            </p>
        `;

    }

    else {

        projectList.innerHTML = repos
            .map(createCard)
            .join('');

    }

};


// =========================================
// 12. GitHub API 요청
// =========================================

const fetchProjects = async () => {

    setProjectState({
        status: 'loading'
    });


    try {

        const url =
            'https://api.github.com/users/haru1208/repos?sort=updated';

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`요청 실패: ${response.status}`);
        }

        const data = await response.json();


        // 선택한 저장소만 필터링
        const repos = data.filter((repo) => {

            return selectedRepos.includes(repo.name);

        });


        // 선택한 순서대로 정렬
        repos.sort((a, b) => {

            return selectedRepos.indexOf(a.name)
                - selectedRepos.indexOf(b.name);

        });


        setProjectState({

            status: repos.length === 0
                ? 'empty'
                : 'success',

            repos

        });


    } catch (error) {

        console.error(error);

        setProjectState({
            status: 'error'
        });

    }

};


// =========================================
// 13. 재시도 버튼
// =========================================

projectList.addEventListener('click', (event) => {

    if (event.target.classList.contains('retry-btn')) {

        fetchProjects();

    }

});


// =========================================
// 14. 페이지 열릴 때 프로젝트 불러오기
// =========================================

fetchProjects();
