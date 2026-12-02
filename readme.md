# Trabajo Final - Backend Node.js 🚀

API RESTful desarrollada con **Node.js** y **Express** como trabajo final del curso de Backend Node. El proyecto cuenta con autenticación mediante JSON Web Tokens (JWT), integración con Firebase y gestión de rutas para productos y usuarios.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Uso y Ejecución](#-uso-y-ejecución)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Endpoints Principales](#-endpoints-principales)
- [Autor](#-autor)
- [Licencia](#-licencia)

## ✨ Características

- Arquitectura modular utilizando ES Modules (`"type": "module"`).
- Autenticación y autorización basada en **JWT** (`jsonwebtoken`).
- Integración con **Firebase** para persistencia de datos / servicios en la nube.
- Manejo de CORS habilitado para peticiones externas.
- Middleware personalizado para el manejo de rutas no encontradas (Error `404`).

## 🛠️ Tecnologías Utilizadas

- **Entorno de ejecución:** Node.js
- **Framework Web:** Express (`^5.3.0`)
- **Base de Datos / BaaS:** Firebase (`^13.3.0`)
- **Seguridad / Auth:** JSON Web Token (`^9.0.3`), CORS (`^2.8.6`)
- **Utilidades:** Dotenv (`^18.0.10`), Body-Parser (`^2.4.0`)

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (v18 o superior recomendado)
- [npm](https://www.npmjs.com/) (incluido con Node.js)
- Una cuenta y proyecto configurado en [Firebase Console](https://console.firebase.google.com/)

## 🔧 Instalación

1. Clona este repositorio en tu máquina local:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   ```

2. Ingresa al directorio del proyecto:
   ```bash
   cd trabajofinal
   ```

3. Instala las dependencias necesarias:
   ```bash
   npm install
   ```

## ⚙️ Configuración

1. Crea un archivo `.env` en la raíz del proyecto (este archivo está ignorado en `.gitignore` por seguridad).
2. Agrega tus variables de entorno necesarias para Firebase y JWT. Por ejemplo:
   ```env
   PORT=3000
   JWT_SECRET=tu_clave_secreta_super_segura

   # Credenciales de Firebase
   FIREBASE_API_KEY=tu_api_key
   FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
   FIREBASE_PROJECT_ID=tu_project_id
   FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
   FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
   FIREBASE_APP_ID=tu_app_id
   ```

## ▶️ Uso y Ejecución

Para iniciar el servidor en modo producción o desarrollo, ejecuta:

```bash
node index.js
```
*(Nota: Si deseas usar `npm start`, asegúrate de que en tu `package.json` el script sea `"start": "node index.js"`).*

Una vez iniciado, el servidor estará escuchando en:
`http://localhost:3000`

## 📁 Estructura del Proyecto

```text
trabajofinal/
├── src/
│   ├── controllers/      # Lógica de negocio (si aplica)
│   ├── middlewares/      # Middlewares de autenticación y validación
│   ├── models/           # Modelos o configuración de Firebase
│   └── routes/
│       ├── auth.routes.js      # Rutas de autenticación (/auth)
│       └── products.routes.js  # Rutas de productos (/api)
├── .env                  # Variables de entorno (no incluir en git)
├── .gitignore            # Archivos ignorados por git
├── index.js              # Punto de entrada de la aplicación
├── package.json          # Dependencias y configuración del proyecto
└── README.md             # Documentación del proyecto
```

## 🛣️ Endpoints Principales

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `POST` | `/auth/...` | Endpoints relacionados con registro e inicio de sesión |
| `GET` | `/api/...` | Endpoints relacionados con la gestión de productos |
| `*` | `/*` | Devuelve un JSON `404` si la ruta solicitada no existe |

> *Nota: Puedes ampliar esta tabla detallando los sub-endpoints específicos definidos dentro de `auth.routes.js` y `products.routes.js`.*

## 👤 Autor

- **Lucas Droege**

## 📄 Licencia

Este proyecto está bajo la Licencia **MIT**. Consulta el archivo `LICENSE` para más detalles.