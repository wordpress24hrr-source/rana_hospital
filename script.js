// ==================== MOBILE MENU TOGGLE ====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when a link is clicked
if (navMenu) {
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (hamburger) {
                hamburger.classList.remove('active');
            }
        });
    });
}

// ==================== APPOINTMENT FORM HANDLING ====================
const appointmentForm = document.getElementById('appointmentForm');

if (appointmentForm) {
    appointmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            age: document.getElementById('age').value,
            gender: document.getElementById('gender').value,
            doctor: document.getElementById('doctor').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            reason: document.getElementById('reason').value,
            symptoms: document.getElementById('symptoms').value,
        };

        // Validate form
        if (!validateAppointmentForm(formData)) {
            alert('Please fill all required fields correctly.');
            return;
        }

        // Log form data (In real scenario, send to server)
        console.log('Appointment Data:', formData);

        // Show success message
        showSuccessMessage('appointmentForm', 'formSuccess');

        // Reset form
        this.reset();

        // Redirect after 3 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 3000);
    });
}

// ==================== CONTACT FORM HANDLING ====================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = {
            name: document.getElementById('cname').value,
            email: document.getElementById('cemail').value,
            phone: document.getElementById('cphone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
            type: document.getElementById('type').value,
        };

        // Validate form
        if (!validateContactForm(formData)) {
            alert('Please fill all required fields correctly.');
            return;
        }

        // Log form data
        console.log('Contact Data:', formData);

        // Show success message
        showSuccessMessage('contactForm', 'contactFormSuccess');

        // Reset form
        this.reset();

        // Redirect after 3 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 3000);
    });
}

// ==================== FORM VALIDATION ====================
function validateAppointmentForm(data) {
    if (!data.name || !data.email || !data.phone || !data.age || !data.gender || 
        !data.doctor || !data.date || !data.time || !data.reason) {
        return false;
    }

    // Validate email
    if (!isValidEmail(data.email)) {
        return false;
    }

    // Validate phone
    if (!isValidPhone(data.phone)) {
        return false;
    }

    // Validate date is not in past
    const selectedDate = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
        alert('Please select a future date for your appointment.');
        return false;
    }

    return true;
}

function validateContactForm(data) {
    if (!data.name || !data.email || !data.phone || !data.subject || !data.message || !data.type) {
        return false;
    }

    if (!isValidEmail(data.email)) {
        return false;
    }

    if (!isValidPhone(data.phone)) {
        return false;
    }

    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

// ==================== SHOW SUCCESS MESSAGE ====================
function showSuccessMessage(formId, successId) {
    const form = document.getElementById(formId);
    const successMsg = document.getElementById(successId);
    
    if (form && successMsg) {
        form.style.display = 'none';
        successMsg.style.display = 'block';
    }
}

// ==================== SET MIN DATE FOR APPOINTMENT ====================
function setMinDateForAppointment() {
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const year = tomorrow.getFullYear();
        const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
        const day = String(tomorrow.getDate()).padStart(2, '0');
        
        dateInput.min = `${year}-${month}-${day}`;
    }
}

// Call on page load
document.addEventListener('DOMContentLoaded', () => {
    setMinDateForAppointment();
    setupScrollAnimation();
    setupActiveNavLink();
});

