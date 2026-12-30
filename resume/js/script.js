/**
 * Personal Resume & Bio-Data Website — Yashaswini H C
 * Vanilla JavaScript (No External Libraries)
 * Features:
 *   1. Responsive navigation (Popover API with graceful fallback & ResizeObserver)
 *   2. Dynamic current date & copyright year display
 *   3. Resume / Bio-Data print & Save-as-PDF handler (window.print)
 *   4. Scroll-to-top button
 *   5. Accessible client-side contact form validation
 */

document.addEventListener("DOMContentLoaded", () => {
  initResponsiveNav();
  initCurrentDate();
  initPrintButtons();
  initScrollToTop();
  initContactForm();
});

/* ==========================================================================
   1. Responsive Navigation Bar
   ========================================================================== */

function initResponsiveNav() {
  const header = document.querySelector(".site-header");
  const inner = header?.querySelector(".header-inner");
  const menuButton = header?.querySelector(".menu-button");
  const menu = header?.querySelector("#site-menu");

  if (!header || !inner || !menuButton || !menu) return;

  const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");
  let lastCollapsedWidth = 0;

  // Fallback click/Escape toggle if a browser lacks native Popover support
  if (!supportsPopover) {
    menuButton.addEventListener("click", () => {
      if (header.classList.contains("is-wide")) return;
      const isOpen = menu.classList.toggle("is-fallback-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (
        menu.classList.contains("is-fallback-open") &&
        !menu.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        menu.classList.remove("is-fallback-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-fallback-open")) {
        menu.classList.remove("is-fallback-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
      }
    });
  } else {
    menu.addEventListener("toggle", (event) => {
      menuButton.setAttribute("aria-expanded", String(event.newState === "open"));
    });
  }

  function isMenuOpen() {
    if (supportsPopover) {
      return menu.matches(":popover-open");
    }
    return menu.classList.contains("is-fallback-open");
  }

  function measureLayout() {
    const currentWidth = header.getBoundingClientRect().width;
    const wasWide = header.classList.contains("is-wide");

    // Avoid thrashing while collapsed unless the header has actually grown
    if (!wasWide && currentWidth <= lastCollapsedWidth && lastCollapsedWidth !== 0) {
      return;
    }

    const wasOpen = !wasWide && isMenuOpen();

    header.classList.add("is-measuring");
    header.classList.add("is-wide");
    menu.removeAttribute("popover");
    menu.classList.remove("is-fallback-open");

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

    if (fitsInline) {
      header.classList.add("is-wide");
      menuButton.setAttribute("aria-expanded", "false");
      lastCollapsedWidth = 0;
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      lastCollapsedWidth = currentWidth;

      if (wasOpen) {
        if (supportsPopover) {
          try {
            menu.showPopover();
          } catch {
            // Ignore if already open or detached
          }
        } else {
          menu.classList.add("is-fallback-open");
          menuButton.setAttribute("aria-expanded", "true");
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  }

  // Initial measurement
  measureLayout();

  if (typeof ResizeObserver === "function") {
    const observer = new ResizeObserver(() => measureLayout());
    observer.observe(header);
    observer.observe(menu);
  } else {
    window.addEventListener("resize", measureLayout);
  }

  // Ensure layout is re-checked once fonts finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measureLayout);
  }
}

/* ==========================================================================
   2. Current Date & Copyright Year
   ========================================================================== */

function initCurrentDate() {
  const now = new Date();
  const formattedDate = now.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
  const currentYear = String(now.getFullYear());

  document.querySelectorAll(".current-date").forEach((element) => {
    element.textContent = formattedDate;
  });

  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = currentYear;
  });
}

/* ==========================================================================
   3. Resume / Bio-Data Print Functionality
   ========================================================================== */

function initPrintButtons() {
  document.querySelectorAll('[data-action="print"]').forEach((button) => {
    button.addEventListener("click", () => {
      window.print();
    });
  });
}

/* ==========================================================================
   4. Scroll-to-Top Button
   ========================================================================== */

function initScrollToTop() {
  const scrollBtn = document.getElementById("scroll-to-top");
  if (!scrollBtn) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const updateVisibility = () => {
    const shouldShow = window.scrollY > 240;
    scrollBtn.hidden = !shouldShow;
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.matches ? "auto" : "smooth"
    });
  });
}

/* ==========================================================================
   5. Contact Form Validation (Client-Side Only)
   ========================================================================== */

