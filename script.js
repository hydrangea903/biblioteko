
/* =====================================
   BIBLIOTEKO - Library Navigation
   ===================================== */

const books = [
  {
    id: "book001",
    title: "A Christmas Carol",
    japanese: "クリスマス・キャロル",
    author: "Charles Dickens",
    country: "イギリス"
  },
  {
    id: "book002",
    title: "The Necklace",
    japanese: "首飾り",
    author: "Guy de Maupassant",
    country: "フランス"
  },
  {
    id: "book003",
    title: "The Sandman",
    japanese: "砂男",
    author: "E.T.A. Hoffmann",
    country: "ドイツ"
  },
  {
    id: "book004",
    title: "The Queen of Spades",
    japanese: "スペードの女王",
    author: "Alexander Pushkin",
    country: "ロシア"
  },
  {
    id: "book005",
    title: "Rip Van Winkle",
    japanese: "リップ・ヴァン・ウィンクル",
    author: "Washington Irving",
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
    makeElement("p", "", "出身国：" + book.country)
  );

  const button = makeElement(
    "button",
    "primary-button"
  );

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

  return card;
}

/* 本棚の表示 */

function renderBookshelf() {
  bookshelfArea.innerHTML = "";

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
    if (book) {
      bookshelfArea.appendChild(createBookCard(book));
    }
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

  setHeading("THE WORLD LIBRARY", "国を選んで文学の旅へ");

  const grid = makeElement("div", "country-grid");

  countries.forEach(country => {
    const button = makeElement(
      "button",
      "country-card"
    );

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

  setHeading(
    currentCountry,
    "作家を選んでください"
  );

  const authors = [
    ...new Set(
      books
        .filter(book => book.country === currentCountry)
        .map(book => book.author)
    )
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
    const card = makeElement(
      "button",
      "author-card"
    );

    card.appendChild(
      makeElement("span", "author-icon", "✒")
    );

    card.appendChild(
      makeElement("span", "author-name", author)
    );

    const count = books.filter(
      book =>
        book.country === currentCountry &&
        book.author === author
    ).length;

    card.appendChild(
      makeElement(
        "span",
        "author-count",
        count + " WORKS"
      )
    );

    card.addEventListener("click", () => {
      currentAuthor = author;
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

  setHeading(
    currentAuthor,
    "この作家の著作"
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
    book.japanese.includes(keyword) ||
    book.author.toLowerCase().includes(keyword) ||
    book.country.includes(keyword)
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
