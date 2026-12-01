
/* =====================================
   BIBLIOTEKO - Library Navigation
   ===================================== */

const books = [
  {
    id: "book001",
    title: "A Christmas Carol",
    japanese: "クリスマス・キャロル",
    author: "チャールズ・ディケンズ",
    authorOriginal: "Charles Dickens",
    country: "イギリス"
  },
  {
    id: "book002",
    title: "The Necklace",
    japanese: "首飾り",
    author: "ギ・ド・モーパッサン",
    authorOriginal: "Guy de Maupassant",
    country: "フランス",
    epub: "books/necklace/the-necklace.epub"
  },
  {
    id: "book003",
    title: "The Sandman",
    japanese: "砂男",
    author: "E.T.A.ホフマン",
    authorOriginal: "E.T.A. Hoffmann",
    country: "ドイツ"
  },
  {
    id: "book004",
    title: "The Queen of Spades",
    japanese: "スペードの女王",
    author: "アレクサンドル・プーシキン",
    authorOriginal: "Alexander Pushkin",
    country: "ロシア"
  },
  {
    id: "book005",
    title: "Rip Van Winkle",
    japanese: "リップ・ヴァン・ウィンクル",
    author: "ワシントン・アーヴィング",
    authorOriginal: "Washington Irving",
    country: "アメリカ"
  }
];

const countries = [
  { name: "イギリス", flag: "🇬🇧" },
  { name: "フランス", flag: "🇫🇷" },
  { name: "ドイツ", flag: "🇩🇪" },
  { name: "ロシア", flag: "🇷🇺" },
  { name: "アメリカ", flag: "🇺🇸" },
  { name: "イタリア", flag: "🇮🇹" },
  { name: "その他", flag: "🌍" }
];

const libraryArea = document.getElementById("library-books");
const bookshelfArea = document.getElementById("my-bookshelf");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");
const startButton = document.getElementById("start-reading");

let currentCountry = null;
let currentAuthor = null;

/* 要素を作る */

function makeElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  return element;
}

/* 本棚の保存 */

function getMyBooks() {
  try {
    return JSON.parse(
      localStorage.getItem("biblioteko-bookshelf")
    ) || [];
  } catch (error) {
    return [];
  }
}

function saveMyBooks(list) {
  localStorage.setItem(
    "biblioteko-bookshelf",
    JSON.stringify(list)
  );
}

/* 本棚に追加・削除 */

function addToShelf(id) {
  const list = getMyBooks();

  if (!list.includes(id)) {
    list.push(id);
    saveMyBooks(list);
  }

  renderBookshelf();
  renderCurrentPage();
}

function removeFromShelf(id) {
  const list = getMyBooks().filter(item => item !== id);
  saveMyBooks(list);

  renderBookshelf();
  renderCurrentPage();
}

/* 作品カード */

function createBookCard(book) {
  const card = makeElement("article", "book-card");

  card.appendChild(
    makeElement("h3", "", book.japanese)
  );

  card.appendChild(
    makeElement("p", "", book.title)
  );

  card.appendChild(
    makeElement("p", "", book.author)
  );

  card.appendChild(
    makeElement("p", "", book.authorOriginal)
  );

  card.appendChild(
    makeElement("p", "", "出身国：" + book.country)
  );

  const button = makeElement("button", "primary-button");

  const inShelf = getMyBooks().includes(book.id);

  button.textContent = inShelf
    ? "本棚から削除"
    : "本棚に追加";

  button.addEventListener("click", () => {
    if (getMyBooks().includes(book.id)) {
      removeFromShelf(book.id);
    } else {
      addToShelf(book.id);
    }
  });

  card.appendChild(button);
  if (book.epub) {
  const readButton = makeElement("button", "primary-button", "読む");
  readButton.type = "button";
  readButton.addEventListener("click", () => openReader(book));
  card.appendChild(readButton);
}

  return card;
}

/* 本棚：背表紙スタイル */

