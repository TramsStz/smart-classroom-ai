(function () {
  "use strict";

  const STORAGE_KEY = "smart_classroom_lang";
  const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("ecoclass_lang");
  let currentLang = saved === "en" ? "en" : "th";
  let activeStep = 0;
  let activeGalleryIndex = 0;
  let activeArchTab = "pinout";
  let lastFocusedEl = null;

  const langButtons = document.querySelectorAll(".lang-btn");
  const stepTabs = Array.from(document.querySelectorAll(".step-tab"));
  const stepPanel = document.getElementById("step-panel");
  const stepImage = document.getElementById("step-image");
  const stepBadge = document.getElementById("step-badge");
  const stepHeading = document.getElementById("step-heading");
  const stepDescription = document.getElementById("step-description");
  const stepHighlight = document.getElementById("step-highlight");
  const stepPrevBtn = document.getElementById("step-prev");
  const stepNextBtn = document.getElementById("step-next");

  const archTabs = Array.from(document.querySelectorAll(".arch-tab"));
  const archTitle = document.getElementById("arch-title");
  const archLead = document.getElementById("arch-lead");
  const archList = document.getElementById("arch-list");

  const galleryCards = document.querySelectorAll(".gallery-card");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  const contactModal = document.getElementById("contact-modal");
  const contactClose = document.getElementById("contact-close");
  const openContactBtns = document.querySelectorAll(".open-contact-btn");
  const copyButtons = document.querySelectorAll(".copy-btn");

  const demoForm = document.getElementById("demo-form");
  const inqName = document.getElementById("inq-name");
  const inqContact = document.getElementById("inq-contact");
  const formStatus = document.getElementById("form-status");

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  function getDict() {
    return window.SITE_CONTENT[currentLang] || window.SITE_CONTENT.th;
  }

  function lockBodyScroll(locked) {
    document.body.style.overflow = locked ? "hidden" : "";
  }

  function getFocusable(container) {
    return Array.from(
      container.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
  }

  function trapFocus(e, container) {
    if (e.key !== "Tab") return;
    const focusable = getFocusable(container);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function applyTranslations() {
    const dict = getDict();
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict.text[key] !== undefined) {
        el.textContent = dict.text[key];
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (dict.attrs[key] !== undefined) {
        el.setAttribute("alt", dict.attrs[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict.attrs[key] !== undefined) {
        el.setAttribute("aria-label", dict.attrs[key]);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict.attrs[key] !== undefined) {
        el.setAttribute("placeholder", dict.attrs[key]);
      }
    });

    langButtons.forEach((btn) => {
      const isCurrent = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", String(isCurrent));
    });

    renderStep(activeStep);
    renderArchTab(activeArchTab);
    if (!lightboxModal.hidden) {
      renderLightbox(activeGalleryIndex);
    }
  }

  function renderStep(index) {
    const steps = getDict().steps;
    activeStep = Math.max(0, Math.min(index, steps.length - 1));
    const step = steps[activeStep];

    stepTabs.forEach((tab, idx) => {
      const isActive = idx === activeStep;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.setAttribute("tabindex", isActive ? "0" : "-1");
    });

    stepPrevBtn.disabled = activeStep === 0;
    stepNextBtn.disabled = activeStep === steps.length - 1;

    stepPanel.setAttribute("aria-labelledby", `tab-step-${activeStep}`);
    stepImage.src = step.image;
    stepImage.alt = step.alt;
    stepBadge.textContent = step.badge;
    stepHeading.textContent = step.title;
    stepDescription.textContent = step.description;
    stepHighlight.textContent = step.highlight;
  }

  function renderArchTab(tabKey) {
    const panels = getDict().archPanels;
    if (!panels[tabKey]) return;
    activeArchTab = tabKey;
    const panel = panels[tabKey];

    archTabs.forEach((btn) => {
      const isActive = btn.getAttribute("data-arch") === tabKey;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
      btn.setAttribute("tabindex", isActive ? "0" : "-1");
    });

    archTitle.textContent = panel.title;
    archLead.textContent = panel.lead;
    archList.textContent = "";

    panel.rows.forEach(([label, detail]) => {
      const row = document.createElement("div");
      row.className = "spec-row";
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = detail;
      row.appendChild(dt);
      row.appendChild(dd);
      archList.appendChild(row);
    });
  }

  function renderLightbox(index) {
    const gallery = getDict().gallery;
    activeGalleryIndex = Math.max(0, Math.min(index, gallery.length - 1));
    const item = gallery[activeGalleryIndex];
    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxCounter.textContent = `${activeGalleryIndex + 1} / ${gallery.length}`;
    lightboxPrev.disabled = activeGalleryIndex === 0;
    lightboxNext.disabled = activeGalleryIndex === gallery.length - 1;
  }

  function openLightbox(index, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    renderLightbox(index);
    lightboxModal.hidden = false;
    lockBodyScroll(true);
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    lockBodyScroll(false);
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function openContactModal(triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    formStatus.textContent = "";
    formStatus.className = "form-status";
    inqName.classList.remove("is-invalid");
    inqContact.classList.remove("is-invalid");
    contactModal.hidden = false;
    lockBodyScroll(true);
    inqName.focus();
  }

  function closeContactModal() {
    contactModal.hidden = true;
    lockBodyScroll(false);
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function toggleMobileMenu(forceState) {
    const nextOpen = typeof forceState === "boolean" ? forceState : mobileDrawer.hidden;
    mobileDrawer.hidden = !nextOpen;
    mobileMenuBtn.setAttribute("aria-expanded", String(nextOpen));
    lockBodyScroll(nextOpen);
  }

  function bindTabKeyboard(tabs, onSelect) {
    tabs.forEach((tab, idx) => {
      tab.addEventListener("keydown", (e) => {
        let targetIdx = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          targetIdx = (idx + 1) % tabs.length;
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          targetIdx = (idx - 1 + tabs.length) % tabs.length;
        } else if (e.key === "Home") {
          targetIdx = 0;
        } else if (e.key === "End") {
          targetIdx = tabs.length - 1;
        }
        if (targetIdx !== null) {
          e.preventDefault();
          tabs[targetIdx].focus();
          onSelect(tabs[targetIdx], targetIdx);
        }
      });
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang");
      if (targetLang && targetLang !== currentLang) {
        currentLang = targetLang;
        localStorage.setItem(STORAGE_KEY, currentLang);
        applyTranslations();
      }
    });
  });

  stepTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      renderStep(Number(tab.getAttribute("data-step")));
    });
  });

  bindTabKeyboard(stepTabs, (_, idx) => renderStep(idx));
  stepPrevBtn.addEventListener("click", () => renderStep(activeStep - 1));
  stepNextBtn.addEventListener("click", () => renderStep(activeStep + 1));

  archTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      renderArchTab(tab.getAttribute("data-arch"));
    });
  });

  bindTabKeyboard(archTabs, (tab) => renderArchTab(tab.getAttribute("data-arch")));

  galleryCards.forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(Number(card.getAttribute("data-gallery-index")), card);
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lightboxNext.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  openContactBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!mobileDrawer.hidden) toggleMobileMenu(false);
      openContactModal(btn);
    });
  });

  contactClose.addEventListener("click", closeContactModal);
  contactModal.addEventListener("click", (e) => {
    if (e.target === contactModal) closeContactModal();
  });

  demoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = getDict();
    inqName.classList.remove("is-invalid");
    inqContact.classList.remove("is-invalid");

    if (!inqName.value.trim()) {
      inqName.classList.add("is-invalid");
      formStatus.textContent = dict.formMissingName;
      formStatus.className = "form-status is-error";
      inqName.focus();
      return;
    }

    if (!inqContact.value.trim()) {
      inqContact.classList.add("is-invalid");
      formStatus.textContent = dict.formMissingContact;
      formStatus.className = "form-status is-error";
      inqContact.focus();
      return;
    }

    formStatus.textContent = dict.formSuccess;
    formStatus.className = "form-status is-success";
    demoForm.reset();
  });

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const dict = getDict();
      const targetId = btn.getAttribute("data-copy-target");
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const defaultLabel = dict.text["modal.copyBtn"];
      try {
        await navigator.clipboard.writeText(targetEl.textContent.trim());
        btn.textContent = dict.copiedBtn;
        btn.classList.add("is-copied");
      } catch {
        btn.textContent = dict.copyFailedBtn;
      }
      setTimeout(() => {
        btn.textContent = getDict().text["modal.copyBtn"] || defaultLabel;
        btn.classList.remove("is-copied");
      }, 2000);
    });
  });

  mobileMenuBtn.addEventListener("click", () => toggleMobileMenu());
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(false));
  });

  window.matchMedia("(min-width: 981px)").addEventListener("change", (e) => {
    if (e.matches && !mobileDrawer.hidden) {
      toggleMobileMenu(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lightboxModal.hidden) closeLightbox();
      if (!contactModal.hidden) closeContactModal();
      if (!mobileDrawer.hidden) toggleMobileMenu(false);
      return;
    }

    if (!lightboxModal.hidden) {
      trapFocus(e, lightboxModal);
      if (e.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
    } else if (!contactModal.hidden) {
      trapFocus(e, contactModal);
    }
  });

  applyTranslations();
})();
