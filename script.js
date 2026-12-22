const videos = [
  "PoEXYrVWHSs",
  "uM18AEQH6W8",
  "4vmziAcFO-U",
  "MmGJFmS1DTU",
  "faaXzUNv6Gc",
  "XSJuUHtzxZY",
  "nlTmdb2pebs",
  "zpuWrG9RW6g",
  "4x0q-_nX8YE"
];

const videoGrid = document.getElementById("videoGrid");

videos.forEach((id, index) => {
  const card = document.createElement("article");
  card.className = "video-slide";
  card.innerHTML = `
    <a
      class="video-card video-link"
      href="https://www.youtube.com/shorts/${id}"
      target="_blank"
      rel="noopener"
      aria-label="Watch Apni Shiksha YouTube Short ${index + 1}">
      <img
        src="https://i.ytimg.com/vi/${id}/hqdefault.jpg"
        alt="Apni Shiksha YouTube Short ${index + 1}"
        loading="lazy"
        decoding="async">
      <span class="video-shade" aria-hidden="true"></span>
      <span class="video-number">SHORT ${String(index + 1).padStart(2, "0")}</span>
      <span class="video-play" aria-hidden="true">▶</span>
      <span class="video-open-label">Watch on YouTube ↗</span>
    </a>`;
  videoGrid.appendChild(card);
});

function initShortsSlider() {
  const counter = document.getElementById("shortsCounter");
  if (!window.jQuery || !jQuery.fn || !jQuery.fn.slick) {
    videoGrid.classList.add("slick-fallback");
    if (counter) counter.textContent = `1 / ${videos.length}`;
    return;
  }

  const $slider = jQuery(videoGrid);
  const updateCounter = (_event, slick, currentSlide = 0) => {
    if (counter) counter.textContent = `${currentSlide + 1} / ${slick.slideCount}`;
  };

  $slider.on("init reInit afterChange", updateCounter);
  $slider.slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: false,
    arrows: true,
    dots: true,
    swipe: true,
    swipeToSlide: true,
    touchThreshold: 12,
    speed: 420,
    cssEase: "cubic-bezier(.22,.61,.36,1)",
    adaptiveHeight: false,
    accessibility: true,
    prevArrow: '<button class="slick-prev" type="button" aria-label="Previous short">‹</button>',
    nextArrow: '<button class="slick-next" type="button" aria-label="Next short">›</button>',
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 680, settings: { slidesToShow: 1, arrows: true, dots: true } }
    ]
  });
}

initShortsSlider();

