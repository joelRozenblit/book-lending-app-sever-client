import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHandler.js";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import booksRoutes from "./routes/books.js";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(cors());

connectDB();

app.use("/books", booksRoutes);
app.use("/auth", authRoutes);

app.use(errorHandler);


app.listen(PORT, () => console.log(`Server running on port ${PORT}...`));
