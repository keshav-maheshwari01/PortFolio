/**
 * =============================================================================
 * PORTFOLIO — Core Application Engine
 * Pure Vanilla JS · No dependencies
 *
 * ✏️  HOW TO CUSTOMIZE:
 *  Edit the `DATA` object below to update your name, bio, social links,
 *  projects, certifications, and skills. All sections render automatically.
 * =============================================================================
 */

// =============================================================================
// 1. YOUR PORTFOLIO DATA — EDIT EVERYTHING HERE
// =============================================================================
const DATA = {

  // --- Personal Info ---
  personal: {
    name: "Keshav Maheshwari",
    initials: "KM",
    role: "Artificial Intelligence & Machine Learning Engineer",
    bio: "I am a 2nd-year Computer Science student specializing in Artificial Intelligence and Machine Learning. Passionate about AI, Machine Learning, Data Science, and building practical technology solutions. Microsoft Azure Fundamentals (AZ-900) certified and actively exploring AI engineering opportunities.",
    
    email: "keshav.lahoti.m@gmail.com",
    location: "GLA University · Mathura, India · Open to Remote",
    
    resumeUrl: "assets/Keshav_CV (1).pdf",

    github: "https://github.com/keshav-maheshwari01",
    linkedin: "https://linkedin.com/in/keshav-maheshwari-46760b388",

    typingRoles: [
      "AI & Machine Learning Engineer",
      "Python Developer",
      "Data Science Enthusiast",
      "Full Stack Developer",
      "Hackathon Participant"
    ]
  },


  // --- Quick Stats ---
  stats: [
    { 
      value: "2nd", 
      suffix: " Year", 
      label: "Academic Status" 
    },

    { 
      value: 5, 
      suffix: "+", 
      label: "Projects Built",
      animate: true
    },

    { 
      value: 1, 
      suffix: "", 
      label: "Azure Certification",
      animate: true
    },

    { 
      value: 3, 
      suffix: "+", 
      label: "Hackathons",
      animate: true
    }
  ],



  // --- Skills ---
  skills: [

    {
      name:"Python",
      level:92,
      category:"languages",
      icon:"🐍"
    },

    {
      name:"Java",
      level:75,
      category:"languages",
      icon:"☕"
    },

    {
      name:"JavaScript",
      level:75,
      category:"languages",
      icon:"💻"
    },

    {
      name:"HTML5 / CSS3",
      level:90,
      category:"frontend",
      icon:"🎨"
    },

    {
      name:"React.js",
      level:75,
      category:"frontend",
      icon:"⚛️"
    },

    {
      name:"Flask / FastAPI",
      level:85,
      category:"backend",
      icon:"🚀"
    },

    {
      name:"SQL / PostgreSQL",
      level:80,
      category:"backend",
      icon:"🗄️"
    },

    {
      name:"Machine Learning",
      level:88,
      category:"backend",
      icon:"🤖"
    },

    {
      name:"Microsoft Azure",
      level:80,
      category:"cloud",
      icon:"☁️"
    },

    {
      name:"Git & GitHub",
      level:89,
      category:"cloud",
      icon:"🛠️"
    },

    {
      name:"Docker",
      level:70,
      category:"cloud",
      icon:"🐳"
    }

  ],



  // --- Projects ---
  projects:[


    {
      id:"p1",

      title:"AuraFolio",

      subtitle:"AI Resume Portfolio Generator",

      category:"web",

      image:"assets/project1.jpg",

      description:
      "AI-powered resume and portfolio generator using Gemini API that converts user information into professional websites.",


      fullDescription:
      "AuraFolio uses Generative AI to analyze resume data, structure information using JSON, and automatically generate customizable portfolio websites with modern templates.",


      tags:[
        "Python",
        "Gemini API",
        "HTML",
        "CSS",
        "JavaScript"
      ],


      githubUrl:
      "https://github.com/keshav-maheshwari01/AuraFolio",

      /* =========================================================================
       * 🔗 TO ADD A LIVE DEMO LINK IN THE FUTURE:
       * 1. Change liveUrl below from "#" to your live website URL (e.g., "https://aurafolio.demo.com")
       * 2. Set liveAvailable: true
       * ========================================================================= */
      liveUrl:"#",

      liveAvailable:false,

      highlights:[
        "AI based portfolio generation",
        "Dynamic HTML generation",
        "Customizable templates"
      ]
    },



    {
      id:"p2",

      title:"Fake News Detection AI",

      subtitle:"NLP Classification System",

      category:"cloud",

      image:"assets/project2.jpg",

      description:
      "Deep learning based fake news detection system using transformer models.",


      fullDescription:
      "Built an NLP pipeline using DeBERTa transformer model with semantic embeddings and FAISS retrieval for detecting misinformation.",


      tags:[
        "Python",
        "PyTorch",
        "Transformers",
        "FAISS",
        "NLP"
      ],


      githubUrl:
      "https://github.com/keshav-maheshwari01/FAKE-NEWS-DETECTION-AI-",

      /* =========================================================================
       * 🔗 TO ADD A LIVE DEMO LINK IN THE FUTURE:
       * 1. Change liveUrl below from "#" to your live website URL (e.g., "https://fake-news-detector.demo.com")
       * 2. Set liveAvailable: true
       * ========================================================================= */
      liveUrl:"#",

      liveAvailable:false,

      highlights:[
        "Transformer based classification",
        "Semantic search using embeddings",
        "FastAPI deployment"
      ]
    },


{
  id:"p3",

  title:"🌿 AgroVerse — Merged & Upgraded",

  subtitle:"AI-Powered Smart Farming Platform",

  category:"web",

  image:"assets/project3.jpg",

  description:
  "A full-stack Flask web application designed for Indian farmers with AI-based crop assistance, real-time weather insights, and smart agriculture solutions.",


  fullDescription:
  "AgroVerse is an integrated smart farming platform that helps farmers make better decisions using Artificial Intelligence and real-time data. The application includes live weather monitoring, AI plant disease detection using ResNet-50 with Test Time Augmentation (TTA), Groq-powered agricultural advice, an AgroBot chatbot powered by LLaMA-3.1, crop tracking, marketplace features, farm machinery rental discovery, and mandi price lookup.",


  tags:[
    "Python",
    "Flask",
    "ResNet-50",
    "Groq AI",
    "LLaMA-3.1",
    "Machine Learning",
    "Agriculture"
  ],


  githubUrl:
  "https://github.com/keshav-maheshwari01/Agroverse",

  /* =========================================================================
   * 🔗 TO ADD A LIVE DEMO LINK IN THE FUTURE:
   * 1. Change liveUrl below from "#" to your live website URL (e.g., "https://agroverse.demo.com")
   * 2. Set liveAvailable: true
   * ========================================================================= */
  liveUrl:"#",

  liveAvailable:false,

  highlights:[
    "AI plant disease detection using ResNet-50 + TTA",
    "AgroBot chatbot powered by Groq LLaMA-3.1",
    "Live weather dashboard and mandi price tracking",
    "Crop management and farming marketplace",
    "Farm machinery rental finder"
  ]

}

  ],



  // ============================================================
  // --- Certifications ---
  // ============================================================
  // HOW TO ADD A NEW CERTIFICATION CARD IN THE FUTURE:
  // 1. Copy the template below and paste it inside the array
  //    (before the closing ']' of certifications)
  // 2. Fill in the fields:
  //    - id:          Unique ID, e.g. "c5", "c6" (increment from last)
  //    - title:       Full name of the certificate/award
  //    - issuer:      Issuing organization (e.g. "Google", "Microsoft")
  //    - category:    "azure" | "hackathon" | "course" (add new filter chip in index.html if needed)
  //    - icon:        An emoji representing the certificate
  //    - date:        Year of achievement, e.g. "2025"
  //    - credentialUrl: URL to verify the cert, or "#" if not available
  //    - certImage:   Path to your certificate image (see HOW TO ADD IMAGE below)
  //    - description: 1-2 sentence description
  //    - skills:      Array of skill tags shown on the card
  //
  // TEMPLATE (copy this block):
  // ─────────────────────────────────────────────
  // {
  //   id: "c5",
  //   title: "Your Certificate Title Here",
  //   issuer: "Issuing Organization",
  //   category: "hackathon",    // "azure" | "hackathon"
  //   icon: "🏅",
  //   date: "2025",
  //   credentialUrl: "#",       // Replace "#" with real URL when available
  //   certImage: "",            // ← HOW TO ADD CERTIFICATE IMAGE ON THE FLIP SIDE:
  //                             //   1. Save your certificate image inside: assets/
  //                             //      Example: assets/my_cert.jpg
  //                             //   2. Set certImage: "assets/my_cert.jpg"
  //                             //   3. The flip side will now show your real certificate!
  //                             //   Leave as "" or remove the field to show the default badge preview.
  //   description: "Describe what you achieved and why it matters.",
  //   skills: ["Skill 1", "Skill 2", "Skill 3"]
  // },
  // ─────────────────────────────────────────────

  certifications: [

    // ── AZURE CERTIFICATION ──────────────────────────────────
    {
      id: "c1",
      title: "Microsoft Certified Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      category: "azure",
      icon: "☁️",
      date: "2026",
      credentialUrl: "#", // 🔗 Replace "#" with your Microsoft Learn credential URL
      certImage: "assets/az900_cert.jpg",      // 📸 Set to "assets/az900_cert.jpg" once you have the image
      description:
        "Certified in Microsoft Azure fundamentals covering cloud concepts, Azure services, security, compliance and pricing.",
      skills: ["Azure Services", "Cloud Computing", "Security", "Governance"]
    },

    // ── HACKATHON CERTIFICATES ───────────────────────────────
    {
      id: "c2",
      title: "Smart India Hackathon Participant",
      issuer: "SIH – Government of India",
      category: "hackathon",
      icon: "🏆",
      date: "2025",
      credentialUrl: "#", // 🔗 Replace "#" with your SIH certificate link
      certImage: "",      // 📸 Set to "assets/sih_cert.jpg" once you have the image
      description:
        "Participated in the national-level Smart India Hackathon, solving real-world government problem statements using AI and web technology.",
      skills: ["Problem Solving", "Team Collaboration", "Innovation", "AI"]
    },

    {
      id: "c3",
      title: "CodePunk V2 -- Achieved to be in top 10",
      issuer: "GLA University",
      category: "hackathon",
      icon: "🚀",
      date: "2025",
      credentialUrl: "#", // 🔗 Replace "#" with your GLA certificate link
      certImage: "assets/CodePunkV2.jpg",      // 📸 Set to "assets/gla_hackathon_cert.jpg" once you have the image
      description:
        "Qualified  by many rounds building an innovative software solution in 24 hours focused on AI and rapid prototyping and achieved to be in Top 10",
      skills: ["AI Development", "Web Development", "Rapid Prototyping"]
    },

    {
      id: "c4",
      title: "TechNavya -- Web X design",
      issuer: "GLA University",
      category: "hackathon",
      icon: "💻",
      date: "2025",
      credentialUrl: "#", // 🔗 Replace "#" with your Devfolio/Unstop certificate link
      certImage: "assets/Technavya.jpg",      // 📸 Set to "assets/devfolio_cert.jpg" once you have the image
      description:
        "Contributed to open-source projects and participated in online hackathons, building full-stack applications within 8-hour timeframes.",
      skills: ["Full Stack", "Open Source", "React", "Node.js"]
    },



    {
    id: "c5",
    title: "VisionX",
    issuer: "GLA University",
    category: "hackathon",    // "azure" | "hackathon"
    icon: "💻",
    date: "2025",
    credentialUrl: "#",       // Replace "#" with real URL when available
    certImage: "assets/VisionX.jpg",            // ← HOW TO ADD CERTIFICATE IMAGE ON THE FLIP SIDE:
                              //   1. Save your certificate image inside: assets/
                              //      Example: assets/my_cert.jpg
                              //   2. Set certImage: "assets/my_cert.jpg"
                              //   3. The flip side will now show your real certificate!
                              //   Leave as "" or remove the field to show the default badge preview.
    description: "We focused on teamwork here , making our prototype with coordination and teamwork ",
    skills: ["Teamwork and Coordination", "open source", "python -libraries" , "AI integration"]
  },

    // ── ADD NEW CARDS BELOW THIS LINE ───────────────────────
    // Copy the TEMPLATE from the comments above and paste here.
    // Don't forget to add a comma after the card above this block!
    // ─────────────────────────────────────────────────────────

  ]

};

