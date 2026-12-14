# README — Plataforma de Gestión de Solicitudes Académicas (Evaluación Integral)

> **Curso:** PROGRAMACION WEB - II  
> **Código:** 30690  
> **Evaluación:** EI — Evaluación Integral  
> **Periodo / corte:** 202620 · Sesión 16  
> **Equipo:** Grupo 7  


## 1. Integrantes

| Integrante | Rol | Participación |
|---|---|---|
| Leonardo Alonso Guillén Zúñiga | Backend, base de datos y Render | Migración del backend a MongoDB Atlas con Mongoose, datos de prueba y despliegue de la API en Render con sus variables de entorno. |
| Mariano Guerrero Barrueto | Repositorio, README e integración del frontend | Estructura del repositorio, README y documentación, diagrama de arquitectura, adaptación del cliente React a variables de entorno y coordinación del video. |
| Santiago Javier Prado Carrasco | Seguridad | Helmet.js, CORS, protección contra XSS y CSRF, validación de entradas y verificación de HTTPS. |
| Mariano Ramón Valderrama Shuña | Frontend en Vercel e integración end-to-end | Despliegue del frontend en Vercel, configuración de `VITE_API_URL` y pruebas del flujo login → lista → detalle en producción. |
| Flavio César García Flores | Auditoría y pruebas | Auditoría con Lighthouse, pruebas de casos de error, plan de mejora, conclusiones y edición del video. |

### Reparto de actividades

| # | Actividad | Responsable |
|---|---|---|
| 1 | Despliegue full-stack en la nube (Vercel + Render + MongoDB Atlas) | Leonardo Alonso Guillén Zúñiga (Atlas y Render) y Mariano Ramón Valderrama Shuña (Vercel) |
| 2 | Integración funcional y configuración remota | Mariano Ramón Valderrama Shuña |
| 3 | Seguridad de la aplicación desplegada (HTTPS/SSL, XSS, CSRF, Helmet.js) | Santiago Javier Prado Carrasco |
| 4 | Auditoría con Lighthouse, evidencias y mejora | Flavio César García Flores |
| 5 | Repositorio, README y video de exposición | Mariano Guerrero Barrueto (con Flavio César García Flores en la edición del video) |


## 2. Descripción y objetivo

**Descripción:**  
_[Por completar]_

**Objetivo:**  
_[Por completar]_

**Alcance:**  
_[Por completar]_


## 3. Desarrollo

### Actividad 1: Despliegue full-stack en la nube
_[Por completar]_

### Actividad 2: Integración funcional y configuración remota
_[Por completar]_

### Actividad 3: Seguridad de la aplicación desplegada
_[Por completar]_

### Actividad 4: Auditoría con Lighthouse, evidencias y mejora
_[Por completar]_

### Decisiones técnicas
_[Por completar]_


## 4. Solución propuesta

_[Por completar]_

**URLs desplegadas:**
* **URL Pública del Backend (Render):** `https://evaluacion-integral.onrender.com`
* **Endpoint de Monitoreo (`/health`):** `https://evaluacion-integral.onrender.com/health`
* **Endpoint de Autenticación (`/login`):** `https://evaluacion-integral.onrender.com/login`
* **URL Pública del Frontend (Vercel):** `https://evaluacion-integral.vercel.app`
* `PORT` — Puerto HTTP asignado dinámicamente por Render.
* `MONGO_URI` — Cadena de conexión SRV hacia el clúster remoto en MongoDB Atlas.
* `JWT_SECRET` — Clave secreta utilizada para firmar y validar tokens JWT.
* `JWT_EXPIRES_IN` — Tiempo de expiración de los tokens de sesión.
* `CORS_ORIGIN` — Origen permitido (`https://evaluacion-integral.vercel.app`) para peticiones cross-origin.
* `LOG_LEVEL` — Nivel de registro de eventos del servidor.

**Herramientas:** _[Por completar]_


## 5. Cómo ejecutar o revisar

_[Por completar]_

**Requisitos:** _[Por completar]_

**Pasos de revisión:**
1. _[Por completar]_

> No se publican contraseñas, credenciales, tokens ni accesos de producción.


## 6. Evidencias

| Actividad | Evidencia |
|---|---|
| 1. Despliegue Vercel + Render + MongoDB Atlas | _[Por completar]_ |
| 2. Integración end-to-end y configuración remota | _[Por completar]_ |
| 3. HTTPS/SSL, XSS, CSRF y Helmet.js | _[Por completar]_ |
| 4. Lighthouse, pruebas y conclusiones | _[Por completar]_ |


## 7. Conclusiones

_[Por completar]_


## 8. Video de exposición

**Video público de YouTube:** [PEGAR AQUÍ EL ENLACE]

Todos los integrantes participan con la cámara prendida y explican el problema, el procedimiento, la solución, las decisiones tomadas y su justificación.


## 9. Matriz de participación

| Integrante | Desarrollo | Pruebas | Documentación | Exposición | Evidencia de participación |
|---|---|---|---|---|---|
| Leonardo Alonso Guillén Zúñiga | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ |
| Mariano Guerrero Barrueto | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ |
| Santiago Javier Prado Carrasco | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ |
| Mariano Ramón Valderrama Shuña | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ |
| Flavio César García Flores | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ | _[Por completar]_ |

---

**Última actualización:** _[Por completar]_