function renderBookshelf() {
  bookshelfArea.innerHTML = "";
  bookshelfArea.classList.add("bookshelf-spines");

  const list = getMyBooks();

  if (list.length === 0) {
    bookshelfArea.appendChild(
      makeElement(
        "p",
        "empty-message",
        "まだ本棚に作品がありません。"
      )
    );
    return;
  }

  list.forEach(id => {
    const book = books.find(item => item.id === id);

    if (!book) return;

    const item = makeElement("div", "bookshelf-item");

    const spine = makeElement(
      "button",
      "bookshelf-spine",
      book.japanese
    );

    spine.type = "button";
    spine.title = book.japanese + " を開く";
    spine.setAttribute("aria-label", book.japanese + " の作品一覧を開く");

    spine.addEventListener("click", () => {
      currentCountry = book.country;
      currentAuthor = book.author;
      renderAuthorBooks();

      libraryArea.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });

    const removeButton = makeElement(
      "button",
      "bookshelf-remove",
      "×"
    );

    removeButton.type = "button";
    removeButton.title = "本棚から削除";
    removeButton.setAttribute(
      "aria-label",
      book.japanese + " を本棚から削除"
    );

    removeButton.addEventListener("click", () => {
      removeFromShelf(book.id);
    });

    item.append(spine, removeButton);
    bookshelfArea.appendChild(item);
  });
}

/* 図書館の見出し */

function setHeading(title, description) {
  const heading = makeElement("h2", "", title);

  const sub = makeElement(
    "p",
    "section-description",
    description
  );

  libraryArea.append(heading, sub);
}

/* 国一覧 */

function renderCountries() {
  libraryArea.innerHTML = "";

  currentCountry = null;
  currentAuthor = null;

  setHeading("THE WORLD LIBRARY", "国を選んで文学の旅へ");

  const grid = makeElement("div", "country-grid");

  countries.forEach(country => {
    const button = makeElement("button", "country-card");

    const flag = makeElement(
      "span",
      "country-flag",
      country.flag
    );

    const name = makeElement(
      "span",
      "country-name",
      country.name
    );

    const count = books.filter(
      book => book.country === country.name
    ).length;

    const number = makeElement(
      "span",
      "country-count",
      count + " AUTHORS"
    );

    button.append(flag, name, number);

    button.addEventListener("click", () => {
      currentCountry = country.name;
      currentAuthor = null;
      renderAuthors();
    });

    grid.appendChild(button);
  });

  libraryArea.appendChild(grid);
}

/* 作家一覧 */

function renderAuthors() {
  libraryArea.innerHTML = "";

  const back = makeElement(
    "button",
    "back-button",
    "← 国一覧へ戻る"
  );

  back.addEventListener("click", renderCountries);
  libraryArea.appendChild(back);

  setHeading(currentCountry, "作家を選んでください");

  const authors = [
    ...new Map(
      books
        .filter(book => book.country === currentCountry)
        .map(book => [
          book.author,
          {
            name: book.author,
            originalName: book.authorOriginal
          }
        ])
    ).values()
  ];

  if (authors.length === 0) {
    libraryArea.appendChild(
      makeElement(
        "p",
        "empty-message",
        "この国の作家は、これから追加していきます。"
      )
    );
    return;
  }

  const grid = makeElement("div", "author-grid");

  authors.forEach(author => {
    const card = makeElement("button", "author-card");

    card.appendChild(
      makeElement("span", "author-icon", "✒")
    );

    card.appendChild(
      makeElement("span", "author-name", author.name)
    );

    card.appendChild(
      makeElement(
        "span",
        "author-original",
        author.originalName
      )
    );

    const count = books.filter(
      book =>
        book.country === currentCountry &&
        book.author === author.name
    ).length;

    card.appendChild(
      makeElement(
        "span",
        "author-count",
        count + " WORKS"
      )
    );

    card.addEventListener("click", () => {
      currentAuthor = author.name;
      renderAuthorBooks();
    });

    grid.appendChild(card);
  });

  libraryArea.appendChild(grid);
}

/* 作家の著作一覧 */

