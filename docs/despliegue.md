# Documentación de Despliegue del Backend y Arquitectura Full-Stack

## 1. Arquitectura Desplegada en la Nube

* **Frontend:** Aplicación React + Vite desplegada en Vercel.
* **Backend:** API REST en Node.js + Express desplegada en Render.
* **Base de Datos:** Clúster remoto NoSQL en MongoDB Atlas (Tier M0).

## 2. URLs de Producción
* **URL Pública del Backend (Render):** `https://evaluacion-integral.onrender.com`
* **Endpoint de Monitoreo (`/health`):** `https://evaluacion-integral.onrender.com/health`
* **Endpoint de Autenticación (`/login`):** `https://evaluacion-integral.onrender.com/login`
* **URL Pública del Frontend (Vercel):** `https://evaluacion-integral.vercel.app`

## 3. Variables de Entorno del Backend (sin valores)
Configuradas de forma privada en el panel **Environment** de Render (excluidas del repositorio mediante `.gitignore`):

* `PORT` — Puerto HTTP asignado dinámicamente por Render.
* `MONGO_URI` — Cadena de conexión SRV hacia el clúster remoto en MongoDB Atlas.
* `JWT_SECRET` — Clave secreta utilizada para firmar y validar tokens JWT.
* `JWT_EXPIRES_IN` — Tiempo de expiración de los tokens de sesión.
* `CORS_ORIGIN` — Origen permitido (`https://evaluacion-integral.vercel.app`) para peticiones cross-origin.
* `LOG_LEVEL` — Nivel de registro de eventos del servidor.

## 4. Controles de Seguridad Implementados
* **Helmet.js:** Configuración de cabeceras HTTP seguras para mitigación de XSS, clickjacking y MIME-sniffing.
* **CORS Restringido:** Política de origen cruzado limitada exclusivamente al dominio de producción en Vercel.
* **HTTPS / SSL:** Certificados TLS provisionados automáticamente por Render y Vercel para el cifrado de credenciales y tokens JWT en tránsito.
* **Protección de Secretos:** Uso de variables de entorno en la nube y exclusión estricta de archivos `.env` en Git.