function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusBox = document.getElementById("form-status");
  if (!form || !statusBox) return;

  const fields = Array.from(form.querySelectorAll("input, textarea"));
  const emailInput = document.getElementById("contact-email");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const dirtyState = new WeakMap();
  const supportsUserInvalid =
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("selector(:user-invalid)");

  // One polite live region for announcing blur-time errors cleanly
  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.className = "visually-hidden";
  document.body.appendChild(announcer);

  let announceTimer;
  let lastAnnouncedField = null;

  function linkError(field, isShown) {
    const errorId = field.dataset.error;
    if (!errorId) return;

    const currentIds = (field.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);

    if (isShown) {
      currentIds.push(errorId);
    }

    if (currentIds.length > 0) {
      field.setAttribute("aria-describedby", currentIds.join(" "));
    } else {
      field.removeAttribute("aria-describedby");
    }
  }

  function applyCustomRules(field) {
    if (field === emailInput) {
      const value = field.value.trim();
      if (value.length > 0 && !emailPattern.test(value)) {
        field.setCustomValidity("Enter a valid email address in the format name@example.com.");
      } else {
        field.setCustomValidity("");
      }
      return;
    }

    // Reject whitespace-only values for required text fields
    if (field.required && field.value.length > 0 && field.value.trim().length === 0) {
      field.setCustomValidity("This field cannot contain only spaces.");
      return;
    }

    const minLen = Number(field.getAttribute("minlength") || 0);
    if (minLen > 0 && field.value.trim().length > 0 && field.value.trim().length < minLen) {
      field.setCustomValidity(`Please enter at least ${minLen} characters.`);
      return;
    }

    field.setCustomValidity("");
  }

  function updateFieldState(field, forceShow = false, shouldAnnounce = false) {
    applyCustomRules(field);
    const isValid = field.checkValidity();

    const state = dirtyState.get(field) || { hasInteracted: false, hasBlurred: false };
    const shouldDisplay = forceShow || (state.hasInteracted && state.hasBlurred);

    if (!shouldDisplay) {
      field.classList.remove("user-invalid-fallback", "user-valid-fallback");
      field.setAttribute("aria-invalid", "false");
      linkError(field, false);
      return isValid;
    }

    if (!supportsUserInvalid || forceShow) {
      field.classList.toggle("user-invalid-fallback", !isValid);
      field.classList.toggle("user-valid-fallback", isValid);
    }

    field.setAttribute("aria-invalid", isValid ? "false" : "true");
    linkError(field, !isValid);

    if (!isValid && shouldAnnounce) {
      const errorEl = document.getElementById(field.dataset.error);
      const labelEl = field.labels?.[0];
      if (errorEl) {
        const labelText = labelEl ? labelEl.textContent.replace("*", "").trim() : "";
        clearTimeout(announceTimer);
        announcer.textContent = "";
        lastAnnouncedField = field;
        announceTimer = setTimeout(() => {
          announcer.textContent = labelText
            ? `${labelText}: ${errorEl.textContent.trim()}`
            : errorEl.textContent.trim();
        }, 450);
      }
    } else if (isValid && lastAnnouncedField === field) {
      clearTimeout(announceTimer);
      announcer.textContent = "";
    }

    return isValid;
  }

  // Initialize every control at aria-invalid="false"
  fields.forEach((field) => {
    field.setAttribute("aria-invalid", "false");

    field.addEventListener("input", () => {
      const state = dirtyState.get(field) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(field, state);
      updateFieldState(field, false, false);
      statusBox.hidden = true;
    });

    field.addEventListener("blur", () => {
      const state = dirtyState.get(field) || { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyState.set(field, state);
      if (state.hasInteracted) {
        updateFieldState(field, true, true);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;

    fields.forEach((field) => {
      dirtyState.set(field, { hasInteracted: true, hasBlurred: true });
      const valid = updateFieldState(field, true, false);
      if (!valid && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      statusBox.hidden = true;
      firstInvalid.focus();
      return;
    }

    // All fields passed client-side validation.
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    const mailtoHref =
      `mailto:yashaswinihc@gmail.com?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

    // Build confirmation content safely using DOM nodes (no untrusted innerHTML)
    statusBox.replaceChildren();

    const heading = document.createElement("p");
    heading.className = "form-status-title";
    heading.textContent = "Message validated successfully!";

    const summary = document.createElement("p");
    summary.append(
      "Thank you, ",
      createStrong(name),
      ". Your details (",
      createStrong(email),
      ") and message with subject ",
      createStrong(subject),
      " passed client-side validation."
    );

    const staticNotice = document.createElement("p");
    staticNotice.textContent =
      "Note: Because this is a static website hosted on GitHub Pages without a backend server, no email has been sent automatically.";

    const actionWrap = document.createElement("p");
    actionWrap.className = "form-status-actions";

    const mailtoLink = document.createElement("a");
    mailtoLink.className = "btn btn-secondary";
    mailtoLink.href = mailtoHref;
    mailtoLink.textContent = "Open in Your Email App Instead";
    actionWrap.appendChild(mailtoLink);

    statusBox.append(heading, summary, staticNotice, actionWrap);
    statusBox.hidden = false;
  });

  form.addEventListener("reset", () => {
    setTimeout(() => {
      fields.forEach((field) => {
        dirtyState.delete(field);
        field.setCustomValidity("");
        field.classList.remove("user-invalid-fallback", "user-valid-fallback");
        field.setAttribute("aria-invalid", "false");
        linkError(field, false);
      });
      statusBox.hidden = true;
      statusBox.replaceChildren();
      clearTimeout(announceTimer);
      announcer.textContent = "";
    }, 0);
  });
}

function createStrong(text) {
  const strong = document.createElement("strong");
  strong.textContent = text;
  return strong;
}
