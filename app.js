(() => {
  'use strict';

  /* ---------------------------------------------------------
   * FEATURE FLAGS
   * --------------------------------------------------------- */
  const DEFAULT_FEATURES = {
    categories: false,
    placeOrder: false,
  };
  const ADD8_FEATURES = {
    ...DEFAULT_FEATURES,
    ...(window.ADD8_FEATURES || {}),
  };

  function applyCategoryFeatureFlag() {
    const enabled = Boolean(ADD8_FEATURES.categories);
    document.documentElement.dataset.categoriesEnabled = String(enabled);
    const catSection = document.getElementById('categories');
    if (catSection) {
      catSection.hidden = !enabled;
      catSection.setAttribute('aria-hidden', String(!enabled));
    }
  }

  /* ---------------------------------------------------------
   * STATIC STOREFRONT DATA
   * --------------------------------------------------------- */
  const FALLBACK_PRODUCTS = [
    {
      id: 'add8-superfood-chocolate-3-7',
      name: 'Superfood Drink Mix',
      flavour: 'Chocolate',
      subtitle: 'Chocolate \u2022 10 g sachet \u2022 15 Sachets',
      audience: 'Kids \u2022 3\u20137 Yrs',
      avatar: 'toddler',
      price: 749,
      mrp: 849,
      discount: '12% off',
      category: 'superfood-mix',
      group: '3-7',
      badge: 'Most loved',
      image: 'assets/prod-superfood-choco.svg',
    },
    {
      id: 'add8-superfood-vanilla-3-7',
      name: 'Superfood Drink Mix',
      flavour: 'Vanilla',
      subtitle: 'Vanilla \u2022 10 g sachet \u2022 15 Sachets',
      audience: 'Kids \u2022 3\u20137 Yrs',
      avatar: 'toddler',
      price: 749,
      mrp: 849,
      discount: '12% off',
      category: 'superfood-mix',
      group: '3-7',
      image: 'assets/prod-superfood-vanilla.svg',
    },
    {
      id: 'add8-superfood-strawberry-3-7',
      name: 'Superfood Drink Mix',
      flavour: 'Strawberry',
      subtitle: 'Strawberry \u2022 10 g sachet \u2022 15 Sachets',
      audience: 'Kids \u2022 3\u20137 Yrs',
      avatar: 'toddler',
      price: 749,
      mrp: 849,
      discount: '12% off',
      category: 'superfood-mix',
      group: '3-7',
      image: 'assets/prod-superfood-strawberry.svg',
    },
    {
      id: 'add8-superfood-chocolate-8-12',
      name: 'Superfood Drink Mix',
      flavour: 'Chocolate',
      subtitle: 'Chocolate \u2022 15 g sachet \u2022 30 Sachets',
      audience: 'Kids \u2022 8\u201312 Yrs',
      avatar: 'boy',
      price: 1299,
      mrp: 1499,
      discount: '13% off',
      category: 'superfood-mix',
      group: '8-12',
      badge: 'Most loved',
      image: 'assets/prod-superfood-choco.svg',
    },
    {
      id: 'add8-superfood-vanilla-8-12',
      name: 'Superfood Drink Mix',
      flavour: 'Vanilla',
      subtitle: 'Vanilla \u2022 15 g sachet \u2022 30 Sachets',
      audience: 'Kids \u2022 8\u201312 Yrs',
      avatar: 'boy',
      price: 1299,
      mrp: 1499,
      discount: '13% off',
      category: 'superfood-mix',
      group: '8-12',
      image: 'assets/prod-superfood-vanilla.svg',
    },
    {
      id: 'add8-superfood-strawberry-8-12',
      name: 'Superfood Drink Mix',
      flavour: 'Strawberry',
      subtitle: 'Strawberry \u2022 15 g sachet \u2022 30 Sachets',
      audience: 'Kids \u2022 8\u201312 Yrs',
      avatar: 'boy',
      price: 1299,
      mrp: 1499,
      discount: '13% off',
      category: 'superfood-mix',
      group: '8-12',
      image: 'assets/prod-superfood-strawberry.svg',
    },
  ];

  const PACK_CATALOG = {
    15: {
      id: 'add8-superfood-chocolate-3-7',
      label: '15 sachets',
      sub: '15-day trial pack',
      price: 749,
    },
    30: {
      id: 'add8-superfood-chocolate-8-12',
      label: '30 sachets',
      sub: '30-day pack',
      price: 1299,
    },
  };

  const UPSELL_ADDONS = [
    {
      id: 'add8-superfood-vanilla-3-7',
      title: 'Vanilla Trial Pack',
      meta: '15 sachets \u2022 Mild creamy taste',
      tag: 'Sibling Fave',
      price: 749,
      mrp: 849,
      image: 'assets/prod-superfood-vanilla.svg',
    },
    {
      id: 'add8-superfood-strawberry-3-7',
      title: 'Strawberry Trial Pack',
      meta: '15 sachets \u2022 Natural berry blend',
      tag: 'New',
      price: 749,
      mrp: 849,
      image: 'assets/prod-superfood-strawberry.svg',
    },
  ];

  const COUPONS = [
    {
      code: 'ADD8FIRST',
      title: '10% Off First Order',
      desc: 'Save 10% up to \u20B9250 on orders above \u20B9599',
      type: 'percent',
      value: 10,
      maxDiscount: 250,
      minOrder: 599,
    },
    {
      code: 'SUPER150',
      title: 'Flat \u20B9150 Off',
      desc: 'Instant \u20B9150 off on orders above \u20B91,199',
      type: 'flat',
      value: 150,
      minOrder: 1199,
    },
    {
      code: 'GROW20',
      title: '20% Family Pack Off',
      desc: 'Save 20% up to \u20B9500 on orders above \u20B91,799',
      type: 'percent',
      value: 20,
      maxDiscount: 500,
      minOrder: 1799,
    },
  ];

  const ESSENTIALS = {
    nutrition: {
      title: 'Nutrition',
      badge: 'Everyday nourishment',
      desc: 'The everyday goodness a growing body runs on, from greens, fruit and Indian superfoods like moringa and amla.',
    },
    growth: {
      title: 'Growth',
      badge: 'Healthy development',
      desc: 'Vitamin D3, K2, calcium and magnesium to support healthy bones and development, at their own pace.',
    },
    immunity: {
      title: 'Immunity',
      badge: 'Immune-system support',
      desc: 'Vitamins C, D, A and E with zinc and selenium, to support normal immune function all through the school term.',
    },
    energy: {
      title: 'Energy',
      badge: 'Active childhood',
      desc: 'B vitamins that help turn food into usable energy for school, sport and play.',
    },
    learning: {
      title: 'Learning',
      badge: 'Cognitive development',
      desc: 'Vegetarian algal DHA, B vitamins and iodine for curious, growing minds.',
    },
    happiness: {
      title: 'Happiness',
      badge: 'Emotional wellbeing',
      desc: 'A treat-like taste and a small daily ritual they look forward to.',
    },
    care: {
      title: 'Care',
      badge: 'Everyday protection',
      desc: 'Prebiotic fibre, three probiotic strains and a clean label with no refined sugar.',
    },
  };

  const ESSENTIAL_KEYS = ['nutrition', 'growth', 'immunity', 'energy', 'learning', 'happiness', 'care'];

  const ESSENTIAL_LOOP = {
    nutrition: 'body',
    growth: 'body',
    immunity: 'body',
    care: 'body',
    energy: 'mind',
    learning: 'mind',
    happiness: 'mind',
  };

  const ESSENTIAL_INGREDIENT = {
    nutrition: 'moringa',
    growth: 'vitamins',
    immunity: 'vitamins',
    energy: 'vitamins',
    learning: 'dha',
    happiness: 'probiotics',
    care: 'probiotics',
  };

  const SCOOP_PILLARS = [
    {
      key: 'moringa',
      pillar: 'Superfood',
      name: 'Moringa & Amla',
      copy: 'Traditional Indian superfoods rich in natural vitamin C, plant iron, and gentle antioxidants for resilient daily immunity.',
      dose: '250 mg per sachet',
      img: 'assets/ing-moringa-amla.png',
      supports: ['nutrition', 'immunity', 'energy'],
      story: [
        'Traditional Indian superfoods standardised cleanly for young palates without bitter herbal aftertaste.',
        'Delivers plant phytonutrients alongside natural vitamin C that works hand-in-hand with iron absorption.',
      ],
    },
    {
      key: 'dha',
      pillar: 'Cognitive',
      name: 'Algal DHA (Omega-3)',
      copy: '100% vegetarian microalgae Omega-3 crafted to nourish focus, memory, and bright growing minds \u2014 with zero fishy taste.',
      dose: '40 mg per sachet',
      img: 'assets/ing-algal-dha.png',
      supports: ['learning', 'growth'],
      story: [
        'Pure vegetarian microalgae source \u2014 zero fishy smell, zero heavy-metal risk.',
        'Micro-encapsulated powder disperses evenly into warm or chilled milk with gentle stirring.',
      ],
    },
    {
      key: 'probiotics',
      pillar: 'Digestive',
      name: 'Prebiotics + Probiotics',
      copy: 'Gentle chicory-root fibre paired with 1B active kid-friendly cultures for calm tummies and smoother nutrient absorption.',
      dose: '1.5 g fibre + 1B CFU',
      img: 'assets/ing-probiotics.png',
      supports: ['nutrition', 'happiness', 'care'],
      story: [
        'Gentle chicory-root inulin feeds beneficial gut flora without harsh bulking.',
        'Spore-forming friendly cultures stay stable in dry nitrogen-flushed sachets until mixed into milk.',
      ],
    },
    {
      key: 'vitamins',
      pillar: 'Immunity',
      name: 'Vitamins & Minerals',
      copy: '14 age-calibrated micronutrients including vitamin D3, calcium, iron, and zinc for steady bones and all-day energy.',
      dose: '14 vitamins & minerals',
      img: 'assets/ing-vitamins-minerals.png',
      supports: ['immunity', 'growth', 'energy', 'care'],
      story: [
        'Formulated specifically for 3\u20137 and 8\u201312 age nutritional requirements without megadoses.',
        'Includes Vitamin D3 + K2, Zinc, Iron, Iodine and full B-complex for balanced daily resilience.',
      ],
    },
  ];

  const BENEFIT_LABELS = {
    nutrition: 'Nutrition',
    growth: 'Growth',
    immunity: 'Immunity',
    energy: 'Energy',
    learning: 'Learning',
    happiness: 'Happiness',
    care: 'Care',
  };

  const STUDIO_FLAVOURS = {
    chocolate: {
      name: 'Chocolate',
      tagline: 'Real cocoa',
      image: 'assets/prod-superfood-choco.svg',
      stop1: '#B06B47',
      stop2: '#6A3820',
      wave: '#D59876',
      foam: '#F6DFC9',
      aura: '#FDF49B',
    },
    vanilla: {
      name: 'Vanilla',
      tagline: 'Creamy bean',
      image: 'assets/prod-superfood-vanilla.svg',
      stop1: '#FFF5CA',
      stop2: '#E3C376',
      wave: '#FFFBE4',
      foam: '#FFFFFF',
      aura: '#FDF49B',
    },
    strawberry: {
      name: 'Strawberry',
      tagline: 'Real berry',
      image: 'assets/prod-superfood-strawberry.svg',
      stop1: '#FFC0D3',
      stop2: '#E46A92',
      wave: '#FFE0EA',
      foam: '#FFF5F8',
      aura: '#FFD9E6',
    },
  };

  const STUDIO_GOALS = {
    immunity: {
      label: 'Immunity',
      spotlight: 'Amla + Vitamins C, D & Zinc',
      timing: 'Ideal with morning breakfast milk.',
    },
    focus: {
      label: 'Brain Focus',
      spotlight: 'Vegan Algal DHA + B-Vitamins & Iodine',
      timing: 'Great before school or study time.',
    },
    tummy: {
      label: 'Happy Tummy',
      spotlight: '1.5 g Prebiotic Fibre + 1B Probiotics',
      timing: 'Gentle everyday gut comfort.',
    },
    growth: {
      label: 'Daily Growth',
      spotlight: 'Moringa Leaf + Calcium, D3 & K2',
      timing: 'Best after active afternoon play.',
    },
  };

  /* Shopify Basic Plan Ajax Cart & Native Discount Bridge */
  window.ADD8_SHOPIFY_BRIDGE = {
    isShopifyRuntime() {
      return Boolean(window.Shopify && window.Shopify.routes && window.ADD8_SHOPIFY_VARIANTS);
    },
    async addItems(items, discountCode) {
      if (!this.isShopifyRuntime()) return false;
      const root = (window.Shopify.routes && window.Shopify.routes.root) || '/';
      const variantMap = window.ADD8_SHOPIFY_VARIANTS || {};
      const payloadItems = items
        .map((entry) => ({
          id: variantMap[entry.productId],
          quantity: entry.qty,
          properties: entry.shopifyProperties || {},
        }))
        .filter((entry) => Boolean(entry.id));

      if (!payloadItems.length) return false;
      const res = await fetch(`${root}cart/add.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: payloadItems }),
      });
      if (!res.ok) throw new Error('Shopify cart add failed');
      window.location.href = discountCode
        ? `${root}discount/${encodeURIComponent(discountCode)}?redirect=/cart`
        : `${root}cart`;
      return true;
    },
  };

  /* ---------------------------------------------------------
   * DOM & STATE
   * --------------------------------------------------------- */
  const CART_STORAGE_KEY = 'add8_cart_v2';
  const COUPON_STORAGE_KEY = 'add8_coupon_v2';

  let products = [...FALLBACK_PRODUCTS];
  let activeAgeGroup = '3-7';
  let activeEssential = 'nutrition';
  let activePillarKey = 'moringa';
  let wheelTurn = 0;
  let lastFocusedTrigger = null;

  let cart = loadJSON(CART_STORAGE_KEY, []);
  let lastAddedCartKey = null;
  let cartOpenTimer = null;
  let cartBillExpanded = false;
  let appliedCouponCode = loadJSON(COUPON_STORAGE_KEY, null);
  let selectedPack = 30;
  let quickShopQty = 1;
  let deliveryMethod = 'standard';
  let paymentMethod = 'upi';
  let essAutoTimer = null;
  let essUserInteracted = false;

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage failure in private browsing
    }
  }

  function formatINR(amount) {
    return '\u20B9' + Number(Math.round(amount || 0)).toLocaleString('en-IN');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------------------------------------------------------
   * TOAST NOTIFICATION
   * --------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  /* ---------------------------------------------------------
   * OVERLAY & DIALOG CONTROLLER
   * --------------------------------------------------------- */
  const backdrop = document.getElementById('overlay-backdrop');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const shopSheet = document.getElementById('shop-sheet');
  const cartDrawer = document.getElementById('cart-drawer');
  const storyModal = document.getElementById('story-modal');
  const checkoutModal = document.getElementById('checkout-modal');
  const OVERLAY_ELEMENTS = [mobileDrawer, shopSheet, cartDrawer, storyModal, checkoutModal];

  const desktopShopBtn = document.getElementById('desktop-shop-btn');
  const desktopShopMenu = document.getElementById('desktop-shop-menu');
  const desktopShopChevron = document.getElementById('desktop-shop-chevron');
  const searchBtn = document.getElementById('search-toggle-btn');
  const searchPanel = document.getElementById('search-panel');

  function setDesktopDropdown(open) {
    if (!desktopShopMenu || !desktopShopBtn) return;
    desktopShopMenu.classList.toggle('is-open', open);
    desktopShopMenu.inert = !open;
    desktopShopBtn.setAttribute('aria-expanded', String(open));
    if (desktopShopChevron) {
      desktopShopChevron.style.transform = open ? 'rotate(180deg)' : '';
    }
  }

  function setSearchPanel(open) {
    if (!searchPanel || !searchBtn) return;
    searchPanel.classList.toggle('is-open', open);
    searchPanel.inert = !open;
    searchBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      const inp = document.getElementById('search-input');
      if (inp) setTimeout(() => inp.focus(), 60);
    }
  }

  function setCartBillExpanded(expanded) {
    cartBillExpanded = Boolean(expanded);
    const panel = document.getElementById('cart-bill-panel');
    const toggle = document.getElementById('cart-bill-toggle');
    const hint = document.getElementById('cart-bill-toggle-hint');
    if (panel) {
      panel.classList.toggle('is-open', cartBillExpanded);
      panel.setAttribute('aria-hidden', String(!cartBillExpanded));
    }
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(cartBillExpanded));
    }
    if (hint) {
      hint.textContent = cartBillExpanded ? 'Hide bill' : 'View bill';
    }
  }

  function closeAllOverlays(restoreFocus = false) {
    clearTimeout(cartOpenTimer);
    cartOpenTimer = null;
    setCartBillExpanded(false);
    OVERLAY_ELEMENTS.forEach((el) => {
      if (!el) return;
      el.classList.remove('is-open');
      el.inert = true;
      el.setAttribute('aria-hidden', 'true');
    });
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    setDesktopDropdown(false);
    setSearchPanel(false);
    if (restoreFocus && lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  function openOverlay(target, triggerEl = null) {
    if (!target) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    OVERLAY_ELEMENTS.forEach((el) => {
      if (!el) return;
      const isTarget = el === target;
      el.classList.toggle('is-open', isTarget);
      el.inert = !isTarget;
      el.setAttribute('aria-hidden', String(!isTarget));
    });
    setDesktopDropdown(false);
    setSearchPanel(false);
    if (backdrop) backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    const focusTarget = target.querySelector('button, input, [href]');
    if (focusTarget) setTimeout(() => focusTarget.focus(), 80);
  }

  /* ---------------------------------------------------------
   * HEADER, SEARCH & NAVIGATION
   * --------------------------------------------------------- */
  function initNavigation() {
    const navBar = document.getElementById('nav-pill-bar');
    const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
    const sections = navLinks
      .map((link) => ({ link, el: document.getElementById(link.dataset.section || '') }))
      .filter((item) => item.el);

    function syncNavScroll() {
      if (navBar) {
        navBar.classList.toggle('nav-scrolled', window.scrollY > 18);
      }
      const backToTop = document.getElementById('back-to-top-btn');
      if (backToTop) {
        backToTop.classList.toggle('is-visible', window.scrollY > 420);
      }
      const triggerY = window.scrollY + 180;
      let activeId = '';
      for (const s of sections) {
        if (s.el.offsetTop <= triggerY) activeId = s.el.id;
      }
      navLinks.forEach((link) => {
        const isCurrent = link.dataset.section === activeId;
        link.classList.toggle('bg-[#342C80]', isCurrent);
        link.classList.toggle('text-[#FDF49B]', isCurrent);
        link.classList.toggle('text-[#342C80]', !isCurrent);
        link.classList.toggle('hover:bg-[#DFDEEF]', !isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }

    window.addEventListener('scroll', syncNavScroll, { passive: true });
    syncNavScroll();

    if (desktopShopBtn && desktopShopMenu) {
      desktopShopBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextOpen = !desktopShopMenu.classList.contains('is-open');
        setSearchPanel(false);
        setDesktopDropdown(nextOpen);
      });
    }

    if (searchBtn && searchPanel) {
      searchBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextOpen = !searchPanel.classList.contains('is-open');
        setDesktopDropdown(false);
        setSearchPanel(nextOpen);
      });
    }

    document.addEventListener('click', (e) => {
      const wrapper = document.getElementById('desktop-shop-wrapper');
      if (wrapper && !wrapper.contains(e.target)) {
        setDesktopDropdown(false);
      }
      if (
        searchPanel &&
        searchPanel.classList.contains('is-open') &&
        !searchPanel.contains(e.target) &&
        e.target !== searchBtn &&
        !searchBtn?.contains(e.target)
      ) {
        setSearchPanel(false);
      }
    });

    // Search routing
    function handleSearchQuery(raw) {
      const q = (raw || '').trim().toLowerCase();
      if (!q) return;
      closeAllOverlays(false);

      if (q.includes('8-12') || q.includes('8\u201312') || q.includes('30')) {
        setActiveAgeGroup('8-12');
        scrollToId('products');
        return;
      }
      if (q.includes('3-7') || q.includes('3\u20137') || q.includes('15') || q.includes('vanilla') || q.includes('strawberry') || q.includes('choco') || q.includes('sachet')) {
        setActiveAgeGroup('3-7');
        scrollToId('products');
        return;
      }
      if (q.includes('essential') || q.includes('sugar') || q.includes('promise')) {
        scrollToId('essentials');
        return;
      }
      if (q.includes('moringa') || q.includes('dha') || q.includes('probiotic') || q.includes('vitamin') || q.includes('scoop') || q.includes('ingredient')) {
        scrollToId('scoop-science');
        return;
      }
      if (q.includes('monisha') || q.includes('founder') || q.includes('doctor') || q.includes('story')) {
        scrollToId('our-story');
        return;
      }
      if (q.includes('ritual') || q.includes('milk') || q.includes('stir') || q.includes('how')) {
        scrollToId('how-it-works');
        return;
      }
      if (q.includes('faq') || q.includes('safe') || q.includes('age')) {
        scrollToId('faqs');
        return;
      }
      scrollToId('products');
    }

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleSearchQuery(searchInput.value);
        }
      });
    }

    const drawerSearchInput = document.getElementById('drawer-search-input');
    if (drawerSearchInput) {
      drawerSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleSearchQuery(drawerSearchInput.value);
        }
      });
    }

    document.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeAllOverlays(false);
        scrollToId(btn.dataset.jump);
      });
    });

    // Mobile drawer controls
    document.getElementById('menu-open-btn')?.addEventListener('click', (e) => {
      openOverlay(mobileDrawer, e.currentTarget);
    });
    document.getElementById('menu-close-btn')?.addEventListener('click', () => closeAllOverlays(true));

    document.querySelectorAll('[data-drawer-link]').forEach((link) => {
      link.addEventListener('click', () => {
        closeAllOverlays(false);
      });
    });

    const drawerShopToggle = document.getElementById('drawer-shop-toggle');
    const drawerShopSub = document.getElementById('drawer-shop-sub');
    const drawerShopChevron = document.getElementById('drawer-shop-chevron');
    if (drawerShopToggle && drawerShopSub) {
      drawerShopToggle.addEventListener('click', () => {
        const nextOpen = drawerShopSub.classList.contains('hidden');
        drawerShopSub.classList.toggle('hidden', !nextOpen);
        drawerShopToggle.setAttribute('aria-expanded', String(nextOpen));
        if (drawerShopChevron) drawerShopChevron.style.transform = nextOpen ? 'rotate(180deg)' : '';
      });
    }

    // Account & footer info triggers
    document.getElementById('profile-btn')?.addEventListener('click', () => {
      showToast('Parent account portal coming soon!');
    });
    document.getElementById('drawer-profile-btn')?.addEventListener('click', () => {
      closeAllOverlays(false);
      showToast('Parent account portal coming soon!');
    });

    document.querySelectorAll('[data-toast]').forEach((btn) => {
      btn.addEventListener('click', () => showToast(btn.dataset.toast));
    });

    backdrop?.addEventListener('click', () => closeAllOverlays(true));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays(true);
    });

    document.getElementById('back-to-top-btn')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  function scrollToId(id) {
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  /* ---------------------------------------------------------
   * PRODUCTS SECTION (3-7 vs 8-12 AGE GROUPS)
   * --------------------------------------------------------- */
  function getProductById(id) {
    return products.find((p) => p.id === id) || FALLBACK_PRODUCTS.find((p) => p.id === id) || FALLBACK_PRODUCTS[0];
  }

  function setActiveAgeGroup(group) {
    activeAgeGroup = group === '8-12' ? '8-12' : '3-7';
    document.querySelectorAll('[data-age-filter]').forEach((btn) => {
      const isSelected = btn.dataset.ageFilter === activeAgeGroup;
      btn.setAttribute('aria-pressed', String(isSelected));
    });
    renderProducts(true);
  }

  function renderProducts(animate = false) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    const visible = products.filter((p) => p.group === activeAgeGroup);
    if (animate) {
      grid.classList.remove('tab-content-enter');
      void grid.offsetWidth;
      grid.classList.add('tab-content-enter');
    }

    grid.innerHTML = visible
      .map((p, idx) => {
        const badgeMarkup =
          idx === 0 || p.badge === 'Most loved'
            ? `<span class="product-burst absolute -top-2 -left-1 z-10 grid place-items-center w-16 h-16 sm:w-[84px] sm:h-[84px] text-brand-custard">
                <svg class="absolute inset-0 w-full h-full fill-brand-berry" viewBox="0 0 92 92" aria-hidden="true">
                  <path d="M46 0L54.2 9.9L66 4.6L69.1 17.1L82 17.3L79.3 29.9L90.8 35.8L83 46L90.8 56.2L79.3 62.1L82 74.7L69.1 74.9L66 87.4L54.2 82.1L46 92L37.8 82.1L26 87.4L22.9 74.9L10 74.7L12.7 62.1L1.2 56.2L9 46L1.2 35.8L12.7 29.9L10 17.3L22.9 17.1L26 4.6L37.8 9.9Z"></path>
                </svg>
                <span class="relative -rotate-[8deg] text-[13px] leading-none sm:text-[15px]">Most<br>loved</span>
              </span>`
            : '';

        return `<article style="--stagger:${idx}" class="product-card stagger-item flex w-[58%] shrink-0 snap-start flex-col items-center text-center sm:w-auto">
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="group block w-full rounded-[24px] sm:rounded-[28px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-blue focus-visible:outline-offset-2">
            <div class="product-stage relative w-full rounded-[24px] bg-brand-cream p-2 sm:rounded-[28px] sm:p-3 transition-transform duration-200 group-hover:-translate-y-0.5">
              ${badgeMarkup}
              <img src="${p.image}" alt="add8 ${p.name}, ${p.subtitle}" width="320" height="230" loading="lazy" class="w-full aspect-[32/23] object-contain" />
              <span class="pdp-card-peek pointer-events-none hidden sm:inline-flex items-center gap-1 absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-paper/95 border border-brand-line px-3 py-1 text-[13px] leading-none text-brand-blue shadow-sm opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">View details →</span>
            </div>
            <h3 class="mt-3 text-[20px] leading-[1.15] text-brand-blue group-hover:text-brand-green transition-colors sm:mt-4 sm:text-[22px]">${p.name}</h3>
          </a>
          <p class="mt-1.5 text-[16px] leading-[1.2] text-brand-brown">${p.subtitle}</p>
          <p class="mt-1.5 mb-2.5 flex flex-wrap items-baseline justify-center gap-x-2 sm:mt-2 sm:mb-3.5 sm:gap-x-2.5">
            <span class="text-[22px] text-brand-blue">${formatINR(p.price)}</span>
            <s class="text-base text-brand-brown">${formatINR(p.mrp)}</s>
            <span class="text-base text-brand-brown">${p.discount || ''}</span>
          </p>
          <button type="button" data-add-product="${p.id}" aria-label="Add ${p.name}, ${p.subtitle} to cart"
            class="product-add-btn mt-auto w-full max-w-[260px] min-h-12 px-6 rounded-full text-[19px] press">
            <span class="label-swap">
              <span data-shown="true" aria-hidden="false">Add to cart</span>
              <span data-shown="false" aria-hidden="true">Added to cart \u2713</span>
            </span>
          </button>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-add-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prod = getProductById(btn.dataset.addProduct);
        addToCart(prod.id, 1, true, null, btn, 280);

        const spans = btn.querySelectorAll('.label-swap > span');
        if (spans.length === 2) {
          spans[0].setAttribute('data-shown', 'false');
          spans[0].setAttribute('aria-hidden', 'true');
          spans[1].setAttribute('data-shown', 'true');
          spans[1].setAttribute('aria-hidden', 'false');
          btn.classList.add('is-added');
          clearTimeout(btn._addedTimer);
          btn._addedTimer = setTimeout(() => {
            spans[0].setAttribute('data-shown', 'true');
            spans[0].setAttribute('aria-hidden', 'false');
            spans[1].setAttribute('data-shown', 'false');
            spans[1].setAttribute('aria-hidden', 'true');
            btn.classList.remove('is-added');
          }, 1400);
        }
      });
    });

    syncProductMobileDots();
  }

  function syncProductMobileDots() {
    const grid = document.getElementById('products-grid');
    const dotsWrap = document.getElementById('products-mobile-dots');
    if (!grid || !dotsWrap) return;
    const dots = Array.from(dotsWrap.querySelectorAll('i'));
    const firstCard = grid.firstElementChild;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 14 : 1;
    const activeIdx = Math.min(dots.length - 1, Math.max(0, Math.round(grid.scrollLeft / (step || 1))));
    dots.forEach((dot, idx) => {
      dot.classList.toggle('bg-brand-blue', idx === activeIdx);
      dot.classList.toggle('bg-brand-cream', idx !== activeIdx);
    });
  }

  function initProductsSection() {
    document.querySelectorAll('[data-age-filter]').forEach((btn) => {
      btn.addEventListener('click', () => setActiveAgeGroup(btn.dataset.ageFilter));
    });
    const grid = document.getElementById('products-grid');
    if (grid) {
      grid.addEventListener('scroll', syncProductMobileDots, { passive: true });
    }

    fetch('data/products.json')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          products = data;
          window.dispatchEvent(new CustomEvent('add8:products-ready', { detail: products }));
        }
      })
      .catch(() => {})
      .finally(() => renderProducts(false));

    renderProducts(false);
  }

  /* ---------------------------------------------------------
   * THE 7 ESSENTIALS: "THE INFINITE 8"
   * --------------------------------------------------------- */
  function setActiveEssential(key, animate = true) {
    if (!ESSENTIALS[key]) return;
    activeEssential = key;

    const data = ESSENTIALS[key];
    const stage = document.getElementById('ess8-stage');
    const titleEl = document.getElementById('essential-title');
    const badgeEl = document.getElementById('essential-badge');
    const descEl = document.getElementById('essential-desc');
    const iconWrap = document.getElementById('essential-icon-wrap');
    const detailEl = document.getElementById('essential-detail');

    if (stage) {
      stage.dataset.loop = ESSENTIAL_LOOP[key] || 'body';
    }
    if (titleEl) titleEl.textContent = data.title;
    if (badgeEl) badgeEl.textContent = data.badge;
    if (descEl) descEl.textContent = data.desc;

    let sourceSvg = null;
    document.querySelectorAll('.ess8-bead[data-essential]').forEach((btn) => {
      const match = btn.dataset.essential === key;
      btn.setAttribute('aria-pressed', String(match));
      if (match && !sourceSvg) sourceSvg = btn.querySelector('svg');
    });

    document.querySelectorAll('[data-essential-dot]').forEach((dot) => {
      const isCurrent = dot.dataset.essentialDot === key;
      dot.classList.toggle('is-active', isCurrent);
      dot.setAttribute('aria-current', String(isCurrent));
    });

    if (iconWrap) {
      iconWrap.className = `ess8-panel-icon tone-${key}`;
      if (sourceSvg) {
        iconWrap.replaceChildren(sourceSvg.cloneNode(true));
      }
    }

    if (detailEl && animate) {
      detailEl.classList.remove('detail-animate');
      void detailEl.offsetWidth;
      detailEl.classList.add('detail-animate');
    }
  }

  function initEssentials() {
    const essSection = document.getElementById('essentials');
    if (!essSection) return;
    const stage = document.getElementById('ess8-stage');
    const prevBtn = document.getElementById('ess8-prev');
    const nextBtn = document.getElementById('ess8-next');
    const seeInsideBtn = document.getElementById('essential-see-inside');

    let essTourDone = false;
    let essTourPaused = false;
    let essTourSteps = 0;

    function stopTour(permanently = false) {
      clearInterval(essAutoTimer);
      essAutoTimer = null;
      if (permanently) {
        essUserInteracted = true;
        essTourDone = true;
      }
    }

    function startTour() {
      if (essAutoTimer || essUserInteracted || essTourDone || essTourPaused || prefersReducedMotion() || document.hidden) {
        return;
      }
      essAutoTimer = setInterval(() => {
        if (essUserInteracted || essTourDone || essTourPaused) {
          stopTour(false);
          return;
        }
        const nextIdx = (ESSENTIAL_KEYS.indexOf(activeEssential) + 1) % ESSENTIAL_KEYS.length;
        setActiveEssential(ESSENTIAL_KEYS[nextIdx], true);
        essTourSteps += 1;
        if (essTourSteps >= ESSENTIAL_KEYS.length - 1) {
          stopTour(true);
        }
      }, 2500);
    }

    function stepEssential(delta) {
      stopTour(true);
      const count = ESSENTIAL_KEYS.length;
      const idx = ESSENTIAL_KEYS.indexOf(activeEssential);
      setActiveEssential(ESSENTIAL_KEYS[(idx + delta + count) % count], true);
    }

    document.querySelectorAll('.ess8-bead[data-essential]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopTour(true);
        setActiveEssential(btn.dataset.essential, true);
      });
    });

    document.querySelectorAll('[data-essential-dot]').forEach((dot) => {
      dot.addEventListener('click', () => {
        stopTour(true);
        setActiveEssential(dot.dataset.essentialDot, true);
      });
    });

    prevBtn?.addEventListener('click', () => stepEssential(-1));
    nextBtn?.addEventListener('click', () => stepEssential(1));

    seeInsideBtn?.addEventListener('click', () => {
      stopTour(true);
      const pillarKey = ESSENTIAL_INGREDIENT[activeEssential] || 'moringa';
      if (typeof setActiveScoopPillar === 'function') {
        setActiveScoopPillar(pillarKey);
      }
      scrollToId('scoop-science');
    });

    if (stage) {
      const pause = () => {
        essTourPaused = true;
        stopTour(false);
      };
      const resume = () => {
        essTourPaused = false;
        if (!essUserInteracted && !essTourDone) startTour();
      };
      stage.addEventListener('mouseenter', pause);
      stage.addEventListener('mouseleave', resume);
      stage.addEventListener('focusin', pause);
      stage.addEventListener('focusout', resume);
    }

    const memory = navigator.deviceMemory;
    const allowIdleBob = !prefersReducedMotion() && (memory === undefined || memory > 2);

    if (stage && 'IntersectionObserver' in window) {
      const stageObs = new IntersectionObserver(([entry]) => {
        if (allowIdleBob) {
          stage.dataset.idle = entry.isIntersecting ? 'on' : 'off';
        }
        if (entry.isIntersecting) {
          startTour();
        } else {
          stopTour(false);
        }
      });
      stageObs.observe(stage);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopTour(false);
        else if (essSection && stage.dataset.idle === 'on') startTour();
      });
    } else if (essSection && allowIdleBob && stage) {
      stage.dataset.idle = 'on';
    }

    setActiveEssential(activeEssential, false);
  }

  /* ---------------------------------------------------------
   * WHAT'S INSIDE EVERY ADD8 SACHET (ORBIT + MOBILE WHEEL)
   * --------------------------------------------------------- */
  let scoopStepRotation = 0;
  let scoopAutoRunning = false;

  function restartScoopProgressBar() {
    const scoopSection = document.getElementById('scoop-science');
    if (!scoopSection) return;
    scoopSection.classList.remove('is-auto-running');
    if (scoopAutoRunning && !prefersReducedMotion()) {
      void scoopSection.offsetWidth;
      scoopSection.classList.add('is-auto-running');
    }
  }

  function setActiveScoopPillar(key) {
    const pillar = SCOOP_PILLARS.find((p) => p.key === key) || SCOOP_PILLARS[0];
    const changed = pillar.key !== activePillarKey;
    activePillarKey = pillar.key;

    if (changed) {
      scoopStepRotation += 24;
      const scoopSection = document.getElementById('scoop-science');
      if (scoopSection) {
        scoopSection.style.setProperty('--scoop-step-rot', `${scoopStepRotation}deg`);
      }
    }

    // Desktop / tablet 4 cards
    document.querySelectorAll('[data-pillar-card]').forEach((card) => {
      const active = card.dataset.pillarCard === pillar.key;
      card.classList.toggle('is-active', active);
      card.classList.toggle('bg-brand-blue', active);
      card.classList.toggle('text-brand-cream', active);
      card.classList.toggle('bg-brand-cream', !active);
      card.classList.toggle('text-brand-brown', !active);
      card.classList.toggle('hover:bg-brand-milk', !active);

      const num = card.querySelector('[data-pillar-num]');
      if (num) {
        num.classList.toggle('bg-brand-custard', active);
        num.classList.toggle('text-brand-blue', active);
        num.classList.toggle('bg-brand-blue', !active);
        num.classList.toggle('text-brand-custard', !active);
      }

      const title = card.querySelector('[data-pillar-title]');
      if (title) {
        title.classList.toggle('text-brand-custard', active);
        title.classList.toggle('text-brand-blue', !active);
      }

      const kicker = card.querySelector('[data-pillar-kicker]');
      if (kicker) {
        kicker.classList.toggle('text-brand-green', active);
        kicker.classList.toggle('text-brand-muted', !active);
      }

      const selectBtn = card.querySelector('[data-pillar-select]');
      if (selectBtn) selectBtn.setAttribute('aria-pressed', String(active));

      const body = card.querySelector('[data-pillar-body]');
      if (body) {
        body.classList.toggle('grid', active);
        body.classList.toggle('hidden', !active);
        body.classList.toggle('sm:grid', !active);
      }
    });

    // Orbit stickers
    const supported = new Set(pillar.supports);
    document.querySelectorAll('#scoop-stickers-list [data-benefit]').forEach((li) => {
      const on = supported.has(li.dataset.benefit);
      li.classList.toggle('is-on', on);
      li.classList.toggle('is-off', !on);
    });

    restartScoopProgressBar();

    // Live region announcement
    const live = document.getElementById('scoop-live-status');
    if (live) {
      const names = pillar.supports.map((k) => BENEFIT_LABELS[k] || k);
      live.textContent = `${pillar.name} supports ${names.join(', ')}.`;
    }
  }

  function renderWheelSlots(dir = 0) {
    const wheel = document.getElementById('scoop-wheel');
    const slotsEl = document.getElementById('scoop-wheel-slots');
    const badgeIn = document.getElementById('scoop-wheel-badge-in');
    const badgeOut = document.getElementById('scoop-wheel-badge-out');
    const dotsWrap = document.getElementById('scoop-wheel-dots');
    if (!wheel || !slotsEl) return;

    const len = SCOOP_PILLARS.length;
    const activeIdx = ((wheelTurn % len) + len) % len;
    const activeItem = SCOOP_PILLARS[activeIdx];

    wheel.style.setProperty('--turn', String(wheelTurn));

    if (dir !== 0 && badgeOut && badgeIn) {
      const prevIdx = (((wheelTurn - dir) % len) + len) % len;
      const prevItem = SCOOP_PILLARS[prevIdx];
      badgeOut.className = 'scoop-wheel-badge is-out';
      badgeOut.style.setProperty('--to', `${-50 * dir}deg`);
      badgeOut.innerHTML = `<img src="${prevItem.img}" alt="" width="120" height="120" />`;
      badgeOut.addEventListener(
        'animationend',
        () => {
          badgeOut.className = 'hidden';
          badgeOut.innerHTML = '';
        },
        { once: true }
      );

      const freshIn = badgeIn.cloneNode(false);
      freshIn.className = 'scoop-wheel-badge is-in';
      freshIn.style.setProperty('--from', `${50 * dir}deg`);
      freshIn.innerHTML = `<img src="${activeItem.img}" alt="" width="120" height="120" />`;
      badgeIn.replaceWith(freshIn);
    } else if (badgeIn) {
      badgeIn.className = 'scoop-wheel-badge';
      badgeIn.style.setProperty('--from', '0deg');
      badgeIn.innerHTML = `<img src="${activeItem.img}" alt="" width="120" height="120" />`;
    }

    if (dotsWrap) {
      dotsWrap.querySelectorAll('[data-wheel-dot]').forEach((dot) => {
        const isCurrent = Number(dot.dataset.wheelDot) === activeIdx;
        dot.setAttribute('aria-current', String(isCurrent));
      });
    }

    const offsets = [-2, -1, 0, 1, 2];
    slotsEl.innerHTML = offsets
      .map((off) => {
        const itemIdx = (((wheelTurn + off) % len) + len) % len;
        const item = SCOOP_PILLARS[itemIdx];
        const isCenter = off === 0;
        const isAdj = Math.abs(off) === 1;
        const stepAttr = isAdj ? `data-wheel-step="${off}"` : '';

        return `<li class="scoop-wheel-slot" data-offset="${off}" ${stepAttr} style="--o:${off}" aria-hidden="${!isCenter}">
          <h3 class="font-arco text-[20px] uppercase leading-none text-brand-blue [text-wrap:balance]">
            <span class="mb-1.5 block font-hand text-[15px] normal-case text-brand-muted">${item.pillar} pillar</span>
            ${item.name}
          </h3>
          <p class="mt-2 line-clamp-3 text-[17px] leading-[1.3] text-brand-brown">${item.copy}</p>
          <button type="button" data-scoop-more="${item.key}" tabindex="${isCenter ? 0 : -1}"
            class="min-h-[40px] text-[17px] text-brand-blue underline decoration-brand-green decoration-2 underline-offset-4">
            Know more<span class="sr-only"> about ${item.name}</span>
          </button>
        </li>`;
      })
      .join('');

    slotsEl.querySelectorAll('[data-wheel-step]').forEach((li) => {
      li.addEventListener('click', () => {
        const delta = Number(li.dataset.wheelStep || 0);
        stepWheel(delta);
      });
    });
    slotsEl.querySelectorAll('[data-scoop-more]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openScoopModal(btn.dataset.scoopMore, btn);
      });
    });

    setActiveScoopPillar(activeItem.key);
  }

  function stepWheel(delta) {
    if (!delta) return;
    wheelTurn += delta;
    renderWheelSlots(delta > 0 ? 1 : -1);
  }

  function initScoopSection() {
    const scoopSection = document.getElementById('scoop-science');
    if (!scoopSection) return;
    const scoopOrbit = document.querySelector('.scoop-orbit');
    let autoTimer = null;
    let userLocked = false;
    let isHovered = false;
    let isInViewport = false;

    function stopAutoCycle() {
      clearInterval(autoTimer);
      autoTimer = null;
      scoopAutoRunning = false;
      scoopSection?.classList.remove('is-auto-running');
    }

    function advanceScoopAuto() {
      if (window.innerWidth < 768) {
        stepWheel(1);
      } else {
        const curIdx = SCOOP_PILLARS.findIndex((p) => p.key === activePillarKey);
        const nextPillar = SCOOP_PILLARS[(curIdx + 1) % SCOOP_PILLARS.length];
        setActiveScoopPillar(nextPillar.key);
      }
    }

    function syncAutoCycle() {
      if (userLocked || isHovered || !isInViewport || prefersReducedMotion() || document.hidden) {
        stopAutoCycle();
        return;
      }
      if (autoTimer) return;
      scoopAutoRunning = true;
      restartScoopProgressBar();
      autoTimer = setInterval(advanceScoopAuto, 3600);
    }

    function lockScoopOnUserAction() {
      userLocked = true;
      stopAutoCycle();
    }

    document.querySelectorAll('[data-pillar-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        lockScoopOnUserAction();
        setActiveScoopPillar(btn.dataset.pillarSelect);
      });
    });

    document.querySelectorAll('#scoop-stickers-list [data-benefit]').forEach((li) => {
      const activateBenefit = () => {
        const benefit = li.dataset.benefit;
        const match = SCOOP_PILLARS.find((p) => p.supports.includes(benefit));
        if (match) {
          lockScoopOnUserAction();
          setActiveScoopPillar(match.key);
        }
      };
      li.addEventListener('click', activateBenefit);
      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateBenefit();
        }
      });
    });

    document.querySelectorAll('[data-scoop-more]').forEach((btn) => {
      btn.addEventListener('click', () => {
        lockScoopOnUserAction();
        openScoopModal(btn.dataset.scoopMore, btn);
      });
    });

    document.getElementById('scoop-wheel-prev')?.addEventListener('click', () => {
      lockScoopOnUserAction();
      stepWheel(-1);
    });
    document.getElementById('scoop-wheel-next')?.addEventListener('click', () => {
      lockScoopOnUserAction();
      stepWheel(1);
    });
    document.querySelectorAll('[data-wheel-dot]').forEach((dot) => {
      dot.addEventListener('click', () => {
        lockScoopOnUserAction();
        const target = Number(dot.dataset.wheelDot || 0);
        const len = SCOOP_PILLARS.length;
        const cur = ((wheelTurn % len) + len) % len;
        let diff = target - cur;
        if (diff > 2) diff -= len;
        if (diff < -2) diff += len;
        stepWheel(diff || 0);
      });
    });

    // Touch swipe on mobile scoop wheel
    const wheel = document.getElementById('scoop-wheel');
    if (wheel) {
      let touchX = null;
      wheel.addEventListener(
        'touchstart',
        (e) => {
          touchX = e.touches[0]?.clientX ?? null;
        },
        { passive: true }
      );
      wheel.addEventListener(
        'touchend',
        (e) => {
          if (touchX === null) return;
          const dx = (e.changedTouches[0]?.clientX ?? touchX) - touchX;
          touchX = null;
          if (Math.abs(dx) > 36) {
            lockScoopOnUserAction();
            stepWheel(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    // Hover & focus pause + magnetic bowl pointer parallax
    if (scoopSection) {
      scoopSection.addEventListener('mouseenter', () => {
        isHovered = true;
        stopAutoCycle();
      });
      scoopSection.addEventListener('mouseleave', () => {
        isHovered = false;
        syncAutoCycle();
      });
      document.addEventListener('visibilitychange', syncAutoCycle);
    }

    if (scoopOrbit && scoopSection && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      scoopOrbit.addEventListener('pointermove', (e) => {
        if (prefersReducedMotion()) return;
        const rect = scoopOrbit.getBoundingClientRect();
        const dx = (e.clientX - rect.left) / rect.width - 0.5;
        const dy = (e.clientY - rect.top) / rect.height - 0.5;
        scoopSection.style.setProperty('--mx', `${(dx * 16).toFixed(1)}px`);
        scoopSection.style.setProperty('--my', `${(dy * 16).toFixed(1)}px`);
      });
      scoopOrbit.addEventListener('pointerleave', () => {
        scoopSection.style.setProperty('--mx', '0px');
        scoopSection.style.setProperty('--my', '0px');
      });
    }

    // Scroll-linked kinetic rotation & subtle parallax
    if (scoopSection) {
      let scrollRaf = 0;
      const updateScoopScroll = () => {
        scrollRaf = 0;
        if (prefersReducedMotion()) {
          scoopSection.style.setProperty('--scoop-scroll', '0');
          return;
        }
        const rect = scoopSection.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.75);
        const progress = Math.max(-1, Math.min(1, centerOffset));
        scoopSection.style.setProperty('--scoop-scroll', progress.toFixed(3));
      };
      window.addEventListener(
        'scroll',
        () => {
          if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScoopScroll);
        },
        { passive: true }
      );
      updateScoopScroll();

      if ('IntersectionObserver' in window) {
        const scoopObs = new IntersectionObserver(
          ([entry]) => {
            isInViewport = entry.isIntersecting;
            syncAutoCycle();
          },
          { threshold: 0.2 }
        );
        scoopObs.observe(scoopSection);
      } else {
        isInViewport = true;
        syncAutoCycle();
      }
    }

    setActiveScoopPillar(activePillarKey);
    renderWheelSlots(0);
  }

  /* ---------------------------------------------------------
   * HOW IT WORKS: ANIMATED SVG RITUAL (k(t) 0 -> 5200ms)
   * --------------------------------------------------------- */
  const RITUAL_STEPS = [
    { start: 400, end: 1900, desc: 'One pre-measured sachet holds a full day\u2019s clean nutrition \u2014 no scoops, no spills.' },
    { start: 1900, end: 3400, desc: 'Mix effortlessly into 150\u2013200 ml of warm or chilled milk until smooth and velvety.' },
    { start: 3400, end: 5200, desc: 'One delicious glass a day \u2014 turning everyday nutrition into a happy ritual they look forward to.' },
  ];

  const RITUAL_SWIRL_PTS = Array.from({ length: 121 }, (_, idx) => {
    const s = idx / 120;
    return { a: s * Math.PI * 4.4, r: 0.92 + (0.45 - 0.92) * s };
  });

  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const lerp = (a, b, s) => a + (b - a) * s;
  const winProgress = (t, t0, t1) => clamp01((t - t0) / (t1 - t0));
  const easeOutExpo = (s) => (s === 1 ? 1 : 1 - Math.pow(2, -10 * s));
  const easeOutBack = (s) => 1 + 2.2 * Math.pow(s - 1, 3) + 1.2 * Math.pow(s - 1, 2);
  const easeInOutCubic = (s) => (s < 0.5 ? 4 * s * s * s : 1 - Math.pow(-2 * s + 2, 3) / 2);
  const deg2rad = (deg) => (deg * Math.PI) / 180;
  const f1 = (v) => v.toFixed(1);
  const f3 = (v) => v.toFixed(3);
  const hex2rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const mixColor = (h1, h2, s) => {
    const c1 = hex2rgb(h1);
    const c2 = hex2rgb(h2);
    return `rgb(${c1.map((v, i) => Math.round(lerp(v, c2[i], s))).join(',')})`;
  };

  function computeRitualFrame(t) {
    const out = {};
    const b = easeInOutCubic(winProgress(t, 3400, 4600));
    const j = deg2rad(lerp(15, 90, b));
    const scale = lerp(1, 1.75, b);
    const cy = lerp(215, 200, b);
    const sinJ = Math.sin(j);
    const cosJ = Math.cos(j);
    const edgeOpacity = clamp01(cosJ / 0.25);
    const rTop = 72 * scale;
    const rBot = 56 * scale;
    const hGlass = 210 * scale;
    const radAt = (h) => lerp(rBot, rTop, h / hGlass);
    const yAt = (h) => cy + (hGlass / 2 - h) * cosJ;
    const yTop = yAt(hGlass);
    const yBot = yAt(0);

    out.disc = { attrs: { cx: f1(200), cy: f1(cy), r: f1(lerp(150, 182, b)) } };
    const bodyArc = `M${f1(200 - rTop)},${f1(yTop)} L${f1(200 - rBot)},${f1(yBot)} A${f1(rBot)} ${f1(rBot * sinJ)} 0 0 0 ${f1(200 + rBot)},${f1(yBot)} L${f1(200 + rTop)},${f1(yTop)}`;
    out.glassBody = { attrs: { d: `${bodyArc} A${f1(rTop)} ${f1(rTop * sinJ)} 0 0 0 ${f1(200 - rTop)},${f1(yTop)} Z` } };
    out.glassEdge = { attrs: { d: bodyArc }, style: { opacity: f3(edgeOpacity) } };
    out.rim = { attrs: { cx: f1(200), cy: f1(yTop), rx: f1(rTop), ry: f1(rTop * sinJ) } };

    const z = 14 * scale;
    const W = radAt(z);
    const Z = yAt(z);
    out.glassBase = {
      attrs: {
        d: `M${f1(200 - W)},${f1(Z)} L${f1(200 - rBot)},${f1(yBot)} A${f1(rBot)} ${f1(rBot * sinJ)} 0 0 0 ${f1(200 + rBot)},${f1(yBot)} L${f1(200 + W)},${f1(Z)} A${f1(W)} ${f1(W * sinJ)} 0 0 1 ${f1(200 - W)},${f1(Z)} Z`,
      },
      style: { opacity: f3(edgeOpacity) },
    };

    const P = 0.14 * hGlass;
    const _ = 0.9 * hGlass;
    out.shine = {
      attrs: {
        d: `M${f1(200 - 0.8 * radAt(_))},${f1(yAt(_))} L${f1(200 - 0.64 * radAt(_))},${f1(yAt(_))} L${f1(200 - 0.64 * radAt(P))},${f1(yAt(P))} L${f1(200 - 0.8 * radAt(P))},${f1(yAt(P))} Z`,
      },
      style: { opacity: f3(0.8 * edgeOpacity) },
    };

    const R = 0.78 * hGlass;
    const T = radAt(R) - 3 * scale;
    const O = yAt(R);
    const I = T * sinJ;
    const K = W - 3 * scale;
    const H = `M${f1(200 - T)},${f1(O)} L${f1(200 - K)},${f1(Z)} A${f1(K)} ${f1(K * sinJ)} 0 0 0 ${f1(200 + K)},${f1(Z)} L${f1(200 + T)},${f1(O)} A${f1(T)} ${f1(I)} 0 0 1 ${f1(200 - T)},${f1(O)} Z`;
    const V = easeInOutCubic(winProgress(t, 2200, 3200));

    out.drinkBody = { attrs: { d: H }, style: { fill: mixColor('#f4f2fa', '#8a5a44', V) } };
    out.drinkClip = { attrs: { d: H } };
    out.shade = { attrs: { x: f1(200 + 0.42 * T), y: '0', width: '400', height: '400' }, style: { fill: mixColor('#dcd9ea', '#6f4434', V) } };
    out.surface = { attrs: { cx: f1(200), cy: f1(O), rx: f1(T), ry: f1(I) }, style: { fill: mixColor('#ffffff', '#9e6a50', V) } };

    const q = 200 + radAt(R);
    const G = easeOutBack(winProgress(t, 1950, 2250));
    out.measure = { style: { opacity: f3(winProgress(t, 1950, 2100) * (1 - winProgress(t, 3250, 3400)) * edgeOpacity) } };
    out.measureTick = { attrs: { x1: f1(q - 12), y1: f1(O), x2: f1(q + 10), y2: f1(O) } };
    out.measureTag = { attrs: { transform: `translate(${f1(q + 14 + 10 * (1 - G))} ${f1(O)})` } };

    const rippleAlpha = Math.max(
      winProgress(t, 1300, 1400) * (1 - winProgress(t, 1700, 1900)) * 0.6,
      winProgress(t, 2150, 2300) * (1 - winProgress(t, 3150, 3400))
    );
    const rippleStroke = mixColor('#d3d0dc', '#ede2b8', V);
    for (let idx = 0; idx < 3; idx++) {
      const s = (t / 700 + idx / 3) % 1;
      out[`ripple-${idx}`] = {
        attrs: { cx: f1(200), cy: f1(O), rx: f1(T * lerp(0.25, 0.92, s)), ry: f1(I * lerp(0.25, 0.92, s)), stroke: rippleStroke },
        style: { opacity: f3(rippleAlpha * (1 - s)) },
      };
    }

    const U = easeOutExpo(winProgress(t, 2300, 3300));
    const swRot = lerp(0, 160, winProgress(t, 2300, 5200));
    const swRx = 0.85 * T;
    const swRy = 0.85 * I;
    out.swirl = {
      attrs: {
        d:
          'M' +
          RITUAL_SWIRL_PTS.map(({ a, r }) => {
            const ang = a + deg2rad(swRot);
            return `${f1(200 + Math.cos(ang) * r * swRx)},${f1(O + Math.sin(ang) * r * swRy)}`;
          }).join('L'),
      },
      style: { strokeDashoffset: f3(1 - U), opacity: U > 0 ? '1' : '0', strokeWidth: f1(lerp(4, 6, b)) },
    };

    const pileS = easeOutExpo(winProgress(t, 1350, 1750)) * (1 - easeInOutCubic(winProgress(t, 2150, 2600)));
    const pW = 26 * pileS;
    const pH = 14 * pileS;
    out.pile = {
      attrs: {
        d: `M${f1(208 - pW)},${f1(O)} Q${f1(208 - 0.4 * pW)},${f1(O - 1.6 * pH)} ${f1(208)},${f1(O - pH)} Q${f1(208 + 0.5 * pW)},${f1(O - 1.5 * pH)} ${f1(208 + pW)},${f1(O)} Z`,
      },
    };

    const et = easeOutBack(winProgress(t, 400, 850));
    const es = easeInOutCubic(winProgress(t, 1700, 1900));
    const ea = easeInOutCubic(winProgress(t, 1050, 1320));
    const er = lerp(336, 300, et) + 120 * es;
    const el = lerp(-90, 72, et) - 110 * es;
    const ei = lerp(lerp(12, 0, et), -118, ea);
    out.sachet = { attrs: { transform: `translate(${f1(er)} ${f1(el)}) rotate(${f1(ei)})` }, style: { opacity: f3(t < 400 ? 0 : 1 - es) } };

    const en = easeOutExpo(winProgress(t, 820, 1080));
    out.strip = { attrs: { transform: `translate(${f1(46 * en)} ${f1(-50 * en + 40 * en * en)}) rotate(${f1(55 * en)})` }, style: { opacity: f3(1 - winProgress(t, 1000, 1200)) } };
    out.tearLine = { style: { opacity: f3(1 - winProgress(t, 800, 840)) } };
    out.mouth = { style: { opacity: f3(winProgress(t, 820, 900)) } };

    const eo = er + 42 * Math.sin(deg2rad(ei));
    const ed = el - 42 * Math.cos(deg2rad(ei));
    const ec = winProgress(t, 1250, 1380);
    const ex = winProgress(t, 1620, 1780);
    const ep = lerp(eo, 208, ex);
    const em = lerp(ed, O - 4, ex);
    const eh = lerp(eo, 208, ec);
    const eg = lerp(ed, O - 4, ec);
    const eu = lerp(6, 3, ex);
    const eb = lerp(6, 3, ec);
    out.stream = { attrs: { d: `M${f1(ep - eu)},${f1(em)} L${f1(ep + eu)},${f1(em)} L${f1(eh + eb)},${f1(eg)} L${f1(eh - eb)},${f1(eg)} Z` }, style: { opacity: ec > 0 && ex < 1 ? '1' : '0' } };

    const ef = winProgress(t, 1250, 1350) * (1 - winProgress(t, 1650, 1800));
    for (let idx = 0; idx < 9; idx++) {
      const s = (t / 450 + idx / 9) % 1;
      const offsetX = ((37 * idx) % 13) - 6;
      out[`speck-${idx}`] = { attrs: { cx: f1(lerp(eo, 208, s) + offsetX * s), cy: f1(lerp(ed, O, s)) }, style: { opacity: f3(ef * (1 - 0.5 * s)) } };
    }

    const dropTimes = [1330, 2120];
    const dropAngles = [-1, -0.4, 0.4, 1];
    dropTimes.forEach((dt, s) => {
      dropAngles.forEach((ang, r) => {
        const dp = winProgress(t, dt, dt + 420);
        out[`drop-${s * dropAngles.length + r}`] = {
          attrs: { cx: f1(208 + 30 * ang * dp), cy: f1(O - (28 + (r % 2) * 14) * Math.sin(Math.PI * dp)) },
          style: { opacity: f3(dp > 0 && dp < 1 ? 1 - 0.4 * dp : 0), fill: s === 0 ? '#7a4a38' : mixColor('#ffffff', '#9e6a50', V) },
        };
      });
    });

    const ej = easeOutExpo(winProgress(t, 1950, 2200));
    const ey = easeInOutCubic(winProgress(t, 3150, 3400));
    const ev = easeInOutCubic(winProgress(t, 2150, 3150)) * Math.PI * 5;
    const ew = 200 + Math.cos(ev) * T * 0.42;
    const eN = O + Math.sin(ev) * I * 0.42;
    out.spoon = {
      attrs: { transform: `translate(${f1(ew)} ${f1(eN + (-150 * (1 - ej) - 170 * ey))}) rotate(${f1(6 * Math.sin(ev))})` },
      style: { opacity: f3(winProgress(t, 1950, 2000) * (1 - winProgress(t, 3330, 3400))) },
    };
    out.spoonClip = { attrs: { height: f1(Math.max(0, eN)) } };

    const ek = easeOutBack(winProgress(t, 4450, 4850));
    out.rays = { style: { opacity: f3(winProgress(t, 4450, 4500)) } };
    for (let idx = 0; idx < 10; idx++) {
      const ang = (idx / 10) * Math.PI * 2 + 0.2;
      const r1 = rTop + 14 + 6 * (1 - ek);
      const r2 = r1 + 22 * ek;
      out[`ray-${idx}`] = {
        attrs: {
          x1: f1(200 + Math.cos(ang) * r1),
          y1: f1(cy + Math.sin(ang) * r1 * sinJ),
          x2: f1(200 + Math.cos(ang) * r2),
          y2: f1(cy + Math.sin(ang) * r2 * sinJ),
        },
      };
    }

    const eL = lerp(0.6, 1, easeOutBack(winProgress(t, 4550, 5200))) * (scale / 1.75);
    out.reveal = {
      attrs: { transform: `translate(${f1(200)} ${f1(O)}) scale(${eL.toFixed(3)} ${(eL * sinJ).toFixed(3)})` },
      style: { opacity: f3(winProgress(t, 4550, 4750)) },
    };

    return out;
  }

  function initRitualSection() {
    const stage = document.getElementById('ritual-stage');
    const svg = document.getElementById('ritual-svg');
    const wrap = document.getElementById('ritual-progress-wrap');
    const replayBtn = document.getElementById('ritual-replay-btn');
    const stepBtns = Array.from(document.querySelectorAll('[data-ritual-step]'));
    const mobileDesc = document.getElementById('ritual-mobile-desc');
    if (!stage || !svg) return;

    const parts = new Map();
    svg.querySelectorAll('[data-part]').forEach((el) => {
      if (el.dataset.part) parts.set(el.dataset.part, el);
    });

    const anim = { t: 5200, to: 5200, playing: false, last: 0, raf: 0 };

    function renderFrame(t) {
      anim.t = t;
      const frame = computeRitualFrame(t);
      for (const [key, patch] of Object.entries(frame)) {
        const el = parts.get(key);
        if (!el) continue;
        if (patch.attrs) {
          for (const [k, v] of Object.entries(patch.attrs)) el.setAttribute(k, v);
        }
        if (patch.style) {
          const { opacity, fill, strokeDashoffset, strokeWidth } = patch.style;
          if (opacity !== undefined) el.style.opacity = opacity;
          if (fill !== undefined) el.style.fill = fill;
          if (strokeDashoffset !== undefined) el.style.strokeDashoffset = strokeDashoffset;
          if (strokeWidth !== undefined) el.style.strokeWidth = strokeWidth;
        }
      }
      if (wrap) wrap.style.setProperty('--ritual-progress', String(t / 5200));

      const activeStep = t <= RITUAL_STEPS[0].end ? 0 : t <= RITUAL_STEPS[1].end ? 1 : 2;
      stepBtns.forEach((btn) => {
        const idx = Number(btn.dataset.ritualStep);
        const isCurrent = idx === activeStep;
        btn.classList.toggle('opacity-100', isCurrent);
        btn.classList.toggle('opacity-45', !isCurrent);
        if (isCurrent) btn.setAttribute('aria-current', 'step');
        else btn.removeAttribute('aria-current');

        const badge = btn.querySelector('[data-ritual-badge]');
        if (badge) {
          badge.classList.toggle('scale-110', isCurrent);
          badge.classList.toggle('bg-brand-blue', isCurrent);
          badge.classList.toggle('text-brand-custard', isCurrent);
          badge.classList.toggle('bg-brand-line', !isCurrent);
          badge.classList.toggle('text-brand-blue', !isCurrent);
        }
      });
      if (mobileDesc && RITUAL_STEPS[activeStep]) {
        mobileDesc.textContent = RITUAL_STEPS[activeStep].desc;
      }
    }

    function stopAnim() {
      anim.playing = false;
      cancelAnimationFrame(anim.raf);
    }

    function playRange(fromT, toT) {
      stopAnim();
      if (prefersReducedMotion()) {
        renderFrame(toT);
        return;
      }
      anim.to = toT;
      anim.playing = true;
      anim.last = performance.now();
      renderFrame(fromT);

      const tick = (now) => {
        if (!anim.playing) return;
        const nextT = Math.min(anim.to, anim.t + (now - anim.last) * 0.75);
        anim.last = now;
        renderFrame(nextT);
        if (nextT >= anim.to) {
          stopAnim();
          return;
        }
        anim.raf = requestAnimationFrame(tick);
      };
      anim.raf = requestAnimationFrame(tick);
    }

    stepBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.ritualStep);
        const step = RITUAL_STEPS[idx] || RITUAL_STEPS[2];
        playRange(Math.min(anim.t, step.start), step.end);
      });
    });

    replayBtn?.addEventListener('click', () => {
      playRange(0, 5200);
    });

    if ('IntersectionObserver' in window) {
      let seeded = false;
      let started = false;
      let delayTimer = 0;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !seeded) {
            seeded = true;
            if (!prefersReducedMotion()) renderFrame(0);
          }
          if (entry.intersectionRatio >= 0.5 && !started) {
            started = true;
            delayTimer = window.setTimeout(() => playRange(0, 5200), 260);
          } else if (!entry.isIntersecting && anim.playing) {
            stopAnim();
            renderFrame(5200);
          }
        },
        { threshold: [0, 0.5] }
      );
      obs.observe(stage);

      document.addEventListener('visibilitychange', () => {
        if (document.hidden && anim.playing) {
          stopAnim();
          renderFrame(5200);
        }
      });
      void delayTimer;
    } else {
      renderFrame(5200);
    }
  }

  /* ---------------------------------------------------------
   * STORY, NUTRITION & INGREDIENT MODAL
   * --------------------------------------------------------- */
  function showStoryModal({ kicker, title, bodyHtml }, triggerEl) {
    const kEl = document.getElementById('modal-kicker');
    const tEl = document.getElementById('modal-title');
    const bEl = document.getElementById('modal-body');
    if (kEl) kEl.textContent = kicker;
    if (tEl) tEl.textContent = title;
    if (bEl) bEl.innerHTML = bodyHtml;
    openOverlay(storyModal, triggerEl);
  }

  function openNutritionModal(triggerEl) {
    showStoryModal(
      {
        kicker: "What's in every sachet",
        title: 'Nutrition facts',
        bodyHtml: `
          <p>Calibrated by paediatric nutritionists for growing kids aged 3\u201312, with zero refined white sugar and zero preservatives.</p>
          <div class="rounded-2xl bg-brand-cream/70 p-4 space-y-2 text-[16px]">
            <div class="flex justify-between border-b border-brand-line/60 pb-1.5"><span>Added Refined Sugar</span><strong class="text-brand-blue">0 g</strong></div>
            <div class="flex justify-between border-b border-brand-line/60 pb-1.5"><span>Prebiotic Fibre + Probiotics</span><strong class="text-brand-blue">1.5 g + 1B CFU</strong></div>
            <div class="flex justify-between border-b border-brand-line/60 pb-1.5"><span>Moringa &amp; Amla Superfood Blend</span><strong class="text-brand-blue">250 mg</strong></div>
            <div class="flex justify-between border-b border-brand-line/60 pb-1.5"><span>Vegan Algal DHA (Omega-3)</span><strong class="text-brand-blue">40 mg</strong></div>
            <div class="flex justify-between"><span>Essential Vitamins &amp; Minerals</span><strong class="text-brand-blue">14 Bio-actives</strong></div>
          </div>
          <p class="text-[15px] text-brand-muted">Mix 1 single-serve nitrogen-flushed sachet daily into 150\u2013200 ml of warm or chilled milk.</p>
        `,
      },
      triggerEl
    );
  }

  function openFounderModal(triggerEl) {
    showStoryModal(
      {
        kicker: 'Why we built add8',
        title: 'Dr. Monisha Bakthavatsalam',
        bodyHtml: `
          <p><strong>Paediatric Dental Surgeon, Food Technologist &amp; ICMR-funded researcher</strong> \u2014 and mom to 8-year-old Pugazhvi.</p>
          <p>Every kids\u2019 drink mix on Indian supermarket shelves had 40\u201360% refined sugar or chalky synthetic premixes. So she spent two years building a single-serve superfood sachet parents never have to second-guess.</p>
          <ul class="list-disc pl-5 space-y-1.5 text-[16px]">
            <li>Guided by add8\u2019s paediatrician-led Governing Council</li>
            <li>Batch-tested for purity, heavy metals &amp; label accuracy</li>
            <li>Zero refined sugar, zero artificial colours, zero preservatives</li>
          </ul>
        `,
      },
      triggerEl
    );
  }

  function openScoopModal(key, triggerEl) {
    const pillar = SCOOP_PILLARS.find((p) => p.key === key) || SCOOP_PILLARS[0];
    const tags = pillar.supports
      .map((s) => `<span class="rounded-full bg-brand-milk px-3 py-1 text-[14px] text-brand-blue">${BENEFIT_LABELS[s] || s}</span>`)
      .join('');
    showStoryModal(
      {
        kicker: `${pillar.pillar} pillar \u2022 ${pillar.dose}`,
        title: pillar.name,
        bodyHtml: `
          <div class="flex items-center gap-3.5 rounded-2xl bg-brand-cream/70 p-3">
            <img src="${pillar.img}" alt="${pillar.name}" width="72" height="72" class="size-16 rounded-full object-cover bg-brand-paper" />
            <p class="text-[16px] leading-snug text-brand-brown">${pillar.copy}</p>
          </div>
          <div class="flex flex-wrap gap-1.5 pt-1">${tags}</div>
          <ul class="list-disc pl-5 space-y-1.5 text-[16px]">
            ${pillar.story.map((line) => `<li>${line}</li>`).join('')}
          </ul>
        `,
      },
      triggerEl
    );
  }

  function initModals() {
    document.getElementById('open-nutrition-btn')?.addEventListener('click', (e) => openNutritionModal(e.currentTarget));
    document.getElementById('open-discover-nutrition-btn')?.addEventListener('click', (e) => openNutritionModal(e.currentTarget));
    document.getElementById('open-scoop-ingredients-btn')?.addEventListener('click', (e) => openNutritionModal(e.currentTarget));
    document.getElementById('open-story-btn')?.addEventListener('click', (e) => openFounderModal(e.currentTarget));
    document.getElementById('modal-close-btn')?.addEventListener('click', () => closeAllOverlays(true));
  }

  /* ---------------------------------------------------------
   * QUICK SHOP SHEET & CART DRAWER + COUPONS + UPSELLS
   * --------------------------------------------------------- */
  function syncQuickShopUI() {
    document.querySelectorAll('[data-pack-option]').forEach((btn) => {
      const packVal = Number(btn.dataset.packOption);
      const selected = packVal === selectedPack;
      btn.setAttribute('aria-pressed', String(selected));
      btn.classList.toggle('bg-brand-blue', selected);
      btn.classList.toggle('text-brand-custard', selected);
      btn.classList.toggle('bg-brand-cream', !selected);
      btn.classList.toggle('hover:bg-brand-milk', !selected);
      const sub = btn.querySelector('[data-pack-sub]');
      if (sub) {
        sub.classList.toggle('text-brand-paper', selected);
        sub.classList.toggle('text-brand-brown', !selected);
      }
    });

    const qtyValEl = document.getElementById('shop-qty-val');
    const minusBtn = document.getElementById('shop-qty-minus');
    const addBtn = document.getElementById('add-to-cart-btn');
    if (qtyValEl) qtyValEl.textContent = String(quickShopQty);
    if (minusBtn) minusBtn.disabled = quickShopQty <= 1;
    if (addBtn) {
      const unitPrice = (PACK_CATALOG[selectedPack] || PACK_CATALOG[30]).price;
      addBtn.textContent = `Add to cart \u00B7 ${formatINR(unitPrice * quickShopQty)}`;
    }
  }

  function calculateTotals() {
    let totalMrp = 0;
    let totalSelling = 0;
    let itemCount = 0;

    cart.forEach((entry) => {
      const p = getProductById(entry.id);
      const qty = Math.max(1, Number(entry.qty) || 1);
      itemCount += qty;
      totalMrp += (p.mrp || p.price) * qty;
      totalSelling += p.price * qty;
    });

    const productDiscount = Math.max(0, totalMrp - totalSelling);
    const bundleDiscount = totalSelling >= 1799 ? Math.round(totalSelling * 0.05) : 0;
    const afterBundle = totalSelling - bundleDiscount;

    let couponDiscount = 0;
    let activeCoupon = null;
    if (appliedCouponCode) {
      const found = COUPONS.find((c) => c.code === appliedCouponCode);
      if (found && totalSelling >= found.minOrder) {
        activeCoupon = found;
        couponDiscount =
          found.type === 'percent'
            ? Math.min(found.maxDiscount || Infinity, Math.round((afterBundle * found.value) / 100))
            : found.value;
      } else {
        appliedCouponCode = null;
        saveJSON(COUPON_STORAGE_KEY, null);
      }
    }

    const deliveryFee =
      cart.length === 0 ? 0 : deliveryMethod === 'express' ? 79 : afterBundle >= 999 ? 0 : 49;
    const codFee = cart.length === 0 ? 0 : paymentMethod === 'cod' ? 29 : 0;
    const payable = Math.max(0, afterBundle - couponDiscount) + deliveryFee + codFee;
    const totalSaved = productDiscount + bundleDiscount + couponDiscount;

    return {
      itemCount,
      totalMrp,
      totalSelling,
      productDiscount,
      bundleDiscount,
      activeCoupon,
      couponDiscount,
      deliveryFee,
      codFee,
      payable,
      totalSaved,
    };
  }

  function scrollCartToHighlightedItem() {
    const bodyEl = document.getElementById('cart-scroll-body');
    if (!bodyEl) return;
    const highlighted = bodyEl.querySelector('.cart-item-highlight');
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
    if (highlighted) {
      highlighted.scrollIntoView({ behavior, block: 'nearest' });
    } else {
      bodyEl.scrollTo({ top: 0, behavior });
    }
  }

  function scheduleOpenCartDrawer(highlightKey, triggerEl = null, delayMs = 280) {
    clearTimeout(cartOpenTimer);
    cartOpenTimer = null;
    const isAlreadyOpen = Boolean(cartDrawer && cartDrawer.classList.contains('is-open'));
    const wait = prefersReducedMotion() || isAlreadyOpen ? 0 : delayMs;

    const openNow = () => {
      cartOpenTimer = null;
      lastAddedCartKey = highlightKey || null;
      renderCart();
      if (cartDrawer && !cartDrawer.classList.contains('is-open')) {
        openOverlay(cartDrawer, triggerEl);
      }
      requestAnimationFrame(() => scrollCartToHighlightedItem());
    };

    if (wait === 0) {
      openNow();
    } else {
      cartOpenTimer = setTimeout(openNow, wait);
    }
  }

  function addToCart(productId, qty = 1, openCart = true, props = null, triggerEl = null, openDelayMs = 280) {
    const propKey = props ? JSON.stringify(props) : '';
    const existing = cart.find(
      (item) => item.id === productId && (item.propKey || '') === propKey
    );
    if (existing) existing.qty += qty;
    else cart.push(props ? { id: productId, qty, props, propKey } : { id: productId, qty });

    saveJSON(CART_STORAGE_KEY, cart);
    renderCart();

    const p = getProductById(productId);
    showToast(`Added ${p.flavour} ${p.name} to cart`);
    if (openCart) {
      scheduleOpenCartDrawer(`${productId}|${propKey}`, triggerEl, openDelayMs);
    }
  }

  function updateCartQtyByIdx(idx, delta) {
    if (idx < 0 || idx >= cart.length) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveJSON(CART_STORAGE_KEY, cart);
    renderCart();
  }

  function updateCartQty(productId, delta) {
    const idx = cart.findIndex((i) => i.id === productId);
    updateCartQtyByIdx(idx, delta);
  }

  function applyCouponCode(rawCode, feedbackId = 'cart-coupon-feedback') {
    const code = (rawCode || '').trim().toUpperCase();
    const feedback = document.getElementById(feedbackId);
    const { totalSelling } = calculateTotals();

    const coupon = COUPONS.find((c) => c.code === code);
    if (!coupon) {
      if (feedback) {
        feedback.textContent = `Invalid code "${code}". Try ADD8FIRST, SUPER150, or GROW20.`;
        feedback.className = 'mt-1.5 text-[13px] text-[#CD1F4C]';
        feedback.classList.remove('hidden');
      }
      return;
    }
    if (totalSelling < coupon.minOrder) {
      if (feedback) {
        feedback.textContent = `Add ${formatINR(coupon.minOrder - totalSelling)} more to unlock ${coupon.code}.`;
        feedback.className = 'mt-1.5 text-[13px] text-[#CD1F4C]';
        feedback.classList.remove('hidden');
      }
      return;
    }

    appliedCouponCode = coupon.code;
    saveJSON(COUPON_STORAGE_KEY, appliedCouponCode);
    if (feedback) feedback.classList.add('hidden');
    showToast(`Coupon ${coupon.code} applied!`);
    renderCart();
  }

  function renderCart() {
    const totals = calculateTotals();
    const badge = document.getElementById('cart-badge');
    if (badge) {
      badge.textContent = String(totals.itemCount);
      badge.classList.toggle('hidden', totals.itemCount === 0);
    }

    const container = document.getElementById('cart-items-container');
    const shippingBanner = document.getElementById('cart-shipping-banner');
    const countPill = document.getElementById('cart-count-pill');
    const upsellSec = document.getElementById('cart-upsell-section');
    const couponSec = document.getElementById('cart-coupon-section');
    const footerSum = document.getElementById('cart-footer-summary');

    const isEmpty = cart.length === 0;
    [shippingBanner, countPill, upsellSec, couponSec, footerSum].forEach((el) => {
      if (el) el.classList.toggle('hidden', isEmpty);
    });

    if (countPill) {
      countPill.textContent = `${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'}`;
    }

    if (!container) return;

    if (isEmpty) {
      setCartBillExpanded(false);
      container.innerHTML = `<div class="rounded-[24px] bg-brand-cream/60 px-6 py-10 text-center">
        <p class="font-arco text-[20px] text-brand-blue">Your cart is empty</p>
        <p class="mt-2 text-[17px] text-brand-brown">Pick a flavour to get started.</p>
        <button id="empty-shop-btn" type="button" class="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-brand-green px-6 text-[18px] text-brand-blue transition-colors hover:bg-brand-blue hover:text-brand-custard press">
          Shop the drink mix
        </button>
      </div>`;
      container.querySelector('#empty-shop-btn')?.addEventListener('click', () => {
        closeAllOverlays(false);
        openOverlay(shopSheet);
      });
      return;
    }

    // Shipping & Bundle Progress
    const shippingNote = document.getElementById('shipping-note');
    const progressFill = document.getElementById('cart-progress-fill');
    if (shippingNote) {
      if (totals.totalSelling < 999) {
        shippingNote.textContent = `Add ${formatINR(999 - totals.totalSelling)} more for FREE delivery!`;
      } else if (totals.totalSelling < 1799) {
        shippingNote.textContent = `FREE delivery unlocked! Add ${formatINR(1799 - totals.totalSelling)} for Extra 5% Bundle Off.`;
      } else {
        shippingNote.textContent = 'Awesome! FREE delivery + Extra 5% Bundle Discount unlocked!';
      }
    }
    if (progressFill) {
      progressFill.style.width = `${Math.min(100, Math.round((totals.totalSelling / 1799) * 100))}%`;
    }

    // Cart items
    container.innerHTML = `<div class="space-y-3">${cart
      .map((entry, idx) => {
        const p = getProductById(entry.id);
        const packedLabel = entry.props?.packedFor ? `Packed for ${escapeHtml(entry.props.packedFor)}` : '';
        const goalLabel = entry.props?.goal ? escapeHtml(entry.props.goal) : '';
        const metaTag = [packedLabel, goalLabel].filter(Boolean).join(' \u00B7 ');
        const itemKey = `${entry.id}|${entry.propKey || ''}`;
        const highlightClass = lastAddedCartKey && itemKey === lastAddedCartKey ? ' cart-item-highlight' : '';
        return `<div class="flex items-center gap-3 rounded-[20px] border border-brand-line/70 bg-white p-3${highlightClass}">
          <img src="${p.image}" alt="${p.flavour}" width="56" height="56" class="size-14 shrink-0 rounded-2xl bg-brand-cream p-1 object-contain" />
          <div class="min-w-0 flex-1">
            <h4 class="text-[16px] leading-tight text-brand-blue truncate">${p.flavour} ${p.name}</h4>
            <p class="text-[13px] text-brand-muted truncate">${p.audience}</p>
            ${metaTag ? `<span class="mt-1 inline-block rounded-full bg-[#DFDEEF] px-2 py-0.5 text-[11px] leading-tight text-[#342C80]">${metaTag}</span>` : ''}
            <p class="mt-1 text-[16px] text-brand-blue tabular-nums">${formatINR(p.price * entry.qty)} <span class="text-[13px] text-brand-muted line-through">${formatINR((p.mrp || p.price) * entry.qty)}</span></p>
          </div>
          <div class="flex h-10 items-center rounded-full border border-brand-line bg-brand-paper px-1">
            <button type="button" data-cart-minus="${idx}" aria-label="Decrease quantity" class="grid size-8 place-items-center rounded-full hover:bg-brand-cream text-[18px]">\u2212</button>
            <span class="w-6 text-center text-[15px] tabular-nums">${entry.qty}</span>
            <button type="button" data-cart-plus="${idx}" aria-label="Increase quantity" class="grid size-8 place-items-center rounded-full hover:bg-brand-cream text-[18px]">+</button>
          </div>
        </div>`;
      })
      .join('')}</div>`;
    lastAddedCartKey = null;

    container.querySelectorAll('[data-cart-minus]').forEach((b) =>
      b.addEventListener('click', () => updateCartQtyByIdx(Number(b.dataset.cartMinus), -1))
    );
    container.querySelectorAll('[data-cart-plus]').forEach((b) =>
      b.addEventListener('click', () => updateCartQtyByIdx(Number(b.dataset.cartPlus), 1))
    );

    // Upsells
    const upsellTrack = document.getElementById('cart-upsell-track');
    if (upsellTrack) {
      upsellTrack.innerHTML = UPSELL_ADDONS.map(
        (u) => `<div class="upsell-card w-[210px] shrink-0 rounded-2xl border border-brand-line/80 bg-white p-3 flex flex-col justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <img src="${u.image}" alt="${u.title}" width="44" height="44" class="size-11 rounded-xl bg-brand-cream object-contain p-1 shrink-0" />
            <div class="min-w-0">
              <span class="inline-block rounded-full bg-brand-custard px-2 py-0.5 text-[11px] text-brand-blue">${u.tag}</span>
              <p class="text-[14px] text-brand-blue truncate mt-0.5">${u.title}</p>
              <p class="text-[12px] text-brand-muted truncate">${u.meta}</p>
            </div>
          </div>
          <div class="flex items-center justify-between pt-1">
            <span class="text-[15px] text-brand-blue tabular-nums">${formatINR(u.price)}</span>
            <button type="button" data-add-upsell="${u.id}" class="rounded-full bg-brand-milk hover:bg-brand-green px-3 py-1 text-[13px] text-brand-blue transition-colors press">+ Add</button>
          </div>
        </div>`
      ).join('');
      upsellTrack.querySelectorAll('[data-add-upsell]').forEach((b) => {
        b.addEventListener('click', () => addToCart(b.dataset.addUpsell, 1, true));
      });
    }

    // Coupons UI
    const appliedBanner = document.getElementById('cart-applied-coupon-banner');
    const appliedCodeEl = document.getElementById('cart-applied-code');
    const appliedSavEl = document.getElementById('cart-applied-savings-text');
    if (appliedBanner) {
      appliedBanner.classList.toggle('hidden', !totals.activeCoupon);
      if (totals.activeCoupon) {
        if (appliedCodeEl) appliedCodeEl.textContent = totals.activeCoupon.code;
        if (appliedSavEl) appliedSavEl.textContent = `Saving ${formatINR(totals.couponDiscount)} extra!`;
      }
    }

    const couponList = document.getElementById('cart-coupon-list');
    if (couponList) {
      couponList.innerHTML = COUPONS.map((c) => {
        const applied = totals.activeCoupon?.code === c.code;
        const unlocked = totals.totalSelling >= c.minOrder;
        return `<div class="coupon-ticket flex items-center justify-between gap-2 rounded-xl border ${applied ? 'border-brand-green bg-[#E8F6E3]/60' : 'border-brand-line/80 bg-white'} px-3 py-2">
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="font-arco text-[12px] text-brand-blue">${c.code}</span>
              <span class="text-[12px] text-brand-green">${c.title}</span>
            </div>
            <p class="text-[12px] text-brand-muted truncate">${c.desc}</p>
          </div>
          <button type="button" data-apply-coupon="${c.code}" ${!unlocked || applied ? 'disabled' : ''}
            class="shrink-0 rounded-full px-3 py-1 text-[12px] ${applied ? 'bg-brand-green text-brand-blue' : unlocked ? 'bg-brand-blue text-brand-custard hover:bg-brand-green hover:text-brand-blue' : 'bg-brand-milk text-brand-muted opacity-60'} transition">
            ${applied ? 'Applied' : unlocked ? 'Apply' : `Min ${formatINR(c.minOrder)}`}
          </button>
        </div>`;
      }).join('');
      couponList.querySelectorAll('[data-apply-coupon]').forEach((b) => {
        b.addEventListener('click', () => applyCouponCode(b.dataset.applyCoupon));
      });
    }

    // Sticky Footer Totals
    document.getElementById('cart-mrp').textContent = formatINR(totals.totalMrp);
    document.getElementById('cart-product-discount').textContent = `-${formatINR(totals.productDiscount)}`;
    const bundleRow = document.getElementById('cart-bundle-row');
    if (bundleRow) {
      bundleRow.classList.toggle('hidden', totals.bundleDiscount === 0);
      document.getElementById('cart-bundle-discount').textContent = `-${formatINR(totals.bundleDiscount)}`;
    }
    const couponRow = document.getElementById('cart-coupon-row');
    if (couponRow) {
      couponRow.classList.toggle('hidden', totals.couponDiscount === 0);
      if (totals.activeCoupon) {
        document.getElementById('cart-summary-coupon-code').textContent = totals.activeCoupon.code;
      }
      document.getElementById('cart-coupon-discount').textContent = `-${formatINR(totals.couponDiscount)}`;
    }
    document.getElementById('cart-delivery-fee').textContent =
      totals.deliveryFee === 0 ? 'FREE' : formatINR(totals.deliveryFee);

    const savingsPill = document.getElementById('cart-savings-pill');
    if (savingsPill) {
      savingsPill.classList.toggle('hidden', totals.totalSaved <= 0);
      savingsPill.textContent = `You save ${formatINR(totals.totalSaved)} on this order!`;
    }
    document.getElementById('cart-subtotal').textContent = formatINR(totals.payable);
  }

  function initCartAndShop() {
    document.querySelectorAll('[data-open-shop]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (e.currentTarget.dataset.pack) {
          selectedPack = Number(e.currentTarget.dataset.pack) || 30;
          syncQuickShopUI();
        }
        openOverlay(shopSheet, e.currentTarget);
      });
    });

    document.getElementById('shop-close-btn')?.addEventListener('click', () => closeAllOverlays(true));
    document.getElementById('cart-open-btn')?.addEventListener('click', (e) => {
      renderCart();
      openOverlay(cartDrawer, e.currentTarget);
    });
    document.getElementById('cart-close-btn')?.addEventListener('click', () => closeAllOverlays(true));
    document.getElementById('cart-bill-toggle')?.addEventListener('click', () => {
      setCartBillExpanded(!cartBillExpanded);
    });
    setCartBillExpanded(false);

    document.querySelectorAll('[data-pack-option]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedPack = Number(btn.dataset.packOption) || 30;
        syncQuickShopUI();
      });
    });

    document.getElementById('shop-qty-minus')?.addEventListener('click', () => {
      if (quickShopQty > 1) {
        quickShopQty -= 1;
        syncQuickShopUI();
      }
    });
    document.getElementById('shop-qty-plus')?.addEventListener('click', () => {
      quickShopQty += 1;
      syncQuickShopUI();
    });

    document.getElementById('add-to-cart-btn')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const pack = PACK_CATALOG[selectedPack] || PACK_CATALOG[30];
      btn.textContent = 'Added to cart \u2713';
      addToCart(pack.id, quickShopQty, true, null, btn, 240);
      quickShopQty = 1;
      clearTimeout(btn._resetTimer);
      btn._resetTimer = setTimeout(() => {
        syncQuickShopUI();
      }, prefersReducedMotion() ? 0 : 260);
    });

    document.getElementById('cart-coupon-apply-btn')?.addEventListener('click', () => {
      const inp = document.getElementById('cart-coupon-input');
      if (inp) applyCouponCode(inp.value);
    });

    document.getElementById('cart-remove-coupon-btn')?.addEventListener('click', () => {
      appliedCouponCode = null;
      saveJSON(COUPON_STORAGE_KEY, null);
      renderCart();
      showToast('Coupon removed');
    });

    // Guard Checkout behind ADD8_FEATURES.placeOrder = false
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
      if (!ADD8_FEATURES.placeOrder) {
        showToast('Online checkout opens soon — stay tuned!');
        return;
      }
      openOverlay(checkoutModal);
    });

    document.getElementById('place-order-btn')?.addEventListener('click', (e) => {
      e.preventDefault();
      if (!ADD8_FEATURES.placeOrder) {
        showToast('Order placement is temporarily disabled.');
      }
    });

    document.getElementById('checkout-close-btn')?.addEventListener('click', () => closeAllOverlays(true));
    document.getElementById('checkout-back-btn')?.addEventListener('click', () => openOverlay(cartDrawer));

    syncQuickShopUI();
    renderCart();
  }

  /* ---------------------------------------------------------
   * NEWSLETTER & SCROLL REVEAL
   * --------------------------------------------------------- */
  function initFormsAndReveals() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const feedback = document.getElementById('newsletter-feedback');
    if (form && emailInput && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = emailInput.value.trim();
        if (!val || !val.includes('@')) {
          feedback.textContent = 'Please enter a valid email address.';
          feedback.className = 'mt-2 text-xs text-[#FDF49B]';
          feedback.classList.remove('hidden');
          return;
        }
        feedback.textContent = "You're on the list! We'll send parent nutrition notes soon.";
        feedback.className = 'mt-2 text-xs text-[#61BB46]';
        feedback.classList.remove('hidden');
        emailInput.value = '';
      });
    }

    const revealEls = Array.from(
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-group')
    );

    function markRevealed(el) {
      el.classList.add('is-visible');
      const settleMs = el.id === 'essentials' ? 1300 : 550;
      setTimeout(() => el.classList.add('is-settled'), settleMs);
    }

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      revealEls.forEach(markRevealed);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markRevealed(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -12px 0px' }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98) {
        markRevealed(el);
      } else {
        observer.observe(el);
      }
    });

    // Safety fallback on scroll in case a tall reveal section crosses rapidly
    window.addEventListener(
      'scroll',
      () => {
        revealEls.forEach((el) => {
          if (el.classList.contains('is-visible')) return;
          if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
            markRevealed(el);
            observer.unobserve(el);
          }
        });
      },
      { passive: true }
    );
  }

  /* ---------------------------------------------------------
   * THE CLEAN SWAP & CURATED ROUTINE BUILDER (SHOPIFY BASIC NATIVE)
   * --------------------------------------------------------- */
  function initRoutineStudio() {
    const section = document.getElementById('routine-studio');
    if (!section) return;

    const PLANS = {
      starter: { label: 'Starter', count: 1 },
      duo: { label: 'Tasting Duo', count: 2 },
      trio: { label: 'Family Trio', count: 3 },
    };

    const ALL_FLAVOURS = ['chocolate', 'vanilla', 'strawberry'];

    const HORIZON_INSIGHTS = {
      1: 'Just one sachet replaces ~2\u00BC teaspoons of refined sugar with moringa, amla, algal DHA and active probiotics.',
      30: 'Switching for just 30 mornings keeps over a quarter-kilo of refined white sugar out of your child\u2019s diet \u2014 while adding daily Indian superfoods and omega-3 DHA.',
      90: 'One school term (90 days) avoids ~810 g of white sugar while delivering 22.5 g of superfood greens and 3.6 g of pure vegetarian DHA.',
      365: 'Over a full growing year, one daily swap eliminates more than 3.2 kg of refined white sugar \u2014 replaced by 365 billion probiotics and whole-food micronutrients.',
    };

    const state = {
      horizon: 30,
      ageGroup: '3-7',
      plan: 'duo',
      selectedFlavours: ['chocolate', 'vanilla'],
    };

    const usualSugarEl = document.getElementById('swap-usual-sugar');
    const usualSpoonsEl = document.getElementById('swap-usual-spoons');
    const cubesGridEl = document.getElementById('swap-cubes-grid');
    const superfoodEl = document.getElementById('swap-stat-superfood');
    const dhaEl = document.getElementById('swap-stat-dha');
    const probioticsEl = document.getElementById('swap-stat-probiotics');
    const fibreEl = document.getElementById('swap-stat-fibre');
    const insightEl = document.getElementById('swap-insight-text');

    const flavourHintEl = document.getElementById('studio-flavour-hint');
    const totalPayableEl = document.getElementById('studio-total-payable');
    const totalMrpEl = document.getElementById('studio-total-mrp');
    const metaSummaryEl = document.getElementById('studio-meta-summary');
    const addBoxBtn = document.getElementById('studio-add-box-btn');

    function formatGrams(mgTotal) {
      if (mgTotal >= 1000) {
        const g = mgTotal / 1000;
        return Number.isInteger(g) ? `${g.toLocaleString('en-IN')} g` : `${g.toFixed(1)} g`;
      }
      return `${mgTotal.toLocaleString('en-IN')} mg`;
    }

    function renderComparator() {
      const days = Number(state.horizon) || 30;
      const sugarGrams = days * 9;
      const tsp = Math.max(2, Math.round(sugarGrams / 4));

      section.querySelectorAll('[data-swap-horizon]').forEach((btn) => {
        const active = Number(btn.dataset.swapHorizon) === days;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      if (usualSugarEl) {
        usualSugarEl.textContent =
          sugarGrams >= 1000 ? `${(sugarGrams / 1000).toFixed(2)} kg` : `${sugarGrams.toLocaleString('en-IN')} g`;
      }
      if (usualSpoonsEl) {
        usualSpoonsEl.textContent = `~${tsp.toLocaleString('en-IN')} tsp refined white sugar`;
      }

      if (cubesGridEl) {
        const cubeCount = days === 1 ? 2 : days === 30 ? 6 : days === 90 ? 9 : 12;
        cubesGridEl.innerHTML = Array.from({ length: cubeCount }, (_, idx) =>
          `<span class="swap-cube" style="--cube-i:${idx}"></span>`
        ).join('');
      }

      if (superfoodEl) superfoodEl.textContent = formatGrams(days * 250);
      if (dhaEl) {
        const dhaMg = days * 40;
        dhaEl.textContent = dhaMg >= 10000 ? `${(dhaMg / 1000).toFixed(1)} g` : `${dhaMg.toLocaleString('en-IN')} mg`;
      }
      if (probioticsEl) probioticsEl.textContent = `${days.toLocaleString('en-IN')}B CFU`;
      if (fibreEl) {
        const fibreG = days * 1.5;
        fibreEl.textContent = Number.isInteger(fibreG) ? `${fibreG.toLocaleString('en-IN')} g` : `${fibreG.toFixed(1)} g`;
      }
      if (insightEl) {
        insightEl.textContent = HORIZON_INSIGHTS[days] || HORIZON_INSIGHTS[30];
      }
    }

    function computeRoutinePricing() {
      const planCfg = PLANS[state.plan] || PLANS.duo;
      const unitPrice = state.ageGroup === '8-12' ? 1299 : 749;
      const unitMrp = state.ageGroup === '8-12' ? 1499 : 849;
      const unitSachets = state.ageGroup === '8-12' ? 30 : 15;
      const count = planCfg.count;
      const totalSelling = count * unitPrice;
      const totalMrp = count * unitMrp;
      const bundleDiscount = totalSelling >= 1799 ? Math.round(totalSelling * 0.05) : 0;
      const afterBundle = totalSelling - bundleDiscount;

      let bestCode = 'ADD8FIRST';
      let couponDiscount = Math.min(250, Math.round(afterBundle * 0.1));
      if (totalSelling >= 1799) {
        bestCode = 'GROW20';
        couponDiscount = Math.min(500, Math.round(afterBundle * 0.2));
      } else if (totalSelling >= 1199) {
        bestCode = 'SUPER150';
        couponDiscount = 150;
      }

      const payable = Math.max(0, afterBundle - couponDiscount);
      const totalSaved = Math.max(0, totalMrp - payable);

      return {
        planCfg,
        unitSachets,
        count,
        totalSelling,
        totalMrp,
        bestCode,
        payable,
        totalSaved,
      };
    }

    function renderBuilder() {
      const pricing = computeRoutinePricing();

      section.querySelectorAll('[data-studio-age]').forEach((btn) => {
        const active = btn.dataset.studioAge === state.ageGroup;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      const base = pricing.unitSachets;
      section.querySelectorAll('[data-swap-sachets]').forEach((el) => { el.textContent = `${base} sachets`; });
      section.querySelectorAll('[data-swap-sachets-2]').forEach((el) => { el.textContent = `${base * 2} sachets`; });
      section.querySelectorAll('[data-swap-sachets-3]').forEach((el) => { el.textContent = `${base * 3} sachets`; });
      section.querySelectorAll('[data-swap-starter-perk]').forEach((el) => {
        el.textContent = state.ageGroup === '8-12' ? '13% off + Free Ship' : '12% off + Code';
      });

      section.querySelectorAll('[data-studio-plan]').forEach((btn) => {
        const active = btn.dataset.studioPlan === state.plan;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      if (flavourHintEl) {
        flavourHintEl.textContent =
          pricing.count === 1
            ? 'Select 1 flavour'
            : pricing.count === 2
              ? 'Select any 2 flavours'
              : 'All 3 flavours included';
      }

      const selectedSet = new Set(state.selectedFlavours);
      section.querySelectorAll('[data-studio-flavour]').forEach((btn) => {
        const isSel = selectedSet.has(btn.dataset.studioFlavour);
        btn.classList.toggle('is-selected', isSel);
        btn.setAttribute('aria-pressed', String(isSel));
      });

      if (totalPayableEl) totalPayableEl.textContent = formatINR(pricing.payable);
      if (totalMrpEl) {
        totalMrpEl.textContent = formatINR(pricing.totalMrp);
        totalMrpEl.classList.toggle('hidden', pricing.totalMrp <= pricing.payable);
      }
      if (metaSummaryEl) {
        const freeShip = pricing.totalSelling >= 999 ? ' + Free Delivery' : '';
        metaSummaryEl.textContent = `Save ${formatINR(pricing.totalSaved)} \u00B7 ${pricing.bestCode}${freeShip}`;
      }
      if (addBoxBtn) {
        addBoxBtn.textContent = `Add ${pricing.planCfg.label} to Cart \u2192`;
      }
    }

    section.querySelectorAll('[data-swap-horizon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.horizon = Number(btn.dataset.swapHorizon) || 30;
        renderComparator();
      });
    });

    section.querySelectorAll('[data-studio-age]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.ageGroup = btn.dataset.studioAge;
        renderBuilder();
      });
    });

    section.querySelectorAll('[data-studio-plan]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextPlan = btn.dataset.studioPlan;
        state.plan = nextPlan;
        const targetCount = (PLANS[nextPlan] || PLANS.duo).count;
        if (targetCount === 3) {
          state.selectedFlavours = [...ALL_FLAVOURS];
        } else if (targetCount === 2) {
          if (state.selectedFlavours.length < 2) {
            const fill = ALL_FLAVOURS.find((f) => !state.selectedFlavours.includes(f));
            if (fill) state.selectedFlavours.push(fill);
          } else if (state.selectedFlavours.length > 2) {
            state.selectedFlavours = state.selectedFlavours.slice(0, 2);
          }
        } else {
          state.selectedFlavours = [state.selectedFlavours[0] || 'chocolate'];
        }
        renderBuilder();
      });
    });

    section.querySelectorAll('[data-studio-flavour]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = btn.dataset.studioFlavour;
        const targetCount = (PLANS[state.plan] || PLANS.duo).count;

        if (targetCount === 3) {
          state.selectedFlavours = [...ALL_FLAVOURS];
        } else if (targetCount === 1) {
          state.selectedFlavours = [picked];
        } else {
          if (!state.selectedFlavours.includes(picked)) {
            state.selectedFlavours = [state.selectedFlavours[1] || state.selectedFlavours[0], picked].slice(-2);
          }
        }
        renderBuilder();
      });
    });

    if (addBoxBtn) {
      addBoxBtn.addEventListener('click', async () => {
        const pricing = computeRoutinePricing();
        const ageLabel = state.ageGroup === '8-12' ? '8\u201312 yrs' : '3\u20137 yrs';
        const props = {
          goal: pricing.planCfg.label,
          ageStage: ageLabel,
        };

        const chosen = state.selectedFlavours.map((flavourKey) => ({
          productId: `add8-superfood-${flavourKey}-${state.ageGroup}`,
          qty: 1,
          shopifyProperties: {
            'Age Stage': ageLabel,
            'Routine Plan': pricing.planCfg.label,
          },
        }));

        if (window.ADD8_SHOPIFY_BRIDGE && window.ADD8_SHOPIFY_BRIDGE.isShopifyRuntime()) {
          addBoxBtn.disabled = true;
          try {
            await window.ADD8_SHOPIFY_BRIDGE.addItems(chosen, pricing.bestCode);
            return;
          } catch {
            addBoxBtn.disabled = false;
          }
        }

        chosen.forEach((entry) => addToCart(entry.productId, entry.qty, false, props));
        const firstKey = chosen.length ? `${chosen[0].productId}|${JSON.stringify(props)}` : null;

        if (pricing.bestCode) {
          appliedCouponCode = pricing.bestCode;
          saveJSON(COUPON_STORAGE_KEY, appliedCouponCode);
        }
        renderCart();
        showToast(`Added your ${pricing.planCfg.label} (${pricing.bestCode} applied)`);
        addBoxBtn.textContent = 'Added to cart \u2713';
        clearTimeout(addBoxBtn._resetTimer);
        addBoxBtn._resetTimer = setTimeout(() => {
          renderBuilder();
        }, 1200);
        scheduleOpenCartDrawer(firstKey, addBoxBtn, 280);
      });
    }

    renderComparator();
    renderBuilder();
  }

  /* ---------------------------------------------------------
   * SHARED STOREFRONT API (used by product.html / pdp.js)
   * --------------------------------------------------------- */
  window.ADD8_STORE = {
    getProducts: () => products,
    getProductById,
    addToCart,
    scheduleOpenCartDrawer,
    openCartDrawer: (triggerEl = null) => {
      renderCart();
      openOverlay(cartDrawer, triggerEl);
    },
    openNutritionModal,
    openFounderModal,
    openScoopModal,
    showToast,
    formatINR,
    applyCouponCode,
    getCoupons: () => COUPONS,
    setActiveCoupon: (code) => {
      appliedCouponCode = code || null;
      saveJSON(COUPON_STORAGE_KEY, appliedCouponCode);
      renderCart();
    },
  };

  /* ---------------------------------------------------------
   * BOOT
   * --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    applyCategoryFeatureFlag();
    initNavigation();
    initProductsSection();
    initEssentials();
    initScoopSection();
    initRitualSection();
    initRoutineStudio();
    initModals();
    initCartAndShop();
    initFormsAndReveals();
  });
})();
