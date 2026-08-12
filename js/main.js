/**
 * Antigravity Main Portfolio Core Logic & Interactivity
 */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderPortfolioUI();
  initTypingEffect();
  initNavScroll();
  initContactForm();
});

// Render all dynamic components from portfolioData
function renderPortfolioUI() {
  const data = window.portfolioData;
  if (!data) return;

  // 1. Personal Info & Hero
  const nameEls = document.querySelectorAll(".data-name");
  nameEls.forEach(el => el.textContent = data.personalInfo.name);

  const bioEl = document.getElementById("hero-bio-text");
  if (bioEl) bioEl.textContent = data.personalInfo.bio;

  const locationEl = document.getElementById("data-location");
  if (locationEl) locationEl.textContent = data.personalInfo.location;

  const emailEls = document.querySelectorAll(".data-email");
  emailEls.forEach(el => {
    el.textContent = data.personalInfo.email;
    if (el.tagName === 'A') el.href = `mailto:${data.personalInfo.email}`;
  });

  const githubEls = document.querySelectorAll(".data-github");
  githubEls.forEach(el => { if (el.tagName === 'A') el.href = data.personalInfo.socialLinks.github; });

  const linkedinEls = document.querySelectorAll(".data-linkedin");
  linkedinEls.forEach(el => { if (el.tagName === 'A') el.href = data.personalInfo.socialLinks.linkedin; });

  // 2. Render Stats Grid
  const statsContainer = document.getElementById("stats-grid-container");
  if (statsContainer) {
    statsContainer.innerHTML = data.stats.map(stat => `
      <div class="glass-card stat-card">
        <div class="stat-number">${stat.value}</div>
        <div class="stat-label">${stat.label}</div>
      </div>
    `).join('');
  }

  // 3. Render Skills Grid
  renderSkills("all");

  // 4. Render Projects Grid
  renderProjects("all");

  // 5. Render Timeline (Experience)
  const timelineContainer = document.getElementById("experience-timeline");
  if (timelineContainer) {
    timelineContainer.innerHTML = data.experience.map(exp => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="glass-card">
          <div class="timeline-header">
            <div>
              <h3 class="timeline-role">${exp.role}</h3>
              <div class="timeline-company">${exp.company} • ${exp.location}</div>
            </div>
            <span class="timeline-period">${exp.period}</span>
          </div>
          <p class="timeline-desc">${exp.description}</p>
          <ul class="timeline-bullets">
            ${exp.achievements.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
  }
}
window.renderPortfolioUI = renderPortfolioUI;

// Render Skills Matrix with Animation
function renderSkills(categoryFilter = "all") {
  const container = document.getElementById("skills-grid-container");
  if (!container) return;

  const filtered = categoryFilter === "all" 
    ? window.portfolioData.skills 
    : window.portfolioData.skills.filter(s => s.category === categoryFilter);

  container.innerHTML = filtered.map(skill => `
    <div class="glass-card skill-card">
      <div class="skill-header">
        <div class="skill-info">
          <span>${skill.icon}</span>
          <span>${skill.name}</span>
        </div>
        <span style="font-weight: 700; color: var(--accent-primary);">${skill.level}%</span>
      </div>
      <div class="skill-bar-bg">
        <div class="skill-bar-fill" data-level="${skill.level}"></div>
      </div>
    </div>
  `).join('');

  // Trigger smooth progress fill animation
  setTimeout(() => {
    container.querySelectorAll('.skill-bar-fill').forEach(bar => {
      const level = bar.getAttribute('data-level');
      bar.style.width = level + '%';
    });
  }, 100);
}

// Skills Category Filter Buttons Event Delegation
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('skill-filter-btn')) {
    document.querySelectorAll('.skill-filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    renderSkills(e.target.getAttribute('data-filter'));
  }
});

