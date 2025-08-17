import Book from "../models/Book.js";

export const getAllBooks = async () => {
  return await Book.find();
};

export const addBook = async ({ title, author }) => {
  if (!title || !author) {
    throw new Error("Missing title or author");
  }
  const newBook = new Book({ title, author, available: true });
  return await newBook.save();
};

export const updateAvailability = async (id, available) => {
  const updatedBook = await Book.findByIdAndUpdate(
    id,
    { available },
    { new: true }
  );
  if (!updatedBook) {
    throw new Error("Book not found");
  }
  return updatedBook;
};


export const borrowBookById = async (id, userId) => {
  const book = await Book.findById(id);
  if (!book) throw new Error("Book not found");

  if (!book.available) throw new Error("Book already borrowed");

  book.available = false;
  book.borrowedBy = userId;
  return await book.save();
};


export const returnBookById = async (id, userId) => {
  const book = await Book.findById(id);
  if (!book) throw new Error("Book not found");

  if (!book.borrowedBy || book.borrowedBy.toString() !== userId) {
    throw new Error("You didn't borrow this book");
  }

  book.available = true;
  book.borrowedBy = null;
  return await book.save();
};
