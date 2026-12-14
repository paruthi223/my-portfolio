/**
 * Full Stack Developer Portfolio - Main JavaScript
 * Pure Vanilla JS (ES6+) with zero external dependencies.
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  initPageLoader();
  initCurrentYear();
  initNavigation(prefersReducedMotion);
  initActiveSectionSpy();
  initTypingAnimation(prefersReducedMotion);
  initScrollReveal(prefersReducedMotion);
  initBackToTop(prefersReducedMotion);
  initPlaceholderLinks();
  initContactForm();
});

/**
 * 1. Dismiss initial loading overlay once page resources are ready.
 */
function initPageLoader() {
  const loader = document.getElementById("pageLoader");
  if (!loader) return;

  const hideLoader = () => {
    loader.classList.add("is-hidden");
    loader.setAttribute("aria-hidden", "true");
  };

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader, { once: true });
    // Safety fallback so the loader never blocks content indefinitely
    window.setTimeout(hideLoader, 1800);
  }
}

/**
 * 2. Keep footer copyright year current automatically.
 */
function initCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * 3. Responsive mobile menu toggle, keyboard support, and sticky header shadow.
 */
function initNavigation(prefersReducedMotion) {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!navToggle || !navMenu) return;

  const setMenuOpen = (isOpen) => {
    navMenu.classList.toggle("is-open", isOpen);
    navToggle.classList.toggle("is-active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  };

  navToggle.addEventListener("click", () => {
    const isCurrentlyOpen = navMenu.classList.contains("is-open");
    setMenuOpen(!isCurrentlyOpen);
  });

  // Close menu and smoothly scroll on navigation link click
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          event.preventDefault();
          targetEl.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
          });
        }
      }
      setMenuOpen(false);
    });
  });

  // Close menu when clicking outside the header
  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("is-open") &&
      header &&
      !header.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  // Close menu with Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });

  // Sticky header shadow on scroll
  if (header) {
    const updateHeaderState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 20);
    };
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
  }
}

/**
 * 4. Highlight active navigation link based on visible section.
 */
function initActiveSectionSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link[data-section]");

  if (!sections.length || !navLinks.length) return;

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const isMatch = link.dataset.section === sectionId;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  } else {
    // Fallback for older browsers
    window.addEventListener(
      "scroll",
      () => {
        let currentId = "";
        const scrollPos = window.scrollY + 120;
        sections.forEach((section) => {
          if (scrollPos >= section.offsetTop) {
            currentId = section.id;
          }
        });
        if (currentId) setActiveLink(currentId);
      },
      { passive: true }
    );
  }
}

/**
 * 5. Lightweight hero typing animation for developer focus areas.
 */
function initTypingAnimation(prefersReducedMotion) {
  const typingEl = document.getElementById("typingText");
  if (!typingEl) return;

  const roles = [
    "end-to-end web applications",
    "accessible frontend interfaces",
    "Python and Java backends",
    "MySQL database schemas"
  ];

  if (prefersReducedMotion) {
    typingEl.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  const typeLoop = () => {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      typingEl.textContent = currentRole.slice(0, charIndex);
    } else {
      charIndex += 1;
      typingEl.textContent = currentRole.slice(0, charIndex);
    }

    let delay = isDeleting ? 45 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      delay = 1800;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }

    window.setTimeout(typeLoop, delay);
  };

  window.setTimeout(typeLoop, 1800);
}

/**
 * 6. Scroll reveal animation using IntersectionObserver.
 */
function initScrollReveal(prefersReducedMotion) {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealItems.forEach((el) => revealObserver.observe(el));
}

/**
 * 7. Floating back-to-top button visibility and smooth scroll.
 */
function initBackToTop(prefersReducedMotion) {
  const backToTopBtn = document.getElementById("backToTop");
  if (!backToTopBtn) return;

  const toggleVisibility = () => {
    backToTopBtn.classList.toggle("is-visible", window.scrollY > 400);
  };

  toggleVisibility();
  window.addEventListener("scroll", toggleVisibility, { passive: true });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });
}

/**
 * 8. Inform visitors/owner cleanly when placeholder links have not been replaced yet.
 */
function initPlaceholderLinks() {
  const placeholderLinks = document.querySelectorAll("a[data-placeholder-link]");
  if (!placeholderLinks.length) return;

  placeholderLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href") || "";
      const isStillPlaceholder = href.startsWith("#") || href.trim() === "";

      if (isStillPlaceholder) {
        event.preventDefault();
        const label = link.dataset.placeholderLink || "External link";
        showToast(`${label} is currently a placeholder. Update its href in index.html.`);
      }
    });
  });
}

/**
 * Display a lightweight, accessible status toast at the bottom-left of the screen.
 */
function showToast(message) {
  let toast = document.getElementById("portfolioToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "portfolioToast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    Object.assign(toast.style, {
      position: "fixed",
      left: "1.25rem",
      bottom: "1.25rem",
      zIndex: "2500",
      maxWidth: "340px",
      padding: "0.85rem 1.1rem",
      borderRadius: "8px",
      backgroundColor: "#0a192f",
      color: "#ffffff",
      borderLeft: "4px solid #22d3ee",
      boxShadow: "0 12px 30px rgba(10, 25, 47, 0.25)",
      fontSize: "0.88rem",
      lineHeight: "1.45",
      opacity: "0",
      transform: "translateY(10px)",
      transition: "opacity 220ms ease, transform 220ms ease"
    });
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  window.clearTimeout(toast._hideTimer);

  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  });

  toast._hideTimer = window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
  }, 3400);
}

