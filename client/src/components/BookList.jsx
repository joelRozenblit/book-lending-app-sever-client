import { useEffect, useState } from "react";
import API from "../api";

export default function BookList() {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const res = await API.get("/books");
    setBooks(res.data);
  };

  const borrow = async (id) => {
    await API.patch(`/books/${id}/borrow`);
    fetchBooks();
  };

  const returnBook = async (id) => {
    await API.patch(`/books/${id}/return`);
    fetchBooks();
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div>
      <h2>ספרים זמינים</h2>
      <ul>
        {books.map((book) => (
          <li key={book._id}>
            <strong>{book.title}</strong> - {book.author}
            <br />
            זמין: {book.available ? "כן" : "לא"}<br />
            {book.available ? (
              <button onClick={() => borrow(book._id)}>שאל</button>
            ) : (
              <button onClick={() => returnBook(book._id)}>החזר</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
