/**
 * Live Portfolio Customizer Drawer & Data Synchronization
 */

(function () {
  const customizerDrawer = document.getElementById("customizer-drawer");
  const openBtn = document.getElementById("open-customizer-btn");
  const closeBtn = document.getElementById("close-customizer-btn");
  const saveBtn = document.getElementById("save-customizer-btn");
  const exportBtn = document.getElementById("export-customizer-btn");

  if (!customizerDrawer) return;

  // Toggle Drawer
  openBtn?.addEventListener("click", () => {
    populateCustomizerForm();
    customizerDrawer.classList.add("active");
  });

  closeBtn?.addEventListener("click", () => {
    customizerDrawer.classList.remove("active");
  });

  // Populate Form Fields from portfolioData
  function populateCustomizerForm() {
    const info = window.portfolioData.personalInfo;
    document.getElementById("cust-name").value = info.name || "";
    document.getElementById("cust-role").value = info.role || "";
    document.getElementById("cust-bio").value = info.bio || "";
    document.getElementById("cust-email").value = info.email || "";
    document.getElementById("cust-location").value = info.location || "";
    document.getElementById("cust-github").value = info.socialLinks?.github || "";
    document.getElementById("cust-linkedin").value = info.socialLinks?.linkedin || "";
  }

  // Save changes to live memory & UI
  saveBtn?.addEventListener("click", () => {
    const info = window.portfolioData.personalInfo;
    info.name = document.getElementById("cust-name").value;
    info.role = document.getElementById("cust-role").value;
    info.bio = document.getElementById("cust-bio").value;
    info.email = document.getElementById("cust-email").value;
    info.location = document.getElementById("cust-location").value;
    info.socialLinks.github = document.getElementById("cust-github").value;
    info.socialLinks.linkedin = document.getElementById("cust-linkedin").value;

    // Trigger UI re-render
    if (window.renderPortfolioUI) {
      window.renderPortfolioUI();
    }

    customizerDrawer.classList.remove("active");
    if (window.showToast) {
      window.showToast("Portfolio details updated successfully!", "success");
    }
  });

  // Export JSON configuration file
  exportBtn?.addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(window.portfolioData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "portfolio-config.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    if (window.showToast) {
      window.showToast("Configuration downloaded as portfolio-config.json", "info");
    }
  });
})();