// =============================================================================
// 2. INIT — runs on DOMContentLoaded
// =============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initThemeAndPreset();
  initCursor();
  initCanvas();
  renderStats();
  renderSkills("all");
  renderProjects("all", "");
  renderCertifications("all");
  initFilters();
  initTyping();
  initModals();
  initLiveDemoHandler();
  initCertFlipHandler();
  initContactForm();
  initScrollAnimations();
  initScrollProgress();
  initNavHighlight();
  initBackToTop();
  initMobileMenu();
  init3DTilt();
  initNavbarScroll();
});

// =============================================================================
// THEME & PRESET ENGINE
// =============================================================================
function initThemeAndPreset() {
  const savedTheme  = localStorage.getItem("portfolio-theme")  || "dark";
  const savedPreset = localStorage.getItem("portfolio-preset") || "titanium";

  applyTheme(savedTheme);
  applyPreset(savedPreset);

  // Light/dark toggle
  document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Preset palette button toggle
  const paletteBtn = document.getElementById("theme-palette-btn");
  const themeMenu  = document.getElementById("theme-menu");

  paletteBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    themeMenu.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (!themeMenu?.contains(e.target) && e.target !== paletteBtn) {
      themeMenu?.classList.remove("open");
    }
  });

  document.querySelectorAll(".theme-preset-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      applyPreset(btn.dataset.preset);
      themeMenu?.classList.remove("open");
    });
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  const btn = document.getElementById("theme-toggle-btn");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
}

