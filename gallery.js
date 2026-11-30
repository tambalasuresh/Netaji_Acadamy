/**
 * Dedicated Gallery Page Controller (gallery.html)
 * Powers Featured Banner Carousel, Category Filters, Showcase Grid, Bilingual Mode, and Lightbox Navigation
 */

const GALLERY_ITEMS = [
  {
    id: "banner-netaji",
    category: "banners",
    categoryLabel: "Official Banner",
    teCategoryLabel: "అధికారిక బ్యానర్",
    title: "Netaji Institute of Computer Education",
    teTitle: "నేతాజీ ఇన్‌స్టిట్యూట్ ఆఫ్ కంప్యూటర్ ఎడ్యుకేషన్",
    desc: "ISO 9001:2015 Certified — Software Courses (MS Office, C/C++, Java, Python, Tally), Hardware & Networking Diplomas, Spoken English & Computer Funda.",
    teDesc: "ISO 9001:2015 గుర్తింపు — సాఫ్ట్‌వేర్, హార్డ్‌వేర్ & నెట్‌వర్కింగ్ డిప్లొమాలు మరియు స్పోకన్ ఇంగ్లీష్.",
    src: "assets/banner-netaji-institute.jpg",
    contain: false,
    wide: true
  },
  {
    id: "banner-nice",
    category: "banners",
    categoryLabel: "Official Banner",
    teCategoryLabel: "అధికారిక బ్యానర్",
    title: "NICE Academy – Study Hall",
    teTitle: "నైస్ అకాడమీ – స్టడీ హాల్",
    desc: "Tuitions, Navodaya, Sainik, Gurukula, R.M.S, NMMS, Maths, Science, Foundation Classes & Special Tuitions for Failed Subjects (SSC, Inter, Diploma, B.Tech).",
    teDesc: "ట్యూషన్స్, నవోదయ, సైనిక్, గురుకుల, R.M.S, NMMS, ఫౌండేషన్ & ఫెయిల్ సబ్జెక్టులకు స్పెషల్ ట్యూషన్స్.",
    src: "assets/banner-nice-academy.jpg",
    contain: false,
    wide: false
  },
  {
    id: "banner-talent",
    category: "banners",
    categoryLabel: "Official Banner",
    teCategoryLabel: "అధికారిక బ్యానర్",
    title: "Netaji Talent Test with Prize Money",
    teTitle: "ప్రైజ్ మనీతో నేతాజీ టాలెంట్ టెస్ట్",
    desc: "Every Sunday 10 AM – 1 PM under NICE Academy. Cash Prizes ₹500 to ₹2,000, CC Camera Study Hall with Hostel & Free Career Guidance.",
    teDesc: "ప్రతి ఆదివారం ఉదయం 10 నుండి 1 వరకు — ₹500 నుండి ₹2,000 ప్రైజ్ మనీ & ఉచిత కెరీర్ గైడెన్స్.",
    src: "assets/banner-talent-test.jpg",
    contain: false,
    wide: false
  },
  {
    id: "founder-portrait",
    category: "founder",
    categoryLabel: "Founder & Director",
    teCategoryLabel: "వ్యవస్థాపకులు & డైరెక్టర్",
    title: "K. Narasappa, M.Tech",
    teTitle: "K. నరసప్ప, M.Tech",
    desc: "Founder & Director of Netaji Institute of Computer Education & NICE Academy – Study Hall, Adoni.",
    teDesc: "నేతాజీ ఇన్‌స్టిట్యూట్ ఆఫ్ కంప్యూటర్ ఎడ్యుకేషన్ & నైస్ అకాడమీ – స్టడీ హాల్ వ్యవస్థాపకులు.",
    src: "assets/founder-k-narasappa.jpg",
    contain: true,
    wide: false
  },
  {
    id: "nice-crest",
    category: "seals",
    categoryLabel: "Official Emblem",
    teCategoryLabel: "అధికారిక చిహ్నం",
    title: "Netaji & NICE Academy Emblem",
    teTitle: "నేతాజీ & నైస్ అకాడమీ చిహ్నం",
    desc: "Official circular emblem representing Netaji Institute of Computer Education (NICE), Adoni.",
    teDesc: "నేతాజీ ఇన్‌స్టిట్యూట్ ఆఫ్ కంప్యూటర్ ఎడ్యుకేషన్ (NICE) అధికారిక చిహ్నం.",
    src: "assets/nice-logo.png",
    contain: true,
    wide: false
  },
  {
    id: "iso-seal",
    category: "seals",
    categoryLabel: "Certification",
    teCategoryLabel: "గుర్తింపు ముద్ర",
    title: "ISO 9001 : 2015 Certified",
    teTitle: "ISO 9001 : 2015 గుర్తింపు",
    desc: "International ISO 9001:2015 Quality Management certification for structured computer education.",
    teDesc: "అంతర్జాతీయ ISO 9001:2015 నాణ్యతా ప్రమాణాల గుర్తింపు.",
    src: "assets/iso-badge.png",
    contain: true,
    wide: false
  },
  {
    id: "sarva-crest",
    category: "seals",
    categoryLabel: "Affiliation",
    teCategoryLabel: "అనుబంధ సంస్థ",
    title: "Sarva IT & Educational Development (India)",
    teTitle: "సర్వ IT & ఎడ్యుకేషనల్ డెవలప్‌మెంట్ (ఇండియా)",
    desc: "Educational development crest featured on Netaji Institute's official certification banners.",
    teDesc: "నేతాజీ ఇన్‌స్టిట్యూట్ సర్టిఫికేషన్‌తో అనుబంధ సంస్థ చిహ్నం.",
    src: "assets/sarva-logo.png",
    contain: true,
    wide: false
  }
];

