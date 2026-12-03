# Práctica 8 — Arquitectura MVC y autenticación con JWT

**Estudiante:** Ismerais Adonay De La Cruz Rodriguez  
**Matrícula:** 2025-1075  
**Asignatura:** Programación Full Stack

## Descripción del proyecto

Esta práctica consiste en reorganizar la API REST de productos desarrollada en la Práctica 7, utilizando la arquitectura MVC (Modelo-Vista-Controlador), e incorporar un sistema de autenticación de usuarios mediante JSON Web Token (JWT).

La aplicación utiliza MongoDB y Mongoose para almacenar y administrar los productos y usuarios.

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- bcryptjs
- jsonwebtoken
- dotenv

## Estructura del proyecto

```text
practica-6-api-productos/
│
├── controllers/
│   ├── authController.js
│   └── productoController.js
│
├── middlewares/
│   └── auth.js
│
├── models/
│   ├── Producto.js
│   └── Usuario.js
│
├── routes/
│   ├── authRoutes.js
│   └── productoRoutes.js
│
├── .env
├── .gitignore
├── app.js
├── package.json
└── README.md
```

## Instalación y ejecución

1. Instalar las dependencias:

```bash
npm install
```

2. Configurar las variables de entorno en el archivo `.env`:

```env
MONGODB_URI=tu_uri_de_mongodb
PORT=3000
JWT_SECRET=tu_secreto_jwt
```

3. Iniciar el servidor:

```bash
npm start
```

Para ejecutar en modo desarrollo:

```bash
npm run dev
```

El servidor estará disponible en:

`http://localhost:3000`

## Rutas de autenticación

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| POST | /auth/registro | Registrar usuario | Público |
| POST | /auth/login | Iniciar sesión | Público |

## Rutas de productos

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| GET | /productos | Listar productos | Público |
| GET | /productos/:id | Consultar producto por ID | Público |
| POST | /productos | Crear producto | Protegido |
| PUT | /productos/:id | Actualizar producto | Protegido |
| DELETE | /productos/:id | Eliminar producto | Protegido |

## Seguridad

- Las contraseñas se almacenan mediante hash utilizando bcryptjs.
- La autenticación se realiza mediante tokens JWT.
- Los tokens tienen una duración de una hora.
- Las operaciones de creación, actualización y eliminación de productos requieren un token válido.
- Las credenciales y variables sensibles se almacenan en `.env`, archivo excluido del repositorio mediante `.gitignore`.

## Arquitectura MVC

El proyecto está organizado en los siguientes componentes:

- **Models:** definen los esquemas de productos y usuarios.
- **Controllers:** contienen la lógica de registro, autenticación y operaciones de productos.
- **Routes:** definen los endpoints de la API.
- **Middlewares:** verifican la validez de los tokens JWT.

## Repositorio

[Práctica 7 - API de productos con MongoDB y evolución MVC/JWT](https://github.com/esmeray864-cmd/practica-7-api-productos)
