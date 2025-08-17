import {
  getAllBooks,
  addBook,
  updateAvailability,
  borrowBookById,
  returnBookById,
} from "../services/bookService.js";

// GET all books
// @public
export const getBooks = async (req, res) => {
  try {
    const books = await getAllBooks();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST book
// @private
export const createBook = async (req, res) => {
  try {
    const book = await addBook(req.body);
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE book - change available field
// @private-admin
// TODO: unnecessary?
export const changeAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const { available } = req.body;
    const updatedBook = await updateAvailability(id, available);
    res.json(updatedBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE book
// @private
export const borrowBook = async (req, res) => {
  const { id } = req.params;
  try {
    const book = await borrowBookById(id, req.user.userId);
    res.json({ message: "Book borrowed successfully", book });
  } catch (error) {
    if (error.message === "Book not found") {
      return res.status(404).json({ message: error.message });
    }
    if (error.message === "Book already borrowed") {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};

// UPDATE book
// @private
export const returnBook = async (req, res) => {
  const { id } = req.params;
  try {
    const book = await returnBookById(id, req.user.userId);
    res.json({ message: "Book returned successfully", book });
  } catch (error) {
    if (error.message === "Book not found") {
      return res.status(404).json({ message: error.message });
    }
    if (error.message === "You didn't borrow this book") {
      return res.status(403).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};