const GALLERY_TRANSLATIONS = {
  en: {
    topbar_iso: "ISO 9001:2015 Certified • Adoni",
    nav_about: "About Us",
    nav_gallery: "Gallery",
    nav_programs: "Courses",
    nav_talent: "Talent Test",
    nav_study_hall: "Study Hall",
    nav_campuses: "Campuses",
    btn_explore: "Explore Courses",
    crumb_home: "Home",
    gal_hero_kicker: "Official Visual Archive • Adoni",
    gal_hero_title: 'Institute <span class="text-gold-gradient">Gallery</span> &amp; <span class="text-rose-gradient">Official Flyers</span>',
    gal_hero_desc: "Explore our official banners, leadership portrait, and ISO 9001:2015 institutional emblems. Click any item to view it in full-screen lightbox resolution.",
    btn_zoom: "Full View",
    slide_1_t: "Netaji Institute of Computer Education",
    slide_1_d: "Software Courses (Python, Java, C/C++, Tally, MS Office), Hardware & Networking Diplomas, and Spoken English at Ramayya Complex, Adoni.",
    slide_1_cta: "Explore Courses",
    slide_2_t: "NICE Academy – Study Hall",
    slide_2_d: "Navodaya, Sainik, Gurukula, R.M.S, NMMS, Foundation Classes & Special Tuitions (SSC, Inter, Diploma, B.Tech) at Sri Sugureswara Complex, Adoni.",
    slide_2_cta: "View Study Hall",
    slide_3_t: "Netaji Talent Test with Prize Money",
    slide_3_d: "Cash prizes from ₹500 to ₹2,000 across 4 class tiers, CC Camera Study Hall with Hostel, and Free Career Guidance for all students.",
    slide_3_cta: "Check Tiers & Prizes",
    arch_kicker: "Curated Visuals",
    arch_title: "Browse All Photos, Banners & Seals",
    arch_sub: "Filter by category and click any card to open full-screen Lightbox inspection with next/previous controls.",
    gf_all: "All Items (7)",
    gf_banners: "Official Banners (3)",
    gf_founder: "Founder (1)",
    gf_seals: "Logos & ISO Seals (3)",
    gcta_kicker: "Ready to Join?",
    gcta_title: "Visit Our Adoni Campuses or Explore Courses",
    gcta_desc: "Free Career Guidance • Every Sunday Talent Test (10 AM – 1 PM) • CCTV Study Hall with Hostel"
  },
  te: {
    topbar_iso: "ISO 9001:2015 గుర్తింపు పొందిన సంస్థ • ఆదోని",
    nav_about: "మా గురించి",
    nav_gallery: "గ్యాలరీ",
    nav_programs: "కోర్సులు",
    nav_talent: "టాలెంట్ టెస్ట్",
    nav_study_hall: "స్టడీ హాల్",
    nav_campuses: "చిరునామా",
    btn_explore: "కోర్సులు చూడండి",
    crumb_home: "హోమ్",
    gal_hero_kicker: "అధికారిక చిత్రాల సంకలనం • ఆదోని",
    gal_hero_title: 'ఇన్‌స్టిట్యూట్ <span class="text-gold-gradient">గ్యాలరీ</span> &amp; <span class="text-rose-gradient">అధికారిక బ్యానర్లు</span>',
    gal_hero_desc: "మా అధికారిక బ్యానర్లు, వ్యవస్థాపకుల చిత్రం మరియు ISO 9001:2015 చిహ్నాలను చూడండి. పెద్దదిగా చూడటానికి ఏదైనా చిత్రంపై క్లిక్ చేయండి.",
    btn_zoom: "పెద్దదిగా చూడు",
    slide_1_t: "నేతాజీ ఇన్‌స్టిట్యూట్ ఆఫ్ కంప్యూటర్ ఎడ్యుకేషన్",
    slide_1_d: "సాఫ్ట్‌వేర్ కోర్సులు (Python, Java, C/C++, Tally, MS Office), హార్డ్‌వేర్ & నెట్‌వర్కింగ్ డిప్లొమాలు — రామయ్య కాంప్లెక్స్, ఆదోని.",
    slide_1_cta: "కోర్సులు చూడండి",
    slide_2_t: "నైస్ అకాడమీ – స్టడీ హాల్",
    slide_2_d: "నవోదయ, సైనిక్, గురుకుల, R.M.S, NMMS, ఫౌండేషన్ క్లాసులు & స్పెషల్ ట్యూషన్స్ (SSC, ఇంటర్, డిప్లొమా, B.Tech).",
    slide_2_cta: "స్టడీ హాల్ వివరాలు",
    slide_3_t: "ప్రైజ్ మనీతో నేతాజీ టాలెంట్ టెస్ట్",
    slide_3_d: "₹500 నుండి ₹2,000 వరకు ప్రైజ్ మనీ, CC కెమెరా స్టడీ హాల్ & హాస్టల్ మరియు ఉచిత కెరీర్ గైడెన్స్.",
    slide_3_cta: "విభాగాలు & బహుమతులు",
    arch_kicker: "చిత్రాల గ్యాలరీ",
    arch_title: "అన్ని ఫోటోలు, బ్యానర్లు & సర్టిఫికేషన్లు",
    arch_sub: "విభాగం వారీగా ఫిల్టర్ చేయండి మరియు పూర్తి వీక్షణ కోసం ఏదైనా కార్డ్‌పై క్లిక్ చేయండి.",
    gf_all: "అన్నీ (7)",
    gf_banners: "బ్యానర్లు (3)",
    gf_founder: "వ్యవస్థాపకులు (1)",
    gf_seals: "లోగోలు & ISO ముద్రలు (3)",
    gcta_kicker: "చేరడానికి సిద్ధంగా ఉన్నారా?",
    gcta_title: "ఆదోనిలోని మా క్యాంపస్‌లను సందర్శించండి",
    gcta_desc: "ఉచిత కెరీర్ గైడెన్స్ • ప్రతి ఆదివారం టాలెంట్ టెస్ట్ (10 AM – 1 PM) • CCTV స్టడీ హాల్ & హాస్టల్"
  }
};

