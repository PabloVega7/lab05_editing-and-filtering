import { useState, useEffect } from "react";
import BookCard from "./BookCard.jsx";
import AddCard from "./AddCard.jsx";
import Modal from "./Modal.jsx";
import books from "../../data/books.json";

export default function BookGrid() {
  // Load books from localStorage or initialize with books.json
  const loadBooksFromStorage = () => {
    const storedBooks = localStorage.getItem("booksList");
    if (storedBooks) {
      return JSON.parse(storedBooks);
    }
    return books.map((book) => ({ ...book, selected: false }));
  };

  // Initialize books with selected property set to false
  const [booksList, setBooksList] = useState(loadBooksFromStorage);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [filterText, setFilterText] = useState("");

  // Save to localStorage whenever booksList changes
  useEffect(() => {
    localStorage.setItem("booksList", JSON.stringify(booksList));
  }, [booksList]);

  const handleAddClick = () => {
    setEditingBook(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingBook(null);
  };

  const handleModalSubmit = (bookData) => {
    if (editingBook !== null) {
      // Update existing book
      setBooksList(
        booksList.map((book, i) => {
          if (i === editingBook) {
            return { ...book, ...bookData, selected: false };
          }
          return book;
        })
      );
    } else {
      // Add new book with selected: false
      const newBook = {
        ...bookData,
        selected: false,
      };
      setBooksList([...booksList, newBook]);
    }
    setIsModalOpen(false);
    setEditingBook(null);
  };

  const handleDeleteClick = () => {
    // Delete the selected book
    setBooksList(booksList.filter((book) => !book.selected));
  };

  const handleUpdateClick = () => {
    // Find the selected book index
    const selectedIndex = booksList.findIndex((book) => book.selected);
    if (selectedIndex !== -1) {
      setEditingBook(selectedIndex);
      setIsModalOpen(true);
    }
  };

  // Filter books based on filterText (search by title or subtitle)
  const filteredBooks = booksList.filter((book) => {
    if (!filterText) return true;
    const searchText = filterText.toLowerCase();
    return (
      book.title?.toLowerCase().includes(searchText) ||
      book.subtitle?.toLowerCase().includes(searchText) ||
      book.author?.toLowerCase().includes(searchText)
    );
  });

  const handleBookClick = (index) => {
    setBooksList(
      booksList.map((book, i) => {
        if (i === index) {
          // Toggle the clicked book's selected state
          return { ...book, selected: !book.selected };
        } else {
          // Deselect all other books (only one can be selected at a time)
          return { ...book, selected: false };
        }
      })
    );
  };

  return (
    <main className="content">
      {/* Filter input */}
      <div style={{ marginBottom: "1rem", padding: "0 1rem" }}>
        <input
          type="text"
          placeholder="Filter by title, subtitle, or author..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          style={{
            width: "100%",
            padding: "0.5rem",
            fontSize: "1rem",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>

      <div className="grid">
        {/* Add button = its own column in the grid */}
        <AddCard onClick={handleAddClick} />
        
        {/* Update and Delete buttons */}
        <button onClick={handleUpdateClick}>Update</button>
        <button onClick={handleDeleteClick}>Delete</button>

        {/* Render filtered list */}
        {filteredBooks.map((book) => {
          // Find original index in booksList for proper selection handling
          const originalIndex = booksList.findIndex((b) => {
            // Use isbn13 for matching if available
            if (book.isbn13 && b.isbn13) {
              return b.isbn13 === book.isbn13;
            }
            // For books without isbn13, use object reference or title+author
            return b === book || (b.title === book.title && (!book.author || b.author === book.author));
          });
          const bookId = book.isbn13 ?? `book-${originalIndex}`;
          return (
            <BookCard
              key={bookId}
              book={book}
              isSelected={book.selected}
              onClick={() => handleBookClick(originalIndex)}
            />
          );
        })}
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
        bookToEdit={editingBook !== null ? booksList[editingBook] : null}
      />
    </main>
  );
}