/**
 * 9. Contact form validation and honest HTTP submission handling.
 */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById("contactName"),
      error: document.getElementById("nameError"),
      validate: (val) => {
        if (!val) return "Please enter your name.";
        if (val.length < 2) return "Name must be at least 2 characters.";
        return "";
      }
    },
    email: {
      input: document.getElementById("contactEmail"),
      error: document.getElementById("emailError"),
      validate: (val) => {
        if (!val) return "Please enter your email address.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(val)) return "Please enter a valid email address.";
        return "";
      }
    },
    subject: {
      input: document.getElementById("contactSubject"),
      error: document.getElementById("subjectError"),
      validate: (val) => {
        if (!val) return "Please enter a subject.";
        if (val.length < 3) return "Subject must be at least 3 characters.";
        return "";
      }
    },
    message: {
      input: document.getElementById("contactMessage"),
      error: document.getElementById("messageError"),
      validate: (val) => {
        if (!val) return "Please write your message.";
        if (val.length < 10) return "Message must be at least 10 characters.";
        return "";
      }
    }
  };

  const submitBtn = document.getElementById("submitBtn");
  const statusEl = document.getElementById("formStatus");
  const honeypotInput = document.getElementById("formHoneypot");

  const setFieldError = (fieldKey, message) => {
    const field = fields[fieldKey];
    if (!field || !field.input || !field.error) return;
    field.error.textContent = message;
    field.input.classList.toggle("is-invalid", Boolean(message));
    field.input.setAttribute("aria-invalid", message ? "true" : "false");
  };

  const setFormStatus = (type, message) => {
    if (!statusEl) return;
    statusEl.className = `form-status is-visible form-status--${type}`;
    statusEl.textContent = message;
  };

  const clearFormStatus = () => {
    if (!statusEl) return;
    statusEl.className = "form-status";
    statusEl.textContent = "";
  };

  // Clear field errors dynamically while typing
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field.input) return;
    field.input.addEventListener("input", () => {
      const errorMsg = field.validate(field.input.value.trim());
      if (!errorMsg) {
        setFieldError(key, "");
      }
      clearFormStatus();
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearFormStatus();

    // Validate all required fields
    let firstInvalidInput = null;
    let isValid = true;

    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      const value = field.input ? field.input.value.trim() : "";
      const errorMsg = field.validate(value);
      setFieldError(key, errorMsg);

      if (errorMsg) {
        isValid = false;
        if (!firstInvalidInput && field.input) {
          firstInvalidInput = field.input;
        }
      }
    });

    if (!isValid) {
      if (firstInvalidInput) firstInvalidInput.focus();
      setFormStatus("error", "Review the highlighted fields and try sending again.");
      return;
    }

    const endpoint = form.getAttribute("action") || "";

    if (!endpoint) {
      setFormStatus(
        "error",
        "Contact form endpoint is missing. Email jeyapreetha7307@gmail.com directly."
      );
      return;
    }

    if (window.location.protocol === "file:") {
      setFormStatus(
        "info",
        "FormSubmit cannot send emails from a file:// URL. Open the portfolio through http://localhost:8000 or a live HTTPS domain, or email jeyapreetha7307@gmail.com directly."
      );
      return;
    }

    // Submit form data to FormSubmit AJAX endpoint
    const btnText = submitBtn ? submitBtn.querySelector(".btn-text") : null;
    if (submitBtn) submitBtn.disabled = true;
    if (btnText) btnText.textContent = "Sending...";

    try {
      const nameValue = fields.name.input.value.trim();
      const emailValue = fields.email.input.value.trim();
      const subjectValue = fields.subject.input.value.trim();
      const messageValue = fields.message.input.value.trim();

      const payload = {
        name: nameValue,
        email: emailValue,
        subject: subjectValue,
        message: messageValue,
        _subject: `Portfolio Contact: ${subjectValue}`,
        _replyto: emailValue,
        _template: "table",
        _honey: honeypotInput ? honeypotInput.value : ""
      };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json().catch(() => ({}));
      const isFailure =
        !response.ok ||
        data.success === false ||
        data.success === "false" ||
        data.ok === false;

      if (isFailure) {
        const serverMsg =
          (data.error && data.error.message) ||
          data.message ||
          `Server returned status ${response.status}.`;
        throw new Error(serverMsg);
      }

      form.reset();
      Object.keys(fields).forEach((key) => setFieldError(key, ""));
      setFormStatus("success", "Message sent to jeyapreetha7307@gmail.com. Thank you for reaching out.");
    } catch (error) {
      setFormStatus(
        "error",
        `Message could not be delivered (${error.message}). Email jeyapreetha7307@gmail.com directly.`
      );
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (btnText) btnText.textContent = "Send Message";
    }
  });
}
