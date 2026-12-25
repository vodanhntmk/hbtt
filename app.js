(() => {
  "use strict";

  const STORAGE_KEY = "ntmk_gallery_lang";
  const THEME_KEY = "ntmk_gallery_theme";
  const savedLang = localStorage.getItem(STORAGE_KEY);
  let currentLang = savedLang === "vi" || savedLang === "zh" ? savedLang : "zh";
  const savedTheme = localStorage.getItem(THEME_KEY);
  let currentTheme = savedTheme === "dark" ? "dark" : "light";
  let currentCategory = "all";
  let visiblePhotos = [];
  let lightboxIndex = -1;
  let statObserver = null;
  let cardObserver = null;
  let sectionObserver = null;

  // Lightbox Zoom & Pan state
  let zoomScale = 1;
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let swipeOffsetX = 0;
  let lastTapTime = 0;
  let pinchStartDist = 0;
  let pinchStartScale = 1;

  // Clean vector icons for tabs & section badges
  const ICONS = {
    all: `<svg class="tab-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2.5" stroke="currentColor" stroke-width="1.9"/><rect x="13" y="3" width="8" height="8" rx="2.5" stroke="currentColor" stroke-width="1.9"/><rect x="3" y="13" width="8" height="8" rx="2.5" stroke="currentColor" stroke-width="1.9"/><rect x="13" y="13" width="8" height="8" rx="2.5" stroke="currentColor" stroke-width="1.9"/></svg>`,
    history: `<svg class="tab-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.9"/><path d="M12 7V12L15.5 14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    campus: `<svg class="tab-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 10.5L12 4L21 10.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 10V19.5H18.5V10" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M10 19.5V14.5H14V19.5" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
    uniform: `<svg class="tab-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 4L4 7L6 10L8 9V20H16V9L18 10L20 7L16 4L14 6H10L8 4Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
    culture: `<svg class="tab-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 19V5H20V19H4Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M4 14L9 9L13 13L16 10L20 14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    awards: `<svg class="tab-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="9" r="5" stroke="currentColor" stroke-width="1.9"/><path d="M9.5 13.5L8 21L12 18.8L16 21L14.5 13.5" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`
  };

  // DOM references
  const scrollProgressEl = document.getElementById("scroll-progress");
  const siteHeaderEl = document.getElementById("site-header");
  const heroWrapEl = document.getElementById("hero-wrap");
  const heroCardEl = document.getElementById("hero-card");
  const heroBgImgEl = document.getElementById("hero-bg-img");
  const heroContentEl = document.getElementById("hero-content");
  const heroScrollHintEl = document.getElementById("hero-scroll-hint");
  const introVideoTitleEl = document.getElementById("intro-video-title");
  const introVideoLinkEl = document.getElementById("intro-video-link");
  const schoolTitleEl = document.getElementById("school-title");
  const langSwitchEl = document.getElementById("lang-switch");
  const langThumbEl = document.getElementById("lang-thumb");
  const categoryTabsEl = document.getElementById("category-tabs");
  const tabIndicatorEl = document.getElementById("tab-indicator");
  const galleryMainEl = document.getElementById("gallery-main");
  const footerLineEl = document.getElementById("footer-line");
  const fabClusterEl = document.getElementById("fab-cluster");
  const fabLangBtn = document.getElementById("fab-lang");
  const fabThemeBtn = document.getElementById("fab-theme");
  const backToTopBtn = document.getElementById("back-to-top");
  const backToTopProgressEl = document.getElementById("back-to-top-progress");
  const RING_CIRCUMFERENCE = 2 * Math.PI * 22;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const metaThemeColorEl = document.getElementById("meta-theme-color");
  const langButtons = document.querySelectorAll(".lang-btn");

  const lightboxEl = document.getElementById("lightbox");
  const lightboxStageEl = document.getElementById("lightbox-stage");
  const lightboxCardEl = document.getElementById("lightbox-card");
  const lightboxCounterEl = document.getElementById("lightbox-counter");
  const lightboxImgEl = document.getElementById("lightbox-img");
  const lightboxPlaceholderEl = document.getElementById("lightbox-placeholder");
  const lightboxPlaceholderKickerEl = document.getElementById("lightbox-placeholder-kicker");
  const lightboxPlaceholderPathEl = document.getElementById("lightbox-placeholder-path");
  const lightboxTitleEl = document.getElementById("lightbox-title");
  const lightboxNoteEl = document.getElementById("lightbox-note");
  const lightboxCloseBtn = document.getElementById("lightbox-close");
  const lightboxPrevBtn = document.getElementById("lightbox-prev");
  const lightboxNextBtn = document.getElementById("lightbox-next");
  const lightboxZoomInBtn = document.getElementById("lightbox-zoom-in");
  const lightboxZoomOutBtn = document.getElementById("lightbox-zoom-out");
  const lightboxZoomResetBtn = document.getElementById("lightbox-zoom-reset");
  const lightboxDownloadBtn = document.getElementById("lightbox-download");
  const lightboxDownloadLabelEl = document.getElementById("lightbox-download-label");

  function t() {
    return SITE_DATA.ui[currentLang];
  }

  function formatCount(count) {
    const strings = t();
    const unit = count === 1 ? strings.photoCountSingle : strings.photoCountPlural;
    return `${count} ${unit}`;
  }

  function pad2(num) {
    return String(num).padStart(2, "0");
  }

  function getPhotosByCategory(categoryId) {
    if (categoryId === "all") return SITE_DATA.photos.slice();
    return SITE_DATA.photos.filter((item) => item.category === categoryId);
  }

  function updateHeaderAndMeta() {
    const strings = t();
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "vi";
    document.title = strings.pageTitle;

    schoolTitleEl.textContent = strings.schoolName;
    if (introVideoTitleEl) introVideoTitleEl.textContent = strings.videoTitle;
    if (introVideoLinkEl) introVideoLinkEl.textContent = strings.videoOpenLink;
    footerLineEl.textContent = strings.footer;

    lightboxCloseBtn.setAttribute("aria-label", strings.closeLabel);
    lightboxPrevBtn.setAttribute("aria-label", strings.prevLabel);
    lightboxNextBtn.setAttribute("aria-label", strings.nextLabel);
    lightboxZoomInBtn.setAttribute("aria-label", strings.zoomInLabel);
    lightboxZoomInBtn.setAttribute("title", strings.zoomInLabel);
    lightboxZoomOutBtn.setAttribute("aria-label", strings.zoomOutLabel);
    lightboxZoomOutBtn.setAttribute("title", strings.zoomOutLabel);
    lightboxZoomResetBtn.setAttribute("aria-label", strings.resetZoomLabel);
    lightboxZoomResetBtn.setAttribute("title", strings.resetZoomLabel);
    lightboxDownloadBtn.setAttribute("aria-label", strings.downloadLabel);
    lightboxDownloadBtn.setAttribute("title", strings.downloadLabel);
    lightboxDownloadLabelEl.textContent = strings.downloadLabel;
    backToTopBtn.setAttribute("aria-label", strings.backToTopLabel);

    langSwitchEl.dataset.active = currentLang;
    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (fabLangBtn) {
      fabLangBtn.textContent = currentLang === "zh" ? "VI" : "中";
      fabLangBtn.setAttribute(
        "title",
        currentLang === "zh" ? "Chuyển sang Tiếng Việt" : "切换到中文"
      );
      fabLangBtn.setAttribute(
        "aria-label",
        currentLang === "zh" ? "Chuyển sang Tiếng Việt" : "切换到中文"
      );
    }
  }

  /* ---------- Accurate 3D Language Toggle Thumb (offsetWidth / offsetLeft) ---------- */
  function moveLangThumb(instant = false) {
    if (!langThumbEl) return;
    const activeBtn = langSwitchEl.querySelector(".lang-btn.is-active");
    if (!activeBtn) return;

    if (instant) {
      langThumbEl.classList.add("is-instant");
    }

    langThumbEl.style.width = `${activeBtn.offsetWidth}px`;
    langThumbEl.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;

    if (instant) {
      void langThumbEl.offsetWidth;
      langThumbEl.classList.remove("is-instant");
    }
  }

  /* ---------- Sliding Tab Pill (accurate getBoundingClientRect) ---------- */
  function moveTabIndicator(instant = false) {
    const activeBtn = categoryTabsEl.querySelector(".tab-btn.is-active");
    if (!activeBtn) return;

    if (instant) {
      tabIndicatorEl.classList.add("is-instant");
    }

    const listRect = categoryTabsEl.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const x = btnRect.left - listRect.left + categoryTabsEl.scrollLeft;
    const y = btnRect.top - listRect.top;

    tabIndicatorEl.style.width = `${btnRect.width}px`;
    tabIndicatorEl.style.height = `${btnRect.height}px`;
    tabIndicatorEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;

    if (instant) {
      void tabIndicatorEl.offsetWidth;
      tabIndicatorEl.classList.remove("is-instant");
    }
  }

  function renderTabs(instantIndicator = false) {
    const strings = t();
    categoryTabsEl.querySelectorAll(".tab-btn").forEach((el) => el.remove());

    const tabs = [
      { id: "all", icon: "all", label: strings.allTab, count: SITE_DATA.photos.length },
      ...SITE_DATA.categories.map((cat) => ({
        id: cat.id,
        icon: cat.icon,
        label: cat.name[currentLang],
        count: getPhotosByCategory(cat.id).length
      }))
    ];

    tabs.forEach((tab) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (tab.id === currentCategory ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(tab.id === currentCategory));
      btn.dataset.category = tab.id;
      btn.innerHTML = `${ICONS[tab.icon] || ""}<span>${tab.label}</span><span class="tab-count">${tab.count}</span>`;

      btn.addEventListener("click", () => {
        if (currentCategory === tab.id) return;
        currentCategory = tab.id;
        categoryTabsEl.querySelectorAll(".tab-btn").forEach((b) => {
          const active = b.dataset.category === currentCategory;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        requestAnimationFrame(() => moveTabIndicator(false));
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });

        galleryMainEl.classList.add("is-switching");
        setTimeout(() => {
          renderGallery();
          requestAnimationFrame(() => galleryMainEl.classList.remove("is-switching"));
        }, 160);
      });

      categoryTabsEl.appendChild(btn);
    });

    requestAnimationFrame(() => moveTabIndicator(instantIndicator));
  }

  /* ---------- Gallery Rendering & Scroll Reveals ---------- */
  function createPlaceholderElement(photo) {
    const box = document.createElement("div");
    let ratioClass = "";
    if (photo.ratio === "portrait") ratioClass = " is-portrait";
    if (photo.ratio === "wide") ratioClass = " is-wide";
    box.className = "photo-placeholder" + ratioClass;

    const kicker = document.createElement("span");
    kicker.className = "placeholder-kicker";
    kicker.textContent = t().placeholderLabel;

    const path = document.createElement("code");
    path.className = "placeholder-path";
    path.textContent = photo.src;

    box.appendChild(kicker);
    box.appendChild(path);
    return box;
  }

  function createBentoStrip() {
    const strip = document.createElement("div");
    strip.className = "bento-strip";

    const tiles =
      currentLang === "zh"
        ? [
            { metric: "6 → 7 年", label: "发展近7年 · 国家一级标准学校" },
            { metric: "49 · 15", label: "49间教室 · 15间实训室" },
            { metric: "24 · 12", label: "24个奥林匹克奖 · 12块扶董奖牌" }
          ]
        : [
            { metric: "6 → 7 năm", label: "Phát triển · Chuẩn quốc gia mức độ 1" },
            { metric: "49 · 15", label: "49 lớp học · 15 phòng thực hành" },
            { metric: "24 · 12", label: "24 giải Olympic · 12 huy chương Phù Đổng" }
          ];

    tiles.forEach((tile) => {
      const el = document.createElement("div");
      el.className = "bento-tile";

      const m = document.createElement("span");
      m.className = "bento-metric";
      m.textContent = tile.metric;

      const l = document.createElement("span");
      l.className = "bento-label";
      l.textContent = tile.label;

      el.appendChild(m);
      el.appendChild(l);
      strip.appendChild(el);
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      strip.classList.add("is-expanded");
    } else {
      const stripObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              strip.classList.add("is-expanded");
            } else if (entry.intersectionRatio === 0) {
              strip.classList.remove("is-expanded");
            }
          });
        },
        { threshold: [0, 0.15] }
      );
      stripObs.observe(strip);
    }

    return strip;
  }

  function createPhotoCard(photo, globalIndex, localIndex, sectionTotal) {
    const figure = document.createElement("figure");
    figure.className = "photo-card";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "photo-trigger";
    trigger.setAttribute("aria-label", photo.title[currentLang]);
    trigger.addEventListener("click", () => openLightbox(globalIndex));

    const frame = document.createElement("div");
    frame.className = "photo-frame";

    if (photo.placeholder) {
      frame.appendChild(createPlaceholderElement(photo));
    } else {
      const img = document.createElement("img");
      img.className = "photo-img";
      img.src = photo.src;
      img.alt = photo.title[currentLang];
      img.loading = "lazy";
      img.decoding = "async";

      img.addEventListener("load", () => {
        // Smart fit: tall portrait posters use blurred backdrop + object-fit: contain
        if (img.naturalWidth > 0 && img.naturalHeight / img.naturalWidth > 1.15) {
          frame.classList.add("is-portrait");
          if (!frame.querySelector(".photo-backdrop")) {
            const bg = document.createElement("img");
            bg.className = "photo-backdrop";
            bg.src = photo.src;
            bg.alt = "";
            bg.setAttribute("aria-hidden", "true");
            frame.insertBefore(bg, img);
          }
        }
        img.classList.add("is-loaded");
      });

      img.addEventListener("error", () => {
        frame.innerHTML = "";
        frame.appendChild(createPlaceholderElement(photo));
      });

      frame.appendChild(img);
    }

    if (photo.yearTag && photo.yearTag[currentLang]) {
      const yearBadge = document.createElement("span");
      yearBadge.className = "photo-year-badge";
      yearBadge.textContent = photo.yearTag[currentLang];
      frame.appendChild(yearBadge);
    } else {
      const pillTag = document.createElement("span");
      pillTag.className = "photo-pill-tag";
      pillTag.textContent = `${pad2(localIndex + 1)}`;
      pillTag.setAttribute("aria-hidden", "true");
      frame.appendChild(pillTag);
    }

    const sheen = document.createElement("span");
    sheen.className = "photo-sheen";
    sheen.setAttribute("aria-hidden", "true");
    frame.appendChild(sheen);

    // Subtle desktop-only mouse-tracking 3D tilt (±4deg) + moving specular sheen
    const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (supportsHover && !reduceMotion) {
      figure.addEventListener("mousemove", (e) => {
        if (!figure.classList.contains("is-visible")) return;
        const rect = figure.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 8; // ±4deg
        const rotX = (0.5 - py) * 8; // ±4deg
        figure.classList.add("is-tilting");
        figure.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
        sheen.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        sheen.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });

      figure.addEventListener("mouseleave", () => {
        figure.classList.remove("is-tilting");
        figure.style.transform = "";
      });
    }

    const figcaption = document.createElement("figcaption");
    figcaption.className = "photo-caption";

    const topBlock = document.createElement("div");
    topBlock.className = "photo-caption-top";

    const title = document.createElement("h3");
    title.className = "photo-title";
    title.textContent = photo.title[currentLang];

    const note = document.createElement("p");
    note.className = "photo-note";
    note.textContent = photo.note[currentLang];

    topBlock.appendChild(title);
    topBlock.appendChild(note);

    const footerRow = document.createElement("div");
    footerRow.className = "photo-card-footer";

    const indexLabel = document.createElement("span");
    indexLabel.className = "photo-index-label";
    indexLabel.textContent = `${pad2(localIndex + 1)} / ${pad2(sectionTotal)}`;
    footerRow.appendChild(indexLabel);

    figcaption.appendChild(topBlock);
    figcaption.appendChild(footerRow);

    trigger.appendChild(frame);
    trigger.appendChild(figcaption);
    figure.appendChild(trigger);

    return figure;
  }

  function setupCardObserver() {
    if (cardObserver) cardObserver.disconnect();
    const cards = galleryMainEl.querySelectorAll(".photo-card");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }

    cardObserver = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.08) {
            const delay = Math.min(batchIdx * 50, 250);
            batchIdx += 1;
            setTimeout(() => {
              el.classList.add("is-visible");
            }, delay);
          } else if (!entry.isIntersecting && entry.intersectionRatio === 0) {
            // Soft hysteresis reset when fully off-screen so scrolling back gently re-reveals
            el.classList.remove("is-visible");
            el.classList.remove("is-tilting");
            el.style.transform = "";
          }
        });
      },
      { threshold: [0, 0.15, 0.35], rootMargin: "0px 0px -20px 0px" }
    );

    cards.forEach((card) => cardObserver.observe(card));
  }

  function setupSectionObserver() {
    if (sectionObserver) sectionObserver.disconnect();
    const sections = galleryMainEl.querySelectorAll(".gallery-section");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      sections.forEach((s) => s.classList.add("is-inview"));
      return;
    }

    sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-inview");
          sectionObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.05 }
    );

    sections.forEach((s) => sectionObserver.observe(s));
  }

  function animateCounter(el, target) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 720;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = String(target);
        el.classList.remove("is-popped");
        void el.offsetWidth;
        el.classList.add("is-popped");
      }
    }

    requestAnimationFrame(tick);
  }

  function createStatStrip(stats) {
    const strip = document.createElement("div");
    strip.className = "stat-strip";

    stats.forEach((stat) => {
      const chip = document.createElement("div");
      chip.className = "stat-chip";

      const value = document.createElement("span");
      value.className = "stat-value";
      value.textContent = stat.countTarget !== null ? "0" : stat.display[currentLang];
      if (stat.countTarget !== null) {
        value.dataset.countTarget = String(stat.countTarget);
      }

      const label = document.createElement("span");
      label.className = "stat-label";
      label.textContent = stat.label[currentLang];

      chip.appendChild(value);
      chip.appendChild(label);
      strip.appendChild(chip);
    });

    if (statObserver) statObserver.disconnect();
    statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.querySelectorAll("[data-count-target]").forEach((el) => {
            if (el.dataset.counted === "true") return;
            el.dataset.counted = "true";
            animateCounter(el, Number(el.dataset.countTarget));
          });
          statObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );
    statObserver.observe(strip);

    return strip;
  }

  function renderGallery() {
    galleryMainEl.innerHTML = "";
    visiblePhotos = [];

    if (currentCategory === "all") {
      galleryMainEl.appendChild(createBentoStrip());
    }

    const categoriesToRender =
      currentCategory === "all"
        ? SITE_DATA.categories
        : SITE_DATA.categories.filter((cat) => cat.id === currentCategory);

    categoriesToRender.forEach((cat) => {
      const catIndex = SITE_DATA.categories.findIndex((c) => c.id === cat.id) + 1;
      const items = getPhotosByCategory(cat.id);

      const section = document.createElement("section");
      section.className = "gallery-section";
      if (cat.id === "dac-sac") {
        section.classList.add("section-room-warm");
      }
      section.id = `section-${cat.id}`;

      const rule = document.createElement("span");
      rule.className = "section-rule";
      rule.setAttribute("aria-hidden", "true");
      section.appendChild(rule);

      const header = document.createElement("div");
      header.className = "section-header";

      const titleGroup = document.createElement("div");
      titleGroup.className = "section-title-group";

      const indexNum = document.createElement("span");
      indexNum.className = "section-index-num";
      indexNum.textContent = pad2(catIndex);
      indexNum.setAttribute("aria-hidden", "true");

      const titleStack = document.createElement("div");
      titleStack.className = "section-title-stack";

      const accentBar = document.createElement("span");
      accentBar.className = "section-accent-bar";
      accentBar.setAttribute("aria-hidden", "true");

      const heading = document.createElement("h2");
      heading.className = "section-title";
      heading.textContent = cat.name[currentLang];

      titleStack.appendChild(heading);
      titleStack.appendChild(accentBar);

      titleGroup.appendChild(indexNum);
      titleGroup.appendChild(titleStack);

      const meta = document.createElement("span");
      meta.className = "section-meta";
      meta.textContent = formatCount(items.length);

      header.appendChild(titleGroup);
      header.appendChild(meta);

      if (cat.id === "thanh-tich" && Array.isArray(cat.stats) && cat.stats.length > 0) {
        const awardsTop = document.createElement("div");
        awardsTop.className = "section-awards-top";
        awardsTop.appendChild(header);
        if (cat.description && cat.description[currentLang]) {
          const desc = document.createElement("p");
          desc.className = "section-desc";
          desc.textContent = cat.description[currentLang];
          awardsTop.appendChild(desc);
        }
        awardsTop.appendChild(createStatStrip(cat.stats));
        section.appendChild(awardsTop);
      } else {
        section.appendChild(header);

        if (cat.description && cat.description[currentLang]) {
          const desc = document.createElement("p");
          desc.className = "section-desc";
          desc.textContent = cat.description[currentLang];
          section.appendChild(desc);
        }

        if (Array.isArray(cat.stats) && cat.stats.length > 0) {
          section.appendChild(createStatStrip(cat.stats));
        }
      }

      if (items.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = t().emptyCategory;
        section.appendChild(empty);
      } else {
        const grid = document.createElement("div");
        grid.className = "photo-masonry";
        if (cat.id === "lich-su") grid.classList.add("layout-timeline");
        if (cat.id === "khuon-vien") grid.classList.add("layout-magazine");
        if (cat.id === "dong-phuc") grid.classList.add("layout-lookbook");
        grid.dataset.count = String(items.length);

        items.forEach((photo, localIndex) => {
          const globalIndex = visiblePhotos.length;
          visiblePhotos.push(photo);
          grid.appendChild(createPhotoCard(photo, globalIndex, localIndex, items.length));
        });

        section.appendChild(grid);
      }

      galleryMainEl.appendChild(section);
    });

    setupSectionObserver();
    setupCardObserver();
  }

  /* ---------- Scroll Progress, Header Parallax & Back-to-Top ---------- */
  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;

      scrollProgressEl.style.transform = `scaleX(${ratio})`;
      if (backToTopProgressEl) {
        backToTopProgressEl.style.strokeDashoffset = (RING_CIRCUMFERENCE * (1 - ratio)).toFixed(2);
      }

      // Strong scroll-linked shrink + corner rounding + fade on 100svh hero screen
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduceMotion && heroWrapEl) {
        const heroHeight = heroWrapEl.offsetHeight || window.innerHeight;
        const p = Math.min(Math.max(y / (heroHeight * 0.85), 0), 1);

        if (heroCardEl) {
          const scale = 1 - p * 0.18; // 1.0 -> 0.82
          const radius = p * 32; // 0px -> 32px
          const cardOpacity = Math.max(0, 1 - Math.pow(p, 1.35));
          heroCardEl.style.transform = `translate3d(0, ${(p * -12).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
          heroCardEl.style.borderRadius = `${radius.toFixed(1)}px`;
          heroCardEl.style.opacity = cardOpacity.toFixed(3);
        }

        if (heroContentEl) {
          const titleOpacity = Math.max(0, 1 - p * 2.2);
          heroContentEl.style.opacity = titleOpacity.toFixed(3);
          heroContentEl.style.transform = `translate3d(0, ${(-p * 36).toFixed(1)}px, 0)`;
        }

        if (heroScrollHintEl) {
          heroScrollHintEl.style.opacity = String(Math.max(0, 1 - p * 3.2).toFixed(3));
        }
      }

      if (fabClusterEl) {
        fabClusterEl.classList.toggle("is-visible", y > 350);
      }

      scrollTicking = false;
    });
  }

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Lightbox Zoom, Pan, Swipe & Download ---------- */
  function clampPan(scale, x, y) {
    if (scale <= 1) return { x: 0, y: 0 };
    const maxX = (lightboxImgEl.clientWidth * (scale - 1)) / 2;
    const maxY = (lightboxImgEl.clientHeight * (scale - 1)) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y))
    };
  }

  function applyZoomTransform(dragging = false) {
    lightboxImgEl.classList.toggle("is-dragging", dragging);
    lightboxImgEl.classList.toggle("is-zoomed", zoomScale > 1);
    const tx = zoomScale > 1 ? panX : swipeOffsetX;
    const ty = zoomScale > 1 ? panY : 0;
    lightboxImgEl.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${zoomScale})`;
    lightboxZoomResetBtn.textContent = `${Math.round(zoomScale * 100)}%`;
  }

  function setZoom(nextScale, focusClientX = null, focusClientY = null) {
    const clamped = Math.max(1, Math.min(4, nextScale));
    if (clamped === 1) {
      zoomScale = 1;
      panX = 0;
      panY = 0;
      applyZoomTransform(false);
      return;
    }

    if (focusClientX !== null && focusClientY !== null) {
      const rect = lightboxImgEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const ratio = clamped / zoomScale;
      panX = panX * ratio - (focusClientX - cx) * (ratio - 1);
      panY = panY * ratio - (focusClientY - cy) * (ratio - 1);
    }

    zoomScale = clamped;
    const bounded = clampPan(zoomScale, panX, panY);
    panX = bounded.x;
    panY = bounded.y;
    applyZoomTransform(false);
  }

  function resetZoom() {
    zoomScale = 1;
    panX = 0;
    panY = 0;
    swipeOffsetX = 0;
    applyZoomTransform(false);
  }

  function downloadCurrentPhoto() {
    if (lightboxIndex < 0 || lightboxIndex >= visiblePhotos.length) return;
    const photo = visiblePhotos[lightboxIndex];
    if (photo.placeholder || !photo.src) return;

    const filename = photo.src.split("/").pop() || "photo.jpg";
    const link = document.createElement("a");
    link.href = photo.src;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function updateLightboxContent() {
    if (lightboxIndex < 0 || lightboxIndex >= visiblePhotos.length) return;
    const photo = visiblePhotos[lightboxIndex];
    resetZoom();

    lightboxCounterEl.textContent = `${pad2(lightboxIndex + 1)} / ${pad2(visiblePhotos.length)}`;
    lightboxTitleEl.textContent = photo.title[currentLang];
    lightboxNoteEl.textContent = photo.note[currentLang];

    if (photo.placeholder) {
      lightboxImgEl.hidden = true;
      lightboxImgEl.removeAttribute("src");
      lightboxPlaceholderEl.hidden = false;
      lightboxPlaceholderKickerEl.textContent = t().placeholderLabel;
      lightboxPlaceholderPathEl.textContent = photo.src;
      lightboxDownloadBtn.disabled = true;
    } else {
      lightboxPlaceholderEl.hidden = true;
      lightboxImgEl.hidden = false;
      lightboxDownloadBtn.disabled = false;
      lightboxImgEl.src = photo.src;
      lightboxImgEl.alt = photo.title[currentLang];
      lightboxImgEl.onerror = () => {
        lightboxImgEl.hidden = true;
        lightboxPlaceholderEl.hidden = false;
        lightboxPlaceholderKickerEl.textContent = t().placeholderLabel;
        lightboxPlaceholderPathEl.textContent = photo.src;
        lightboxDownloadBtn.disabled = true;
      };
    }
  }

  function openLightbox(index) {
    if (!visiblePhotos.length) return;
    lightboxIndex = index;
    updateLightboxContent();
    lightboxEl.classList.add("is-open");
    lightboxEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    lightboxEl.classList.remove("is-open");
    lightboxEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    resetZoom();
    lightboxIndex = -1;
  }

  function stepLightbox(delta) {
    if (!visiblePhotos.length || lightboxIndex < 0) return;
    lightboxIndex = (lightboxIndex + delta + visiblePhotos.length) % visiblePhotos.length;
    updateLightboxContent();

    if (lightboxCardEl) {
      const cls = delta >= 0 ? "is-slide-next" : "is-slide-prev";
      lightboxCardEl.classList.remove("is-slide-next", "is-slide-prev");
      void lightboxCardEl.offsetWidth;
      lightboxCardEl.classList.add(cls);
    }
  }

  /* Mouse double-click zoom */
  lightboxImgEl.addEventListener("dblclick", (e) => {
    e.preventDefault();
    if (zoomScale > 1) {
      resetZoom();
    } else {
      setZoom(2, e.clientX, e.clientY);
    }
  });

  /* Mouse wheel zoom (1x to 4x) */
  lightboxStageEl.addEventListener(
    "wheel",
    (e) => {
      if (!lightboxEl.classList.contains("is-open") || lightboxImgEl.hidden) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      setZoom(zoomScale + delta, e.clientX, e.clientY);
    },
    { passive: false }
  );

  /* Mouse drag pan when zoomed */
  lightboxImgEl.addEventListener("mousedown", (e) => {
    if (zoomScale <= 1) return;
    e.preventDefault();
    isDragging = true;
    dragStartX = e.clientX - panX;
    dragStartY = e.clientY - panY;
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const bounded = clampPan(zoomScale, e.clientX - dragStartX, e.clientY - dragStartY);
    panX = bounded.x;
    panY = bounded.y;
    applyZoomTransform(true);
  });

  window.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    applyZoomTransform(false);
  });

  /* Touch: pinch-to-zoom, double-tap zoom, pan when zoomed, swipe when 1x */
  function touchDistance(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  }

  lightboxStageEl.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 2) {
        pinchStartDist = touchDistance(e.touches[0], e.touches[1]);
        pinchStartScale = zoomScale;
        isDragging = false;
        swipeOffsetX = 0;
        return;
      }

      if (e.touches.length === 1) {
        const touch = e.touches[0];
        const now = Date.now();
        if (now - lastTapTime < 280 && !lightboxImgEl.hidden && e.target === lightboxImgEl) {
          e.preventDefault();
          if (zoomScale > 1) {
            resetZoom();
          } else {
            setZoom(2, touch.clientX, touch.clientY);
          }
          lastTapTime = 0;
          return;
        }
        lastTapTime = now;

        isDragging = true;
        dragStartX = touch.clientX - (zoomScale > 1 ? panX : 0);
        dragStartY = touch.clientY - (zoomScale > 1 ? panY : 0);
      }
    },
    { passive: false }
  );

  lightboxStageEl.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const dist = touchDistance(e.touches[0], e.touches[1]);
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        setZoom((pinchStartScale * dist) / pinchStartDist, midX, midY);
        return;
      }

      if (e.touches.length === 1 && isDragging) {
        const touch = e.touches[0];
        if (zoomScale > 1) {
          e.preventDefault();
          const bounded = clampPan(zoomScale, touch.clientX - dragStartX, touch.clientY - dragStartY);
          panX = bounded.x;
          panY = bounded.y;
          applyZoomTransform(true);
        } else {
          swipeOffsetX = touch.clientX - dragStartX;
          applyZoomTransform(true);
        }
      }
    },
    { passive: false }
  );

  lightboxStageEl.addEventListener(
    "touchend",
    (e) => {
      if (e.touches.length < 2) {
        pinchStartDist = 0;
      }
      if (!isDragging) return;
      isDragging = false;

      if (zoomScale > 1) {
        applyZoomTransform(false);
        return;
      }

      if (Math.abs(swipeOffsetX) > 60) {
        const dir = swipeOffsetX < 0 ? 1 : -1;
        swipeOffsetX = 0;
        stepLightbox(dir);
      } else {
        swipeOffsetX = 0;
        applyZoomTransform(false);
      }
    },
    { passive: true }
  );

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    if (metaThemeColorEl) {
      metaThemeColorEl.setAttribute("content", theme === "dark" ? "#1A1110" : "#FAF7F5");
    }
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-pressed", String(theme === "dark"));
    }
    if (fabThemeBtn) {
      fabThemeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  function toggleTheme(event) {
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduceMotion) {
      applyTheme(nextTheme);
      return;
    }

    const triggerEl = (event && event.currentTarget) || themeToggleBtn;
    const rect = triggerEl.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      applyTheme(nextTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`
          ]
        },
        {
          duration: 1000,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    });
  }

  /* ---------- Language Switch ---------- */
  function setLanguage(lang) {
    if (lang !== "zh" && lang !== "vi") return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    updateHeaderAndMeta();
    requestAnimationFrame(() => moveLangThumb(false));
    langButtons.forEach((btn) => {
      if (btn.dataset.lang === lang) {
        btn.classList.remove("is-flipping");
        void btn.offsetWidth;
        btn.classList.add("is-flipping");
      }
    });
    renderTabs(false);
    renderGallery();
    if (lightboxEl.classList.contains("is-open")) {
      updateLightboxContent();
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => requestAnimationFrame(() => {
        moveLangThumb(false);
        moveTabIndicator(false);
      }));
    }
  }

  /* ---------- Global Event Listeners ---------- */
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", toggleTheme);
  }
  if (fabThemeBtn) {
    fabThemeBtn.addEventListener("click", toggleTheme);
  }
  if (fabLangBtn) {
    fabLangBtn.addEventListener("click", () => {
      setLanguage(currentLang === "zh" ? "vi" : "zh");
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    requestAnimationFrame(() => {
      moveLangThumb(true);
      moveTabIndicator(true);
    });
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(() => {
      moveLangThumb(true);
      moveTabIndicator(true);
    }));
  }

  lightboxEl.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (action === "close") closeLightbox();
    if (action === "prev") stepLightbox(-1);
    if (action === "next") stepLightbox(1);
    if (action === "zoom-in") setZoom(zoomScale + 0.5);
    if (action === "zoom-out") setZoom(zoomScale - 0.5);
    if (action === "zoom-reset") resetZoom();
    if (action === "download") downloadCurrentPhoto();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightboxEl.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
    if (event.key === "+" || event.key === "=") setZoom(zoomScale + 0.5);
    if (event.key === "-" || event.key === "_") setZoom(zoomScale - 0.5);
    if (event.key === "0") resetZoom();
  });

  // Initial render
  applyTheme(currentTheme);
  updateHeaderAndMeta();
  requestAnimationFrame(() => moveLangThumb(true));
  renderTabs(true);
  renderGallery();
  onScroll();
})();
