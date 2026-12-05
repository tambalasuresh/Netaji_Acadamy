/**
 * Netaji Institute of Computer Education & NICE Academy
 * Interactive & Animated UI Controller
 */

const COURSES = window.NETAJI_COURSES || [];

const TALENT_TIERS = {
  tier1: {
    className: "Class: Up to 2nd Class",
    teClass: "2వ తరగతి వరకు",
    prize: "₹500/-",
    meterPct: 25,
    fee: "₹50/-",
    syllabus: "Basics, Vocabulary & Good Handwriting",
    teSyllabus: "బేసిక్స్, వొకాబులరీ & గుడ్ హ్యాండ్‌రైటింగ్",
    highlights: "Encourages foundational literacy, neat presentation, and early exam confidence."
  },
  tier2: {
    className: "Class: 3rd to 5th Class",
    teClass: "3వ నుండి 5వ తరగతి",
    prize: "₹1,000/-",
    meterPct: 50,
    fee: "₹100/-",
    syllabus: "Gurukula, Navodaya & Sainik Entrance Concepts",
    teSyllabus: "గురుకుల, నవోదయ, సైనిక్ కాన్సెప్ట్స్",
    highlights: "Builds mental ability, arithmetic speed, and residential school entrance readiness."
  },
  tier3: {
    className: "Class: 6th to 10th Class",
    teClass: "6వ నుండి 10వ తరగతి",
    prize: "₹1,500/-",
    meterPct: 75,
    fee: "₹200/-",
    syllabus: "Maths, Physics, Chemistry & IIT Level Concepts",
    teSyllabus: "మ్యాథ్స్, ఫిజిక్స్, కెమిస్ట్రీ, IIT స్థాయి కాన్సెప్ట్స్",
    highlights: "Challenges high-schoolers with analytical problem solving and IIT foundation rigor."
  },
  tier4: {
    className: "Class: Inter & Above",
    teClass: "ఇంటర్ & ఆపై తరగతులు",
    prize: "₹2,000/-",
    meterPct: 100,
    fee: "₹300/-",
    syllabus: "Maths, Physics, Chemistry, IIT/JEE Mains Concepts & Competitive Concepts for Non-Maths Students",
    teSyllabus: "మ్యాథ్స్, ఫిజిక్స్, కెమిస్ట్రీ, IIT/JEE Mains మరియు నాన్-మ్యాథ్స్ విద్యార్థులకు కాంపిటీటివ్ కాన్సెప్ట్స్",
    highlights: "Open to both MPC/Science and Non-Maths competitive aspirants."
  }
};

