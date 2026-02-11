(!(function () {
  const e = document.querySelector(".nav-toggle"),
    t = document.querySelector(".navbar-links");
  if (!e || !t) return;
  let o = !1;
  const n = () => {
    (t.classList.remove("open"), (document.body.style.overflow = ""), (o = !1));
  };
  (e.addEventListener("click", (e) => {
    (e.stopPropagation(),
      o
        ? n()
        : (t.classList.add("open"),
          (document.body.style.overflow = "hidden"),
          (o = !0)));
  }),
    t.addEventListener("click", (e) => {
      e.stopPropagation();
    }),
    document.addEventListener("click", () => {
      o && n();
    }),
    t.querySelectorAll("a").forEach((e) => {
      e.addEventListener("click", n);
    }));
})(),
  (function () {
    const e = document.querySelector(".hero-visual2"),
      t = e?.querySelector("img");
    if (t) {
      const o = document.createElement("div");
      ((o.className = "banner-modal"),
        (o.innerHTML = `<img src="${t.src}" alt="Event Banner" />`),
        document.body.appendChild(o),
        e.addEventListener("click", () => {
          (o.classList.add("open"), (document.body.style.overflow = "hidden"));
        }),
        o.addEventListener("click", () => {
          (o.classList.remove("open"), (document.body.style.overflow = ""));
        }));
    }
  })(),
  (function () {
    const e = document.querySelector(".ipc-logo");
    if (!e) return;
    const t = e.querySelector(".ipc-text"),
      o = e.querySelector(".ipc-sep"),
      n = e.querySelector(".ipc-year");
    ((t.style.opacity = 0),
      (t.style.letterSpacing = "0.32em"),
      (t.style.transform = "translateY(4px)"),
      (o.style.opacity = 0),
      (o.style.transform = "scale(0.8)"),
      (n.style.opacity = 0),
      (n.style.transform = "translateY(4px)"),
      requestAnimationFrame(() => {
        (setTimeout(() => {
          ((t.style.transition =
            "opacity 0.6s ease, transform 0.6s cubic-bezier(0.4,0,0.2,1), letter-spacing 0.8s cubic-bezier(0.4,0,0.2,1)"),
            (t.style.opacity = 1),
            (t.style.transform = "translateY(0)"),
            (t.style.letterSpacing = "0.18em"));
        }, 100),
          setTimeout(() => {
            ((o.style.transition = "opacity 0.4s ease, transform 0.4s ease"),
              (o.style.opacity = 0.55),
              (o.style.transform = "scale(1)"));
          }, 350),
          setTimeout(() => {
            ((n.style.transition = "opacity 0.5s ease, transform 0.5s ease"),
              (n.style.opacity = 0.85),
              (n.style.transform = "translateY(0)"));
          }, 520));
      }));
  })(),
  (function () {
    const e = document.querySelectorAll(".navbar-links a");
    e.length &&
      (e.forEach((e, t) => {
        ((e.style.opacity = "0"), (e.style.transform = "translateY(-4px)"));
      }),
      setTimeout(() => {
        e.forEach((e, t) => {
          ((e.style.transition =
            "opacity 0.45s ease, transform 0.45s cubic-bezier(0.4,0,0.2,1)"),
            (e.style.opacity = "1"),
            (e.style.transform = "translateY(0)"));
        });
      }, 420));
  })(),
  (function () {
    const e = document.querySelectorAll(".hero-title .hero-line");
    if (!e.length) return;
    e.forEach((e) => {
      ((e.style.opacity = "0"),
        (e.style.transform = "translateY(14px)"),
        (e.style.letterSpacing = "-0.01em"));
    });
    setTimeout(() => {
      e.forEach((e, t) => {
        setTimeout(() => {
          ((e.style.transition =
            "opacity 0.8s ease, transform 0.8s cubic-bezier(0.4,0,0.2,1), letter-spacing 1s cubic-bezier(0.4,0,0.2,1)"),
            (e.style.opacity = "1"),
            (e.style.transform = "translateY(0)"),
            (e.style.letterSpacing = "-0.03em"));
        }, 140 * t);
      });
    }, 620);
  })(),
  (function () {
    const e = [
      document.querySelector(".hero-org"),
      document.querySelector(".hero-visual1"),
      document.querySelector(".hero-subtitle"),
      document.querySelector(".hero-meta"),
      document.querySelector(".hero-actions"),
    ].filter(Boolean);
    if (!e.length) return;
    e.forEach((e) => {
      ((e.style.opacity = "0"), (e.style.transform = "translateY(12px)"));
    });
    setTimeout(() => {
      e.forEach((e, t) => {
        setTimeout(() => {
          ((e.style.transition =
            "opacity 0.6s ease, transform 0.6s cubic-bezier(0.4,0,0.2,1)"),
            (e.style.opacity = "1"),
            (e.style.transform = "translateY(0)"));
        }, 120 * t);
      });
    }, 520);
  })(),
  (function () {
    const e = document.querySelector(".hero-visual1");
    if (!e) return;
    ((e.style.opacity = "0"),
      (e.style.transform = "translateY(18px) scale(0.97)"));
    setTimeout(() => {
      ((e.style.transition =
        "opacity 0.9s ease, transform 0.9s cubic-bezier(0.4,0,0.2,1)"),
        (e.style.opacity = "1"),
        (e.style.transform = "translateY(0) scale(1)"));
    }, 480);
  })(),
  document.querySelectorAll(".btn-primary, .btn-secondary").forEach((e) => {
    e.addEventListener("mousedown", () => {
      e.style.transform = "translateY(0)";
    });
  }),
  (function () {
    const e = document.querySelector(".hero-actions");
    if (!e) return;
    ((e.style.opacity = "0"), (e.style.transform = "translateY(12px)"));
    setTimeout(() => {
      ((e.style.transition =
        "opacity 0.6s ease, transform 0.6s cubic-bezier(0.4,0,0.2,1)"),
        (e.style.opacity = "1"),
        (e.style.transform = "translateY(0)"));
    }, 760);
  })(),
  document.querySelectorAll(".btn-primary, .btn-secondary").forEach((e) => {
    (e.addEventListener("pointerdown", () => {
      e.style.opacity = "0.9";
    }),
      e.addEventListener("pointerup", () => {
        e.style.opacity = "1";
      }),
      e.addEventListener("pointerleave", () => {
        e.style.opacity = "1";
      }));
  }),
  (function () {
    const e = document.querySelectorAll(".association-logos img");
    if (!e.length) return;
    "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      e.forEach((e) => {
        (e.addEventListener("mousemove", (t) => {
          const o = e.getBoundingClientRect(),
            n = t.clientX - o.left,
            r = t.clientY - o.top,
            s = o.width / 2,
            a = o.height / 2,
            i = ((r - a) / a) * 4,
            c = ((n - s) / s) * -4;
          e.style.transform = `translateY(-6px) scale(1.02) rotateX(${i}deg) rotateY(${c}deg)`;
        }),
          e.addEventListener("mouseleave", () => {
            e.style.transform = "translateY(0) scale(1)";
          }));
      });
  })(),
  document.addEventListener("DOMContentLoaded", () => {
    const e = document.querySelector(".schedule-grid");
    if (!e) return;
    const t = e.querySelectorAll(".schedule-card");
    requestAnimationFrame(() => {
      e.scrollTo({ left: 120, behavior: "smooth" });
    });
    const o = new IntersectionObserver(
      (e) => {
        e.forEach((e) => {
          e.isIntersecting
            ? (e.target.style.boxShadow = "0 26px 60px rgba(15,23,42,0.22)")
            : (e.target.style.boxShadow = "0 12px 30px rgba(15,23,42,0.12)");
        });
      },
      { root: e, threshold: 0.6 },
    );
    t.forEach((e) => o.observe(e));
  }),
  document.addEventListener("DOMContentLoaded", () => {
    const e = document.querySelector(".guidelines-grid");
    if (!e) return;
    const t = e.querySelectorAll(".guideline-card");
    window.innerWidth < 900 &&
      requestAnimationFrame(() => {
        e.scrollTo({ left: 120, behavior: "smooth" });
      });
    const o = new IntersectionObserver(
      (e) => {
        e.forEach((e) => {
          e.isIntersecting
            ? (e.target.style.boxShadow = "0 26px 60px rgba(15,23,42,0.2)")
            : (e.target.style.boxShadow = "0 10px 28px rgba(15,23,42,0.12)");
        });
      },
      { root: e, threshold: 0.6 },
    );
    t.forEach((e) => o.observe(e));
  }),
  document.addEventListener("DOMContentLoaded", () => {
    const e = document.querySelector(".registration-box");
    if (!e) return;
    const t = new IntersectionObserver(
      ([o]) => {
        o.isIntersecting &&
          ((e.style.transform = "translateY(-6px)"),
          (e.style.boxShadow = "0 40px 90px rgba(15,23,42,0.16)"),
          t.disconnect());
      },
      { threshold: 0.5 },
    );
    t.observe(e);
  }),
  document.addEventListener("DOMContentLoaded", () => {
    const e = document.querySelector(".site-footer");
    if (!e) return;
    let t = 0;
    !(function o() {
      ((t += 0.002),
        (e.style.backgroundPosition = `${50 + 2 * Math.sin(t)}% ${50 + 2 * Math.cos(t)}%`),
        requestAnimationFrame(o));
    })();
  }),
  document.addEventListener("DOMContentLoaded", () => {
    const e = document.querySelector(".hero-section");
    if (!e) return;
    const t = e.querySelector(".hero-image img"),
      o = e.querySelectorAll(
        ".hero-org, .hero-title, h1, .hero-subtitle, p, .hero-meta, .hero-actions",
      );
    (t &&
      ((t.style.opacity = "0"),
      (t.style.transform = "scale(1.06) translateY(24px)")),
      o.forEach((e) => {
        ((e.style.opacity = "0"), (e.style.transform = "translateY(18px)"));
      }),
      requestAnimationFrame(() => {
        (t &&
          ((t.style.transition =
            "opacity 1s ease, transform 1.3s cubic-bezier(.22,.61,.36,1)"),
          (t.style.opacity = "1"),
          (t.style.transform = "scale(1) translateY(0)")),
          o.forEach((e, t) => {
            ((e.style.transition = `opacity 0.6s ease ${0.15 + 0.08 * t}s, transform 0.6s ease ${0.15 + 0.08 * t}s`),
              (e.style.opacity = "1"),
              (e.style.transform = "translateY(0)"));
          }));
      }));
  }),
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".hero-line").forEach((e, t) => {
      setTimeout(
        () => {
          e.classList.add("is-visible");
        },
        300 + 180 * t,
      );
    });
    const e = document.querySelectorAll(".reveal"),
      t = new IntersectionObserver(
        (e) => {
          e.forEach((e) => {
            if (!e.isIntersecting) return;
            const o = e.target,
              n = o.querySelectorAll(
                ".overview-card, .dept-card, .guideline-card, .schedule-card, .association-logos img",
              );
            (n.length &&
              n.forEach((e, t) => {
                (e.classList.add("reveal"),
                  setTimeout(() => {
                    e.classList.add("is-visible");
                  }, 120 * t));
              }),
              o.classList.add("is-visible"),
              t.unobserve(o));
          });
        },
        { threshold: 0.22, rootMargin: "0px 0px -10% 0px" },
      );
    e.forEach((e) => t.observe(e));
    const o = document.querySelector(".hero-visual1 img");
    o &&
      ((o.style.opacity = "0"),
      (o.style.transform = "scale(1.08) translateY(30px)"),
      requestAnimationFrame(() => {
        ((o.style.transition =
          "opacity 1s ease, transform 1.3s cubic-bezier(.22,.61,.36,1)"),
          (o.style.opacity = "1"),
          (o.style.transform = "scale(1) translateY(0)"));
      }));
  }),
  document.addEventListener("DOMContentLoaded", () => {
    const e = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window))
      return void e.forEach((e) => e.classList.add("is-visible"));
    const t = new IntersectionObserver(
      (e) => {
        e.forEach((e) => {
          if (!e.isIntersecting) return;
          const o = e.target;
          o.classList.add("is-visible");
          const n = o.querySelectorAll(
            ".overview-card, .dept-card, .guideline-card, .schedule-card, .association-logos img",
          );
          (n.length > 0 &&
            n.forEach((e, t) => {
              (e.classList.add("reveal"),
                setTimeout(() => {
                  e.classList.add("is-visible");
                }, 90 * t));
            }),
            t.unobserve(o));
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -12% 0px" },
    );
    e.forEach((e) => t.observe(e));
  }),
  (() => {
    const e = document.querySelector(".schedule-grid");
    e &&
      e.addEventListener(
        "wheel",
        (t) => {
          if (window.innerWidth < 900) return;
          const o = t.deltaY,
            n = e.scrollWidth - e.clientWidth,
            r = o > 0,
            s = o < 0,
            a = e.scrollLeft <= 0,
            i = e.scrollLeft >= n - 1;
          ((r && !i) || (s && !a)) && (t.preventDefault(), (e.scrollLeft += o));
        },
        { passive: !1 },
      );
  })(),
  document.addEventListener("DOMContentLoaded", () => {
    const e = document.querySelector(".hero-section");
    e && (e.classList.remove("reveal"), e.classList.add("is-visible"));
  }),
  (() => {
    const e = document.querySelector(".hero-section");
    e &&
      e.addEventListener(
        "wheel",
        (e) => {
          e.stopPropagation();
        },
        { passive: !0 },
      );
  })(),
  (function () {
    let e = !1;
    (window.addEventListener(
      "wheel",
      (t) => {
        e ||
          ((e = !0),
          requestAnimationFrame(() => {
            e = !1;
          }));
      },
      { passive: !0 },
    ),
      document.addEventListener("DOMContentLoaded", () => {
        const e = document.querySelector(".hero-section");
        e && e.addEventListener("wheel", () => {}, { passive: !0 });
      }),
      (document.documentElement.style.scrollBehavior = "smooth"));
  })(),
  (function () {
    const e = {
      about: document.querySelector(".event-overview"),
      schedule: document.querySelector(".schedule-grid")?.closest(".section"),
      guidelines: document
        .querySelector(".guidelines-grid")
        ?.closest(".section"),
      contact: document.querySelector(".site-footer"),
    };
    document.querySelectorAll("a[href^='#']").forEach((t) => {
      t.addEventListener("click", (o) => {
        const n = t.getAttribute("href").replace("#", "");
        e[n] &&
          (o.preventDefault(),
          ((e) => {
            if (!e) return;
            const t = e.getBoundingClientRect().top + window.pageYOffset + -80;
            window.scrollTo({ top: t, behavior: "smooth" });
          })(e[n]));
      });
    });
  })(),
  document.querySelectorAll("a[href^='#']").forEach((e) => {
    e.addEventListener("click", () => {
      e.animate(
        [
          { transform: "scale(1)", opacity: 1 },
          { transform: "scale(0.97)", opacity: 0.8 },
          { transform: "scale(1)", opacity: 1 },
        ],
        { duration: 180, easing: "ease-out" },
      );
    });
  }),
  document.querySelectorAll("a[target='_blank']").forEach((e) => {
    e.addEventListener("click", () => {
      (document.body.classList.add("external-loading"),
        setTimeout(() => {
          document.body.classList.remove("external-loading");
        }, 600));
    });
  }));