function applyPreset(preset) {
  document.documentElement.setAttribute("data-theme-preset", preset);
  localStorage.setItem("portfolio-preset", preset);
  document.querySelectorAll(".theme-preset-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.preset === preset);
  });
}

// =============================================================================
// CURSOR FOLLOWER
// =============================================================================
function initCursor() {
  const dot     = document.getElementById("cursor-dot");
  const outline = document.getElementById("cursor-outline");
  if (!dot || !outline) return;

  let ox = 0, oy = 0; // outline position
  let raf;

  window.addEventListener("mousemove", (e) => {
    const x = e.clientX, y = e.clientY;
    dot.style.left = x + "px";
    dot.style.top  = y + "px";

    // smooth outline lag
    cancelAnimationFrame(raf);
    (function move() {
      ox += (x - ox) * 0.18;
      oy += (y - oy) * 0.18;
      outline.style.left = ox + "px";
      outline.style.top  = oy + "px";
      raf = requestAnimationFrame(move);
    })();
  });

  // Grow cursor on clickable elements
  document.querySelectorAll("a, button, .filter-chip, .cert-card, .project-card").forEach(el => {
    el.addEventListener("mouseenter", () => {
      dot.style.transform    = "translate(-50%,-50%) scale(2.2)";
      outline.style.transform = "translate(-50%,-50%) scale(1.5)";
    });
    el.addEventListener("mouseleave", () => {
      dot.style.transform    = "translate(-50%,-50%) scale(1)";
      outline.style.transform = "translate(-50%,-50%) scale(1)";
    });
  });
}