// Render Projects Matrix with Category Filter
function renderProjects(categoryFilter = "all") {
  const container = document.getElementById("projects-grid-container");
  if (!container) return;

  const filtered = categoryFilter === "all" 
    ? window.portfolioData.projects 
    : window.portfolioData.projects.filter(p => p.category === categoryFilter);

  container.innerHTML = filtered.map(project => `
    <div class="glass-card project-card">
      <div class="project-img-wrapper">
        <img src="${project.image}" alt="${project.title}" loading="lazy" />
      </div>
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description}</p>
        <div class="project-tags">
          ${project.tags.map(t => `<span class="tag-badge">${t}</span>`).join('')}
        </div>
        <div class="project-links">
          <button class="btn btn-secondary btn-sm" onclick="openProjectModal('${project.id}')">View Details</button>
          <a href="${project.githubUrl}" target="_blank" rel="noopener" class="btn-icon" title="View Source Code">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

// Project Category Filter Event Delegation
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('project-filter-btn')) {
    document.querySelectorAll('.project-filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    renderProjects(e.target.getAttribute('data-filter'));
  }
});

// Project Detail Modal Handler
function openProjectModal(projectId) {
  const project = window.portfolioData.projects.find(p => p.id === projectId);
  if (!project) return;

  const modalOverlay = document.getElementById("project-modal-overlay");
  const modalBody = document.getElementById("project-modal-body");

  modalBody.innerHTML = `
    <div style="position: relative; height: 260px; overflow: hidden; border-radius: var(--radius-md) var(--radius-md) 0 0;">
      <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;" />
    </div>
    <div style="padding: 2rem;">
      <h2 style="font-size: 2rem; margin-bottom: 0.5rem;">${project.title}</h2>
      <p style="color: var(--text-muted); margin-bottom: 1.5rem;">${project.fullDescription || project.description}</p>
      
      <h4 style="margin-bottom: 0.75rem; color: var(--accent-primary);">Key Architectural Highlights</h4>
      <ul style="margin-bottom: 2rem; padding-left: 1.25rem; color: var(--text-muted);">
        ${(project.highlights || []).map(h => `<li style="margin-bottom: 0.4rem;">${h}</li>`).join('')}
      </ul>




      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">

    ${
      project.liveAvailable
      ?
      `
      <a href="${project.liveUrl}" 
         target="_blank" 
         rel="noopener" 
         class="btn btn-primary">
         Live Demo Launch ↗
      </a>
      `
      :
      `
      <button onclick="showDemoError()" class="btn btn-primary">
         Live Demo Launch ↗
      </button>
      `
    }


    <a href="${project.githubUrl}" 
       target="_blank" 
       rel="noopener" 
       class="btn btn-secondary">
       Source Code Repository
    </a>

</div>
    </div>
  `;

  modalOverlay.classList.add("active");
}
window.openProjectModal = openProjectModal;

// Close Project Modal
document.getElementById("modal-close-btn")?.addEventListener("click", () => {
  document.getElementById("project-modal-overlay").classList.remove("active");
});
document.getElementById("project-modal-overlay")?.addEventListener("click", (e) => {
  if (e.target.id === "project-modal-overlay") {
    e.target.classList.remove("active");
  }
});

// Dynamic Headline Typing Effect
function initTypingEffect() {
  const targetEl = document.getElementById("typing-text");
  if (!targetEl) return;

  const titles = window.portfolioData.personalInfo.typingTitles || ["Full-Stack Engineer"];
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentTitle = titles[titleIndex];
    if (isDeleting) {
      targetEl.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
    } else {
      targetEl.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentTitle.length) {
      typeSpeed = 2200; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

// Navigation Bar Smooth Scroll & Active Link Highlight
function initNavScroll() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navMenu = document.getElementById("nav-menu");
  mobileBtn?.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

// Theme Engine (Dark / Light Toggle)
function initTheme() {
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeToggleBtn?.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    updateThemeIcon(nextTheme);
    showToast(`Switched to ${nextTheme.toUpperCase()} mode`, "info");
  });
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("theme-icon");
  if (icon) {
    icon.textContent = theme === "dark" ? "☀️" : "🌙";
  }
}

// Interactive Contact Form Validation & Toast Notification
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in all required fields.", "warning");
      return;
    }

    // Simulate instant successful submission
    const submitBtn = form.querySelector("button[type='submit']");
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    setTimeout(() => {
      showToast(`Thank you, ${name}! Your message has been sent successfully.`, "success");
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }, 1200);
  });
}

// Toast Notification Engine
function showToast(message, type = "info") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✅' : type === 'warning' ? '⚠️' : 'ℹ️'}</span>
    <div>${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
window.showToast = showToast;




function showLiveDemoError(){

  const toast = document.createElement("div");

  toast.className="toast";

  toast.innerHTML = `
    🚧 Live Demo for this project is currently not available.
  `;

  document.getElementById("toast-stack").appendChild(toast);


  setTimeout(()=>{
    toast.remove();
  },3000);

}