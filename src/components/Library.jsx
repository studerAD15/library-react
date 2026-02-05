import { useState } from "react";
import "./Library.css";

function Library() {
  const [books, setBooks] = useState([
  // Marvel
  { id: 1, title: "Marvel: Civil War", author: "Mark Millar" },
  { id: 2, title: "Marvel: Infinity Gauntlet", author: "Jim Starlin" },
  { id: 3, title: "Marvel: Spider-Man – Blue", author: "Jeph Loeb" },

  // DC Comics
  { id: 4, title: "DC: Batman – The Dark Knight Returns", author: "Frank Miller" },
  { id: 5, title: "DC: Watchmen", author: "Alan Moore" },
  { id: 6, title: "DC: Superman – Red Son", author: "Mark Millar" },

  // Harry Potter series
  { id: 7, title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling" },
  { id: 8, title: "Harry Potter and the Chamber of Secrets", author: "J.K. Rowling" },
  { id: 9, title: "Harry Potter and the Prisoner of Azkaban", author: "J.K. Rowling" },
  { id: 10, title: "Harry Potter and the Goblet of Fire", author: "J.K. Rowling" }
]);


  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [search, setSearch] = useState("");

  const addBook = () => {
    if (!title.trim() || !author.trim()) return;

    setBooks((prevBooks) => [
      ...prevBooks,
      { id: Date.now(), title, author }
    ]);

    setTitle("");
    setAuthor("");
  };

  const removeBook = (id) => {
    setBooks((prevBooks) =>
      prevBooks.filter((book) => book.id !== id)
    );
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="library">
      <header className="library-header">
        <h1> Library Management System</h1>
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <section className="form">
        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <button onClick={addBook}>Add Book</button>
      </section>

      <section className="book-list">
        {filteredBooks.length === 0 ? (
          <p className="empty">No books found 📭</p>
        ) : (
          filteredBooks.map((book) => (
            <article key={book.id} className="book-card">
              <div>
                <h3>{book.title}</h3>
                <p>{book.author}</p>
              </div>
              <button onClick={() => removeBook(book.id)}>
                Remove
              </button>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

export default Library;