// =============================================================================
// CONSTELLATION CANVAS — theme-aware color
// =============================================================================
function initCanvas() {
  const canvas = document.getElementById("cyber-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  const mouse = { x: null, y: null, r: 200 };

  window.addEventListener("resize", () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });
  window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener("mouseleave", () => { mouse.x = null; mouse.y = null; });

  const count = Math.min(Math.floor(W * H / 12000), 80);
  const nodes = Array.from({ length: count }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55,
    r:  Math.random() * 2 + 0.8,
    phase: Math.random() * Math.PI * 2
  }));

  function getAccentRgb() {
    const preset = document.documentElement.getAttribute("data-theme-preset") || "titanium";
    return ({
      titanium: "226,232,240",
      gold:     "212,175,55",
      emerald:  "16,185,129",
      sapphire: "56,189,248",
      rose:     "244,63,94"
    })[preset] || "226,232,240";
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const isDark = document.documentElement.getAttribute("data-theme") !== "light";
    const rgb = isDark ? getAccentRgb() : "15,23,42";

    nodes.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      p.phase += 0.025;

      const pr = p.r + Math.sin(p.phase) * 0.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.4, pr), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb},0.45)`;
      ctx.fill();

      // mouse connection
      if (mouse.x != null) {
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < mouse.r) {
          const a = (1 - md / mouse.r) * 0.45;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${rgb},${a})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // neighbor connections
      for (let j = i + 1; j < nodes.length; j++) {
        const q = nodes[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 145) {
          const a = (1 - d / 145) * 0.13;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${rgb},${a})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

// =============================================================================
// RENDER STATS
// =============================================================================
function renderStats() {
  const grid = document.getElementById("stats-grid");
  if (!grid) return;

  grid.innerHTML = DATA.stats.map((s, i) => `
    <div class="stat-card scroll-fade-up glass-panel" style="--delay:${i * 0.1}s">
      <div class="stat-number" data-target="${s.animate ? s.value : ''}" data-suffix="${s.suffix}">
        ${s.animate ? "0" + s.suffix : s.value + s.suffix}
      </div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join("");
}

