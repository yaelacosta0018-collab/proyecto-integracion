# Integración Completa con Docker, GraphQL, Axios y MongoDB

Este repositorio contiene la entrega del proyecto práctico donde se aplican e integran tecnologías de backend y frontend para el despliegue de un entorno de desarrollo funcional.

---

## 🛠️ Configuración y Ejecución del Proyecto

Para poner en marcha el proyecto localmente, asegúrese de contar con los entornos necesarios e implementar los siguientes pasos:

### 1. Clonar el repositorio
\\\ash
git clone https://github.com/yaelacosta0018-collab/proyecto-integracion.git
cd proyecto-integracion
\\\ Layout

### 2. Configurar y Ejecutar el Backend
Vaya al directorio del servidor para levantar la API de GraphQL:
\\\ash
cd backend
npm install
node index.js
\\\ Layout
*El servidor Apollo quedará activo procesando consultas en el puerto 4000.*

### 3. Configurar y Ejecutar el Frontend
En una segunda terminal, ejecute el cliente asíncrono que realiza el consumo mediante la librería Axios:
\\\ash
cd frontend
npm install
node index.js
\\\ Layout

### 4. Visualización y Pruebas
* **API Sandbox:** Acceda a la interfaz de desarrollo de Apollo ingresando a \http://localhost:4000/\.
* **Interfaz Gráfica:** Para interactuar de forma visual con el entorno del cliente, abra el archivo \index.html\ ubicado en la carpeta del frontend.