let currentLang = "en";
let activeFilter = "all";
let slideIndex = 0;
const totalSlides = 3;
let autoPlayActive = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let carouselTimer = null;
let lightboxIdx = 0;

// DOM Refs
const showcaseGrid = document.getElementById("showcaseGrid");
const galleryFilterTabs = document.getElementById("galleryFilterTabs");
const bannerCarousel = document.getElementById("bannerCarousel");
const carouselViewport = document.getElementById("carouselViewport");
const carouselTrack = document.getElementById("carouselTrack");
const carouselPrev = document.getElementById("carouselPrev");
const carouselNext = document.getElementById("carouselNext");
const carouselThumbs = document.getElementById("carouselThumbs");
const carouselDots = document.getElementById("carouselDots");
const carouselPlayBtn = document.getElementById("carouselPlayBtn");
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const scrollProgress = document.getElementById("scrollProgress");
const siteHeader = document.getElementById("siteHeader");

const lightboxModal = document.getElementById("lightboxModal");
const closeLightboxBtn = document.getElementById("closeLightboxBtn");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxSub = document.getElementById("lightboxSub");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

function renderShowcaseGrid() {
  const isTe = currentLang === "te";
  const filtered = GALLERY_ITEMS.filter((item) => activeFilter === "all" || item.category === activeFilter);

  showcaseGrid.innerHTML = filtered
    .map((item, idx) => {
      const globalIdx = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
      const title = isTe ? item.teTitle : item.title;
      const cat = isTe ? item.teCategoryLabel : item.categoryLabel;
      const desc = isTe ? item.teDesc : item.desc;

      return `
        <button type="button" class="showcase-card ${item.wide && activeFilter === "all" ? "showcase-card--wide" : ""}" data-lightbox-idx="${globalIdx}" style="animation-delay: ${Math.min(idx * 55, 330)}ms">
          <div class="showcase-card__media ${item.contain ? "showcase-card__media--contain" : ""}">
            <img src="${item.src}" alt="${title}" loading="lazy" />
            <span class="showcase-zoom-pill">🔍 ${isTe ? "చూడు" : "View"}</span>
          </div>
          <div class="showcase-card__body">
            <span class="showcase-cat">${cat}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>
        </button>
      `;
    })
    .join("");
}