// Animate counters when they become visible
function animateCounters(els) {
  els.forEach(el => {
    const numEl  = el.querySelector(".stat-number");
    const target = parseInt(numEl?.dataset.target);
    const suffix = numEl?.dataset.suffix || "";
    if (!target || !numEl) return;

    let start = 0;
    const duration = 1600;
    const startTime = performance.now();

    function tick(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease     = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current  = Math.round(start + ease * (target - start));
      numEl.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
}

// =============================================================================
// TYPING ANIMATION
// =============================================================================
function initTyping() {
  const el = document.getElementById("typing-text");
  if (!el) return;
  const titles = DATA.personal.typingRoles;
  let ti = 0, ci = 0, deleting = false;

  function tick() {
    const cur = titles[ti];
    if (deleting) {
      el.textContent = cur.slice(0, ci--);
    } else {
      el.textContent = cur.slice(0, ci++);
    }
    let delay = deleting ? 38 : 75;
    if (!deleting && ci > cur.length) { delay = 2000; deleting = true; }
    else if (deleting && ci < 0)      { deleting = false; ti = (ti + 1) % titles.length; ci = 0; delay = 500; }
    setTimeout(tick, delay);
  }
  tick();
}

// =============================================================================
// RENDER SKILLS
// =============================================================================
function renderSkills(filter) {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;

  const list = DATA.skills.filter(s => filter === "all" || s.category === filter);

  grid.innerHTML = list.map((s, i) => `
    <div class="glass-panel skill-card scroll-fade-up" style="--delay:${(i % 4) * 0.08}s">
      <div class="skill-top">
        <div class="skill-name">
          <span class="skill-icon">${s.icon}</span>
          <span>${s.name}</span>
        </div>
        <span class="skill-pct">${s.level}%</span>
      </div>
      <div class="skill-bar">
        <div class="skill-fill" data-width="${s.level}"></div>
      </div>
    </div>
  `).join("");

  // re-observe for animations + bars
  observeScrollEls();
  setTimeout(animateSkillBars, 100);
}

function animateSkillBars() {
  document.querySelectorAll(".skill-fill[data-width]").forEach(bar => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          bar.style.width = bar.dataset.width + "%";
          io.disconnect();
        }
      });
    }, { threshold: 0.3 });
    io.observe(bar);
  });
}

// =============================================================================
// RENDER PROJECTS
// =============================================================================
function renderProjects(filter, query) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const q = query.toLowerCase().trim();
  const list = DATA.projects.filter(p => {
    const matchF = filter === "all" || p.category === filter;
    const matchQ = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
    return matchF && matchQ;
  });

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--c-muted)">No projects match — try another search.</div>`;
    return;
  }

  grid.innerHTML = list.map((p, i) => `
    <div class="glass-panel project-card scroll-fade-up" style="--delay:${(i % 3) * 0.1}s" data-id="${p.id}">
      <div class="project-thumb">
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <div class="project-thumb-overlay"></div>
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.title} <span style="color:var(--c-muted);font-size:0.82em;font-weight:500">${p.subtitle}</span></h3>
        <p class="project-desc">${p.description}</p>
        <div class="project-tags">
          ${p.tags.map(t => `<span class="tag-pill">${t}</span>`).join("")}
        </div>
        <div class="project-actions">
          <a href="${p.githubUrl}" target="_blank" rel="noopener" class="btn-github">
            <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            View Code
          </a>
          <!-- 🔗 TO ADD A LIVE DEMO LINK IN THE FUTURE: Update liveUrl property in DATA.projects inside js/app.js & set liveAvailable: true -->
          <a href="${p.liveUrl || '#'}" data-available="${p.liveAvailable ? 'true' : 'false'}" class="btn-live btn-live-demo">Live Demo ↗</a>
          <button class="btn-ghost open-modal" data-id="${p.id}" style="margin-left:auto;font-size:0.85rem;padding:0.45rem 0.9rem;border:1px solid var(--c-border);border-radius:var(--r-full)">Details</button>
        </div>
      </div>
    </div>
  `).join("");

  observeScrollEls();
  setTimeout(init3DTilt, 80);
}

