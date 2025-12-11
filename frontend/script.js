document.addEventListener('DOMContentLoaded', () => {
    const bookForm = document.getElementById('book-form');
    const bookList = document.getElementById('book-list');
    const searchInput = document.getElementById('search-input');

    // Stats Elements
    const totalBooksEl = document.getElementById('total-books');
    const totalValueEl = document.getElementById('total-value');

    // Load books from localStorage
    let books = JSON.parse(localStorage.getItem('libraryBooks')) || [];

    // Auto-Fetch Cover Logic
    const titleInput = document.getElementById('title');
    const authorInput = document.getElementById('author');
    const imageUrlInput = document.getElementById('imageUrl');

    const fetchBookCover = async () => {
        const title = titleInput.value.trim();
        const author = authorInput.value.trim();

        if (title && author) {
            try {
                showToast('Searching for book cover...', 'info');
                const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=intitle:${encodeURIComponent(title)}+inauthor:${encodeURIComponent(author)}`);
                const data = await response.json();

                if (data.items && data.items.length > 0) {
                    const bookInfo = data.items[0].volumeInfo;
                    if (bookInfo.imageLinks && bookInfo.imageLinks.thumbnail) {
                        // Use https
                        const secureUrl = bookInfo.imageLinks.thumbnail.replace('http://', 'https://');
                        imageUrlInput.value = secureUrl;
                        showToast('Cover found!', 'success');
                    } else {
                        showToast('Book found, but no cover image available.', 'info');
                    }
                } else {
                    showToast('No book cover found.', 'info');
                }
            } catch (error) {
                console.error('Error fetching cover:', error);
                // Silent fail or toast
            }
        }
    };

    // Trigger on blur of either field
    titleInput.addEventListener('change', fetchBookCover);
    authorInput.addEventListener('change', fetchBookCover);

    // Notifications
    const showToast = (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        // Animate in
        setTimeout(() => toast.classList.add('show'), 100);

        // Remove after 3s
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => document.body.removeChild(toast), 300);
        }, 3000);
    };

    // Update Stats
    const updateStats = () => {
        totalBooksEl.textContent = books.length;
        const totalValue = books.reduce((sum, book) => sum + parseFloat(book.price || 0), 0);
        totalValueEl.textContent = `$${totalValue.toFixed(2)}`;
    };

    // Function to render books
    function renderBooks(booksToRender = books) {
        bookList.innerHTML = '';
        if (booksToRender.length === 0) {
            bookList.innerHTML = `
                <div class="empty-state">
                    <p>No books found in the library.</p>
                    <small>Add a new book to get started.</small>
                </div>`;
            return;
        }

        booksToRender.forEach((book, index) => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card fade-in';
            bookCard.style.animationDelay = `${index * 50}ms`; // Staggered animation
            bookCard.innerHTML = `
                <div class="card-image-container">
                     <img src="${book.imageUrl || 'https://via.placeholder.com/150x220?text=No+Cover'}" alt="${book.title} Cover" class="book-cover">
                </div>
                <div class="card-content">
                    <div class="card-header">
                        <h3>${book.title}</h3>
                        <span class="serial-badge">#${book.serialNumber}</span>
                    </div>
                    <div class="card-body">
                        <p class="author"><span class="icon">✍️</span> ${book.author}</p>
                        <div class="meta-row">
                            <span class="year"><span class="icon">📅</span> ${book.year}</span>
                            <span class="price"><span class="icon">💲</span> ${parseFloat(book.price).toFixed(2)}</span>
                        </div>
                    </div>
                    <div class="card-footer">
                        <button class="btn-delete" onclick="deleteBook(${index})">Remove</button>
                    </div>
                </div>
            `;
            bookList.appendChild(bookCard);
        });
        updateStats();
    }

    // Function to add a book
    bookForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newBook = {
            title: document.getElementById('title').value,
            author: document.getElementById('author').value,
            year: document.getElementById('year').value,
            price: document.getElementById('price').value,
            serialNumber: document.getElementById('serial').value,
            imageUrl: document.getElementById('imageUrl').value || 'https://via.placeholder.com/150x220?text=No+Cover'
        };

        // Basic Validation
        if (!newBook.title || !newBook.author || !newBook.price) {
            showToast('Please fill in all required fields.', 'error');
            return;
        }

        books.push(newBook);
        localStorage.setItem('libraryBooks', JSON.stringify(books));
        renderBooks();
        bookForm.reset();
        showToast('Book added successfully!', 'success');
    });

    // Function to search books
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filteredBooks = books.filter(book =>
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query) ||
            book.serialNumber.toString().includes(query)
        );
        renderBooks(filteredBooks);
    });

    // Expose delete function to window
    window.deleteBook = (index) => {
        if (confirm('Are you sure you want to remove this book?')) {
            books.splice(index, 1);
            localStorage.setItem('libraryBooks', JSON.stringify(books));
            renderBooks();
            showToast('Book removed.', 'info');
        }
    };

    // Initial render
    renderBooks();
    updateStats();
});
