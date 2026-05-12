// 문자 집합 정의
const CHARS = {
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    numbers: '0123456789',
    special: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

function ensureStylesheetLoaded() {
    const existing = document.querySelector('link[data-main-stylesheet]');
    if (!existing) return;

    // Heuristic: our CSS sets body padding-top to 80px (navbar height).
    const paddingTop = getComputedStyle(document.body).paddingTop;
    const looksUnstyled = paddingTop !== '80px';
    if (!looksUnstyled) return;

    const bustedHref = `style.css?cb=${Date.now()}`;
    if (existing.getAttribute('href') === bustedHref) return;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = bustedHref;
    link.setAttribute('data-main-stylesheet', '1');

    // Keep the original link; add a new one to override if the first was cached incorrectly.
    document.head.appendChild(link);
}

// 다국어 지원
const translations = {
    ko: {
        nav_id_gen: 'ID 생성기',
        nav_pwd_gen: '비밀번호 생성기',
        hero_title: '당신의 보안을 우리가 책임집니다',
        hero_subtitle: '강력한 암호화로 해킹부터 지켜드립니다',
        hero_btn_id: 'ID 생성하기',
        hero_btn_pwd: '비밀번호 생성하기',
        id_gen_title: 'ID 생성기',
        id_gen_desc: '안전하고 고유한 ID를 생성하세요',
        opt_number: '숫자 포함',
        opt_special: '특수문자 포함',
        opt_uppercase: '대문자 포함',
        id_length: 'ID 길이:',
        btn_generate_id: 'ID 생성',
        placeholder_id: '생성된 ID',
        btn_copy: '복사',
        pwd_gen_title: '비밀번호 생성기',
        pwd_gen_desc: '강력하고 안전한 비밀번호를 생성하세요',
        opt_pwd_number: '숫자 포함 (0-9)',
        opt_pwd_lower: '소문자 포함 (a-z)',
        opt_pwd_upper: '대문자 포함 (A-Z)',
        opt_pwd_special: '특수문자 포함',
        pwd_length: '비밀번호 길이:',
        btn_generate_pwd: '비밀번호 생성',
        placeholder_pwd: '생성된 비밀번호',
        strength_label: '비밀번호 강도:',
        strength_weak: '약함',
        strength_medium: '중간',
        strength_strong: '강함',
        footer_desc: '안전한 ID와 비밀번호를 생성하는 데 도움을 드립니다.',
        footer_quicklinks: '빠른 링크',
        footer_id_gen: 'ID 생성',
        footer_pwd_gen: '비밀번호 생성',
        footer_strength: '강도 확인',
        footer_resources: '참고 사항',
        footer_privacy: '개인정보처리방침',
        footer_terms: '이용약관',
        footer_contact: '문의하기',
        alert_generate: '먼저 생성해주세요.',
        alert_copy_success: '복사됨!',
        alert_no_option: '최소 하나의 문자 유형을 선택해주세요.',
        alert_copy_fallback: '클립보드에 복사되었습니다.'
    },
    en: {
        nav_id_gen: 'ID Generator',
        nav_pwd_gen: 'Password Generator',
        hero_title: 'Your Security, Our Priority',
        hero_subtitle: 'Bank-grade encryption that keeps hackers away',
        hero_btn_id: 'Generate ID',
        hero_btn_pwd: 'Generate Password',
        id_gen_title: 'ID Generator',
        id_gen_desc: 'Create unique and secure IDs',
        opt_number: 'Include Numbers',
        opt_special: 'Include Special Characters',
        opt_uppercase: 'Include Uppercase',
        id_length: 'ID Length:',
        btn_generate_id: 'Generate ID',
        placeholder_id: 'Generated ID',
        btn_copy: 'Copy',
        pwd_gen_title: 'Password Generator',
        pwd_gen_desc: 'Create strong and secure passwords',
        opt_pwd_number: 'Include Numbers (0-9)',
        opt_pwd_lower: 'Include Lowercase (a-z)',
        opt_pwd_upper: 'Include Uppercase (A-Z)',
        opt_pwd_special: 'Include Special Characters',
        pwd_length: 'Password Length:',
        btn_generate_pwd: 'Generate Password',
        placeholder_pwd: 'Generated Password',
        strength_label: 'Password Strength:',
        strength_weak: 'Weak',
        strength_medium: 'Medium',
        strength_strong: 'Strong',
        footer_desc: 'Helps you create secure IDs and passwords.',
        footer_quicklinks: 'Quick Links',
        footer_id_gen: 'ID Generation',
        footer_pwd_gen: 'Password Generation',
        footer_strength: 'Strength Check',
        footer_resources: 'Resources',
        footer_privacy: 'Privacy Policy',
        footer_terms: 'Terms of Service',
        footer_contact: 'Contact Us',
        alert_generate: 'Please generate first.',
        alert_copy_success: 'Copied!',
        alert_no_option: 'Please select at least one character type.',
        alert_copy_fallback: 'Copied to clipboard.'
    }
};

// 현재 언어 설정
let currentLang = localStorage.getItem('lang') || 'ko';

// 다크모드 설정
let isDarkMode = localStorage.getItem('theme') === 'dark';

// 다국어 적용 함수
function applyTranslations(lang) {
    const t = translations[lang];
    
    // data-i18n 속성을 가진 요소들의 텍스트 변경
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.textContent = t[key];
        }
    });

    // data-i18n-placeholder 속성을 가진 요소들의 placeholder 변경
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            el.placeholder = t[key];
        }
    });

    // 강도 텍스트 업데이트
    const strengthText = document.getElementById('strengthText');
    if (strengthText.textContent) {
        if (strengthText.textContent === '약함' || strengthText.textContent === 'Weak') {
            strengthText.textContent = t.strength_weak;
        } else if (strengthText.textContent === '중간' || strengthText.textContent === 'Medium') {
            strengthText.textContent = t.strength_medium;
        } else if (strengthText.textContent === '강함' || strengthText.textContent === 'Strong') {
            strengthText.textContent = t.strength_strong;
        }
    }

    // 언어 선택기 값 업데이트
    document.getElementById('languageSelect').value = lang;
}