// =============================================================================
// RENDER CERTIFICATIONS & 3D FLIP CARDS
// =============================================================================
function renderCertifications(filter) {
  const grid = document.getElementById("certifications-grid");
  if (!grid) return;

  const list = DATA.certifications.filter(c => filter === "all" || c.category === filter);

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--c-muted)">No certifications in this category.</div>`;
    return;
  }

  grid.innerHTML = list.map((c, i) => `
    <div class="cert-card scroll-fade-up" data-id="${c.id}" data-category="${c.category}" style="--delay:${(i % 3) * 0.1}s">
      <div class="cert-card-inner">
        <!-- FRONT OF CARD -->
        <div class="cert-card-front glass-panel">
          <div class="cert-top">
            <div class="cert-icon-wrap">
              <div class="cert-icon">${c.icon}</div>
              <div>
                <span class="cert-badge ${c.category}">${c.category === "azure" ? "☁️ Azure" : "🏆 Hackathon"}</span>
                <div class="cert-meta-date" style="margin-top:0.3rem">📅 ${c.date}</div>
              </div>
            </div>
          </div>
          <h3 class="cert-title">${c.title}</h3>
          <div class="cert-issuer">🏛 ${c.issuer}</div>
          <p class="cert-desc">${c.description}</p>
          <div class="cert-skills">
            ${c.skills.map(s => `<span class="cert-skill-tag">${s}</span>`).join("")}
          </div>
          <div class="cert-footer">
            <button type="button" class="btn-live cert-flip-btn" data-id="${c.id}">
              View Achievement 🔄
            </button>
            ${c.credentialUrl && c.credentialUrl !== "#" ? `
              <a href="${c.credentialUrl}" target="_blank" rel="noopener" class="btn-ghost" style="font-size:0.8rem;padding:0.35rem 0.75rem;border-radius:var(--r-full);border:1px solid var(--c-border)">
                Verify ↗
              </a>
            ` : ''}
          </div>
        </div>

        <!-- BACK OF CARD (Certificate Image / Preview) -->
        <div class="cert-card-back glass-panel">
          <div class="cert-back-inner">
            <div class="cert-back-header">
              <span class="cert-back-title">🏆 ${c.title}</span>
              <button type="button" class="cert-flip-back-icon cert-flip-back-btn" data-id="${c.id}" title="Close">✕</button>
            </div>
            
            <!-- 🔗 TO ADD YOUR CERTIFICATE IMAGE IN THE FUTURE:
                 In js/app.js inside DATA.certifications, add certImage: "assets/your_cert_image.jpg" -->
            <div class="cert-img-container">
              ${c.certImage ? `
                <img src="${c.certImage}" alt="${c.title}" class="cert-image-display" loading="lazy" />
              ` : `
                <div class="cert-badge-preview">
                  <div class="cert-seal-icon">${c.icon}</div>
                  <h4 class="cert-seal-heading">CERTIFICATE OF ACHIEVEMENT</h4>
                  <p class="cert-seal-recipient">Presented to <strong>Keshav Maheshwari</strong></p>
                  <p class="cert-seal-detail">For excellence in ${c.title}</p>
                  <div class="cert-seal-issuer">Issued by ${c.issuer} · ${c.date}</div>
                </div>
              `}
            </div>

            <div class="cert-back-actions">
              <button type="button" class="btn btn-outline btn-sm cert-flip-back-btn" data-id="${c.id}">
                ↩️ Flip Back
              </button>
              ${c.credentialUrl && c.credentialUrl !== "#" ? `
                <a href="${c.credentialUrl}" target="_blank" rel="noopener" class="btn btn-neon btn-sm">
                  Verify Official ↗
                </a>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    </div>
  `).join("");

  observeScrollEls();
}

// =============================================================================
// FILTER CONTROLS
// =============================================================================
function initFilters() {
  // Skills filter
  document.querySelectorAll(".skill-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".skill-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      renderSkills(chip.dataset.filter);
    });
  });

  // Project search + filter
  let activeProjFilter = "all";
  const searchInput = document.getElementById("project-search");

  document.querySelectorAll(".proj-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".proj-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeProjFilter = chip.dataset.filter;
      renderProjects(activeProjFilter, searchInput?.value || "");
    });
  });

  searchInput?.addEventListener("input", e => {
    renderProjects(activeProjFilter, e.target.value);
  });

  // Cert filter
  document.querySelectorAll(".cert-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".cert-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      renderCertifications(chip.dataset.filter);
    });
  });
}

// =============================================================================
// 3D CARD TILT ENGINE
// =============================================================================
function init3DTilt() {
  document.querySelectorAll(".cert-card, .project-card, .about-card, .stat-card, .avatar-card, .timeline-content").forEach(card => {
    if (card.dataset.tilt) return;
    card.dataset.tilt = "1";

    let glare = card.querySelector(".card-glare");
    if (!glare) {
      glare = document.createElement("div");
      glare.className = "card-glare";
      card.appendChild(glare);
    }

    card.addEventListener("mousemove", e => {
      if (card.classList.contains("is-flipped")) return; // Don't tilt when flipped!
      const r    = card.getBoundingClientRect();
      const x    = e.clientX - r.left;
      const y    = e.clientY - r.top;
      const cx   = r.width / 2;
      const cy   = r.height / 2;
      const rx   = -((y - cy) / r.height) * 14;
      const ry   =  ((x - cx) / r.width)  * 14;
      card.style.transform    = `perspective(900px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) translateY(-8px) scale(1.02)`;
      card.style.transition   = "transform 0.08s ease-out";
      if (glare) glare.style.background  = `radial-gradient(circle at ${(x/r.width*100).toFixed(0)}% ${(y/r.height*100).toFixed(0)}%, rgba(255,255,255,0.12) 0%, transparent 65%)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform   = "";
      card.style.transition  = "transform 0.5s cubic-bezier(0.34,1.56,0.64,1)";
      glare.style.background = "none";
    });
  });
}

