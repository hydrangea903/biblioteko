(function () {
  const STORAGE_KEYS = {
    FAVORITES: "nocturne_favorites_v1",
    PROGRESS: "nocturne_progress_v1",
    FONT_SIZE: "nocturne_fontsize_v1"
  };

  const MODE_LABELS = {
    jp: "訳文",
    orig: "原語"
  };

  const state = {
    currentView: "view-home",
    selectedCountryId: null,
    selectedAuthorId: null,
    shelfTab: "favorites",
    activeWorkId: null,
    activeMode: "jp",
    // "vertical-page"（縦書き・横めくり） または "horizontal-scroll"（横書き・縦スクロール）
    readerLayout: "vertical-page",
    barsVisible: true,
    currentPage: 1,
    totalPages: 1,
    favorites: loadJSON(STORAGE_KEYS.FAVORITES, []),
    progress: loadJSON(STORAGE_KEYS.PROGRESS, {}),
    fontSize: localStorage.getItem(STORAGE_KEYS.FONT_SIZE) || "md"
  };

  function ensureAuthorDetailView() {
    let view = document.getElementById("view-author-detail");
    if (view) return view;

    const mainView = document.querySelector(".main-view");
    if (!mainView) return null;

    view = document.createElement("section");
    view.id = "view-author-detail";
    view.className = "view";
    view.innerHTML = `
      <header class="sub-header">
        <div class="sub-header-top">
          <button type="button" id="back-to-authors-btn" class="ghost-btn">← 作者一覧へ</button>
        </div>
        <p id="author-detail-sub" class="gothic-sub">AUTHOR</p>
        <h2 id="author-detail-name" class="sub-title">作家名</h2>
        <p id="author-detail-meta" class="author-sub"></p>
      </header>
      <div id="author-detail-works" class="card-list"></div>
    `;
    mainView.appendChild(view);
    return view;
  }

  function ensureLayoutToggleButton() {
    let btn = document.getElementById("reader-layout-btn");
    if (btn) return btn;

    const topActions = document.querySelector(".reader-top-actions");
    if (!topActions) return null;

    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "reader-layout-btn";
    btn.className = "reader-action-btn";
    btn.textContent = "横書";
    topActions.insertBefore(btn, topActions.firstChild);
    return btn;
  }

  ensureAuthorDetailView();
  ensureLayoutToggleButton();

  const els = {
    searchInput: document.getElementById("search-input"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    searchResultsSection: document.getElementById("search-results-section"),
    searchResultsList: document.getElementById("search-results-list"),
    continueSection: document.getElementById("continue-section"),
    continueCard: document.getElementById("continue-card"),
    homeWorksList: document.getElementById("home-works-list"),
    heroCtaPrimary: document.getElementById("hero-cta-primary"),
    heroCtaBookshelf: document.getElementById("hero-cta-bookshelf"),
    footerWorksList: document.getElementById("footer-works-list"),
    countriesList: document.getElementById("countries-list"),
    authorsList: document.getElementById("authors-list"),
    authorsTitle: document.getElementById("authors-title"),
    authorsSub: document.getElementById("authors-sub"),
    backToCountriesBtn: document.getElementById("back-to-countries-btn"),
    showAllAuthorsBtn: document.getElementById("show-all-authors-btn"),
    backToAuthorsBtn: document.getElementById("back-to-authors-btn"),
    authorDetailSub: document.getElementById("author-detail-sub"),
    authorDetailName: document.getElementById("author-detail-name"),
    authorDetailMeta: document.getElementById("author-detail-meta"),
    authorDetailWorks: document.getElementById("author-detail-works"),
    shelfFavoritesList: document.getElementById("shelf-favorites-list"),
    shelfHistoryList: document.getElementById("shelf-history-list"),
    readingStats: document.getElementById("reading-stats"),
    cmdPalette: document.getElementById("cmd-palette"),
    cmdInput: document.getElementById("cmd-input"),
    cmdResults: document.getElementById("cmd-results"),
    cmdkTrigger: document.getElementById("cmdk-trigger"),
    toastRegion: document.getElementById("toast-region"),
    navBtns: document.querySelectorAll(".nav-btn"),

    readerOverlay: document.getElementById("reader-overlay"),
    readerViewport: document.getElementById("reader-viewport"),
    readerBook: document.getElementById("reader-book"),
    readerHeaderTitle: document.getElementById("reader-header-title"),
    readerHeaderAuthor: document.getElementById("reader-header-author"),
    readerLayoutBtn: document.getElementById("reader-layout-btn"),
    readerBookmarkBtn: document.getElementById("reader-bookmark-btn"),
    readerCloseBtn: document.getElementById("reader-close-btn"),
    readerTocBtn: document.getElementById("reader-toc-btn"),
    readerTopBar: document.getElementById("reader-top-bar"),
    readerBottomBar: document.getElementById("reader-bottom-bar"),
    readerPageIndicator: document.getElementById("reader-page-indicator"),
    btnPrevPage: document.getElementById("btn-prev-page"),
    btnNextPage: document.getElementById("btn-next-page"),
    sizeBtns: document.querySelectorAll(".size-btn"),

    tocDrawer: document.getElementById("toc-drawer"),
    tocBackdrop: document.getElementById("toc-backdrop"),
    tocList: document.getElementById("toc-list"),
    tocCloseBtn: document.getElementById("toc-close-btn")
  };

  function isHorizontalScroll() {
    return state.readerLayout === "horizontal-scroll";
  }

  function getDefaultLayoutForMode(mode) {
    return mode === "orig" ? "horizontal-scroll" : "vertical-page";
  }

  function updateLayoutButtonLabel() {
    if (!els.readerLayoutBtn) return;
    // 現在の向きの反対を表示して「どちらに切り替えられるか」わかりやすくする
    els.readerLayoutBtn.textContent = isHorizontalScroll() ? "縦書" : "横書";
  }

  function applyReaderLayoutClass() {
    if (!els.readerOverlay) return;
    els.readerOverlay.classList.remove("layout-vertical-page", "layout-horizontal-scroll");
    els.readerOverlay.classList.add(
      isHorizontalScroll() ? "layout-horizontal-scroll" : "layout-vertical-page"
    );
    updateLayoutButtonLabel();
  }

  function getAllViews() {
    return document.querySelectorAll(".view");
  }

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
      // 容量制限時は無視
    }
  }

  function getCountriesData() {
    return typeof COUNTRIES !== "undefined" && Array.isArray(COUNTRIES) ? COUNTRIES : [];
  }

  function getAuthorsData() {
    return typeof AUTHORS !== "undefined" && Array.isArray(AUTHORS) ? AUTHORS : [];
  }

  function getWorksData() {
    return typeof WORKS !== "undefined" && Array.isArray(WORKS) ? WORKS : [];
  }

  function getAuthor(authorId) {
    return getAuthorsData().find((a) => a.id === authorId) || { name: "不明", origName: "", lifespan: "" };
  }

  function getCountry(countryId) {
    return getCountriesData().find((c) => c.id === countryId) || { name: "その他", en: "OTHER" };
  }

  function parseRuby(text) {
    const escaped = String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return escaped.replace(/｜([^《\n]+)《([^》\n]+)》/g, "<ruby>$1<rt>$2</rt></ruby>");
  }

  function stripRuby(text) {
    return String(text || "").replace(/｜([^《\n]+)《[^》\n]+》/g, "$1");
  }

  function escapeAttr(str) {
    return String(str).replace(/"/g, "&quot;");
  }

  function getProgressKey(workId, mode) {
    return `${workId}__${mode || "jp"}`;
  }

  function getFirstAvailableMode(work) {
    const modes = work.modes || {};
    if (modes.jp) return "jp";
    if (modes.orig) return "orig";
    return "jp";
  }

  function renderModeButtonsHTML(work) {
    const modes = work.modes || {};
    const order = ["jp", "orig"];
    return `
      <div class="mode-btn-group">
        ${order
          .map((modeKey) => {
            const hasUrl = Boolean(modes[modeKey]);
            return `
              <button
                type="button"
                class="mode-btn"
                data-work-id="${escapeAttr(work.id)}"
                data-mode="${modeKey}"
                ${hasUrl ? "" : "disabled"}
              >${MODE_LABELS[modeKey]}</button>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function createWorkCardHTML(work, extraBadge = "") {
    const author = getAuthor(work.authorId);
    const country = getCountry(work.countryId);
    const isFav = state.favorites.includes(work.id);
    const thumb = work.image
      ? `<div class="work-card-thumb"><img src="${escapeAttr(work.image)}" alt="${escapeAttr(work.imageAlt || work.originalTitle)}" loading="lazy" /></div>`
      : "";
    return `
      <article class="work-card" data-work-id="${escapeAttr(work.id)}">
        <div class="work-card-body">
          <div class="work-card-plate">
            <div class="work-card-meta">${country.name} · ${author.name}</div>
            <h3 class="work-card-title">${parseRuby(work.title)}</h3>
            <p class="work-card-orig">${work.originalTitle}</p>
          </div>
          ${thumb}
        </div>
        <div class="work-card-actions">
          <span>${extraBadge || (isFav ? '<span class="badge-crimson">♥ 本棚登録済</span>' : "収録作品")}</span>
          ${renderModeButtonsHTML(work)}
        </div>
      </article>
    `;
  }

  function renderHome() {
    const works = getWorksData();
    if (!works.length) {
      els.homeWorksList.innerHTML = `<div class="empty-msg">作品データ（data.js）が見つかりません。</div>`;
      els.continueSection.classList.add("hidden");
      return;
    }

    const sorted = [...works].sort((a, b) => (a.addedAt < b.addedAt ? 1 : -1));
    els.homeWorksList.innerHTML = sorted.map((w) => createWorkCardHTML(w, "NEW")).join("");

    const historyEntries = Object.entries(state.progress)
      .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));

    if (historyEntries.length > 0) {
      const [latestKey, prog] = historyEntries[0];
      const latestWorkId = prog.workId || latestKey.split("__")[0];
      const latestMode = prog.mode || latestKey.split("__")[1] || "jp";
      const latestWork = works.find((w) => w.id === latestWorkId);
      if (latestWork) {
        els.continueSection.classList.remove("hidden");
        const modeLabel = MODE_LABELS[latestMode] || "訳文";
        const pageInfo = prog.totalPages ? `${modeLabel} ${prog.page || 1}/${prog.totalPages}頁` : modeLabel;
        els.continueCard.innerHTML = createWorkCardHTML(
          latestWork,
          `<span class="badge-crimson">栞：${pageInfo}</span>`
        );
      } else {
        els.continueSection.classList.add("hidden");
      }
    } else {
      els.continueSection.classList.add("hidden");
    }

    bindWorkCards(els.homeWorksList);
    bindWorkCards(els.continueCard);

    if (els.heroCtaPrimary) {
      els.heroCtaPrimary.textContent = getLatestProgress() ? "続きから読む" : "読み始める";
    }
  }

  // ---- フッターとCTA（方向4） ----
  function getLatestProgress() {
    const entries = Object.entries(state.progress).sort(
      (a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0)
    );
    if (!entries.length) return null;
    const [key, prog] = entries[0];
    const wId = prog.workId || key.split("__")[0];
    const mode = prog.mode || key.split("__")[1] || "jp";
    const work = getWorksData().find((w) => w.id === wId);
    return work ? { work, mode, prog } : null;
  }

  function openContinueOrFirst() {
    const latest = getLatestProgress();
    if (latest) {
      openReader(latest.work.id, latest.mode);
      return;
    }
    const works = getWorksData();
    const first = works.find((w) => w.id === "contes_cruels") || works[0];
    if (first) openReader(first.id, getFirstAvailableMode(first));
  }

  function renderFooterWorks() {
    if (!els.footerWorksList) return;
    els.footerWorksList.innerHTML = getWorksData()
      .map((w) => {
        const author = getAuthor(w.authorId);
        return `<li><button type="button" data-footer-work="${escapeAttr(w.id)}">${stripRuby(w.title)} — ${author ? stripRuby(author.name) : ""}</button></li>`;
      })
      .join("");
    els.footerWorksList.querySelectorAll("[data-footer-work]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const work = getWorksData().find((w) => w.id === btn.dataset.footerWork);
        if (work) openReader(work.id, getFirstAvailableMode(work));
      });
    });
  }

  function handleSearch() {
    const q = els.searchInput.value.trim().toLowerCase();
    els.clearSearchBtn.classList.toggle("hidden", q.length === 0);

    if (!q) {
      els.searchResultsSection.classList.add("hidden");
      els.searchResultsList.innerHTML = "";
      return;
    }

    const matches = getWorksData().filter((w) => {
      const author = getAuthor(w.authorId);
      const country = getCountry(w.countryId);
      const target = [
        w.title,
        w.originalTitle,
        author.name,
        author.origName,
        country.name,
        country.en
      ]
        .join(" ")
        .toLowerCase();
      return target.includes(q);
    });

    els.searchResultsSection.classList.remove("hidden");
    if (matches.length === 0) {
      els.searchResultsList.innerHTML = `<div class="empty-msg">「${els.searchInput.value}」に一致する作品は見つかりませんでした。</div>`;
    } else {
      els.searchResultsList.innerHTML = matches.map((w) => createWorkCardHTML(w)).join("");
      bindWorkCards(els.searchResultsList);
    }
  }

  function renderCountries() {
    const countries = getCountriesData();
    const authors = getAuthorsData();
    const works = getWorksData();

    if (!countries.length) {
      els.countriesList.innerHTML = `<div class="empty-msg">国データ（data.js）が見つかりません。</div>`;
      return;
    }

    els.countriesList.innerHTML = countries.map((c) => {
      const authorCount = authors.filter((a) => a.countryId === c.id).length;
      const workCount = works.filter((w) => w.countryId === c.id).length;
      return `
        <button class="country-card" data-country-id="${escapeAttr(c.id)}">
          <div class="country-en">${c.en}</div>
          <div class="country-jp">${c.name}</div>
          <div class="country-count">作家 ${authorCount}名 · 作品 ${workCount}編</div>
        </button>
      `;
    }).join("");

    els.countriesList.querySelectorAll(".country-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedCountryId = btn.dataset.countryId;
        switchView("view-authors");
      });
    });
  }

  function renderAuthors() {
    const authors = getAuthorsData();
    const country = state.selectedCountryId ? getCountry(state.selectedCountryId) : null;
    const filteredAuthors = country
      ? authors.filter((a) => a.countryId === country.id)
      : authors;

    if (country) {
      els.authorsSub.textContent = country.en;
      els.authorsTitle.textContent = `${country.name}の作家`;
      els.backToCountriesBtn.classList.remove("hidden");
      els.showAllAuthorsBtn.classList.remove("hidden");
    } else {
      els.authorsSub.textContent = "ALL AUTHORS";
      els.authorsTitle.textContent = "全作家一覧";
      els.backToCountriesBtn.classList.add("hidden");
      els.showAllAuthorsBtn.classList.add("hidden");
    }

    if (filteredAuthors.length === 0) {
      els.authorsList.innerHTML = `<div class="empty-msg">表示できる作家データがありません。</div>`;
      return;
    }

    els.authorsList.innerHTML = filteredAuthors.map((author) => {
      const c = getCountry(author.countryId);
      const lifeText = author.lifespan ? ` · ${author.lifespan}` : "";
      return `
        <button type="button" class="author-item-btn" data-author-id="${escapeAttr(author.id)}">
          <span class="author-item-main">
            <span class="author-name">${parseRuby(author.name)}</span>
            <span class="author-sub">${c.name} · ${author.origName}${lifeText}</span>
          </span>
          <span class="author-item-arrow">›</span>
        </button>
      `;
    }).join("");

    els.authorsList.querySelectorAll(".author-item-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedAuthorId = btn.dataset.authorId;
        switchView("view-author-detail");
      });
    });
  }

  function renderAuthorDetail() {
    const author = getAuthor(state.selectedAuthorId);
    const country = getCountry(author.countryId);
    const works = getWorksData().filter((w) => w.authorId === state.selectedAuthorId);

    els.authorDetailSub.textContent = country.en;
    els.authorDetailName.innerHTML = parseRuby(author.name);
    els.authorDetailMeta.textContent = `${country.name} · ${author.origName}${author.lifespan ? ` (${author.lifespan})` : ""}`;

    if (!state.selectedAuthorId || works.length === 0) {
      els.authorDetailWorks.innerHTML = `<div class="empty-msg">この作家の収録作品はまだありません。</div>`;
      return;
    }

    els.authorDetailWorks.innerHTML = works.map((w) => createWorkCardHTML(w)).join("");
    bindWorkCards(els.authorDetailWorks);
  }

  function renderBookshelf() {
    const works = getWorksData();
    const favWorks = state.favorites
      .map((id) => works.find((w) => w.id === id))
      .filter(Boolean);

    if (favWorks.length === 0) {
      els.shelfFavoritesList.innerHTML = `<div class="empty-msg">お気に入り登録された作品はありません。<br>読書画面の「♡」から追加できます。</div>`;
    } else {
      els.shelfFavoritesList.innerHTML =
        `<p class="shelf-drag-hint">ドラッグで並べ替えできます</p>` +
        favWorks
          .map((w) => createWorkCardHTML(w, '<span class="badge-crimson">♥ お気に入り</span>'))
          .join("");
      bindWorkCards(els.shelfFavoritesList);
      bindShelfDrag(els.shelfFavoritesList);
    }

    const historyEntries = Object.entries(state.progress)
      .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));

    const historyItems = historyEntries
      .map(([key, prog]) => {
        const wId = prog.workId || key.split("__")[0];
        const mode = prog.mode || key.split("__")[1] || "jp";
        return { work: works.find((w) => w.id === wId), mode, prog };
      })
      .filter((item) => Boolean(item.work));

    renderReadingStats(historyItems);

    if (historyItems.length === 0) {
      els.shelfHistoryList.innerHTML = `<div class="empty-msg">まだ読書履歴がありません。</div>`;
    } else {
      els.shelfHistoryList.innerHTML = historyItems
        .map(({ work, mode, prog }) => {
          const modeLabel = MODE_LABELS[mode] || "訳文";
          const badge = prog.totalPages
            ? `栞：${modeLabel} ${prog.page || 1} / ${prog.totalPages} 頁`
            : `${modeLabel} 読書中`;
          return createWorkCardHTML(work, badge);
        })
        .join("");
      bindWorkCards(els.shelfHistoryList);
    }

    const showFav = state.shelfTab === "favorites";
    els.shelfFavoritesList.classList.toggle("hidden", !showFav);
    els.shelfHistoryList.classList.toggle("hidden", showFav);
  }

  function bindModeButtons(container) {
    container.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (btn.disabled) return;
        openReader(btn.dataset.workId, btn.dataset.mode);
      });
    });
  }

  function bindWorkCards(container) {
    bindModeButtons(container);
    container.querySelectorAll(".work-card").forEach((card, idx) => {
      observeReveal(card, idx * 0.05);
      card.addEventListener("click", () => {
        if (suppressCardClick) return;
        const work = getWorksData().find((w) => w.id === card.dataset.workId);
        if (!work) return;
        openReader(work.id, getFirstAvailableMode(work));
      });
    });
  }

  function switchView(targetId) {
    state.currentView = targetId;
    const mainViewEl = document.querySelector(".main-view");
    if (mainViewEl) mainViewEl.scrollTop = 0;
    getAllViews().forEach((v) => v.classList.toggle("active", v.id === targetId));
    els.navBtns.forEach((b) => {
      const target = b.dataset.target;
      const isActive = target === targetId || (target === "view-authors" && targetId === "view-author-detail");
      b.classList.toggle("active", isActive);
    });

    if (targetId === "view-home") renderHome();
    if (targetId === "view-countries") renderCountries();
    if (targetId === "view-authors") renderAuthors();
    if (targetId === "view-author-detail") renderAuthorDetail();
    if (targetId === "view-bookshelf") renderBookshelf();
  }

  // =========================================
  // 読書リーダー制御（縦書き横めくり ⇄ 横書き縦スクロール）
  // =========================================
  let chapterAnchors = [];

  function getPageWidth() {
    return Math.max(1, els.readerViewport.clientWidth || window.innerWidth);
  }

  function syncScrollProgressIndicator() {
    if (!isHorizontalScroll()) return;
    const maxScroll = Math.max(1, els.readerViewport.scrollHeight - els.readerViewport.clientHeight);
    const ratio = Math.min(1, Math.max(0, els.readerViewport.scrollTop / maxScroll));
    const pct = Math.round(ratio * 100);
    els.readerPageIndicator.textContent = `${pct}%`;
  }

  function recalculatePagination() {
    if (isHorizontalScroll()) {
      els.readerBook.style.transform = "none";
      syncScrollProgressIndicator();
      return;
    }

    els.readerBook.classList.add("no-anim");
    els.readerBook.style.transform = "translateX(0px)";

    const pageW = getPageWidth();
    const bookW = Math.max(pageW, els.readerBook.scrollWidth);
    state.totalPages = Math.max(1, Math.ceil(bookW / pageW));

    rebuildChapterAnchors(pageW);

    if (state.currentPage > state.totalPages) {
      state.currentPage = state.totalPages;
    }
    applyPageTransform(state.currentPage, false);
    updatePageIndicator();
  }

  function applyPageTransform(pageNum, animate = true) {
    if (isHorizontalScroll()) return;

    const pageW = getPageWidth();
    const bookW = Math.max(pageW, els.readerBook.scrollWidth);
    const maxShift = Math.max(0, bookW - pageW);
    const offset = Math.max(0, maxShift - (pageNum - 1) * pageW);

    if (!animate) {
      els.readerBook.classList.add("no-anim");
    } else {
      els.readerBook.classList.remove("no-anim");
    }

    els.readerBook.style.transform = `translateX(-${offset}px)`;

    if (!animate) {
      requestAnimationFrame(() => {
        els.readerBook.classList.remove("no-anim");
      });
    }
  }

  function goToPage(pageNum, animate = true) {
    if (isHorizontalScroll()) {
      const step = Math.max(160, Math.round(els.readerViewport.clientHeight * 0.75));
      const direction = pageNum > state.currentPage ? 1 : -1;
      els.readerViewport.scrollBy({ top: direction * step, behavior: animate ? "smooth" : "auto" });
      state.currentPage = Math.max(1, pageNum);
      return;
    }

    const target = Math.min(Math.max(1, pageNum), state.totalPages);
    state.currentPage = target;
    applyPageTransform(target, animate);
    updatePageIndicator();
    if (state.activeWorkId) {
      saveProgress(target, state.totalPages);
    }
  }

  function updatePageIndicator() {
    if (isHorizontalScroll()) {
      syncScrollProgressIndicator();
      return;
    }
    els.readerPageIndicator.textContent = `${state.currentPage} / ${state.totalPages}`;
  }

  function saveProgress(page, totalPages) {
    if (!state.activeWorkId) return;
    const key = getProgressKey(state.activeWorkId, state.activeMode);
    state.progress[key] = {
      workId: state.activeWorkId,
      mode: state.activeMode,
      page,
      totalPages,
      updatedAt: Date.now()
    };
    saveJSON(STORAGE_KEYS.PROGRESS, state.progress);
  }

  function rebuildChapterAnchors(pageW) {
    const pw = pageW || getPageWidth();
    const headings = els.readerBook.querySelectorAll(".reader-chapter-heading");
    const bookRect = els.readerBook.getBoundingClientRect();

    chapterAnchors = Array.from(headings).map((h) => {
      const hRect = h.getBoundingClientRect();
      const distFromStart = Math.max(0, bookRect.right - hRect.right);
      const page = Math.min(state.totalPages, Math.max(1, Math.floor(distFromStart / pw) + 1));
      return { id: h.id, page };
    });
  }

  function toggleReaderLayout() {
    state.readerLayout = isHorizontalScroll() ? "vertical-page" : "horizontal-scroll";
    applyReaderLayoutClass();

    if (!isHorizontalScroll()) {
      els.readerViewport.scrollTop = 0;
      state.currentPage = 1;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          recalculatePagination();
        });
      });
    } else {
      els.readerBook.style.transform = "none";
      els.readerViewport.scrollTop = 0;
      syncScrollProgressIndicator();
    }
  }

  function applyFontSize(size) {
    state.fontSize = size;
    document.body.classList.remove("font-size-sm", "font-size-md", "font-size-lg", "font-size-xl");
    document.body.classList.add(`font-size-${size}`);
    els.sizeBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.size === size));
    localStorage.setItem(STORAGE_KEYS.FONT_SIZE, size);

    if (state.activeWorkId && !isHorizontalScroll()) {
      requestAnimationFrame(() => {
        recalculatePagination();
      });
    }
  }

  async function openReader(workId, mode = "jp") {
    const work = getWorksData().find((w) => w.id === workId);
    if (!work) return;

    const chosenMode = (work.modes && work.modes[mode]) ? mode : getFirstAvailableMode(work);
    const fileUrl = work.modes && work.modes[chosenMode];

    state.activeWorkId = work.id;
    state.activeMode = chosenMode;
    state.readerLayout = getDefaultLayoutForMode(chosenMode);
    applyReaderLayoutClass();

    const author = getAuthor(work.authorId);
    const country = getCountry(work.countryId);
    const modeLabel = MODE_LABELS[chosenMode] || "訳文";

    els.readerHeaderTitle.textContent = `${stripRuby(work.title)}【${modeLabel}】`;
    els.readerHeaderAuthor.textContent = `${author.name} · ${work.originalTitle}`;
    updateBookmarkButton();

    els.readerOverlay.classList.remove("hidden");
    setBarsVisible(true);
    els.readerViewport.scrollTop = 0;
    els.readerBook.classList.add("no-anim");
    els.readerBook.style.transform = isHorizontalScroll() ? "none" : "translateX(0px)";
    els.readerBook.innerHTML = `<p class="reader-paragraph">本文を読み込んでいます…</p>`;

    let rawText = "";
    if (fileUrl) {
      try {
        const res = await fetch(fileUrl);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        rawText = await res.text();
      } catch (err) {
        els.readerBook.innerHTML = `<p class="reader-paragraph">テキストファイル（${fileUrl}）を読み込めませんでした。</p>`;
        renderTOC([]);
        return;
      }
    } else if (work.body) {
      rawText = work.body;
    } else {
      els.readerBook.innerHTML = `<p class="reader-paragraph">このモードの本文はまだ登録されていません。</p>`;
      renderTOC([]);
      return;
    }

    const lines = rawText
      .split(/\r?\n+/)
      .map((l) => l.trim())
      .filter(Boolean);

    const chapters = [];
    let bodyHTML = `
      <section class="reader-cover">
        <div class="cover-country-author">${country.name}　${author.name}（${modeLabel}）</div>
        <h1 class="cover-title">${parseRuby(work.title)}</h1>
        <div class="cover-orig">${work.originalTitle}</div>
      </section>
    `;

    lines.forEach((line, idx) => {
      if (line.startsWith("## ")) {
        const headingText = line.replace(/^##\s+/, "");
        const chId = `ch-${idx}`;
        chapters.push({ id: chId, title: headingText });
        bodyHTML += `<h2 id="${chId}" class="reader-chapter-heading">${parseRuby(headingText)}</h2>`;
      } else {
        bodyHTML += `<p class="reader-paragraph">${parseRuby(line)}</p>`;
      }
    });

    els.readerBook.innerHTML = bodyHTML;
    renderTOC(chapters);

    if (isHorizontalScroll()) {
      state.currentPage = 1;
      state.totalPages = 1;
      syncScrollProgressIndicator();
      saveProgress(1, 1);
      return;
    }

    const saved = state.progress[getProgressKey(work.id, chosenMode)];
    state.currentPage = saved && saved.page ? Math.max(1, saved.page) : 1;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        recalculatePagination();
        saveProgress(state.currentPage, state.totalPages);
      });
    });
  }

  function closeReader() {
    if (state.activeWorkId) {
      saveProgress(state.currentPage, state.totalPages);
    }
    state.activeWorkId = null;
    closeTOC();
    els.readerOverlay.classList.add("hidden");
    if (state.currentView === "view-home") renderHome();
    if (state.currentView === "view-author-detail") renderAuthorDetail();
    if (state.currentView === "view-bookshelf") renderBookshelf();
  }

  function updateBookmarkButton() {
    if (!state.activeWorkId) return;
    const isFav = state.favorites.includes(state.activeWorkId);
    els.readerBookmarkBtn.textContent = isFav ? "♥" : "♡";
    els.readerBookmarkBtn.classList.toggle("active-fav", isFav);
  }

  function toggleBookmark() {
    if (!state.activeWorkId) return;
    const idx = state.favorites.indexOf(state.activeWorkId);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
    } else {
      state.favorites.unshift(state.activeWorkId);
    }
    saveJSON(STORAGE_KEYS.FAVORITES, state.favorites);
    updateBookmarkButton();
    showToast(idx >= 0 ? "本棚から外したよ" : "♥ 本棚に追加したよ");
    // しおりボタンのポップ
    els.readerBookmarkBtn.classList.remove("fav-pop");
    void els.readerBookmarkBtn.offsetWidth;
    els.readerBookmarkBtn.classList.add("fav-pop");
  }

  function renderTOC(chapters) {
    if (!chapters.length) {
      els.tocList.innerHTML = `<li class="empty-msg">章見出しのない短編作品です。</li>`;
      return;
    }
    els.tocList.innerHTML = chapters
      .map(
        (ch) => `
        <li>
          <button class="toc-item-btn" data-ch-id="${escapeAttr(ch.id)}">
            ${parseRuby(ch.title)}
          </button>
        </li>
      `
      )
      .join("");

    els.tocList.querySelectorAll(".toc-item-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetEl = document.getElementById(btn.dataset.chId);
        closeTOC();
        if (!targetEl) return;

        if (isHorizontalScroll()) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }

        recalculatePagination();
        const found = chapterAnchors.find((a) => a.id === btn.dataset.chId);
        if (found) {
          goToPage(found.page, true);
        }
      });
    });
  }

  function openTOC() {
    if (!isHorizontalScroll()) {
      recalculatePagination();
    }
    els.tocDrawer.classList.remove("hidden");
    els.tocBackdrop.classList.remove("hidden");
  }

  function closeTOC() {
    els.tocDrawer.classList.add("hidden");
    els.tocBackdrop.classList.add("hidden");
  }

  function setBarsVisible(visible) {
    state.barsVisible = visible;
    els.readerTopBar.classList.toggle("bars-hidden", !visible);
    els.readerBottomBar.classList.toggle("bars-hidden", !visible);
    els.readerTopBar.classList.remove("hidden");
    els.readerBottomBar.classList.remove("hidden");
  }

  function bindEvents() {
    els.navBtns.forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.target));
    });

    els.searchInput.addEventListener("input", handleSearch);
    els.clearSearchBtn.addEventListener("click", () => {
      els.searchInput.value = "";
      handleSearch();
    });

    if (els.heroCtaPrimary) els.heroCtaPrimary.addEventListener("click", openContinueOrFirst);
    if (els.heroCtaBookshelf) {
      els.heroCtaBookshelf.addEventListener("click", () => switchView("view-bookshelf"));
    }
    document.querySelectorAll("[data-footer-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.footerView));
    });

    els.backToCountriesBtn.addEventListener("click", () => switchView("view-countries"));
    els.showAllAuthorsBtn.addEventListener("click", () => {
      state.selectedCountryId = null;
      renderAuthors();
    });

    if (els.backToAuthorsBtn) {
      els.backToAuthorsBtn.addEventListener("click", () => switchView("view-authors"));
    }

    if (els.readerLayoutBtn) {
      els.readerLayoutBtn.addEventListener("click", toggleReaderLayout);
    }

    document.querySelectorAll(".shelf-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.shelfTab = tab.dataset.shelfTab;
        document.querySelectorAll(".shelf-tab").forEach((t) => t.classList.toggle("active", t === tab));
        renderBookshelf();
      });
    });

    els.readerCloseBtn.addEventListener("click", closeReader);
    els.readerBookmarkBtn.addEventListener("click", toggleBookmark);
    els.readerTocBtn.addEventListener("click", openTOC);
    els.tocCloseBtn.addEventListener("click", closeTOC);
    els.tocBackdrop.addEventListener("click", closeTOC);

    els.sizeBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyFontSize(btn.dataset.size));
    });

    els.btnNextPage.addEventListener("click", () => goToPage(state.currentPage + 1, true));
    els.btnPrevPage.addEventListener("click", () => goToPage(state.currentPage - 1, true));

    els.readerViewport.addEventListener("scroll", () => {
      if (isHorizontalScroll()) {
        syncScrollProgressIndicator();
      }
    }, { passive: true });

    let startX = 0;
    let startY = 0;
    let isDragging = false;

    els.readerViewport.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches.length) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isDragging = false;
      },
      { passive: true }
    );

    els.readerViewport.addEventListener(
      "touchmove",
      (e) => {
        if (!e.touches.length) return;
        const dx = Math.abs(e.touches[0].clientX - startX);
        const dy = Math.abs(e.touches[0].clientY - startY);
        if (dx > 10 || dy > 10) {
          isDragging = true;
        }
      },
      { passive: true }
    );

    els.readerViewport.addEventListener("touchend", (e) => {
      if (!e.changedTouches.length) return;
      const endX = e.changedTouches[0].clientX;
      const diffX = endX - startX;
      const w = getPageWidth();

      if (isHorizontalScroll()) {
        // 横書き縦スクロール中は、純粋なタップ（移動なし）のときだけメニューバー表示を切替
        if (!isDragging && Math.abs(diffX) < 10) {
          setBarsVisible(!state.barsVisible);
        }
        return;
      }

      if (Math.abs(diffX) >= 30) {
        if (diffX < 0) {
          goToPage(state.currentPage + 1, true);
        } else {
          goToPage(state.currentPage - 1, true);
        }
        return;
      }

      if (!isDragging) {
        if (endX < w * 0.25) {
          goToPage(state.currentPage + 1, true);
        } else if (endX > w * 0.75) {
          goToPage(state.currentPage - 1, true);
        } else {
          setBarsVisible(!state.barsVisible);
        }
      }
    });

    window.addEventListener("resize", () => {
      if (state.activeWorkId && !isHorizontalScroll()) {
        recalculatePagination();
      }
    });
  }

  // =========================================
  // 動きの演出（方向1）— 上品なモーション
  // reduced-motion の設定がある環境では何もしない。
  // =========================================
  let revealObserver = null;

  function observeReveal(el, delay = 0) {
    if (!revealObserver || !el) return;
    el.style.setProperty("--reveal-delay", `${delay}s`);
    el.classList.add("reveal");
    revealObserver.observe(el);
  }

  function initMotion() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    // 1) ヒーローのラテン語「Bibliotheca Nocturna」をスクランブル表示
    const latin = document.querySelector(".hero-latin");
    if (latin) {
      const finalText = latin.textContent;
      const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const totalFrames = 28;
      let frame = 0;
      const timer = setInterval(() => {
        frame += 1;
        const settled = Math.floor((frame * finalText.length) / totalFrames);
        let out = "";
        for (let i = 0; i < finalText.length; i += 1) {
          if (finalText[i] === " ") {
            out += " ";
            continue;
          }
          out += i < settled ? finalText[i] : glyphs[Math.floor(Math.random() * glyphs.length)];
        }
        latin.textContent = out;
        if (frame >= totalFrames) {
          clearInterval(timer);
          latin.textContent = finalText;
        }
      }, 30);
    }

    // 2) スクロールでふわりと現れる（カード・見出し）
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".gothic-header, .hero-figure, .section-title, .sub-title").forEach((el) => observeReveal(el));

    // 3) ヒーローの視差：スクロールで静物画がゆっくり沈む
    //    transform とは別の translate プロパティを使うので、ふわり表示と干渉しない
    const figure = document.querySelector(".hero-figure");
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking || !figure) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 240);
          figure.style.translate = `0 ${y * 0.06}px`;
          ticking = false;
        });
      },
      { passive: true }
    );

    // 4) マグネティックなボタン：カーソルに少し引き寄せられる（細いポインタのときだけ）
    if (finePointer) {
      document.addEventListener("pointermove", (e) => {
        const btn = e.target.closest ? e.target.closest(".mode-btn") : null;
        if (!btn || btn.disabled) return;
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
        const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
        btn.style.transform = `translate(${dx * 5}px, ${dy * 4}px)`;
      });
      document.addEventListener("pointerout", (e) => {
        const btn = e.target.closest ? e.target.closest(".mode-btn") : null;
        if (btn) btn.style.transform = "";
      });
    }
  }

  // =========================================
  // 使い勝手（方向2）— トースト、⌘Kパレット、読書記録、ドラッグ
  // =========================================
  let suppressCardClick = false;

  function showToast(message) {
    if (!els.toastRegion) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    let gone = false;
    const removeToast = () => {
      if (gone) return;
      gone = true;
      clearTimeout(timer);
      toast.classList.add("is-leaving");
      setTimeout(() => toast.remove(), 260);
    };
    const timer = setTimeout(removeToast, 2800);
    toast.addEventListener("click", removeToast);
    els.toastRegion.appendChild(toast);
  }

  // ---- ⌘K コマンドパレット ----
  let cmdItems = [];
  let cmdActiveIndex = 0;

  function buildCmdItems() {
    const items = [];
    getWorksData().forEach((w) => {
      const author = getAuthor(w.authorId);
      const country = getCountry(w.countryId);
      items.push({
        group: "作品",
        title: stripRuby(w.title),
        sub: `${country ? country.name : ""} · ${author ? stripRuby(author.name) : ""} — ${w.originalTitle}`,
        keys: [stripRuby(w.title), w.originalTitle, author ? stripRuby(author.name) : "", author ? author.origName : "", country ? country.name : ""].join(" ").toLowerCase(),
        run: () => openReader(w.id, getFirstAvailableMode(w))
      });
    });
    getAuthorsData().forEach((a) => {
      const c = getCountry(a.countryId);
      items.push({
        group: "作家",
        title: stripRuby(a.name),
        sub: `${c ? c.name : ""} · ${a.origName}`,
        keys: [stripRuby(a.name), a.origName, c ? c.name : ""].join(" ").toLowerCase(),
        run: () => {
          state.selectedAuthorId = a.id;
          switchView("view-author-detail");
        }
      });
    });
    getCountriesData().forEach((c) => {
      items.push({
        group: "国",
        title: c.name,
        sub: c.en || "",
        keys: [c.name, c.en || ""].join(" ").toLowerCase(),
        run: () => {
          state.selectedCountryId = c.id;
          switchView("view-authors");
        }
      });
    });
    items.push({
      group: "行き先",
      title: "私の本棚を開く",
      sub: "お気に入りと読書履歴",
      keys: "本棚 私室 お気に入り 履歴",
      run: () => switchView("view-bookshelf")
    });
    const entries = Object.entries(state.progress).sort(
      (a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0)
    );
    if (entries.length) {
      const [key, prog] = entries[0];
      const wId = prog.workId || key.split("__")[0];
      const mode = prog.mode || key.split("__")[1] || "jp";
      const work = getWorksData().find((w) => w.id === wId);
      if (work) {
        items.push({
          group: "行き先",
          title: `続きから読む — ${stripRuby(work.title)}`,
          sub: `${MODE_LABELS[mode] || "訳文"} ${prog.page || 1} / ${prog.totalPages || "?"} 頁`,
          keys: "続き 読書 栞",
          run: () => openReader(wId, mode)
        });
      }
    }
    return items;
  }

  function renderCmdResults(q) {
    const query = q.trim().toLowerCase();
    const matched = query
      ? cmdItems.filter((item) => item.keys.includes(query))
      : [...cmdItems.filter((item) => item.group === "行き先"), ...cmdItems.filter((item) => item.group !== "行き先")];
    const shown = matched.slice(0, 8);
    cmdActiveIndex = 0;
    if (!shown.length) {
      els.cmdResults.innerHTML = `<div class="cmd-empty">見つからなかったよ。別の言葉で探してみてね。</div>`;
      return;
    }
    let html = "";
    let lastGroup = "";
    shown.forEach((item, i) => {
      if (item.group !== lastGroup) {
        html += `<div class="cmd-group-label">${item.group}</div>`;
        lastGroup = item.group;
      }
      html += `<button type="button" class="cmd-item${i === cmdActiveIndex ? " active" : ""}" data-cmd-idx="${i}">
        <span class="cmd-item-title">${item.title}</span>
        <span class="cmd-item-sub">${item.sub}</span>
      </button>`;
    });
    els.cmdResults.innerHTML = html;
    els.cmdResults.querySelectorAll(".cmd-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = shown[Number(btn.dataset.cmdIdx)];
        if (!item) return;
        closeCmdPalette();
        item.run();
      });
      btn.addEventListener("pointerenter", () => setCmdActive(Number(btn.dataset.cmdIdx)));
    });
    // data-cmd-idx は表示上の連番なので、実行時は shown から引く
    els.cmdResults._shown = shown;
  }

  function setCmdActive(i) {
    const items = els.cmdResults.querySelectorAll(".cmd-item");
    if (!items.length) return;
    cmdActiveIndex = (i + items.length) % items.length;
    items.forEach((el, idx) => el.classList.toggle("active", idx === cmdActiveIndex));
  }

  function openCmdPalette() {
    if (state.activeWorkId) return;
    cmdItems = buildCmdItems();
    els.cmdPalette.classList.remove("hidden");
    els.cmdInput.value = "";
    renderCmdResults("");
    els.cmdInput.focus();
  }

  function closeCmdPalette() {
    els.cmdPalette.classList.add("hidden");
    if (els.cmdkTrigger) els.cmdkTrigger.focus();
  }

  function initUsability() {
    if (els.cmdkTrigger) els.cmdkTrigger.addEventListener("click", openCmdPalette);
    if (els.cmdInput) {
      els.cmdInput.addEventListener("input", () => renderCmdResults(els.cmdInput.value));
      els.cmdInput.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setCmdActive(cmdActiveIndex + 1);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setCmdActive(cmdActiveIndex - 1);
        } else if (e.key === "Enter") {
          e.preventDefault();
          const shown = els.cmdResults._shown || [];
          const item = shown[cmdActiveIndex];
          if (item) {
            closeCmdPalette();
            item.run();
          }
        }
      });
    }
    const backdrop = els.cmdPalette ? els.cmdPalette.querySelector("[data-cmd-close]") : null;
    if (backdrop) backdrop.addEventListener("click", closeCmdPalette);
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (state.activeWorkId) return;
        if (els.cmdPalette.classList.contains("hidden")) openCmdPalette();
        else closeCmdPalette();
      } else if (e.key === "Escape" && !els.cmdPalette.classList.contains("hidden")) {
        closeCmdPalette();
      }
    });
  }

  // ---- 読書の記録（本棚） ----
  function renderReadingStats(historyItems) {
    if (!els.readingStats) return;
    if (!historyItems.length) {
      els.readingStats.innerHTML = `<div class="reading-stats-panel">
        <p class="reading-stats-title">READING RECORD · 読書の記録</p>
        <p class="reading-stats-empty">まだ読書の記録がありません。作品を開くと、ここに進み具合が並びます。</p>
      </div>`;
      return;
    }
    const byWork = new Map();
    historyItems.forEach(({ work, prog }) => {
      const pct = prog.totalPages ? (prog.page || 1) / prog.totalPages : 0;
      const prev = byWork.get(work.id);
      if (!prev || pct > prev.pct || (pct === prev.pct && (prog.updatedAt || 0) > (prev.prog.updatedAt || 0))) {
        byWork.set(work.id, { work, prog, pct });
      }
    });
    const entries = [...byWork.values()].sort(
      (a, b) => (b.prog.updatedAt || 0) - (a.prog.updatedAt || 0)
    );
    const readPages = entries.reduce(
      (s, e) => s + (e.prog.totalPages ? Math.min(e.prog.page || 1, e.prog.totalPages) : 0),
      0
    );
    const finished = entries.filter(
      (e) => e.prog.totalPages && (e.prog.page || 1) >= e.prog.totalPages
    ).length;
    const bars = entries.slice(0, 5).map(({ work, pct }) => {
      const p = Math.round(pct * 100);
      return `<div class="read-bar-row">
        <div class="read-bar-head"><span>${stripRuby(work.title)}</span><span class="read-bar-pct">${p}%</span></div>
        <div class="read-bar"><div class="read-bar-fill" style="width:${p}%"></div></div>
      </div>`;
    }).join("");
    els.readingStats.innerHTML = `<div class="reading-stats-panel">
      <p class="reading-stats-title">READING RECORD · 読書の記録</p>
      <div class="reading-stats-row">
        <div class="reading-stat"><span class="reading-stat-num">${readPages}</span><span class="reading-stat-label">読んだ頁</span></div>
        <div class="reading-stat"><span class="reading-stat-num">${finished}</span><span class="reading-stat-label">完読</span></div>
        <div class="reading-stat"><span class="reading-stat-num">${entries.length - finished}</span><span class="reading-stat-label">読書中</span></div>
      </div>
      ${bars}
    </div>`;
  }

  // ---- 本棚のドラッグ並べ替え ----
  function bindShelfDrag(container) {
    let draggedId = null;
    const clearIndicators = () => {
      container.querySelectorAll(".drop-before").forEach((el) => el.classList.remove("drop-before"));
    };
    container.querySelectorAll(".work-card").forEach((card) => {
      card.draggable = true;
      card.addEventListener("dragstart", (e) => {
        draggedId = card.dataset.workId;
        suppressCardClick = true;
        card.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        try {
          e.dataTransfer.setData("text/plain", draggedId);
        } catch (_) {}
      });
      card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
        clearIndicators();
        draggedId = null;
        setTimeout(() => {
          suppressCardClick = false;
        }, 60);
      });
      card.addEventListener("dragover", (e) => {
        if (!draggedId || draggedId === card.dataset.workId) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        clearIndicators();
        card.classList.add("drop-before");
      });
      card.addEventListener("drop", (e) => {
        e.preventDefault();
        if (!draggedId || draggedId === card.dataset.workId) return;
        const from = state.favorites.indexOf(draggedId);
        let to = state.favorites.indexOf(card.dataset.workId);
        if (from < 0 || to < 0) return;
        state.favorites.splice(from, 1);
        if (from < to) to -= 1;
        state.favorites.splice(to, 0, draggedId);
        saveJSON(STORAGE_KEYS.FAVORITES, state.favorites);
        renderBookshelf();
        showToast("本棚の並びを変えたよ");
      });
    });
    container.addEventListener("dragover", (e) => {
      if (!draggedId) return;
      if (e.target === container) {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        clearIndicators();
      }
    });
    container.addEventListener("drop", (e) => {
      if (e.target !== container || !draggedId) return;
      e.preventDefault();
      const from = state.favorites.indexOf(draggedId);
      if (from < 0) return;
      state.favorites.splice(from, 1);
      state.favorites.push(draggedId);
      saveJSON(STORAGE_KEYS.FAVORITES, state.favorites);
      renderBookshelf();
      showToast("本棚の並びを変えたよ");
    });
  }

  applyFontSize(state.fontSize);
  bindEvents();
  initMotion();
  initUsability();
  renderFooterWorks();
  if (window.lucide) lucide.createIcons();
  switchView("view-home");
})();
