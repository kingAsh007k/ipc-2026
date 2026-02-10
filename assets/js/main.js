/* =====================================================
   MOBILE NAV — UX CORRECT, FINAL (NO BANNER TOUCH)
===================================================== */
(function () {
  const toggle = document.querySelector(".nav-toggle");
  const drawer = document.querySelector(".navbar-links");

  if (!toggle || !drawer) return;

  let isOpen = false;

  const openMenu = () => {
    drawer.classList.add("open");
    document.body.style.overflow = "hidden";
    isOpen = true;
  };

  const closeMenu = () => {
    drawer.classList.remove("open");
    document.body.style.overflow = "";
    isOpen = false;
  };

  // Hamburger toggles (OPEN / CLOSE)
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    isOpen ? closeMenu() : openMenu();
  });

  // Click inside drawer → do nothing
  drawer.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // Click outside drawer → close
  document.addEventListener("click", () => {
    if (isOpen) closeMenu();
  });

  // Clicking any link closes menu
  drawer.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });
})();

/* =====================================================
   BANNER MODAL — UNCHANGED (AS YOU REQUESTED)
===================================================== */
(function () {
  const banner = document.querySelector(".hero-visual2");
  const bannerImg = banner?.querySelector("img");

  if (bannerImg) {
    const modal = document.createElement("div");
    modal.className = "banner-modal";
    modal.innerHTML = `<img src="${bannerImg.src}" alt="Event Banner" />`;
    document.body.appendChild(modal);

    banner.addEventListener("click", () => {
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    });

    modal.addEventListener("click", () => {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    });
  }
})();
/* =====================================================
   IPC LOGO — PREMIUM INTRO ANIMATION
===================================================== */
(function () {
  const logo = document.querySelector(".ipc-logo");
  if (!logo) return;

  const ipc = logo.querySelector(".ipc-text");
  const sep = logo.querySelector(".ipc-sep");
  const year = logo.querySelector(".ipc-year");

  // Initial states
  ipc.style.opacity = 0;
  ipc.style.letterSpacing = "0.32em";
  ipc.style.transform = "translateY(4px)";

  sep.style.opacity = 0;
  sep.style.transform = "scale(0.8)";

  year.style.opacity = 0;
  year.style.transform = "translateY(4px)";

  // Animate sequence
  requestAnimationFrame(() => {
    setTimeout(() => {
      ipc.style.transition =
        "opacity 0.6s ease, transform 0.6s cubic-bezier(0.4,0,0.2,1), letter-spacing 0.8s cubic-bezier(0.4,0,0.2,1)";
      ipc.style.opacity = 1;
      ipc.style.transform = "translateY(0)";
      ipc.style.letterSpacing = "0.18em";
    }, 100);

    setTimeout(() => {
      sep.style.transition = "opacity 0.4s ease, transform 0.4s ease";
      sep.style.opacity = 0.55;
      sep.style.transform = "scale(1)";
    }, 350);

    setTimeout(() => {
      year.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      year.style.opacity = 0.85;
      year.style.transform = "translateY(0)";
    }, 520);
  });
})();
/* =====================================================
   NAVBAR LINKS — PREMIUM ENTRANCE ANIMATION
===================================================== */
(function () {
  const navLinks = document.querySelectorAll(".navbar-links a");
  if (!navLinks.length) return;

  navLinks.forEach((link, index) => {
    // initial state
    link.style.opacity = "0";
    link.style.transform = "translateY(-4px)";
  });

  // sync with logo animation timing
  setTimeout(() => {
    navLinks.forEach((link, index) => {
      link.style.transition =
        "opacity 0.45s ease, transform 0.45s cubic-bezier(0.4,0,0.2,1)";
      link.style.opacity = "1";
      link.style.transform = "translateY(0)";
    });
  }, 420); // logo animation ends ~400ms
})();
/* =====================================================
   HERO TITLE — PREMIUM ENTRANCE ANIMATION
===================================================== */
(function () {
  const lines = document.querySelectorAll(".hero-title .hero-line");
  if (!lines.length) return;

  // Initial state
  lines.forEach(line => {
    line.style.opacity = "0";
    line.style.transform = "translateY(14px)";
    line.style.letterSpacing = "-0.01em";
  });

  // Sync timing with logo & nav
  const START_DELAY = 620;

  setTimeout(() => {
    lines.forEach((line, index) => {
      setTimeout(() => {
        line.style.transition =
          "opacity 0.8s ease, transform 0.8s cubic-bezier(0.4,0,0.2,1), letter-spacing 1s cubic-bezier(0.4,0,0.2,1)";
        line.style.opacity = "1";
        line.style.transform = "translateY(0)";
        line.style.letterSpacing = "-0.03em";
      }, index * 140);
    });
  }, START_DELAY);
})();
/* =====================================================
   HERO CONTENT — PREMIUM SEQUENCED ANIMATION
===================================================== */
(function () {
  const org = document.querySelector(".hero-org");
  const image = document.querySelector(".hero-visual1");
  const subtitle = document.querySelector(".hero-subtitle");
  const meta = document.querySelector(".hero-meta");
  const actions = document.querySelector(".hero-actions");

  const items = [org, image, subtitle, meta, actions].filter(Boolean);
  if (!items.length) return;

  items.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(12px)";
  });

  // Start after logo + title animation
  const BASE_DELAY = 520;

  setTimeout(() => {
    items.forEach((el, i) => {
      setTimeout(() => {
        el.style.transition =
          "opacity 0.6s ease, transform 0.6s cubic-bezier(0.4,0,0.2,1)";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, i * 120);
    });
  }, BASE_DELAY);
})();
/* =====================================================
   HERO IMAGE — PREMIUM ENTRANCE ANIMATION
===================================================== */
(function () {
  const imageWrap = document.querySelector(".hero-visual1");
  if (!imageWrap) return;

  imageWrap.style.opacity = "0";
  imageWrap.style.transform = "translateY(18px) scale(0.97)";

  // Sync with hero title animation
  const START_DELAY = 480;

  setTimeout(() => {
    imageWrap.style.transition =
      "opacity 0.9s ease, transform 0.9s cubic-bezier(0.4,0,0.2,1)";
    imageWrap.style.opacity = "1";
    imageWrap.style.transform = "translateY(0) scale(1)";
  }, START_DELAY);
})();
/* =====================================================
   CTA TAP FEEDBACK — SUBTLE & PREMIUM
===================================================== */
document.querySelectorAll(".btn-primary, .btn-secondary").forEach(btn => {
  btn.addEventListener("mousedown", () => {
    btn.style.transform = "translateY(0)";
  });
});
/* =====================================================
   HERO CTA — PREMIUM ENTRANCE ANIMATION
===================================================== */
(function () {
  const actions = document.querySelector(".hero-actions");
  if (!actions) return;

  // Initial state
  actions.style.opacity = "0";
  actions.style.transform = "translateY(12px)";

  // Sync with hero title animation
  const START_DELAY = 760;

  setTimeout(() => {
    actions.style.transition =
      "opacity 0.6s ease, transform 0.6s cubic-bezier(0.4,0,0.2,1)";
    actions.style.opacity = "1";
    actions.style.transform = "translateY(0)";
  }, START_DELAY);
})();
/* =====================================================
   CTA — SUBTLE MATERIAL PRESS FEEDBACK
===================================================== */
document.querySelectorAll(".btn-primary, .btn-secondary").forEach(btn => {
  btn.addEventListener("pointerdown", () => {
    btn.style.opacity = "0.9";
  });
  btn.addEventListener("pointerup", () => {
    btn.style.opacity = "1";
  });
  btn.addEventListener("pointerleave", () => {
    btn.style.opacity = "1";
  });
});
/* ==========================================================
   Association Logo Cards – Subtle Premium Interaction
   Additive | Desktop-only | Safe
========================================================== */

