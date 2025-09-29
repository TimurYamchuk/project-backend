const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// "База данных" — массив в памяти
let books = [
  { id: 1, title: "Книга 1", author: "Іваненко", year: 2023 },
  { id: 2, title: "Книга 2", author: "Петренко", year: 2024 }
];

// Получить список книг
app.get("/api/books", (req, res) => {
  res.json(books);
});

// Добавить книгу
app.post("/api/books", (req, res) => {
  const { title, author, year } = req.body;
  const newBook = { id: books.length + 1, title, author, year };
  books.push(newBook);
  res.json(newBook);
});

// Запуск сервера
const PORT = 4000; // вместо 5000
app.listen(PORT, () => console.log(`🚀 Сервер работает на http://localhost:${PORT}`));
