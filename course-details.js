/**
 * Dedicated Course Details Page Controller
 * Reads ?course=<id>, renders course-wise durations, specs, outcomes, accordion syllabus, and enrollment pass
 */

const DETAIL_TRANSLATIONS = {
  en: {
    topbar_iso: "ISO 9001:2015 Certified • Adoni",
    nav_about: "About Us",
    nav_gallery: "Gallery",
    nav_programs: "All Courses",
    nav_talent: "Talent Test",
    nav_campuses: "Campuses",
    back_courses: "← All Courses",
    btn_enroll: "Enroll Now",
    crumb_home: "Home",
    crumb_courses: "Courses",
    lbl_min_dur: "Minimum Duration",
    lbl_max_dur: "Maximum Duration",
    lbl_daily: "Daily Class Time",
    lbl_elig: "Eligibility",
    lbl_cert: "Certification",
    lbl_campus: "Campus Center",
    outcomes_kicker: "Course Highlights",
    outcomes_title: "What You Will Learn",
    syllabus_kicker: "Structured Curriculum",
    syllabus_heading: "Main Topics & Sub-Topics",
    enroll_kicker: "Admissions Open • Flexible Batches",
    enroll_title: "Enroll in This Course",
    adv_1_t: "Quality Training & Expert Faculty",
    adv_3_t: "Affordable Fee & Teaching Materials",
    adv_5_t: "Flexible Timings (Morning / Evening)",
    hall_f3_t: "Free Career Guidance Included",
    btn_submit_pass: "Generate Admission Pass",
    related_kicker: "Keep Exploring",
    related_title: "Other Popular Courses"
  },
  te: {
    topbar_iso: "ISO 9001:2015 గుర్తింపు పొందిన సంస్థ • ఆదోని",
    nav_about: "మా గురించి",
    nav_gallery: "గ్యాలరీ",
    nav_programs: "అన్ని కోర్సులు",
    nav_talent: "టాలెంట్ టెస్ట్",
    nav_campuses: "చిరునామా",
    back_courses: "← అన్ని కోర్సులు",
    btn_enroll: "చేరండి",
    crumb_home: "హోమ్",
    crumb_courses: "కోర్సులు",
    lbl_min_dur: "కనీస వ్యవధి (Min)",
    lbl_max_dur: "గరిష్ట వ్యవధి (Max)",
    lbl_daily: "రోజువారీ క్లాస్ సమయం",
    lbl_elig: "అర్హత (Eligibility)",
    lbl_cert: "సర్టిఫికేట్",
    lbl_campus: "క్యాంపస్ చిరునామా",
    outcomes_kicker: "కోర్సు ముఖ్యాంశాలు",
    outcomes_title: "మీరు నేర్చుకునే నైపుణ్యాలు",
    syllabus_kicker: "కోర్సు సిలబస్ వివరాలు",
    syllabus_heading: "ప్రధాన అంశాలు & ఉప అంశాలు",
    enroll_kicker: "అడ్మిషన్లు ప్రారంభం • సౌకర్యవంతమైన బ్యాచ్‌లు",
    enroll_title: "ఈ కోర్సులో చేరండి",
    adv_1_t: "నాణ్యమైన శిక్షణ & అనుభవజ్ఞులైన ఫ్యాకల్టీ",
    adv_3_t: "అందుబాటు ఫీజు & టీచింగ్ మెటీరియల్స్",
    adv_5_t: "అనుకూలమైన సమయాలు (ఉదయం / సాయంత్రం)",
    hall_f3_t: "ఉచిత కెరీర్ గైడెన్స్ సదుపాయం",
    btn_submit_pass: "అడ్మిషన్ పాస్ పొందండి",
    related_kicker: "మరిన్ని కోర్సులు",
    related_title: "ఇతర ముఖ్యమైన కోర్సులు"
  }
};

let currentLang = "en";
let activeCourse = null;

const courses = window.NETAJI_COURSES || [];
const params = new URLSearchParams(window.location.search);
const rawId = params.get("course") || "basic-computers";
const legacyMap = { "rms-nmms": "nmms-scholarship", "rms-entrance": "navodaya-sainik" };
const requestedId = legacyMap[rawId] || rawId;
activeCourse = courses.find((c) => c.id === requestedId) || courses[0];