// ==================== SCROLL ANIMATION ====================
function setupScrollAnimation() {
    const elements = document.querySelectorAll('.feature-card, .service-item, .doctor-card, .testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// ==================== ACTIVE NAV LINK ====================
function setupActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ==================== SMOOTH SCROLLING ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ==================== PHONE NUMBER FORMATTING ====================
const phoneInputs = document.querySelectorAll('input[type="tel"]');
phoneInputs.forEach(input => {
    input.addEventListener('input', function() {
        // Remove non-numeric characters
        let value = this.value.replace(/\D/g, '');
        
        // Limit to 10 digits
        if (value.length > 10) {
            value = value.substring(0, 10);
        }
        
        // Format as XXX-XXX-XXXX
        if (value.length > 0) {
            if (value.length <= 3) {
                this.value = value;
            } else if (value.length <= 6) {
                this.value = value.substring(0, 3) + '-' + value.substring(3);
            } else {
                this.value = value.substring(0, 3) + '-' + value.substring(3, 6) + '-' + value.substring(6, 10);
            }
        }
    });
});

// ==================== CONTACT METHOD VALIDATION ====================
const appointmentForm2 = document.getElementById('appointmentForm');
if (appointmentForm2) {
    appointmentForm2.addEventListener('submit', function(e) {
        const phoneMethod = document.getElementById('phone-method');
        const emailMethod = document.getElementById('email-method');
        const whatsappMethod = document.getElementById('whatsapp-method');
        
        if (!phoneMethod.checked && !emailMethod.checked && !whatsappMethod.checked) {
            e.preventDefault();
            alert('Please select at least one preferred contact method.');
            return false;
        }
    });
}

// ==================== DARK MODE TOGGLE (Optional) ====================
function setupDarkMode() {
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        });

        // Check saved preference
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
        }
    }
}