function renderAuthorBooks() {
  libraryArea.innerHTML = "";

  const back = makeElement(
    "button",
    "back-button",
    "← 作家一覧へ戻る"
  );

  back.addEventListener("click", renderAuthors);
  libraryArea.appendChild(back);

  const authorBook = books.find(
    book => book.author === currentAuthor
  );

  const originalName = authorBook
    ? authorBook.authorOriginal
    : "";

  setHeading(
    currentAuthor,
    originalName + " · この作家の著作"
  );

  const works = books.filter(
    book => book.author === currentAuthor
  );

  works.forEach(book => {
    libraryArea.appendChild(createBookCard(book));
  });
}

/* 現在の画面を再表示 */

function renderCurrentPage() {
  if (currentAuthor) {
    renderAuthorBooks();
  } else if (currentCountry) {
    renderAuthors();
  } else {
    renderCountries();
  }
}

/* 検索 */

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLowerCase();

  searchResults.innerHTML = "";

  if (!keyword) return;

  const results = books.filter(book =>
    book.title.toLowerCase().includes(keyword) ||
    book.japanese.toLowerCase().includes(keyword) ||
    book.author.toLowerCase().includes(keyword) ||
    book.authorOriginal.toLowerCase().includes(keyword) ||
    book.country.toLowerCase().includes(keyword)
  );

  if (results.length === 0) {
    searchResults.textContent =
      "作品が見つかりませんでした。";
    return;
  }

  results.forEach(book => {
    searchResults.appendChild(createBookCard(book));
  });
});

/* 読書するボタン */

startButton.addEventListener("click", () => {
  document.querySelector(".library-section")
    .scrollIntoView({ behavior: "smooth" });
});

/* 初期表示 */

renderCountries();
renderBookshelf();

console.log("BIBLIOTEKO Library Ready!");
// BIBLIOTEKO - EPUB READER
// =====================================
// BIBLIOTEKO - EPUB READER
// =====================================

let epubBook = null;
let epubRendition = null;
let readerFontSize = 18;

function openReader(book) {
  const room = document.getElementById("reading-room");
  const title = document.getElementById("reader-title");
  const author = document.getElementById("reader-author");
  const viewer = document.getElementById("epub-viewer");

  if (!room || !viewer || !window.ePub) {
    alert("読書画面を読み込めませんでした。");
    return;
  }

  title.textContent = book.japanese;
  author.textContent = book.author;

  room.hidden = false;
  viewer.innerHTML = "本を読み込んでいます...";

  const url = new URL(book.epub, document.baseURI).href;

  if (epubBook) {
    epubBook.destroy();
  }

  epubBook = ePub(url);

  epubRendition = epubBook.renderTo(viewer, {
    width: "100%",
    height: "100%",
    flow: "scrolled-doc",
    spread: "none"
  });

  epubRendition.themes.default({
    body: {
      color: "#F2E9DF !important",
      background: "#120D10 !important",
      "font-family": "serif",
      "line-height": "2 !important",
      padding: "1rem !important"
    },
    p: {
      color: "#F2E9DF !important",
      "line-height": "2 !important"
    },
    h1: { color: "#C5A46D !important" },
    h2: { color: "#C5A46D !important" },
    h3: { color: "#C5A46D !important" }
  });

  epubRendition.themes.fontSize(`${readerFontSize}px`);

  epubRendition.display()
    .then(() => {
      room.scrollIntoView({ behavior: "smooth" });
    })
    .catch(error => {
      viewer.textContent =
        "本を読み込めませんでした。EPUBファイルの場所を確認してください。";
      console.error(error);
    });
}

// 図書館へ戻る
document.getElementById("close-reader")?.addEventListener("click", () => {
  const room = document.getElementById("reading-room");
  room.hidden = true;

  document.querySelector(".library-section")
    ?.scrollIntoView({ behavior: "smooth" });
});

// 文字を大きくする
document.getElementById("font-increase")?.addEventListener("click", () => {
  readerFontSize = Math.min(readerFontSize + 2, 32);
  epubRendition?.themes.fontSize(`${readerFontSize}px`);
});

// 文字を小さくする
document.getElementById("font-decrease")?.addEventListener("click", () => {
  readerFontSize = Math.max(readerFontSize - 2, 12);
  epubRendition?.themes.fontSize(`${readerFontSize}px`);
});