// DOM Refs
const courseAccordion = document.getElementById("courseAccordion");
const toggleAllTopicsBtn = document.getElementById("toggleAllTopicsBtn");
const detailEnrollForm = document.getElementById("detailEnrollForm");
const detailFormError = document.getElementById("detailFormError");
const detailFormState = document.getElementById("detailFormState");
const detailSuccessState = document.getElementById("detailSuccessState");
const detailPassSummary = document.getElementById("detailPassSummary");
const detailWhatsappBtn = document.getElementById("detailWhatsappBtn");
const detailResetBtn = document.getElementById("detailResetBtn");
const scrollProgress = document.getElementById("scrollProgress");
const siteHeader = document.getElementById("siteHeader");

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

function renderCourseDetails() {
  if (!activeCourse) return;

  const pageTitle = `${activeCourse.title} Course (${activeCourse.minDuration} – ${activeCourse.maxDuration}) | Netaji Institute & NICE Academy Adoni`;
  const seoDesc = `${activeCourse.title} (${activeCourse.teTitle}) at Netaji Institute & NICE Academy, Adoni. Duration: ${activeCourse.minDuration} to ${activeCourse.maxDuration}. ${activeCourse.desc}`;
  const topicKeywords = (activeCourse.syllabus || []).map((s) => s.topic).join(", ");
  const seoKeywords = `${activeCourse.title} Adoni, ${activeCourse.title} syllabus, ${activeCourse.teTitle}, ${topicKeywords}, Netaji Institute of Computer Education Adoni, NICE Academy Adoni, K Narasappa M.Tech`;

  document.title = pageTitle;
  const metaDesc = document.getElementById("metaDesc");
  const metaKeywords = document.getElementById("metaKeywords");
  const ogTitle = document.getElementById("ogTitle");
  const ogDesc = document.getElementById("ogDesc");
  if (metaDesc) metaDesc.setAttribute("content", seoDesc);
  if (metaKeywords) metaKeywords.setAttribute("content", seoKeywords);
  if (ogTitle) ogTitle.setAttribute("content", pageTitle);
  if (ogDesc) ogDesc.setAttribute("content", seoDesc);

  let jsonLdScript = document.getElementById("courseJsonLd");
  if (!jsonLdScript) {
    jsonLdScript = document.createElement("script");
    jsonLdScript.id = "courseJsonLd";
    jsonLdScript.type = "application/ld+json";
    document.head.appendChild(jsonLdScript);
  }
  jsonLdScript.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Course",
    name: activeCourse.title,
    description: seoDesc,
    provider: {
      "@type": "EducationalOrganization",
      name: "Netaji Institute of Computer Education & NICE Academy",
      address: activeCourse.campus
    },
    timeRequired: `${activeCourse.minDuration} to ${activeCourse.maxDuration}`
  });

  document.getElementById("crumbCurrent").textContent = activeCourse.title;
  document.getElementById("detailIcon").textContent = activeCourse.icon;
  document.getElementById("detailCategory").textContent = activeCourse.categoryLabel;
  document.getElementById("detailCertBadge").textContent = activeCourse.certification;
  document.getElementById("detailTitle").textContent = activeCourse.title;
  document.getElementById("detailTe").textContent = activeCourse.teTitle;
  document.getElementById("detailDesc").textContent = activeCourse.desc;

  document.getElementById("heroMinDur").textContent = activeCourse.minDuration;
  document.getElementById("heroMaxDur").textContent = activeCourse.maxDuration;
  document.getElementById("heroDaily").textContent = activeCourse.dailySchedule;

  document.getElementById("specMinDur").textContent = activeCourse.minDuration;
  document.getElementById("specMaxDur").textContent = activeCourse.maxDuration;
  document.getElementById("specDaily").textContent = activeCourse.dailySchedule;
  document.getElementById("specElig").textContent = activeCourse.eligibility;
  document.getElementById("specCert").textContent = activeCourse.certification;
  document.getElementById("specCampus").textContent = activeCourse.campus;

  document.getElementById("sidebarDurSummary").textContent =
    currentLang === "te"
      ? `కోర్సు వ్యవధి: కనీసం ${activeCourse.minDuration} • గరిష్టం ${activeCourse.maxDuration}`
      : `Duration: Min ${activeCourse.minDuration} – Max ${activeCourse.maxDuration}`;

  // Outcomes
  const outcomesList = document.getElementById("outcomesList");
  outcomesList.innerHTML = (activeCourse.outcomes || [])
    .map((item) => `<li><span class="outcome-check" aria-hidden="true">✓</span><span>${escapeHtml(item)}</span></li>`)
    .join("");

  renderAccordion(activeCourse.syllabus || []);
  renderRelatedCourses();
}