// =============================================================================
// SCROLL ANIMATIONS ENGINE
// =============================================================================
function observeScrollEls() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");

        // Trigger counter animation for stat cards
        if (entry.target.classList.contains("stat-card")) {
          animateCounters([entry.target]);
        }

        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(
    ".scroll-fade-up, .scroll-slide-left, .scroll-slide-right, .scroll-slide-up, .scroll-zoom-in"
  ).forEach(el => {
    if (!el.classList.contains("is-visible")) {
      io.observe(el);
    }
  });
}

function initScrollAnimations() {
  observeScrollEls();

  // Staggered child animation for grid containers
  const staggerParents = document.querySelectorAll(".about-grid, .timeline");
  staggerParents.forEach(parent => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll(".scroll-slide-left, .scroll-slide-right, .scroll-fade-up, .scroll-slide-up").forEach((child, i) => {
            setTimeout(() => child.classList.add("is-visible"), i * 120);
          });
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    io.observe(parent);
  });

  animateSkillBars();
}

// =============================================================================
// SCROLL PROGRESS BAR
// =============================================================================
function initScrollProgress() {
  const bar = document.getElementById("scroll-progress-bar");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const max  = document.body.scrollHeight - window.innerHeight;
    const pct  = Math.min((window.scrollY / max) * 100, 100);
    bar.style.width = pct + "%";
  }, { passive: true });
}

// =============================================================================
// ACTIVE NAV HIGHLIGHT ON SCROLL
// =============================================================================
function initNavHighlight() {
  const sections = document.querySelectorAll("section[id]");
  const links    = document.querySelectorAll(".nav-link");

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove("active"));
        const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
        active?.classList.add("active");
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  sections.forEach(s => io.observe(s));
}

// =============================================================================
// NAVBAR SHRINK ON SCROLL
// =============================================================================
function initNavbarScroll() {
  const nav = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    nav?.classList.toggle("scrolled", window.scrollY > 60);
  }, { passive: true });
}

// =============================================================================
// BACK TO TOP
// =============================================================================
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// =============================================================================
// MOBILE MENU
// =============================================================================
function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-open");
    menuBtn.textContent = navLinks.classList.contains("mobile-open") ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");
      menuBtn.textContent = "☰";
    });
  });
}

