
/* =================================
   BIBLIOTEKO
   Library System
   ================================= */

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

/* HTMLの各エリアを取得 */

const libraryArea = document.getElementById("library-books");
const bookshelfArea = document.getElementById("my-bookshelf");
const searchInput = document.getElementById("search-input");
const startButton = document.getElementById("start-reading");

/* 本棚のデータを保存 */

function getMyBooks() {
  try {
    return JSON.parse(
      localStorage.getItem("biblioteko-bookshelf")
    ) || [];
  } catch (error) {
    return [];
  }
}

function saveMyBooks(myBooks) {
  localStorage.setItem(
    "biblioteko-bookshelf",
    JSON.stringify(myBooks)
  );
}

/* 作品カードを作る */

function createBookCard(book, isInShelf = false) {
  const card = document.createElement("article");
  card.className = "book-card";

  const title = document.createElement("h3");
  title.textContent = book.japanese;

  const original = document.createElement("p");
  original.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = book.author;

  const country = document.createElement("p");
  country.textContent = "出身国：" + book.country;

  const button = document.createElement("button");
  button.className = "primary-button";

  button.textContent = isInShelf
    ? "本棚から削除"
    : "本棚に追加";

  button.style.fontSize = "14px";
  button.style.padding = "9px 15px";
  button.style.minWidth = "auto";

  button.addEventListener("click", () => {
    if (isInShelf) {
      removeFromShelf(book.id);
    } else {
      addToShelf(book.id);
    }
  });

  card.append(title, original, author, country, button);

  return card;
}

/* 図書館を表示 */

function renderLibrary(list = books) {
  libraryArea.innerHTML = "";

  if (list.length === 0) {
    libraryArea.textContent = "作品が見つかりませんでした。";
    return;
  }

  list.forEach(book => {
    libraryArea.appendChild(createBookCard(book));
  });
}

/* 自分の本棚を表示 */

function renderBookshelf() {
  const myBooks = getMyBooks();

  bookshelfArea.innerHTML = "";

  if (myBooks.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "まだ本棚に作品がありません。";
    bookshelfArea.appendChild(message);
    return;
  }

  myBooks.forEach(id => {
    const book = books.find(item => item.id === id);

    if (book) {
      bookshelfArea.appendChild(
        createBookCard(book, true)
      );
    }
  });
}

/* 本棚に追加 */

function addToShelf(id) {
  const myBooks = getMyBooks();

  if (!myBooks.includes(id)) {
    myBooks.push(id);
    saveMyBooks(myBooks);
  }

  renderBookshelf();
}

/* 本棚から削除 */

function removeFromShelf(id) {
  const myBooks = getMyBooks().filter(
    bookId => bookId !== id
  );

  saveMyBooks(myBooks);
  renderBookshelf();
}

/* 作品検索 */

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();

  const results = books.filter(book => {
    return (
      book.title.toLowerCase().includes(keyword) ||
      book.japanese.includes(keyword) ||
      book.author.toLowerCase().includes(keyword) ||
      book.country.includes(keyword)
    );
  });

  renderLibrary(results);
});

/* 読書するボタン */

startButton.addEventListener("click", () => {
  document.querySelector(".library-section")
    .scrollIntoView({ behavior: "smooth" });
});

/* 最初の画面を表示 */

renderLibrary();
renderBookshelf();

console.log("BIBLIOTEKO is ready!");