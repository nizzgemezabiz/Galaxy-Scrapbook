document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. CONFIGURATION & STATE ---
    const CORRECT_PIN = "280808";
    let pinAttempts = 0;
    
    const openingTexts = [
        "Halo Najla.",
        "Hari ini adalah salah satu hari yang layak dirayakan.",
        "Ada banyak usaha, doa, dan kerja keras di balik pencapaian ini.",
        "Dan sekarang, semua itu membawamu ke sebuah langkah baru.",
        "Selamat karena berhasil diterima di Alfa."
    ];

    const scrapbookCaptions = [
        "Setiap langkah adalah pelajaran.", "Mimpi yang kini menjadi nyata.",
        "Proses yang membentuk ketangguhan.", "Tidak ada usaha yang mengkhianati hasil.",
        "Menembus batas keraguan.", "Berjalan maju dengan penuh keyakinan.",
        "Air mata dan tawa dalam satu perjalanan.", "Membuktikan bahwa kamu bisa.",
        "Sebuah babak baru telah menanti.", "Keberanian untuk terus melangkah.",
        "Menyimpan harapan dalam setiap doa.", "Kegigihan yang tak pernah pudar.",
        "Melihat ke belakang dengan senyuman.", "Mengukir sejarahmu sendiri.",
        "Alfa, sebuah awal yang gemilang."
    ];

    const timelineMilestones = [
        "Sebuah Harapan Dimulai", "Mengumpulkan Tekad", "Mulai Mempelajari Hal Baru",
        "Melewati Malam-Malam Panjang", "Menghadapi Keraguan Diri", "Bangkit dari Kegagalan",
        "Menemukan Ritme Belajar", "Mengikuti Proses Seleksi", "Menunggu dengan Penuh Harap",
        "Diterima di Alfa"
    ];

    const traits = [
        "Semangat pantang menyerah","Ketulusan hati","Kerja keras tiada henti","Dedikasi tinggi","Fokus pada tujuan",
        "Kebaikan hati","Rasa tanggung jawab","Kemandirian","Pikiran positif","Kreativitas",
        "Ketekunan belajar","Keberanian mencoba","Kemampuan adaptasi","Kesabaran","Kejujuran",
        "Kedisiplinan","Empati","Daya juang","Inisiatif","Visi yang jelas",
        "Ketangguhan mental","Kerendahan hati","Sikap optimis","Keingintahuan","Kemampuan problem solving",
        "Kepercayaan diri","Ketenangan","Sikap kooperatif","Ketelitian","Komitmen",
        "Keteguhan hati","Rasa syukur","Sikap suportif","Kemampuan mendengar","Daya ingat kuat",
        "Inovatif","Sikap asertif","Kemampuan analisis","Loyalitas","Ketangkasan",
        "Daya imajinasi","Keuletan","Kecerdasan emosional","Kemampuan komunikasi","Sikap respek",
        "Keandalan","Kemauan berkembang","Rasa ingin maju","Pandangan luas","Ketajaman intuisi",
        "Sikap profesional","Integritas","Konsistensi","Sikap pantang mengeluh","Kemampuan manajemen waktu",
        "Daya kritis","Keceriaan","Sikap toleran","Keluwesan bergaul","Daya cipta",
        "Fokus pada solusi","Ketegasan","Kemampuan observasi","Rasa percaya","Sikap proaktif",
        "Daya serap ilmu","Kepedulian","Sikap gigih","Kemampuan memotivasi","Kekuatan niat",
        "Sikap bijaksana","Kemandirian berpikir","Rasa hormat","Kemampuan berkolaborasi","Kecerdasan logika",
        "Sikap pantang mundur","Kestabilan emosi","Daya refleksi","Keberanian bermimpi","Sikap apresiatif",
        "Keahlian teknis","Rasa cinta pada proses","Kemampuan negosiasi","Sikap rendah hati","Daya tahan",
        "Kecermatan","Sikap responsif","Kemampuan persuasi","Kekuatan karakter","Sikap tekun",
        "Daya kreasi","Keterbukaan pikiran","Sikap disiplin ilmu","Kemampuan menginspirasi","Keberanian bertindak",
        "Sikap tawakal","Kesadaran diri","Daya sintesis","Keberanian mengambil risiko","Kualitas kepemimpinan"
    ];

    // --- 2. GALAXY DECORATIONS GENERATOR ---
    function createDecorations() {
        const starsContainer = document.getElementById("stars-container");
        const sakuraContainer = document.getElementById("sakura-container");
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;

        // Create Stars
        for (let i = 0; i < 150; i++) {
            let star = document.createElement("div");
            star.className = "star";
            star.style.width = Math.random() * 3 + "px";
            star.style.height = star.style.width;
            star.style.left = Math.random() * screenWidth + "px";
            star.style.top = Math.random() * screenHeight * 3 + "px"; // Spreads across scrolling area
            star.style.animationDuration = Math.random() * 3 + 1 + "s";
            star.style.animationDelay = Math.random() * 2 + "s";
            starsContainer.appendChild(star);
        }

        // Create Sakura
        for (let i = 0; i < 30; i++) {
            let sakura = document.createElement("div");
            sakura.className = "sakura";
            sakura.style.width = Math.random() * 10 + 5 + "px";
            sakura.style.height = Math.random() * 15 + 10 + "px";
            sakura.style.left = Math.random() * screenWidth + "px";
            sakura.style.animationDuration = Math.random() * 5 + 5 + "s";
            sakura.style.animationDelay = Math.random() * 5 + "s";
            sakuraContainer.appendChild(sakura);
        }

        // Shooting Stars Interval
        setInterval(() => {
            let shoot = document.createElement("div");
            shoot.className = "shooting-star";
            shoot.style.top = Math.random() * (screenHeight / 2) + "px";
            shoot.style.left = Math.random() * screenWidth + "px";
            starsContainer.appendChild(shoot);
            setTimeout(() => shoot.remove(), 3000);
        }, 4000);
    }
    createDecorations();

    // --- 3. AUTHENTICATION LOGIC ---
    const pinInput = document.getElementById("pin-input");
    const pinSubmit = document.getElementById("pin-submit");
    const pinMessage = document.getElementById("pin-message");
    const authScreen = document.getElementById("auth-screen");
    const mainContent = document.getElementById("main-content");
    const audioControls = document.getElementById("audio-controls");
    const audio = document.getElementById("bg-audio");

    function handleAuth() {
        const value = pinInput.value;
        if (value === CORRECT_PIN) {
            authScreen.style.opacity = "0";
            setTimeout(() => {
                authScreen.style.display = "none";
                mainContent.classList.remove("hidden");
                audioControls.classList.remove("hidden");
                playAudio();
                startOpeningSequence();
                
                // Initialize AOS after showing main content
                AOS.init({
                    duration: 1000,
                    once: false,
                    mirror: true
                });
            }, 1500);
        } else {
            pinAttempts++;
            if (pinAttempts === 1) {
                pinMessage.textContent = "Itu adalah tanggal lahir.";
            } else {
                pinMessage.textContent = "Kode PIN adalah 280808";
            }
            pinInput.value = "";
        }
    }

    pinSubmit.addEventListener("click", handleAuth);
    pinInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleAuth();
    });

    // --- 4. AUDIO CONTROLS ---
    const playPauseBtn = document.getElementById("play-pause-btn");
    const volumeSlider = document.getElementById("volume-slider");
    let isPlaying = false;

    function playAudio() {
        audio.volume = 0;
        audio.play().then(() => {
            isPlaying = true;
            // Fade in volume
            let vol = 0;
            let fadeInterval = setInterval(() => {
                if (vol < 0.5) {
                    vol += 0.05;
                    audio.volume = vol;
                    volumeSlider.value = vol;
                } else {
                    clearInterval(fadeInterval);
                }
            }, 200);
        }).catch(err => console.log("Audio autoplay restricted. User interaction required."));
    }

    playPauseBtn.addEventListener("click", () => {
        if (isPlaying) {
            audio.pause();
            playPauseBtn.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>'; // Play icon
        } else {
            audio.play();
            playPauseBtn.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>'; // Pause icon
        }
        isPlaying = !isPlaying;
    });

    volumeSlider.addEventListener("input", (e) => {
        audio.volume = e.target.value;
    });

    // --- 5. OPENING SEQUENCE (GSAP TYPEWRITER) ---
    function startOpeningSequence() {
        const typeText = document.getElementById("typewriter-text");
        const btn = document.getElementById("start-journey-btn");
        
        let tl = gsap.timeline({
            onComplete: () => {
                btn.classList.add("visible");
            }
        });

        openingTexts.forEach((text, index) => {
            tl.to(typeText, {
                duration: 0.5,
                opacity: 0,
                onComplete: () => { typeText.textContent = text; }
            })
            .to(typeText, { duration: 1.5, opacity: 1 })
            .to({}, { duration: 1.5 }); // pause
        });
    }

    document.getElementById("start-journey-btn").addEventListener("click", () => {
        document.getElementById("memory-scrapbook").scrollIntoView({ behavior: "smooth" });
    });

    // --- 6. DYNAMIC CONTENT INJECTION ---
    
    // Polaroids
    const shuffledCaptions = scrapbookCaptions.sort(() => 0.5 - Math.random());
    document.getElementById("cap1").textContent = shuffledCaptions[0];
    document.getElementById("cap2").textContent = shuffledCaptions[1];
    document.getElementById("cap3").textContent = shuffledCaptions[2];

    // Timeline
    const timelineContainer = document.querySelector(".constellation-timeline");
    timelineMilestones.forEach((milestone, index) => {
        const item = document.createElement("div");
        item.className = "timeline-item";
        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-line"></div>
            <div class="timeline-content">
                <h4>${milestone}</h4>
            </div>
        `;
        timelineContainer.appendChild(item);
    });

    // 100 Reasons
    const reasonsGrid = document.getElementById("reasons-grid");
    traits.forEach(trait => {
        const card = document.createElement("div");
        card.className = "reason-card";
        card.innerHTML = `<p class="reason-text">${trait}</p>`;
        reasonsGrid.appendChild(card);
    });

    // --- 7. SCROLL INTERACTIONS ---
    
    // Timeline Observer
    const timelineItems = document.querySelectorAll(".timeline-item");
    const observerOptions = { root: null, threshold: 0.5, rootMargin: "0px" };
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, observerOptions);
    timelineItems.forEach(item => timelineObserver.observe(item));

    // Special Congrats Reveal using GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    
    const bigTexts = gsap.utils.toArray('.big-text');
    bigTexts.forEach((text, i) => {
        gsap.to(text, {
            scrollTrigger: {
                trigger: text,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out"
        });
    });

    // Outro Sequence
    const outroTexts = gsap.utils.toArray('.outro-text');
    let outroTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#outro",
            start: "top 50%",
        }
    });
    outroTexts.forEach(text => {
        outroTl.to(text, { opacity: 1, y: -20, duration: 1.5, ease: "power2.out" })
               .to({}, { duration: 0.5 }); // delay
    });

    // --- 8. MAKE A WISH LOGIC ---
    const wishSubmit = document.getElementById("wish-submit");
    const wishInput = document.getElementById("wish-input");
    const wishMessage = document.getElementById("wish-message");

    wishSubmit.addEventListener("click", () => {
        if (wishInput.value.trim() !== "") {
            localStorage.setItem("najla_wish", wishInput.value);
            wishInput.value = "";
            wishMessage.textContent = "Harapanmu telah disimpan. Semoga semua langkah berikutnya berjalan dengan baik.";
            wishMessage.classList.remove("hidden-message");
            
            // Basic Particle Burst
            let rect = wishSubmit.getBoundingClientRect();
            for(let i=0; i<20; i++){
                let p = document.createElement("div");
                p.style.position = "fixed";
                p.style.left = rect.left + rect.width/2 + "px";
                p.style.top = rect.top + rect.height/2 + "px";
                p.style.width = "5px";
                p.style.height = "5px";
                p.style.background = "#E6E6FA";
                p.style.borderRadius = "50%";
                p.style.zIndex = 1000;
                document.body.appendChild(p);
                
                gsap.to(p, {
                    x: (Math.random() - 0.5) * 200,
                    y: (Math.random() - 0.5) * 200,
                    opacity: 0,
                    duration: 1,
                    onComplete: () => p.remove()
                });
            }
        }
    });
});
