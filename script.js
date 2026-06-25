// ==========================================
// STATE MANAGEMENT & DATA SEEDING
// ==========================================

// Global State
const state = {
    username: 'Mahasiswa',
    currentPageIndex: 'home',
    // Progress Tracking
    viewedMateri: {
        pengertian: false,
        manfaat: false,
        penerapan: false
    },
    miniQuizCompleted: false,
    reflectionCompleted: false,
    evaluasiScore: 0,
    evaluasiPassed: false,
    
    // Mini Quiz State
    currentMiniQIndex: 0,
    miniQuizUserScore: 0,
    
    // Evaluation Quiz State
    currentEvalIndex: 0,
    evalAnswers: Array(5).fill(null) // Stores index of selected answers
};

// Seeding Questions for Mini Quiz
const miniQuizQuestions = [
    {
        question: "Manakah di bawah ini yang merupakan 4 pilar literasi digital yang dirumuskan oleh Kominfo RI?",
        options: [
            "Digital Skills, Digital Ethics, Digital Culture, dan Digital Safety",
            "Digital Hacking, Digital Coding, Digital Gaming, dan Digital Banking",
            "Digital Commerce, Digital Design, Digital Blogging, dan Digital Posting",
            "Digital Learning, Digital Speaking, Digital Writing, dan Digital Reading"
        ],
        correct: 0,
        explanation: "Benar! Kominfo menetapkan 4 pilar utama literasi digital nasional, yaitu: Cakap (Skills), Etika (Ethics), Budaya (Culture), dan Aman (Safety) Digital."
    },
    {
        question: "Ketika Anda mendapatkan kiriman link undian gratis kuota internet dari nomor tidak dikenal di WA, tindakan paling bijak adalah...",
        options: [
            "Langsung mengklik link dan mengisi data pribadi agar tidak ketinggalan",
            "Mengirim kembali (forward) link tersebut ke grup angkatan biar ramai",
            "Mengabaikan tautan, memeriksa kevalidan informasi, dan tidak menyebarkannya",
            "Menghapus nomor tersebut namun diam-diam mengklik link-nya sendiri"
        ],
        correct: 2,
        explanation: "Tepat sekali! Menghindari mengklik tautan misterius mencegah phishing dan pencurian data pribadi (Digital Safety)."
    },
    {
        question: "Mengapa menyalin kutipan ide orang lain tanpa mencantumkan sumber (plagiarisme) dilarang dalam literasi akademis?",
        options: [
            "Karena membuat server kampus menjadi lambat saat mengupload tugas",
            "Karena melanggar etika digital akademis dan merugikan hak cipta intelektual penulis asli",
            "Karena dosen tidak suka membaca referensi yang terlalu banyak",
            "Karena Google akan mendeteksi dan menghapus akun email kampus Anda"
        ],
        correct: 1,
        explanation: "Luar biasa! Plagiarisme adalah pelanggaran serius terhadap kejujuran akademik dan hak kekayaan intelektual (Digital Ethics)."
    }
];