function updateToggleAllLabel() {
  const items = [...courseAccordion.querySelectorAll(".accordion-item")];
  const allOpen = items.length > 0 && items.every((item) => item.classList.contains("is-open"));
  if (currentLang === "te") {
    toggleAllTopicsBtn.textContent = allOpen ? "అన్నీ మూసివేయండి" : "అన్నీ తెరవండి";
  } else {
    toggleAllTopicsBtn.textContent = allOpen ? "Collapse All" : "Expand All";
  }
}

function renderAccordion(syllabus) {
  courseAccordion.innerHTML = syllabus
    .map((unit, idx) => {
      const isOpen = idx === 0;
      const num = String(idx + 1).padStart(2, "0");
      const countText =
        currentLang === "te"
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
                .map((sub) => `<li><span class="subtopic-dot" aria-hidden="true"></span><span>${escapeHtml(sub)}</span></li>`)
                .join("")}
            </ul>
          </div>
        </div>
      `;
    })
    .join("");

  updateToggleAllLabel();
}

function renderRelatedCourses() {
  const sameCategory = courses.filter((c) => c.id !== activeCourse.id && c.category === activeCourse.category);
  const others = courses.filter((c) => c.id !== activeCourse.id && c.category !== activeCourse.category);
  const related = [...sameCategory, ...others].slice(0, 3);

  document.getElementById("relatedCoursesGrid").innerHTML = related
    .map(
      (course) => `
      <a href="course-details.html?course=${encodeURIComponent(course.id)}" class="course-card">
        <div>
          <div class="course-card__top">
            <div class="course-icon" aria-hidden="true">${course.icon}</div>
            <span class="course-tag course-tag--${course.tagVariant || course.category}">${course.categoryLabel}</span>
          </div>
          <h3 class="course-card__title">${course.title}</h3>
          <p class="course-card__te">${course.teTitle}</p>
          <p class="course-card__desc">${course.desc}</p>
        </div>
        <div class="course-card__footer">
          <span class="course-meta">⏱️ ${course.minDuration} – ${course.maxDuration}</span>
          <span class="btn-syllabus">${currentLang === "te" ? "వివరాలు →" : "View Details →"}</span>
        </div>
      </a>
    `
    )
    .join("");
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.setAttribute("lang", lang === "te" ? "te" : "en");
  const dict = DETAIL_TRANSLATIONS[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang-switch") === lang);
  });

  renderCourseDetails();
}

// Accordion Events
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

// Language Toggle
document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.getAttribute("data-lang-switch"));
  });
});

// Admission Form Submit
detailEnrollForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("detailStudentName").value.trim();
  const phone = document.getElementById("detailStudentPhone").value.trim();
  const batch = document.getElementById("detailBatchPref").value;

  if (name.length < 2) {
    detailFormError.textContent = "Please enter the student's full name.";
    detailFormError.hidden = false;
    return;
  }

  if (!/^\d{10}$/.test(phone)) {
    detailFormError.textContent = "Please enter a valid 10-digit mobile number.";
    detailFormError.hidden = false;
    return;
  }

  detailFormError.hidden = true;
  const refCode = `NICE-${Math.floor(1000 + Math.random() * 9000)}`;

  try {
    const history = JSON.parse(localStorage.getItem("nice_enquiries") || "[]");
    history.unshift({
      refCode,
      name,
      phone,
      program: activeCourse.title,
      batch,
      date: new Date().toISOString()
    });
    localStorage.setItem("nice_enquiries", JSON.stringify(history.slice(0, 10)));
  } catch {
    // Ignore storage restriction
  }

  detailPassSummary.innerHTML = `
    <div><strong>Ref ID:</strong> ${refCode}</div>
    <div><strong>Course:</strong> ${escapeHtml(activeCourse.title)} (${escapeHtml(activeCourse.minDuration)} – ${escapeHtml(activeCourse.maxDuration)})</div>
    <div><strong>Student:</strong> ${escapeHtml(name)}</div>
    <div><strong>Mobile:</strong> ${escapeHtml(phone)}</div>
    <div><strong>Batch:</strong> ${escapeHtml(batch)}</div>
  `;

  const msg = encodeURIComponent(
    `Hello Netaji / NICE Academy!\nRef ID: ${refCode}\nCourse: ${activeCourse.title} (${activeCourse.minDuration} - ${activeCourse.maxDuration})\nStudent: ${name}\nPhone: ${phone}\nPreferred Batch: ${batch}`
  );
  detailWhatsappBtn.href = `https://wa.me/919963703868?text=${msg}`;

  detailFormState.hidden = true;
  detailSuccessState.hidden = false;
});

detailResetBtn.addEventListener("click", () => {
  detailEnrollForm.reset();
  detailFormState.hidden = false;
  detailSuccessState.hidden = true;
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
renderCourseDetails();
