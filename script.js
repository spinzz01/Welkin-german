(() => {
  "use strict";

  // Welkin German Contact Settings (single source of truth)
  const WHATSAPP_NUMBER = "918800560052";
  const CONTACT_EMAIL = "welkinoverseas@hotmail.com";
  const BRAND_NAME = "Wellkin German";
  // Optional: set official Instagram profile URL & handle to reveal links across Contact, Footer & Mobile Drawer
  const INSTAGRAM_URL = "";
  const INSTAGRAM_HANDLE = "";

  const CATEGORIES = window.WELKIN_CATEGORIES || [];
  const PRODUCTS = window.WELKIN_PRODUCTS || [];
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Flatten all variants into exact S. No. rows
  const ALL_SKUS = PRODUCTS.flatMap((product) =>
    product.variants.map((variant) => ({
      sno: variant.sno,
      spec: variant.spec,
      image: variant.image || product.image,
      productId: product.id,
      productName: product.name,
      category: product.category,
      section: product.section,
      page: product.page,
      summary: product.summary
    }))
  ).sort((a, b) => Number(a.sno) - Number(b.sno));

  // Finish swatches (for visual dots & quick filter chips)
  const FINISH_FILTERS = [
    { key: "all", label: "All Finishes", color: null },
    { key: "rose gold", label: "Rose Gold", color: "#c88d7c" },
    { key: "brush gold", label: "Brush Gold", color: "#c6a24b" },
    { key: "golden glossy", label: "Golden Glossy", color: "#e0b84c" },
    { key: "anodized", label: "Anodized Matt", color: "#b6bec7" },
    { key: "ss brush", label: "SS Brush", color: "#9da6ae" },
    { key: "dark grey", label: "Dark Grey", color: "#434a52" },
    { key: "iron grey", label: "Iron Grey", color: "#585f67" },
    { key: "black", label: "Black", color: "#1d2024" },
    { key: "white", label: "White", color: "#f2f4f7" },
    { key: "wooden", label: "Wooden", color: "#9e734b" },
    { key: "glass", label: "Glass", color: "#cfe3ec" }
  ];

  // Featured flagship profiles for Interactive Profile & Finish Studio
  const STUDIO_PROFILE_IDS = [
    "j-gola",
    "c-gola",
    "g-profile-1-2kg",
    "45mm-glass-profile-no-seal",
    "45mm-bindi-handle-no-seal",
    "top-gola-with-seal",
    "j-profile",
    "22mm-handle-profile",
    "50mm-glass-profile",
    "f-profile-handle"
  ];

  // Signature hero products shown in the horizontal highlights track
  const POPULAR_IDS = [
    "universal-magic-corner",
    "wooden-pantry-dark-grey",
    "glass-tall-unit-rotating",
    "box-drawer-dark-grey-square",
    "glass-slim-box-drawer",
    "soft-close-telescopic-45kg",
    "wooden-undermount-channel",
    "3d-hinge-matte-black",
    "bifold",
    "wardrobe-glass-basket",
    "full-height-handle-glass",
    "j-gola",
    "hydraulic-door-closers"
  ];

  // Safe HTML escaper
  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);

  const getSwatchColor = (spec) => {
    const low = String(spec || "").toLowerCase();
    for (const f of FINISH_FILTERS) {
      if (f.key !== "all" && f.color && low.includes(f.key)) return f.color;
    }
    if (low.includes("glossy")) return "#d9e1e8";
    if (low.includes("chrome")) return "#cfd5dc";
    if (low.includes("satin")) return "#b5bdc4";
    return null;
  };

  const swatchDotHtml = (spec) => {
    const color = getSwatchColor(spec);
    return color ? `<span class="swatch-dot" style="background:${color}" aria-hidden="true"></span>` : "";
  };

  const makeWaUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const makeMailUrl = (subject, body) =>
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const defaultWaMsg =
    `Hello ${BRAND_NAME}, I explored your online catalogue and would like product details and availability.`;
  const pdfWaMsg =
    `Hello ${BRAND_NAME}, please share the official product catalogue PDF on WhatsApp.`;
  const feedbackMsg =
    `Hello ${BRAND_NAME}, I would like to share real photos and feedback from an installation using Wellkin German hardware.`;

  ["mobileWaBtn", "heroSlideWaBtn", "aboutWaBtn", "cardWaLink", "ctaWaBtn", "sidebarWaLink", "footerWaIcon", "fabWaBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = makeWaUrl(defaultWaMsg);
  });
  const catWaPdfBtn = document.getElementById("catWaPdfBtn");
  if (catWaPdfBtn) catWaPdfBtn.href = makeWaUrl(pdfWaMsg);
  const feedbackWaBtn = document.getElementById("feedbackWaBtn");
  if (feedbackWaBtn) feedbackWaBtn.href = makeWaUrl(feedbackMsg);
  const feedbackMailBtn = document.getElementById("feedbackMailBtn");
  if (feedbackMailBtn) feedbackMailBtn.href = makeMailUrl(`${BRAND_NAME} Installation Feedback`, feedbackMsg);

  // Optional Instagram wiring (only visible when INSTAGRAM_URL is provided)
  if (INSTAGRAM_URL) {
    const label = INSTAGRAM_HANDLE ? `Follow ${INSTAGRAM_HANDLE} on Instagram` : "Follow on Instagram";
    const cBar = document.getElementById("contactInstaBar");
    const cLink = document.getElementById("contactInstaLink");
    const cLabel = document.getElementById("contactInstaLabel");
    const fIcon = document.getElementById("footerInstaIcon");
    const mLink = document.getElementById("mobileInstaLink");
    if (cBar && cLink) {
      cLink.href = INSTAGRAM_URL;
      if (cLabel) cLabel.textContent = label;
      cBar.hidden = false;
    }
    if (fIcon) {
      fIcon.href = INSTAGRAM_URL;
      fIcon.hidden = false;
    }
    if (mLink) {
      mLink.href = INSTAGRAM_URL;
      mLink.textContent = INSTAGRAM_HANDLE ? `Instagram (${INSTAGRAM_HANDLE})` : "Instagram";
      mLink.hidden = false;
    }
  }

  // Sync dynamic catalogue counts
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };
  setTxt("trustSkuCount", ALL_SKUS.length);
  ["aboutStatSkus", "bandSkus"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = String(ALL_SKUS.length);
      el.dataset.countTo = String(ALL_SKUS.length);
    }
  });
  ["aboutStatFamilies", "bandFamilies"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = String(PRODUCTS.length);
      el.dataset.countTo = String(PRODUCTS.length);
    }
  });
  setTxt("year", new Date().getFullYear());

  // Category lookup helpers
  const catNameMap = new Map(CATEGORIES.map((c) => [c.id, c.name]));
  const getCategorySkuCount = (catId) =>
    catId === "all" ? ALL_SKUS.length : ALL_SKUS.filter((s) => s.category === catId).length;
  const getSnoRange = (variants) =>
    variants.length === 1
      ? `S. No. ${variants[0].sno}`
      : `S. No. ${variants[0].sno}–${variants[variants.length - 1].sno}`;

  // App state
  let activeCategory = "all";
  let activeFinish = "all";
  let searchQuery = "";
  let sortMode = "sno";
  let activeView = "detail"; // "detail" | "grid" | "table"
  const selectedVariantByProduct = new Map();
  let inquiryList = [];

  try {
    const saved = JSON.parse(localStorage.getItem("welkin_german_inquiry_v2") || "[]");
    if (Array.isArray(saved)) {
      inquiryList = saved.map((item) => ({
        sno: String(item.sno),
        productName: String(item.productName || ""),
        spec: String(item.spec || ""),
        qty: Math.max(1, Number(item.qty) || 1)
      }));
    }
  } catch {
    inquiryList = [];
  }

  const saveList = () => {
    try {
      localStorage.setItem("welkin_german_inquiry_v2", JSON.stringify(inquiryList));
    } catch {
      // ignore storage errors
    }
  };

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  };

  // ---------- Interactive 3D Tilt + Specular Sheen ----------
  const attachTiltAndSheen = (el, maxDeg = 5.5) => {
    if (!el || REDUCED_MOTION || window.matchMedia("(pointer: coarse)").matches) return;
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * maxDeg * 2;
      const rotX = (0.5 - py) * maxDeg * 2;
      el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      el.style.transform = `perspective(920px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  };

  // ---------- Interactive 2.2x Inspection Loupe ----------
  const attachLoupe = (containerEl, imgEl, loupeEl, isEnabledFn) => {
    if (!containerEl || !imgEl || !loupeEl || window.matchMedia("(pointer: coarse)").matches) return;
    const zoom = 2.2;
    const update = (e) => {
      if (isEnabledFn && !isEnabledFn()) {
        loupeEl.classList.remove("is-active");
        return;
      }
      const rect = containerEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        loupeEl.classList.remove("is-active");
        return;
      }
      const src = imgEl.currentSrc || imgEl.src;
      const bgW = rect.width * zoom;
      const bgH = rect.height * zoom;
      const pctX = x / rect.width;
      const pctY = y / rect.height;
      loupeEl.style.left = `${x}px`;
      loupeEl.style.top = `${y}px`;
      loupeEl.style.backgroundImage = `url("${src}")`;
      loupeEl.style.backgroundSize = `${bgW}px ${bgH}px`;
      loupeEl.style.backgroundPosition = `${-(pctX * bgW - loupeEl.offsetWidth / 2)}px ${-(pctY * bgH - loupeEl.offsetHeight / 2)}px`;
      loupeEl.classList.add("is-active");
    };
    containerEl.addEventListener("pointermove", update);
    containerEl.addEventListener("pointerleave", () => {
      loupeEl.classList.remove("is-active");
    });
  };

  // ---------- Sticky Glass Header + Scroll Progress + Hero Parallax ----------
  const siteHeader = document.getElementById("siteHeader");
  const backToTop = document.getElementById("backToTop");
  const progressBar = document.getElementById("scrollProgressBar");
  const heroSection = document.querySelector(".hero");
  let scrollRaf = false;

  const updateScrollEffects = () => {
    scrollRaf = false;
    const y = window.scrollY;
    if (siteHeader) {
      const scrolled = y > 36;
      siteHeader.classList.toggle("is-scrolled", scrolled);
      siteHeader.classList.toggle("is-transparent", !scrolled);
    }
    if (backToTop) {
      backToTop.classList.toggle("is-visible", y > 520);
    }
    if (progressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, y / maxScroll));
      progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    }
    if (heroSection && !REDUCED_MOTION && y < window.innerHeight * 1.15) {
      heroSection.style.setProperty("--hero-parallax", `${(y * 0.22).toFixed(1)}px`);
    }
  };
  const onScroll = () => {
    if (!scrollRaf) {
      scrollRaf = true;
      window.requestAnimationFrame(updateScrollEffects);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  updateScrollEffects();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---------- Hero Carousel ----------
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroBullets = Array.from(document.querySelectorAll(".hero-bullet"));
  let currentSlide = 0;
  let slideTimer = null;

  const goToSlide = (idx) => {
    currentSlide = (idx + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((slide, i) => {
      const active = i === currentSlide;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    heroBullets.forEach((bullet, i) => {
      const active = i === currentSlide;
      bullet.classList.toggle("is-active", active);
      bullet.setAttribute("aria-selected", String(active));
    });
  };

  const startAutoplay = () => {
    stopAutoplay();
    if (REDUCED_MOTION) return;
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6400);
  };
  const stopAutoplay = () => {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  };

  if (heroSlides.length > 1) {
    document.getElementById("heroPrev")?.addEventListener("click", () => {
      goToSlide(currentSlide - 1);
      startAutoplay();
    });
    document.getElementById("heroNext")?.addEventListener("click", () => {
      goToSlide(currentSlide + 1);
      startAutoplay();
    });
    heroBullets.forEach((b) =>
      b.addEventListener("click", () => {
        goToSlide(Number(b.dataset.goSlide));
        startAutoplay();
      })
    );
    heroSection?.addEventListener("mouseenter", stopAutoplay);
    heroSection?.addEventListener("mouseleave", startAutoplay);

    let touchStartX = 0;
    heroSection?.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    heroSection?.addEventListener("touchend", (e) => {
      const delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 52) {
        goToSlide(currentSlide + (delta < 0 ? 1 : -1));
        startAutoplay();
      }
    }, { passive: true });

    startAutoplay();
  }

  // ---------- Interactive Profile & Finish Studio ----------
  const studioTabsEl = document.getElementById("studioTabs");
  const studioStageEl = document.getElementById("studioStage");
  const studioImgEl = document.getElementById("studioImg");
  const studioImgWrapEl = document.getElementById("studioImgWrap");
  const studioLoupeEl = document.getElementById("studioLoupe");
  const studioZoomToggleEl = document.getElementById("studioZoomToggle");
  const studioSwatchesEl = document.getElementById("studioSwatches");
  const studioAddBtn = document.getElementById("studioAddBtn");
  const studioWaBtn = document.getElementById("studioWaBtn");
  const studioQvBtn = document.getElementById("studioQvBtn");

  const studioProfiles = STUDIO_PROFILE_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  let studioZoomEnabled = true;
  let studioProduct = studioProfiles[0] || PRODUCTS.find((p) => p.category === "profiles");
  let studioVarIdx = 0;

  const swapImgSmooth = (img, src, alt) => {
    if (!img) return;
    if (img.getAttribute("src") === src) return;
    img.src = src;
    img.alt = alt;
    img.classList.remove("is-swapping");
    void img.offsetWidth;
    img.classList.add("is-swapping");
  };

  const renderStudio = () => {
    if (!studioProduct) return;
    const activeVar = studioProduct.variants[studioVarIdx] || studioProduct.variants[0];
    const imgSrc = activeVar.image || studioProduct.image;

    if (studioTabsEl) {
      studioTabsEl.innerHTML = studioProfiles
        .map((p) => {
          const shortName = p.name
            .replace(" Profile", "")
            .replace(" (Without Seal)", "")
            .replace(" (With Seal)", "");
          return `
            <button
              class="studio-tab ${p.id === studioProduct.id ? "is-active" : ""}"
              type="button"
              role="tab"
              aria-selected="${p.id === studioProduct.id ? "true" : "false"}"
              data-studio-prod="${esc(p.id)}"
            >${esc(shortName)}</button>
          `;
        })
        .join("");
    }

    swapImgSmooth(studioImgEl, imgSrc, `${studioProduct.name} — ${activeVar.spec}`);
    setTxt("studioSnoPill", `S. No. #${activeVar.sno}`);
    setTxt("studioCategory", catNameMap.get(studioProduct.category) || studioProduct.section);
    setTxt("studioTitle", studioProduct.name);
    setTxt("studioSummary", studioProduct.summary);
    setTxt("studioActiveFinish", activeVar.spec);
    setTxt("studioActivePage", `Page ${studioProduct.page}`);

    const dotEl = document.getElementById("studioActiveDot");
    if (dotEl) {
      dotEl.style.background = getSwatchColor(activeVar.spec) || "#b6bec7";
    }

    if (studioSwatchesEl) {
      studioSwatchesEl.innerHTML = studioProduct.variants
        .map(
          (v, idx) => `
            <button
              class="studio-swatch ${idx === studioVarIdx ? "is-active" : ""}"
              type="button"
              data-studio-var="${idx}"
              aria-pressed="${idx === studioVarIdx ? "true" : "false"}"
            >
              ${swatchDotHtml(v.spec)}
              <span>${esc(v.spec)}</span>
            </button>
          `
        )
        .join("");
    }

    if (studioAddBtn) {
      studioAddBtn.dataset.addSku = activeVar.sno;
    }
    if (studioWaBtn) {
      const msg = `Hello ${BRAND_NAME}, please share details and availability for ${studioProduct.name} — ${activeVar.spec} (S. No. ${activeVar.sno}).`;
      studioWaBtn.href = makeWaUrl(msg);
    }
  };

  if (studioProduct) {
    renderStudio();
    attachTiltAndSheen(studioStageEl, 4.5);
    attachLoupe(studioImgWrapEl, studioImgEl, studioLoupeEl, () => studioZoomEnabled);

    studioZoomToggleEl?.addEventListener("click", (e) => {
      e.stopPropagation();
      studioZoomEnabled = !studioZoomEnabled;
      studioZoomToggleEl.setAttribute("aria-pressed", String(studioZoomEnabled));
      studioZoomToggleEl.textContent = studioZoomEnabled ? "Hover to Zoom 2.2×" : "Zoom Off";
      if (!studioZoomEnabled) studioLoupeEl?.classList.remove("is-active");
    });

    studioImgWrapEl?.addEventListener("click", () => {
      const activeVar = studioProduct.variants[studioVarIdx] || studioProduct.variants[0];
      openQuickView(studioProduct.id, activeVar.sno);
    });

    studioQvBtn?.addEventListener("click", () => {
      const activeVar = studioProduct.variants[studioVarIdx] || studioProduct.variants[0];
      openQuickView(studioProduct.id, activeVar.sno);
    });

    studioTabsEl?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-studio-prod]");
      if (!btn) return;
      const found = studioProfiles.find((p) => p.id === btn.dataset.studioProd);
      if (!found) return;
      studioProduct = found;
      studioVarIdx = 0;
      renderStudio();
    });

    const pickStudioVariant = (idx) => {
      if (!studioProduct.variants[idx] || idx === studioVarIdx) return;
      studioVarIdx = idx;
      renderStudio();
    };
    studioSwatchesEl?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-studio-var]");
      if (btn) pickStudioVariant(Number(btn.dataset.studioVar));
    });
    studioSwatchesEl?.addEventListener("mouseover", (e) => {
      const btn = e.target.closest("[data-studio-var]");
      if (btn && !window.matchMedia("(pointer: coarse)").matches) {
        pickStudioVariant(Number(btn.dataset.studioVar));
      }
    });
  }

  // Attach tilt to feature band editorial photos
  document.querySelectorAll(".interactive-tilt").forEach((el) => attachTiltAndSheen(el, 3.2));

  // ---------- Populate Mega Menu, Mobile Accordion, Range Grid, Contents, Finish Gallery, Footer ----------
  const megaGrid = document.getElementById("megaGrid");
  if (megaGrid) {
    megaGrid.innerHTML =
      CATEGORIES.map((cat) => {
        const sample = PRODUCTS.filter((p) => p.category === cat.id).slice(0, 5);
        return `
          <div class="mega-col">
            <a class="mega-title" href="#catalogue" data-select-cat="${cat.id}">
              ${esc(cat.name)}
              <span>${getCategorySkuCount(cat.id)}</span>
            </a>
            <ul>
              ${sample
                .map((p) => `<li><a href="#catalogue" data-quick-product="${p.id}">${esc(p.name)}</a></li>`)
                .join("")}
            </ul>
          </div>
        `;
      }).join("") +
      `
        <div class="mega-promo">
          <strong>Catalogue</strong>
          <p>${ALL_SKUS.length} listed Wellkin German items &mdash; search by S. No., size, or finish.</p>
          <a class="btn btn-primary btn-sm" href="#catalogue">Open Full Catalogue</a>
        </div>
      `;
  }

  const mobileCatPanel = document.getElementById("mobileCatPanel");
  if (mobileCatPanel) {
    mobileCatPanel.innerHTML = CATEGORIES.map(
      (cat) => `<a href="#catalogue" data-select-cat="${cat.id}"><span>${esc(cat.name)}</span><span>${getCategorySkuCount(cat.id)}</span></a>`
    ).join("");
  }

  const rangeGrid = document.getElementById("rangeGrid");
  if (rangeGrid) {
    rangeGrid.innerHTML =
      CATEGORIES.map(
        (cat) => `
          <button class="range-card" type="button" data-select-cat="${cat.id}">
            <img src="${esc(cat.image)}" alt="${esc(cat.name)}" loading="lazy" />
            <span class="range-count">${getCategorySkuCount(cat.id)} items</span>
            <div class="range-body">
              <h3>${esc(cat.name)}</h3>
              <p>${esc(cat.desc)}</p>
              <span class="range-link">
                Explore
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
            </div>
          </button>
        `
      ).join("") +
      `
        <button class="range-card range-card-cta" type="button" data-select-cat="all" data-open-table="true">
          <div class="range-body">
            <div class="range-cta-icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
            </div>
            <h3>Full Catalogue Index</h3>
            <p>Browse all ${ALL_SKUS.length} listed items from S. No. 1–330 in a searchable index sheet.</p>
            <span class="range-link">
              Open Index
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </div>
        </button>
      `;
  }

  const featureFinishSwatches = document.getElementById("featureFinishSwatches");
  if (featureFinishSwatches) {
    featureFinishSwatches.innerHTML = FINISH_FILTERS.filter((f) => f.key !== "all" && f.color)
      .slice(0, 8)
      .map(
        (f) => `
          <button class="swatch-btn" type="button" data-pick-finish-jump="${esc(f.key)}">
            <span class="swatch-dot" style="background:${f.color}" aria-hidden="true"></span>
            ${esc(f.label)}
          </button>
        `
      )
      .join("");
  }

  // Authentic Material & Finish Gallery (real studio renders, clickable to filter catalogue)
  const finishGalleryEl = document.getElementById("finishGallery");
  if (finishGalleryEl) {
    const gallerySpecs = [
      { key: "anodized", label: "Anodized Matt", color: "#b6bec7", img: "assets/products/finishes/j-gola-anodized-matt.jpg?v=4", note: "J Gola · Satin architectural silver" },
      { key: "rose gold", label: "Rose Gold", color: "#c88d7c", img: "assets/products/finishes/j-gola-rose-gold.jpg?v=4", note: "J Gola · Warm brushed copper-rose" },
      { key: "brush gold", label: "Brush Gold", color: "#c6a24b", img: "assets/products/finishes/c-gola-brush-gold.jpg?v=4", note: "C Gola · Refined champagne brass" },
      { key: "black", label: "Matte Black", color: "#1d2024", img: "assets/products/finishes/g-1-2kg-black.jpg?v=4", note: "G Profile 1.2 KG · Deep stealth anodized" },
      { key: "iron grey", label: "Iron Grey", color: "#585f67", img: "assets/products/finishes/g-1-2kg-iron-grey.jpg?v=4", note: "G Profile 1.2 KG · Graphite metallic" },
      { key: "ss brush", label: "SS Brush", color: "#9da6ae", img: "assets/products/finishes/c-gola-ss-brush.jpg?v=4", note: "C Gola · Linear brushed steel" }
    ];
    finishGalleryEl.innerHTML = gallerySpecs
      .map((item) => {
        const count = ALL_SKUS.filter((s) => `${s.spec} ${s.productName}`.toLowerCase().includes(item.key)).length;
        return `
          <button class="finish-gallery-card" type="button" data-pick-finish-jump="${esc(item.key)}">
            <div class="finish-gallery-img">
              <img src="${esc(item.img)}" alt="${esc(item.label)} architectural finish" loading="lazy" />
            </div>
            <div class="finish-gallery-info">
              <div class="finish-gallery-info-left">
                <span class="swatch-dot swatch-dot-lg" style="background:${item.color}" aria-hidden="true"></span>
                <div>
                  <strong>${esc(item.label)}</strong>
                  <span>${esc(item.note)}</span>
                </div>
              </div>
              <span class="tree-count">${count} SKUs</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  const catalogueContents = document.getElementById("catalogueContents");
  if (catalogueContents) {
    catalogueContents.innerHTML = CATEGORIES.map(
      (cat) => `
        <li>
          <button type="button" data-select-cat="${cat.id}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
            ${esc(cat.name)} (${getCategorySkuCount(cat.id)})
          </button>
        </li>
      `
    ).join("");
  }

  const catTree = document.getElementById("catTree");
  if (catTree) {
    catTree.innerHTML = [
      { id: "all", name: "All Products", count: ALL_SKUS.length },
      ...CATEGORIES.map((c) => ({ id: c.id, name: c.name, count: getCategorySkuCount(c.id) }))
    ]
      .map(
        (row) => `
          <li>
            <button type="button" data-cat-tree="${row.id}" class="${row.id === "all" ? "is-active" : ""}">
              <span>${esc(row.name)}</span>
              <span class="tree-count">${row.count}</span>
            </button>
          </li>
        `
      )
      .join("");
  }

  const finishFilterBar = document.getElementById("finishFilterBar");
  if (finishFilterBar) {
    finishFilterBar.innerHTML = FINISH_FILTERS.map(
      (f) => `
        <button class="finish-chip ${f.key === "all" ? "is-active" : ""}" type="button" data-finish="${esc(f.key)}">
          ${f.color ? `<span class="swatch-dot" style="background:${f.color}" aria-hidden="true"></span>` : ""}
          ${esc(f.label)}
        </button>
      `
    ).join("");
  }

  const footerCatLinks = document.getElementById("footerCatLinks");
  if (footerCatLinks) {
    footerCatLinks.innerHTML = CATEGORIES.map(
      (c) => `<li><a href="#catalogue" data-select-cat="${c.id}">${esc(c.name)}</a></li>`
    ).join("");
  }

  // ---------- Popular Picks Horizontal Track ----------
  const picksTrack = document.getElementById("picksTrack");
  if (picksTrack) {
    const featuredProducts = POPULAR_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    picksTrack.innerHTML = featuredProducts
      .map((p) => {
        const firstSku = p.variants[0];
        return `
          <article class="pick-card">
            <div class="pick-media" data-qv="${p.id}" role="button" tabindex="0" aria-label="View details for ${esc(p.name)}">
              <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />
              <span class="sno-badge">${getSnoRange(p.variants)}</span>
            </div>
            <div class="pick-body">
              <span class="pick-cat">${esc(catNameMap.get(p.category) || p.section)}</span>
              <h3>${esc(p.name)}</h3>
              <div class="pick-meta">${p.variants.length} variant${p.variants.length === 1 ? "" : "s"} &middot; Page ${esc(p.page)}</div>
              <div class="pick-actions">
                <button class="btn btn-outline-primary btn-sm" type="button" data-qv="${p.id}">Details</button>
                <button class="btn btn-primary btn-sm" type="button" data-add-sku="${esc(firstSku.sno)}">+ List</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    document.getElementById("picksPrev")?.addEventListener("click", () => {
      picksTrack.scrollBy({ left: -320, behavior: "smooth" });
    });
    document.getElementById("picksNext")?.addEventListener("click", () => {
      picksTrack.scrollBy({ left: 320, behavior: "smooth" });
    });
  }

  // ---------- Catalogue Filtering & Rendering ----------
  const productListEl = document.getElementById("productList");
  const productGridEl = document.getElementById("productGrid");
  const tableWrapEl = document.getElementById("tableWrap");
  const tableBodyEl = document.getElementById("catalogTableBody");
  const emptyStateEl = document.getElementById("emptyState");
  const resultCountEl = document.getElementById("resultCount");
  const activeResetBtn = document.getElementById("activeResetBtn");

  const listViewBtn = document.getElementById("listViewBtn");
  const cardViewBtn = document.getElementById("cardViewBtn");
  const tableViewBtn = document.getElementById("tableViewBtn");

  const matchesFinish = (specText, nameText, finishKey) => {
    if (finishKey === "all") return true;
    return `${specText} ${nameText}`.toLowerCase().includes(finishKey);
  };

  const renderCatalogue = () => {
    const q = searchQuery.trim().toLowerCase();
    const catFiltered = (cat) => activeCategory === "all" || cat === activeCategory;

    let filteredFamilies = PRODUCTS.filter((p) => {
      if (!catFiltered(p.category)) return false;
      if (activeFinish !== "all" && !p.variants.some((v) => matchesFinish(v.spec, p.name, activeFinish))) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (catNameMap.get(p.category) || "").toLowerCase().includes(q) ||
        p.variants.some(
          (v) => v.spec.toLowerCase().includes(q) || v.sno === q || `s. no. ${v.sno}`.includes(q)
        )
      );
    });

    filteredFamilies = [...filteredFamilies].sort((a, b) => {
      if (sortMode === "name") return a.name.localeCompare(b.name);
      if (sortMode === "category") {
        const cmp = (catNameMap.get(a.category) || "").localeCompare(catNameMap.get(b.category) || "");
        return cmp !== 0 ? cmp : Number(a.variants[0].sno) - Number(b.variants[0].sno);
      }
      return Number(a.variants[0].sno) - Number(b.variants[0].sno);
    });

    let filteredSkus = ALL_SKUS.filter((s) => {
      if (!catFiltered(s.category)) return false;
      if (!matchesFinish(s.spec, s.productName, activeFinish)) return false;
      if (!q) return true;
      return (
        s.productName.toLowerCase().includes(q) ||
        s.spec.toLowerCase().includes(q) ||
        s.sno === q ||
        `s. no. ${s.sno}`.includes(q) ||
        (catNameMap.get(s.category) || "").toLowerCase().includes(q)
      );
    });

    if (sortMode === "name") {
      filteredSkus = [...filteredSkus].sort((a, b) => a.productName.localeCompare(b.productName));
    } else if (sortMode === "category") {
      filteredSkus = [...filteredSkus].sort((a, b) => {
        const cmp = (catNameMap.get(a.category) || "").localeCompare(catNameMap.get(b.category) || "");
        return cmp !== 0 ? cmp : Number(a.sno) - Number(b.sno);
      });
    }

    document.querySelectorAll("[data-cat-tree]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.catTree === activeCategory);
    });
    document.querySelectorAll("[data-finish]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.finish === activeFinish);
    });

    const isFiltered = activeCategory !== "all" || activeFinish !== "all" || q.length > 0;
    if (activeResetBtn) activeResetBtn.hidden = !isFiltered;

    const hasMatches = activeView === "table" ? filteredSkus.length > 0 : filteredFamilies.length > 0;
    emptyStateEl.hidden = hasMatches;

    productListEl.hidden = true;
    productGridEl.hidden = true;
    tableWrapEl.hidden = true;

    if (activeView === "detail") {
      resultCountEl.textContent = `Showing ${filteredFamilies.length} product families (${filteredSkus.length} catalogue items)`;
      productListEl.hidden = !hasMatches;

      productListEl.innerHTML = filteredFamilies
        .map((p) => {
          const selectedIdx = selectedVariantByProduct.get(p.id) || 0;
          const activeVar = p.variants[selectedIdx] || p.variants[0];
          const heroImg = (activeVar && activeVar.image) || p.image;
          const hasMultiImg = p.variants.length > 1 && p.variants.some((v) => v.image && v.image !== p.image);
          const waFamilyMsg = `Hello ${BRAND_NAME}, please share details and availability for ${p.name} — ${activeVar.spec} (S. No. ${activeVar.sno}).`;
          const visibleVariants =
            activeFinish === "all"
              ? p.variants
              : p.variants.filter((v) => matchesFinish(v.spec, p.name, activeFinish));
          const rows = visibleVariants.length > 0 ? visibleVariants : p.variants;

          const inlineSwatchesHtml = hasMultiImg
            ? `<div class="item-media-swatches" role="group" aria-label="Preview finish for ${esc(p.name)}">
                ${p.variants
                  .map((v, idx) => {
                    const col = getSwatchColor(v.spec) || "#b6bec7";
                    return `<button class="inline-swatch-btn ${idx === selectedIdx ? "is-active" : ""}" type="button" data-pick-inline="${esc(p.id)}" data-pick-index="${idx}" title="${esc(v.spec)} (S. No. #${esc(v.sno)})" aria-label="Preview ${esc(v.spec)}"><span style="background:${col}"></span></button>`;
                  })
                  .join("")}
              </div>`
            : "";

          return `
            <article class="product-item" id="prod-${esc(p.id)}">
              <div class="item-media-col">
                <div class="item-media" data-qv="${esc(p.id)}" data-qv-sno="${esc(activeVar.sno)}" role="button" tabindex="0" aria-label="Open details for ${esc(p.name)}">
                  <img src="${esc(heroImg)}" alt="${esc(p.name)} — ${esc(activeVar.spec)}" loading="lazy" />
                  <div class="item-media-sheen" aria-hidden="true"></div>
                  <span class="zoom-hint" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>
                  </span>
                </div>
                ${inlineSwatchesHtml}
                <div class="item-media-caption"><strong>${esc(activeVar.spec)}</strong> &middot; S. No. #${esc(activeVar.sno)}</div>
              </div>

              <div class="item-body">
                <div class="item-tags">
                  <span class="tag-pill">${esc(catNameMap.get(p.category) || p.section)}</span>
                  <span class="tag-pill tag-pill-navy">${getSnoRange(p.variants)}</span>
                  <span class="tag-pill tag-pill-navy">Page ${esc(p.page)}</span>
                </div>
                <h3>${esc(p.name)}</h3>
                <p class="item-desc">${esc(p.summary)}</p>

                <div class="variant-table-wrap">
                  <table class="variant-table">
                    <thead>
                      <tr>
                        <th>S. No.</th>
                        <th>Dimension / Finish</th>
                        <th style="text-align:right">Inquiry</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${rows
                        .map((v) => {
                          const waSku = `Hello ${BRAND_NAME}, please share details and availability for ${p.name} — ${v.spec} (S. No. ${v.sno}).`;
                          const isActive = v.sno === activeVar.sno;
                          return `
                            <tr class="${isActive ? "is-active" : ""}" data-qv="${esc(p.id)}" data-qv-sno="${esc(v.sno)}" title="Click to preview ${esc(p.name)} — ${esc(v.spec)}">
                              <td>#${esc(v.sno)}</td>
                              <td><span class="spec-cell">${swatchDotHtml(v.spec)}${esc(v.spec)}</span></td>
                              <td>
                                <div class="row-mini-actions">
                                  <button class="mini-btn" type="button" data-add-sku="${esc(v.sno)}">+ List</button>
                                  <a class="mini-btn mini-btn-wa" href="${makeWaUrl(waSku)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                                </div>
                              </td>
                            </tr>
                          `;
                        })
                        .join("")}
                    </tbody>
                  </table>
                </div>

                <div class="item-footer-actions">
                  <button class="btn btn-outline-primary btn-sm" type="button" data-qv="${esc(p.id)}" data-qv-sno="${esc(activeVar.sno)}">Full Specs &amp; Zoom</button>
                  <button class="btn btn-primary btn-sm" type="button" data-add-sku="${esc(activeVar.sno)}">+ Add Selected</button>
                  <a class="btn btn-wa btn-sm" href="${makeWaUrl(waFamilyMsg)}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      productListEl.querySelectorAll(".item-media").forEach((m) => attachTiltAndSheen(m, 4.5));
    } else if (activeView === "grid") {
      resultCountEl.textContent = `Showing ${filteredFamilies.length} product families (${filteredSkus.length} catalogue items)`;
      productGridEl.hidden = !hasMatches;

      productGridEl.innerHTML = filteredFamilies
        .map((p) => {
          const selectedIdx = selectedVariantByProduct.get(p.id) || 0;
          const activeVariant = p.variants[selectedIdx] || p.variants[0];
          const waText = `Hello ${BRAND_NAME}, please share details and availability for ${p.name} — ${activeVariant.spec} (S. No. ${activeVariant.sno}).`;
          const cardImg = (activeVariant && activeVariant.image) || p.image;

          return `
            <article class="product-card" id="grid-prod-${esc(p.id)}">
              <div class="card-media" data-qv="${esc(p.id)}" data-qv-sno="${esc(activeVariant.sno)}" role="button" tabindex="0" aria-label="View details for ${esc(p.name)}">
                <img src="${esc(cardImg)}" alt="${esc(p.name)} — ${esc(activeVariant.spec)}" loading="lazy" />
                <div class="item-media-sheen" aria-hidden="true"></div>
                <span class="sno-badge">${getSnoRange(p.variants)}</span>
                <span class="page-badge">P. ${esc(p.page)}</span>
              </div>
              <div class="card-media-caption">${esc(activeVariant.spec)} &middot; S. No. #${esc(activeVariant.sno)}</div>
              <div class="card-body">
                <span class="card-cat">${esc(catNameMap.get(p.category) || p.section)}</span>
                <h3>${esc(p.name)}</h3>
                <p class="card-desc">${esc(p.summary)}</p>
                <div class="variant-chips">
                  ${p.variants
                    .map(
                      (v, idx) => `
                        <button
                          class="variant-chip ${idx === selectedIdx ? "is-selected" : ""}"
                          type="button"
                          data-pick-product="${esc(p.id)}"
                          data-pick-index="${idx}"
                          title="S. No. ${esc(v.sno)}"
                        >${swatchDotHtml(v.spec)}${esc(v.spec)}</button>
                      `
                    )
                    .join("")}
                </div>
                <div class="card-actions">
                  <button class="btn btn-outline-primary" type="button" data-add-sku="${esc(activeVariant.sno)}">+ Add to List</button>
                  <a class="btn btn-wa" href="${makeWaUrl(waText)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      productGridEl.querySelectorAll(".card-media").forEach((m) => attachTiltAndSheen(m, 4.5));
    } else {
      resultCountEl.textContent = `Showing ${filteredSkus.length} catalogue rows (S. No. 1–330)`;
      tableWrapEl.hidden = !hasMatches;

      tableBodyEl.innerHTML = filteredSkus
        .map((s) => {
          const waText = `Hello ${BRAND_NAME}, please share details and availability for ${s.productName} — ${s.spec} (S. No. ${s.sno}).`;
          return `
            <tr data-qv="${esc(s.productId)}" data-qv-sno="${esc(s.sno)}">
              <td class="row-sno">${esc(s.sno)}</td>
              <td><strong>${esc(s.productName)}</strong></td>
              <td>${esc(catNameMap.get(s.category) || s.section)}</td>
              <td><span class="spec-cell">${swatchDotHtml(s.spec)}${esc(s.spec)}</span></td>
              <td>${esc(s.page)}</td>
              <td>
                <div class="row-mini-actions" style="justify-content:flex-start">
                  <button class="mini-btn" type="button" data-add-sku="${esc(s.sno)}">+ List</button>
                  <a class="mini-btn mini-btn-wa" href="${makeWaUrl(waText)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }
  };

  // Smooth in-place variant swap for Detail View cards (no scroll jump!)
  const swapDetailCardVariant = (productId, idx) => {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p || !p.variants[idx]) return;
    selectedVariantByProduct.set(productId, idx);
    const v = p.variants[idx];
    const card = document.getElementById(`prod-${productId}`);
    if (!card) return;
    const imgEl = card.querySelector(".item-media img");
    swapImgSmooth(imgEl, v.image || p.image, `${p.name} — ${v.spec}`);
    const mediaEl = card.querySelector(".item-media");
    if (mediaEl) mediaEl.dataset.qvSno = v.sno;
    const capEl = card.querySelector(".item-media-caption");
    if (capEl) capEl.innerHTML = `<strong>${esc(v.spec)}</strong> &middot; S. No. #${esc(v.sno)}`;
    card.querySelectorAll("[data-pick-inline]").forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.pickIndex) === idx);
    });
    card.querySelectorAll("tbody tr").forEach((r) => {
      r.classList.toggle("is-active", r.dataset.qvSno === v.sno);
    });
    const addSel = card.querySelector(".item-footer-actions [data-add-sku]");
    if (addSel) addSel.dataset.addSku = v.sno;
    const fullBtn = card.querySelector(".item-footer-actions [data-qv]");
    if (fullBtn) fullBtn.dataset.qvSno = v.sno;
    const waBtn = card.querySelector(".item-footer-actions .btn-wa");
    if (waBtn) {
      waBtn.href = makeWaUrl(`Hello ${BRAND_NAME}, please share details and availability for ${p.name} — ${v.spec} (S. No. ${v.sno}).`);
    }
  };

  // View Switcher
  const setView = (view) => {
    activeView = view;
    [
      [listViewBtn, "detail"],
      [cardViewBtn, "grid"],
      [tableViewBtn, "table"]
    ].forEach(([btn, key]) => {
      if (!btn) return;
      const active = key === view;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    renderCatalogue();
  };

  listViewBtn?.addEventListener("click", () => setView("detail"));
  cardViewBtn?.addEventListener("click", () => setView("grid"));
  tableViewBtn?.addEventListener("click", () => setView("table"));

  // Search & Sort Controls
  const searchInput = document.getElementById("searchInput");
  const searchClear = document.getElementById("searchClear");
  const sortSelect = document.getElementById("sortSelect");

  searchInput?.addEventListener("input", () => {
    searchQuery = searchInput.value;
    searchClear.hidden = !searchQuery;
    renderCatalogue();
  });
  searchClear?.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    searchClear.hidden = true;
    renderCatalogue();
    searchInput.focus();
  });
  sortSelect?.addEventListener("change", () => {
    sortMode = sortSelect.value;
    renderCatalogue();
  });

  const resetAllFilters = () => {
    activeCategory = "all";
    activeFinish = "all";
    searchQuery = "";
    if (searchInput) searchInput.value = "";
    if (searchClear) searchClear.hidden = true;
    renderCatalogue();
  };
  document.getElementById("resetFiltersBtn")?.addEventListener("click", resetAllFilters);
  activeResetBtn?.addEventListener("click", resetAllFilters);
  document.getElementById("printCatalogueBtn")?.addEventListener("click", () => window.print());

  // Mobile sidebar category toggle
  const sidebarToggleBtn = document.getElementById("sidebarToggleBtn");
  const sidebarBody = document.getElementById("sidebarBody");
  if (sidebarToggleBtn && sidebarBody) {
    if (window.innerWidth <= 991) sidebarBody.classList.add("is-collapsed");
    sidebarToggleBtn.addEventListener("click", () => {
      const collapsed = sidebarBody.classList.toggle("is-collapsed");
      sidebarToggleBtn.setAttribute("aria-expanded", String(!collapsed));
    });
  }

  // ---------- Quick-View Modal (with Interactive 2.2x Loupe) ----------
  const qvBackdrop = document.getElementById("quickViewBackdrop");
  const qvModal = document.getElementById("quickViewModal");
  const qvContent = document.getElementById("qvContent");
  let lastFocusBeforeModal = null;

  const openQuickView = (productId, selectedSno = null) => {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p || !qvModal || !qvContent) return;
    lastFocusBeforeModal = document.activeElement;
    let qvIdx = selectedVariantByProduct.get(p.id) || 0;
    if (selectedSno) {
      const foundIdx = p.variants.findIndex((v) => v.sno === String(selectedSno));
      if (foundIdx >= 0) {
        qvIdx = foundIdx;
        selectedVariantByProduct.set(p.id, foundIdx);
      }
    }
    const activeVar = p.variants[qvIdx] || p.variants[0];
    const qvImg = (activeVar && activeVar.image) || p.image;
    const waText = `Hello ${BRAND_NAME}, please share complete details and availability for ${p.name} — ${activeVar.spec} (S. No. ${activeVar.sno}).`;

    qvContent.innerHTML = `
      <div class="qv-grid">
        <div class="qv-media-col">
          <div class="qv-media" id="qvMediaBox">
            <img id="qvImg" src="${esc(qvImg)}" alt="${esc(p.name)} — ${esc(activeVar.spec)}" />
            <div class="loupe-lens" id="qvLoupe" aria-hidden="true"></div>
          </div>
          <div class="qv-caption" id="qvCaption">
            <strong>${esc(p.name)}</strong> &mdash; ${esc(activeVar.spec)} &middot; S. No. #${esc(activeVar.sno)} &middot; Hover image to zoom
          </div>
        </div>
        <div class="qv-info">
          <div class="item-tags">
            <span class="tag-pill">${esc(catNameMap.get(p.category) || p.section)}</span>
            <span class="tag-pill tag-pill-navy">${getSnoRange(p.variants)}</span>
            <span class="tag-pill tag-pill-navy">Catalogue Page ${esc(p.page)}</span>
          </div>
          <h2 id="qvTitle">${esc(p.name)}</h2>
          <p>${esc(p.summary)}</p>
          <div class="variant-table-wrap">
            <table class="variant-table">
              <thead>
                <tr>
                  <th>S. No.</th>
                  <th>Dimension / Finish</th>
                  <th style="text-align:right">Add</th>
                </tr>
              </thead>
              <tbody>
                ${p.variants
                  .map(
                    (v, idx) => `
                      <tr data-qv-pick="${idx}" class="${idx === qvIdx ? "is-active" : ""}" title="Show image for ${esc(v.spec)}">
                        <td>#${esc(v.sno)}</td>
                        <td><span class="spec-cell">${swatchDotHtml(v.spec)}${esc(v.spec)}</span></td>
                        <td>
                          <div class="row-mini-actions">
                            <button class="mini-btn" type="button" data-add-sku="${esc(v.sno)}">+ List</button>
                          </div>
                        </td>
                      </tr>
                    `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          <div class="btn-row">
            <a class="btn btn-wa" id="qvWaBtn" href="${makeWaUrl(waText)}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
            <button class="btn btn-outline-primary" type="button" id="qvAddAllBtn">Add All Variants</button>
          </div>
        </div>
      </div>
    `;

    attachLoupe(document.getElementById("qvMediaBox"), document.getElementById("qvImg"), document.getElementById("qvLoupe"));

    qvContent.querySelectorAll("[data-qv-pick]").forEach((row) => {
      row.addEventListener("click", (ev) => {
        if (ev.target.closest("button, a")) return;
        const idx = Number(row.dataset.qvPick);
        const v = p.variants[idx];
        if (!v) return;
        selectedVariantByProduct.set(p.id, idx);
        qvContent.querySelectorAll("[data-qv-pick]").forEach((r) => r.classList.remove("is-active"));
        row.classList.add("is-active");
        swapImgSmooth(document.getElementById("qvImg"), v.image || p.image, `${p.name} — ${v.spec}`);
        const capEl = document.getElementById("qvCaption");
        if (capEl) {
          capEl.innerHTML = `<strong>${esc(p.name)}</strong> &mdash; ${esc(v.spec)} &middot; S. No. #${esc(v.sno)} &middot; Hover image to zoom`;
        }
        const waBtn = document.getElementById("qvWaBtn");
        if (waBtn) {
          waBtn.href = makeWaUrl(`Hello ${BRAND_NAME}, please share complete details and availability for ${p.name} — ${v.spec} (S. No. ${v.sno}).`);
        }
        if (activeView === "detail") swapDetailCardVariant(p.id, idx);
        else if (activeView === "grid") renderCatalogue();
      });
    });

    document.getElementById("qvAddAllBtn")?.addEventListener("click", () => {
      let added = 0;
      p.variants.forEach((v) => {
        if (!inquiryList.some((it) => it.sno === v.sno)) {
          inquiryList.push({ sno: v.sno, productName: p.name, spec: v.spec, qty: 1 });
          added += 1;
        }
      });
      saveList();
      updateListUI();
      showToast(added > 0 ? `Added ${added} variant${added === 1 ? "" : "s"} to list` : "All variants already in list");
    });

    qvBackdrop.hidden = false;
    qvModal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("closeQvBtn")?.focus();
  };

  const closeQuickView = () => {
    if (!qvModal || qvModal.hidden) return;
    qvBackdrop.hidden = true;
    qvModal.hidden = true;
    if (listDrawer.hidden && mobileDrawer.hidden) document.body.style.overflow = "";
    lastFocusBeforeModal?.focus?.();
  };

  document.getElementById("closeQvBtn")?.addEventListener("click", closeQuickView);
  qvBackdrop?.addEventListener("click", closeQuickView);

  // ---------- Inquiry List Drawer ----------
  const listDrawer = document.getElementById("listDrawer");
  const listDrawerBackdrop = document.getElementById("listDrawerBackdrop");
  const drawerItems = document.getElementById("drawerItems");
  const drawerSubtitle = document.getElementById("drawerSubtitle");
  const formAttachedNote = document.getElementById("formAttachedNote");

  const updateListUI = () => {
    const totalCount = inquiryList.length;
    setTxt("listCount", totalCount);
    setTxt("mobileHeaderListCount", totalCount);
    setTxt("mobileListCount", totalCount);

    if (drawerSubtitle) {
      drawerSubtitle.textContent =
        totalCount === 0
          ? "Add items from the catalogue to inquire together."
          : `${totalCount} selected SKU${totalCount === 1 ? "" : "s"} ready to share.`;
    }

    if (formAttachedNote) {
      if (totalCount > 0) {
        formAttachedNote.hidden = false;
        formAttachedNote.textContent = `${totalCount} item${totalCount === 1 ? "" : "s"} from your Inquiry List will be attached automatically.`;
      } else {
        formAttachedNote.hidden = true;
      }
    }

    if (!drawerItems) return;
    if (totalCount === 0) {
      drawerItems.innerHTML = `<div class="drawer-empty">Your inquiry list is empty.<br />Tap <strong>+ List</strong> on any catalogue item to collect specifications together.</div>`;
      return;
    }

    drawerItems.innerHTML = inquiryList
      .map(
        (item) => `
          <div class="drawer-item">
            <div>
              <strong>${esc(item.productName)}</strong>
              <span>S. No. ${esc(item.sno)} &middot; ${esc(item.spec)}</span>
            </div>
            <div class="drawer-item-controls">
              <button class="qty-btn" type="button" data-qty-delta="-1" data-qty-sku="${esc(item.sno)}" aria-label="Decrease quantity">&minus;</button>
              <span class="qty-val">${item.qty}</span>
              <button class="qty-btn" type="button" data-qty-delta="1" data-qty-sku="${esc(item.sno)}" aria-label="Increase quantity">+</button>
              <button class="remove-item-btn" type="button" data-remove-sku="${esc(item.sno)}" aria-label="Remove ${esc(item.productName)}">&times;</button>
            </div>
          </div>
        `
      )
      .join("");
  };

  const openListDrawer = () => {
    closeMobileMenu();
    closeQuickView();
    listDrawer.hidden = false;
    listDrawerBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeListDrawer = () => {
    listDrawer.hidden = true;
    listDrawerBackdrop.hidden = true;
    if (mobileDrawer.hidden && qvModal.hidden) document.body.style.overflow = "";
  };

  ["openListBtn", "mobileHeaderListBtn", "mobileListBtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", openListDrawer);
  });
  document.getElementById("closeListBtn")?.addEventListener("click", closeListDrawer);
  listDrawerBackdrop?.addEventListener("click", closeListDrawer);

  const buildListMessage = () => {
    if (inquiryList.length === 0) return defaultWaMsg;
    const lines = inquiryList.map(
      (item, idx) => `${idx + 1}. S. No. ${item.sno} — ${item.productName} (${item.spec}) × ${item.qty}`
    );
    return [
      `Hello ${BRAND_NAME},`,
      "Please share details and availability for the following catalogue items:",
      "",
      ...lines
    ].join("\n");
  };

  document.getElementById("sendListWaBtn")?.addEventListener("click", () => {
    if (inquiryList.length === 0) {
      showToast("Add at least one item first");
      return;
    }
    window.open(makeWaUrl(buildListMessage()), "_blank", "noopener,noreferrer");
  });

  document.getElementById("sendListEmailBtn")?.addEventListener("click", () => {
    if (inquiryList.length === 0) {
      showToast("Add at least one item first");
      return;
    }
    window.location.href = makeMailUrl(`${BRAND_NAME} Catalogue Inquiry`, buildListMessage());
  });

  document.getElementById("copyListBtn")?.addEventListener("click", async () => {
    if (inquiryList.length === 0) {
      showToast("Add at least one item first");
      return;
    }
    try {
      await navigator.clipboard.writeText(buildListMessage());
      showToast("Inquiry list copied");
    } catch {
      showToast("Copy unavailable in this browser");
    }
  });

  document.getElementById("clearListBtn")?.addEventListener("click", () => {
    inquiryList = [];
    saveList();
    updateListUI();
    showToast("Inquiry list cleared");
  });

  // ---------- Mobile Drawer ----------
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const mobileCatTrigger = document.getElementById("mobileCatTrigger");

  const openMobileMenu = () => {
    mobileDrawer.hidden = false;
    mobileBackdrop.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };
  const closeMobileMenu = () => {
    mobileDrawer.hidden = true;
    mobileBackdrop.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    if (listDrawer.hidden && qvModal.hidden) document.body.style.overflow = "";
  };

  menuToggle?.addEventListener("click", () => {
    if (mobileDrawer.hidden) openMobileMenu();
    else closeMobileMenu();
  });
  document.getElementById("closeMobileBtn")?.addEventListener("click", closeMobileMenu);
  mobileBackdrop?.addEventListener("click", closeMobileMenu);
  mobileCatTrigger?.addEventListener("click", () => {
    const expanded = mobileCatTrigger.getAttribute("aria-expanded") === "true";
    mobileCatTrigger.setAttribute("aria-expanded", String(!expanded));
    mobileCatPanel.hidden = expanded;
  });
  mobileDrawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => closeMobileMenu());
  });

  // ---------- Copy Buttons ----------
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showToast("Email copied to clipboard");
      } catch {
        showToast("Please copy manually");
      }
    });
  });

  // ---------- Delegated Click & Keyboard Handlers ----------
  const jumpToCatalogue = () => {
    document.getElementById("catalogueBrowser")?.scrollIntoView({ behavior: "smooth" });
  };

  document.addEventListener("click", (e) => {
    const inlineSwatch = e.target.closest("[data-pick-inline]");
    if (inlineSwatch) {
      e.stopPropagation();
      swapDetailCardVariant(inlineSwatch.dataset.pickInline, Number(inlineSwatch.dataset.pickIndex));
      return;
    }

    const treeBtn = e.target.closest("[data-cat-tree]");
    if (treeBtn) {
      activeCategory = treeBtn.dataset.catTree;
      renderCatalogue();
      if (window.innerWidth <= 991 && sidebarBody) {
        sidebarBody.classList.add("is-collapsed");
        sidebarToggleBtn?.setAttribute("aria-expanded", "false");
      }
      return;
    }

    const finBtn = e.target.closest("[data-finish]");
    if (finBtn) {
      activeFinish = finBtn.dataset.finish;
      renderCatalogue();
      return;
    }

    const finJump = e.target.closest("[data-pick-finish-jump]");
    if (finJump) {
      activeCategory = "profiles";
      activeFinish = finJump.dataset.pickFinishJump;
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      if (searchClear) searchClear.hidden = true;
      renderCatalogue();
      jumpToCatalogue();
      return;
    }

    const catJump = e.target.closest("[data-select-cat]");
    if (catJump) {
      e.preventDefault();
      closeMobileMenu();
      activeCategory = catJump.dataset.selectCat;
      activeFinish = "all";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      if (searchClear) searchClear.hidden = true;
      if (catJump.dataset.openTable === "true") {
        setView("table");
      } else {
        renderCatalogue();
      }
      jumpToCatalogue();
      return;
    }

    const quickSearch = e.target.closest("[data-quick-search]");
    if (quickSearch) {
      e.preventDefault();
      activeCategory = "all";
      activeFinish = "all";
      searchQuery = quickSearch.dataset.quickSearch;
      if (searchInput) searchInput.value = searchQuery;
      if (searchClear) searchClear.hidden = false;
      setView("detail");
      jumpToCatalogue();
      return;
    }

    const quickProd = e.target.closest("[data-quick-product]");
    if (quickProd) {
      e.preventDefault();
      openQuickView(quickProd.dataset.quickProduct);
      return;
    }

    const qvTrigger = e.target.closest("[data-qv]");
    if (qvTrigger && !(qvTrigger.tagName === "TR" && e.target.closest("a, button"))) {
      openQuickView(qvTrigger.dataset.qv, qvTrigger.dataset.qvSno || null);
      return;
    }

    const pickVar = e.target.closest("[data-pick-product]");
    if (pickVar) {
      selectedVariantByProduct.set(pickVar.dataset.pickProduct, Number(pickVar.dataset.pickIndex));
      renderCatalogue();
      return;
    }

    const addBtn = e.target.closest("[data-add-sku]");
    if (addBtn) {
      const sku = ALL_SKUS.find((s) => s.sno === addBtn.dataset.addSku);
      if (!sku) return;
      const existing = inquiryList.find((it) => it.sno === sku.sno);
      if (existing) {
        existing.qty += 1;
        showToast(`Updated ${sku.productName} qty to ${existing.qty}`);
      } else {
        inquiryList.push({ sno: sku.sno, productName: sku.productName, spec: sku.spec, qty: 1 });
        showToast(`Added ${sku.productName} (${sku.spec})`);
      }
      saveList();
      updateListUI();
      return;
    }

    const qtyBtn = e.target.closest("[data-qty-sku]");
    if (qtyBtn) {
      const item = inquiryList.find((it) => it.sno === qtyBtn.dataset.qtySku);
      if (!item) return;
      item.qty = Math.max(1, item.qty + Number(qtyBtn.dataset.qtyDelta));
      saveList();
      updateListUI();
      return;
    }

    const removeBtn = e.target.closest("[data-remove-sku]");
    if (removeBtn) {
      inquiryList = inquiryList.filter((it) => it.sno !== removeBtn.dataset.removeSku);
      saveList();
      updateListUI();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeQuickView();
      closeListDrawer();
      closeMobileMenu();
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-qv]")) {
      e.preventDefault();
      openQuickView(e.target.dataset.qv, e.target.dataset.qvSno || null);
    }
  });

  // ---------- Contact Inquiry Form ----------
  const inquiryForm = document.getElementById("inquiryForm");
  const formError = document.getElementById("formError");

  const buildFormMessage = () => {
    const name = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const city = document.getElementById("city").value.trim();
    const role = document.getElementById("role").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !phone) {
      formError.textContent = "Please enter your name and phone number.";
      formError.hidden = false;
      return null;
    }
    formError.hidden = true;

    const lines = [
      `Hello ${BRAND_NAME},`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      city ? `City: ${city}` : null,
      `Profile: ${role}`
    ].filter(Boolean);

    if (message) lines.push(`Requirement: ${message}`);

    if (inquiryList.length > 0) {
      lines.push("", "Selected Catalogue Items:");
      inquiryList.forEach((item, idx) => {
        lines.push(`${idx + 1}. S. No. ${item.sno} — ${item.productName} (${item.spec}) × ${item.qty}`);
      });
    }
    return lines.join("\n");
  };

  inquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = buildFormMessage();
    if (msg) window.open(makeWaUrl(msg), "_blank", "noopener,noreferrer");
  });

  document.getElementById("sendEmailBtn")?.addEventListener("click", () => {
    const msg = buildFormMessage();
    if (msg) window.location.href = makeMailUrl(`${BRAND_NAME} Inquiry`, msg);
  });

  // ---------- Animated Stat Counters ----------
  const animateCount = (el) => {
    const target = Number(el.dataset.countTo);
    if (!Number.isFinite(target) || target <= 0 || REDUCED_MOTION) return;
    const duration = 900;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = String(target);
    };
    requestAnimationFrame(tick);
  };

  // ---------- Scroll Reveal Observer ----------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !REDUCED_MOTION) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            entry.target.querySelectorAll("[data-count-to]").forEach((el) => {
              if (!el.dataset.counted) {
                el.dataset.counted = "1";
                animateCount(el);
              }
            });
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Initial render
  renderCatalogue();
  updateListUI();
})();
