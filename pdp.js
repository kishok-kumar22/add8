(() => {
  'use strict';

  const FLAVOUR_META = {
    chocolate: {
      name: 'Chocolate',
      tagline: 'Rich real cocoa blend with moringa, amla, algal DHA & active probiotics — zero chalky aftertaste.',
      short: 'Real cocoa · Clean pack',
      image: 'assets/prod-superfood-choco.svg',
    },
    vanilla: {
      name: 'Vanilla',
      tagline: 'Smooth creamy vanilla bean blended with Indian superfoods, algal DHA & gentle probiotics for picky sippers.',
      short: 'Creamy vanilla · Clean pack',
      image: 'assets/prod-superfood-vanilla.svg',
    },
    strawberry: {
      name: 'Strawberry',
      tagline: 'Real berry goodness with zero artificial colours, balanced with moringa, amla, DHA & tummy-friendly flora.',
      short: 'Real berry · Clean pack',
      image: 'assets/prod-superfood-strawberry.svg',
    },
  };

  const SACHET_META = {
    '3-7': { sachets: 15, label: '15 sachets · 10 g each', ageText: '3–7 yrs' },
    '8-12': { sachets: 30, label: '30 sachets · 15 g each', ageText: '8–12 yrs' },
  };

  const VARIANT_SKUS = {
    'add8-superfood-chocolate-3-7': 'ADD8-CHOC-15',
    'add8-superfood-vanilla-3-7': 'ADD8-VAN-15',
    'add8-superfood-strawberry-3-7': 'ADD8-STR-15',
    'add8-superfood-chocolate-8-12': 'ADD8-CHOC-30',
    'add8-superfood-vanilla-8-12': 'ADD8-VAN-30',
    'add8-superfood-strawberry-8-12': 'ADD8-STR-30',
  };

  let activeFlavour = 'chocolate';
  let activeAge = '3-7';
  let activeQty = 1;
  let activeSlide = 0;

  const store = () => window.ADD8_STORE;
  const formatINR = (n) => (store() ? store().formatINR(n) : `\u20B9${Math.round(n || 0).toLocaleString('en-IN')}`);

  function getActiveProduct() {
    return store() ? store().getProductById(`add8-superfood-${activeFlavour}-${activeAge}`) : null;
  }

  function getSlides(flavour) {
    const meta = FLAVOUR_META[flavour] || FLAVOUR_META.chocolate;
    return [
      { src: meta.image, caption: meta.short, alt: `add8 Superfood Drink Mix — ${meta.name} packshot` },
      { src: 'assets/scoop-blend-overhead.png', caption: 'Silky micro-milled blend', alt: 'Overhead view of add8 superfood cocoa blend' },
      { src: 'assets/ritual-stir.jpg', caption: '30-second daily stir ritual', alt: 'Stirring add8 drink mix smoothly into milk' },
      { src: 'assets/hero-kids-product.webp', caption: 'Made for growing kids 3–12', alt: 'Happy kids enjoying add8 Superfood Drink Mix' },
    ];
  }

  function syncUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set('id', `add8-superfood-${activeFlavour}-${activeAge}`);
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  }

  function renderGallery(animate = false) {
    const stage = document.getElementById('pdp-gallery-stage');
    const mainImg = document.getElementById('pdp-main-img');
    const caption = document.getElementById('pdp-slide-caption');
    const thumb0 = document.getElementById('pdp-thumb-0-img');
    const slides = getSlides(activeFlavour);
    const slide = slides[activeSlide] || slides[0];

    if (stage) stage.dataset.flavour = activeFlavour;
    if (thumb0) thumb0.src = slides[0].src;
    if (caption) caption.textContent = slide.caption;

    document.querySelectorAll('[data-pdp-slide]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(Number(btn.dataset.pdpSlide) === activeSlide));
    });

    if (!mainImg) return;
    if (animate) {
      mainImg.classList.add('is-swapping');
      setTimeout(() => {
        mainImg.src = slide.src;
        mainImg.alt = slide.alt;
        mainImg.classList.remove('is-swapping');
      }, 120);
    } else {
      mainImg.src = slide.src;
      mainImg.alt = slide.alt;
    }
  }

  function renderRelated() {
    const grid = document.getElementById('pdp-related-grid');
    if (!grid || !store()) return;

    const others = ['chocolate', 'vanilla', 'strawberry']
      .filter((f) => f !== activeFlavour)
      .map((f) => store().getProductById(`add8-superfood-${f}-${activeAge}`))
      .filter(Boolean);

    grid.innerHTML = others
      .map(
        (p) => `<article class="rounded-[24px] bg-white border border-brand-line/80 p-4 sm:p-5 flex items-center gap-4">
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="shrink-0 rounded-[20px] bg-brand-cream p-2.5 w-28 sm:w-32 aspect-[4/3] flex items-center justify-center hover:scale-[1.03] transition-transform">
            <img src="${p.image}" alt="${p.flavour} ${p.name}" width="128" height="96" loading="lazy" class="w-full h-full object-contain" />
          </a>
          <div class="min-w-0 flex-1">
            <span class="inline-block rounded-full bg-brand-milk px-2.5 py-0.5 text-[12px] text-brand-blue leading-none">${p.audience}</span>
            <h3 class="mt-1.5 text-[19px] text-brand-blue leading-tight truncate">
              <a href="product.html?id=${encodeURIComponent(p.id)}" class="hover:text-brand-green transition-colors">${p.flavour} ${p.name}</a>
            </h3>
            <p class="mt-0.5 text-[14px] text-brand-muted truncate">${p.subtitle}</p>
            <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <span class="text-[19px] text-brand-blue tabular-nums">${formatINR(p.price)} <s class="text-[14px] text-brand-muted">${formatINR(p.mrp)}</s></span>
              <button type="button" data-related-add="${p.id}" class="rounded-full bg-brand-green hover:bg-brand-blue text-brand-blue hover:text-brand-custard px-4 py-1.5 text-[15px] transition press cursor-pointer">
                Add to cart
              </button>
            </div>
          </div>
        </article>`
      )
      .join('');

    grid.querySelectorAll('[data-related-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.textContent = 'Added \u2713';
        store().addToCart(btn.dataset.relatedAdd, 1, true, null, btn, 280);
        clearTimeout(btn._resetTimer);
        btn._resetTimer = setTimeout(() => {
          btn.textContent = 'Add to cart';
        }, 1400);
      });
    });
  }

  function renderVariant(animateGallery = false) {
    const product = getActiveProduct();
    if (!product) return;
    const meta = FLAVOUR_META[activeFlavour] || FLAVOUR_META.chocolate;
    const pack = SACHET_META[activeAge] || SACHET_META['3-7'];
    const totalPrice = product.price * activeQty;

    document.title = `${meta.name} ${product.name} (${pack.ageText}) — add8`;

    const textMap = {
      'pdp-breadcrumb-current': `${product.name} — ${meta.name} (${pack.ageText})`,
      'pdp-audience-pill': product.audience,
      'pdp-flavour-line': meta.tagline,
      'pdp-selected-flavour-label': meta.name,
      'pdp-price': formatINR(product.price),
      'pdp-mrp': formatINR(product.mrp),
      'pdp-discount-pill': `Save ${product.discount || '12% off'}`.replace(' off', ''),
      'pdp-pack-meta': pack.label,
      'pdp-sku': VARIANT_SKUS[product.id] || product.id.toUpperCase(),
      'pdp-sticky-label': `${meta.name} · ${pack.ageText} (${pack.sachets} sachets)`,
      'pdp-sticky-price': formatINR(totalPrice),
    };
    Object.entries(textMap).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    });

    const badge = document.getElementById('pdp-most-loved-badge');
    if (badge) badge.classList.toggle('hidden', activeFlavour !== 'chocolate');

    document.querySelectorAll('[data-pdp-age]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.pdpAge === activeAge));
    });
    document.querySelectorAll('[data-pdp-flavour]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.pdpFlavour === activeFlavour));
    });

    const variantIdInput = document.getElementById('pdp-variant-id');
    if (variantIdInput) variantIdInput.value = product.id;

    const qtyInput = document.getElementById('pdp-qty-input');
    const qtyMinus = document.getElementById('pdp-qty-minus');
    const addBtn = document.getElementById('pdp-add-to-cart-btn');
    if (qtyInput) qtyInput.value = String(activeQty);
    if (qtyMinus) qtyMinus.disabled = activeQty <= 1;
    if (addBtn && !addBtn.dataset.adding) {
      addBtn.textContent = `Add to cart · ${formatINR(totalPrice)}`;
    }

    renderGallery(animateGallery);
    renderRelated();
    syncUrl();
  }

  function handleAddToCart(triggerBtn) {
    const product = getActiveProduct();
    if (!product || !store()) return;

    const prevText = triggerBtn.textContent;
    triggerBtn.dataset.adding = 'true';
    triggerBtn.textContent = 'Added to cart \u2713';
    store().addToCart(product.id, activeQty, true, null, triggerBtn, 280);

    clearTimeout(triggerBtn._resetTimer);
    triggerBtn._resetTimer = setTimeout(() => {
      delete triggerBtn.dataset.adding;
      if (triggerBtn.id === 'pdp-add-to-cart-btn') {
        const current = getActiveProduct();
        triggerBtn.textContent = current ? `Add to cart · ${formatINR(current.price * activeQty)}` : prevText;
      } else {
        triggerBtn.textContent = 'Add to cart';
      }
    }, 1100);
  }

  function initPdp() {
    if (!store()) return;

    const params = new URLSearchParams(window.location.search);
    const requestedId = (params.get('id') || '').toLowerCase();
    if (requestedId.includes('vanilla')) activeFlavour = 'vanilla';
    else if (requestedId.includes('strawberry')) activeFlavour = 'strawberry';
    else activeFlavour = 'chocolate';
    activeAge = requestedId.includes('8-12') ? '8-12' : '3-7';

    document.querySelectorAll('[data-pdp-age]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAge = btn.dataset.pdpAge === '8-12' ? '8-12' : '3-7';
        renderVariant(false);
      });
    });

    document.querySelectorAll('[data-pdp-flavour]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFlavour = btn.dataset.pdpFlavour;
        activeSlide = 0;
        renderVariant(true);
      });
    });

    document.getElementById('pdp-qty-minus')?.addEventListener('click', () => {
      if (activeQty > 1) {
        activeQty -= 1;
        renderVariant(false);
      }
    });
    document.getElementById('pdp-qty-plus')?.addEventListener('click', () => {
      if (activeQty < 10) {
        activeQty += 1;
        renderVariant(false);
      }
    });

    document.querySelectorAll('[data-pdp-slide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSlide = Number(btn.dataset.pdpSlide) || 0;
        renderGallery(true);
      });
    });
    document.getElementById('pdp-gallery-prev')?.addEventListener('click', () => {
      activeSlide = (activeSlide + 3) % 4;
      renderGallery(true);
    });
    document.getElementById('pdp-gallery-next')?.addEventListener('click', () => {
      activeSlide = (activeSlide + 1) % 4;
      renderGallery(true);
    });

    // Optional nutrition modal trigger in Superfood Pillars header
    document.querySelectorAll('[data-open-nutrition]').forEach((btn) => {
      btn.addEventListener('click', () => store().openNutritionModal());
    });

    // Shopify-native Product Form Submit & Mobile Sticky CTA
    const productForm = document.getElementById('pdp-product-form');
    const addBtn = document.getElementById('pdp-add-to-cart-btn');
    productForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const product = getActiveProduct();
      if (!product) return;
      if (window.ADD8_SHOPIFY_BRIDGE && window.ADD8_SHOPIFY_BRIDGE.isShopifyRuntime()) {
        try {
          await window.ADD8_SHOPIFY_BRIDGE.addItems([{ productId: product.id, qty: activeQty }]);
          return;
        } catch {
          // fallback to client cart handler if Shopify bridge fails
        }
      }
      if (addBtn) handleAddToCart(addBtn);
    });
    document.getElementById('pdp-sticky-add-btn')?.addEventListener('click', (e) => {
      handleAddToCart(e.currentTarget);
    });

    // Mobile sticky bottom buy bar visibility
    const stickyBar = document.getElementById('pdp-sticky-bar');
    if (addBtn && stickyBar && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        ([entry]) => {
          const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          stickyBar.classList.toggle('is-visible', show);
          stickyBar.setAttribute('aria-hidden', String(!show));
        },
        { threshold: 0.1 }
      );
      obs.observe(addBtn);
    }

    window.addEventListener('add8:products-ready', () => renderVariant(false));
    renderVariant(false);
    initReviewEmptyState();
  }

  function initReviewEmptyState() {
    const toggleBtn = document.getElementById('pdp-write-review-btn');
    const formWrap = document.getElementById('pdp-review-form-wrap');
    const form = document.getElementById('pdp-review-form');
    const cancelBtn = document.getElementById('pdp-review-cancel-btn');
    const thanksEl = document.getElementById('pdp-review-thanks');
    const errorEl = document.getElementById('pdp-review-error');
    const flavourSelect = document.getElementById('pdp-review-flavour');
    const ratingInput = document.getElementById('pdp-rating-value');
    const ratingLabel = document.getElementById('pdp-rating-label');
    const starBtns = Array.from(document.querySelectorAll('[data-star-rating]'));

    if (!formWrap || !form) return;

    function setRating(val) {
      const rating = Math.min(5, Math.max(1, Number(val) || 5));
      if (ratingInput) ratingInput.value = String(rating);
      if (ratingLabel) ratingLabel.textContent = `${rating} out of 5 star${rating === 1 ? '' : 's'}`;
      starBtns.forEach((btn) => {
        btn.classList.toggle('is-active', Number(btn.dataset.starRating) <= rating);
      });
    }

    function openForm(scroll = true) {
      if (flavourSelect) flavourSelect.value = activeFlavour;
      if (thanksEl) thanksEl.hidden = true;
      if (errorEl) errorEl.hidden = true;
      formWrap.hidden = false;
      toggleBtn?.setAttribute('aria-expanded', 'true');
      if (scroll) formWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function closeForm() {
      formWrap.hidden = true;
      if (errorEl) errorEl.hidden = true;
      toggleBtn?.setAttribute('aria-expanded', 'false');
    }

    toggleBtn?.addEventListener('click', () => {
      if (formWrap.hidden) openForm(true);
      else closeForm();
    });
    document.querySelectorAll('[data-open-review-form]').forEach((btn) => {
      btn.addEventListener('click', () => openForm(true));
    });
    cancelBtn?.addEventListener('click', closeForm);
    starBtns.forEach((btn) => {
      btn.addEventListener('click', () => setRating(btn.dataset.starRating));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('pdp-review-name')?.value.trim() || '';
      const title = document.getElementById('pdp-review-title')?.value.trim() || '';
      const body = document.getElementById('pdp-review-body')?.value.trim() || '';
      if (!name || !title || !body) {
        if (errorEl) {
          errorEl.textContent = 'Please fill in your name, review title, and review message.';
          errorEl.hidden = false;
        }
        return;
      }
      form.reset();
      setRating(5);
      closeForm();
      if (thanksEl) thanksEl.hidden = false;
      store()?.showToast('Thank you! Your review has been received for verification.');
    });
  }

  document.addEventListener('DOMContentLoaded', initPdp);
})();