const TRANSLATIONS = {
  en: {
    topbar_iso: "ISO 9001:2015 Certified • Adoni",
    nav_about: "About Us",
    nav_gallery: "Gallery",
    nav_programs: "Courses",
    nav_talent: "Talent Test",
    nav_study_hall: "Study Hall",
    nav_campuses: "Campuses",
    btn_enroll: "Enroll Now",
    founder_role: "Founder & Director",
    founder_org: "Netaji Institute of Computer Education & NICE Academy",
    about_kicker: "About Us & Leadership",
    about_title: "Driven by Academic Purpose & Technical Excellence",
    about_lead: "Founded by <strong>K. Narasappa, M.Tech</strong>, Netaji Institute of Computer Education (an ISO 9001:2015 Certified Organization) and NICE Academy – Study Hall stand as Adoni's unified hub for practical technology skills and disciplined academic growth.",
    about_body: "Guided by the motto <em>“Future Redefined • Happy Learning Center”</em>, our mission is to make quality computer education, Navodaya, Sainik, Gurukula & R.M.S entrance coaching, NMMS scholarship training, special backlog tuitions, and CCTV-monitored study hall facilities affordable and accessible for every student.",
    about_quote: "“మీ చదువు మరియు మీ స్కిల్స్‌ను మరింత మెరుగు పరచడం ‘మా బాధ్యత’” — Enhancing your education and skills is our responsibility.",
    pillar_1_t: "ISO 9001:2015 Quality",
    pillar_1_d: "Certified IT & Hardware training",
    pillar_2_t: "Mentorship First",
    pillar_2_d: "Free career guidance for all",
    pillar_3_t: "Merit Culture",
    pillar_3_d: "Weekly Sunday Talent Tests",
    about_cta: "Meet Us / Free Career Guidance",
    hero_pill_2: "Future Redefined • Happy Learning Center",
    hero_title: 'Shaping Futures with <span class="text-gold-gradient">Computer Mastery</span> &amp; <span class="text-rose-gradient">Academic Excellence</span>',
    hero_desc: "Netaji Institute of Computer Education & NICE Academy — Adoni's premier destination for Software & Hardware Diplomas, Navodaya, Sainik, Gurukula & R.M.S entrance coaching, NMMS scholarship prep, CCTV-monitored Study Hall with Hostel, and weekly Prize-Money Talent Tests.",
    hero_cta_primary: "Get Free Career Guidance",
    hero_cta_secondary: "Sunday Talent Test",
    stat_1: "9001:2015 Certified",
    stat_2: "Courses & Streams",
    stat_3: "Weekly Prize Pool",
    stat_4: "CCTV Hall & Hostel",
    spotlight_kicker: "NICE Academy Presents",
    spotlight_title: "Netaji Talent Test",
    spotlight_badge: "Every Sunday • 10 AM – 1 PM",
    next_test_label: "Next Exam Date:",
    spot_1: "Up to 2nd Class to Inter & Above",
    spot_2: "Prizes: ₹500, ₹1,000, ₹1,500 & ₹2,000",
    spot_3: "Special Tuitions: SSC, Inter, Diploma, B.Tech",
    spot_4: "Free Career Guidance Included",
    spotlight_cta: "Register Now (Fee From ₹50)",
    programs_kicker: "Explore Curriculum",
    programs_title: "Job-Ready IT & Academic Programs",
    programs_sub: "From ISO-certified software & hardware diplomas at Netaji Institute to competitive school coaching and foundation classes at NICE Academy.",
    tab_all: "All Programs",
    tab_software: "Software",
    tab_hardware: "Hardware",
    tab_academy: "Entrance, Scholarship & Foundation",
    tab_skills: "Skills & Tuitions",
    no_courses: "No courses matched your search. Try clearing the search filter.",
    special_pill: "Academic Recovery",
    special_title: "Special Tuitions for Failed Subjects",
    special_desc: "Concept-focused personal coaching to clear backlogs and pass confidently.",
    special_cta: "Book Demo Class",
    talent_kicker: "Weekly Scholarship & Merit Challenge",
    talent_title: "Netaji Talent Test with Prize Money",
    talent_sub: "Organized under the auspices of NICE Academy every Sunday from 10:00 AM to 1:00 PM. Choose a class tier to inspect syllabus, cash prize, and registration fee.",
    hall_kicker: "Campus Advantage",
    hall_title: "Study Hall, Hostel & Special Academic Support",
    hall_desc: "A disciplined ecosystem built for focus — combining 24/7 CCTV surveillance, hostel accommodation, backlog recovery tuitions, and ISO-certified teaching standards.",
    hall_f1_t: "CC Camera Control Study Hall",
    hall_f1_d: "Silent, distraction-free study hall under continuous CCTV supervision for maximum concentration.",
    hall_f2_t: "Hostel Facility Available",
    hall_f2_d: "Safe residential accommodation paired with supervised daily study hours.",
    hall_f3_t: "Free Career Guidance",
    hall_f3_d: "One-on-one academic & IT career counseling for school, intermediate, and degree students.",
    adv_1_t: "Quality Training & Expert Faculty",
    adv_1_d: "ISO 9001:2015 certified practical instruction delivered by experienced IT and academic mentors.",
    adv_2_t: "Expert Faculty",
    adv_3_t: "Affordable Fee & Teaching Materials",
    adv_3_d: "Accessible fee structure for every family with structured notes, lab manuals, and Sunday practice papers included.",
    adv_4_t: "Teaching Materials",
    adv_5_t: "Flexible Timings",
    campuses_kicker: "Visit Us in Adoni",
    campuses_title: "Our Campuses & Direct Contact",
    campuses_sub: "Walk in for admissions, demo classes, or Sunday Talent Test registration at either of our Adoni centers.",
    modal_kicker: "Quick Registration & Enquiry",
    syllabus_kicker: "Structured Curriculum",
    syllabus_heading: "Main Topics & Sub-Topics",
    btn_close: "Close",
    btn_enroll_course: "Enroll in This Course"
  },
  te: {
    topbar_iso: "ISO 9001:2015 గుర్తింపు పొందిన సంస్థ • ఆదోని",
    nav_about: "మా గురించి",
    nav_gallery: "గ్యాలరీ",
    nav_programs: "కోర్సులు",
    nav_talent: "టాలెంట్ టెస్ట్",
    nav_study_hall: "స్టడీ హాల్",
    nav_campuses: "చిరునామా",
    btn_enroll: "చేరండి",
    founder_role: "వ్యవస్థాపకులు & డైరెక్టర్",
    founder_org: "నేతాజీ ఇన్‌స్టిట్యూట్ ఆఫ్ కంప్యూటర్ ఎడ్యుకేషన్ & నైస్ అకాడమీ",
    about_kicker: "మా గురించి & నాయకత్వం",
    about_title: "విద్యా విలువలు & సాంకేతిక నైపుణ్యమే మా లక్ష్యం",
    about_lead: "<strong>K. నరసప్ప, M.Tech</strong> గారిచే స్థాపించబడిన నేతాజీ ఇన్‌స్టిట్యూట్ ఆఫ్ కంప్యూటర్ ఎడ్యుకేషన్ (ISO 9001:2015 గుర్తింపు పొందిన సంస్థ) మరియు నైస్ అకాడమీ – స్టడీ హాల్, ఆదోనిలో విద్యార్థుల భవిష్యత్తుకు బలమైన పునాది వేస్తున్నాయి.",
    about_body: "<em>“ఫ్యూచర్ రీడిఫైన్డ్ • హ్యాపీ లెర్నింగ్ సెంటర్”</em> అనే లక్ష్యంతో నాణ్యమైన కంప్యూటర్ విద్య, నవోదయ, సైనిక్, గురుకుల & R.M.S ఎంట్రన్స్ కోచింగ్, NMMS స్కాలర్‌షిప్, ఫెయిల్ సబ్జెక్టులకు స్పెషల్ ట్యూషన్స్ మరియు CC కెమెరా స్టడీ హాల్ సదుపాయాలను అందరికీ అందుబాటులోకి తెచ్చాము.",
    about_quote: "“మీ చదువు మరియు మీ స్కిల్స్‌ను మరింత మెరుగు పరచడం ‘మా బాధ్యత’”",
    pillar_1_t: "ISO 9001:2015 నాణ్యత",
    pillar_1_d: "ప్రాక్టికల్ IT & హార్డ్‌వేర్ శిక్షణ",
    pillar_2_t: "వ్యక్తిగత మార్గదర్శకత్వం",
    pillar_2_d: "అందరికీ ఉచిత కెరీర్ గైడెన్స్",
    pillar_3_t: "ప్రతిభా ప్రోత్సాహం",
    pillar_3_d: "ప్రతి ఆదివారం టాలెంట్ టెస్ట్",
    about_cta: "ఉచిత కెరీర్ గైడెన్స్ పొందండి",
    hero_pill_2: "ఫ్యూచర్ రీడిఫైన్డ్ • హ్యాపీ లెర్నింగ్ సెంటర్",
    hero_title: '<span class="text-gold-gradient">కంప్యూటర్ నైపుణ్యం</span> &amp; <span class="text-rose-gradient">అకడమిక్ ప్రతిభలో</span> నమ్మకమైన మార్గదర్శి',
    hero_desc: "నేతాజీ ఇన్‌స్టిట్యూట్ ఆఫ్ కంప్యూటర్ ఎడ్యుకేషన్ & నైస్ అకాడమీ — సాఫ్ట్‌వేర్, హార్డ్‌వేర్ డిప్లొమాలు, నవోదయ, సైనిక్, గురుకుల & R.M.S ఎంట్రన్స్ కోచింగ్, NMMS స్కాలర్‌షిప్, CC కెమెరా స్టడీ హాల్ & హాస్టల్ మరియు ప్రతి ఆదివారం ప్రైజ్ మనీ టాలెంట్ టెస్ట్.",
    hero_cta_primary: "ఉచిత కెరీర్ గైడెన్స్ పొందండి",
    hero_cta_secondary: "టాలెంట్ టెస్ట్ వివరాలు",
    stat_1: "9001:2015 గుర్తింపు",
    stat_2: "కోర్సులు & కోచింగ్",
    stat_3: "ఆదివారం ప్రైజ్ మనీ",
    stat_4: "CCTV స్టడీ హాల్ & హాస్టల్",
    spotlight_kicker: "నైస్ అకాడమీ వారి ఆధ్వర్యంలో",
    spotlight_title: "నేతాజీ టాలెంట్ టెస్ట్",
    spotlight_badge: "ప్రతి ఆదివారం • 10 AM – 1 PM",
    next_test_label: "రాబోయే పరీక్ష తేదీ:",
    spot_1: "2వ తరగతి నుండి ఇంటర్ & ఆపై వరకు",
    spot_2: "ప్రైజ్ మనీ: ₹500, ₹1,000, ₹1,500 & ₹2,000",
    spot_3: "SSC, ఇంటర్, డిప్లొమా, B.Tech స్పెషల్ ట్యూషన్స్",
    spot_4: "ఉచిత కెరీర్ గైడెన్స్ సదుపాయం",
    spotlight_cta: "ఇప్పుడే నమోదు చేయండి (₹50 నుండి)",
    programs_kicker: "కోర్సుల వివరాలు",
    programs_title: "కంప్యూటర్ & అకడమిక్ కోర్సులు",
    programs_sub: "నేతాజీ ఇన్‌స్టిట్యూట్‌లో ISO గుర్తింపు పొందిన IT డిప్లొమాలు మరియు నైస్ అకాడమీలో ఎంట్రన్స్ & ఫౌండేషన్ తరగతులు.",
    tab_all: "అన్ని కోర్సులు",
    tab_software: "సాఫ్ట్‌వేర్",
    tab_hardware: "హార్డ్‌వేర్",
    tab_academy: "ఎంట్రన్స్, స్కాలర్‌షిప్ & ఫౌండేషన్",
    tab_skills: "స్కిల్స్ & ట్యూషన్స్",
    no_courses: "మీ శోధనకు సరిపోయే కోర్సులు కనుగొనబడలేదు.",
    special_pill: "అకడమిక్ సపోర్ట్",
    special_title: "ఫెయిల్ అయిన సబ్జెక్టులకు స్పెషల్ ట్యూషన్స్",
    special_desc: "వ్యక్తిగత శ్రద్ధతో సులభంగా పాస్ అయ్యేలా ప్రత్యేక శిక్షణ.",
    special_cta: "డెమో క్లాస్ బుక్ చేయండి",
    talent_kicker: "ప్రతిభా పరీక్ష & ప్రైజ్ మనీ",
    talent_title: "ప్రైజ్ మనీతో నేతాజీ టాలెంట్ టెస్ట్",
    talent_sub: "నైస్ అకాడమీ ఆధ్వర్యంలో ప్రతి ఆదివారం ఉదయం 10 నుండి మధ్యాహ్నం 1 గంట వరకు నిర్వహించబడుతుంది. మీ తరగతి విభాగాన్ని ఎంచుకోండి.",
    hall_kicker: "క్యాంపస్ ప్రత్యేకతలు",
    hall_title: "నైస్ స్టడీ హాల్, హాస్టల్ & స్పెషల్ సపోర్ట్",
    hall_desc: "పూర్తి CC కెమెరా పర్యవేక్షణలో క్రమశిక్షణతో కూడిన స్టడీ హాల్, హాస్టల్ వసతి మరియు ఫెయిల్ సబ్జెక్టులకు ప్రత్యేక ట్యూషన్స్.",
    hall_f1_t: "CC కెమెరా నియంత్రణలో స్టడీ హాల్",
    hall_f1_d: "విద్యార్థుల భద్రత మరియు ఏకాగ్రత కోసం 24/7 కెమెరా పర్యవేక్షణ.",
    hall_f2_t: "హాస్టల్ వసతి కలదు",
    hall_f2_d: "దూర ప్రాంత విద్యార్థులకు సౌకర్యవంతమైన హాస్టల్ మరియు స్టడీ హాల్.",
    hall_f3_t: "ఉచిత కెరీర్ గైడెన్స్",
    hall_f3_d: "పాఠశాల మరియు కళాశాల విద్యార్థులకు భవిష్యత్తు మార్గదర్శకత్వం.",
    adv_1_t: "నాణ్యమైన శిక్షణ & అనుభవజ్ఞులైన ఫ్యాకల్టీ",
    adv_1_d: "ISO 9001:2015 గుర్తింపుతో ప్రాక్టికల్ మరియు కాన్సెప్ట్ ఆధారిత బోధన.",
    adv_2_t: "అనుభవజ్ఞులైన ఫ్యాకల్టీ",
    adv_3_t: "అందుబాటు ఫీజు & టీచింగ్ మెటీరియల్స్",
    adv_3_d: "సామాన్య కుటుంబాలకు అందుబాటులో ఉండే ఫీజు, నోట్స్ మరియు ప్రాక్టీస్ పేపర్లు.",
    adv_4_t: "టీచింగ్ మెటీరియల్స్",
    adv_5_t: "అనుకూలమైన సమయాలు",
    campuses_kicker: "ఆదోనిలోని మా కేంద్రాలు",
    campuses_title: "మా బ్రాంచ్‌లు & సంప్రదింపు వివరాలు",
    campuses_sub: "అడ్మిషన్లు, డెమో క్లాసులు లేదా ఆదివారం టాలెంట్ టెస్ట్ రిజిస్ట్రేషన్ కోసం నేరుగా విచ్చేయండి.",
    modal_kicker: "త్వరిత రిజిస్ట్రేషన్ & ఎంక్వైరీ",
    syllabus_kicker: "కోర్సు సిలబస్ వివరాలు",
    syllabus_heading: "ప్రధాన అంశాలు & ఉప అంశాలు",
    btn_close: "మూసివేయండి",
    btn_enroll_course: "ఈ కోర్సులో చేరండి"
  }
};