// 다크모드 토글 함수
function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    
    // 아이콘 업데이트
    const themeIcon = document.querySelector('.theme-icon');
    themeIcon.textContent = isDarkMode ? '☀️' : '🌙';
}

// 언어 변경 이벤트 리스너
document.getElementById('languageSelect').addEventListener('change', function(e) {
    currentLang = e.target.value;
    localStorage.setItem('lang', currentLang);
    applyTranslations(currentLang);
});

// 다크모드 버튼 이벤트 리스너
document.getElementById('themeToggle').addEventListener('click', toggleTheme);

// 다국어 알림 메시지
function getAlertMessage(key) {
    return translations[currentLang][key] || translations.ko[key];
}

// ID 생성 함수
function generateId() {
    const length = parseInt(document.getElementById('idLength').value) || 10;
    const includeNumber = document.getElementById('includeNumber').checked;
    const includeSpecial = document.getElementById('includeSpecial').checked;
    const uppercase = document.getElementById('uppercase').checked;

    let chars = CHARS.lowercase;
    if (uppercase) chars += CHARS.uppercase;
    if (includeNumber) chars += CHARS.numbers;
    if (includeSpecial) chars += '!@#$%^&*';

    if (chars === CHARS.lowercase) {
        chars += CHARS.uppercase; // 최소 하나는 추가
    }

    let id = '';
    for (let i = 0; i < length; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    document.getElementById('idResult').value = id;
}

// 비밀번호 생성 함수
function generatePassword() {
    const length = parseInt(document.getElementById('pwdLengthRange').value) || 16;
    const includeNumber = document.getElementById('pwdIncludeNumber').checked;
    const includeLower = document.getElementById('pwdIncludeLower').checked;
    const includeUpper = document.getElementById('pwdIncludeUpper').checked;
    const includeSpecial = document.getElementById('pwdIncludeSpecial').checked;

    let chars = '';
    if (includeLower) chars += CHARS.lowercase;
    if (includeUpper) chars += CHARS.uppercase;
    if (includeNumber) chars += CHARS.numbers;
    if (includeSpecial) chars += CHARS.special;

    if (chars === '') {
        alert(getAlertMessage('alert_no_option'));
        return;
    }

    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    document.getElementById('pwdResult').value = password;
    calculateStrength(password);
}

// 비밀번호 강도 계산
function calculateStrength(password) {
    let score = 0;

    if (password.length >= 8) score += 20;
    if (password.length >= 12) score += 10;
    if (password.length >= 16) score += 10;

    if (/[a-z]/.test(password)) score += 15;
    if (/[A-Z]/.test(password)) score += 15;
    if (/[0-9]/.test(password)) score += 15;
    if (/[^a-zA-Z0-9]/.test(password)) score += 15;

    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');

    let color, text;

    const t = translations[currentLang];
    
    if (score < 40) {
        color = '#e74c3c';
        text = t.strength_weak;
    } else if (score < 70) {
        color = '#f39c12';
        text = t.strength_medium;
    } else {
        color = '#27ae60';
        text = t.strength_strong;
    }

    strengthFill.style.width = Math.min(score, 100) + '%';
    strengthFill.style.background = color;
    strengthText.textContent = text;
    strengthText.style.color = color;
}

// 클립보드 복사
function copyToClipboard(elementId) {
    const input = document.getElementById(elementId);
    
    if (!input.value) {
        alert(getAlertMessage('alert_generate'));
        return;
    }

    input.select();
    input.setSelectionRange(0, 99999);

    navigator.clipboard.writeText(input.value).then(() => {
        const btn = input.nextElementSibling;
        const originalText = btn.textContent;
        btn.textContent = getAlertMessage('alert_copy_success');
        btn.style.background = '#27ae60';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 1500);
    }).catch(() => {
        // 대체 방법
        document.execCommand('copy');
        alert(getAlertMessage('alert_copy_fallback'));
    });
}

