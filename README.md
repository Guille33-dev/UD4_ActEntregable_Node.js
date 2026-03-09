# Actividad 1 - API Biblioteca

API REST con Express y MongoDB/Mongoose para gestionar autores, libros y miembros.

## Requisitos

- Node.js 18+ recomendado.
- MongoDB en local o un URI remoto.

## Instalación

```bash
npm install
```

## Configuración

Crea un archivo `.env` en la raíz del proyecto con la conexión a MongoDB:

```bash
MONGODB_URI=mongodb://localhost:27017/act1_mongo
PORT=3000
```

Si `MONGODB_URI` no existe, se usa el valor por defecto `mongodb://localhost:27017/act1_mongo`.

## Ejecutar

```bash
npm run dev
```

Al arrancar correctamente verás en consola:

- `Conectado correctamente a MongoDB`
- `Servidor arrancado en puerto 3000`

## Cómo probar rápidamente

### 1) Comprobar que responde

```bash
curl http://localhost:3000
```

### 2) Flujo recomendado

1. Crear autor.
2. Crear libro usando el `author` del autor creado.
3. Crear miembro.
4. Probar GET, PUT y DELETE de cada recurso.


## Pruebas automáticas (UD4)

Se incluyen pruebas unitarias de validación Mongoose para 2 modelos:

- `tests/author.model.test.js`
- `tests/book.model.test.js`

Ejecutar:

```bash
npm test
```

## OpenAPI Specification (UD4)

Se incluye el documento OAS para el CRUD de `Author` en:

- `openapi-authors.yaml`
