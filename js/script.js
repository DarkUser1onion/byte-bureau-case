// ========================================
// GLOBALS & UTILITIES
// ========================================

// Generate request ID with fallback
function generateRequestId() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return 'REQ-' + crypto.randomUUID().toUpperCase();
    }
    // Fallback for older browsers
    return 'REQ-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Get UTM parameters from URL
function getUTMParameters() {
    const params = new URLSearchParams(window.location.search);
    return {
        utm_source: params.get('utm_source') || '',
        utm_medium: params.get('utm_medium') || '',
        utm_campaign: params.get('utm_campaign') || '',
        utm_content: params.get('utm_content') || ''
    };
}

// ========================================
// GA4 EVENT TRACKING
// ========================================

// Track CTA button clicks
function trackCTAClick(buttonId, buttonName, pageSection) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'cta_click', {
            button_id: buttonId,
            button_name: buttonName,
            page_section: pageSection
        });
        console.log('GA4 Event: cta_click', { button_id: buttonId, button_name: buttonName, page_section: pageSection });
    }
}

// Track age filter selection
function trackAgeFilter(ageGroup) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'age_filter', {
            age_group: ageGroup,
            page_section: 'courses'
        });
        console.log('GA4 Event: age_filter', { age_group: ageGroup, page_section: 'courses' });
    }
}

// Track form start (first interaction)
let formStartTracked = false;
function trackFormStart() {
    if (!formStartTracked && typeof gtag !== 'undefined') {
        gtag('event', 'form_start', {
            form_id: 'contact_form'
        });
        console.log('GA4 Event: form_start', { form_id: 'contact_form' });
        formStartTracked = true;
    }
}

// Track lead generation
function trackGenerateLead(requestId, course) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'generate_lead', {
            lead_source: 'contact_form',
            request_id: requestId,
            course: course
        });
        console.log('GA4 Event: generate_lead', { lead_source: 'contact_form', request_id: requestId, course: course });
    }
}

// Track form error
function trackFormError(errorType) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'form_error', {
            error: errorType
        });
        console.log('GA4 Event: form_error', { error: errorType });
    }
}

// Track challenge complete
function trackChallengeComplete(score) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'challenge_complete', {
            score: score
        });
        console.log('GA4 Event: challenge_complete', { score: score });
    }
}

// ========================================
// MOBILE MENU
// ========================================

