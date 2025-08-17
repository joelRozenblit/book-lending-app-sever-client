import { Router } from "express";
import { authenticate, authorizeAdmin } from "../middleware/authMiddleware.js";

import {
  createBook,
  getBooks,
  changeAvailability,
  borrowBook,
  returnBook,
} from "../controllers/bookControllers.js";

const router = Router();

router.get("/", getBooks);
router.post("/", authenticate, authorizeAdmin, createBook);
router.patch("/:id", authenticate, authorizeAdmin, changeAvailability);
router.patch("/:id/borrow", authenticate, borrowBook);
router.patch("/:id/return", authenticate, returnBook);

export default router;
