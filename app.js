(function () {
  const STORAGE_KEYS = {
    FAVORITES: "nocturne_favorites_v1",
    PROGRESS: "nocturne_progress_v1",
    FONT_SIZE: "nocturne_fontsize_v1"
  };

  const state = {
    currentView: "view-home",
    selectedCountryId: null,
    shelfTab: "favorites",
    activeWorkId: null,
    barsVisible: true,
    favorites: loadJSON(STORAGE_KEYS.FAVORITES, []),
    progress: loadJSON(STORAGE_KEYS.PROGRESS, {}),
    fontSize: localStorage.getItem(STORAGE_KEYS.FONT_SIZE) || "md"
  };

  const els = {
    searchInput: document.getElementById("search-input"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    searchResultsSection: document.getElementById("search-results-section"),
    searchResultsList: document.getElementById("search-results-list"),
    continueSection: document.getElementById("continue-section"),
    continueCard: document.getElementById("continue-card"),
    homeWorksList: document.getElementById("home-works-list"),
    countriesList: document.getElementById("countries-list"),
    authorsList: document.getElementById("authors-list"),
    authorsTitle: document.getElementById("authors-title"),
    authorsSub: document.getElementById("authors-sub"),
    backToCountriesBtn: document.getElementById("back-to-countries-btn"),
    showAllAuthorsBtn: document.getElementById("show-all-authors-btn"),
    shelfFavoritesList: document.getElementById("shelf-favorites-list"),
    shelfHistoryList: document.getElementById("shelf-history-list"),
    navBtns: document.querySelectorAll(".nav-btn"),
    views: document.querySelectorAll(".view"),

    readerOverlay: document.getElementById("reader-overlay"),
    readerViewport: document.getElementById("reader-viewport"),
    readerBook: document.getElementById("reader-book"),
    readerHeaderTitle: document.getElementById("reader-header-title"),
    readerHeaderAuthor: document.getElementById("reader-header-author"),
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
      // ストレージ容量制限時は無視
    }
  }

  function getAuthor(authorId) {
    return AUTHORS.find((a) => a.id === authorId) || { name: "不明", origName: "", lifespan: "" };
  }

  function getCountry(countryId) {
    return COUNTRIES.find((c) => c.id === countryId) || { name: "その他", en: "OTHER" };
  }

  // ルビ記法 ｜漢字《かんじ》 を <ruby> に変換
  function parseRuby(text) {
    const escaped = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return escaped.replace(/｜([^《\n]+)《([^》\n]+)》/g, "<ruby>$1<rt>$2</rt></ruby>");
  }

  function escapeAttr(str) {
    return String(str).replace(/"/g, "&quot;");
  }

  function createWorkCardHTML(work, extraBadge = "") {
    const author = getAuthor(work.authorId);
    const country = getCountry(work.countryId);
    const isFav = state.favorites.includes(work.id);
    return `
      <article class="work-card" data-work-id="${escapeAttr(work.id)}">
        <div class="work-card-meta">${country.name} · ${author.name}</div>
        <h3 class="work-card-title">${parseRuby(work.title)}</h3>
        <p class="work-card-orig">${work.originalTitle}</p>
        <div class="work-card-footer">
          <span>${extraBadge || (isFav ? '<span class="badge-crimson">♥ 本棚登録済</span>' : "収録作品")}</span>
          <span>読む →</span>
        </div>
      </article>
    `;
  }

  function renderHome() {
    const sorted = [...WORKS].sort((a, b) => (a.addedAt < b.addedAt ? 1 : -1));
    els.homeWorksList.innerHTML = sorted.map((w) => createWorkCardHTML(w, "NEW")).join("");

    const historyEntries = Object.entries(state.progress)
      .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));

    if (historyEntries.length > 0) {
      const [latestId, prog] = historyEntries[0];
      const latestWork = WORKS.find((w) => w.id === latestId);
      if (latestWork) {
        els.continueSection.classList.remove("hidden");
        const pageInfo = prog.totalPages ? `${prog.page || 1} / ${prog.totalPages} 頁` : "読書中";
        els.continueCard.innerHTML = createWorkCardHTML(latestWork, `<span class="badge-crimson">栞：${pageInfo}</span>`);
      } else {
        els.continueSection.classList.add("hidden");
      }
    } else {
      els.continueSection.classList.add("hidden");
    }

    bindWorkCards(els.homeWorksList);
    bindWorkCards(els.continueCard);
  }

  function handleSearch() {
    const q = els.searchInput.value.trim().toLowerCase();
    els.clearSearchBtn.classList.toggle("hidden", q.length === 0);

    if (!q) {
      els.searchResultsSection.classList.add("hidden");
      els.searchResultsList.innerHTML = "";
      return;
    }

    const matches = WORKS.filter((w) => {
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
    els.countriesList.innerHTML = COUNTRIES.map((c) => {
      const authorCount = AUTHORS.filter((a) => a.countryId === c.id).length;
      const workCount = WORKS.filter((w) => w.countryId === c.id).length;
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
    const country = state.selectedCountryId ? getCountry(state.selectedCountryId) : null;
    const filteredAuthors = country
      ? AUTHORS.filter((a) => a.countryId === country.id)
      : AUTHORS;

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
      els.authorsList.innerHTML = `<div class="empty-msg">この国の作家はまだ登録されていません。</div>`;
      return;
    }

    els.authorsList.innerHTML = filteredAuthors.map((author) => {
      const works = WORKS.filter((w) => w.authorId === author.id);
      const worksHTML = works.length
        ? works
            .map(
              (w) => `
              <div class="author-work-link" data-work-id="${escapeAttr(w.id)}">
                <span>${parseRuby(w.title)} <small style="color:var(--text-muted)">(${w.originalTitle})</small></span>
                <span>→</span>
              </div>
            `
            )
            .join("")
        : `<div style="font-size:0.82rem;color:var(--text-dim);">作品準備中</div>`;

      return `
        <article class="author-card">
          <h3 class="author-name">${author.name}</h3>
          <p class="author-sub">${author.origName}${author.lifespan ? ` (${author.lifespan})` : ""}</p>
          <div class="author-works">${worksHTML}</div>
        </article>
      `;
    }).join("");

    els.authorsList.querySelectorAll(".author-work-link").forEach((el) => {
      el.addEventListener("click", () => openReader(el.dataset.workId));
    });
  }

  function renderBookshelf() {
    const favWorks = state.favorites
      .map((id) => WORKS.find((w) => w.id === id))
      .filter(Boolean);

    if (favWorks.length === 0) {
      els.shelfFavoritesList.innerHTML = `<div class="empty-msg">お気に入り登録された作品はありません。<br>読書画面の「♡」から追加できます。</div>`;
    } else {
      els.shelfFavoritesList.innerHTML = favWorks.map((w) => createWorkCardHTML(w, '<span class="badge-crimson">♥ お気に入り</span>')).join("");
      bindWorkCards(els.shelfFavoritesList);
    }

    const historyIds = Object.entries(state.progress)
      .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0))
      .map(([id]) => id);

    const historyWorks = historyIds
      .map((id) => ({ work: WORKS.find((w) => w.id === id), prog: state.progress[id] }))
      .filter((item) => Boolean(item.work));

    if (historyWorks.length === 0) {
      els.shelfHistoryList.innerHTML = `<div class="empty-msg">まだ読書履歴がありません。</div>`;
    } else {
      els.shelfHistoryList.innerHTML = historyWorks
        .map(({ work, prog }) => {
          const badge = prog.totalPages ? `栞：${prog.page || 1} / ${prog.totalPages} 頁` : "読書中";
          return createWorkCardHTML(work, badge);
        })
        .join("");
      bindWorkCards(els.shelfHistoryList);
    }

    const showFav = state.shelfTab === "favorites";
    els.shelfFavoritesList.classList.toggle("hidden", !showFav);
    els.shelfHistoryList.classList.toggle("hidden", showFav);
  }

  function bindWorkCards(container) {
    container.querySelectorAll(".work-card").forEach((card) => {
      card.addEventListener("click", () => openReader(card.dataset.workId));
    });
  }

  function switchView(targetId) {
    state.currentView = targetId;
    els.views.forEach((v) => v.classList.toggle("active", v.id === targetId));
    els.navBtns.forEach((b) => b.classList.toggle("active", b.dataset.target === targetId));

    if (targetId === "view-home") renderHome();
    if (targetId === "view-countries") renderCountries();
    if (targetId === "view-authors") renderAuthors();
    if (targetId === "view-bookshelf") renderBookshelf();
  }

  // =========================================
  // 読書リーダー制御（縦書き・右→左横めくり）
  // =========================================
  function applyFontSize(size) {
    state.fontSize = size;
    document.body.classList.remove("font-size-sm", "font-size-md", "font-size-lg", "font-size-xl");
    document.body.classList.add(`font-size-${size}`);
    els.sizeBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.size === size));
    localStorage.setItem(STORAGE_KEYS.FONT_SIZE, size);

    if (state.activeWorkId) {
      requestAnimationFrame(() => {
        rebuildChapterAnchors();
        updatePageIndicator();
      });
    }
  }

  function openReader(workId) {
    const work = WORKS.find((w) => w.id === workId);
    if (!work) return;

    state.activeWorkId = work.id;
    const author = getAuthor(work.authorId);
    const country = getCountry(work.countryId);

    els.readerHeaderTitle.textContent = work.title;
    els.readerHeaderAuthor.textContent = `${author.name} · ${work.originalTitle}`;
    updateBookmarkButton();

    const lines = work.body
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean);

    const chapters = [];
    let bodyHTML = `
      <section class="reader-cover">
        <div class="cover-country-author">${country.name}　${author.name}</div>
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

    els.readerOverlay.classList.remove("hidden");
    setBarsVisible(true);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        rebuildChapterAnchors();
        const saved = state.progress[work.id];
        const total = getTotalPages();
        const startPage = saved && saved.page ? Math.min(Math.max(1, saved.page), total) : 1;
        goToPage(startPage, false);
        saveProgress(startPage, total);
      });
    });
  }

  function closeReader() {
    const total = getTotalPages();
    const current = getCurrentPage();
    if (state.activeWorkId) {
      saveProgress(current, total);
    }
    state.activeWorkId = null;
    closeTOC();
    els.readerOverlay.classList.add("hidden");
    if (state.currentView === "view-home") renderHome();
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
  }

  function getPageWidth() {
    return Math.max(1, els.readerViewport.clientWidth || window.innerWidth);
  }

  function getTotalPages() {
    const pageW = getPageWidth();
    const totalW = els.readerViewport.scrollWidth;
    return Math.max(1, Math.round(totalW / pageW));
  }

  function getMaxOffset() {
    return Math.max(0, els.readerViewport.scrollWidth - getPageWidth());
  }

  function getCurrentPage() {
    const pageW = getPageWidth();
    const maxOff = getMaxOffset();
    if (maxOff === 0) return 1;

    const sl = els.readerViewport.scrollLeft;
    const offsetFromRight = sl < 0 ? Math.abs(sl) : maxOff - sl;
    const page = Math.round(offsetFromRight / pageW) + 1;
    return Math.min(Math.max(1, page), getTotalPages());
  }

  function goToPage(pageNum, smooth = true) {
    const total = getTotalPages();
    const targetPage = Math.min(Math.max(1, pageNum), total);
    const pageW = getPageWidth();
    const maxOff = getMaxOffset();
    const offsetFromRight = Math.min(maxOff, (targetPage - 1) * pageW);

    const currentSl = els.readerViewport.scrollLeft;
    const targetScrollLeft = currentSl < 0 ? -offsetFromRight : maxOff - offsetFromRight;

    els.readerViewport.scrollTo({
      left: targetScrollLeft,
      behavior: smooth ? "smooth" : "auto"
    });

    setTimeout(() => {
      updatePageIndicator();
      if (state.activeWorkId) {
        saveProgress(getCurrentPage(), getTotalPages());
      }
    }, smooth ? 220 : 40);
  }

  function updatePageIndicator() {
    const cur = getCurrentPage();
    const tot = getTotalPages();
    els.readerPageIndicator.textContent = `${cur} / ${tot}`;
  }

  function saveProgress(page, totalPages) {
    if (!state.activeWorkId) return;
    state.progress[state.activeWorkId] = {
      page,
      totalPages,
      updatedAt: Date.now()
    };
    saveJSON(STORAGE_KEYS.PROGRESS, state.progress);
  }

  let chapterAnchors = [];

  function rebuildChapterAnchors() {
    const headings = els.readerBook.querySelectorAll(".reader-chapter-heading");
    const pageW = getPageWidth();
    const bookRect = els.readerBook.getBoundingClientRect();

    chapterAnchors = Array.from(headings).map((h) => {
      const hRect = h.getBoundingClientRect();
      const distFromRight = Math.max(0, bookRect.right - hRect.right);
      const page = Math.floor(distFromRight / pageW) + 1;
      return { id: h.id, page };
    });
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
        rebuildChapterAnchors();
        const found = chapterAnchors.find((a) => a.id === btn.dataset.chId);
        closeTOC();
        if (found) {
          goToPage(found.page, true);
        }
      });
    });
  }

  function openTOC() {
    rebuildChapterAnchors();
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

    els.backToCountriesBtn.addEventListener("click", () => switchView("view-countries"));
    els.showAllAuthorsBtn.addEventListener("click", () => {
      state.selectedCountryId = null;
      renderAuthors();
    });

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

    els.btnNextPage.addEventListener("click", () => goToPage(getCurrentPage() + 1, true));
    els.btnPrevPage.addEventListener("click", () => goToPage(getCurrentPage() - 1, true));

    // スワイプで確実に1ページめくる＆タップで前後/メニュー切替
    let touchStartX = 0;
    let touchStartY = 0;
    let touchMoved = false;

    els.readerViewport.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchMoved = false;
      },
      { passive: true }
    );

    els.readerViewport.addEventListener(
      "touchmove",
      (e) => {
        if (!e.touches.length) return;
        const dx = Math.abs(e.touches[0].clientX - touchStartX);
        const dy = Math.abs(e.touches[0].clientY - touchStartY);
        if (dx > 10 || dy > 10) {
          touchMoved = true;
        }
      },
      { passive: true }
    );

    els.readerViewport.addEventListener("touchend", (e) => {
      if (!e.changedTouches.length) return;
      const endX = e.changedTouches[0].clientX;
      const diffX = endX - touchStartX;
      const w = getPageWidth();

      if (Math.abs(diffX) >= 35) {
        if (diffX < 0) {
          goToPage(getCurrentPage() + 1, true);
        } else {
          goToPage(getCurrentPage() - 1, true);
        }
        return;
      }

      if (!touchMoved) {
        if (endX < w * 0.25) {
          goToPage(getCurrentPage() + 1, true);
        } else if (endX > w * 0.75) {
          goToPage(getCurrentPage() - 1, true);
        } else {
          setBarsVisible(!state.barsVisible);
        }
      }
    });

    let scrollTimer = null;
    els.readerViewport.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        updatePageIndicator();
        if (state.activeWorkId) {
          saveProgress(getCurrentPage(), getTotalPages());
        }
      }, 120);
    });

    window.addEventListener("resize", () => {
      if (state.activeWorkId) {
        rebuildChapterAnchors();
        updatePageIndicator();
      }
    });
  }

  applyFontSize(state.fontSize);
  bindEvents();
  switchView("view-home");
})();