// Seeding Questions for Evaluation (UAS)
const evalQuestions = [
    {
        question: "Kemampuan individu dalam mengetahui, memahami, dan menggunakan perangkat keras serta perangkat lunak TIK dalam keseharian didefinisikan sebagai...",
        options: [
            "Digital Safety (Aman Digital)",
            "Digital Skills (Cakap Digital)",
            "Digital Ethics (Etika Digital)",
            "Digital Culture (Budaya Digital)"
        ],
        correct: 1
    },
    {
        question: "Berikut ini yang merupakan contoh penerapan Digital Ethics (Etika Digital) yang benar di lingkungan kampus adalah...",
        options: [
            "Mengakses jurnal internasional bajakan demi menghemat pengeluaran",
            "Menyalin jawaban tugas teman sekelas yang berprestasi dengan seizinnya",
            "Mengirim pesan teks ke dosen pada jam kerja menggunakan bahasa yang sopan dan terstruktur",
            "Menggunakan identitas samaran (anonim) untuk melontarkan kritik kasar di portal diskusi"
        ],
        correct: 2
    },
    {
        question: "Manakah tindakan di bawah ini yang paling aman untuk meningkatkan keamanan (Digital Safety) akun portal mahasiswa Anda?",
        options: [
            "Menuliskan password di stiker kertas lalu menempelkannya di belakang laptop",
            "Mengaktifkan Two-Factor Authentication (2FA) dan membedakan password setiap akun digital",
            "Menggunakan kata sandi sederhana seperti tanggal lahir agar mudah diingat",
            "Berbagi password dengan teman sekamar agar bisa saling memantau nilai kuliah"
        ],
        correct: 1
    },
    {
        question: "Pilar Digital Culture (Budaya Digital) dalam literasi digital bertujuan untuk...",
        options: [
            "Membiasakan mahasiswa untuk membeli barang impor berkualitas via e-commerce",
            "Menanamkan wawasan kebangsaan, nilai-nilai Pancasila, dan kebhinekaan di ruang digital",
            "Mempercepat penyebaran video tarian modern yang sedang tren di media sosial",
            "Membuat grup obrolan tertutup khusus untuk kelompok etnis tertentu"
        ],
        correct: 1
    },
    {
        question: "Jika Anda menerima selembar infografis di grup WhatsApp yang mengklaim adanya perubahan jadwal libur semester secara mendadak, langkah utama untuk memverifikasi kebenaran informasi tersebut adalah...",
        options: [
            "Memercayainya langsung karena infografis tersebut memiliki logo kampus",
            "Mengecek kredibilitas info tersebut melalui situs web resmi institusi atau bertanya ke humas akademik resmi",
            "Membagikannya segera ke grup lain agar mahasiswa lain waspada",
            "Menunggu sampai teman dekat Anda memberikan konfirmasi pribadi"
        ],
        correct: 1
    }
];

// ==========================================
// INITIALIZATION & EVENT LISTENERS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Check & Init
    initTheme();

    // 2. Load User Profile
    initUserProfile();

    // 3. Setup Navigation & Routing
    initNavigation();

    // 4. Setup Mobile Sidebar Controls
    initMobileSidebar();

    // 5. Setup Materi Subtopics & Accordion
    initMateriControls();

    // 6. Setup Mini Quiz
    initMiniQuiz();

    // 7. Setup Reflection Journal
    initReflectionJournal();

    // 8. Setup Evaluation Quiz
    initEvaluationQuiz();
});

// ==========================================
// THEME SWITCHER
// ==========================================

function initTheme() {
    const themeToggleBtn = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';

    if (savedTheme === 'light') {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark');
        }
    });
}

// ==========================================
// USER PROFILE MANAGEMENT
// ==========================================

function initUserProfile() {
    const usernameInput = document.getElementById('usernameInput');
    const saveNameBtn = document.getElementById('saveNameBtn');
    
    // Load from LocalStorage
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
        state.username = savedUsername;
        updateUsernameUI();
    }

    saveNameBtn.addEventListener('click', () => {
        const inputVal = usernameInput.value.trim();
        if (inputVal) {
            state.username = inputVal;
            localStorage.setItem('username', inputVal);
            updateUsernameUI();
            
            // Success micro-feedback animation on button
            saveNameBtn.innerText = 'Tersimpan! ✓';
            saveNameBtn.style.backgroundColor = 'var(--color-success)';
            setTimeout(() => {
                saveNameBtn.innerText = 'Simpan';
                saveNameBtn.style.backgroundColor = '';
                usernameInput.value = '';
            }, 1500);
        }
    });
}

function updateUsernameUI() {
    document.getElementById('displayUsername').innerText = state.username;
    document.getElementById('certName').innerText = state.username.toUpperCase();
    
    // Set initial profile avatar letter
    const avatar = document.querySelector('.user-avatar');
    if (avatar) avatar.innerText = state.username.charAt(0).toUpperCase();
}

// ==========================================
// NAVIGATION & ROUTING
// ==========================================

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-menu .nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPage = item.getAttribute('data-page');
            navigateTo(targetPage);
        });
    });

    // Hash routing support for reload/bookmark
    const handleHash = () => {
        const hash = window.location.hash.substring(1);
        if (hash) {
            const validPages = ['home', 'materi', 'aktivitas', 'evaluasi', 'referensi'];
            if (validPages.includes(hash)) {
                navigateTo(hash, false);
            }
        }
    };
    
    window.addEventListener('hashchange', handleHash);
    handleHash(); // Run on initial load
}