// 이벤트 리스너 등록
document.getElementById('generateId').addEventListener('click', generateId);
document.getElementById('generatePwd').addEventListener('click', generatePassword);

// 비밀번호 슬라이더 이벤트
document.getElementById('pwdLengthRange').addEventListener('input', function() {
    document.getElementById('pwdLengthDisplay').textContent = this.value;
});

// 비밀번호 입력 시 강도 계산
document.getElementById('pwdResult').addEventListener('input', function() {
    calculateStrength(this.value);
});

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 스크롤 위치에 따른 네비게이션 활성화
function updateActiveNav() {
    const sections = ['home', 'id-generator', 'password-generator'];
    const scrollPos = window.scrollY + 100; // navbar 높이 고려
    
    for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
        
        if (section && navLink) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                // 모든 nav에서 active 클래스 제거
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                });
                navLink.classList.add('active');
            }
        }
    }
}

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    // 캐시/프록시 등으로 CSS가 잘못 로드되는 경우를 자동 복구
    ensureStylesheetLoaded();

    // 다국어 적용
    applyTranslations(currentLang);
    
    // 다크모드 초기화
    if (isDarkMode) {
        document.body.setAttribute('data-theme', 'dark');
    }
    
    // 초기 비밀번호 강도 계산
    calculateStrength('');
    
    // 초기 슬라이더 값 동기화
    const slider = document.getElementById('pwdLengthRange');
    if (slider) {
        document.getElementById('pwdLengthDisplay').textContent = slider.value;
    }
    
    // 다크모드 아이콘 초기화
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = isDarkMode ? '☀️' : '🌙';
    }
    
    // 스크롤 이벤트 리스너 등록
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // 초기 실행
});
