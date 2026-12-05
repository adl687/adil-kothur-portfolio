(() => {
  "use strict";

  const CATEGORY_LABELS = {
    operations: "Operations & Management",
    analytics: "Data & Business Intelligence",
    ai: "AI & Design",
    finance: "Finance & Taxation"
  };

  const CERTIFICATES = [
    {
      slug: "become-a-six-sigma-green-belt",
      title: "Become a Six Sigma Green Belt",
      category: "operations",
      issuer: "LinkedIn Learning",
      issuerGroup: "LinkedIn Learning",
      date: "Dec 01, 2026",
      duration: "16h 23m · Learning Path",
      credentialId: "bdb6ba545071d2f847b2a5ea7ddee5f137e1d0e4de408c94f6535158a1218216",
      file: "assets/certificates/Become-a-Six-Sigma-Green-Belt.pdf",
      format: "pdf",
      skills: ["Six Sigma Green Belt", "Operations", "Process Improvement"]
    },
    {
      slug: "mindsets-and-strategies-for-negotiation-success",
      title: "Mindsets and Strategies for Negotiation Success",
      category: "operations",
      issuer: "LinkedIn Learning",
      issuerGroup: "LinkedIn Learning",
      date: "Dec 01, 2026",
      duration: "27m · Course",
      credentialId: "c6864b4ad70a3b8bf476102878d936939de78a35898e7067c85701a34cdab8b4",
      file: "assets/certificates/Mindsets-and-Strategies-for-Negotiation-Success.pdf",
      format: "pdf",
      skills: ["Successful Negotiation", "Stakeholder Alignment"]
    },
    {
      slug: "microsoft-power-bi",
      title: "Microsoft Power BI",
      category: "analytics",
      issuer: "St. Joseph's College (Devagiri) & G-TEC",
      issuerGroup: "St. Joseph's College",
      date: "Mar 31, 2025",
      duration: "8 Weeks · Academic Year 2024–2025",
      credentialId: "Folio No: DVMPBI24062",
      file: "assets/certificates/Microsoft-Power-BI.jpg",
      format: "image",
      skills: ["Power BI", "Business Intelligence", "Dashboards"]
    },
    {
      slug: "the-complete-sql-bootcamp-go-from-zero-to-hero",
      title: "The Complete SQL Bootcamp: Go from Zero to Hero",
      category: "analytics",
      issuer: "Udemy · Jose Portilla, Pierian Training",
      issuerGroup: "Udemy",
      date: "Jun 22, 2026",
      duration: "9 total hours",
      credentialId: "UC-f8ce772d-556c-415f-a7a1-1cbd90c8079a",
      verifyUrl: "https://ude.my/UC-f8ce772d-556c-415f-a7a1-1cbd90c8079a",
      file: "assets/certificates/The-Complete-SQL-Bootcamp-Go-from-Zero-to-Hero.pdf",
      format: "pdf",
      skills: ["SQL", "Relational Databases", "Data Querying"]
    },
    {
      slug: "basic-and-advanced-ms-excel-application-in-business",
      title: "Basic and Advanced MS Excel Application in Business",
      category: "analytics",
      issuer: "St. Joseph's College (Devagiri) & LeAF Academy",
      issuerGroup: "St. Joseph's College",
      date: "Mar 30, 2024",
      duration: "8 Weeks · Academic Year 2023–2024",
      credentialId: "Folio No: DVEXAB23001",
      file: "assets/certificates/Basic-and-Advanced-MS-Excel-Application-in-Business.jpg",
      format: "image",
      skills: ["Microsoft Excel", "Business Spreadsheets"]
    },
    {
      slug: "getting-started-with-ai-and-machine-learning",
      title: "Getting Started with AI and Machine Learning",
      category: "ai",
      issuer: "LinkedIn Learning",
      issuerGroup: "LinkedIn Learning",
      date: "Nov 29, 2026",
      duration: "13h 21m · Learning Path",
      credentialId: "1f1c01f0f2041ab29ef4d87ea4b3d5a168ce09cbddb281f1359f5ccfb57fd170",
      file: "assets/certificates/Getting-Started-with-AI-and-Machine-Learning.pdf",
      format: "pdf",
      skills: ["Machine Learning", "Neural Networks", "Reinforcement Learning"]
    },
    {
      slug: "ai-for-productivity-elearning-program",
      title: "AI for Productivity eLearning program",
      category: "ai",
      issuer: "Ernst & Young Associates LLP",
      issuerGroup: "Ernst & Young Associates LLP",
      date: "Nov 19, 2026",
      duration: "2 Hours · eLearning",
      credentialId: "OMGEF2F2LBP4O",
      file: "assets/certificates/AI-for-Productivity-eLearning-program.pdf",
      format: "pdf",
      skills: ["AI Productivity", "Operational Efficiency"]
    },
    {
      slug: "prompt-engineering-for-study-and-work-elearning-program",
      title: "Prompt Engineering for Study and Work eLearning program",
      category: "ai",
      issuer: "Ernst & Young Associates LLP",
      issuerGroup: "Ernst & Young Associates LLP",
      date: "Nov 19, 2026",
      duration: "2 Hours · eLearning",
      credentialId: "312G3N4U8Y4X6",
      file: "assets/certificates/Prompt-Engineering-for-Study-and-Work-eLearning-program.pdf",
      format: "pdf",
      skills: ["Prompt Engineering", "Applied AI"]
    },
    {
      slug: "ai-in-spreadsheets-elearning-program",
      title: "AI In Spreadsheets eLearning program",
      category: "ai",
      issuer: "Ernst & Young Associates LLP",
      issuerGroup: "Ernst & Young Associates LLP",
      date: "Nov 19, 2026",
      duration: "2 Hours · eLearning",
      credentialId: "8VKUT9SMLHJI4",
      file: "assets/certificates/AI-In-Spreadsheets-eLearning-program.pdf",
      format: "pdf",
      skills: ["AI in Spreadsheets", "Excel Automation"]
    },
    {
      slug: "ai-in-creativity-elearning-program",
      title: "AI In Creativity eLearning program",
      category: "ai",
      issuer: "Ernst & Young Associates LLP",
      issuerGroup: "Ernst & Young Associates LLP",
      date: "Nov 19, 2026",
      duration: "2 Hours · eLearning",
      credentialId: "CSMF1GN74WB2B",
      file: "assets/certificates/AI-In-Creativity-eLearning-program.pdf",
      format: "pdf",
      skills: ["AI Creativity", "Advertising & Ideation"]
    },
    {
      slug: "ai-powered-cybersecurity-elearning-program",
      title: "AI Powered Cybersecurity eLearning program",
      category: "ai",
      issuer: "Ernst & Young Associates LLP",
      issuerGroup: "Ernst & Young Associates LLP",
      date: "Nov 19, 2026",
      duration: "2 Hours · eLearning",
      credentialId: "A2SBSCXFMEQAN",
      file: "assets/certificates/AI-Powered-Cybersecurity-eLearning-program.pdf",
      format: "pdf",
      skills: ["AI Cybersecurity", "Enterprise Risk"]
    },
    {
      slug: "design-thinking-and-ux-ui-fundamentals-elearning-program",
      title: "Design Thinking & UX/UI Fundamentals eLearning program",
      category: "ai",
      issuer: "Ernst & Young Associates LLP",
      issuerGroup: "Ernst & Young Associates LLP",
      date: "Nov 19, 2026",
      duration: "2 Hours · eLearning",
      credentialId: "YVT78YQHHVGUM",
      file: "assets/certificates/Design-Thinking-and-UX-UI-Fundamentals-eLearning-program.pdf",
      format: "pdf",
      skills: ["Design Thinking", "UX/UI Fundamentals"]
    },
    {
      slug: "practical-e-filing-of-income-tax-gst-tds-and-provident-fund",
      title: "Practical E-filing of Income Tax, GST, TDS and Provident Fund",
      category: "finance",
      issuer: "St. Joseph's College (Devagiri) & G-TEC",
      issuerGroup: "St. Joseph's College",
      date: "Mar 31, 2026",
      duration: "12 Weeks · Academic Year 2025–2026",
      credentialId: "Folio No: DVPREF25063",
      file: "assets/certificates/Practical-E-filing-of-Income-Tax-GST-TDS-and-Provident-Fund.jpg",
      format: "image",
      skills: ["Income Tax", "GST", "TDS", "Provident Fund"]
    }
  ];

  const state = {
    category: "all",
    issuer: "all",
    query: "",
    filtered: [...CERTIFICATES],
    activeModalIndex: -1,
    modalMode: "cert"
  };

  const els = {
    scrollProgress: document.getElementById("scrollProgress"),
    siteHeader: document.getElementById("siteHeader"),
    menuToggle: document.getElementById("menuToggle"),
    navLinks: document.getElementById("navLinks"),
    certGrid: document.getElementById("certGrid"),
    resultsMeta: document.getElementById("resultsMeta"),
    certSearch: document.getElementById("certSearch"),
    categoryTabs: document.getElementById("categoryTabs"),
    issuerChips: document.getElementById("issuerChips"),
    timeline: document.getElementById("timeline"),
    timelineProgress: document.getElementById("timelineProgress"),
    viewerModal: document.getElementById("viewerModal"),
    modalCategory: document.getElementById("modalCategory"),
    modalTitle: document.getElementById("modalTitle"),
    modalMeta: document.getElementById("modalMeta"),
    modalBody: document.getElementById("modalBody"),
    modalSkills: document.getElementById("modalSkills"),
    modalId: document.getElementById("modalId"),
    modalOpenDirectBtn: document.getElementById("modalOpenDirectBtn"),
    modalVerifyBtn: document.getElementById("modalVerifyBtn"),
    modalPrevBtn: document.getElementById("modalPrevBtn"),
    modalNextBtn: document.getElementById("modalNextBtn"),
    modalCopyLinkBtn: document.getElementById("modalCopyLinkBtn"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    openCvBtn: document.getElementById("openCvBtn"),
    previewCvInlineBtn: document.getElementById("previewCvInlineBtn"),
    copyEmailBtn: document.getElementById("copyEmailBtn"),
    recruiterForm: document.getElementById("recruiterForm"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2600);
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  /* Interactive Hero Particle Network */
  function initHeroCanvas() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    const pointer = { x: -9999, y: -9999 };
    let nodes = [];
    let rafId = null;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(26, Math.min(58, Math.floor(rect.width / 24)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1.2
      }));
    }

    function draw() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        const dxp = a.x - pointer.x;
        const dyp = a.y - pointer.y;
        const distP = Math.hypot(dxp, dyp);
        if (distP < 130 && distP > 0) {
          a.x += (dxp / distP) * 0.8;
          a.y += (dyp / distP) * 0.8;
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(229, 190, 96, 0.55)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(116, 227, 223, ${(1 - d / 135) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });

    canvas.parentElement.addEventListener("mouseleave", () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    window.addEventListener("resize", resize);
    resize();
    draw();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) cancelAnimationFrame(rafId);
      else if (!document.hidden) draw();
    });
  }

  /* 3D Tilt & Mouse Spotlight for Cards */
  function attachTiltListeners(root = document) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    root.querySelectorAll("[data-tilt]").forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -6;
        const ry = ((x / rect.width) - 0.5) * 6;
        card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
        card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* Scroll Effects: Progress, Sticky Header, Active Section, Timeline Progress */
  function initScrollEffects() {
    const sections = [...document.querySelectorAll("main section[id]")];
    const navItems = [...document.querySelectorAll(".nav-link")];

    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      els.scrollProgress.style.width = `${progress}%`;
      els.siteHeader.classList.toggle("scrolled", scrollTop > 20);

      let currentId = "";
      for (const sec of sections) {
        const top = sec.offsetTop - 130;
        if (scrollTop >= top) currentId = sec.id;
      }
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });

      if (els.timeline && els.timelineProgress) {
        const rect = els.timeline.getBoundingClientRect();
        const viewportH = window.innerHeight;
        const passed = Math.max(0, Math.min(rect.height, viewportH * 0.72 - rect.top));
        const pct = rect.height > 0 ? (passed / rect.height) * 100 : 0;
        els.timelineProgress.style.height = `${Math.min(100, Math.max(0, pct))}%`;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Reveal on Scroll + Animated Metrics */
  function initRevealObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    const metricEls = document.querySelectorAll(".metric-value[data-count]");
    const metricObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count);
          const start = performance.now();
          const duration = 700;

          function tick(now) {
            const t = Math.min(1, (now - start) / duration);
            el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
            if (t < 1) requestAnimationFrame(tick);
            else el.textContent = String(target);
          }

          requestAnimationFrame(tick);
          metricObs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    metricEls.forEach((el) => metricObs.observe(el));
  }

  /* Certificates Filtering & Rendering */
  function filterCertificates() {
    const q = state.query.trim().toLowerCase();
    state.filtered = CERTIFICATES.filter((cert) => {
      const catOk = state.category === "all" || cert.category === state.category;
      const issuerOk = state.issuer === "all" || cert.issuerGroup === state.issuer;
      const textOk =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.credentialId.toLowerCase().includes(q) ||
        cert.skills.some((s) => s.toLowerCase().includes(q));
      return catOk && issuerOk && textOk;
    });
    renderCertificates();
  }

  function renderCertificates() {
    const list = state.filtered;
    els.resultsMeta.textContent = `Showing ${list.length} of ${CERTIFICATES.length} verified certificates`;

    if (list.length === 0) {
      els.certGrid.innerHTML = `
        <div class="empty-state">
          <p>No certificates matched your current filter or search.</p>
          <button type="button" class="btn btn-sm btn-teal" id="resetFiltersBtn">Reset Filters</button>
        </div>
      `;
      document.getElementById("resetFiltersBtn")?.addEventListener("click", resetFilters);
      return;
    }

    els.certGrid.innerHTML = list
      .map(
        (cert) => `
      <article class="cert-card tilt-card" data-tilt data-cat="${escapeHtml(cert.category)}" id="card-${escapeHtml(cert.slug)}">
        <div class="tilt-glare" aria-hidden="true"></div>
        <div class="cert-card-top">
          <span class="cert-cat-pill">${escapeHtml(CATEGORY_LABELS[cert.category])}</span>
          <span class="cert-format-pill">${cert.format === "pdf" ? "PDF" : "IMAGE"}</span>
        </div>

        <div>
          <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
          <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
        </div>

        <div class="cert-meta-list">
          <span>Completed: <strong>${escapeHtml(cert.date)}</strong> · ${escapeHtml(cert.duration)}</span>
          <span class="cert-id-line">ID: ${escapeHtml(cert.credentialId)}</span>
        </div>

        <div class="cert-skills">
          ${cert.skills.map((skill) => `<span class="cert-skill-tag">${escapeHtml(skill)}</span>`).join("")}
        </div>

        <div class="cert-actions">
          <a href="#cert/${escapeHtml(cert.slug)}" class="btn btn-teal cert-preview-link" data-slug="${escapeHtml(cert.slug)}">
            Preview
          </a>
          <a href="${escapeHtml(cert.file)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-dark">
            Open File ↗
          </a>
          ${
            cert.verifyUrl
              ? `<a href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Verify ↗</a>`
              : ""
          }
        </div>
      </article>
    `
      )
      .join("");

    attachTiltListeners(els.certGrid);
  }

  function setCategory(category) {
    state.category = category;
    els.categoryTabs.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.category === category;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    filterCertificates();
  }

  function setIssuer(issuer) {
    state.issuer = issuer;
    els.issuerChips.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.issuer === issuer);
    });
    filterCertificates();
  }

  function resetFilters() {
    state.category = "all";
    state.issuer = "all";
    state.query = "";
    els.certSearch.value = "";
    setCategory("all");
    setIssuer("all");
  }

  /* Interactive Modal Viewer (Certificates + CV) */
  function openCertificateModal(slug, updateHash = true) {
    const idx = CERTIFICATES.findIndex((c) => c.slug === slug);
    if (idx === -1) return;

    const cert = CERTIFICATES[idx];
    state.modalMode = "cert";
    state.activeModalIndex = idx;

    els.modalCategory.textContent = CATEGORY_LABELS[cert.category];
    els.modalTitle.textContent = cert.title;
    els.modalMeta.textContent = `${cert.issuer} · ${cert.date} · ${cert.duration}`;
    els.modalOpenDirectBtn.href = cert.file;
    els.modalOpenDirectBtn.textContent = "Open File ↗";

    if (cert.verifyUrl) {
      els.modalVerifyBtn.hidden = false;
      els.modalVerifyBtn.href = cert.verifyUrl;
    } else {
      els.modalVerifyBtn.hidden = true;
    }

    els.modalPrevBtn.hidden = false;
    els.modalNextBtn.hidden = false;
    els.modalCopyLinkBtn.hidden = false;

    if (cert.format === "pdf") {
      els.modalBody.innerHTML = `<iframe src="${escapeHtml(cert.file)}#view=FitH" title="${escapeHtml(cert.title)}"></iframe>`;
    } else {
      els.modalBody.innerHTML = `<img src="${escapeHtml(cert.file)}" alt="${escapeHtml(cert.title)} certificate" />`;
    }

    els.modalSkills.innerHTML = cert.skills
      .map((s) => `<span class="cert-skill-tag">${escapeHtml(s)}</span>`)
      .join("");
    els.modalId.textContent = `ID: ${cert.credentialId}`;

    showModal();
    if (updateHash) history.replaceState(null, "", `#cert/${cert.slug}`);
  }

  function openCvModal(updateHash = true) {
    state.modalMode = "cv";
    state.activeModalIndex = -1;

    els.modalCategory.textContent = "Curriculum Vitae";
    els.modalTitle.textContent = "Adil Kothur — Curriculum Vitae";
    els.modalMeta.textContent = "MBA Candidate (Lovely Professional University) · B.Com Computer Application";
    els.modalOpenDirectBtn.href = "assets/cv/Adil-Kothur-CV.pdf";
    els.modalOpenDirectBtn.textContent = "Download / Open PDF ↗";
    els.modalVerifyBtn.hidden = true;
    els.modalPrevBtn.hidden = true;
    els.modalNextBtn.hidden = true;
    els.modalCopyLinkBtn.hidden = false;

    els.modalBody.innerHTML = `<iframe src="assets/cv/Adil-Kothur-CV.pdf#view=FitH" title="Adil Kothur CV"></iframe>`;
    els.modalSkills.innerHTML = `<span class="cert-skill-tag">Operations</span><span class="cert-skill-tag">Six Sigma Green Belt</span><span class="cert-skill-tag">Data Analytics</span>`;
    els.modalId.textContent = "assets/cv/Adil-Kothur-CV.pdf";

    showModal();
    if (updateHash) history.replaceState(null, "", "#cv");
  }

  function showModal() {
    els.viewerModal.hidden = false;
    els.viewerModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    els.modalCloseBtn.focus();
  }

  function closeModal(clearHash = true) {
    els.viewerModal.hidden = true;
    els.viewerModal.setAttribute("aria-hidden", "true");
    els.modalBody.innerHTML = "";
    document.body.style.overflow = "";
    if (clearHash && (location.hash.startsWith("#cert/") || location.hash === "#cv")) {
      history.replaceState(null, "", "#credentials");
    }
  }

  function stepModal(delta) {
    if (state.modalMode !== "cert") return;
    const nextIdx = (state.activeModalIndex + delta + CERTIFICATES.length) % CERTIFICATES.length;
    openCertificateModal(CERTIFICATES[nextIdx].slug, true);
  }

  /* Hash Routing for Direct Shareable Certificate & CV Links */
  function handleHashRoute() {
    const hash = decodeURIComponent(location.hash || "");
    if (hash.startsWith("#cert/")) {
      const slug = hash.slice("#cert/".length);
      openCertificateModal(slug, false);
    } else if (hash === "#cv") {
      openCvModal(false);
    }
  }

  /* Bind UI Events */
  function bindEvents() {
    els.menuToggle.addEventListener("click", () => {
      const open = els.navLinks.classList.toggle("open");
      els.menuToggle.setAttribute("aria-expanded", String(open));
    });

    els.navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        els.navLinks.classList.remove("open");
        els.menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    els.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (btn) setCategory(btn.dataset.category);
    });

    els.issuerChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip-btn");
      if (btn) setIssuer(btn.dataset.issuer);
    });

    els.certSearch.addEventListener("input", (e) => {
      state.query = e.target.value;
      filterCertificates();
    });

    document.querySelectorAll(".pillar-link[data-filter-category]").forEach((link) => {
      link.addEventListener("click", () => {
        setCategory(link.dataset.filterCategory);
        setIssuer("all");
      });
    });

    document.querySelectorAll(".skill-linked[data-skill-query]").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.category = "all";
        state.issuer = "all";
        state.query = chip.dataset.skillQuery;
        els.certSearch.value = state.query;
        setCategory("all");
        setIssuer("all");
        document.getElementById("credentials")?.scrollIntoView({ behavior: "smooth" });
        showToast(`Filtered credentials for "${state.query}"`);
      });
    });

    document.addEventListener("click", (e) => {
      const previewLink = e.target.closest(".cert-preview-link");
      if (previewLink) {
        e.preventDefault();
        openCertificateModal(previewLink.dataset.slug, true);
      }
    });

    els.openCvBtn.addEventListener("click", () => openCvModal(true));
    els.previewCvInlineBtn.addEventListener("click", () => openCvModal(true));

    els.modalCloseBtn.addEventListener("click", () => closeModal(true));
    els.viewerModal.addEventListener("click", (e) => {
      if (e.target === els.viewerModal) closeModal(true);
    });
    els.modalPrevBtn.addEventListener("click", () => stepModal(-1));
    els.modalNextBtn.addEventListener("click", () => stepModal(1));

    els.modalCopyLinkBtn.addEventListener("click", async () => {
      const url = location.href;
      try {
        await navigator.clipboard.writeText(url);
        showToast("Direct link copied to clipboard!");
      } catch {
        showToast("Copy link from your browser address bar");
      }
    });

    els.copyEmailBtn.addEventListener("click", async () => {
      const email = els.copyEmailBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied: " + email);
      } catch {
        showToast(email);
      }
    });

    els.recruiterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const role = document.getElementById("inquirySubject").value.trim();
      const msg = document.getElementById("inquiryMessage").value.trim();
      const subject = encodeURIComponent(`[Portfolio Inquiry] ${role} — ${name}`);
      const body = encodeURIComponent(`Hi Adil,\n\n${msg}\n\nBest regards,\n${name}`);
      window.location.href = `mailto:adilkothur007@gmail.com?subject=${subject}&body=${body}`;
      showToast("Opening your email client...");
    });

    window.addEventListener("keydown", (e) => {
      if (els.viewerModal.hidden) return;
      if (e.key === "Escape") closeModal(true);
      if (e.key === "ArrowLeft") stepModal(-1);
      if (e.key === "ArrowRight") stepModal(1);
    });

    window.addEventListener("hashchange", handleHashRoute);
  }

  function init() {
    renderCertificates();
    initHeroCanvas();
    attachTiltListeners();
    initScrollEffects();
    initRevealObserver();
    bindEvents();
    handleHashRoute();
  }

  init();
})();
