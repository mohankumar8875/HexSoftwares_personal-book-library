// script.js
const bookForm = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");
const historyList = document.getElementById("historyList");
const searchInput = document.getElementById("searchInput");

let books = [];
let history = [];

bookForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const category = document.getElementById("category").value;

  const book = { title, author, category };
  books.push(book);
  displayBooks(books);
  bookForm.reset();
});

searchInput.addEventListener("input", function () {
  const query = this.value.toLowerCase();
  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(query)
  );
  displayBooks(filtered);
});

function displayBooks(bookArray) {
  bookList.innerHTML = "";
  bookArray.forEach((book, index) => {
    const card = document.createElement("div");
    card.className = "book-card";
    card.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Category:</strong> ${book.category}</p>
      <button onclick="borrowBook(${index})">Borrow</button>
    `;
    bookList.appendChild(card);
  });
}

function borrowBook(index) {
  const book = books[index];
  const entry = document.createElement("li");
  entry.textContent = `Borrowed "${book.title}" by ${book.author}`;
  historyList.appendChild(entry);
}