let currentLang = "en";
let activeCategory = "all";
let searchQuery = "";
let activeTier = "tier1";

const coursesGrid = document.getElementById("coursesGrid");
const coursesEmpty = document.getElementById("coursesEmpty");
const categoryTabs = document.getElementById("categoryTabs");
const courseSearch = document.getElementById("courseSearch");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const tierTabs = document.getElementById("tierTabs");
const tierDetailCard = document.getElementById("tierDetailCard");
const nextSundayDateEl = document.getElementById("nextSundayDate");
const cdDays = document.getElementById("cdDays");
const cdHours = document.getElementById("cdHours");
const cdMins = document.getElementById("cdMins");
const cdSecs = document.getElementById("cdSecs");
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const scrollProgress = document.getElementById("scrollProgress");
const siteHeader = document.getElementById("siteHeader");

const inquiryModal = document.getElementById("inquiryModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const inquiryForm = document.getElementById("inquiryForm");
const programInterestInput = document.getElementById("programInterest");
const modalFormState = document.getElementById("modalFormState");
const modalSuccessState = document.getElementById("modalSuccessState");
const formError = document.getElementById("formError");
const passSummary = document.getElementById("passSummary");
const whatsappSendBtn = document.getElementById("whatsappSendBtn");
const newEnquiryBtn = document.getElementById("newEnquiryBtn");

// Course Details & Accordion Modal DOM
const courseModal = document.getElementById("courseModal");
const closeCourseModalBtn = document.getElementById("closeCourseModalBtn");
const courseModalCloseFooterBtn = document.getElementById("courseModalCloseFooterBtn");
const courseModalIcon = document.getElementById("courseModalIcon");
const courseModalCat = document.getElementById("courseModalCat");
const courseModalMeta = document.getElementById("courseModalMeta");
const courseModalTitle = document.getElementById("courseModalTitle");
const courseModalTe = document.getElementById("courseModalTe");
const courseModalDesc = document.getElementById("courseModalDesc");
const courseAccordion = document.getElementById("courseAccordion");
const toggleAllTopicsBtn = document.getElementById("toggleAllTopicsBtn");
const courseModalEnrollBtn = document.getElementById("courseModalEnrollBtn");
let activeCourseForModal = null;

/**
 * Live Countdown to next Sunday 10:00 AM
 */
function getNextSundayTarget() {
  const now = new Date();
  const target = new Date(now);
  const day = now.getDay();
  let daysToAdd = (7 - day) % 7;
  target.setDate(now.getDate() + daysToAdd);
  target.setHours(10, 0, 0, 0);

  if (target <= now) {
    target.setDate(target.getDate() + 7);
  }
  return target;
}

function updateCountdown() {
  const target = getNextSundayTarget();
  const now = new Date();
  const diff = Math.max(0, target - now);

  const formatted = target.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  nextSundayDateEl.textContent = formatted;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  cdDays.textContent = String(days).padStart(2, "0");
  cdHours.textContent = String(hours).padStart(2, "0");
  cdMins.textContent = String(mins).padStart(2, "0");
  cdSecs.textContent = String(secs).padStart(2, "0");
}

/**
 * Animated Stat Counters on Hero Load
 */
function animateStatCounters() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll("[data-count-to]").forEach((el) => {
    const target = Number(el.getAttribute("data-count-to"));
    const prefix = el.getAttribute("data-prefix") || "";
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 900;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(target * eased);
      el.textContent = `${prefix}${val.toLocaleString("en-IN")}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

/**
 * Render filtered course cards with staggered animations
 */
function renderCourses() {
  const query = searchQuery.trim().toLowerCase();
  const filtered = COURSES.filter((course) => {
    const matchesCategory = activeCategory === "all" || course.category === activeCategory;
    const matchesQuery =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.teTitle.toLowerCase().includes(query) ||
      course.desc.toLowerCase().includes(query) ||
      course.categoryLabel.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  if (filtered.length === 0) {
    coursesGrid.innerHTML = "";
    coursesEmpty.hidden = false;
    return;
  }

  coursesEmpty.hidden = true;
  coursesGrid.innerHTML = filtered
    .map(
      (course, idx) => `
      <article class="course-card" data-course-url="course-details.html?course=${encodeURIComponent(course.id)}" tabindex="0" role="link" aria-label="${course.title} — Open course details page" style="animation-delay: ${Math.min(idx * 45, 360)}ms">
        <div>
          <div class="course-card__top">
            <div class="course-icon" aria-hidden="true">${course.icon}</div>
            <span class="course-tag course-tag--${course.tagVariant || course.category}">${course.categoryLabel}</span>
          </div>
          <h3 class="course-card__title">${course.title}</h3>
          <p class="course-card__te">${course.teTitle}</p>
          <p class="course-card__desc">${course.desc}</p>
          <div class="course-duration-pill">⏱️ ${course.minDuration} – ${course.maxDuration}</div>
        </div>
        <div class="course-card__footer">
          <a href="course-details.html?course=${encodeURIComponent(course.id)}" class="btn-syllabus">
            ${currentLang === "te" ? "పూర్తి వివరాలు" : "View Details"}
          </a>
          <button type="button" class="btn-link" data-open-modal="${course.title}">
            ${currentLang === "te" ? "చేరండి →" : "Enquire →"}
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

/**
 * Render active Talent Test tier details with animated meter
 */
function renderTalentTier() {
  const data = TALENT_TIERS[activeTier];
  const isTe = currentLang === "te";

  tierDetailCard.style.animation = "none";
  void tierDetailCard.offsetWidth;
  tierDetailCard.style.animation = "";

  tierDetailCard.innerHTML = `
    <div class="tier-detail__head">
      <div>
        <span class="section-kicker">${isTe ? data.teClass : data.className}</span>
        <h3 class="tier-detail__title">${data.className}</h3>
      </div>
      <span class="tier-detail__schedule">🗓️ Every Sunday • 10 AM – 1 PM</span>
    </div>

    <div class="tier-metrics">
      <div class="metric-box">
        <span>${isTe ? "ప్రైజ్ మనీ" : "Cash Prize"}</span>
        <strong>${data.prize}</strong>
        <div class="prize-meter"><div class="prize-meter__fill" style="width: ${data.meterPct}%"></div></div>
      </div>
      <div class="metric-box">
        <span>${isTe ? "రిజిస్ట్రేషన్ ఫీజు" : "Reg. Fee"}</span>
        <strong>${data.fee}</strong>
      </div>
    </div>

    <div class="tier-syllabus">
      <h4>${isTe ? "పరీక్ష సిలబస్:" : "Test Syllabus & Focus Areas:"}</h4>
      <p><strong>${data.syllabus}</strong></p>
      <p style="margin-top: 0.35rem; font-size: 0.88rem;">${isTe ? data.teSyllabus : data.highlights}</p>
    </div>

    <div class="tier-detail__actions">
      <span class="course-meta">📍 Ramayya Complex, Aspari Road, Adoni</span>
      <button type="button" class="btn btn--glow shimmer-btn" data-open-modal="Netaji Talent Test - ${data.className} (Fee ${data.fee})">
        ${isTe ? "ఈ విభాగంలో నమోదు చేయండి" : "Register for This Category"}
      </button>
    </div>
  `;
}

/**
 * Apply English / Telugu language strings
 */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.setAttribute("lang", lang === "te" ? "te" : "en");
  const dict = TRANSLATIONS[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang-switch") === lang);
  });

  renderCourses();
  renderTalentTier();
}

function openInquiryModal(programName = "General Admission") {
  programInterestInput.value = programName;
  modalFormState.hidden = false;
  modalSuccessState.hidden = true;
  formError.hidden = true;
  inquiryModal.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => {
    document.getElementById("studentName").focus();
  }, 50);
}

