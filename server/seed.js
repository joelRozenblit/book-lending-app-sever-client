import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["user", "admin"], default: "user" },
});

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  available: Boolean,
});

const User = mongoose.model("User", userSchema);
const Book = mongoose.model("Book", bookSchema);

const users = [
  { email: "admin@example.com", password: "admin123", role: "admin" },
  { email: "user1@example.com", password: "user1234", role: "user" },
  { email: "user2@example.com", password: "pass5678", role: "user" },
];

const books = [
  { title: "Clean Code", author: "Robert C. Martin", available: true },
  { title: "JavaScript: The Good Parts", author: "Douglas Crockford", available: true },
  { title: "You Don’t Know JS", author: "Kyle Simpson", available: false },
  { title: "Eloquent JavaScript", author: "Marijn Haverbeke", available: true },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await User.deleteMany({});
    await Book.deleteMany({});

    for (const user of users) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      const newUser = new User({ email: user.email, password: hashedPassword, role: user.role });
      await newUser.save();
      console.log(`User created: ${user.email}`);
    }

    await Book.insertMany(books);
    console.log("Books inserted");

    await mongoose.disconnect();
    console.log("Database seeded and disconnected");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}

seed();
