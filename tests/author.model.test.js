const Author = require("../models/Author");

describe("Modelo Author", () => {
  test("crea un autor válido", () => {
    const author = new Author({
      name: "Isabel Allende",
      country: "Chile",
      status: "activo",
      birthDate: new Date("1942-08-02"),
      isAwarded: true
    });

    const error = author.validateSync();
    expect(error).toBeUndefined();
  });

  test("aplica valores por defecto cuando faltan country, status e isAwarded", () => {
    const author = new Author({
      name: "Mario Vargas",
      birthDate: new Date("1936-03-28")
    });

    const error = author.validateSync();
    expect(error).toBeUndefined();
    expect(author.country).toBe("Desconocido");
    expect(author.status).toBe("activo");
    expect(author.isAwarded).toBe(false);
  });

  test("falla si falta name (required)", () => {
    const author = new Author({
      birthDate: new Date("1980-01-01")
    });

    const error = author.validateSync();
    expect(error.errors.name.message).toBe("El nombre del autor es obligatorio.");
  });

  test("falla si name es demasiado corto (minlength)", () => {
    const author = new Author({
      name: "A",
      birthDate: new Date("1980-01-01")
    });

    const error = author.validateSync();
    expect(error.errors.name.message).toBe("El nombre del autor debe tener al menos 2 caracteres.");
  });

  test("falla si status no está en enum", () => {
    const author = new Author({
      name: "Autor Prueba",
      status: "inactivo",
      birthDate: new Date("1980-01-01")
    });

    const error = author.validateSync();
    expect(error.errors.status.message).toBe("El estado debe ser 'activo' o 'retirado'.");
  });

  test("falla si falta birthDate (required)", () => {
    const author = new Author({
      name: "Autor sin fecha"
    });

    const error = author.validateSync();
    expect(error.errors.birthDate.message).toBe("La fecha de nacimiento es obligatoria.");
  });
});