function closeInquiryModal() {
  inquiryModal.hidden = true;
  document.body.style.overflow = "";
}

/**
 * Course Details & Accordion Modal
 */
function updateToggleAllLabel() {
  const items = [...courseAccordion.querySelectorAll(".accordion-item")];
  const allOpen = items.length > 0 && items.every((item) => item.classList.contains("is-open"));
  if (currentLang === "te") {
    toggleAllTopicsBtn.textContent = allOpen ? "అన్నీ మూసివేయండి" : "అన్నీ తెరవండి";
  } else {
    toggleAllTopicsBtn.textContent = allOpen ? "Collapse All" : "Expand All";
  }
}

function renderCourseAccordion(syllabus) {
  courseAccordion.innerHTML = syllabus
    .map((unit, idx) => {
      const isOpen = idx === 0;
      const num = String(idx + 1).padStart(2, "0");
      const countText = currentLang === "te"
        ? `${unit.subtopics.length} ఉప అంశాలు`
        : `${unit.subtopics.length} sub-topics`;

      return `
        <div class="accordion-item ${isOpen ? "is-open" : ""}">
          <button type="button" class="accordion-trigger" aria-expanded="${isOpen}">
            <span class="accordion-trigger__left">
              <span class="accordion-num">${num}</span>
              <span class="accordion-topic-wrap">
                <span class="accordion-topic">${escapeHtml(unit.topic)}</span>
                <span class="accordion-count">${countText}</span>
              </span>
            </span>
            <svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>
          <div class="accordion-panel" ${isOpen ? "" : "hidden"}>
            <ul class="subtopic-list">
              ${unit.subtopics
                .map(
                  (sub) => `<li><span class="subtopic-dot" aria-hidden="true"></span><span>${escapeHtml(sub)}</span></li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      `;
    })
    .join("");

  updateToggleAllLabel();
}

function openCourseModal(courseId) {
  const course = COURSES.find((item) => item.id === courseId);
  if (!course) return;
  activeCourseForModal = course;

  courseModalIcon.textContent = course.icon;
  courseModalCat.textContent = course.categoryLabel;
  courseModalMeta.textContent = `✦ ${course.meta}`;
  courseModalTitle.textContent = course.title;
  courseModalTe.textContent = course.teTitle;
  courseModalDesc.textContent = course.desc;

  renderCourseAccordion(course.syllabus || []);

  courseModal.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => {
    closeCourseModalBtn.focus();
  }, 50);
}

function closeCourseModal() {
  courseModal.hidden = true;
  document.body.style.overflow = "";
}

// Event Listeners
document.addEventListener("click", (e) => {
  const modalTrigger = e.target.closest("[data-open-modal]");
  if (modalTrigger) {
    e.stopPropagation();
    const program = modalTrigger.getAttribute("data-open-modal");
    if (!mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    }
    if (!courseModal.hidden) {
      closeCourseModal();
    }
    openInquiryModal(program);
    return;
  }

  const courseCardTrigger = e.target.closest("[data-course-url]");
  if (courseCardTrigger && !e.target.closest("a, button")) {
    window.location.href = courseCardTrigger.getAttribute("data-course-url");
  }
});

coursesGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest("[data-course-url]");
    if (card && !e.target.closest("[data-open-modal]")) {
      e.preventDefault();
      window.location.href = card.getAttribute("data-course-url");
    }
  }
});

courseAccordion.addEventListener("click", (e) => {
  const trigger = e.target.closest(".accordion-trigger");
  if (!trigger) return;
  const item = trigger.closest(".accordion-item");
  const panel = item.querySelector(".accordion-panel");
  const isOpen = item.classList.contains("is-open");

  item.classList.toggle("is-open", !isOpen);
  trigger.setAttribute("aria-expanded", String(!isOpen));
  panel.hidden = isOpen;
  updateToggleAllLabel();
});

toggleAllTopicsBtn.addEventListener("click", () => {
  const items = [...courseAccordion.querySelectorAll(".accordion-item")];
  const allOpen = items.every((item) => item.classList.contains("is-open"));
  const nextOpen = !allOpen;

  items.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    const panel = item.querySelector(".accordion-panel");
    item.classList.toggle("is-open", nextOpen);
    trigger.setAttribute("aria-expanded", String(nextOpen));
    panel.hidden = !nextOpen;
  });

  updateToggleAllLabel();
});

courseModalEnrollBtn.addEventListener("click", () => {
  const title = activeCourseForModal ? activeCourseForModal.title : "Course Admission";
  closeCourseModal();
  openInquiryModal(title);
});

closeCourseModalBtn.addEventListener("click", closeCourseModal);
courseModalCloseFooterBtn.addEventListener("click", closeCourseModal);
courseModal.addEventListener("click", (e) => {
  if (e.target === courseModal) closeCourseModal();
});

categoryTabs.addEventListener("click", (e) => {
  const tab = e.target.closest("[data-category]");
  if (!tab) return;
  activeCategory = tab.getAttribute("data-category");

  categoryTabs.querySelectorAll(".filter-tab").forEach((btn) => {
    const isActive = btn === tab;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  renderCourses();
});

courseSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCourses();
});

resetFiltersBtn.addEventListener("click", () => {
  activeCategory = "all";
  searchQuery = "";
  courseSearch.value = "";
  categoryTabs.querySelectorAll(".filter-tab").forEach((btn) => {
    const isAll = btn.getAttribute("data-category") === "all";
    btn.classList.toggle("is-active", isAll);
    btn.setAttribute("aria-selected", String(isAll));
  });
  renderCourses();
});

tierTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-tier]");
  if (!btn) return;
  activeTier = btn.getAttribute("data-tier");

  tierTabs.querySelectorAll(".tier-btn").forEach((item) => {
    const isActive = item === btn;
    item.classList.toggle("is-active", isActive);
    item.setAttribute("aria-selected", String(isActive));
  });

  renderTalentTier();
});

document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.getAttribute("data-lang-switch"));
  });
});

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

closeModalBtn.addEventListener("click", closeInquiryModal);
inquiryModal.addEventListener("click", (e) => {
  if (e.target === inquiryModal) closeInquiryModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!inquiryModal.hidden) closeInquiryModal();
    if (!courseModal.hidden) closeCourseModal();
  }
});

inquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const phone = document.getElementById("studentPhone").value.trim();
  const studentClass = document.getElementById("studentClass").value;
  const program = programInterestInput.value.trim();
  const campus = document.getElementById("campusChoice").value;

  if (name.length < 2) {
    formError.textContent = "Please enter the student's full name.";
    formError.hidden = false;
    return;
  }

  if (!/^\d{10}$/.test(phone)) {
    formError.textContent = "Please enter a valid 10-digit mobile number.";
    formError.hidden = false;
    return;
  }

  formError.hidden = true;
  const refCode = `NICE-${Math.floor(1000 + Math.random() * 9000)}`;

  try {
    const history = JSON.parse(localStorage.getItem("nice_enquiries") || "[]");
    history.unshift({ refCode, name, phone, studentClass, program, campus, date: new Date().toISOString() });
    localStorage.setItem("nice_enquiries", JSON.stringify(history.slice(0, 10)));
  } catch {
    // Ignore storage errors
  }

  passSummary.innerHTML = `
    <div><strong>Ref ID:</strong> ${refCode}</div>
    <div><strong>Student:</strong> ${escapeHtml(name)}</div>
    <div><strong>Mobile:</strong> ${escapeHtml(phone)}</div>
    <div><strong>Class:</strong> ${escapeHtml(studentClass)}</div>
    <div><strong>Program:</strong> ${escapeHtml(program)}</div>
    <div><strong>Campus:</strong> ${escapeHtml(campus)}</div>
  `;

  const message = encodeURIComponent(
    `Hello Netaji / NICE Academy!\nRef ID: ${refCode}\nName: ${name}\nPhone: ${phone}\nClass: ${studentClass}\nProgram: ${program}\nCampus: ${campus}`
  );
  whatsappSendBtn.href = `https://wa.me/919963703868?text=${message}`;

  modalFormState.hidden = true;
  modalSuccessState.hidden = false;
});

newEnquiryBtn.addEventListener("click", () => {
  inquiryForm.reset();
  modalFormState.hidden = false;
  modalSuccessState.hidden = true;
});

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

// Scroll Progress & Header Elevation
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

// Scroll Reveal Observer
function initRevealAnimations() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px -10px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

// Initialize
updateCountdown();
setInterval(updateCountdown, 1000);
animateStatCounters();
renderCourses();
renderTalentTier();
initRevealAnimations();