function navigateTo(pageId, updateHash = true) {
    // 1. Hide all pages
    const pages = document.querySelectorAll('.page-view');
    pages.forEach(page => page.classList.remove('active'));

    // 2. Show target page
    const targetPageEl = document.getElementById(`page-${pageId}`);
    if (targetPageEl) {
        targetPageEl.classList.add('active');
        state.currentPageIndex = pageId;
    }

    // 3. Update active nav menu state
    const navItems = document.querySelectorAll('.nav-menu .nav-item');
    navItems.forEach(item => {
        if (item.getAttribute('data-page') === pageId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // 4. Update window hash & title
    if (updateHash) {
        window.location.hash = pageId;
    }
    
    const pageTitleEl = document.getElementById('pageTitle');
    const titles = {
        home: 'Beranda',
        materi: 'Materi Belajar',
        aktivitas: 'Aktivitas & Kuis',
        evaluasi: 'Evaluasi Mandiri',
        referensi: 'Referensi'
    };
    if (pageTitleEl) pageTitleEl.innerText = titles[pageId] || 'Digital Smart';

    // 5. Scroll main content area back to top
    window.scrollTo(0, 0);
    document.querySelector('.main-content').scrollTo(0, 0);

    // 6. Close sidebar on mobile devices
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) sidebar.classList.remove('open');
}

// ==========================================
// MOBILE SIDEBAR DRAWER CONTROLS
// ==========================================

function initMobileSidebar() {
    const openBtn = document.getElementById('openSidebar');
    const closeBtn = document.getElementById('closeSidebar');
    const sidebar = document.querySelector('.sidebar');

    if (openBtn && closeBtn && sidebar) {
        openBtn.addEventListener('click', () => {
            sidebar.classList.add('open');
        });

        closeBtn.addEventListener('click', () => {
            sidebar.classList.remove('open');
        });

        // Close when clicking outside on mobile overlay (clicking the main-content)
        document.querySelector('.main-content').addEventListener('click', () => {
            if (sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }
        });
    }
}

// ==========================================
// PROGRESS TRACKING & SYSTEM UPDATE
// ==========================================

function updateProgressTracker() {
    // 1. Calculate modules progress (Materi)
    const viewedCount = Object.values(state.viewedMateri).filter(Boolean).length;
    document.getElementById('completedModules').innerText = `${viewedCount}/3`;

    // 2. Calculate activities progress (MiniQuiz + Reflection)
    let activityCount = 0;
    if (state.miniQuizCompleted) activityCount++;
    if (state.reflectionCompleted) activityCount++;
    document.getElementById('quizCompletedStatus').innerText = `${activityCount}/2`;

    // 3. Compute overall percentage
    // Total steps: 3 materi modules + 1 mini quiz + 1 reflection = 5 items
    const totalSteps = 5;
    const completedSteps = viewedCount + activityCount;
    const percentage = Math.round((completedSteps / totalSteps) * 100);

    document.getElementById('progressPercentage').innerText = `${percentage}%`;
    document.getElementById('progressBar').style.width = `${percentage}%`;
}

// ==========================================
// MATERI SUBTOPICS & ACCORDIONS
// ==========================================

function initMateriControls() {
    const tabBtns = document.querySelectorAll('.materi-tab');
    
    // Subtopic Tabs Selection
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const subId = btn.getAttribute('data-sub');
            switchSubtopic(subId);
        });
    });

    // Accordions (Case Studies)
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.accordion-item').forEach(accItem => {
                accItem.classList.remove('active');
                accItem.querySelector('.accordion-body').style.maxHeight = null;
            });

            // Open clicked item if it was closed
            if (!isActive) {
                item.classList.add('active');
                const body = item.querySelector('.accordion-body');
                body.style.maxHeight = body.scrollHeight + 'px';
            }
        });
    });

    // Checklist interactive updates in Benefits sidebar
    const checklistItems = document.querySelectorAll('.checklist-item');
    checklistItems.forEach(item => {
        item.addEventListener('change', () => {
            // Give user visual satisfaction, could add storage later if needed.
        });
    });
}