// =============================================================================
// PROJECT DETAIL MODAL
// =============================================================================
function initModals() {
  const backdrop = document.getElementById("modal-backdrop");
  const body     = document.getElementById("modal-dialog-body");
  const closeBtn = document.getElementById("modal-close-btn");
  if (!backdrop || !body) return;

  document.addEventListener("click", e => {
    const btn = e.target.closest(".open-modal");
    if (!btn) return;
    const proj = DATA.projects.find(p => p.id === btn.dataset.id);
    if (!proj) return;

    body.innerHTML = `
      <img src="${proj.image}" alt="${proj.title}" style="width:100%;max-height:240px;object-fit:cover;border-radius:var(--r-md);margin-bottom:1.75rem;display:block" />
      <h2 style="font-family:var(--ff-heading);font-size:1.75rem;margin-bottom:0.5rem">${proj.title}</h2>
      <p style="color:var(--c-muted);margin-bottom:1.5rem;line-height:1.75">${proj.fullDescription || proj.description}</p>
      <h4 style="color:var(--c-accent);margin-bottom:0.75rem;font-size:0.9rem;text-transform:uppercase;letter-spacing:0.08em">Key Highlights</h4>
      <ul style="list-style:none;margin-bottom:1.75rem">
        ${(proj.highlights || []).map(h => `<li style="padding:0.45rem 0;color:var(--c-text);display:flex;gap:0.65rem"><span style="color:var(--c-accent)">▸</span>${h}</li>`).join("")}
      </ul>
      <div style="display:flex;gap:0.9rem;flex-wrap:wrap">
        <a href="${proj.githubUrl}" target="_blank" rel="noopener" class="btn-github" style="padding:0.65rem 1.4rem">
          <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          GitHub Repository
        </a>
        <!-- 🔗 TO ADD A LIVE DEMO LINK IN THE FUTURE: Update liveUrl property in DATA.projects inside js/app.js & set liveAvailable: true -->
        <a href="${proj.liveUrl || '#'}" data-available="${proj.liveAvailable ? 'true' : 'false'}" class="btn btn-neon btn-live-demo" style="padding:0.65rem 1.4rem">Open Live Demo ↗</a>
      </div>
    `;

    backdrop.classList.add("open");
  });

  closeBtn?.addEventListener("click", () => backdrop.classList.remove("open"));
  backdrop.addEventListener("click", e => { if (e.target === backdrop) backdrop.classList.remove("open"); });

  document.addEventListener("keydown", e => { if (e.key === "Escape") backdrop.classList.remove("open"); });
}

// =============================================================================
// LIVE DEMO CLICK HANDLER
// =============================================================================
function initLiveDemoHandler() {
  document.addEventListener("click", e => {
    const btn = e.target.closest(".btn-live-demo");
    if (!btn) return;

    const href = btn.getAttribute("href");
    const isAvailable = btn.dataset.available === "true";

    if (!isAvailable || !href || href === "#" || href === "") {
      e.preventDefault();
      showToast("⚠️ Currently live demo is not available for this project.", 4500);
      return false;
    } else {
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener");
    }
  });
}

// =============================================================================
// CERTIFICATE 3D CARD FLIP HANDLER
// =============================================================================
function initCertFlipHandler() {
  document.addEventListener("click", e => {
    const flipBtn = e.target.closest(".cert-flip-btn");
    const flipBackBtn = e.target.closest(".cert-flip-back-btn");

    if (flipBtn) {
      e.preventDefault();
      const card = flipBtn.closest(".cert-card");
      if (card) {
        card.classList.add("is-flipped");
      }
    } else if (flipBackBtn) {
      e.preventDefault();
      const card = flipBackBtn.closest(".cert-card");
      if (card) {
        card.classList.remove("is-flipped");
      }
    }
  });
}

// =============================================================================
// CONTACT FORM
// =============================================================================
function initContactForm() {

  const form = document.getElementById("contact-form");

  if (!form) return;


  emailjs.init({
    publicKey: "KV9ixLqjH6CAgIBWC",
  });


  form.addEventListener("submit", function(e){

    e.preventDefault();


    emailjs.sendForm(
      "service_ndd9lba",
      "template_fn73elv",
      this
    )

    .then(() => {

      showToast("✨ Message sent successfully!");

      form.reset();

    })


    .catch((error)=>{

      console.log(error);

      showToast(`⚠️ Unable to send message.
      Please email me directly:
      <a href="mailto:keshav.lahoti.m@gmail.com">
      Click here to email
      </a>`);

    });


  });

}

// =============================================================================
// TOAST NOTIFICATION
// =============================================================================
function showToast(message, duration = 4500) {
  const stack = document.getElementById("toast-stack");
  if (!stack) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span style="color:var(--c-accent)">✓</span> <span>${message}</span>`;
  stack.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity   = "0";
    toast.style.transform = "translateX(40px)";
    toast.style.transition = "opacity 0.3s, transform 0.3s";
    setTimeout(() => toast.remove(), 350);
  }, duration);
}
