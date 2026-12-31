(function () {
const {
  PROFILE,
  CONSOLE_TABS,
  SKILLS,
  EXPERIENCE,
  VIRTUAL_EXPERIENCE,
  PROJECTS,
  CERTIFICATIONS,
  EDUCATION,
  CODING_PROFILES,
} = window.PORTFOLIO_DATA;

/* --------------------------------------------------------------------------
   Helpers & Toast
   -------------------------------------------------------------------------- */
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2800);
}

async function copyText(text, label = "Text") {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard: ${text}`);
  } catch {
    const tmp = document.createElement("textarea");
    tmp.value = text;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    document.body.removeChild(tmp);
    showToast(`${label} copied to clipboard`);
  }
}

/* --------------------------------------------------------------------------
   Scroll Progress, Scroll-Spy & Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const progressBar = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }

    const offset = window.scrollY + 140;
    let currentId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= offset) {
        currentId = `#${sec.id}`;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === currentId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

let revealObserver = null;

function observeReveals(root = document) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = root.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => entry.target.classList.add("is-visible"), delay);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }

  targets.forEach((el) => {
    if (!el.classList.contains("is-visible")) {
      revealObserver.observe(el);
    }
  });
}

/* --------------------------------------------------------------------------
   Mobile Navigation
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  function setOpen(isOpen) {
    drawer.hidden = !isOpen;
    toggle.setAttribute("aria-expanded", String(isOpen));
  }

  toggle.addEventListener("click", () => {
    setOpen(drawer.hidden);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

/* --------------------------------------------------------------------------
   Hero Role Rotator & Neural Constellation Canvas
   -------------------------------------------------------------------------- */
function initRoleRotator() {
  const target = document.getElementById("roleRotator");
  if (!target) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    target.textContent = PROFILE.roles[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = PROFILE.roles[0].length;
  let deleting = true;

  function tick() {
    const current = PROFILE.roles[roleIdx];
    if (deleting) {
      charIdx--;
      target.textContent = current.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % PROFILE.roles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 34);
    } else {
      charIdx++;
      target.textContent = current.slice(0, charIdx);
      if (charIdx >= current.length) {
        deleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 55);
    }
  }

  setTimeout(tick, 2200);
}

function initNeuralCanvas() {
  const canvas = document.getElementById("neuralCanvas");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let nodes = [];
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = rect.width;
    height = canvas.height = rect.height;
    const count = Math.min(48, Math.max(20, Math.floor(width / 32)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.6 + 1.1,
    }));
  }

  canvas.parentElement.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  canvas.parentElement.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  function frame() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 189, 248, 0.55)";
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - dist / 130) * 0.25})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      const mouseDist = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (mouseDist < 155) {
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - mouseDist / 155) * 0.42})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  frame();
}

/* --------------------------------------------------------------------------
   Interactive Hero Console
   -------------------------------------------------------------------------- */
function initHeroConsole() {
  const tabs = document.querySelectorAll(".console-tab");
  const codeEl = document.getElementById("consoleCode");
  const filenameEl = document.getElementById("consoleFilename");
  const langEl = document.getElementById("consoleLang");
  if (!codeEl) return;

  function renderTab(key) {
    const data = CONSOLE_TABS[key];
    if (!data) return;
    filenameEl.textContent = data.filename;
    langEl.textContent = data.lang;
    codeEl.innerHTML = data.lines
      .map(
        (line) =>
          `<div class="code-line"><span class="line-num">${line.num}</span><span>${line.code || " "}</span></div>`
      )
      .join("");
  }

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderTab(btn.dataset.tab);
    });
  });

  renderTab("agent");
}

/* --------------------------------------------------------------------------
   Skills Matrix
   -------------------------------------------------------------------------- */
function initSkills() {
  const grid = document.getElementById("skillsGrid");
  const filterBtns = document.querySelectorAll("#skillFilters .filter-btn");
  if (!grid) return;

  function renderSkills(filter = "all") {
    const items = filter === "all" ? SKILLS : SKILLS.filter((s) => s.category === filter);
    grid.innerHTML = items
      .map(
        (skill) => `
      <article class="skill-card reveal is-visible">
        <div class="skill-top">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-level">${skill.level}</span>
        </div>
        <p class="skill-note">${skill.note}</p>
      </article>`
      )
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderSkills(btn.dataset.filter);
    });
  });

  renderSkills("all");
}

/* --------------------------------------------------------------------------
   Experience & Virtual Experience
   -------------------------------------------------------------------------- */
