(() => {
  'use strict';

  /* Minimal fallback mirroring data/council.json (Shopify Metaobject: governing_council_member) */
  const FALLBACK_COUNCIL = [
    {
      display_order: 1,
      name: 'Dr. Srinivasan',
      role: 'Chairperson and Chief Child Health Advisor',
      bio: 'A paediatrician with 35 years of experience and a former State Nodal Officer for Child Health. He leads the Council, oversees paediatric safety and guides add8’s mission against hidden hunger, including our community nutrition programme with MVKS.',
      photo: 'assets/council-dr-srinivasan.jpg',
      initials: 'DS',
    },
  ];

  const carouselCleanups = [];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitials(name, explicit) {
    if (explicit && String(explicit).trim()) {
      return String(explicit).trim().slice(0, 2).toUpperCase();
    }
    return String(name || 'A8')
      .replace(/^(Dr\.?|CA|M\.)\s+/i, '')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');
  }

  function clearCarousels() {
    while (carouselCleanups.length) {
      const fn = carouselCleanups.pop();
      try {
        fn();
      } catch {
        // ignore cleanup errors
      }
    }
  }

  function initCouncilCarousel(grid, count) {
    const dotsWrap = document.getElementById('council-dots');
    const counterEl = document.getElementById('council-counter');
    const prevBtn = document.getElementById('council-prev-btn');
    const nextBtn = document.getElementById('council-next-btn');
    const section = document.getElementById('council');
    const items = Array.from(grid.querySelectorAll('li'));

    if (!count || items.length === 0) return;

    const mqMobile = window.matchMedia('(max-width: 639px)');
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    let activeIndex = 0;
    let inView = false;
    let pausedByUser = false;
    let autoTimer = null;
    let resumeTimer = null;
    let scrollRaf = 0;

    if (dotsWrap) {
      dotsWrap.innerHTML = items
        .map(
          (_, i) =>
            `<button type="button" role="tab" data-council-dot="${i}" aria-label="Show council member ${i + 1}" aria-current="${i === 0 ? 'true' : 'false'}" class="council-dot"></button>`
        )
        .join('');
    }

    const dotBtns = dotsWrap ? Array.from(dotsWrap.querySelectorAll('[data-council-dot]')) : [];

    function syncUI(idx) {
      activeIndex = Math.max(0, Math.min(items.length - 1, idx));
      if (counterEl) counterEl.textContent = `${activeIndex + 1} / ${items.length}`;
      dotBtns.forEach((btn, i) => {
        btn.setAttribute('aria-current', i === activeIndex ? 'true' : 'false');
      });
    }

    function scrollToIndex(idx) {
      const targetIdx = ((idx % items.length) + items.length) % items.length;
      const card = items[targetIdx];
      if (!card) return;
      const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
      let desiredLeft = 0;

      if (mqMobile.matches) {
        const gridStyle = window.getComputedStyle(grid);
        const padLeft = parseFloat(gridStyle.paddingLeft) || 0;
        const centerOffset = (grid.clientWidth - card.offsetWidth) / 2;
        desiredLeft = card.offsetLeft - Math.max(padLeft, centerOffset);
      } else {
        desiredLeft = targetIdx === 0 ? 0 : card.offsetLeft - grid.offsetLeft;
      }

      desiredLeft = Math.max(0, Math.min(maxScroll, desiredLeft));
      grid.scrollTo({ left: desiredLeft, behavior: 'smooth' });
      syncUI(targetIdx);
    }

    function getNearestIndex() {
      const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
      const gridRect = grid.getBoundingClientRect();

      if (!mqMobile.matches) {
        if (maxScroll > 0 && grid.scrollLeft >= maxScroll - 4) {
          return items.length - 1;
        }
        let bestIdx = 0;
        let bestDist = Infinity;
        items.forEach((card, i) => {
          const dist = Math.abs(card.getBoundingClientRect().left - gridRect.left);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        });
        return bestIdx;
      }

      const gridCenter = gridRect.left + gridRect.width / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      items.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - gridCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      return bestIdx;
    }

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function canAutoPlay() {
      return (
        grid.scrollWidth > grid.clientWidth + 4 &&
        !mqReduce.matches &&
        document.visibilityState === 'visible' &&
        inView &&
        !pausedByUser
      );
    }

    function syncAuto() {
      if (canAutoPlay()) {
        if (!autoTimer) {
          autoTimer = setInterval(() => {
            if (!canAutoPlay()) {
              stopAuto();
              return;
            }
            const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
            if (!mqMobile.matches && maxScroll > 0 && grid.scrollLeft >= maxScroll - 6) {
              scrollToIndex(0);
            } else {
              scrollToIndex(activeIndex + 1);
            }
          }, 4200);
        }
      } else {
        stopAuto();
      }
    }

    function pauseTemporarily(delayMs = 6000) {
      pausedByUser = true;
      stopAuto();
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        pausedByUser = false;
        syncAuto();
      }, delayMs);
    }

    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        syncUI(getNearestIndex());
      });
    };

    const onPrev = () => {
      pauseTemporarily();
      scrollToIndex(activeIndex - 1);
    };

    const onNext = () => {
      pauseTemporarily();
      const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
      if (!mqMobile.matches && maxScroll > 0 && grid.scrollLeft >= maxScroll - 6) {
        scrollToIndex(0);
      } else {
        scrollToIndex(activeIndex + 1);
      }
    };

    const onDotClick = (e) => {
      const btn = e.currentTarget;
      pauseTemporarily();
      scrollToIndex(Number(btn.dataset.councilDot) || 0);
    };

    const onUserInteract = () => pauseTemporarily();
    const onMouseEnter = () => {
      pausedByUser = true;
      stopAuto();
      clearTimeout(resumeTimer);
    };
    const onMouseLeave = () => {
      pausedByUser = false;
      syncAuto();
    };
    const onVisibility = () => syncAuto();
    const onMqChange = () => {
      syncUI(getNearestIndex());
      syncAuto();
    };

    grid.addEventListener('scroll', onScroll, { passive: true });
    grid.addEventListener('pointerdown', onUserInteract, { passive: true });
    grid.addEventListener('touchstart', onUserInteract, { passive: true });
    grid.addEventListener('focusin', onUserInteract);
    grid.addEventListener('mouseenter', onMouseEnter);
    grid.addEventListener('mouseleave', onMouseLeave);
    prevBtn?.addEventListener('click', onPrev);
    nextBtn?.addEventListener('click', onNext);
    dotBtns.forEach((btn) => btn.addEventListener('click', onDotClick));
    document.addEventListener('visibilitychange', onVisibility);
    mqMobile.addEventListener?.('change', onMqChange);
    mqReduce.addEventListener?.('change', onMqChange);

    let observer = null;
    if (section && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          inView = Boolean(entry && entry.isIntersecting);
          syncAuto();
        },
        { threshold: 0.2 }
      );
      observer.observe(section);
    } else {
      inView = true;
    }

    syncUI(0);
    syncAuto();

    carouselCleanups.push(() => {
      stopAuto();
      clearTimeout(resumeTimer);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      observer?.disconnect();
      grid.removeEventListener('scroll', onScroll);
      grid.removeEventListener('pointerdown', onUserInteract);
      grid.removeEventListener('touchstart', onUserInteract);
      grid.removeEventListener('focusin', onUserInteract);
      grid.removeEventListener('mouseenter', onMouseEnter);
      grid.removeEventListener('mouseleave', onMouseLeave);
      prevBtn?.removeEventListener('click', onPrev);
      nextBtn?.removeEventListener('click', onNext);
      dotBtns.forEach((btn) => btn.removeEventListener('click', onDotClick));
      document.removeEventListener('visibilitychange', onVisibility);
      mqMobile.removeEventListener?.('change', onMqChange);
      mqReduce.removeEventListener?.('change', onMqChange);
    });
  }

  function renderCouncil(members) {
    const grids = Array.from(document.querySelectorAll('[data-council-grid]'));
    if (grids.length === 0) return;

    clearCarousels();

    const sorted = [...members].sort((a, b) => {
      const oa = Number.isFinite(Number(a.display_order)) ? Number(a.display_order) : 999;
      const ob = Number.isFinite(Number(b.display_order)) ? Number(b.display_order) : 999;
      return oa - ob;
    });

    const html = sorted
      .map((m) => {
        const name = escapeHtml(m.name);
        const role = escapeHtml(m.role);
        const bio = escapeHtml(m.bio);
        const initials = escapeHtml(getInitials(m.name, m.initials));
        const hasPhoto = Boolean(m.photo && String(m.photo).trim());
        const avatar = hasPhoto
          ? `<img src="${escapeHtml(m.photo)}" alt="${name}" width="84" height="84" loading="lazy" class="size-[74px] sm:size-[84px] shrink-0 rounded-full object-cover object-top border-2 border-brand-custard bg-brand-custard shadow-md shadow-black/20" />`
          : `<span aria-hidden="true" class="grid size-[74px] sm:size-[84px] shrink-0 place-items-center rounded-full bg-brand-custard font-arco text-[22px] leading-none text-brand-blue shadow-md shadow-black/20">${initials}</span>`;

        return `<li class="w-[84vw] max-w-[320px] sm:w-[350px] sm:max-w-[350px] lg:w-[370px] lg:max-w-[370px] shrink-0 snap-center sm:snap-start rounded-[24px] bg-white/[0.07] border border-brand-cream/25 p-5 sm:p-6 flex flex-col gap-3.5 transition-colors hover:border-brand-custard/45">
          <div class="flex items-center gap-4">
            ${avatar}
            <div class="min-w-0">
              <h3 class="font-arco text-[18px] sm:text-[19px] leading-[1.08] text-brand-cream">${name}</h3>
              <p class="mt-1 text-[16px] leading-[1.22] text-brand-green">${role}</p>
            </div>
          </div>
          <p class="text-[16px] sm:text-[17px] leading-[1.44] text-brand-paper">${bio}</p>
        </li>`;
      })
      .join('');

    grids.forEach((grid) => {
      grid.innerHTML = html;
      initCouncilCarousel(grid, sorted.length);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('[data-council-grid]')) return;

    renderCouncil(FALLBACK_COUNCIL);

    fetch('data/council.json')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          renderCouncil(data);
        }
      })
      .catch(() => {});
  });
})();
