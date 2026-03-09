const mongoose = require("mongoose");
const Book = require("../models/Book");

describe("Modelo Book", () => {
  test("crea un libro válido", () => {
    const book = new Book({
      title: "Libro de Prueba",
      genre: "novela",
      pages: 350,
      author: new mongoose.Types.ObjectId()
    });

    const error = book.validateSync();
    expect(error).toBeUndefined();
  });

  test("aplica valores por defecto en publishedAt y available", () => {
    const book = new Book({
      title: "Con defaults",
      genre: "ensayo",
      pages: 120,
      author: new mongoose.Types.ObjectId()
    });

    const error = book.validateSync();
    expect(error).toBeUndefined();
    expect(book.available).toBe(true);
    expect(book.publishedAt).toBeInstanceOf(Date);
  });

  test("falla si pages es menor al mínimo", () => {
    const book = new Book({
      title: "Muy corto",
      genre: "novela",
      pages: 5,
      author: new mongoose.Types.ObjectId()
    });

    const error = book.validateSync();
    expect(error.errors.pages.message).toBe("El libro debe tener al menos 10 páginas.");
  });

  test("falla si genre no está en enum", () => {
    const book = new Book({
      title: "Genero raro",
      genre: "comic",
      pages: 100,
      author: new mongoose.Types.ObjectId()
    });

    const error = book.validateSync();
    expect(error.errors.genre.message).toBe("El género debe ser novela, ensayo, poesia o tecnico.");
  });

  test("falla si falta author (required)", () => {
    const book = new Book({
      title: "Sin autor",
      genre: "tecnico",
      pages: 220
    });

    const error = book.validateSync();
    expect(error.errors.author.message).toBe("El autor del libro es obligatorio.");
  });

  test("falla si title supera maxlength", () => {
    const book = new Book({
      title: "T".repeat(121),
      genre: "poesia",
      pages: 150,
      author: new mongoose.Types.ObjectId()
    });

    const error = book.validateSync();
    expect(error.errors.title.message).toBe("El título no puede superar 120 caracteres.");
  });
});