function renderExperience() {
  const timeline = document.getElementById("experienceTimeline");
  const virtualList = document.getElementById("virtualExperienceList");

  if (timeline) {
    timeline.innerHTML = EXPERIENCE.map(
      (exp, idx) => `
      <article class="timeline-card reveal" data-delay="${idx * 80}">
        <div class="exp-header">
          <div>
            <h3 class="exp-role">${exp.role}</h3>
            <div class="exp-company">${exp.company} · ${exp.mode}</div>
          </div>
          <div class="exp-meta">${exp.period}</div>
        </div>
        <ul class="exp-bullets">
          ${exp.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="exp-tags">
          ${exp.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}
        </div>
      </article>`
    ).join("");
  }

  if (virtualList) {
    virtualList.innerHTML = VIRTUAL_EXPERIENCE.map(
      (item) => `
      <div class="virtual-item">
        <div class="virtual-item-top">
          <strong>${item.org}</strong>
          <span class="virtual-year">${item.year}</span>
        </div>
        <div class="virtual-program">${item.program}</div>
        <p class="virtual-focus">${item.focus}</p>
      </div>`
    ).join("");
  }
}

/* --------------------------------------------------------------------------
   Projects & Interactive Deep-Dive Modal
   -------------------------------------------------------------------------- */