// Carousel Logic
function goToSlide(nextIdx) {
  slideIndex = ((nextIdx % totalSlides) + totalSlides) % totalSlides;
  carouselTrack.style.transform = `translateX(-${slideIndex * 100}%)`;

  carouselThumbs.querySelectorAll(".carousel-thumb").forEach((btn, idx) => {
    const active = idx === slideIndex;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  carouselDots.querySelectorAll(".c-dot").forEach((dot, idx) => {
    dot.classList.toggle("is-active", idx === slideIndex);
  });
}

function startCarouselAutoPlay() {
  stopCarouselAutoPlay();
  if (!autoPlayActive) return;
  carouselTimer = setInterval(() => {
    goToSlide(slideIndex + 1);
  }, 5000);
}

function stopCarouselAutoPlay() {
  if (carouselTimer) {
    clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

function updatePlayButtonUI() {
  carouselPlayBtn.textContent = autoPlayActive ? "⏸ Pause" : "▶ Play";
  carouselPlayBtn.setAttribute("aria-label", autoPlayActive ? "Pause auto-slide" : "Play auto-slide");
}

carouselPrev.addEventListener("click", () => {
  goToSlide(slideIndex - 1);
  startCarouselAutoPlay();
});

carouselNext.addEventListener("click", () => {
  goToSlide(slideIndex + 1);
  startCarouselAutoPlay();
});

carouselThumbs.addEventListener("click", (e) => {
  const thumb = e.target.closest("[data-slide-to]");
  if (!thumb) return;
  goToSlide(Number(thumb.getAttribute("data-slide-to")));
  startCarouselAutoPlay();
});

carouselPlayBtn.addEventListener("click", () => {
  autoPlayActive = !autoPlayActive;
  updatePlayButtonUI();
  if (autoPlayActive) startCarouselAutoPlay();
  else stopCarouselAutoPlay();
});

bannerCarousel.addEventListener("mouseenter", stopCarouselAutoPlay);
bannerCarousel.addEventListener("mouseleave", startCarouselAutoPlay);

// Touch Swipe for Carousel
let touchStartX = 0;
carouselViewport.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].clientX;
    stopCarouselAutoPlay();
  },
  { passive: true }
);

carouselViewport.addEventListener(
  "touchend",
  (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 40) {
      goToSlide(deltaX < 0 ? slideIndex + 1 : slideIndex - 1);
    }
    startCarouselAutoPlay();
  },
  { passive: true }
);

