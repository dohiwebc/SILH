(() => {
  const header = document.querySelector(".site-header");
  const menuBtn = document.querySelector(".menu-toggle");
  const overlay = document.querySelector(".nav-overlay");
  const overlayLinks = overlay ? overlay.querySelectorAll("a") : [];

  const setHeaderState = () => {
    if (!header) return;
    const homeMobile =
      document.body.classList.contains("page-home") &&
      window.matchMedia("(max-width: 759px)").matches;
    let scrolled = window.scrollY > 24;
    if (homeMobile) {
      const visual = document.querySelector(".hero-visual");
      scrolled = visual
        ? visual.getBoundingClientRect().bottom <= header.offsetHeight
        : window.scrollY > 24;
    }
    header.classList.toggle("is-scrolled", scrolled);
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });
  window.addEventListener("resize", setHeaderState);

  const setMenu = (open) => {
    if (!menuBtn || !overlay) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    overlay.classList.toggle("is-open", open);
    overlay.setAttribute("aria-hidden", String(!open));
    overlay.inert = !open;
    document.body.classList.toggle("nav-open", open);
    if (open) {
      const first = overlay.querySelector("a");
      if (first) first.focus();
    } else {
      menuBtn.focus();
    }
  };

  if (menuBtn && overlay) {
    overlay.inert = true;

    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") !== "true";
      setMenu(open);
    });

    overlayLinks.forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && overlay.classList.contains("is-open")) {
        setMenu(false);
      }
    });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealItems = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  const igRail = document.querySelector(".ig-rail");
  const igSet = igRail ? igRail.querySelector(".ig-set") : null;
  const igTrack = igRail ? igRail.querySelector(".ig-track") : null;
  if (igRail && igSet && igTrack && !reduceMotion) {
    const clone = igSet.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.querySelectorAll("a").forEach((link) => {
      link.setAttribute("tabindex", "-1");
    });
    igTrack.appendChild(clone);
    igRail.classList.add("is-loop");
  }

  if (!reduceMotion) {
    const parallaxNodes = document.querySelectorAll("[data-parallax]");
    if (parallaxNodes.length) {
      let ticking = false;
      const update = () => {
        parallaxNodes.forEach((node) => {
          const speed = Number(node.dataset.parallax) || 0.08;
          const rect = node.getBoundingClientRect();
          const offset = (rect.top - window.innerHeight * 0.4) * speed;
          node.style.transform = `translate3d(0, ${offset}px, 0)`;
        });
        ticking = false;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
          }
        },
        { passive: true }
      );
      update();
    }
  }

  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const done = document.querySelector(".form-done");
      form.hidden = true;
      if (done) {
        done.hidden = false;
        done.focus();
      }
    });
  }

  const preview = document.createElement("div");
  preview.className = "img-preview";
  preview.setAttribute("role", "dialog");
  preview.setAttribute("aria-modal", "true");
  preview.setAttribute("aria-label", "画像プレビュー");
  preview.innerHTML = `
    <button class="img-preview-close" type="button">Close</button>
    <button class="img-preview-nav img-preview-nav--prev" type="button" aria-label="前の写真">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M15 5 L8 12 L15 19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <button class="img-preview-nav img-preview-nav--next" type="button" aria-label="次の写真">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M9 5 L16 12 L9 19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <figure class="img-preview-figure">
      <img alt="">
      <figcaption class="img-preview-caption"></figcaption>
    </figure>
  `;
  document.body.appendChild(preview);

  const previewImg = preview.querySelector("img");
  const previewCaption = preview.querySelector(".img-preview-caption");
  const previewClose = preview.querySelector(".img-preview-close");
  const previewPrev = preview.querySelector(".img-preview-nav--prev");
  const previewNext = preview.querySelector(".img-preview-nav--next");
  let previewSource = null;

  const setPreviewNav = (many) => {
    previewPrev.hidden = !many;
    previewNext.hidden = !many;
  };

  const closePreview = () => {
    if (!preview.classList.contains("is-open")) return;
    preview.classList.remove("is-open");
    document.body.classList.remove("preview-open");
    previewImg.removeAttribute("src");
    previewImg.alt = "";
    previewCaption.textContent = "";
    const source = previewSource;
    previewSource = null;
    if (source && typeof source.focus === "function") {
      source.focus({ preventScroll: true });
    }
  };

  const openPreview = (img, source) => {
    const caption = document.querySelector("#pv-caption");
    const thumbs = document.querySelector("#pv-thumbs");
    previewImg.src = img.currentSrc || img.src;
    previewImg.alt = img.alt || "";
    previewCaption.textContent = (caption && caption.textContent.trim()) || img.alt || "";
    setPreviewNav(thumbs && !thumbs.hidden);
    previewSource = source;
    preview.classList.add("is-open");
    document.body.classList.add("preview-open");
    previewClose.focus({ preventScroll: true });
  };

  document.addEventListener("silh:photo-change", (event) => {
    if (!preview.classList.contains("is-open")) return;
    const photo = event.detail || {};
    previewImg.src = photo.src || "";
    previewImg.alt = photo.alt || "";
    previewCaption.textContent = photo.caption || "";
    setPreviewNav(Boolean(photo.many));
  });

  document.addEventListener(
    "click",
    (event) => {
      if (preview.classList.contains("is-open")) {
        if (
          event.target.closest(".img-preview-close") ||
          event.target.closest(".img-preview-figure") ||
          event.target.closest(".img-preview-nav")
        ) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        closePreview();
        return;
      }

      const stage = event.target.closest(".pv-stage");
      if (!stage) return;
      const img = stage.querySelector("img");
      if (!img) return;
      event.preventDefault();
      event.stopPropagation();
      openPreview(img, stage);
    },
    true
  );

  previewClose.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    closePreview();
  });

  previewPrev.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    document.dispatchEvent(new CustomEvent("silh:shift-photo", { detail: -1 }));
  });

  previewNext.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    document.dispatchEvent(new CustomEvent("silh:shift-photo", { detail: 1 }));
  });

  document.addEventListener(
    "keydown",
    (event) => {
      if (!preview.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        closePreview();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        event.stopImmediatePropagation();
        document.dispatchEvent(new CustomEvent("silh:shift-photo", { detail: -1 }));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        event.stopImmediatePropagation();
        document.dispatchEvent(new CustomEvent("silh:shift-photo", { detail: 1 }));
      }
    },
    true
  );
})();