function initProjects() {
  const grid = document.getElementById("projectsGrid");
  const filterBtns = document.querySelectorAll("#projectFilters .filter-btn");
  if (!grid) return;

  function renderProjects(filter = "all") {
    const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    grid.innerHTML = list
      .map(
        (proj) => `
      <article class="project-card reveal is-visible">
        <div class="project-top">
          <span class="project-cat">${proj.categoryLabel}</span>
          <span class="project-metric">${proj.metric}</span>
        </div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-summary">${proj.summary}</p>
        <ul class="project-bullets">
          ${proj.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
        <div class="project-tech">
          ${proj.tech.map((t) => `<span class="tag-pill">${t}</span>`).join("")}
        </div>
        <div class="project-actions">
          <button type="button" class="btn btn-primary btn-sm open-project-btn" data-project="${proj.id}">
            Inspect Architecture &amp; Demo
          </button>
          <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            GitHub ↗
          </a>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".open-project-btn").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.project));
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects("all");
}

function buildInteractiveDemo(project) {
  const demoBox = document.getElementById("modalDemo");
  if (!demoBox) return;

  if (project.demoType === "attendance") {
    const sessions = [
      { label: "Session A (CSE-AIML)", present: 47, total: 50, latency: "38ms/frame", status: "SQLite Committed" },
      { label: "Session B (ML Lab)", present: 49, total: 50, latency: "34ms/frame", status: "SQLite Committed" },
      { label: "Session C (DSA Review)", present: 45, total: 50, latency: "41ms/frame", status: "SQLite Committed" },
    ];
    demoBox.innerHTML = `
      <div class="demo-controls">
        ${sessions
          .map((s, i) => `<button type="button" class="demo-chip ${i === 0 ? "active" : ""}" data-idx="${i}">${s.label}</button>`)
          .join("")}
      </div>
      <div class="demo-output" id="demoOutput"></div>`;

    const out = demoBox.querySelector("#demoOutput");
    const render = (idx) => {
      const s = sessions[idx];
      const pct = Math.round((s.present / s.total) * 100);
      out.innerHTML = `
        <div>Recognized Faces: <strong>${s.present} / ${s.total} unique profiles</strong> (${pct}% attendance)</div>
        <div class="demo-score-bar"><div class="demo-score-fill" style="width:${pct}%"></div></div>
        <div>Avg OpenCV Inference: ${s.latency} · DB Status: ${s.status}</div>
      `;
    };
    render(0);
    demoBox.querySelectorAll(".demo-chip").forEach((c) => {
      c.addEventListener("click", () => {
        demoBox.querySelectorAll(".demo-chip").forEach((x) => x.classList.remove("active"));
        c.classList.add("active");
        render(Number(c.dataset.idx));
      });
    });
  } else if (project.demoType === "ats") {
    const presets = [
      {
        label: "AI / ML Engineer JD",
        score: 91,
        matched: ["Python", "Scikit-learn", "NLP", "Machine Learning", "SQL"],
        missing: ["Docker", "MLflow"],
        tip: "Highlight LangGraph/RAG orchestration and quantified model metrics near top.",
      },
      {
        label: "SDE (C++ / DSA) JD",
        score: 88,
        matched: ["C++", "DSA", "Python", "SQL", "MongoDB"],
        missing: ["System Design", "REST APIs"],
        tip: "Lead with 1,000+ LeetCode/Codeforces solutions and Codeforces Pupil rank.",
      },
      {
        label: "Data Analyst JD",
        score: 94,
        matched: ["Python", "SQL", "Pandas", "Power BI", "Tableau"],
        missing: ["Snowflake"],
        tip: "Strong alignment across InAmigos & Deloitte/Tata visualization workflows.",
      },
    ];
    demoBox.innerHTML = `
      <div class="demo-controls">
        ${presets
          .map((p, i) => `<button type="button" class="demo-chip ${i === 0 ? "active" : ""}" data-idx="${i}">${p.label}</button>`)
          .join("")}
      </div>
      <div class="demo-output" id="demoOutput"></div>`;

    const out = demoBox.querySelector("#demoOutput");
    const render = (idx) => {
      const p = presets[idx];
      out.innerHTML = `
        <div>ATS Match Score: <strong>${p.score}%</strong></div>
        <div class="demo-score-bar"><div class="demo-score-fill" style="width:${p.score}%"></div></div>
        <div>Matched Keywords: ${p.matched.join(", ")}</div>
        <div>Suggested Additions: ${p.missing.join(", ")}</div>
        <div style="margin-top:6px;color:#38bdf8;">NLP Tip: ${p.tip}</div>
      `;
    };
    render(0);
    demoBox.querySelectorAll(".demo-chip").forEach((c) => {
      c.addEventListener("click", () => {
        demoBox.querySelectorAll(".demo-chip").forEach((x) => x.classList.remove("active"));
        c.classList.add("active");
        render(Number(c.dataset.idx));
      });
    });
  } else {
    const seeds = [
      {
        label: "Interstellar (Sci-Fi)",
        recs: [
          { title: "Inception", sim: "0.91" },
          { title: "Arrival", sim: "0.87" },
          { title: "The Martian", sim: "0.84" },
        ],
      },
      {
        label: "The Dark Knight (Thriller)",
        recs: [
          { title: "Batman Begins", sim: "0.93" },
          { title: "Se7en", sim: "0.85" },
          { title: "Memento", sim: "0.82" },
        ],
      },
      {
        label: "3 Idiots (Drama)",
        recs: [
          { title: "Taare Zameen Par", sim: "0.89" },
          { title: "Chhichhore", sim: "0.86" },
          { title: "PK", sim: "0.83" },
        ],
      },
    ];
    demoBox.innerHTML = `
      <div class="demo-controls">
        ${seeds
          .map((s, i) => `<button type="button" class="demo-chip ${i === 0 ? "active" : ""}" data-idx="${i}">${s.label}</button>`)
          .join("")}
      </div>
      <div class="demo-output" id="demoOutput"></div>`;

    const out = demoBox.querySelector("#demoOutput");
    const render = (idx) => {
      const s = seeds[idx];
      out.innerHTML = `
        <div style="margin-bottom:6px;">Top Cosine-Similarity Recommendations for <strong>${s.label}</strong>:</div>
        ${s.recs
          .map(
            (r, rank) =>
              `<div>#${rank + 1} ${r.title} <span style="color:#34d399;">(cosine_sim: ${r.sim})</span></div>`
          )
          .join("")}
      `;
    };
    render(0);
    demoBox.querySelectorAll(".demo-chip").forEach((c) => {
      c.addEventListener("click", () => {
        demoBox.querySelectorAll(".demo-chip").forEach((x) => x.classList.remove("active"));
        c.classList.add("active");
        render(Number(c.dataset.idx));
      });
    });
  }
}

let modalTriggerBtn = null;

function openProjectModal(projectId) {
  const modal = document.getElementById("projectModal");
  const proj = PROJECTS.find((p) => p.id === projectId);
  if (!modal || !proj) return;

  modalTriggerBtn = document.activeElement;
  document.getElementById("modalCategory").textContent = `${proj.categoryLabel} · ${proj.metric}`;
  document.getElementById("modalTitle").textContent = proj.title;
  document.getElementById("modalSummary").textContent = proj.summary;
  document.getElementById("modalPipeline").innerHTML = proj.pipeline
    .map(
      (step) => `
    <div class="pipeline-step">
      <span>STEP ${step.step}</span>
      <strong>${step.title}</strong>
      <p>${step.detail}</p>
    </div>`
    )
    .join("");
  document.getElementById("modalTech").innerHTML = proj.tech
    .map((t) => `<span class="tag-pill">${t}</span>`)
    .join("");
  document.getElementById("modalGithub").href = proj.github;

  buildInteractiveDemo(proj);
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

function initModalControls() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalClose");
  if (!modal || !closeBtn) return;

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (modalTriggerBtn && typeof modalTriggerBtn.focus === "function") {
      modalTriggerBtn.focus();
    }
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* --------------------------------------------------------------------------
   Profiles, Heatmap, Education & Certifications
   -------------------------------------------------------------------------- */
function renderProfiles() {
  const grid = document.getElementById("profilesGrid");
  if (grid) {
    grid.innerHTML = CODING_PROFILES.map(
      (p, idx) => `
      <article class="profile-card reveal" data-delay="${idx * 80}">
        <div class="profile-top">
          <span class="profile-name">${p.platform}</span>
          <span class="profile-badge ${p.accent}">${p.badge}</span>
        </div>
        <div class="profile-handle">${p.handle}</div>
        <p class="profile-detail">${p.detail}</p>
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
          ${p.cta} ↗
        </a>
      </article>`
    ).join("");
  }

  const heatmap = document.getElementById("cpHeatmap");
  if (heatmap) {
    const pattern = [2, 3, 4, 2, 1, 3, 4, 3, 2, 4, 3, 2, 4, 4, 3, 2];
    const cells = [];
    for (let i = 0; i < 64; i++) {
      const lvl = pattern[(i * 7 + (i % 5)) % pattern.length];
      cells.push(`<span class="heat-cell lvl-${lvl}"></span>`);
    }
    heatmap.innerHTML = cells.join("");
  }
}

function renderCredentials() {
  const eduList = document.getElementById("educationList");
  const certsGrid = document.getElementById("certsGrid");

  if (eduList) {
    eduList.innerHTML = EDUCATION.map(
      (edu) => `
      <article class="edu-card reveal">
        <div class="edu-top">
          <div>
            <h4>${edu.institution}</h4>
            <div class="edu-degree">${edu.degree}</div>
          </div>
          <span class="edu-period">${edu.period}</span>
        </div>
        <span class="edu-score">${edu.score}</span>
        <ul class="edu-highlights">
          ${edu.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </article>`
    ).join("");
  }

  if (certsGrid) {
    certsGrid.innerHTML = CERTIFICATIONS.map(
      (cert, idx) => `
      <article class="cert-card reveal" data-delay="${idx * 60}">
        <span class="cert-code">${cert.code}</span>
        <h4>${cert.title}</h4>
        <div class="cert-issuer">${cert.issuer}</div>
        <p class="cert-focus">${cert.focus}</p>
      </article>`
    ).join("");
  }
}

/* --------------------------------------------------------------------------
   Contact Form, Copy Buttons & Resume Download Feedback
   -------------------------------------------------------------------------- */
function initContactAndActions() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.dataset.copy, btn.dataset.label || "Value");
    });
  });

  document.querySelectorAll(".resume-download-trigger").forEach((link) => {
    link.addEventListener("click", () => {
      showToast("Downloading Shaurya_Rastogi_Resume.pdf");
    });
  });

  const form = document.getElementById("contactForm");
  const copyMsgBtn = document.getElementById("copyMessageBtn");
  const statusEl = document.getElementById("formStatus");
  if (!form) return;

  function getFormData() {
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const topic = document.getElementById("inquiryType").value;
    const message = document.getElementById("senderMessage").value.trim();
    return { name, email, topic, message };
  }

  function validate({ name, email, message }) {
    if (!name || !email || !message) {
      statusEl.style.color = "#fbbf24";
      statusEl.textContent = "Please fill in your name, email, and message.";
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      statusEl.style.color = "#fbbf24";
      statusEl.textContent = "Please enter a valid email address.";
      return false;
    }
    return true;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = getFormData();
    if (!validate(data)) return;

    const subject = encodeURIComponent(`[Portfolio] ${data.topic} — from ${data.name}`);
    const body = encodeURIComponent(
      `Hi Shaurya,\n\n${data.message}\n\nBest regards,\n${data.name}\n(${data.email})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    statusEl.style.color = "#34d399";
    statusEl.textContent = `Opening your email client to send to ${PROFILE.email}...`;
    showToast("Email draft opened!");
  });

  if (copyMsgBtn) {
    copyMsgBtn.addEventListener("click", () => {
      const data = getFormData();
      if (!validate(data)) return;
      const formatted = `To: ${PROFILE.email}\nSubject: ${data.topic} — ${data.name}\n\n${data.message}\n\nReply to: ${data.email}`;
      copyText(formatted, "Formatted message");
      statusEl.style.color = "#34d399";
      statusEl.textContent = "Formatted message copied to clipboard!";
    });
  }
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScrollEffects();
  initRoleRotator();
  initNeuralCanvas();
  initHeroConsole();
  initSkills();
  renderExperience();
  initProjects();
  initModalControls();
  renderProfiles();
  renderCredentials();
  initContactAndActions();
  observeReveals();
});
})();
