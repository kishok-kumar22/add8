(() => {
  'use strict';

  /* Clean 5-tag Shopify taxonomy ordering */
  const TAG_ORDER = [
    'Daily Habits',
    'Child Nutrition',
    'Superfoods',
    'Gut & Immunity',
    'Parent Guides',
  ];

  /* Minimal fallback mirroring data/articles.json (native Shopify article schema only) */
  const FALLBACK_ARTICLES = [
    {
      handle: '7-everyday-nutrition-habits-every-parent-should-build-for-growing-kids',
      title: '7 Everyday Nutrition Habits Every Parent Should Build for Growing Kids',
      content:
        '<p><strong>A simple guide to making everyday nutrition healthier, happier and more balanced.</strong></p><p>Every parent wants their child to grow up healthy, active and happy.</p><h2>1. Start the Day with a Nutritious Breakfast</h2><p>Breakfast is an opportunity to introduce important nutrients into your child\'s daily routine.</p><ul><li>Whole grains such as oats and whole-wheat bread.</li><li>Fresh fruits such as bananas, apples and papaya.</li><li>Milk, curd or other suitable protein sources.</li><li>Nuts and seeds, where age-appropriate and safe.</li></ul>',
      excerpt:
        'A simple guide to making everyday nutrition healthier, happier and more balanced — seven practical habits parents can build with growing kids.',
      image: 'assets/cta-kids.jpg',
      image_alt: 'Happy, energetic growing kids smiling — 7 everyday nutrition habits guide for parents',
      author: 'Dr. Monisha Bakthavatsalam',
      published_at: '2026-12-22',
      tags: ['Daily Habits', 'Child Nutrition', 'Parent Guides'],
    },
  ];

  const PER_PAGE = 6;
  const DEFAULT_FEATURED_PRODUCT_ID = 'add8-superfood-chocolate-3-7';
  let articles = [...FALLBACK_ARTICLES];
  let activeTag = 'all';
  let searchQuery = '';
  let currentPage = 1;

  const store = () => window.ADD8_STORE;

  function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripHtml(html) {
    return String(html || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getExcerpt(article) {
    if (article.excerpt && article.excerpt.trim()) return article.excerpt.trim();
    const words = stripHtml(article.content).split(' ').filter(Boolean);
    if (words.length <= 24) return words.join(' ');
    return `${words.slice(0, 24).join(' ')}\u2026`;
  }

  /* Mirrors Shopify Liquid: {{ article.content | strip_html | number_of_words | divided_by: 200 }} */
  function getReadTime(html) {
    const words = stripHtml(html).split(' ').filter(Boolean).length;
    const mins = Math.max(1, Math.ceil(words / 200));
    return `${mins} min read`;
  }

  function getInitials(name) {
    return String(name || 'A8')
      .replace(/^Dr\.\s*/i, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');
  }

  function articleCardMarkup(a) {
    const tags = (a.tags || []).slice(0, 2);
    const tagsHtml = tags
      .map(
        (t) =>
          `<a href="blog.html?tag=${encodeURIComponent(t)}" class="rounded-full bg-brand-milk hover:bg-brand-custard px-2.5 py-0.5 text-[12px] text-brand-blue leading-none transition-colors whitespace-nowrap">${escapeHtml(t)}</a>`
      )
      .join('');

    return `<article class="blog-card rounded-[24px] bg-white border border-brand-line/80 overflow-hidden flex flex-col">
      <a href="article.html?handle=${encodeURIComponent(a.handle)}" class="block aspect-[16/10] bg-brand-cream overflow-hidden">
        <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.image_alt || a.title)}" width="480" height="300" loading="lazy" class="w-full h-full object-cover object-top" />
      </a>
      <div class="p-5 flex-1 flex flex-col">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5 min-w-0">${tagsHtml}</div>
          <span class="text-[13px] text-brand-muted shrink-0">${escapeHtml(getReadTime(a.content))}</span>
        </div>
        <h3 class="mt-3 text-[21px] text-brand-blue leading-[1.2] [text-wrap:balance]">
          <a href="article.html?handle=${encodeURIComponent(a.handle)}" class="hover:text-brand-green transition-colors">${escapeHtml(a.title)}</a>
        </h3>
        <p class="mt-2 text-[16px] text-brand-brown leading-[1.42] flex-1">${escapeHtml(getExcerpt(a))}</p>
        <div class="mt-4 pt-3 border-t border-brand-line/60 flex items-center justify-between gap-2 text-[14px]">
          <span class="text-brand-muted truncate">${escapeHtml(a.author)} · ${formatDate(a.published_at)}</span>
          <a href="article.html?handle=${encodeURIComponent(a.handle)}" class="shrink-0 text-brand-blue underline decoration-brand-green decoration-2 underline-offset-4 hover:text-brand-green transition-colors">Read →</a>
        </div>
      </div>
    </article>`;
  }

  /* ---------------------------------------------------------
   * BLOG LISTING (blog.html)
   * --------------------------------------------------------- */
  function initBlogListing() {
    const grid = document.getElementById('blog-grid');
    if (!grid) return;

    const featuredWrap = document.getElementById('blog-featured');
    const tagWrap = document.getElementById('blog-tag-filters');
    const countLabel = document.getElementById('blog-count-label');
    const activeFilterBar = document.getElementById('blog-active-filter');
    const activeTagName = document.getElementById('blog-active-tag-name');
    const clearTagBtn = document.getElementById('blog-clear-tag-btn');
    const emptyEl = document.getElementById('blog-empty');
    const paginationEl = document.getElementById('blog-pagination');
    const searchForm = document.getElementById('blog-search-form');
    const searchInput = document.getElementById('blog-search-input');
    const resetBtn = document.getElementById('blog-reset-btn');

    const params = new URLSearchParams(window.location.search);
    if (params.get('tag')) activeTag = params.get('tag');

    function getTagCounts() {
      const counts = new Map();
      articles.forEach((a) => {
        const unique = new Set(a.tags || []);
        unique.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
      });
      const ordered = [];
      TAG_ORDER.forEach((t) => {
        if (counts.has(t)) ordered.push({ name: t, count: counts.get(t) });
      });
      counts.forEach((count, name) => {
        if (!TAG_ORDER.includes(name)) ordered.push({ name, count });
      });
      return ordered;
    }

    function setTag(tag) {
      activeTag = tag;
      currentPage = 1;
      const url = new URL(window.location.href);
      if (activeTag === 'all') url.searchParams.delete('tag');
      else url.searchParams.set('tag', activeTag);
      window.history.replaceState({}, '', `${url.pathname}${url.search}`);
      render();
    }

    function renderTags() {
      if (!tagWrap) return;
      const tagItems = [{ name: 'all', count: articles.length }, ...getTagCounts()];
      tagWrap.innerHTML = tagItems
        .map(({ name, count }) => {
          const label = name === 'all' ? `All posts (${count})` : `${name} (${count})`;
          const pressed = activeTag.toLowerCase() === name.toLowerCase();
          return `<button type="button" data-blog-tag="${escapeHtml(name)}" aria-pressed="${pressed}" class="blog-tag-pill px-4 py-1.5 rounded-full text-[15px]">${escapeHtml(label)}</button>`;
        })
        .join('');

      tagWrap.querySelectorAll('[data-blog-tag]').forEach((btn) => {
        btn.addEventListener('click', () => setTag(btn.dataset.blogTag));
      });

      if (activeFilterBar && activeTagName) {
        const isFiltered = activeTag !== 'all';
        activeFilterBar.hidden = !isFiltered;
        activeFilterBar.classList.toggle('hidden', !isFiltered);
        activeFilterBar.classList.toggle('flex', isFiltered);
        if (isFiltered) activeTagName.textContent = activeTag;
        else activeTagName.textContent = '';
      }
    }

    function getFiltered() {
      const q = searchQuery.trim().toLowerCase();
      return articles.filter((a) => {
        const matchesTag =
          activeTag === 'all' ||
          (a.tags || []).some((t) => t.toLowerCase() === activeTag.toLowerCase());
        const matchesQuery =
          !q ||
          a.title.toLowerCase().includes(q) ||
          getExcerpt(a).toLowerCase().includes(q) ||
          (a.tags || []).some((t) => t.toLowerCase().includes(q)) ||
          (a.author || '').toLowerCase().includes(q);
        return matchesTag && matchesQuery;
      });
    }

    function render() {
      renderTags();
      const filtered = getFiltered();

      if (countLabel) {
        countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? 'article' : 'articles'}`;
      }

      if (filtered.length === 0) {
        if (featuredWrap) featuredWrap.innerHTML = '';
        grid.innerHTML = '';
        if (emptyEl) emptyEl.hidden = false;
        if (paginationEl) paginationEl.innerHTML = '';
        return;
      }

      if (emptyEl) emptyEl.hidden = true;

      const showFeatured = activeTag === 'all' && !searchQuery.trim() && currentPage === 1;
      const featured = showFeatured ? filtered[0] : null;
      const gridSource = featured ? filtered.slice(1) : filtered;

      if (featuredWrap) {
        if (featured) {
          const tagsHtml = (featured.tags || [])
            .slice(0, 3)
            .map(
              (t) =>
                `<a href="blog.html?tag=${encodeURIComponent(t)}" class="rounded-full bg-brand-custard hover:bg-brand-milk px-3 py-0.5 text-[13px] text-brand-blue leading-none transition-colors">${escapeHtml(t)}</a>`
            )
            .join('');
          featuredWrap.innerHTML = `<article class="blog-card rounded-[28px] bg-white border border-brand-line/80 overflow-hidden grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] items-stretch">
            <a href="article.html?handle=${encodeURIComponent(featured.handle)}" class="block bg-brand-cream aspect-[16/10] lg:aspect-auto min-h-[260px] overflow-hidden">
              <img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.image_alt || featured.title)}" width="720" height="450" class="w-full h-full object-cover object-top" />
            </a>
            <div class="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <div class="flex flex-wrap items-center gap-2">
                <span class="rounded-full bg-brand-blue px-3 py-0.5 text-[13px] text-brand-custard leading-none">Featured guide</span>
                ${tagsHtml}
              </div>
              <h2 class="mt-3.5 font-arco text-[clamp(1.4rem,2.6vw,2.1rem)] text-brand-blue leading-[1.1] [text-wrap:balance]">
                <a href="article.html?handle=${encodeURIComponent(featured.handle)}" class="hover:text-brand-green transition-colors">${escapeHtml(featured.title)}</a>
              </h2>
              <p class="mt-3 text-[18px] text-brand-brown leading-[1.42]">${escapeHtml(getExcerpt(featured))}</p>
              <div class="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-brand-line/60">
                <span class="text-[15px] text-brand-muted">${escapeHtml(featured.author)} · ${formatDate(featured.published_at)} · ${escapeHtml(getReadTime(featured.content))}</span>
                <a href="article.html?handle=${encodeURIComponent(featured.handle)}" class="btn-sheen inline-flex items-center gap-1.5 rounded-full bg-brand-green hover:bg-brand-blue text-brand-blue hover:text-brand-custard px-5 py-2.5 text-[17px] transition press">
                  Read article →
                </a>
              </div>
            </div>
          </article>`;
        } else {
          featuredWrap.innerHTML = '';
        }
      }

      const totalPages = Math.max(1, Math.ceil(gridSource.length / PER_PAGE));
      if (currentPage > totalPages) currentPage = totalPages;
      const start = (currentPage - 1) * PER_PAGE;
      const pageItems = gridSource.slice(start, start + PER_PAGE);

      grid.innerHTML = pageItems.map(articleCardMarkup).join('');

      if (paginationEl) {
        if (totalPages <= 1) {
          paginationEl.innerHTML = '';
        } else {
          paginationEl.innerHTML = Array.from({ length: totalPages }, (_, i) => {
            const p = i + 1;
            const active = p === currentPage;
            return `<button type="button" data-blog-page="${p}" aria-current="${active ? 'page' : 'false'}" class="size-10 rounded-full text-[16px] ${active ? 'bg-brand-blue text-brand-custard' : 'bg-white border border-brand-line text-brand-blue hover:bg-brand-milk'} transition cursor-pointer">${p}</button>`;
          }).join('');
          paginationEl.querySelectorAll('[data-blog-page]').forEach((b) => {
            b.addEventListener('click', () => {
              currentPage = Number(b.dataset.blogPage) || 1;
              render();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            });
          });
        }
      }
    }

    searchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (searchInput) searchQuery = searchInput.value;
      currentPage = 1;
      render();
    });

    searchInput?.addEventListener('input', () => {
      searchQuery = searchInput.value;
      currentPage = 1;
      render();
    });

    clearTagBtn?.addEventListener('click', () => setTag('all'));

    resetBtn?.addEventListener('click', () => {
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      setTag('all');
    });

    render();
    window.addEventListener('add8:articles-ready', render);
  }

  /* ---------------------------------------------------------
   * ARTICLE DETAIL (article.html)
   * --------------------------------------------------------- */
  function initArticleDetail() {
    const contentEl = document.getElementById('article-content');
    if (!contentEl) return;

    function renderTagLinks(el, tags) {
      if (!el) return;
      el.innerHTML = (tags || [])
        .map(
          (t) =>
            `<a href="blog.html?tag=${encodeURIComponent(t)}" class="rounded-full bg-brand-milk hover:bg-brand-custard px-3 py-1 text-[14px] text-brand-blue leading-none transition-colors">${escapeHtml(t)}</a>`
        )
        .join('');
    }

    function render() {
      const params = new URLSearchParams(window.location.search);
      const handle = params.get('handle') || '';
      const idx = Math.max(0, articles.findIndex((a) => a.handle === handle));
      const article = articles[idx] || articles[0];
      if (!article) return;

      document.title = `${article.title} — The add8 Journal`;

      const crumb = document.getElementById('article-breadcrumb-title');
      if (crumb) crumb.textContent = article.title;

      renderTagLinks(document.getElementById('article-tags'), article.tags);
      renderTagLinks(document.getElementById('article-footer-tags'), article.tags);

      const titleEl = document.getElementById('article-title');
      const excerptEl = document.getElementById('article-excerpt');
      const authorEl = document.getElementById('article-author');
      const dateEl = document.getElementById('article-date');
      const readEl = document.getElementById('article-read-time');
      const heroImg = document.getElementById('article-hero-img');

      if (titleEl) titleEl.textContent = article.title;
      if (excerptEl) excerptEl.textContent = getExcerpt(article);
      if (authorEl) authorEl.textContent = article.author;
      if (dateEl) {
        dateEl.textContent = formatDate(article.published_at);
        dateEl.setAttribute('datetime', article.published_at || '');
      }
      if (readEl) readEl.textContent = getReadTime(article.content);
      if (heroImg) {
        heroImg.src = article.image;
        heroImg.alt = article.image_alt || article.title;
      }

      contentEl.innerHTML = article.content;

      // Author card (Shopify native article.author only)
      const avatar = document.getElementById('article-author-avatar');
      const bioName = document.getElementById('article-author-bio-name');
      if (avatar) avatar.textContent = getInitials(article.author);
      if (bioName) bioName.textContent = article.author;

      // Shoppable sidebar card (Shopify OS 2.0: section.settings.featured_product)
      const shopCard = document.getElementById('article-shop-card');
      if (shopCard && store()) {
        const prod = store().getProductById(DEFAULT_FEATURED_PRODUCT_ID);
        shopCard.innerHTML = `
          <span class="inline-block rounded-full bg-brand-custard px-2.5 py-0.5 text-[12px] text-brand-blue leading-none">Featured in The Journal</span>
          <a href="product.html?id=${encodeURIComponent(prod.id)}" class="block rounded-[18px] bg-brand-paper p-3 aspect-[4/3] flex items-center justify-center hover:scale-[1.02] transition-transform">
            <img src="${prod.image}" alt="${escapeHtml(prod.flavour)} ${escapeHtml(prod.name)}" width="240" height="180" class="w-full h-full object-contain" />
          </a>
          <div>
            <h3 class="text-[20px] text-brand-custard leading-tight">${escapeHtml(prod.flavour)} ${escapeHtml(prod.name)}</h3>
            <p class="text-[14px] text-brand-cream/85 mt-0.5">${escapeHtml(prod.subtitle)}</p>
            <p class="mt-2 flex items-baseline gap-2">
              <span class="font-arco text-[22px] text-brand-custard tabular-nums">${store().formatINR(prod.price)}</span>
              <s class="text-[15px] text-brand-cream/65 tabular-nums">${store().formatINR(prod.mrp)}</s>
            </p>
          </div>
          <div class="grid gap-2">
            <button id="article-shop-add-btn" type="button" class="btn-sheen w-full py-2.5 rounded-full bg-brand-green hover:bg-brand-custard text-brand-blue text-[17px] transition press cursor-pointer">
              Add to cart
            </button>
            <a href="product.html?id=${encodeURIComponent(prod.id)}" class="text-center text-[15px] text-brand-cream underline decoration-brand-custard decoration-2 underline-offset-4 hover:text-brand-custard transition-colors">
              View product details →
            </a>
          </div>
        `;
        shopCard.querySelector('#article-shop-add-btn')?.addEventListener('click', (e) => {
          const btn = e.currentTarget;
          btn.textContent = 'Added to cart \u2713';
          store().addToCart(prod.id, 1, true, null, btn, 280);
          clearTimeout(btn._resetTimer);
          btn._resetTimer = setTimeout(() => {
            btn.textContent = 'Add to cart';
          }, 1400);
        });
      }

      // Prev / Next article links (blog.previous_article / blog.next_article)
      const prevNextEl = document.getElementById('article-prev-next');
      if (prevNextEl) {
        const prev = articles[idx - 1];
        const next = articles[idx + 1];
        prevNextEl.innerHTML = `
          ${
            prev
              ? `<a href="article.html?handle=${encodeURIComponent(prev.handle)}" class="rounded-[20px] bg-white border border-brand-line/80 p-4 hover:border-brand-blue transition-colors">
                  <span class="block text-[13px] text-brand-muted">← Previous article</span>
                  <span class="block mt-1 text-[17px] text-brand-blue leading-snug">${escapeHtml(prev.title)}</span>
                </a>`
              : '<div></div>'
          }
          ${
            next
              ? `<a href="article.html?handle=${encodeURIComponent(next.handle)}" class="rounded-[20px] bg-white border border-brand-line/80 p-4 text-right hover:border-brand-blue transition-colors">
                  <span class="block text-[13px] text-brand-muted">Next article →</span>
                  <span class="block mt-1 text-[17px] text-brand-blue leading-snug">${escapeHtml(next.title)}</span>
                </a>`
              : '<div></div>'
          }
        `;
      }

      // Related articles ranked by shared tags (tiebreaker: recency order)
      const relatedEl = document.getElementById('article-related');
      if (relatedEl) {
        const currentTags = new Set((article.tags || []).map((t) => t.toLowerCase()));
        const related = articles
          .map((a, order) => ({
            a,
            order,
            shared: (a.tags || []).filter((t) => currentTags.has(t.toLowerCase())).length,
          }))
          .filter((item) => item.a.handle !== article.handle)
          .sort((x, y) => y.shared - x.shared || x.order - y.order)
          .slice(0, 3)
          .map((item) => item.a);
        relatedEl.innerHTML = related.map(articleCardMarkup).join('');
      }
    }

    // Share link button
    document.getElementById('article-share-btn')?.addEventListener('click', () => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
      store()?.showToast('Article link copied to clipboard!');
    });

    // Reading progress bar
    const progressEl = document.getElementById('article-read-progress');
    if (progressEl) {
      const updateProgress = () => {
        const rect = contentEl.getBoundingClientRect();
        const total = Math.max(1, contentEl.offsetHeight - window.innerHeight * 0.55);
        const passed = Math.max(0, -rect.top + 120);
        const pct = Math.min(100, Math.round((passed / total) * 100));
        progressEl.style.width = `${pct}%`;
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
    }

    render();
    window.addEventListener('add8:articles-ready', render);
  }

  function initBlogTeaserGrids() {
    const grids = Array.from(document.querySelectorAll('[data-blog-teaser-grid]'));
    if (grids.length === 0) return;

    const renderGrids = () => {
      grids.forEach((grid) => {
        const limit = Number(grid.dataset.limit) || 3;
        grid.innerHTML = articles.slice(0, limit).map(articleCardMarkup).join('');
      });
    };

    renderGrids();
    window.addEventListener('add8:articles-ready', renderGrids);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initBlogListing();
    initArticleDetail();
    initBlogTeaserGrids();

    fetch('data/articles.json')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          articles = data;
          window.dispatchEvent(new CustomEvent('add8:articles-ready', { detail: articles }));
        }
      })
      .catch(() => {});
  });
})();