// Lightbox Logic with Next/Prev
function updateLightboxContent() {
  const item = GALLERY_ITEMS[lightboxIdx];
  const isTe = currentLang === "te";
  lightboxImg.src = item.src;
  lightboxImg.alt = isTe ? item.teTitle : item.title;
  lightboxTitle.textContent = isTe ? item.teTitle : item.title;
  lightboxSub.textContent = isTe ? item.teDesc : item.desc;
  lightboxCounter.textContent = `${lightboxIdx + 1} / ${GALLERY_ITEMS.length}`;
}

function openLightbox(idx) {
  lightboxIdx = ((idx % GALLERY_ITEMS.length) + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  updateLightboxContent();
  lightboxModal.hidden = false;
  document.body.style.overflow = "hidden";
  stopCarouselAutoPlay();
}

function closeLightbox() {
  lightboxModal.hidden = true;
  document.body.style.overflow = "";
  startCarouselAutoPlay();
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-lightbox-idx]");
  if (trigger) {
    openLightbox(Number(trigger.getAttribute("data-lightbox-idx")));
  }
});

lightboxPrev.addEventListener("click", () => {
  lightboxIdx = (lightboxIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  updateLightboxContent();
});

lightboxNext.addEventListener("click", () => {
  lightboxIdx = (lightboxIdx + 1) % GALLERY_ITEMS.length;
  updateLightboxContent();
});

closeLightboxBtn.addEventListener("click", closeLightbox);
lightboxModal.addEventListener("click", (e) => {
  if (e.target === lightboxModal) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (lightboxModal.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") {
    lightboxIdx = (lightboxIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    updateLightboxContent();
  }
  if (e.key === "ArrowRight") {
    lightboxIdx = (lightboxIdx + 1) % GALLERY_ITEMS.length;
    updateLightboxContent();
  }
});

// Filter Tabs
galleryFilterTabs.addEventListener("click", (e) => {
  const tab = e.target.closest("[data-filter]");
  if (!tab) return;
  activeFilter = tab.getAttribute("data-filter");

  galleryFilterTabs.querySelectorAll(".filter-tab").forEach((btn) => {
    const active = btn === tab;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  renderShowcaseGrid();
});

// Language Toggle
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.setAttribute("lang", lang === "te" ? "te" : "en");
  const dict = GALLERY_TRANSLATIONS[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang-switch") === lang);
  });

  renderShowcaseGrid();
  if (!lightboxModal.hidden) updateLightboxContent();
}

document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang-switch")));
});

// Mobile Drawer
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  mobileDrawer.hidden = expanded;
});

mobileDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Scroll Progress
window.addEventListener(
  "scroll",
  () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;
    siteHeader.classList.toggle("is-scrolled", scrollTop > 12);
  },
  { passive: true }
);

// Initialize
renderShowcaseGrid();
updatePlayButtonUI();
startCarouselAutoPlay();