function initMobileMenu() {
    const burger = document.querySelector('.burger');
    const menu = document.querySelector('.menu');
    
    if (burger && menu) {
        burger.addEventListener('click', () => {
            menu.classList.toggle('active');
            
            // Animate burger icon
            const spans = burger.querySelectorAll('span');
            if (menu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(10px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!burger.contains(e.target) && !menu.contains(e.target)) {
                menu.classList.remove('active');
                const spans = burger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
}

// ========================================
// CTA BUTTONS EVENT TRACKING
// ========================================

function initCTATracking() {
    const ctaButtons = document.querySelectorAll('.cta-button');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            const buttonId = button.getAttribute('data-button-id');
            const buttonName = button.getAttribute('data-button-name');
            const pageSection = button.getAttribute('data-section');
            
            if (buttonId && buttonName && pageSection) {
                trackCTAClick(buttonId, buttonName, pageSection);
            }
        });
    });
}

// ========================================
// COURSES FILTER
// ========================================

function initCoursesFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const courseCards = document.querySelectorAll('.course-card-full');
    const noCoursesMessage = document.querySelector('.no-courses-message');
    
    if (filterButtons.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const ageGroup = button.getAttribute('data-age');
            trackAgeFilter(ageGroup);
            
            let visibleCount = 0;
            
            courseCards.forEach(card => {
                const minAge = parseInt(card.getAttribute('data-min-age'));
                const maxAge = parseInt(card.getAttribute('data-max-age'));
                
                if (ageGroup === 'all') {
                    card.style.display = 'block';
                    visibleCount++;
                } else if (ageGroup === '12-14') {
                    if (minAge <= 14 && maxAge >= 12) {
                        card.style.display = 'block';
                        visibleCount++;
                    } else {
                        card.style.display = 'none';
                    }
                } else if (ageGroup === '15-17') {
                    if (minAge <= 17 && maxAge >= 15) {
                        card.style.display = 'block';
                        visibleCount++;
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
            
            // Show/hide "no courses" message
            if (noCoursesMessage) {
                if (visibleCount === 0) {
                    noCoursesMessage.style.display = 'block';
                } else {
                    noCoursesMessage.style.display = 'none';
                }
            }
        });
    });
}

// ========================================
// CONTACT FORM
// ========================================

function initContactForm() {
    const form = document.getElementById('contact_form');
    if (!form) return;
    
    // Populate hidden fields
    const requestId = generateRequestId();
    const utm = getUTMParameters();
    
    document.getElementById('request_id').value = requestId;
    document.getElementById('utm_source').value = utm.utm_source;
    document.getElementById('utm_medium').value = utm.utm_medium;
    document.getElementById('utm_campaign').value = utm.utm_campaign;
    document.getElementById('utm_content').value = utm.utm_content;
    
    // Track form start on first input
    const formInputs = form.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', trackFormStart, { once: true });
    });
    
    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const messageDiv = document.getElementById('form-message');
        messageDiv.className = 'form-message';
        messageDiv.style.display = 'none';
        
        // Validate required fields
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const age = document.getElementById('age').value;
        const course = document.getElementById('course').value;
        const consent = document.getElementById('consent').checked;
        
        // Validation
        if (!name) {
            showFormMessage('error', 'Пожалуйста, укажите имя ребёнка');
            trackFormError('validation');
            return;
        }
        
        if (!phone && !email) {
            showFormMessage('error', 'Пожалуйста, укажите телефон или email');
            trackFormError('validation');
            return;
        }
        
        if (!age) {
            showFormMessage('error', 'Пожалуйста, выберите возраст');
            trackFormError('validation');
            return;
        }
        
        if (!course) {
            showFormMessage('error', 'Пожалуйста, выберите курс');
            trackFormError('validation');
            return;
        }
        
        if (!consent) {
            showFormMessage('error', 'Необходимо согласие на обработку данных');
            trackFormError('validation');
            return;
        }
        
        // Prepare form data as FormData (не требует preflight для CORS)
        const formData = new FormData();
        formData.append('name', name);
        formData.append('phone', phone);
        formData.append('email', email);
        formData.append('age', age);
        formData.append('course', course);
        formData.append('utm_source', utm.utm_source);
        formData.append('utm_medium', utm.utm_medium);
        formData.append('utm_campaign', utm.utm_campaign);
        formData.append('utm_content', utm.utm_content);
        
        // Submit to Google Apps Script с /exec (работает с FormData)
        const scriptURL = 'https://script.google.com/macros/s/AKfycby4JMDEP9hsHrGI8SlV2WJMweDyTnIBk7iFBDX8YuKC7bYgZ0VDImmP6RJFdu-yUgH_Lg/exec';
        
        try {
            const response = await fetch(scriptURL, {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                showFormMessage('success', `Готово! Заявка принята (${result.timestamp}). Мы свяжемся с вами в течение 24 часов.`);
                trackGenerateLead(course, course);
                
                // Reset form
                form.reset();
                
                // Re-populate UTM
                document.getElementById('utm_source').value = utm.utm_source;
                document.getElementById('utm_medium').value = utm.utm_medium;
                document.getElementById('utm_campaign').value = utm.utm_campaign;
                document.getElementById('utm_content').value = utm.utm_content;
            } else {
                showFormMessage('error', `Ошибка: ${result.error || 'Не удалось отправить заявку'}`);
                trackFormError('server');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            showFormMessage('error', 'Ошибка соединения. Пожалуйста, попробуйте позже или свяжитесь с нами по телефону.');
            trackFormError('network');
        }
    });
}

function showFormMessage(type, message) {
    const messageDiv = document.getElementById('form-message');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.display = 'block';
    
    // Scroll to message
    messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ========================================
// CHALLENGE PAGE
// ========================================

function initChallenge() {
    const challengesWrapper = document.getElementById('challenges');
    if (!challengesWrapper) return;
    
    let solvedCount = 0;
    const totalTasks = 5;
    
    const checkButtons = document.querySelectorAll('.check-btn');
    
    checkButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.challenge-card');
            const input = card.querySelector('.answer-input');
            const feedback = card.querySelector('.challenge-feedback');
            const correctAnswer = input.getAttribute('data-answer').trim().toLowerCase();
            const userAnswer = input.value.trim().toLowerCase();
            
            // Check if already solved
            if (card.classList.contains('solved')) {
                return;
            }
            
            // Normalize answers (remove extra spaces, case-insensitive)
            if (userAnswer === correctAnswer) {
                // Correct answer
                card.classList.add('solved');
                card.classList.remove('error');
                feedback.className = 'challenge-feedback success';
                feedback.textContent = '✓ Правильно!';
                input.disabled = true;
                button.disabled = true;
                button.textContent = 'Решено';
                
                solvedCount++;
                updateProgress();
                
                if (solvedCount === totalTasks) {
                    showSuccessMessage();
                }
            } else {
                // Wrong answer
                card.classList.add('error');
                feedback.className = 'challenge-feedback error';
                feedback.textContent = '✗ Неверно. Попробуйте ещё раз!';
            }
        });
    });
    
    function updateProgress() {
        const solvedCountElement = document.getElementById('solved-count');
        if (solvedCountElement) {
            solvedCountElement.textContent = solvedCount;
        }
    }
    
    function showSuccessMessage() {
        const successMessage = document.getElementById('success-message');
        const challengesWrapper = document.getElementById('challenges');
        
        if (successMessage && challengesWrapper) {
            challengesWrapper.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Track challenge completion
            trackChallengeComplete(5);
            
            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initCTATracking();
    initCoursesFilter();
    initContactForm();
    initChallenge();
    
    console.log('Byte Bureau website initialized');
});