// ==================== SCROLL TO TOP BUTTON ====================
function setupScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 95px;
        right: 25px;
        background-color: #087f5b;
        color: white;
        border: none;
        padding: 12px 15px;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        z-index: 999;
        font-size: 1.2rem;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(8, 127, 91, 0.3);
    `;

    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.backgroundColor = '#04523a';
        scrollBtn.style.transform = 'scale(1.1)';
    });

    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.backgroundColor = '#087f5b';
        scrollBtn.style.transform = 'scale(1)';
    });
}

// ==================== RANA HOSPITAL AI CHATBOT ENGINE ====================
function initAIChatbot() {
    // 1. Inject Chatbot HTML into DOM if not already present
    if (document.getElementById('ai-chatbot-container')) return;

    const chatbotHTML = `
    <div id="ai-chatbot-container">
        <!-- Floating Trigger Button -->
        <button id="chatbot-trigger" class="chatbot-trigger" aria-label="Open Rana AI Health Assistant">
            <div class="trigger-icon-wrap">
                <i class="fas fa-robot"></i>
                <span class="online-pulse"></span>
            </div>
            <div class="trigger-text">
                <span class="trigger-title">Rana AI Assistant</span>
                <span class="trigger-subtitle">24/7 Medical & Booking Helper</span>
            </div>
            <span class="trigger-badge" id="chatbot-badge">1</span>
        </button>

        <!-- Chatbot Modal Window -->
        <div id="chatbot-modal" class="chatbot-modal hidden" role="dialog" aria-label="Rana AI Health Assistant Chat Window">
            <!-- Header -->
            <div class="chatbot-header">
                <div class="bot-info">
                    <div class="bot-avatar">
                        <i class="fas fa-user-doctor"></i>
                        <span class="status-indicator"></span>
                    </div>
                    <div class="bot-details">
                        <h4>Dr. Rana AI Assistant</h4>
                        <p><i class="fas fa-circle live-dot"></i> Online • Instant Healthcare Helper</p>
                    </div>
                </div>
                <div class="header-actions">
                    <button id="chatbot-reset" title="Reset Chat" aria-label="Reset Conversation"><i class="fas fa-rotate-right"></i></button>
                    <button id="chatbot-close" title="Close Chat" aria-label="Close Chat Window"><i class="fas fa-xmark"></i></button>
                </div>
            </div>

            <!-- Emergency Alert Pill -->
            <div id="chatbot-emergency-alert" class="chatbot-emergency-alert hidden">
                <i class="fas fa-triangle-exclamation"></i>
                <div>
                    <strong>Emergency Hotline</strong>
                    <p>Call immediately: <a href="tel:01733220749"><strong>01733 220 749</strong></a></p>
                </div>
            </div>

            <!-- Messages Container -->
            <div id="chatbot-messages" class="chatbot-messages">
                <div class="chat-message bot-message">
                    <div class="msg-avatar"><i class="fas fa-user-doctor"></i></div>
                    <div class="msg-content">
                        <p>Hello! 👋 Welcome to <strong>Rana Hospital Kalka</strong>.</p>
                        <p>I am your <strong>AI Health & Booking Assistant</strong>. How can I assist you today?</p>
                        <div class="msg-timestamp">Just now</div>
                    </div>
                </div>

                <div class="chat-quick-actions" id="initial-quick-actions">
                    <button class="quick-chip" data-intent="appointment"><i class="fas fa-calendar-check"></i> Book Appointment</button>
                    <button class="quick-chip" data-intent="doctors"><i class="fas fa-user-md"></i> Doctor Timings</button>
                    <button class="quick-chip" data-intent="symptoms"><i class="fas fa-stethoscope"></i> Symptom Advice</button>
                    <button class="quick-chip" data-intent="lab"><i class="fas fa-vials"></i> Lab & X-Ray</button>
                    <button class="quick-chip" data-intent="emergency"><i class="fas fa-phone-volume"></i> Emergency Call</button>
                </div>
            </div>

            <!-- Typing Indicator -->
            <div id="chatbot-typing" class="chatbot-typing hidden">
                <div class="typing-dots">
                    <span></span><span></span><span></span>
                </div>
                <small>Dr. Rana AI is thinking...</small>
            </div>

            <!-- Footer Input -->
            <div class="chatbot-footer">
                <div class="chat-input-wrap">
                    <input type="text" id="chatbot-input" placeholder="Ask about OPD timings, doctors, symptoms..." autocomplete="off">
                    <button id="chatbot-mic" title="Voice Input" class="mic-btn"><i class="fas fa-microphone"></i></button>
                    <button id="chatbot-send" title="Send Message" class="send-btn"><i class="fas fa-paper-plane"></i></button>
                </div>
                <div class="chatbot-disclaimer">
                    <i class="fas fa-shield-halved"></i> AI provides medical guidance. In emergencies, call 01733 220 749.
                </div>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', chatbotHTML);

    // 2. DOM Elements
    const trigger = document.getElementById('chatbot-trigger');
    const modal = document.getElementById('chatbot-modal');
    const closeBtn = document.getElementById('chatbot-close');
    const resetBtn = document.getElementById('chatbot-reset');
    const sendBtn = document.getElementById('chatbot-send');
    const micBtn = document.getElementById('chatbot-mic');
    const inputField = document.getElementById('chatbot-input');
    const messagesContainer = document.getElementById('chatbot-messages');
    const typingIndicator = document.getElementById('chatbot-typing');
    const emergencyAlert = document.getElementById('chatbot-emergency-alert');
    const badge = document.getElementById('chatbot-badge');

    // State management
    let bookingState = {
        active: false,
        step: 0,
        doctor: '',
        day: '',
        name: '',
        phone: ''
    };

    // Toggle Modal
    trigger.addEventListener('click', () => {
        modal.classList.toggle('hidden');
        if (!modal.classList.contains('hidden')) {
            if (badge) badge.style.display = 'none';
            inputField.focus();
        }
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    // Reset Chat
    resetBtn.addEventListener('click', () => {
        bookingState = { active: false, step: 0, doctor: '', day: '', name: '', phone: '' };
        emergencyAlert.classList.add('hidden');
        messagesContainer.innerHTML = `
            <div class="chat-message bot-message">
                <div class="msg-avatar"><i class="fas fa-user-doctor"></i></div>
                <div class="msg-content">
                    <p>Chat reset! Hello 👋 I am <strong>Dr. Rana AI Assistant</strong>.</p>
                    <p>How can I help you today?</p>
                    <div class="msg-timestamp">${getTimeString()}</div>
                </div>
            </div>
            <div class="chat-quick-actions">
                <button class="quick-chip" data-intent="appointment"><i class="fas fa-calendar-check"></i> Book Appointment</button>
                <button class="quick-chip" data-intent="doctors"><i class="fas fa-user-md"></i> Doctor Timings</button>
                <button class="quick-chip" data-intent="symptoms"><i class="fas fa-stethoscope"></i> Symptom Advice</button>
                <button class="quick-chip" data-intent="lab"><i class="fas fa-vials"></i> Lab & X-Ray</button>
                <button class="quick-chip" data-intent="emergency"><i class="fas fa-phone-volume"></i> Emergency Call</button>
            </div>
        `;
        bindQuickChips();
    });

    // Helper: Current Time String
    function getTimeString() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    // Helper: Scroll Messages to Bottom
    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Append User Message
    function appendUserMessage(text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-message user-message';
        msgDiv.innerHTML = `
            <div class="msg-avatar"><i class="fas fa-user"></i></div>
            <div class="msg-content">
                <p>${escapeHTML(text)}</p>
                <div class="msg-timestamp">${getTimeString()}</div>
            </div>
        `;
        messagesContainer.appendChild(msgDiv);
        scrollToBottom();
    }

    // Append Bot Message
    function appendBotMessage(htmlContent, quickChipsHTML = '') {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-message bot-message';
        msgDiv.innerHTML = `
            <div class="msg-avatar"><i class="fas fa-user-doctor"></i></div>
            <div class="msg-content">
                ${htmlContent}
                <div class="msg-timestamp">${getTimeString()}</div>
            </div>
        `;
        messagesContainer.appendChild(msgDiv);

        if (quickChipsHTML) {
            const chipsDiv = document.createElement('div');
            chipsDiv.className = 'chat-quick-actions';
            chipsDiv.innerHTML = quickChipsHTML;
            messagesContainer.appendChild(chipsDiv);
            bindQuickChips();
        }

        scrollToBottom();
    }

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }

    // Handle Quick Chips
    function bindQuickChips() {
        const chips = messagesContainer.querySelectorAll('.quick-chip');
        chips.forEach(chip => {
            chip.removeEventListener('click', handleChipClick);
            chip.addEventListener('click', handleChipClick);
        });
    }

    function handleChipClick(e) {
        const chip = e.currentTarget;
        const intent = chip.getAttribute('data-intent');
        const text = chip.textContent.trim();
        if (intent) {
            appendUserMessage(text);
            processIntent(intent, text);
        }
    }

    // Process Message Sending
    function sendMessage() {
        const query = inputField.value.trim();
        if (!query) return;

        appendUserMessage(query);
        inputField.value = '';

        // Show typing indicator
        typingIndicator.classList.remove('hidden');
        scrollToBottom();

        setTimeout(() => {
            typingIndicator.classList.add('hidden');
            handleUserInput(query);
        }, 600);
    }

    sendBtn.addEventListener('click', sendMessage);
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Voice Input Simulation / Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        micBtn.addEventListener('click', () => {
            if (micBtn.classList.contains('listening')) {
                recognition.stop();
            } else {
                try {
                    recognition.start();
                    micBtn.classList.add('listening');
                    inputField.placeholder = "Listening... Speak now...";
                } catch(err) {
                    console.log('Speech recognition error:', err);
                }
            }
        });

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            inputField.value = transcript;
            micBtn.classList.remove('listening');
            inputField.placeholder = "Ask about OPD timings, doctors, symptoms...";
            sendMessage();
        };

        recognition.onerror = () => {
            micBtn.classList.remove('listening');
            inputField.placeholder = "Ask about OPD timings, doctors, symptoms...";
        };

        recognition.onend = () => {
            micBtn.classList.remove('listening');
            inputField.placeholder = "Ask about OPD timings, doctors, symptoms...";
        };
    } else {
        micBtn.addEventListener('click', () => {
            alert('Voice input is not supported by your browser. Please type your query.');
        });
    }

    // Primary AI Logic Engine
    function handleUserInput(query) {
        const q = query.toLowerCase();

        // 1. Check if user is in an active appointment booking wizard flow
        if (bookingState.active) {
            handleBookingFlow(query);
            return;
        }

        // 2. Emergency Detection
        const emergencyKeywords = ['chest pain', 'heart attack', 'bleeding', 'unconscious', 'stroke', 'accident', 'breathing issue', 'head injury', 'emergency', 'poison', 'fracture'];
        if (emergencyKeywords.some(kw => q.includes(kw))) {
            emergencyAlert.classList.remove('hidden');
            const alertHTML = `
                <p style="color: #dc2626; font-weight:700;"><i class="fas fa-triangle-exclamation"></i> URGENT MEDICAL NOTICE</p>
                <p>If you or someone with you is experiencing a medical emergency, please seek immediate emergency care!</p>
                <div class="bot-card-box" style="border-color: #fca5a5; background: #fff5f5;">
                    <strong style="color: #b91c1c;">24/7 Emergency Line: 01733 220 749</strong>
                    <p style="font-size:0.82rem; margin-top:4px; color:#7f1d1d;">Rana Hospital Main Gate Emergency Room is open 24 Hours a day on Old Kalka–Shimla Road.</p>
                    <a href="tel:01733220749" class="bot-action-btn" style="background:#dc2626; color:#ffffff;"><i class="fas fa-phone-alt"></i> Call Emergency Now</a>
                </div>
            `;
            appendBotMessage(alertHTML, `<button class="quick-chip" data-intent="doctors"><i class="fas fa-user-md"></i> Doctor Timings</button><button class="quick-chip" data-intent="appointment"><i class="fas fa-calendar-check"></i> Book Visit</button>`);
            return;
        }

        // Intent router
        if (q.includes('book') || q.includes('appointment') || q.includes('visit') || q.includes('consultation')) {
            startBookingWizard();
        } else if (q.includes('doctor') || q.includes('sushma') || q.includes('sapna') || q.includes('bassi') || q.includes('specialist')) {
            processIntent('doctors', query);
        } else if (q.includes('service') || q.includes('lab') || q.includes('x-ray') || q.includes('test') || q.includes('xray') || q.includes('blood')) {
            processIntent('lab', query);
        } else if (q.includes('time') || q.includes('hour') || q.includes('opd') || q.includes('open') || q.includes('schedule')) {
            processIntent('timings', query);
        } else if (q.includes('location') || q.includes('address') || q.includes('where') || q.includes('contact') || q.includes('phone') || q.includes('map')) {
            processIntent('location', query);
        } else if (q.includes('symptom') || q.includes('fever') || q.includes('cold') || q.includes('cough') || q.includes('pregnancy') || q.includes('child') || q.includes('baby') || q.includes('pain')) {
            processIntent('symptoms', query);
        } else if (q.includes('hi') || q.includes('hello') || q.includes('hey') || q.includes('greetings')) {
            appendBotMessage(`<p>Hello! How can I assist you with your health or hospital visit today?</p>`, 
                `<button class="quick-chip" data-intent="appointment"><i class="fas fa-calendar-check"></i> Book Appointment</button>
                 <button class="quick-chip" data-intent="doctors"><i class="fas fa-user-md"></i> Doctor Timings</button>
                 <button class="quick-chip" data-intent="emergency"><i class="fas fa-phone-volume"></i> Emergency</button>`);
        } else {
            // General AI Fallback response
            const fallbackHTML = `
                <p>Thank you for reaching out to Rana Hospital Kalka!</p>
                <p>I can help you with:</p>
                <ul style="margin-left: 18px; margin-bottom: 8px; font-size: 0.88rem;">
                    <li>📅 <strong>Booking consultations</strong></li>
                    <li>👨‍⚕️ <strong>Doctor profiles & OPD hours</strong></li>
                    <li>🩺 <strong>Symptom & specialist guidance</strong></li>
                    <li>🧪 <strong>Lab & Digital X-Ray tests</strong></li>
                </ul>
                <p>What would you like to know?</p>
            `;
            appendBotMessage(fallbackHTML, `
                <button class="quick-chip" data-intent="appointment"><i class="fas fa-calendar-check"></i> Book Appointment</button>
                <button class="quick-chip" data-intent="doctors"><i class="fas fa-user-md"></i> Doctor Profiles</button>
                <button class="quick-chip" data-intent="location"><i class="fas fa-location-dot"></i> Address & Phone</button>
            `);
        }
    }

    // Process Structured Intents
    function processIntent(intent, userQuery = '') {
        const q = userQuery.toLowerCase();

        if (intent === 'appointment') {
            startBookingWizard();
        } else if (intent === 'doctors') {
            const doctorsHTML = `
                <p><strong>Our Expert Medical Specialists:</strong></p>
                
                <div class="bot-card-box">
                    <strong>Dr. Sushma Rana</strong>
                    <p style="font-size:0.82rem; margin-bottom:4px;">Gynaecologist & Obstetrician</p>
                    <small>⏰ OPD: Mon-Sat (3:00 PM - 6:00 PM)</small>
                </div>
                
                <div class="bot-card-box">
                    <strong>Dr. Sapna Thakur Rana</strong>
                    <p style="font-size:0.82rem; margin-bottom:4px;">Paediatrician (Child Specialist)</p>
                    <small>⏰ OPD: Daily (10:00 AM - 2:00 PM)</small>
                </div>

                <div class="bot-card-box">
                    <strong>Dr. M. L. Bassi</strong>
                    <p style="font-size:0.82rem; margin-bottom:4px;">General Physician</p>
                    <small>⏰ OPD: Daily (9:00 AM-12:00 PM & 4:00 PM-8:00 PM)</small>
                </div>
            `;
            appendBotMessage(doctorsHTML, `
                <button class="quick-chip" data-intent="appointment"><i class="fas fa-calendar-check"></i> Book Consultation</button>
                <button class="quick-chip" data-intent="symptoms"><i class="fas fa-stethoscope"></i> Find Right Specialist</button>
            `);
        } else if (intent === 'symptoms') {
            let replyHTML = '';
            if (q.includes('preg') || q.includes('period') || q.includes('women') || q.includes('maternity')) {
                replyHTML = `
                    <p>🌸 For women's wellness, maternity, and gynaecology consultation, we recommend visiting <strong>Dr. Sushma Rana</strong> (Gynaecologist & Obstetrician).</p>
                    <p>⏰ OPD Hours: Mon-Sat (3:00 PM - 6:00 PM)</p>
                `;
            } else if (q.includes('child') || q.includes('baby') || q.includes('kid') || q.includes('vaccin') || q.includes('infant')) {
                replyHTML = `
                    <p>👶 For child health, vaccinations, and paediatric care, we recommend consulting <strong>Dr. Sapna Thakur Rana</strong> (Paediatrician).</p>
                    <p>⏰ OPD Hours: Daily (10:00 AM - 2:00 PM)</p>
                `;
            } else {
                replyHTML = `
                    <p>🩺 <strong>Symptom & Specialist Guidance:</strong></p>
                    <ul style="margin-left: 18px; margin-bottom:8px; font-size: 0.88rem;">
                        <li><strong>Fever, Cough, BP, Diabetes, Infection:</strong> Dr. M. L. Bassi (General Physician)</li>
                        <li><strong>Pregnancy, Maternity, PCOS:</strong> Dr. Sushma Rana (Gynaecologist)</li>
                        <li><strong>Child Fever, Vaccination, Growth:</strong> Dr. Sapna Thakur Rana (Paediatrician)</li>
                    </ul>
                `;
            }
            appendBotMessage(replyHTML, `<button class="quick-chip" data-intent="appointment"><i class="fas fa-calendar-check"></i> Book Appointment Now</button>`);
        } else if (intent === 'lab') {
            const labHTML = `
                <p>🧪 <strong>Diagnostic Laboratory & Digital X-Ray:</strong></p>
                <p>We provide in-house diagnostic services with fast and reliable medical test reports:</p>
                <ul style="margin-left: 18px; margin-bottom: 8px; font-size: 0.85rem;">
                    <li>Blood Testing & Pathology (CBC, Blood Sugar, Cholesterol)</li>
                    <li>High-Resolution Digital X-Ray</li>
                    <li>Urine & Biochemical Analysis</li>
                    <li>Routine ECG & Health Packages</li>
                </ul>
                <small>📍 Available daily from 8:00 AM to 8:00 PM</small>
            `;
            appendBotMessage(labHTML, `<button class="quick-chip" data-intent="location"><i class="fas fa-map-marker-alt"></i> Hospital Address</button><button class="quick-chip" data-intent="appointment"><i class="fas fa-calendar-check"></i> Book Visit</button>`);
        } else if (intent === 'timings') {
            const timingsHTML = `
                <p>⏰ <strong>Rana Hospital OPD & Working Hours:</strong></p>
                <div class="bot-card-box">
                    <p style="font-size:0.85rem; margin-bottom:4px;"><strong>Hospital OPD:</strong> Daily 10:00 AM - 10:00 PM</p>
                    <p style="font-size:0.85rem; margin-bottom:4px;"><strong>24/7 Emergency:</strong> Open Round the Clock (24/7)</p>
                    <p style="font-size:0.85rem; margin-bottom:0;"><strong>In-House Pharmacy:</strong> Daily 8:00 AM - 10:00 PM</p>
                </div>
            `;
            appendBotMessage(timingsHTML, `<button class="quick-chip" data-intent="appointment"><i class="fas fa-calendar-check"></i> Book Appointment</button>`);
        } else if (intent === 'location') {
            const locHTML = `
                <p>📍 <strong>Rana Hospital Kalka Address & Contact:</strong></p>
                <div class="bot-card-box">
                    <strong>Rana Hospital</strong>
                    <p style="font-size:0.82rem; margin: 4px 0;">Main Bazar, 518/B, Old Kalka–Shimla Road, near Canara Bank, Kalka, Haryana 133302</p>
                    <p style="font-size:0.85rem; color:#087f5b; margin-top:4px;"><strong>📞 Phone: 01733 220 749</strong></p>
                    <a href="contact.html" class="bot-action-btn"><i class="fas fa-compass"></i> View Directions Page</a>
                </div>
            `;
            appendBotMessage(locHTML, `<button class="quick-chip" data-intent="appointment"><i class="fas fa-calendar-check"></i> Book Visit</button>`);
        } else if (intent === 'emergency') {
            emergencyAlert.classList.remove('hidden');
            const emergencyHTML = `
                <p>🚑 <strong>24/7 Emergency & Medical Assistance</strong></p>
                <p>Our trauma and emergency unit is fully operational 24/7 in Kalka.</p>
                <div class="bot-card-box" style="border-color:#f87171; background:#fef2f2;">
                    <strong style="color:#b91c1c;">Emergency Desk: 01733 220 749</strong>
                    <a href="tel:01733220749" class="bot-action-btn" style="background:#dc2626; color:#ffffff;"><i class="fas fa-phone-alt"></i> Call Immediately</a>
                </div>
            `;
            appendBotMessage(emergencyHTML);
        }
    }

    // Interactive In-Chat Appointment Wizard
    function startBookingWizard() {
        bookingState = {
            active: true,
            step: 1,
            doctor: '',
            day: '',
            name: '',
            phone: ''
        };

        const wizardHTML = `
            <p>🗓️ <strong>In-Chat Quick Appointment Booking</strong></p>
            <p>Please select the doctor you wish to consult with:</p>
        `;
        const doctorChips = `
            <button class="quick-chip" data-booking-doc="Dr. Sushma Rana (Gynaecologist)"><i class="fas fa-user-md"></i> Dr. Sushma Rana</button>
            <button class="quick-chip" data-booking-doc="Dr. Sapna Thakur Rana (Paediatrician)"><i class="fas fa-user-md"></i> Dr. Sapna Thakur</button>
            <button class="quick-chip" data-booking-doc="Dr. M. L. Bassi (General Physician)"><i class="fas fa-user-md"></i> Dr. M. L. Bassi</button>
            <button class="quick-chip" data-booking-doc="First Available Doctor"><i class="fas fa-stethoscope"></i> Any Available Doctor</button>
        `;
        appendBotMessage(wizardHTML, doctorChips);
        bindBookingChips();
    }

    function bindBookingChips() {
        const chips = messagesContainer.querySelectorAll('[data-booking-doc], [data-booking-day]');
        chips.forEach(chip => {
            chip.addEventListener('click', (e) => {
                const btn = e.currentTarget;
                if (btn.hasAttribute('data-booking-doc')) {
                    bookingState.doctor = btn.getAttribute('data-booking-doc');
                    appendUserMessage(bookingState.doctor);
                    bookingState.step = 2;

                    const dayHTML = `<p>Great! You selected <strong>${bookingState.doctor}</strong>.</p><p>When would you like to schedule your visit?</p>`;
                    const dayChips = `
                        <button class="quick-chip" data-booking-day="Today"><i class="fas fa-calendar-day"></i> Today</button>
                        <button class="quick-chip" data-booking-day="Tomorrow"><i class="fas fa-calendar-plus"></i> Tomorrow</button>
                        <button class="quick-chip" data-booking-day="This Weekend"><i class="fas fa-calendar-week"></i> This Weekend</button>
                    `;
                    appendBotMessage(dayHTML, dayChips);
                    bindBookingChips();
                } else if (btn.hasAttribute('data-booking-day')) {
                    bookingState.day = btn.getAttribute('data-booking-day');
                    appendUserMessage(bookingState.day);
                    bookingState.step = 3;

                    const nameHTML = `<p>Got it! Scheduling for <strong>${bookingState.day}</strong>.</p><p>Please type your <strong>Full Name & Phone Number</strong> in the chat input below to complete the booking request.</p>`;
                    appendBotMessage(nameHTML);
                }
            });
        });
    }

    function handleBookingFlow(userInput) {
        if (bookingState.step === 3) {
            bookingState.name = userInput;
            const refCode = 'RANA-' + Math.floor(1000 + Math.random() * 9000);

            const confirmHTML = `
                <div class="bot-card-box" style="border-color: var(--primary-color); background: #f0fdf4;">
                    <strong style="color: var(--primary-dark);"><i class="fas fa-circle-check" style="color:#10b981;"></i> Appointment Request Received!</strong>
                    <p style="font-size:0.85rem; margin:6px 0 2px;"><strong>Ref Code:</strong> <span style="color:#087f5b; font-weight:800;">${refCode}</span></p>
                    <p style="font-size:0.82rem; margin-bottom:2px;"><strong>Doctor:</strong> ${bookingState.doctor}</p>
                    <p style="font-size:0.82rem; margin-bottom:2px;"><strong>Schedule:</strong> ${bookingState.day}</p>
                    <p style="font-size:0.82rem; margin-bottom:6px;"><strong>Patient Info:</strong> ${escapeHTML(bookingState.name)}</p>
                    <small style="color: var(--text-muted);">Our reception team will call you shortly on your number to confirm exact OPD token timing.</small>
                    <a href="appointments.html" class="bot-action-btn"><i class="fas fa-file-invoice"></i> View Appointments Page</a>
                </div>
            `;
            appendBotMessage(confirmHTML);

            // Reset booking wizard state
            bookingState.active = false;
            bookingState.step = 0;
        }
    }

    bindQuickChips();
}

// Initialize on page load
window.addEventListener('load', () => {
    setupScrollToTop();
    setupDarkMode();
    initAIChatbot();
});

// ==================== EMERGENCY CALL SHORTCUT ====================
const emergencyButton = document.querySelector('[href="tel:01733220749"]');
if (emergencyButton && window.innerWidth <= 768) {
    emergencyButton.style.position = 'fixed';
    emergencyButton.style.bottom = '20px';
    emergencyButton.style.left = '20px';
    emergencyButton.style.zIndex = '98';
}

