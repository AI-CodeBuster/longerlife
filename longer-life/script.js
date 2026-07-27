// ============ Nav (single-page, anchor-based) ============
const navLinks = document.querySelectorAll(".nav-link");
const navLinksWrap = document.getElementById("navLinks");
const navToggle = document.getElementById("navToggle");

navToggle.addEventListener("click", () => {
  navLinksWrap.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinksWrap.classList.remove("open");
  });
});

// Highlight the nav link for whichever main section is currently in view.
const sectionIds = ["home", "programs", "faq", "contact"];
const sections = sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === id);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
);

sections.forEach((section) => sectionObserver.observe(section));

// ============ Program cards + inline details ============
function programIconSvg(icon) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>`;
}

function renderProgramCard(program) {
  return `
    <button class="program-card" data-program-link="${program.id}">
      <div class="program-icon">${programIconSvg(program.icon)}</div>
      <h3>${program.name}</h3>
      <p>${program.tagline}</p>
      <span class="card-link">View details &darr;</span>
    </button>
  `;
}

function renderProgramDetail(program) {
  return `
    <div class="program-detail" id="program-${program.id}">
      <div class="detail-header">
        <div class="program-icon">${programIconSvg(program.icon)}</div>
        <h2>${program.name}</h2>
      </div>
      <div class="detail-grid">
        <div>
          <h4>Overview</h4>
          <p>${program.overview}</p>
          <h4>Key Benefits</h4>
          <ul>${program.benefits.map((b) => `<li>${b}</li>`).join("")}</ul>
          <h4>What to Expect</h4>
          <p>${program.whatToExpect}</p>
        </div>
        <div class="side-panel">
          <div class="row"><span>Session Length</span><span>${program.duration}</span></div>
          <div class="row"><span>Frequency</span><span>${program.frequency}</span></div>
          <div class="row"><span>Format</span><span>${program.format}</span></div>
          <div class="row"><span>Best For</span><span>${program.level}</span></div>
          <a href="#contact" class="btn btn-primary" style="width:100%;margin-top:18px;">Book a Consultation</a>
        </div>
      </div>
    </div>
  `;
}

function renderPrograms() {
  document.getElementById("programCardGrid").innerHTML = PROGRAMS.map(renderProgramCard).join("");
  document.getElementById("programDetails").innerHTML = PROGRAMS.map(renderProgramDetail).join("");
}

function attachCardListeners() {
  document.querySelectorAll("[data-program-link]").forEach((card) => {
    card.addEventListener("click", () => {
      const target = document.getElementById(`program-${card.dataset.programLink}`);
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.classList.add("flash-highlight");
      setTimeout(() => target.classList.remove("flash-highlight"), 1200);
    });
  });
}

// ============ FAQ accordion ============
function renderFaqList() {
  const list = document.getElementById("faqList");
  list.innerHTML = FAQS.map(
    (item, i) => `
      <div class="faq-item" data-index="${i}">
        <button class="faq-question" type="button">
          <span>${item.q}</span>
          <span class="icon">+</span>
        </button>
        <div class="faq-answer"><p>${item.a}</p></div>
      </div>
    `
  ).join("");

  list.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".faq-item").classList.toggle("open");
    });
  });
}

// ============ Ask a question form ============
const askForm = document.getElementById("askQuestionForm");
const aqStatus = document.getElementById("aqStatus");

askForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  aqStatus.textContent = "";
  aqStatus.className = "form-status";

  const payload = {
    name: document.getElementById("aqName").value.trim(),
    email: document.getElementById("aqEmail").value.trim(),
    question: document.getElementById("aqQuestion").value.trim(),
  };

  if (!payload.name || !payload.email || !payload.question) {
    aqStatus.textContent = "Please fill in all fields.";
    aqStatus.className = "form-status error";
    return;
  }

  const submitBtn = askForm.querySelector("button[type=submit]");
  submitBtn.disabled = true;

  try {
    await saveToSupabase("program_questions", payload);
    aqStatus.textContent = "✓ Sent successfully! Our care team will reply within 24 hours.";
    aqStatus.className = "form-status success";
    askForm.reset();
  } catch (err) {
    console.error(err);
    aqStatus.textContent = "Something went wrong. Please try again shortly.";
    aqStatus.className = "form-status error";
  } finally {
    submitBtn.disabled = false;
  }
});

// ============ Contact form ============
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  contactStatus.textContent = "";
  contactStatus.className = "form-status";

  const payload = {
    name: document.getElementById("cName").value.trim(),
    phone: document.getElementById("cPhone").value.trim(),
    email: document.getElementById("cEmail").value.trim(),
    message: document.getElementById("cMessage").value.trim(),
  };

  if (!payload.name || !payload.phone || !payload.email) {
    contactStatus.textContent = "Please fill in your name, phone and email.";
    contactStatus.className = "form-status error";
    return;
  }

  const submitBtn = document.getElementById("contactSubmitBtn");
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  try {
    await saveToSupabase("longer_life", payload);
    contactStatus.textContent = "✓ Sent successfully! We'll get back to you within one business day.";
    contactStatus.className = "form-status success";
    contactForm.reset();
  } catch (err) {
    console.error(err);
    contactStatus.textContent = "Something went wrong sending your message. Please try again.";
    contactStatus.className = "form-status error";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";
  }
});

// ============ Init ============
renderPrograms();
attachCardListeners();
renderFaqList();