function switchSubtopic(subId) {
    // 1. Update Tab buttons
    const tabBtns = document.querySelectorAll('.materi-tab');
    tabBtns.forEach(btn => {
        if (btn.getAttribute('data-sub') === subId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // 2. Update Subtopic contents
    const subContents = document.querySelectorAll('.subtopic-content');
    subContents.forEach(content => {
        if (content.id === `sub-${subId}`) {
            content.classList.add('active');
        } else {
            content.classList.remove('active');
        }
    });

    // 3. Progress Tracking update
    state.viewedMateri[subId] = true;
    updateProgressTracker();
    
    // Auto-adjust active accordion heights if open
    const activeAccordionBody = document.querySelector('.accordion-item.active .accordion-body');
    if (activeAccordionBody) {
        activeAccordionBody.style.maxHeight = activeAccordionBody.scrollHeight + 'px';
    }

    // Scroll page back to top tab level
    const container = document.querySelector('.materi-tabs-container');
    if (container) container.scrollIntoView({ behavior: 'smooth' });
}

// ==========================================
// WORKSHOP / MINI QUIZ LOGIC
// ==========================================

function initMiniQuiz() {
    loadMiniQuizQuestion();

    document.getElementById('nextMiniQBtn').addEventListener('click', () => {
        state.currentMiniQIndex++;
        if (state.currentMiniQIndex < miniQuizQuestions.length) {
            loadMiniQuizQuestion();
        } else {
            // End quiz
            document.getElementById('mini-quiz-box').classList.add('hidden');
            document.getElementById('mini-quiz-result').classList.remove('hidden');
            document.getElementById('miniQuizScore').innerText = `${state.miniQuizUserScore}/${miniQuizQuestions.length}`;
            
            // Save state & Update progress
            state.miniQuizCompleted = true;
            updateProgressTracker();
        }
    });

    document.getElementById('restartMiniQuizBtn').addEventListener('click', () => {
        state.currentMiniQIndex = 0;
        state.miniQuizUserScore = 0;
        document.getElementById('mini-quiz-result').classList.add('hidden');
        document.getElementById('mini-quiz-box').classList.remove('hidden');
        loadMiniQuizQuestion();
    });
}

function loadMiniQuizQuestion() {
    const qData = miniQuizQuestions[state.currentMiniQIndex];
    document.getElementById('miniQNum').innerText = `Soal ${state.currentMiniQIndex + 1} dari ${miniQuizQuestions.length}`;
    document.getElementById('miniQuestion').innerText = qData.question;
    
    const optionsContainer = document.getElementById('miniOptions');
    optionsContainer.innerHTML = '';
    
    // Hide feedback box
    document.getElementById('miniFeedback').classList.add('hidden');

    qData.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = optText;
        btn.addEventListener('click', () => handleMiniQuizSelection(idx));
        optionsContainer.appendChild(btn);
    });
}

function handleMiniQuizSelection(selectedIdx) {
    const qData = miniQuizQuestions[state.currentMiniQIndex];
    const optionBtns = document.querySelectorAll('#miniOptions .option-btn');
    
    // Disable all option buttons to prevent multiple clicks
    optionBtns.forEach(btn => btn.disabled = true);

    const feedbackBox = document.getElementById('miniFeedback');
    const feedbackIcon = document.getElementById('feedbackIcon');
    const feedbackText = document.getElementById('feedbackText');
    
    feedbackBox.classList.remove('hidden');
    feedbackText.innerText = qData.explanation;

    if (selectedIdx === qData.correct) {
        optionBtns[selectedIdx].classList.add('selected-correct');
        feedbackIcon.innerText = '✅ Benar!';
        feedbackIcon.className = 'feedback-status correct';
        state.miniQuizUserScore++;
    } else {
        optionBtns[selectedIdx].classList.add('selected-wrong');
        optionBtns[qData.correct].classList.add('selected-correct'); // highlight correct one
        feedbackIcon.innerText = '❌ Salah';
        feedbackIcon.className = 'feedback-status wrong';
    }
}

// ==========================================
// REFLECTION JOURNAL LOGIC
// ==========================================

function initReflectionJournal() {
    const saveBtn = document.getElementById('saveReflectionBtn');
    const textInput = document.getElementById('reflectionInput');
    
    // Load existing reflections
    loadReflectionsList();

    saveBtn.addEventListener('click', () => {
        const text = textInput.value.trim();
        if (text.length < 30) {
            alert('Silakan tulis refleksi Anda minimal 30 kata agar dapat dianalisis lebih mendalam.');
            return;
        }

        // Get array from storage
        let reflections = JSON.parse(localStorage.getItem('reflections')) || [];
        
        // Add new entry
        reflections.unshift({
            id: Date.now(),
            date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
            content: text
        });

        localStorage.setItem('reflections', JSON.stringify(reflections));
        textInput.value = '';

        // Success animation on button
        saveBtn.innerText = 'Refleksi Disimpan! ✓';
        saveBtn.style.backgroundColor = 'var(--color-success)';
        setTimeout(() => {
            saveBtn.innerText = 'Simpan Refleksi';
            saveBtn.style.backgroundColor = '';
        }, 1500);

        // Update state & UI
        state.reflectionCompleted = true;
        updateProgressTracker();
        loadReflectionsList();
    });
}

function loadReflectionsList() {
    const listContainer = document.getElementById('reflectionsList');
    const noMsg = document.getElementById('noReflectionsMsg');
    const reflections = JSON.parse(localStorage.getItem('reflections')) || [];

    if (reflections.length === 0) {
        listContainer.innerHTML = '';
        noMsg.classList.remove('hidden');
        state.reflectionCompleted = false;
    } else {
        noMsg.classList.add('hidden');
        state.reflectionCompleted = true;
        listContainer.innerHTML = '';

        reflections.forEach(item => {
            const card = document.createElement('div');
            card.className = 'reflection-item-card';
            card.innerHTML = `
                <div class="reflection-meta">
                    <span class="reflection-date">📅 ${item.date}</span>
                    <button class="reflection-delete-btn" onclick="deleteReflection(${item.id})">Hapus</button>
                </div>
                <p class="reflection-text">${escapeHTML(item.content)}</p>
            `;
            listContainer.appendChild(card);
        });
    }
    updateProgressTracker();
}

// Global scope binding for delete function
window.deleteReflection = function(id) {
    if (confirm('Apakah Anda yakin ingin menghapus catatan refleksi ini?')) {
        let reflections = JSON.parse(localStorage.getItem('reflections')) || [];
        reflections = reflections.filter(item => item.id !== id);
        localStorage.setItem('reflections', JSON.stringify(reflections));
        loadReflectionsList();
    }
};

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// ==========================================
// EVALUATION MANDIRI (UAS TEST) LOGIC
// ==========================================

function initEvaluationQuiz() {
    const startBtn = document.getElementById('startEvalBtn');
    const prevBtn = document.getElementById('evalPrevBtn');
    const nextBtn = document.getElementById('evalNextBtn');
    const restartBtn = document.getElementById('restartEvalBtn');
    const showCertBtn = document.getElementById('showCertificateBtn');

    startBtn.addEventListener('click', () => {
        document.getElementById('eval-intro-card').classList.add('hidden');
        document.getElementById('eval-active-card').classList.remove('hidden');
        state.currentEvalIndex = 0;
        state.evalAnswers = Array(evalQuestions.length).fill(null);
        loadEvalQuestion();
    });

    prevBtn.addEventListener('click', () => {
        if (state.currentEvalIndex > 0) {
            state.currentEvalIndex--;
            loadEvalQuestion();
        }
    });

    nextBtn.addEventListener('click', () => {
        // Validate that an answer is selected
        if (state.evalAnswers[state.currentEvalIndex] === null) {
            alert('Silakan pilih salah satu jawaban terlebih dahulu sebelum melanjutkan.');
            return;
        }

        if (state.currentEvalIndex < evalQuestions.length - 1) {
            state.currentEvalIndex++;
            loadEvalQuestion();
        } else {
            // End Evaluation
            finishEvaluation();
        }
    });

    restartBtn.addEventListener('click', () => {
        document.getElementById('eval-result-card').classList.add('hidden');
        document.getElementById('certificatePanel').classList.add('hidden');
        document.getElementById('eval-intro-card').classList.remove('hidden');
    });

    showCertBtn.addEventListener('click', () => {
        const certPanel = document.getElementById('certificatePanel');
        certPanel.classList.remove('hidden');
        
        // Auto-set the current Date in Bahasa format
        const today = new Date();
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        document.getElementById('certDate').innerText = today.toLocaleDateString('id-ID', options);
        
        certPanel.scrollIntoView({ behavior: 'smooth' });
    });
}

function loadEvalQuestion() {
    const qData = evalQuestions[state.currentEvalIndex];
    const totalQ = evalQuestions.length;
    
    // Update Header Text & Progress Bar
    document.getElementById('evalCurrentIndex').innerText = state.currentEvalIndex + 1;
    document.getElementById('evalTotalCount').innerText = totalQ;
    const progressPercent = ((state.currentEvalIndex + 1) / totalQ) * 100;
    document.getElementById('evalBar').style.width = `${progressPercent}%`;

    // Load Question Text
    document.getElementById('evalQuestionText').innerText = qData.question;

    // Load options
    const container = document.getElementById('evalOptionsContainer');
    container.innerHTML = '';

    qData.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'eval-option-btn';
        if (state.evalAnswers[state.currentEvalIndex] === idx) {
            btn.classList.add('selected');
        }
        btn.innerText = optText;
        btn.addEventListener('click', () => {
            // Save answer
            state.evalAnswers[state.currentEvalIndex] = idx;
            // Redraw options to highlight selected
            document.querySelectorAll('.eval-option-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
        container.appendChild(btn);
    });

    // Control navigation buttons states
    const prevBtn = document.getElementById('evalPrevBtn');
    const nextBtn = document.getElementById('evalNextBtn');
    
    prevBtn.disabled = state.currentEvalIndex === 0;
    
    if (state.currentEvalIndex === totalQ - 1) {
        nextBtn.innerText = 'Selesai & Kumpulkan';
    } else {
        nextBtn.innerText = 'Selanjutnya';
    }
}

function finishEvaluation() {
    // 1. Calculate Score
    let correctCount = 0;
    evalQuestions.forEach((q, idx) => {
        if (state.evalAnswers[idx] === q.correct) {
            correctCount++;
        }
    });

    const totalQ = evalQuestions.length;
    const scorePercentage = Math.round((correctCount / totalQ) * 100);
    state.evaluasiScore = scorePercentage;
    state.evaluasiPassed = scorePercentage >= 80; // Pass threshold 80% (4 out of 5)

    // 2. Hide active view, show result view
    document.getElementById('eval-active-card').classList.add('hidden');
    document.getElementById('eval-result-card').classList.remove('hidden');

    // 3. Trigger SVG circular chart animation
    const circle = document.getElementById('circleProgress');
    const textPercent = document.getElementById('scorePercentVal');
    
    // Set circle stroke dash-array: (percentage, 100)
    circle.style.strokeDasharray = `${scorePercentage}, 100`;
    textPercent.textContent = `${scorePercentage}%`;
    document.getElementById('scoreFractionVal').innerText = `${correctCount}/${totalQ}`;

    // 4. Update UI Feedback and button modes based on success
    const fbText = document.getElementById('evalFeedbackText');
    const showCertBtn = document.getElementById('showCertificateBtn');

    if (state.evaluasiPassed) {
        fbText.innerHTML = `Selamat <strong>${state.username}</strong>! Anda dinyatakan <strong>LULUS</strong> ujian evaluasi literasi digital ini dengan nilai yang sangat baik.`;
        showCertBtn.classList.remove('hidden');
        // Ensure Certificate displays the correct name if changed
        document.getElementById('certName').innerText = state.username.toUpperCase();
    } else {
        fbText.innerHTML = `Maaf <strong>${state.username}</strong>, Anda belum mencapai batas kelulusan minimal (80%). Silakan mengulangi membaca materi dan mencoba kuis kembali.`;
        showCertBtn.classList.add('hidden');
    }
}
