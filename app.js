// --- Feature Flags ---
// Flip `categories` or `placeOrder` to `true` when ready to enable them.
const ADD8_FEATURES = {
  categories: false,
  placeOrder: false,
  ...(window.ADD8_FEATURES || {}),
};
window.ADD8_FEATURES = ADD8_FEATURES;

document.addEventListener('DOMContentLoaded', () => {
  function applyCategoryFeatureFlag() {
    const enabled = Boolean(ADD8_FEATURES.categories);
    document.documentElement.dataset.categoriesEnabled = String(enabled);
    document.querySelectorAll('[data-feature="categories"]').forEach((el) => {
      el.hidden = !enabled;
      if (enabled) {
        el.removeAttribute('aria-hidden');
      } else {
        el.setAttribute('aria-hidden', 'true');
      }
    });
  }
  applyCategoryFeatureFlag();

  // --- Data ---
  const essentialsData = {
    dha: {
      title: 'Algal DHA',
      badge: 'Brain Development',
      desc: 'Plant-based Omega-3 from algae that gently nourishes focus, memory, and healthy brain development.',
      iconBg: 'bg-[#DFDEEF]',
    },
    folic: {
      title: 'Folic Acid',
      badge: 'Health & Growth',
      desc: 'Supports healthy cell renewal, energy metabolism, and steady physical growth during active childhood years.',
      iconBg: 'bg-[#E8F6E3]',
    },
    prebiotics: {
      title: 'Prebiotics',
      badge: 'Gut Health',
      desc: 'Natural dietary fibers that feed friendly gut bacteria and support smooth daily nutrient absorption.',
      iconBg: 'bg-[#EDE2B8]/70',
    },
    moringa: {
      title: 'Moringa',
      badge: 'Immunity',
      desc: 'Traditional Indian superfood leaf rich in plant antioxidants and natural iron to support daily immunity.',
      iconBg: 'bg-[#E8F6E3]',
    },
    probiotics: {
      title: 'Probiotics',
      badge: 'Digestive Health',
      desc: 'Kid-friendly active cultures that help keep delicate tummies balanced, comfortable, and happy every day.',
      iconBg: 'bg-[#DFDEEF]',
    },
    vitamins: {
      title: 'Vitamins',
      badge: 'Overall Health',
      desc: 'Thoughtfully balanced A, B-complex, C, and D vitamins to bridge everyday nutrition gaps for picky eaters.',
      iconBg: 'bg-[#FDF49B]/70',
    },
    minerals: {
      title: 'Minerals',
      badge: 'Strong Bones',
      desc: 'Bioavailable calcium, zinc, and magnesium to help build strong bones, teeth, and active muscles.',
      iconBg: 'bg-[#E2F3F4]',
    },
  };

  const fallbackProducts = [
    { id: 'add8-superfood-choco-30', name: 'Superfood Drink Mix', subtitle: 'Double Chocolate • 450 g (30 Sachets)', audience: 'Kids • 4–12 Yrs', avatar: 'boy', price: 1299, mrp: 1499, discount: '13% off', category: 'superfood-mix', group: 'drinks', image: 'assets/prod-superfood-choco.svg' },
    { id: 'add8-junior-trial-15', name: 'Junior Superfood Starter', subtitle: 'Rich Chocolate • 225 g (15 Sachets)', audience: 'Junior • 2–6 Yrs', avatar: 'toddler', price: 749, mrp: 849, discount: '12% off', category: 'junior-packs', group: 'drinks', image: 'assets/prod-junior-starter.svg' },
    { id: 'add8-growth-protein', name: 'Growth+ Supermilk Mix', subtitle: 'Belgian Cocoa • 400 g', audience: 'Kids • 7–14 Yrs', avatar: 'girl', price: 899, mrp: 999, discount: '10% off', category: 'growth-protein', group: 'growth', image: 'assets/prod-growth-protein.svg' },
    { id: 'add8-kids-gummies', name: 'Daily Immunity Gummies', subtitle: 'Mixed Berry • 60 Gummies', audience: 'Kids • 3–12 Yrs', avatar: 'girl', price: 549, mrp: 649, discount: '15% off', category: 'kids-gummies', group: 'snacks', image: 'assets/prod-kids-gummies.svg' },
    { id: 'add8-choco-spread', name: 'Superfood Choco Spread', subtitle: 'Hazelnut Cocoa • 300 g', audience: 'Family • 2+ Yrs', avatar: 'boy', price: 449, mrp: 525, discount: '14% off', category: 'choco-spread', group: 'snacks', image: 'assets/prod-choco-spread.svg' },
    { id: 'add8-active-kids', name: 'Active Kids Energy Mix', subtitle: 'Choco Malt • 400 g', audience: 'Active • 8–14 Yrs', avatar: 'boy', price: 849, mrp: 949, discount: '11% off', category: 'active-kids', group: 'growth', image: 'assets/prod-active-kids.svg' },
    { id: 'add8-hydration', name: 'Sparkling Hydration Mix', subtitle: 'Tangy Orange • 10 Sachets', audience: 'Playtime • 4–14 Yrs', avatar: 'girl', price: 399, mrp: 460, discount: '13% off', category: 'hydration', group: 'wellness', image: 'assets/prod-hydration.svg' },
    { id: 'add8-moms-care', name: 'Moms Daily Care Mix', subtitle: 'Saffron Vanilla • 400 g', audience: 'Moms • Daily Care', avatar: 'mom', price: 949, mrp: 1099, discount: '14% off', category: 'moms-care', group: 'wellness', image: 'assets/prod-moms-care.svg' },
  ];

  let catalogProducts = [...fallbackProducts];

  const packs = {
    15: {
      id: 'add8-junior-trial-15',
      packKey: '15',
      name: 'Junior Superfood Starter',
      subtitle: 'Rich Chocolate • 225 g (15 Sachets)',
      price: 749,
      mrp: 849,
      img: 'assets/prod-junior-starter.svg',
    },
    30: {
      id: 'add8-superfood-choco-30',
      packKey: '30',
      name: 'Superfood Drink Mix',
      subtitle: 'Double Chocolate • 450 g (30 Sachets)',
      price: 1299,
      mrp: 1499,
      img: 'assets/prod-superfood-choco.svg',
    },
  };

  const FREE_SHIPPING_THRESHOLD = 999;
  const BUNDLE_DISCOUNT_THRESHOLD = 1799;
  const BUNDLE_DISCOUNT_RATE = 0.05;
  const STANDARD_SHIPPING_FEE = 49;
  const EXPRESS_SHIPPING_FEE = 79;
  const COD_HANDLING_FEE = 29;

  const COUPONS = {
    ADD8FIRST: {
      code: 'ADD8FIRST',
      type: 'percent',
      value: 10,
      maxDiscount: 250,
      minOrder: 699,
      label: 'First Order Offer',
      desc: '10% off orders ₹699+ (up to ₹250)',
    },
    SUPER150: {
      code: 'SUPER150',
      type: 'flat',
      value: 150,
      minOrder: 1199,
      label: 'Superfood Saver',
      desc: 'Flat ₹150 off orders ₹1,199+',
    },
    GROW20: {
      code: 'GROW20',
      type: 'percent',
      value: 20,
      maxDiscount: 500,
      minOrder: 1999,
      label: 'Family Pack Deal',
      desc: '20% off orders ₹1,999+ (up to ₹500)',
    },
  };

  // --- State ---
  let cart = [];
  let selectedPack = '30';
  let shopQty = 1;
  let toastTimer = null;
  let appliedCouponCode = null;
  let deliveryMethod = 'standard';
  let paymentMethod = 'upi';
  let couponFeedback = { text: '', isError: false };

  // --- Elements ---
  const navPillBar = document.getElementById('nav-pill-bar');
  const backdrop = document.getElementById('overlay-backdrop');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const shopSheet = document.getElementById('shop-sheet');
  const cartDrawer = document.getElementById('cart-drawer');
  const storyModal = document.getElementById('story-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const checkoutModal = document.getElementById('checkout-modal');

  const desktopShopWrapper = document.getElementById('desktop-shop-wrapper');
  const desktopShopBtn = document.getElementById('desktop-shop-btn');
  const desktopShopMenu = document.getElementById('desktop-shop-menu');
  const desktopShopChevron = document.getElementById('desktop-shop-chevron');

  const searchToggleBtn = document.getElementById('search-toggle-btn');
  const searchPanel = document.getElementById('search-panel');
  const searchInput = document.getElementById('search-input');

  const cartBadge = document.getElementById('cart-badge');
  const cartCountPill = document.getElementById('cart-count-pill');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const shippingNote = document.getElementById('shipping-note');
  const cartProgressFill = document.getElementById('cart-progress-fill');
  const cartMilestoneShip = document.getElementById('cart-milestone-ship');
  const cartMilestoneBundle = document.getElementById('cart-milestone-bundle');
  const cartUpsellTrack = document.getElementById('cart-upsell-track');
  const cartUpsellSection = document.getElementById('cart-upsell-section');
  const cartAppliedCouponBanner = document.getElementById('cart-applied-coupon-banner');
  const cartAppliedCodeEl = document.getElementById('cart-applied-code');
  const cartAppliedSavingsText = document.getElementById('cart-applied-savings-text');
  const cartRemoveCouponBtn = document.getElementById('cart-remove-coupon-btn');
  const cartCouponInput = document.getElementById('cart-coupon-input');
  const cartCouponApplyBtn = document.getElementById('cart-coupon-apply-btn');
  const cartCouponFeedback = document.getElementById('cart-coupon-feedback');
  const cartCouponList = document.getElementById('cart-coupon-list');
  const cartMrpEl = document.getElementById('cart-mrp');
  const cartProductDiscountEl = document.getElementById('cart-product-discount');
  const cartBundleRow = document.getElementById('cart-bundle-row');
  const cartBundleDiscountEl = document.getElementById('cart-bundle-discount');
  const cartCouponRow = document.getElementById('cart-coupon-row');
  const cartSummaryCouponCode = document.getElementById('cart-summary-coupon-code');
  const cartCouponDiscountEl = document.getElementById('cart-coupon-discount');
  const cartDeliveryFeeEl = document.getElementById('cart-delivery-fee');
  const cartSavingsPill = document.getElementById('cart-savings-pill');
  const cartFooterSummary = document.getElementById('cart-footer-summary');
  const checkoutBtn = document.getElementById('checkout-btn');

  const shopQtyVal = document.getElementById('shop-qty-val');
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  const toastEl = document.getElementById('toast');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  // --- Helpers ---
  function bumpCartBadge() {
    if (!cartBadge) return;
    cartBadge.classList.remove('badge-bump');
    void cartBadge.offsetWidth;
    cartBadge.classList.add('badge-bump');
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  function closeDesktopDropdown() {
    if (!desktopShopMenu) return;
    desktopShopMenu.classList.remove('is-open');
    desktopShopBtn?.setAttribute('aria-expanded', 'false');
    desktopShopChevron?.classList.remove('rotate-180');
  }

  function openDesktopDropdown(focusFirst = false) {
    if (!desktopShopMenu) return;
    desktopShopMenu.classList.add('is-open');
    desktopShopBtn?.setAttribute('aria-expanded', 'true');
    desktopShopChevron?.classList.add('rotate-180');
    if (focusFirst) {
      desktopShopMenu.querySelector('[role="menuitem"]')?.focus();
    }
  }

  function closeAllOverlays() {
    closeDesktopDropdown();
    backdrop.classList.remove('is-open');
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    shopSheet.classList.remove('is-open');
    shopSheet.setAttribute('aria-hidden', 'true');
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    storyModal.classList.remove('is-open');
    storyModal.setAttribute('aria-hidden', 'true');
    checkoutModal?.classList.remove('is-open');
    checkoutModal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openOverlay(el) {
    closeAllOverlays();
    backdrop.classList.add('is-open');
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  // --- Desktop Shop Dropdown (Click + Keyboard) ---
  if (desktopShopBtn && desktopShopMenu) {
    desktopShopBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = desktopShopMenu.classList.contains('is-open');
      if (isOpen) closeDesktopDropdown();
      else openDesktopDropdown(false);
    });

    desktopShopBtn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        openDesktopDropdown(true);
      } else if (e.key === 'Escape') {
        closeDesktopDropdown();
        desktopShopBtn.focus();
      }
    });

    desktopShopMenu.addEventListener('keydown', (e) => {
      const items = Array.from(desktopShopMenu.querySelectorAll('[role="menuitem"]'));
      const idx = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items[(idx + 1) % items.length]?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        items[(idx - 1 + items.length) % items.length]?.focus();
      } else if (e.key === 'Escape') {
        closeDesktopDropdown();
        desktopShopBtn.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (desktopShopWrapper && !desktopShopWrapper.contains(e.target)) {
        closeDesktopDropdown();
      }
    });
  }

  // --- Profile Button ---
  document.getElementById('profile-btn')?.addEventListener('click', () => {
    showToast('Parent Portal & Subscriptions coming soon!');
  });

  // --- Search Panel ---
  if (searchToggleBtn && searchPanel) {
    searchToggleBtn.addEventListener('click', () => {
      const isOpen = searchPanel.classList.toggle('is-open');
      searchToggleBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen && searchInput) {
        setTimeout(() => searchInput.focus(), 180);
      }
    });
  }

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.getAttribute('data-jump'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (searchPanel) {
        searchPanel.classList.remove('is-open');
        searchToggleBtn?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const q = searchInput.value.trim().toLowerCase();
      if (!q) return;
      const routes = [
        { keys: ['product', 'products', 'buy', 'price', 'choco', 'chocolate', 'starter'], target: '#products' },
        { keys: ['category', 'categories', 'gummies', 'spread', 'protein', 'hydration', 'moms', 'active', 'junior'], target: ADD8_FEATURES.categories ? '#categories' : '#products' },
        { keys: ['essential', 'dha', 'folic', 'prebiotic', 'probiotic', 'vitamin', 'mineral', '7'], target: '#essentials' },
        { keys: ['ingredient', 'moringa', 'amla', 'omega'], target: '#ingredients' },
        { keys: ['sugar', 'preservative', 'why', 'immunity', 'energy', 'growth'], target: '#why-add8' },
        { keys: ['monisha', 'founder', 'story'], target: '#our-story' },
        { keys: ['scoop', 'stir', 'how', 'ritual', 'milk'], target: '#how-it-works' },
        { keys: ['faq', 'contact', 'support'], target: '#faqs' },
      ];
      const match = routes.find((r) => r.keys.some((k) => q.includes(k)));
      if (match) {
        document.querySelector(match.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        searchPanel.classList.remove('is-open');
        searchToggleBtn?.setAttribute('aria-expanded', 'false');
      } else {
        showToast('Try "7 essentials", "moringa", or "Dr. Monisha"');
      }
    });
  }

  // --- Mobile Navigation Drawer ---
  document.getElementById('menu-open-btn')?.addEventListener('click', () => openOverlay(mobileDrawer));
  document.getElementById('menu-close-btn')?.addEventListener('click', closeAllOverlays);

  document.querySelectorAll('[data-drawer-link]').forEach((link) => {
    link.addEventListener('click', () => {
      closeAllOverlays();
    });
  });

  const drawerShopToggle = document.getElementById('drawer-shop-toggle');
  const drawerShopSub = document.getElementById('drawer-shop-sub');
  const drawerShopChevron = document.getElementById('drawer-shop-chevron');
  if (drawerShopToggle && drawerShopSub) {
    drawerShopToggle.addEventListener('click', () => {
      const hidden = drawerShopSub.classList.toggle('hidden');
      drawerShopToggle.setAttribute('aria-expanded', String(!hidden));
      drawerShopChevron?.classList.toggle('rotate-180', !hidden);
    });
  }

  // --- Interactive 7 Essentials (Left -> Curve -> Right Rainbow Arc + Synced Pills) ---
  const essentialsSection = document.getElementById('essentials');
  const essentialDetail = document.getElementById('essential-detail');
  const essentialTitle = document.getElementById('essential-title');
  const essentialBadge = document.getElementById('essential-badge');
  const essentialDesc = document.getElementById('essential-desc');
  const essentialIconWrap = document.getElementById('essential-icon-wrap');
  const arcProgressPath = document.getElementById('essentials-arc-progress');
  const arcComet = document.getElementById('essentials-arc-comet');
  const essentialsTourBtn = document.getElementById('essentials-tour-btn');
  const essentialsDome = document.querySelector('#essentials .essentials-dome');

  const essentialsArcOrder = ['vitamins', 'moringa', 'folic', 'dha', 'prebiotics', 'probiotics', 'minerals'];
  const essentialsArcFractions = [0.04, 0.21, 0.36, 0.5, 0.64, 0.79, 0.96];
  const prefersReducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);

  const arcTotalLen = arcProgressPath ? arcProgressPath.getTotalLength() : 0;
  if (arcProgressPath && arcTotalLen > 0) {
    arcProgressPath.style.strokeDasharray = String(arcTotalLen);
    arcProgressPath.style.strokeDashoffset = String(arcTotalLen);
  }

  let currentEssentialKey = 'dha';
  let arcTourTimer = null;
  let arcTourStartedOnce = false;
  let arcTourPausedByUser = false;

  function updateArcVisual(key) {
    if (!arcProgressPath || arcTotalLen <= 0) return;
    const idx = essentialsArcOrder.indexOf(key);
    const frac = idx >= 0 ? essentialsArcFractions[idx] : 0.5;
    arcProgressPath.style.strokeDashoffset = String((arcTotalLen * (1 - frac)).toFixed(2));
    if (arcComet) {
      const pt = arcProgressPath.getPointAtLength(arcTotalLen * frac);
      arcComet.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
      arcComet.setAttribute('opacity', '1');
    }
  }

  function selectEssential(key, animateDetail = true) {
    const info = essentialsData[key];
    if (!info) return;
    currentEssentialKey = key;

    document.querySelectorAll('[data-essential]').forEach((item) => {
      const match = item.getAttribute('data-essential') === key;
      item.classList.toggle('is-active', match);
      if (item.hasAttribute('aria-selected')) {
        item.setAttribute('aria-selected', String(match));
      }
    });

    if (essentialTitle) essentialTitle.textContent = info.title;
    if (essentialBadge) essentialBadge.textContent = info.badge;
    if (essentialDesc) essentialDesc.textContent = info.desc;
    if (essentialIconWrap) {
      essentialIconWrap.className = `w-9 h-9 rounded-full ${info.iconBg} flex items-center justify-center shrink-0`;
    }

    updateArcVisual(key);

    if (animateDetail && essentialDetail) {
      essentialDetail.classList.remove('detail-animate');
      void essentialDetail.offsetWidth;
      essentialDetail.classList.add('detail-animate');
    }
  }

  function stopArcTour() {
    if (arcTourTimer) {
      clearInterval(arcTourTimer);
      arcTourTimer = null;
    }
  }

  function startArcTour() {
    if (prefersReducedMotion) return;
    stopArcTour();
    arcTourTimer = setInterval(() => {
      const idx = essentialsArcOrder.indexOf(currentEssentialKey);
      const nextIdx = (idx + 1) % essentialsArcOrder.length;
      selectEssential(essentialsArcOrder[nextIdx], true);
    }, 2600);
  }

  function triggerEssentialsArcShow(isReplay = false) {
    if (prefersReducedMotion) {
      selectEssential('dha', false);
      return;
    }
    if (arcTourStartedOnce && !isReplay) return;
    arcTourStartedOnce = true;
    arcTourPausedByUser = false;

    if (isReplay && essentialsSection) {
      essentialsSection.classList.remove('is-settled', 'is-visible');
      if (arcProgressPath && arcTotalLen > 0) {
        arcProgressPath.style.strokeDashoffset = String(arcTotalLen);
      }
      void essentialsSection.offsetWidth;
      essentialsSection.classList.add('is-visible');
      setTimeout(() => {
        essentialsSection.classList.add('is-settled');
      }, 1300);
    }

    selectEssential('vitamins', true);
    startArcTour();
  }

  document.querySelectorAll('[data-essential]').forEach((el) => {
    el.addEventListener('click', () => {
      const key = el.getAttribute('data-essential');
      if (!key) return;
      arcTourPausedByUser = true;
      stopArcTour();
      selectEssential(key, true);
    });
  });

  essentialsTourBtn?.addEventListener('click', () => {
    triggerEssentialsArcShow(true);
  });

  if (essentialsDome) {
    essentialsDome.addEventListener('mouseenter', () => {
      stopArcTour();
    });
    essentialsDome.addEventListener('mouseleave', () => {
      if (!arcTourPausedByUser && arcTourStartedOnce) {
        startArcTour();
      }
    });
  }

  // --- Quick Shop Sheet ---
  function updateShopUI() {
    document.querySelectorAll('[data-pack-option]').forEach((btn) => {
      const id = btn.getAttribute('data-pack-option');
      if (id === selectedPack) {
        btn.classList.add('border-[#342C80]', 'bg-[#DFDEEF]/45');
        btn.classList.remove('border-[#D3D0DC]');
      } else {
        btn.classList.remove('border-[#342C80]', 'bg-[#DFDEEF]/45');
        btn.classList.add('border-[#D3D0DC]');
      }
    });
    if (shopQtyVal) shopQtyVal.textContent = String(shopQty);
    const total = packs[selectedPack].price * shopQty;
    if (addToCartBtn) addToCartBtn.textContent = `Add to Cart — ₹${total.toLocaleString('en-IN')}`;
  }

  document.querySelectorAll('[data-open-shop]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const presetPack = btn.getAttribute('data-pack');
      if (presetPack && packs[presetPack]) {
        selectedPack = presetPack;
      }
      shopQty = 1;
      updateShopUI();
      openOverlay(shopSheet);
    });
  });

  document.getElementById('shop-close-btn')?.addEventListener('click', closeAllOverlays);

  document.querySelectorAll('[data-pack-option]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPack = btn.getAttribute('data-pack-option');
      updateShopUI();
    });
  });

  document.getElementById('shop-qty-minus')?.addEventListener('click', () => {
    if (shopQty > 1) {
      shopQty -= 1;
      updateShopUI();
    }
  });

  document.getElementById('shop-qty-plus')?.addEventListener('click', () => {
    if (shopQty < 10) {
      shopQty += 1;
      updateShopUI();
    }
  });

  // --- Cart Pricing, Discounts, Coupons, Upsells & Checkout ---
  function formatInr(amount) {
    return `₹${Math.max(0, Math.round(amount)).toLocaleString('en-IN')}`;
  }

  function calculateCartTotals() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalMrp = cart.reduce((sum, item) => sum + (item.mrp || item.price) * item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const productDiscount = Math.max(0, totalMrp - subtotal);

    const bundleDiscount =
      subtotal >= BUNDLE_DISCOUNT_THRESHOLD ? Math.round(subtotal * BUNDLE_DISCOUNT_RATE) : 0;

    let couponObj = appliedCouponCode ? COUPONS[appliedCouponCode] || null : null;
    if (couponObj && subtotal < couponObj.minOrder) {
      if (subtotal > 0) {
        couponFeedback = {
          text: `${couponObj.code} removed — requires min order ${formatInr(couponObj.minOrder)}.`,
          isError: true,
        };
      }
      appliedCouponCode = null;
      couponObj = null;
    }

    let couponDiscount = 0;
    if (couponObj && subtotal > 0) {
      const discountableBase = Math.max(0, subtotal - bundleDiscount);
      if (couponObj.type === 'percent') {
        const raw = Math.round((discountableBase * couponObj.value) / 100);
        couponDiscount = couponObj.maxDiscount ? Math.min(raw, couponObj.maxDiscount) : raw;
      } else {
        couponDiscount = couponObj.value;
      }
      couponDiscount = Math.min(couponDiscount, discountableBase);
    }

    const netMerchandise = Math.max(0, subtotal - bundleDiscount - couponDiscount);
    const shippingFee =
      totalItems === 0
        ? 0
        : deliveryMethod === 'express'
          ? EXPRESS_SHIPPING_FEE
          : subtotal >= FREE_SHIPPING_THRESHOLD
            ? 0
            : STANDARD_SHIPPING_FEE;
    const codFee = totalItems > 0 && paymentMethod === 'cod' ? COD_HANDLING_FEE : 0;
    const grandTotal = netMerchandise + shippingFee + codFee;
    const totalSavings = productDiscount + bundleDiscount + couponDiscount;

    return {
      totalItems,
      totalMrp,
      subtotal,
      productDiscount,
      bundleDiscount,
      couponDiscount,
      couponObj,
      shippingFee,
      codFee,
      totalSavings,
      grandTotal,
      freeShipRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
      bundleRemaining: Math.max(0, BUNDLE_DISCOUNT_THRESHOLD - subtotal),
    };
  }

  function addCatalogProductToCart(productOrPack, qty = 1, { openCart = false, toastMsg = '' } = {}) {
    const product =
      typeof productOrPack === 'string'
        ? catalogProducts.find((item) => item.id === productOrPack)
        : productOrPack;
    if (!product) return;

    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty = Math.min(20, existing.qty + qty);
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        subtitle: product.subtitle || '',
        price: Number(product.price),
        mrp: Number(product.mrp || product.price),
        qty,
        img: product.image || product.img || 'assets/hero-kids-product.jpg',
      });
    }

    couponFeedback = { text: '', isError: false };
    renderCart();
    bumpCartBadge();
    if (openCart) {
      openOverlay(cartDrawer);
    }
    showToast(toastMsg || `Added add8 ${product.name} to cart!`);
  }

  function applyCouponCode(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    if (!code) {
      couponFeedback = { text: 'Enter a promo code to apply.', isError: true };
      renderCart();
      return;
    }

    const coupon = COUPONS[code];
    if (!coupon) {
      couponFeedback = { text: `Code "${code}" is not valid. Try ADD8FIRST, SUPER150, or GROW20.`, isError: true };
      renderCart();
      return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    if (subtotal === 0) {
      couponFeedback = { text: 'Add at least 1 product before applying a coupon.', isError: true };
      renderCart();
      return;
    }

    if (subtotal < coupon.minOrder) {
      couponFeedback = {
        text: `Add ${formatInr(coupon.minOrder - subtotal)} more to unlock ${coupon.code}.`,
        isError: true,
      };
      renderCart();
      return;
    }

    appliedCouponCode = coupon.code;
    const totals = calculateCartTotals();
    couponFeedback = {
      text: `${coupon.code} applied! Saved ${formatInr(totals.couponDiscount)}.`,
      isError: false,
    };
    if (cartCouponInput) cartCouponInput.value = '';
    const coInput = document.getElementById('checkout-coupon-input');
    if (coInput) coInput.value = '';
    renderCart();
    showToast(`${coupon.code} applied — saved ${formatInr(totals.couponDiscount)}!`);
  }

  function removeCoupon() {
    if (!appliedCouponCode) return;
    const prev = appliedCouponCode;
    appliedCouponCode = null;
    couponFeedback = { text: `Removed coupon ${prev}.`, isError: false };
    renderCart();
    showToast(`Coupon ${prev} removed.`);
  }

  function getUpsellProducts() {
    const inCartIds = new Set(cart.map((item) => item.id));
    return catalogProducts.filter((p) => !inCartIds.has(p.id)).slice(0, 4);
  }

  function renderCartUpsells() {
    if (!cartUpsellTrack || !cartUpsellSection) return;
    const suggestions = getUpsellProducts();
    if (suggestions.length === 0) {
      cartUpsellSection.classList.add('hidden');
      return;
    }
    cartUpsellSection.classList.remove('hidden');

    cartUpsellTrack.innerHTML = suggestions
      .map((p) => {
        const savings = Math.max(0, (p.mrp || p.price) - p.price);
        return `
          <div class="upsell-card shrink-0 snap-start w-[212px] rounded-2xl p-2.5 flex items-center gap-2.5">
            <img src="${p.image}" alt="${p.name}" class="w-12 h-12 rounded-xl object-contain bg-[#FAF8F0] p-1 border border-[#D3D0DC] shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="text-[11.5px] font-extrabold text-[#342C80] truncate">${p.name}</div>
              <div class="text-[10px] font-bold text-[#676477] truncate">${p.subtitle}</div>
              <div class="flex items-center justify-between gap-1.5 mt-1">
                <div class="flex items-baseline gap-1">
                  <span class="text-xs font-extrabold text-[#342C80]">${formatInr(p.price)}</span>
                  ${savings > 0 ? `<span class="text-[10px] text-[#676477]/70 line-through">${formatInr(p.mrp)}</span>` : ''}
                </div>
                <button type="button" data-upsell-add="${p.id}"
                  class="px-2.5 py-1 rounded-full bg-[#61BB46] hover:bg-[#FDF49B] text-[#342C80] text-[10.5px] font-extrabold transition active:scale-95">
                  + Add
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    cartUpsellTrack.querySelectorAll('[data-upsell-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-upsell-add');
        if (id) addCatalogProductToCart(id, 1);
      });
    });
  }

  function renderCartCoupons(totals) {
    if (cartAppliedCouponBanner) {
      if (totals.couponObj && totals.couponDiscount > 0) {
        cartAppliedCouponBanner.classList.remove('hidden');
        if (cartAppliedCodeEl) cartAppliedCodeEl.textContent = totals.couponObj.code;
        if (cartAppliedSavingsText) {
          cartAppliedSavingsText.textContent = `Extra ${formatInr(totals.couponDiscount)} instant discount applied!`;
        }
      } else {
        cartAppliedCouponBanner.classList.add('hidden');
      }
    }

    if (cartCouponFeedback) {
      if (couponFeedback.text) {
        cartCouponFeedback.classList.remove('hidden');
        cartCouponFeedback.textContent = couponFeedback.text;
        cartCouponFeedback.className = `mt-1.5 text-[11px] font-bold ${
          couponFeedback.isError ? 'text-[#B91C1C]' : 'text-[#61BB46]'
        }`;
      } else {
        cartCouponFeedback.classList.add('hidden');
      }
    }

    if (!cartCouponList) return;
    cartCouponList.innerHTML = Object.values(COUPONS)
      .map((c) => {
        const isApplied = appliedCouponCode === c.code;
        const isEligible = totals.subtotal >= c.minOrder;
        const missing = Math.max(0, c.minOrder - totals.subtotal);
        return `
          <button type="button" data-apply-coupon="${c.code}"
            class="coupon-ticket ${isApplied ? 'is-applied' : ''} w-full rounded-xl px-3 py-2 text-left flex items-center justify-between gap-2.5">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="px-2 py-0.5 rounded-md bg-[#342C80] text-[#FDF49B] text-[10px] font-extrabold tracking-wider">${c.code}</span>
                <span class="text-[11px] font-extrabold text-[#342C80]">${c.label}</span>
              </div>
              <p class="text-[10.5px] font-bold text-[#676477] mt-0.5">${c.desc}</p>
            </div>
            <span class="shrink-0 text-[10.5px] font-extrabold ${
              isApplied
                ? 'text-[#61BB46]'
                : isEligible
                  ? 'px-2.5 py-1 rounded-full bg-[#DFDEEF] text-[#342C80]'
                  : 'text-[#676477]'
            }">
              ${isApplied ? 'Applied ✓' : isEligible ? 'Apply' : `Add ${formatInr(missing)}`}
            </span>
          </button>
        `;
      })
      .join('');

    cartCouponList.querySelectorAll('[data-apply-coupon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-apply-coupon');
        if (!code) return;
        if (appliedCouponCode === code) {
          removeCoupon();
        } else {
          applyCouponCode(code);
        }
      });
    });
  }

  function renderCart() {
    const totals = calculateCartTotals();

    if (cartBadge) {
      cartBadge.textContent = String(totals.totalItems);
    }
    if (cartCountPill) {
      cartCountPill.textContent = `${totals.totalItems} ${totals.totalItems === 1 ? 'item' : 'items'}`;
    }

    if (shippingNote) {
      if (totals.subtotal === 0) {
        shippingNote.textContent = 'Add ₹999+ for FREE delivery & ₹1,799+ for an extra 5% bundle discount!';
      } else if (totals.freeShipRemaining > 0) {
        shippingNote.textContent = `Add ${formatInr(totals.freeShipRemaining)} more to unlock FREE priority delivery!`;
      } else if (totals.bundleRemaining > 0) {
        shippingNote.textContent = `FREE delivery unlocked! Add ${formatInr(totals.bundleRemaining)} more for an extra 5% bundle discount.`;
      } else {
        shippingNote.textContent = 'FREE delivery + Extra 5% Bundle Discount unlocked!';
      }
    }

    if (cartProgressFill) {
      const pct = Math.min(100, Math.round((totals.subtotal / BUNDLE_DISCOUNT_THRESHOLD) * 100));
      cartProgressFill.style.width = `${pct}%`;
    }
    if (cartMilestoneShip) {
      const unlocked = totals.subtotal >= FREE_SHIPPING_THRESHOLD;
      cartMilestoneShip.textContent = unlocked ? '✓ Free Delivery' : '₹999 Free Delivery';
      cartMilestoneShip.className = unlocked ? 'text-[#342C80] font-extrabold' : 'text-[#676477]';
    }
    if (cartMilestoneBundle) {
      const unlocked = totals.subtotal >= BUNDLE_DISCOUNT_THRESHOLD;
      cartMilestoneBundle.textContent = unlocked ? '✓ Extra 5% Off' : '₹1,799 Extra 5% Off';
      cartMilestoneBundle.className = unlocked ? 'text-[#342C80] font-extrabold' : 'text-[#676477]';
    }

    if (cartItemsContainer) {
      if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
          <div class="text-center py-6 px-4 bg-white border border-[#D3D0DC] rounded-2xl">
            <div class="w-12 h-12 rounded-full bg-[#DFDEEF] text-[#342C80] mx-auto flex items-center justify-center mb-2.5">
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="9" cy="20" r="1.4" />
                <circle cx="18" cy="20" r="1.4" />
                <path d="M2.5 3.5h2.6l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h9.3a1.5 1.5 0 0 0 1.4-1.1l1.5-6.8H6.2" />
              </svg>
            </div>
            <p class="font-display text-base font-bold text-[#342C80]">Your cart is empty</p>
            <p class="text-xs text-[#676477] font-semibold mt-1">Add a pack below or browse our superfood add-ons.</p>
            <button type="button" id="empty-shop-btn" class="mt-3 px-5 py-2 rounded-full bg-[#61BB46] hover:bg-[#FDF49B] text-[#342C80] font-display font-bold text-xs shadow-sm transition">
              Browse Packs
            </button>
          </div>
        `;
        document.getElementById('empty-shop-btn')?.addEventListener('click', () => {
          openOverlay(shopSheet);
        });
      } else {
        cartItemsContainer.innerHTML = cart
          .map((item) => {
            const linePrice = item.price * item.qty;
            const lineMrp = (item.mrp || item.price) * item.qty;
            const lineSaved = Math.max(0, lineMrp - linePrice);
            return `
              <div class="bg-white border border-[#D3D0DC] rounded-2xl p-3 flex items-start gap-3">
                <img src="${item.img || 'assets/hero-kids-product.jpg'}" alt="${item.name}" class="w-14 h-14 rounded-xl object-contain bg-[#FAF8F0] p-1 shrink-0 border border-[#D3D0DC]" />
                <div class="flex-1 min-w-0">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <h4 class="text-xs font-extrabold text-[#342C80] truncate">${item.name}</h4>
                      ${item.subtitle ? `<p class="text-[10.5px] font-bold text-[#676477] truncate">${item.subtitle}</p>` : ''}
                    </div>
                    <button type="button" data-cart-rem="${item.id}" aria-label="Remove ${item.name}" class="text-[10.5px] font-bold text-[#66322C] hover:underline shrink-0">Remove</button>
                  </div>

                  <div class="flex items-center justify-between gap-2 mt-2">
                    <div class="flex items-center border border-[#D3D0DC] rounded-full px-1.5 py-0.5 bg-[#FAF8F0]">
                      <button type="button" data-cart-dec="${item.id}" aria-label="Decrease" class="w-5 h-5 rounded-full bg-white border border-[#D3D0DC] text-[#342C80] text-xs font-extrabold flex items-center justify-center">-</button>
                      <span class="w-6 text-center text-xs font-extrabold text-[#342C80]">${item.qty}</span>
                      <button type="button" data-cart-inc="${item.id}" aria-label="Increase" class="w-5 h-5 rounded-full bg-white border border-[#D3D0DC] text-[#342C80] text-xs font-extrabold flex items-center justify-center">+</button>
                    </div>

                    <div class="text-right">
                      <div class="flex items-baseline justify-end gap-1.5">
                        ${lineSaved > 0 ? `<span class="text-[10.5px] font-bold text-[#676477]/75 line-through">${formatInr(lineMrp)}</span>` : ''}
                        <span class="text-xs sm:text-sm font-extrabold text-[#342C80]">${formatInr(linePrice)}</span>
                      </div>
                      ${lineSaved > 0 ? `<span class="text-[10px] font-extrabold text-[#61BB46]">Saved ${formatInr(lineSaved)}</span>` : ''}
                    </div>
                  </div>
                </div>
              </div>
            `;
          })
          .join('');

        cartItemsContainer.querySelectorAll('[data-cart-dec]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-cart-dec');
            const item = cart.find((i) => i.id === id);
            if (!item) return;
            item.qty -= 1;
            if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
            renderCart();
          });
        });

        cartItemsContainer.querySelectorAll('[data-cart-inc]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-cart-inc');
            const item = cart.find((i) => i.id === id);
            if (!item) return;
            item.qty = Math.min(20, item.qty + 1);
            renderCart();
          });
        });

        cartItemsContainer.querySelectorAll('[data-cart-rem]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-cart-rem');
            cart = cart.filter((i) => i.id !== id);
            renderCart();
          });
        });
      }
    }

    renderCartUpsells();
    renderCartCoupons(totals);

    // Sticky Footer Breakdown
    if (cartFooterSummary) {
      cartFooterSummary.classList.toggle('opacity-70', cart.length === 0);
    }
    if (cartMrpEl) cartMrpEl.textContent = formatInr(totals.totalMrp);
    if (cartProductDiscountEl) cartProductDiscountEl.textContent = `-${formatInr(totals.productDiscount)}`;
    if (cartBundleRow) cartBundleRow.classList.toggle('hidden', totals.bundleDiscount <= 0);
    if (cartBundleDiscountEl) cartBundleDiscountEl.textContent = `-${formatInr(totals.bundleDiscount)}`;
    if (cartCouponRow) cartCouponRow.classList.toggle('hidden', totals.couponDiscount <= 0);
    if (cartSummaryCouponCode && totals.couponObj) cartSummaryCouponCode.textContent = totals.couponObj.code;
    if (cartCouponDiscountEl) cartCouponDiscountEl.textContent = `-${formatInr(totals.couponDiscount)}`;

    if (cartDeliveryFeeEl) {
      if (totals.totalItems === 0) {
        cartDeliveryFeeEl.textContent = 'FREE';
        cartDeliveryFeeEl.className = 'font-extrabold text-[#676477]';
      } else {
        const stdFee = totals.subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
        cartDeliveryFeeEl.textContent = stdFee === 0 ? 'FREE' : formatInr(stdFee);
        cartDeliveryFeeEl.className = stdFee === 0 ? 'font-extrabold text-[#61BB46]' : 'font-extrabold text-[#342C80]';
      }
    }

    if (cartSavingsPill) {
      if (totals.totalSavings > 0) {
        cartSavingsPill.classList.remove('hidden');
        cartSavingsPill.textContent = `You save ${formatInr(totals.totalSavings)} on this order!`;
      } else {
        cartSavingsPill.classList.add('hidden');
      }
    }

    const cartTotalWithoutMethodFees =
      totals.totalItems === 0
        ? 0
        : Math.max(0, totals.subtotal - totals.bundleDiscount - totals.couponDiscount) +
          (totals.subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE);

    if (cartSubtotalEl) {
      cartSubtotalEl.textContent = formatInr(cartTotalWithoutMethodFees);
    }
    if (checkoutBtn) {
      checkoutBtn.textContent =
        totals.totalItems === 0
          ? 'Proceed to Checkout →'
          : `Proceed to Checkout — ${formatInr(cartTotalWithoutMethodFees)} →`;
    }

    if (checkoutModal?.classList.contains('is-open')) {
      renderCheckout();
    }
  }

  addToCartBtn?.addEventListener('click', () => {
    const pack = packs[selectedPack];
    addCatalogProductToCart(pack, shopQty, {
      openCart: true,
      toastMsg: `Added ${shopQty}× ${pack.name} to cart!`,
    });
  });

  document.getElementById('cart-open-btn')?.addEventListener('click', () => {
    renderCart();
    openOverlay(cartDrawer);
  });

  document.getElementById('cart-close-btn')?.addEventListener('click', closeAllOverlays);

  cartCouponApplyBtn?.addEventListener('click', () => applyCouponCode(cartCouponInput?.value));
  cartCouponInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyCouponCode(cartCouponInput.value);
    }
  });
  cartRemoveCouponBtn?.addEventListener('click', removeCoupon);

  // --- Checkout Modal Controller ---
  const checkoutMainView = document.getElementById('checkout-main-view');
  const checkoutSuccessView = document.getElementById('checkout-success');
  const checkoutForm = document.getElementById('checkout-form');
  const checkoutItemsList = document.getElementById('checkout-items-list');
  const checkoutItemCount = document.getElementById('checkout-item-count');
  const checkoutAppliedCoupon = document.getElementById('checkout-applied-coupon');
  const checkoutAppliedCouponText = document.getElementById('checkout-applied-coupon-text');
  const checkoutRemoveCouponBtn = document.getElementById('checkout-remove-coupon-btn');
  const checkoutCouponInput = document.getElementById('checkout-coupon-input');
  const checkoutCouponApplyBtn = document.getElementById('checkout-coupon-apply-btn');
  const checkoutCouponFeedback = document.getElementById('checkout-coupon-feedback');
  const checkoutUpsellWrap = document.getElementById('checkout-upsell-wrap');
  const checkoutUpsellList = document.getElementById('checkout-upsell-list');
  const checkoutMrpEl = document.getElementById('checkout-mrp');
  const checkoutProductDiscountEl = document.getElementById('checkout-product-discount');
  const checkoutBundleRow = document.getElementById('checkout-bundle-row');
  const checkoutBundleDiscountEl = document.getElementById('checkout-bundle-discount');
  const checkoutCouponRow = document.getElementById('checkout-coupon-row');
  const checkoutSummaryCouponCode = document.getElementById('checkout-summary-coupon-code');
  const checkoutCouponDiscountEl = document.getElementById('checkout-coupon-discount');
  const checkoutDeliveryFeeEl = document.getElementById('checkout-delivery-fee');
  const checkoutCodRow = document.getElementById('checkout-cod-row');
  const checkoutCodFeeEl = document.getElementById('checkout-cod-fee');
  const checkoutSavingsPill = document.getElementById('checkout-savings-pill');
  const checkoutGrandTotalEl = document.getElementById('checkout-grand-total');
  const checkoutStandardFeeLabel = document.getElementById('co-standard-fee-label');
  const placeOrderBtn = document.getElementById('place-order-btn');
  const checkoutFormError = document.getElementById('co-form-error');

  function syncCheckoutRadioCards() {
    document.querySelectorAll('[data-delivery-card]').forEach((card) => {
      card.classList.toggle('is-selected', card.getAttribute('data-delivery-card') === deliveryMethod);
    });
    document.querySelectorAll('[data-payment-card]').forEach((card) => {
      card.classList.toggle('is-selected', card.getAttribute('data-payment-card') === paymentMethod);
    });
  }

  function renderCheckout() {
    if (!checkoutModal) return;
    const totals = calculateCartTotals();
    syncCheckoutRadioCards();

    if (checkoutItemCount) {
      checkoutItemCount.textContent = `${totals.totalItems} ${totals.totalItems === 1 ? 'item' : 'items'}`;
    }

    if (checkoutItemsList) {
      checkoutItemsList.innerHTML = cart
        .map((item) => {
          const linePrice = item.price * item.qty;
          const lineMrp = (item.mrp || item.price) * item.qty;
          const saved = Math.max(0, lineMrp - linePrice);
          return `
            <div class="flex items-center gap-2.5 bg-[#FAF8F0] border border-[#D3D0DC]/80 rounded-xl p-2">
              <img src="${item.img || 'assets/hero-kids-product.jpg'}" alt="${item.name}" class="w-11 h-11 rounded-lg object-contain bg-white p-0.5 border border-[#D3D0DC] shrink-0" />
              <div class="flex-1 min-w-0">
                <div class="text-xs font-extrabold text-[#342C80] truncate">${item.name}</div>
                <div class="text-[10.5px] font-bold text-[#676477]">Qty ${item.qty}${saved > 0 ? ` • Saved ${formatInr(saved)}` : ''}</div>
              </div>
              <div class="text-right shrink-0">
                <div class="text-xs font-extrabold text-[#342C80]">${formatInr(linePrice)}</div>
                ${saved > 0 ? `<div class="text-[10px] text-[#676477]/75 line-through">${formatInr(lineMrp)}</div>` : ''}
              </div>
            </div>
          `;
        })
        .join('');
    }

    if (checkoutAppliedCoupon) {
      if (totals.couponObj && totals.couponDiscount > 0) {
        checkoutAppliedCoupon.classList.remove('hidden');
        if (checkoutAppliedCouponText) {
          checkoutAppliedCouponText.textContent = `${totals.couponObj.code} • Saved ${formatInr(totals.couponDiscount)}`;
        }
      } else {
        checkoutAppliedCoupon.classList.add('hidden');
      }
    }

    if (checkoutCouponFeedback) {
      if (couponFeedback.text) {
        checkoutCouponFeedback.classList.remove('hidden');
        checkoutCouponFeedback.textContent = couponFeedback.text;
        checkoutCouponFeedback.className = `text-[11px] font-bold ${
          couponFeedback.isError ? 'text-[#B91C1C]' : 'text-[#61BB46]'
        }`;
      } else {
        checkoutCouponFeedback.classList.add('hidden');
      }
    }

    if (checkoutUpsellWrap && checkoutUpsellList) {
      const upsells = getUpsellProducts().slice(0, 2);
      if (upsells.length === 0) {
        checkoutUpsellWrap.classList.add('hidden');
      } else {
        checkoutUpsellWrap.classList.remove('hidden');
        checkoutUpsellList.innerHTML = upsells
          .map(
            (p) => `
            <div class="flex items-center justify-between gap-2 bg-[#FAF8F0] border border-[#D3D0DC] rounded-xl px-2.5 py-2">
              <div class="flex items-center gap-2 min-w-0">
                <img src="${p.image}" alt="${p.name}" class="w-9 h-9 rounded-lg object-contain bg-white p-0.5 border border-[#D3D0DC] shrink-0" />
                <div class="min-w-0">
                  <div class="text-[11px] font-extrabold text-[#342C80] truncate">${p.name}</div>
                  <div class="text-[10.5px] font-bold text-[#676477]">${formatInr(p.price)} <span class="text-[#61BB46]">(${p.discount})</span></div>
                </div>
              </div>
              <button type="button" data-checkout-upsell="${p.id}"
                class="shrink-0 px-2.5 py-1 rounded-full bg-[#61BB46] hover:bg-[#FDF49B] text-[#342C80] text-[10.5px] font-extrabold transition active:scale-95">
                + Add
              </button>
            </div>
          `
          )
          .join('');

        checkoutUpsellList.querySelectorAll('[data-checkout-upsell]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-checkout-upsell');
            if (id) addCatalogProductToCart(id, 1);
          });
        });
      }
    }

    if (checkoutStandardFeeLabel) {
      const isStdFree = totals.subtotal >= FREE_SHIPPING_THRESHOLD;
      checkoutStandardFeeLabel.textContent = isStdFree ? 'FREE' : formatInr(STANDARD_SHIPPING_FEE);
      checkoutStandardFeeLabel.className = isStdFree ? 'text-xs font-extrabold text-[#61BB46]' : 'text-xs font-extrabold text-[#342C80]';
    }

    if (checkoutMrpEl) checkoutMrpEl.textContent = formatInr(totals.totalMrp);
    if (checkoutProductDiscountEl) checkoutProductDiscountEl.textContent = `-${formatInr(totals.productDiscount)}`;
    if (checkoutBundleRow) checkoutBundleRow.classList.toggle('hidden', totals.bundleDiscount <= 0);
    if (checkoutBundleDiscountEl) checkoutBundleDiscountEl.textContent = `-${formatInr(totals.bundleDiscount)}`;
    if (checkoutCouponRow) checkoutCouponRow.classList.toggle('hidden', totals.couponDiscount <= 0);
    if (checkoutSummaryCouponCode && totals.couponObj) checkoutSummaryCouponCode.textContent = totals.couponObj.code;
    if (checkoutCouponDiscountEl) checkoutCouponDiscountEl.textContent = `-${formatInr(totals.couponDiscount)}`;

    if (checkoutDeliveryFeeEl) {
      checkoutDeliveryFeeEl.textContent = totals.shippingFee === 0 ? 'FREE' : formatInr(totals.shippingFee);
      checkoutDeliveryFeeEl.className = totals.shippingFee === 0 ? 'font-extrabold text-[#61BB46]' : 'font-extrabold text-[#342C80]';
    }

    if (checkoutCodRow) checkoutCodRow.classList.toggle('hidden', totals.codFee <= 0);
    if (checkoutCodFeeEl) checkoutCodFeeEl.textContent = `+${formatInr(totals.codFee)}`;

    if (checkoutSavingsPill) {
      if (totals.totalSavings > 0) {
        checkoutSavingsPill.classList.remove('hidden');
        checkoutSavingsPill.textContent = `Total Savings on Order: ${formatInr(totals.totalSavings)}`;
      } else {
        checkoutSavingsPill.classList.add('hidden');
      }
    }

    if (checkoutGrandTotalEl) checkoutGrandTotalEl.textContent = formatInr(totals.grandTotal);
    if (placeOrderBtn) {
      placeOrderBtn.type = ADD8_FEATURES.placeOrder ? 'submit' : 'button';
      placeOrderBtn.textContent = `Place Order — ${formatInr(totals.grandTotal)} →`;
    }
  }

  checkoutBtn?.addEventListener('click', () => {
    if (!ADD8_FEATURES.placeOrder) return;
    if (cart.length === 0) {
      showToast('Add a product to your cart first!');
      return;
    }
    checkoutMainView?.classList.remove('hidden');
    checkoutSuccessView?.classList.add('hidden');
    checkoutFormError?.classList.add('hidden');
    renderCheckout();
    openOverlay(checkoutModal);
  });

  document.getElementById('checkout-close-btn')?.addEventListener('click', closeAllOverlays);
  document.getElementById('checkout-back-btn')?.addEventListener('click', () => {
    renderCart();
    openOverlay(cartDrawer);
  });

  document.querySelectorAll('input[name="deliveryMethod"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      deliveryMethod = e.target.value;
      renderCheckout();
    });
  });

  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      paymentMethod = e.target.value;
      renderCheckout();
    });
  });

  checkoutCouponApplyBtn?.addEventListener('click', () => applyCouponCode(checkoutCouponInput?.value));
  checkoutCouponInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyCouponCode(checkoutCouponInput.value);
    }
  });
  checkoutRemoveCouponBtn?.addEventListener('click', removeCoupon);

  checkoutForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!ADD8_FEATURES.placeOrder) return;
    if (cart.length === 0) {
      showToast('Your cart is empty!');
      return;
    }

    const nameEl = document.getElementById('co-name');
    const phoneEl = document.getElementById('co-phone');
    const emailEl = document.getElementById('co-email');
    const addressEl = document.getElementById('co-address');
    const cityEl = document.getElementById('co-city');
    const pincodeEl = document.getElementById('co-pincode');
    const stateEl = document.getElementById('co-state');

    const fields = [nameEl, phoneEl, emailEl, addressEl, cityEl, pincodeEl, stateEl];
    fields.forEach((el) => el?.classList.remove('is-invalid'));

    const checks = [
      { el: nameEl, ok: Boolean(nameEl?.value.trim().length >= 2), msg: 'Please enter your full name.' },
      { el: phoneEl, ok: /^[6-9]\d{9}$/.test((phoneEl?.value || '').trim()), msg: 'Please enter a valid 10-digit Indian mobile number.' },
      { el: emailEl, ok: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((emailEl?.value || '').trim()), msg: 'Please enter a valid email address.' },
      { el: addressEl, ok: Boolean(addressEl?.value.trim().length >= 5), msg: 'Please enter your complete street address.' },
      { el: cityEl, ok: Boolean(cityEl?.value.trim().length >= 2), msg: 'Please enter your city.' },
      { el: pincodeEl, ok: /^\d{6}$/.test((pincodeEl?.value || '').trim()), msg: 'Please enter a valid 6-digit pincode.' },
      { el: stateEl, ok: Boolean(stateEl?.value.trim().length >= 2), msg: 'Please enter your state.' },
    ];

    const failed = checks.find((c) => !c.ok);
    if (failed) {
      failed.el?.classList.add('is-invalid');
      failed.el?.focus();
      if (checkoutFormError) {
        checkoutFormError.textContent = failed.msg;
        checkoutFormError.classList.remove('hidden');
      }
      return;
    }

    checkoutFormError?.classList.add('hidden');
    const totals = calculateCartTotals();
    const orderId = `#ADD8-${Math.floor(100000 + Math.random() * 900000)}`;
    const paymentLabels = { upi: 'UPI (Instant)', card: 'Credit / Debit Card', cod: 'Cash on Delivery' };

    const orderIdEl = document.getElementById('co-success-order-id');
    const metaEl = document.getElementById('co-success-meta');
    const summaryEl = document.getElementById('co-success-summary');

    if (orderIdEl) orderIdEl.textContent = orderId;
    if (metaEl) {
      metaEl.textContent = `Delivering to ${nameEl.value.trim()}, ${cityEl.value.trim()} (${pincodeEl.value.trim()}) • Paid via ${paymentLabels[paymentMethod] || 'UPI'}`;
    }
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="space-y-1.5 pb-2 border-b border-[#D3D0DC]/70">
          ${cart
            .map(
              (item) => `
            <div class="flex justify-between gap-2">
              <span class="truncate">${item.qty}× ${item.name}</span>
              <span class="shrink-0">${formatInr(item.price * item.qty)}</span>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="flex justify-between"><span>Total Paid</span><span class="text-[#342C80] font-extrabold">${formatInr(totals.grandTotal)}</span></div>
        ${
          totals.totalSavings > 0
            ? `<div class="flex justify-between text-[#61BB46]"><span>You Saved</span><span class="font-extrabold">${formatInr(totals.totalSavings)}</span></div>`
            : ''
        }
      `;
    }

    checkoutMainView?.classList.add('hidden');
    checkoutSuccessView?.classList.remove('hidden');

    cart = [];
    appliedCouponCode = null;
    couponFeedback = { text: '', isError: false };
    renderCart();
    showToast(`Order ${orderId} confirmed! Total ${formatInr(totals.grandTotal)}`);
  });

  document.getElementById('co-continue-btn')?.addEventListener('click', () => {
    closeAllOverlays();
  });

  // --- Founder Story & Nutrition Facts Modal ---
  function openInfoModal(title, htmlContent) {
    if (modalTitle) modalTitle.textContent = title;
    if (modalBody) modalBody.innerHTML = htmlContent;
    openOverlay(storyModal);
  }

  function showNutritionFacts() {
    openInfoModal(
      'Nutrition Facts (Per 1 Sachet — 15g)',
      `
        <p>Formulated to mix effortlessly into 150–200 ml of warm or cold milk.</p>
        <div class="border border-[#D3D0DC] rounded-2xl overflow-hidden text-xs">
          <div class="flex justify-between px-3 py-2 bg-[#DFDEEF]/60 font-extrabold text-[#342C80]"><span>Nutrient</span><span>Per Sachet</span></div>
          <div class="flex justify-between px-3 py-2 border-t border-[#D3D0DC]/60"><span>Added Refined Sugar</span><span class="text-[#61BB46] font-extrabold">0 g</span></div>
          <div class="flex justify-between px-3 py-2 border-t border-[#D3D0DC]/60"><span>Algal DHA (Omega-3)</span><span>40 mg</span></div>
          <div class="flex justify-between px-3 py-2 border-t border-[#D3D0DC]/60"><span>Moringa &amp; Amla Blend</span><span>250 mg</span></div>
          <div class="flex justify-between px-3 py-2 border-t border-[#D3D0DC]/60"><span>Prebiotic Fiber + Probiotics</span><span>1.5 g + 1B CFU</span></div>
          <div class="flex justify-between px-3 py-2 border-t border-[#D3D0DC]/60"><span>Folic Acid, Vitamins &amp; Minerals</span><span>14 Key Micros</span></div>
        </div>
      `
    );
  }

  // --- What's Inside Every add8 Scoop Interactive Showcase ---
  const scoopIngredientsData = {
    moringa: {
      title: 'Moringa & Amla — Plant Superfoods',
      tag: '250 mg Per Sachet • Immunity',
      img: 'assets/ing-moringa-amla.png',
      summary:
        'Whole-leaf Indian moringa paired with natural amla extract brings everyday vitamin C, plant iron, and gentle antioxidants in every serving.',
      highlights: [
        'Supports natural daily immunity and healthy energy metabolism',
        'Sourced from clean Indian botanicals with zero synthetic dyes',
        'Blends smoothly into rich cocoa without any bitter aftertaste',
      ],
    },
    dha: {
      title: 'Algal DHA (Omega-3) — Brain Support',
      tag: '40 mg Per Sachet • Brain Focus',
      img: 'assets/ing-algal-dha.png',
      summary:
        '100% vegetarian microalgae-derived Omega-3 DHA designed to nourish memory, attention, and early learning years without fishy taste or odor.',
      highlights: [
        'Clean plant-based DHA from fermented microalgae',
        'Supports cognitive focus, school readiness, and vision',
        'Kid-approved creamy chocolate flavour with zero aftertaste',
      ],
    },
    probiotics: {
      title: 'Prebiotics + Probiotics — Gentle Gut Care',
      tag: '1.5 g Fiber + 1B CFU • Gut Health',
      img: 'assets/ing-probiotics.png',
      summary:
        'Prebiotic dietary fibers work alongside 1 billion CFU of hardy kid-friendly probiotic cultures to support digestion and smooth nutrient uptake.',
      highlights: [
        'Helps keep growing tummies comfortable and regular every day',
        'Nourishes beneficial gut flora for better mineral absorption',
        'Calm, easy-to-digest formula with zero artificial thickeners',
      ],
    },
    vitamins: {
      title: 'Vitamins & Minerals — 14 Essentials',
      tag: '14 Micros + Folic Acid • Daily Growth',
      img: 'assets/ing-vitamins-minerals.png',
      summary:
        'Thoughtfully calibrated Vitamin D3, Folic Acid, B-complex, Calcium, Iron, and Zinc help bridge everyday nutrition gaps for active kids and picky eaters.',
      highlights: [
        'Vitamin D3 & Calcium partner to support strong bones & teeth',
        'Zinc, Iron & Folic Acid aid healthy growth and cell renewal',
        'Zero refined white sugar, maltodextrin, or preservatives',
      ],
    },
  };

  function initScoopScience() {
    const stage = document.getElementById('scoop-stage');
    if (!stage) return;

    const pins = Array.from(stage.querySelectorAll('[data-scoop-pin]'));
    const cards = Array.from(stage.querySelectorAll('[data-scoop-card]'));
    const lines = Array.from(stage.querySelectorAll('[data-scoop-line]'));
    const svg = document.getElementById('scoop-connectors-svg');

    function setActiveScoopIngredient(key) {
      if (!scoopIngredientsData[key]) return;
      pins.forEach((pin) => pin.classList.toggle('is-active', pin.getAttribute('data-scoop-pin') === key));
      cards.forEach((card) => card.classList.toggle('is-active', card.getAttribute('data-scoop-card') === key));
      lines.forEach((line) => line.classList.toggle('is-active', line.getAttribute('data-scoop-line') === key));
    }

    function updateScoopConnectorLines() {
      if (!svg || window.innerWidth < 1024) return;
      const stageRect = stage.getBoundingClientRect();
      if (!stageRect.width || !stageRect.height) return;

      const vbW = 1200;
      const vbH = 480;
      const toX = (px) => ((px - stageRect.left) / stageRect.width) * vbW;
      const toY = (px) => ((px - stageRect.top) / stageRect.height) * vbH;

      lines.forEach((line) => {
        const key = line.getAttribute('data-scoop-line');
        const card = stage.querySelector(`[data-scoop-card="${key}"]`);
        const pin = stage.querySelector(`[data-scoop-pin="${key}"]`);
        if (!card || !pin) return;

        const cRect = card.getBoundingClientRect();
        const pRect = pin.getBoundingClientRect();
        const isLeft = cRect.left + cRect.width / 2 < stageRect.left + stageRect.width / 2;
        const isTop = key === 'moringa' || key === 'dha';

        const startX = toX(isLeft ? cRect.right : cRect.left);
        const startY = toY(cRect.top + cRect.height * (isTop ? 0.34 : 0.66));
        const endX = toX(pRect.left + pRect.width / 2);
        const endY = toY(pRect.top + pRect.height / 2);

        line.setAttribute('d', `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${endX.toFixed(1)} ${startY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)}`);
      });
    }

    pins.forEach((pin) => {
      pin.addEventListener('click', () => {
        const key = pin.getAttribute('data-scoop-pin');
        if (key) setActiveScoopIngredient(key);
      });
    });

    cards.forEach((card) => {
      const key = card.getAttribute('data-scoop-card');
      if (!key) return;
      card.addEventListener('mouseenter', () => setActiveScoopIngredient(key));
      card.addEventListener('focus', () => setActiveScoopIngredient(key));
      card.addEventListener('click', (e) => {
        if (!e.target.closest('[data-scoop-more]')) {
          setActiveScoopIngredient(key);
        }
      });
    });

    stage.querySelectorAll('[data-scoop-more]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.getAttribute('data-scoop-more');
        const info = scoopIngredientsData[key];
        if (!info) return;
        setActiveScoopIngredient(key);
        openInfoModal(
          info.title,
          `
            <div class="flex items-center gap-3 bg-white border border-[#D3D0DC] rounded-2xl p-3">
              <img src="${info.img}" alt="${info.title}" class="w-14 h-14 rounded-full object-cover border border-[#EDE2B8] shrink-0" />
              <div>
                <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#E8F6E3] text-[10.5px] font-extrabold text-[#342C80]">${info.tag}</span>
                <p class="mt-1 text-xs font-bold text-[#342C80] leading-snug">${info.summary}</p>
              </div>
            </div>
            <ul class="space-y-1.5 text-xs font-semibold text-[#676477] pl-1">
              ${info.highlights.map((item) => `<li class="flex items-start gap-2"><span class="text-[#61BB46] font-extrabold">✓</span><span>${item}</span></li>`).join('')}
            </ul>
            <button type="button" id="modal-open-full-nutrition"
              class="w-full py-2.5 rounded-full bg-[#61BB46] hover:bg-[#FDF49B] text-[#342C80] font-display font-bold text-xs shadow-sm transition">
              View Full Nutrition Facts →
            </button>
          `
        );
        document.getElementById('modal-open-full-nutrition')?.addEventListener('click', showNutritionFacts);
      });
    });

    document.getElementById('open-scoop-ingredients-btn')?.addEventListener('click', showNutritionFacts);

    setActiveScoopIngredient('moringa');
    requestAnimationFrame(updateScoopConnectorLines);
    window.addEventListener('resize', updateScoopConnectorLines, { passive: true });
    if ('ResizeObserver' in window) {
      new ResizeObserver(updateScoopConnectorLines).observe(stage);
    }
  }

  initScoopScience();

  document.getElementById('open-story-btn')?.addEventListener('click', () => {
    openInfoModal(
      'Our Story — Dr. Monisha Bakthavatsalam',
      `
        <p>As a healthcare professional trained in clinical nutrition, Dr. Monisha noticed how many popular kids' drink mixes rely heavily on refined sugar, maltodextrin, and artificial flavors.</p>
        <p>She founded <strong>ADD8 Nutraceuticals</strong> to bridge real clinical nutrition with flavours kids genuinely love — pairing Indian superfoods like moringa and amla with algal DHA, prebiotics, probiotics, and essential vitamins &amp; minerals.</p>
        <div class="bg-[#FDF49B]/55 border border-[#EDE2B8] rounded-2xl p-3 text-[#342C80]">
          <strong>Clean-Label Promise:</strong> Zero refined sugar, zero artificial preservatives, and thoughtfully calibrated for growing bodies aged 3–12 years.
        </div>
      `
    );
  });

  document.getElementById('open-nutrition-btn')?.addEventListener('click', showNutritionFacts);
  document.getElementById('open-discover-nutrition-btn')?.addEventListener('click', showNutritionFacts);
  document.getElementById('modal-close-btn')?.addEventListener('click', closeAllOverlays);

  // --- Backdrop & Escape Key ---
  backdrop?.addEventListener('click', closeAllOverlays);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  // --- Footer Support / Legal Toast Links ---
  document.querySelectorAll('[data-toast]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(btn.getAttribute('data-toast'));
    });
  });

  // --- Newsletter Form ---
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = newsletterEmail?.value.trim() || '';
    if (!val || !val.includes('@') || !val.includes('.')) {
      if (newsletterFeedback) {
        newsletterFeedback.textContent = 'Please enter a valid email address.';
      }
      showToast('Please enter a valid email address.');
      newsletterEmail?.focus();
      return;
    }
    newsletterEmail.value = '';
    if (newsletterFeedback) {
      newsletterFeedback.textContent = 'Thank you for subscribing to add8 updates!';
    }
    showToast('Subscribed! Welcome to the add8 family.');
  });

  // --- Stagger Indexing & Safe Scroll Reveal ---
  document.querySelectorAll('.stagger-group').forEach((group) => {
    group.querySelectorAll(':scope > .stagger-item').forEach((item, idx) => {
      item.style.setProperty('--stagger', String(Math.min(idx, 7)));
    });
  });

  const reveals = Array.from(document.querySelectorAll('.reveal'));
  let revealObserver = null;

  function markRevealVisible(el) {
    if (!el || el.classList.contains('is-visible')) return;
    el.classList.add('is-visible');
    revealObserver?.unobserve(el);
    const settleDelay = el.id === 'essentials' ? 1300 : 900;
    setTimeout(() => {
      el.classList.add('is-settled');
    }, settleDelay);
    if (el.id === 'essentials') {
      triggerEssentialsArcShow(false);
    }
  }

  function revealVisibleInViewport() {
    const thresholdY = window.innerHeight * 0.94;
    reveals.forEach((el) => {
      if (el.hidden || el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.height === 0) return;
      if (rect.top < thresholdY && rect.bottom >= -40) {
        markRevealVisible(el);
      }
    });
  }

  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markRevealVisible(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => revealObserver.observe(el));
    revealVisibleInViewport();
  } else {
    reveals.forEach((el) => {
      el.classList.add('is-visible', 'is-settled');
    });
  }

  // --- Sticky Navbar Shadow, Scroll Progress, Back-to-Top & Scroll-Spy ---
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const sectionTargets = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.replace('#', '');
      const el = id ? document.getElementById(id) : null;
      return el ? { id, el, link } : null;
    })
    .filter(Boolean);

  function setActiveNav(activeId) {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.replace('#', '');
      const isActive = targetId === activeId;
      link.classList.toggle('bg-[#342C80]', isActive);
      link.classList.toggle('text-[#FAF8F0]', isActive);
      link.classList.toggle('shadow-sm', isActive);
      link.classList.toggle('text-[#342C80]', !isActive);
    });
  }

  function onScrollUpdate() {
    if (navPillBar) {
      navPillBar.classList.toggle('nav-scrolled', window.scrollY > 12);
    }
    if (scrollProgressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      scrollProgressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', window.scrollY > 480);
    }
    const scrollMarker = window.scrollY + 140;
    let activeId = 'home';
    sectionTargets.forEach((item) => {
      const top = item.el.getBoundingClientRect().top + window.scrollY;
      if (top <= scrollMarker) {
        activeId = item.id;
      }
    });
    setActiveNav(activeId);
    revealVisibleInViewport();
  }

  let scrollRafPending = false;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollRafPending) return;
      scrollRafPending = true;
      requestAnimationFrame(() => {
        scrollRafPending = false;
        onScrollUpdate();
      });
    },
    { passive: true }
  );
  onScrollUpdate();

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- Ultrawide-Safe Trust Marquee Seam Helper ---
  function initTrustMarquee() {
    const marquee = document.getElementById('trust-marquee');
    if (!marquee) return;
    const groups = marquee.querySelectorAll('[data-marquee-group]');
    if (groups.length < 2) return;
    const [group1, group2] = groups;

    if (group1.scrollWidth < window.innerWidth + 120) {
      const originals1 = Array.from(group1.children).map((li) => {
        const clone = li.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        return clone;
      });
      const originals2 = Array.from(group2.children).map((li) => li.cloneNode(true));
      originals1.forEach((node) => group1.appendChild(node));
      originals2.forEach((node) => group2.appendChild(node));
    }
  }

  initTrustMarquee();

  // --- Explore Our Categories Interactivity ---
  function initCategoriesSection() {
    const categoriesData = {
      'superfood-mix': {
        title: 'Superfood Mix',
        badge: 'Ages 2–14 • Bestseller',
        desc: 'Rich chocolate everyday nutrition powered by moringa, amla, algal DHA, prebiotics, and probiotics — with zero refined sugar.',
        img: 'assets/cat-superfood-mix.svg',
        shopPack: '30',
      },
      'kids-gummies': {
        title: 'Kids Gummies',
        badge: 'Coming Soon • Immunity & Zinc',
        desc: 'Chewy fruit-flavored daily multivitamin gummies crafted with clean plant pectin and zero artificial colors for picky eaters.',
        img: 'assets/cat-kids-gummies.svg',
        comingSoon: "You're on the Early Access list for add8 Kids Gummies!",
      },
      'choco-spread': {
        title: 'Choco Spread',
        badge: 'Coming Soon • Clean Breakfast',
        desc: 'Creamy roasted hazelnut and dark cocoa superfood spread sweetened naturally with zero palm oil and zero refined sugar.',
        img: 'assets/cat-choco-spread.svg',
        comingSoon: "You're on the Early Access list for add8 Choco Spread!",
      },
      'active-kids': {
        title: 'Active Kids',
        badge: 'Coming Soon • Stamina & Focus',
        desc: 'Balanced plant energy, electrolytes, and B-vitamins formulated for sporty school days, practice, and active play.',
        img: 'assets/cat-active-kids.svg',
        comingSoon: "You're on the Early Access list for add8 Active Kids!",
      },
      'growth-protein': {
        title: 'Growth Protein',
        badge: 'Coming Soon • Bone & Muscle',
        desc: 'Easy-to-digest milk and plant protein blend enriched with bioavailable calcium and vitamin D3 for steady growth spurts.',
        img: 'assets/cat-growth-protein.svg',
        comingSoon: "You're on the Early Access list for add8 Growth Protein!",
      },
      'moms-care': {
        title: 'Moms Care',
        badge: 'Coming Soon • Maternal Wellness',
        desc: 'Thoughtful iron, folate, protein, and traditional botanical support crafted by Dr. Monisha for busy & expecting moms.',
        img: 'assets/cat-moms-care.svg',
        comingSoon: "You're on the Early Access list for add8 Moms Care!",
      },
      'hydration': {
        title: 'Hydration',
        badge: 'Coming Soon • Citrus Electrolytes',
        desc: 'Refreshing kid-safe electrolyte sachets with real citrus extracts and essential minerals for sunny outdoor play.',
        img: 'assets/cat-hydration.svg',
        comingSoon: "You're on the Early Access list for add8 Hydration!",
      },
      'junior-packs': {
        title: 'Junior Packs',
        badge: 'Ages 2–6 • 15-Day Trial',
        desc: 'Gentle starter sachets calibrated for toddlers and young kids so families can taste-test our superfood blend with ease.',
        img: 'assets/cat-junior-packs.svg',
        shopPack: '15',
      },
    };

    const categoryCards = Array.from(document.querySelectorAll('[data-category]'));
    const categorySpotlight = document.getElementById('category-spotlight');
    const categorySpotlightImg = document.getElementById('category-spotlight-img');
    const categorySpotlightTitle = document.getElementById('category-spotlight-title');
    const categorySpotlightBadge = document.getElementById('category-spotlight-badge');
    const categorySpotlightDesc = document.getElementById('category-spotlight-desc');
    const categorySpotlightCta = document.getElementById('category-spotlight-cta');
    const categoriesToggleBtn = document.getElementById('categories-toggle-btn');
    const categoriesChevronIcon = document.getElementById('categories-chevron-icon');
    let activeCategoryKey = null;

    function setSpotlightOpen(isOpen) {
      if (!categorySpotlight) return;
      categorySpotlight.classList.toggle('is-open', isOpen);
      categorySpotlight.setAttribute('aria-hidden', String(!isOpen));
      categoriesToggleBtn?.setAttribute('aria-expanded', String(isOpen));
      categoriesChevronIcon?.classList.toggle('rotate-180', isOpen);
    }

    function selectCategory(key, openPanel = true) {
      const info = categoriesData[key];
      if (!info) return;
      activeCategoryKey = key;

      categoryCards.forEach((btn) => {
        btn.classList.toggle('is-selected', btn.getAttribute('data-category') === key);
      });

      if (categorySpotlightImg) {
        categorySpotlightImg.src = info.img;
        categorySpotlightImg.alt = `add8 ${info.title}`;
      }
      if (categorySpotlightTitle) categorySpotlightTitle.textContent = info.title;
      if (categorySpotlightBadge) categorySpotlightBadge.textContent = info.badge;
      if (categorySpotlightDesc) categorySpotlightDesc.textContent = info.desc;
      if (categorySpotlightCta) {
        categorySpotlightCta.textContent = info.shopPack ? 'Shop Now' : 'Notify Me on Launch';
      }

      const spotlightCard = categorySpotlight?.firstElementChild;
      if (spotlightCard) {
        spotlightCard.classList.remove('spotlight-swap');
        void spotlightCard.offsetWidth;
        spotlightCard.classList.add('spotlight-swap');
      }

      if (openPanel) {
        setSpotlightOpen(true);
      }
    }

    categoryCards.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-category');
        if (key) selectCategory(key, true);
      });
    });

    categoriesToggleBtn?.addEventListener('click', () => {
      const isCurrentlyOpen = categorySpotlight?.classList.contains('is-open');
      if (isCurrentlyOpen) {
        setSpotlightOpen(false);
      } else {
        selectCategory(activeCategoryKey || 'superfood-mix', true);
      }
    });

    categorySpotlightCta?.addEventListener('click', () => {
      const info = categoriesData[activeCategoryKey || 'superfood-mix'];
      if (!info) return;
      if (info.shopPack && packs[info.shopPack]) {
        selectedPack = info.shopPack;
        shopQty = 1;
        updateShopUI();
        openOverlay(shopSheet);
      } else if (info.comingSoon) {
        showToast(info.comingSoon);
      }
    });
  }

  if (ADD8_FEATURES.categories) {
    initCategoriesSection();
  }

  // --- JSON-Driven Product Cards Catalog ---
  const cartIconMarkup = `
    <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
      <path d="M2.5 3.5h2.6l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h9.3a1.5 1.5 0 0 0 1.4-1.1l1.5-6.8H6.2" />
    </svg>
  `;

  function getAudienceAvatarSvg(type) {
    const hair = type === 'girl' || type === 'mom' ? '#3E1F47' : '#2D1A12';
    const shirt = type === 'girl' ? '#FD6101' : type === 'mom' ? '#7A1E3A' : type === 'toddler' ? '#0C571D' : '#1D6FE8';
    return `
      <svg class="w-4 h-4 shrink-0 rounded-full bg-white" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#FFF4E6" />
        <path d="M5 21c1.2-3.2 3.8-4.8 7-4.8s5.8 1.6 7 4.8" fill="${shirt}" />
        <circle cx="12" cy="10.2" r="4.3" fill="#F4C29F" />
        <path d="M7.6 10c0-3 2-5 4.4-5s4.4 2 4.4 5c-.8-1.4-2.3-2-4.4-2s-3.6.6-4.4 2Z" fill="${hair}" />
        <circle cx="10.6" cy="10.4" r="0.6" fill="#17154A" />
        <circle cx="13.4" cy="10.4" r="0.6" fill="#17154A" />
        <path d="M10.8 12.2c.7.6 1.7.6 2.4 0" stroke="#17154A" stroke-width="0.9" stroke-linecap="round" />
      </svg>
    `;
  }

  async function initProductsCatalog() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    let products = fallbackProducts;
    try {
      const res = await fetch('data/products.json');
      if (res.ok) {
        const parsed = await res.json();
        if (Array.isArray(parsed) && parsed.length > 0) {
          products = parsed;
          catalogProducts = parsed;
          renderCart();
        }
      }
    } catch (_) {
      // Fall back cleanly when opened directly via file://
    }

    let activeFilter = 'all';

    // --- Reusable Horizontal Scroll Rail Controller ---
    function setupHorizontalRail({ track, prevBtn, nextBtn, stepFactor = 0.8, progressThumb = null, progressTrack = null }) {
      if (!track) return () => {};

      function updateControls() {
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        if (prevBtn) prevBtn.disabled = track.scrollLeft <= 2;
        if (nextBtn) nextBtn.disabled = track.scrollLeft >= maxScroll - 2;

        if (progressThumb) {
          if (maxScroll <= 2) {
            if (progressTrack) progressTrack.style.opacity = '0';
          } else {
            if (progressTrack) progressTrack.style.opacity = '1';
            const visibleRatio = Math.max(0.22, Math.min(1, track.clientWidth / track.scrollWidth));
            const thumbWidthPct = visibleRatio * 100;
            const progress = track.scrollLeft / maxScroll;
            const maxShiftPct = ((100 - thumbWidthPct) / thumbWidthPct) * 100;
            progressThumb.style.width = `${thumbWidthPct.toFixed(1)}%`;
            progressThumb.style.transform = `translateX(${(progress * maxShiftPct).toFixed(1)}%)`;
          }
        }
      }

      prevBtn?.addEventListener('click', () => {
        const step = Math.max(260, track.clientWidth * stepFactor);
        track.scrollBy({ left: -step, behavior: 'smooth' });
      });

      nextBtn?.addEventListener('click', () => {
        const step = Math.max(260, track.clientWidth * stepFactor);
        track.scrollBy({ left: step, behavior: 'smooth' });
      });

      // Desktop click-and-drag horizontal scrolling
      let isDown = false;
      let startX = 0;
      let startScrollLeft = 0;
      let hasDragged = false;

      track.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        isDown = true;
        hasDragged = false;
        startX = e.pageX;
        startScrollLeft = track.scrollLeft;
      });

      window.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const dx = e.pageX - startX;
        if (!hasDragged && Math.abs(dx) > 6) {
          hasDragged = true;
          track.classList.add('is-dragging');
        }
        if (hasDragged) {
          track.scrollLeft = startScrollLeft - dx;
        }
      });

      window.addEventListener('mouseup', () => {
        if (!isDown) return;
        isDown = false;
        track.classList.remove('is-dragging');
        if (hasDragged) {
          track.addEventListener(
            'click',
            (ev) => {
              ev.preventDefault();
              ev.stopPropagation();
            },
            { capture: true, once: true }
          );
        }
      });

      track.addEventListener('scroll', updateControls, { passive: true });
      window.addEventListener('resize', updateControls, { passive: true });
      updateControls();
      return updateControls;
    }

    const refreshProductsRail = setupHorizontalRail({
      track: grid,
      prevBtn: document.getElementById('products-prev'),
      nextBtn: document.getElementById('products-next'),
      stepFactor: 0.78,
      progressThumb: document.getElementById('products-scroll-thumb'),
      progressTrack: document.getElementById('products-scroll-track'),
    });

    if (ADD8_FEATURES.categories) {
      setupHorizontalRail({
        track: document.getElementById('categories-track'),
        prevBtn: document.getElementById('categories-prev'),
        nextBtn: document.getElementById('categories-next'),
        stepFactor: 0.75,
      });
    }

    function renderProducts() {
      const list = activeFilter === 'all' ? products : products.filter((p) => p.group === activeFilter);
      grid.innerHTML = list
        .map(
          (p, idx) => `
        <article class="product-card product-card-enter group shrink-0 snap-start w-[276px] sm:w-[292px] lg:w-[300px] xl:w-[306px] rounded-[24px] p-4 sm:p-5 flex flex-col justify-between" style="--card-idx:${Math.min(idx, 5)}">
          <div>
            <div class="product-stage rounded-[18px] p-2.5 flex items-center justify-center overflow-hidden">
              <img src="${p.image}" alt="add8 ${p.name}" loading="lazy"
                class="w-full h-[185px] sm:h-[195px] object-contain transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-1" />
            </div>

            <h3 class="mt-3 font-display text-[17px] sm:text-[18px] lg:text-[20px] font-bold text-[#342C80] leading-snug">${p.name}</h3>
            <p class="mt-0.5 text-[12.5px] sm:text-[13.5px] lg:text-[16px] font-bold text-[#676477]">${p.subtitle}</p>

            <div class="product-audience-pill mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] sm:text-[12.5px] lg:text-[14.5px] font-extrabold">
              ${getAudienceAvatarSvg(p.avatar)}
              <span>${p.audience}</span>
            </div>

            <div class="mt-3 font-ui flex flex-wrap items-center gap-2">
              <span class="text-[20px] lg:text-[22px] font-extrabold text-[#342C80]">₹${Number(p.price).toLocaleString('en-IN')}</span>
              <span class="text-[13px] lg:text-[14.5px] font-bold text-[#676477]/70 line-through">₹${Number(p.mrp).toLocaleString('en-IN')}</span>
              <span class="px-2 py-0.5 rounded-full bg-[#E8F6E3] border border-[#61BB46]/40 text-[11.5px] lg:text-[12.5px] font-extrabold text-[#342C80]">${p.discount}</span>
            </div>
          </div>

          <button type="button" data-add-product="${p.id}"
            class="product-add-btn btn-sheen mt-4 w-full py-2.5 rounded-full font-display font-bold text-[13.5px] lg:text-[15.5px] flex items-center justify-center gap-2 active:scale-[0.98]">
            ${cartIconMarkup}
            <span>Add to Cart</span>
          </button>
        </article>
      `
        )
        .join('');

      grid.querySelectorAll('.product-card-enter').forEach((card) => {
        const clearEnter = () => card.classList.remove('product-card-enter');
        card.addEventListener('animationend', clearEnter, { once: true });
        setTimeout(clearEnter, 900);
      });

      grid.querySelectorAll('[data-add-product]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-add-product');
          const product = products.find((item) => item.id === id);
          if (!product) return;

          addCatalogProductToCart(product, 1);

          btn.classList.add('is-added');
          btn.innerHTML = '<span>Added to Cart ✓</span>';
          setTimeout(() => {
            btn.classList.remove('is-added');
            btn.innerHTML = `${cartIconMarkup}<span>Add to Cart</span>`;
          }, 1200);
        });
      });

      refreshProductsRail();
    }

    if (ADD8_FEATURES.categories) {
      document.querySelectorAll('[data-product-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFilter = btn.getAttribute('data-product-filter') || 'all';
          document.querySelectorAll('[data-product-filter]').forEach((b) => {
            b.classList.toggle('is-active', b === btn);
          });
          grid.scrollTo({ left: 0, behavior: 'smooth' });
          renderProducts();
        });
      });
    }

    renderProducts();
    requestAnimationFrame(refreshProductsRail);
  }

  initProductsCatalog();

  // Initial cart render
  renderCart();
});