const translations = {
  en: {
    brandTag: "The Learning Space",
    navCourses: "Courses", navVideos: "Videos", navResults: "Results", navAbout: "About", navContact: "Contact",
    whatsapp: "WhatsApp",
    eyebrow: "JEE • NEET • BOARDS | Class 9th–12th",
    heroTitle: "Strong concepts. <em>Bright future.</em>",
    heroSub: "Learn difficult concepts through experiments, visuals and simple explanations with Pankaj Sir.",
    joinNow: "Join / Enquire on WhatsApp", watchVideos: "Watch Free Shorts",
    point1: "Experiment-based learning", point2: "Concept-first teaching", point3: "Bhopal, Madhya Pradesh",
    meetTeacher: "Learn with", teacherRole: "Teacher & Educator", experiments: "Experiments", classes: "Class 9–12",
    coursesKicker: "WHAT WE TEACH", coursesTitle: "Learning that builds a strong base.",
    coursesText: "From school fundamentals to competitive exam preparation, the focus stays on understanding why a concept works—not just memorising it.",
    jeeText: "Concept clarity, problem-solving mindset and strong fundamentals for engineering entrance preparation.",
    neetText: "Structured learning with clear explanations, visual understanding and exam-focused practice.",
    boards: "Boards", boardsText: "Class 9th to 12th learning support designed to strengthen concepts, confidence and exam readiness.",
    methodKicker: "OUR TEACHING METHOD", methodTitle: "We don’t just explain. We make concepts <span>visible.</span>",
    methodText: "Experiments and real-life examples help students connect theory with what actually happens around them. The aim is simple: understand deeply, remember naturally.",
    method1Title: "Observe", method1Text: "See the idea in action", method2Title: "Understand", method2Text: "Break it into simple logic", method3Title: "Apply", method3Text: "Use it in questions & exams",
    videosKicker: "FREE LEARNING", videosTitle: "Watch. Learn. Understand.", videosText: "Explore short educational videos from Apni Shiksha on YouTube and Instagram.", swipeHint: "Swipe or use arrows to explore shorts", youtubeCta: "Visit YouTube Channel", instagramReel: "Watch Instagram Reel",
    resultsKicker: "STUDENT PROGRESS", resultsTitle: "Results worth celebrating.", resultsText: "Add verified student names, classes, exams and scores here before publishing. The layout is ready for your real results.",
    sampleLabel: "Sample Result", result1Title: "Student Name", result1Text: "Class / Exam • Score or achievement", result2Title: "Student Name", result2Text: "Class / Exam • Score or achievement", result3Title: "Student Name", result3Text: "Class / Exam • Score or achievement",
    commentsKicker: "STUDENT COMMENTS", commentsTitle: "What students say", comment1: "“Add a real student comment here after receiving permission to publish it.”", comment2: "“Use this space for genuine feedback about teaching style, concepts or exam preparation.”", commentStudent: "— Student name, Class",
    aboutKicker: "MEET YOUR TEACHER", aboutTitle: "Learning with <span>Pankaj Sir</span>", aboutP1: "Apni Shiksha is a learning space for students preparing for JEE, NEET and school Boards from Class 9th to 12th.", aboutP2: "The teaching approach focuses on simple explanations, experiment-based learning and building strong conceptual roots so students can approach questions with confidence.", quote: "Strong roots create a bright future.",
    contactKicker: "START LEARNING", contactTitle: "Have a question about classes?", contactText: "Message Pankaj Sir directly on WhatsApp for class details, timings and enquiries.", chatWhatsapp: "Chat on WhatsApp", phone: "Phone", address: "Address", footerIntro: "Concept-first learning for JEE, NEET and Boards with simple explanations, visuals and experiments.", footerWhatsappLabel: "Have a question?", footerExplore: "Explore", footerContact: "Contact", footerLocation: "Location", footerFollow: "Follow Apni Shiksha", rights: "All rights reserved."
  },
  hi: {
    brandTag: "The Learning Space",
    navCourses: "Courses", navVideos: "Videos", navResults: "Results", navAbout: "About", navContact: "Contact",
    whatsapp: "WhatsApp",
    eyebrow: "JEE • NEET • BOARDS | Class 9th–12th",
    heroTitle: "Concept strong karo. <em>Future bright banao.</em>",
    heroSub: "Pankaj Sir ke saath experiments, visuals aur simple explanation se difficult concepts ko aasaan tarike se samjho.",
    joinNow: "WhatsApp par Enquire Karein", watchVideos: "Free Shorts Dekhein",
    point1: "Experiments ke saath learning", point2: "Concept-first teaching", point3: "Bhopal, Madhya Pradesh",
    meetTeacher: "Padhiye", teacherRole: "Teacher & Educator", experiments: "Experiments", classes: "Class 9–12",
    coursesKicker: "HUM KYA PADHATE HAIN", coursesTitle: "Aisi learning jo base strong banaye.",
    coursesText: "School fundamentals se competitive exam preparation tak, focus sirf yaad karne par nahi, concept kyun aur kaise kaam karta hai isko samajhne par hai.",
    jeeText: "Engineering entrance preparation ke liye clear concepts, problem-solving mindset aur strong fundamentals.",
    neetText: "Simple explanation, visual understanding aur exam-focused practice ke saath structured learning.",
    boards: "Boards", boardsText: "Class 9th se 12th tak concept, confidence aur exam readiness strong karne ke liye learning support.",
    methodKicker: "HAMARA TEACHING METHOD", methodTitle: "Sirf explain nahi karte. Concept ko <span>dikha kar samjhate hain.</span>",
    methodText: "Experiments aur real-life examples theory ko actual duniya se connect karte hain. Goal simple hai: deeply samjho aur naturally yaad rakho.",
    method1Title: "Observe", method1Text: "Concept ko action mein dekho", method2Title: "Understand", method2Text: "Simple logic mein break karo", method3Title: "Apply", method3Text: "Questions aur exams mein use karo",
    videosKicker: "FREE LEARNING", videosTitle: "Dekho. Seekho. Samjho.", videosText: "Apni Shiksha ke short educational videos YouTube aur Instagram par dekhiye.", swipeHint: "Shorts explore karne ke liye swipe karein ya arrows use karein", youtubeCta: "YouTube Channel Dekhein", instagramReel: "Instagram Reel Dekhein",
    resultsKicker: "STUDENT PROGRESS", resultsTitle: "Results jo celebrate karne layak hon.", resultsText: "Publish karne se pehle yahan verified student name, class, exam aur score add karein. Layout real results ke liye ready hai.",
    sampleLabel: "Sample Result", result1Title: "Student Name", result1Text: "Class / Exam • Score ya achievement", result2Title: "Student Name", result2Text: "Class / Exam • Score ya achievement", result3Title: "Student Name", result3Text: "Class / Exam • Score ya achievement",
    commentsKicker: "STUDENT COMMENTS", commentsTitle: "Students kya kehte hain", comment1: "“Permission lene ke baad yahan real student feedback add karein.”", comment2: "“Teaching style, concepts ya exam preparation ke genuine feedback ke liye yeh space use karein.”", commentStudent: "— Student name, Class",
    aboutKicker: "APNE TEACHER SE MILIYE", aboutTitle: "Padhiye <span>Pankaj Sir</span> ke saath", aboutP1: "Apni Shiksha, Class 9th se 12th tak ke students ke liye JEE, NEET aur school Boards ki learning space hai.", aboutP2: "Teaching approach simple explanations, experiment-based learning aur strong conceptual roots par focus karta hai, taaki students confidence ke saath questions solve kar saken.", quote: "Strong roots se hi bright future banta hai.",
    contactKicker: "LEARNING START KAREIN", contactTitle: "Classes ke baare mein kuch poochna hai?", contactText: "Class details, timings aur enquiry ke liye Pankaj Sir ko directly WhatsApp karein.", chatWhatsapp: "WhatsApp par Chat Karein", phone: "Phone", address: "Address", footerIntro: "JEE, NEET aur Boards ke liye simple explanations, visuals aur experiments ke saath concept-first learning.", footerWhatsappLabel: "Kuch poochna hai?", footerExplore: "Explore", footerContact: "Contact", footerLocation: "Location", footerFollow: "Apni Shiksha ko Follow Karein", rights: "All rights reserved."
  }
};

let currentLang = "en";
try { currentLang = localStorage.getItem("apniShikshaLang") || "en"; } catch (e) {}
const langSwitch = document.getElementById("langSwitch");

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "hi" ? "hi-Latn" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  langSwitch.textContent = lang === "en" ? "हिं / EN" : "EN / हिं";
  try { localStorage.setItem("apniShikshaLang", lang); } catch (e) {}
}

langSwitch.addEventListener("click", () => applyLanguage(currentLang === "en" ? "hi" : "en"));
applyLanguage(currentLang);

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