(function () {
  const cards = document.querySelectorAll(".association-logos img");

  if (!cards.length) return;

  // Disable on touch devices (mobile safety)
  const isTouch =
    "ontouchstart" in window || navigator.maxTouchPoints > 0;

  if (isTouch) return;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * 4;
      const rotateY = ((x - centerX) / centerX) * -4;

      card.style.transform =
        `translateY(-6px) scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0) scale(1)";
    });
  });
})();
// ==========================================================
// Event Schedule – Timeline Polish (Apple / Google style)
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
  const rail = document.querySelector(".schedule-grid");
  if (!rail) return;

  const cards = rail.querySelectorAll(".schedule-card");

  /* Gentle scroll hint (once) */
  requestAnimationFrame(() => {
    rail.scrollTo({
      left: 120,
      behavior: "smooth"
    });
  });

  /* Active card focus */
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.boxShadow =
            "0 26px 60px rgba(15,23,42,0.22)";
        } else {
          entry.target.style.boxShadow =
            "0 12px 30px rgba(15,23,42,0.12)";
        }
      });
    },
    {
      root: rail,
      threshold: 0.6
    }
  );

  cards.forEach(card => observer.observe(card));
});
// ==========================================================
// Guidelines Section – Premium Scroll Polish
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
  const rail = document.querySelector(".guidelines-grid");
  if (!rail) return;

  const cards = rail.querySelectorAll(".guideline-card");

  /* Gentle scroll hint (once) */
  if (window.innerWidth < 900) {
    requestAnimationFrame(() => {
      rail.scrollTo({
        left: 120,
        behavior: "smooth"
      });
    });
  }

  /* Active focus effect */
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.boxShadow =
            "0 26px 60px rgba(15,23,42,0.2)";
        } else {
          entry.target.style.boxShadow =
            "0 10px 28px rgba(15,23,42,0.12)";
        }
      });
    },
    {
      root: rail,
      threshold: 0.6
    }
  );

  cards.forEach(card => observer.observe(card));
});
// ==========================================================
// Registration Section – Subtle Attention Polish
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
  const box = document.querySelector(".registration-box");
  if (!box) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        box.style.transform = "translateY(-6px)";
        box.style.boxShadow =
          "0 40px 90px rgba(15,23,42,0.16)";
        observer.disconnect();
      }
    },
    { threshold: 0.5 }
  );

  observer.observe(box);
});
// ==========================================================
// Footer – Ambient Gradient Drift (Subtle)
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
  const footer = document.querySelector(".site-footer");
  if (!footer) return;

  let t = 0;

  function drift() {
    t += 0.002;
    footer.style.backgroundPosition =
      `${50 + Math.sin(t) * 2}% ${50 + Math.cos(t) * 2}%`;
    requestAnimationFrame(drift);
  }

  drift();
});

// ==========================================================
// HERO – CINEMATIC ENTRY (GOOGLE / APPLE LEVEL)
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero-section");
  if (!hero) return;

  const image = hero.querySelector(".hero-image img");
  const textBlocks = hero.querySelectorAll(
    ".hero-org, .hero-title, h1, .hero-subtitle, p, .hero-meta, .hero-actions"
  );

  // Initial state
  if (image) {
    image.style.opacity = "0";
    image.style.transform = "scale(1.06) translateY(24px)";
  }

  textBlocks.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(18px)";
  });

  // Animate in sequence
  requestAnimationFrame(() => {
    if (image) {
      image.style.transition =
        "opacity 1s ease, transform 1.3s cubic-bezier(.22,.61,.36,1)";
      image.style.opacity = "1";
      image.style.transform = "scale(1) translateY(0)";
    }

    textBlocks.forEach((el, i) => {
      el.style.transition =
        `opacity 0.6s ease ${0.15 + i * 0.08}s, transform 0.6s ease ${0.15 + i * 0.08}s`;
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
  });
});
// ==========================================================
// BAP LEVEL SCROLL + HERO ANIMATION ENGINE
// Apple / Google / Netflix style
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {

  /* -----------------------------
     HERO TEXT REVEAL
  ----------------------------- */
  const heroLines = document.querySelectorAll(".hero-line");
  heroLines.forEach((line, i) => {
    setTimeout(() => {
      line.classList.add("is-visible");
    }, 300 + i * 180);
  });

  /* -----------------------------
     GLOBAL SCROLL REVEALS
  ----------------------------- */
  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;

        /* Stagger children (cards / grids) */
        const children = el.querySelectorAll(
          ".overview-card, .dept-card, .guideline-card, .schedule-card, .association-logos img"
        );

        if (children.length) {
          children.forEach((child, i) => {
            child.classList.add("reveal");
            setTimeout(() => {
              child.classList.add("is-visible");
            }, i * 120);
          });
        }

        el.classList.add("is-visible");
        observer.unobserve(el);
      });
    },
    {
      threshold: 0.22,
      rootMargin: "0px 0px -10% 0px"
    }
  );

  reveals.forEach(el => observer.observe(el));

  /* -----------------------------
     HERO IMAGE DEPTH ENTRY
  ----------------------------- */
  const heroImage = document.querySelector(".hero-visual1 img");
  if (heroImage) {
    heroImage.style.opacity = "0";
    heroImage.style.transform = "scale(1.08) translateY(30px)";

    requestAnimationFrame(() => {
      heroImage.style.transition =
        "opacity 1s ease, transform 1.3s cubic-bezier(.22,.61,.36,1)";
      heroImage.style.opacity = "1";
      heroImage.style.transform = "scale(1) translateY(0)";
    });
  }

});
// ==========================================================
// PREMIUM SCROLL REVEAL ENGINE (APPLE / TESLA STYLE)
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {

  const reveals = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    reveals.forEach(el => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;

        // Section-level reveal
        el.classList.add("is-visible");

        // Stagger children ONLY if grid-like
        const children = el.querySelectorAll(
          ".overview-card, .dept-card, .guideline-card, .schedule-card, .association-logos img"
        );

        if (children.length > 0) {
          children.forEach((child, index) => {
            child.classList.add("reveal");
            setTimeout(() => {
              child.classList.add("is-visible");
            }, index * 90);
          });
        }

        observer.unobserve(el);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -12% 0px"
    }
  );

  reveals.forEach(el => observer.observe(el));

});
// ==========================================================
// Schedule Timeline – Smart Scroll Handoff (FINAL)
// ==========================================================

(() => {
  const scheduleGrid = document.querySelector(".schedule-grid");
  if (!scheduleGrid) return;

  scheduleGrid.addEventListener(
    "wheel",
    (e) => {
      // Desktop only
      if (window.innerWidth < 900) return;

      const delta = e.deltaY;
      const maxScrollLeft =
        scheduleGrid.scrollWidth - scheduleGrid.clientWidth;

      const isScrollingRight = delta > 0;
      const isScrollingLeft = delta < 0;

      const atStart = scheduleGrid.scrollLeft <= 0;
      const atEnd = scheduleGrid.scrollLeft >= maxScrollLeft - 1;

      /* 
        INTERCEPT ONLY WHEN HORIZONTAL SCROLL IS POSSIBLE
        Otherwise let vertical scroll happen naturally
      */

      if (
        (isScrollingRight && !atEnd) ||
        (isScrollingLeft && !atStart)
      ) {
        e.preventDefault();
        scheduleGrid.scrollLeft += delta;
      }
      // else: DO NOTHING → browser scrolls vertically
    },
    { passive: false }
  );
})();

// ==========================================================
// Hero Isolation – Prevent Scroll Jank
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero-section");
  if (!hero) return;

  hero.classList.remove("reveal");
  hero.classList.add("is-visible");
});

// ==========================================================
// Hero Scroll Guard – Emergency Release
// ==========================================================

(() => {
  const hero = document.querySelector(".hero-section");
  if (!hero) return;

  hero.addEventListener(
    "wheel",
    (e) => {
      // allow normal page scroll always
      e.stopPropagation();
    },
    { passive: true }
  );
})();
// ==========================================================
// FINAL SCROLL NORMALIZATION FIX (SMOOTH + NO DOUBLE SCROLL)
// ==========================================================

(function () {
  let isTicking = false;

  // Normalize wheel → scroll behavior
  window.addEventListener(
    "wheel",
    (e) => {
      // NEVER block default scroll
      // Just ensure browser handles it once
      if (isTicking) return;

      isTicking = true;

      requestAnimationFrame(() => {
        isTicking = false;
      });
    },
    { passive: true }
  );

  // Ensure hero never consumes first scroll
  document.addEventListener(
    "DOMContentLoaded",
    () => {
      const hero = document.querySelector(".hero-section");
      if (!hero) return;

      hero.addEventListener(
        "wheel",
        () => {
          // Let wheel pass through immediately
        },
        { passive: true }
      );
    }
  );

  // Slightly smooth native scroll (NOT fast)
  // This uses browser-native behavior, not JS scrolling
  document.documentElement.style.scrollBehavior = "smooth";
})();
// ==========================================================
// SMART SECTION SCROLLING (NAV + FOOTER)
// ==========================================================

(function () {
  const scrollToElement = (el) => {
    if (!el) return;

    const yOffset = -80; // navbar offset
    const y =
      el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  const sectionMap = {
    about: document.querySelector(".event-overview"),
    schedule: document.querySelector(".schedule-grid")?.closest(".section"),
    guidelines: document.querySelector(".guidelines-grid")?.closest(".section"),
    contact: document.querySelector(".site-footer"),
  };

  document.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", (e) => {
      const key = link.getAttribute("href").replace("#", "");
      if (!sectionMap[key]) return;

      e.preventDefault();
      scrollToElement(sectionMap[key]);
    });
  });
})();
// ==========================================================
// CLICK FEEDBACK (PREMIUM FEEL)
// ==========================================================

document.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", () => {
    link.animate(
      [
        { transform: "scale(1)", opacity: 1 },
        { transform: "scale(0.97)", opacity: 0.8 },
        { transform: "scale(1)", opacity: 1 },
      ],
      {
        duration: 180,
        easing: "ease-out",
      }
    );
  });
});
document.querySelectorAll("a[target='_blank']").forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.add("external-loading");
    setTimeout(() => {
      document.body.classList.remove("external-loading");
    }, 600);
  });
});
// ==========================================================
// SECTION FOCUS HIGHLIGHT
// ==========================================================

const highlight = (el) => {
  el.animate(
    [
      { backgroundColor: "transparent" },
      { backgroundColor: "rgba(26,115,232,0.06)" },
      { backgroundColor: "transparent" },
    ],
    { duration: 900, easing: "ease-out" }
  );
};

document.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", () => {
    const key = link.getAttribute("href").replace("#", "");
    const el = document.querySelector(
      key === "contact"
        ? ".site-footer"
        : key === "about"
        ? ".event-overview"
        : key === "schedule"
        ? ".schedule-grid"
        : ".guidelines-grid"
    )?.closest(".section");

    if (el) setTimeout(() => highlight(el), 600);
  });
});
// ==========================================================
// MOBILE STICKY NAVBAR – SCROLL SAFETY
// ==========================================================

(function () {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  // Ensure sticky navbar never blocks scroll events
  navbar.addEventListener(
    "touchmove",
    () => {},
    { passive: true }
  );
})();
// ==========================================================
// PPT Download – Subtle User Instruction (Toast)
// ==========================================================

(function () {
  // Create toast once
  const toast = document.createElement("div");
  toast.textContent = "Downloading PPT template…";
  toast.style.position = "fixed";
  toast.style.bottom = "24px";
  toast.style.left = "50%";
  toast.style.transform = "translateX(-50%)";
  toast.style.padding = "10px 16px";
  toast.style.fontSize = "0.85rem";
  toast.style.fontWeight = "500";
  toast.style.color = "#0f172a";
  toast.style.background = "rgba(255,255,255,0.9)";
  toast.style.backdropFilter = "blur(8px)";
  toast.style.borderRadius = "999px";
  toast.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
  toast.style.opacity = "0";
  toast.style.pointerEvents = "none";
  toast.style.transition = "opacity 0.3s ease";
  toast.style.zIndex = "9999";

  document.body.appendChild(toast);

  // Attach only to PPT download button
  document.querySelectorAll("a").forEach((link) => {
    if (link.textContent.toLowerCase().includes("ppt")) {
      link.addEventListener("click", () => {
        toast.style.opacity = "1";

        setTimeout(() => {
          toast.style.opacity = "0";
        }, 2000);
      });
    }
  });
})();
// ==========================================================
// FIX: Register Quick Link Scroll
// ==========================================================

(function () {
  const registerSection = document.querySelector(".registration-section");

  if (!registerSection) return;

  document.querySelectorAll('a[href="#register"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      const yOffset = -80; // navbar height
      const y =
        registerSection.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    });
  });
})();
// Smart Scroll Hint – Mobile Only, One-Time, Non-Intrusive
(() => {
  const hint = document.getElementById("scroll-hint");
  if (!hint) return;

  let removed = false;

  function destroyHint() {
    if (removed) return;
    removed = true;

    hint.classList.add("hide");

    setTimeout(() => {
      if (hint && hint.parentNode) {
        hint.parentNode.removeChild(hint);
      }
    }, 400);
  }

  // 🔴 ABSOLUTE KILL SWITCH
  const killEvents = [
    "touchstart",
    "touchmove",
    "mousedown",
    "wheel",
    "keydown",
    "pointerdown"
  ];

  killEvents.forEach(event => {
    window.addEventListener(event, destroyHint, {
      once: true,
      capture: true,
      passive: true
    });
  });

  // Click arrow → scroll + kill
  hint.addEventListener("click", () => {
    window.scrollBy({ top: window.innerHeight * 0.25, behavior: "smooth" });
    destroyHint();
  });

  // ⛔ SAFETY: if user waits 8s, kill anyway
  setTimeout(destroyHint, 8000);
})();
/* =========================================
   FORCE PPT download toast to behave on mobile
========================================= */

(function () {
  const normalizeToast = () => {
    document.querySelectorAll("div, span").forEach(el => {
      if (
        el.innerText &&
        el.innerText.toLowerCase().includes("downloading") &&
        el.innerText.toLowerCase().includes("ppt")
      ) {
        el.style.position = "fixed";
        el.style.left = "50%";
        el.style.bottom = "16px";
        el.style.transform = "translateX(-50%)";
        el.style.maxWidth = "calc(100vw - 24px)";
        el.style.width = "auto";
        el.style.whiteSpace = "normal";
        el.style.textAlign = "center";
        el.style.zIndex = "99999";
      }
    });
  };

  // Run immediately
  normalizeToast();

  // Run again if DOM changes (mobile browsers / delayed JS)
  const observer = new MutationObserver(normalizeToast);
  observer.observe(document.body, { childList: true, subtree: true });
})();
(function fixScheduleTimelineMobile() {
  const grid = document.querySelector(".schedule-grid");
  if (!grid) return;

  function applyFix() {
    // try both possibilities safely
    const line =
      grid.querySelector(".schedule-line") ||
      grid.querySelector(":scope::before"); // harmless if not exists

    // If line is pseudo-element, we apply CSS variable instead
    const scrollWidth = grid.scrollWidth;

    grid.style.setProperty("--schedule-line-width", scrollWidth + "px");
  }

  // run after layout settles
  window.addEventListener("load", applyFix);
  window.addEventListener("resize", applyFix);
})();
/* ================================
   Image load → fade in (premium)
================================ */
document.querySelectorAll(".img-premium").forEach(img => {
  if (img.complete) {
    img.classList.add("is-loaded");
  } else {
    img.addEventListener("load", () => {
      img.classList.add("is-loaded");
    });
  }
});
/* =====================================================
   BANNER MODAL — HASH BASED (100% BACK SAFE)
===================================================== */
(function () {
  const banner = document.querySelector(".hero-visual2");
  const bannerImg = banner?.querySelector("img");

  if (!banner || !bannerImg) return;

  const modal = document.createElement("div");
  modal.className = "banner-modal";
  modal.innerHTML = `<img src="${bannerImg.src}" alt="Event Banner" />`;
  document.body.appendChild(modal);

  function openModal() {
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";

    if (location.hash !== "#banner") {
      location.hash = "banner";
    }
  }

  function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  banner.addEventListener("click", openModal);

  modal.addEventListener("click", () => {
    history.back(); // let hash change handle closing
  });

  // 🔑 THE IMPORTANT PART
  window.addEventListener("hashchange", () => {
    if (location.hash !== "#banner") {
      closeModal();
    }
  });

  // Handle refresh with hash present
  if (location.hash === "#banner") {
    openModal();
  }
})();