const highlight = (e) => {
  e.animate(
    [
      { backgroundColor: "transparent" },
      { backgroundColor: "rgba(26,115,232,0.06)" },
      { backgroundColor: "transparent" },
    ],
    { duration: 900, easing: "ease-out" },
  );
};
(document.querySelectorAll("a[href^='#']").forEach((e) => {
  e.addEventListener("click", () => {
    const t = e.getAttribute("href").replace("#", ""),
      o = document
        .querySelector(
          "contact" === t
            ? ".site-footer"
            : "about" === t
              ? ".event-overview"
              : "schedule" === t
                ? ".schedule-grid"
                : ".guidelines-grid",
        )
        ?.closest(".section");
    o && setTimeout(() => highlight(o), 600);
  });
}),
  (function () {
    const e = document.querySelector(".navbar");
    e && e.addEventListener("touchmove", () => {}, { passive: !0 });
  })(),
  (function () {
    const e = document.createElement("div");
    ((e.textContent = "Downloading PPT template…"),
      (e.style.position = "fixed"),
      (e.style.bottom = "24px"),
      (e.style.left = "50%"),
      (e.style.transform = "translateX(-50%)"),
      (e.style.padding = "10px 16px"),
      (e.style.fontSize = "0.85rem"),
      (e.style.fontWeight = "500"),
      (e.style.color = "#0f172a"),
      (e.style.background = "rgba(255,255,255,0.9)"),
      (e.style.backdropFilter = "blur(8px)"),
      (e.style.borderRadius = "999px"),
      (e.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)"),
      (e.style.opacity = "0"),
      (e.style.pointerEvents = "none"),
      (e.style.transition = "opacity 0.3s ease"),
      (e.style.zIndex = "9999"),
      document.body.appendChild(e),
      document.querySelectorAll("a").forEach((t) => {
        t.textContent.toLowerCase().includes("ppt") &&
          t.addEventListener("click", () => {
            ((e.style.opacity = "1"),
              setTimeout(() => {
                e.style.opacity = "0";
              }, 2e3));
          });
      }));
  })(),
  (function () {
    const e = document.querySelector(".registration-section");
    e &&
      document.querySelectorAll('a[href="#register"]').forEach((t) => {
        t.addEventListener("click", (t) => {
          t.preventDefault();
          const o = e.getBoundingClientRect().top + window.pageYOffset + -80;
          window.scrollTo({ top: o, behavior: "smooth" });
        });
      });
  })(),
  (() => {
    const e = document.getElementById("scroll-hint");
    if (!e) return;
    let t = !1;
    function o() {
      t ||
        ((t = !0),
        e.classList.add("hide"),
        setTimeout(() => {
          e && e.parentNode && e.parentNode.removeChild(e);
        }, 400));
    }
    ([
      "touchstart",
      "touchmove",
      "mousedown",
      "wheel",
      "keydown",
      "pointerdown",
    ].forEach((e) => {
      window.addEventListener(e, o, { once: !0, capture: !0, passive: !0 });
    }),
      e.addEventListener("click", () => {
        (window.scrollBy({
          top: 0.25 * window.innerHeight,
          behavior: "smooth",
        }),
          o());
      }),
      setTimeout(o, 8e3));
  })(),
  (function () {
    const e = () => {
      document.querySelectorAll("div, span").forEach((e) => {
        e.innerText &&
          e.innerText.toLowerCase().includes("downloading") &&
          e.innerText.toLowerCase().includes("ppt") &&
          ((e.style.position = "fixed"),
          (e.style.left = "50%"),
          (e.style.bottom = "16px"),
          (e.style.transform = "translateX(-50%)"),
          (e.style.maxWidth = "calc(100vw - 24px)"),
          (e.style.width = "auto"),
          (e.style.whiteSpace = "normal"),
          (e.style.textAlign = "center"),
          (e.style.zIndex = "99999"));
      });
    };
    e();
    new MutationObserver(e).observe(document.body, {
      childList: !0,
      subtree: !0,
    });
  })(),
  (function () {
    const e = document.querySelector(".schedule-grid");
    function t() {
      e.querySelector(".schedule-line") || e.querySelector(":scope::before");
      const t = e.scrollWidth;
      e.style.setProperty("--schedule-line-width", t + "px");
    }
    e &&
      (window.addEventListener("load", t),
      window.addEventListener("resize", t));
  })(),
  document.querySelectorAll(".img-premium").forEach((e) => {
    e.complete
      ? e.classList.add("is-loaded")
      : e.addEventListener("load", () => {
          e.classList.add("is-loaded");
        });
  }),
  (function () {
    const e = document.querySelector(".hero-visual2"),
      t = e?.querySelector("img");
    if (!e || !t) return;
    const o = document.createElement("div");
    function n() {
      (o.classList.add("is-open"),
        (document.body.style.overflow = "hidden"),
        "#banner" !== location.hash && (location.hash = "banner"));
    }
    ((o.className = "banner-modal"),
      (o.innerHTML = `<img src="${t.src}" alt="Event Banner" />`),
      document.body.appendChild(o),
      e.addEventListener("click", n),
      o.addEventListener("click", () => {
        history.back();
      }),
      window.addEventListener("hashchange", () => {
        "#banner" !== location.hash &&
          (o.classList.remove("is-open"), (document.body.style.overflow = ""));
      }),
      "#banner" === location.hash && n());
  })());
