(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 1. Mobile drawer toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  const iconMenu = document.getElementById("icon-menu");
  const iconClose = document.getElementById("icon-close");

  function setMenuOpen(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
    if (iconMenu) iconMenu.style.display = open ? "none" : "block";
    if (iconClose) iconClose.style.display = open ? "block" : "none";
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      setMenuOpen(menuBtn.getAttribute("aria-expanded") !== "true");
    });
  }

  document.querySelectorAll("[data-close-menu]").forEach((el) => {
    el.addEventListener("click", () => setMenuOpen(false));
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMenuOpen(false);
      setLightboxOpen(false);
    }
  });

  // 1b. Expandable HD profile photo lightbox
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxCloseBtn = document.getElementById("lightbox-close");
  let lastFocusedTrigger = null;

  function setLightboxOpen(open) {
    if (!lightbox) return;
    lightbox.classList.toggle("is-open", open);
    lightbox.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && lightboxCloseBtn) {
      lightboxCloseBtn.focus();
    } else if (!open && lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll("[data-open-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lastFocusedTrigger = btn;
      setLightboxOpen(true);
    });
  });

  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", () => setLightboxOpen(false));
  });

  // 2. Sidebar scrollspy
  const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
  const sections = Array.from(document.querySelectorAll("[data-section]"));

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // 3. Interactive Experience Tabs + "Show all" toggle
  const expTabs = Array.from(document.querySelectorAll("[data-exp-tab]"));
  const expPanels = Array.from(document.querySelectorAll("[data-exp-panel]"));
  const toggleAllBtn = document.getElementById("toggle-all-exp");
  let showingAll = false;
  let activeTabKey = "wyxan";

  function renderExperience() {
    expTabs.forEach((btn) => {
      const isActive = !showingAll && btn.dataset.expTab === activeTabKey;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    expPanels.forEach((panel) => {
      const visible = showingAll || panel.dataset.expPanel === activeTabKey;
      panel.classList.toggle("is-visible", visible);
    });

    if (toggleAllBtn) {
      toggleAllBtn.textContent = showingAll ? "Switch to tabbed view" : "View all 7 roles";
    }
  }

  expTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      showingAll = false;
      activeTabKey = btn.dataset.expTab || "wyxan";
      renderExperience();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      showingAll = !showingAll;
      renderExperience();
    });
  }

  // 4. Filterable Projects
  const filterBtns = Array.from(document.querySelectorAll("[data-filter]"));
  const projectCards = Array.from(document.querySelectorAll("[data-category]"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter || "all";
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      projectCards.forEach((card) => {
        const match = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // 5. Contact Form Validation & FormSubmit AJAX
  const form = document.getElementById("contact-form");
  if (form) {
    const fields = {
      name: {
        input: document.getElementById("contact-name"),
        error: document.getElementById("error-name"),
      },
      email: {
        input: document.getElementById("contact-email"),
        error: document.getElementById("error-email"),
      },
      company: {
        input: document.getElementById("contact-company"),
      },
      subject: {
        input: document.getElementById("contact-subject"),
        error: document.getElementById("error-subject"),
      },
      message: {
        input: document.getElementById("contact-message"),
        error: document.getElementById("error-message"),
      },
    };

    const submitBtn = document.getElementById("submit-btn");
    const submitLabel = document.getElementById("submit-label");
    const statusEl = document.getElementById("form-status");

    function setFieldError(key, msg) {
      const f = fields[key];
      if (!f || !f.input || !f.error) return;
      f.input.setAttribute("aria-invalid", msg ? "true" : "false");
      f.error.textContent = msg || "";
    }

    ["name", "email", "subject", "message"].forEach((key) => {
      const input = fields[key].input;
      if (input) {
        input.addEventListener("input", () => setFieldError(key, ""));
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let valid = true;

      const nameVal = fields.name.input.value.trim();
      const emailVal = fields.email.input.value.trim();
      const companyVal = fields.company.input.value.trim();
      const subjectVal = fields.subject.input.value.trim();
      const messageVal = fields.message.input.value.trim();

      if (!nameVal) {
        setFieldError("name", "Please enter your name.");
        valid = false;
      } else {
        setFieldError("name", "");
      }

      if (!emailVal) {
        setFieldError("email", "Please enter your email address.");
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError("email", "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError("email", "");
      }

      if (!subjectVal) {
        setFieldError("subject", "Please add a subject.");
        valid = false;
      } else {
        setFieldError("subject", "");
      }

      if (!messageVal || messageVal.length < 10) {
        setFieldError("message", "Please write a brief message (at least 10 characters).");
        valid = false;
      } else {
        setFieldError("message", "");
      }

      if (!valid) {
        statusEl.className = "form-status form-status--err";
        statusEl.textContent = "Please fix the highlighted fields before sending.";
        return;
      }

      submitBtn.disabled = true;
      submitLabel.textContent = "Sending...";
      statusEl.className = "form-status";
      statusEl.textContent = "Sending your message...";

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: "15f8d761-e63a-404d-909b-d56a55a81033",
            from_name: "Muhammad Abdullah Portfolio",
            name: nameVal,
            email: emailVal,
            company: companyVal || "Not specified",
            subject: `[Portfolio] ${subjectVal}`,
            message: messageVal,
            botcheck: "",
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Submission failed");
        }

        statusEl.className = "form-status form-status--ok";
        statusEl.innerHTML =
          '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg><span>Thank you for your inquiry! I\'ll be sure to get back to you shortly.</span>';
        form.reset();
      } catch {
        statusEl.className = "form-status form-status--err";
        statusEl.textContent =
          "Could not submit right now. Please email muhammadabdullah589@gmail.com directly.";
      } finally {
        submitBtn.disabled = false;
        submitLabel.textContent = "Send message";
      }
    });
  }
})();
