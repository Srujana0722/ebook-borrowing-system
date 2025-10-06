// Get DOM elements
const bookContainer = document.getElementById('bookContainer');
const searchInput = document.getElementById('searchInput');
const addBookBtn = document.getElementById('addBookBtn');
const titleInput = document.getElementById('titleInput');
const authorInput = document.getElementById('authorInput');

// Load books from localStorage or set default
let books = JSON.parse(localStorage.getItem('books')) || [
  { title: "Book A", author: "Author X", borrowed: false },
  { title: "Book B", author: "Author Y", borrowed: true },
  { title: "Book C", author: "Author Z", borrowed: false },
];

// Save books to localStorage
function saveBooks() {
  localStorage.setItem('books', JSON.stringify(books));
}

// Display books
function displayBooks(bookList) {
  bookContainer.innerHTML = '';
  bookList.forEach((book, index) => {
    const bookDiv = document.createElement('div');
    bookDiv.classList.add('book');
    bookDiv.innerHTML = `
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>Status: ${book.borrowed ? '<span style="color:red">Borrowed</span>' : '<span style="color:green">Available</span>'}</p>
      <button onclick="toggleBorrow(${index})">${book.borrowed ? 'Return' : 'Borrow'}</button>
    `;
    bookContainer.appendChild(bookDiv);
  });
}

// Borrow / Return book
function toggleBorrow(index) {
  books[index].borrowed = !books[index].borrowed;
  saveBooks();
  displayBooks(books);
}

// Search books
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query)
  );
  displayBooks(filteredBooks);
});

// Add new book
addBookBtn.addEventListener('click', () => {
  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  if(title && author) {
    books.push({ title, author, borrowed: false });
    saveBooks();
    titleInput.value = '';
    authorInput.value = '';
    displayBooks(books);
  } else {
    alert('Please enter both title and author.');
  }
});

// Initial display
displayBooks(books);
