# 🚀 Proyecto de Integración Completa: Docker, GraphQL, Axios y MongoDB

Este proyecto implementa una arquitectura moderna de software dividida en un entorno de **Backend** (API en GraphQL) y un **Frontend** (Cliente de consumo asíncrono con Axios), demostrando el flujo completo de datos y la integración de servicios.

---

## 📊 Estado del Proyecto: ¡Funciona con éxito!

El proyecto se encuentra **100% functional** y ha sido probado con éxito en entornos locales mediante las siguientes verificaciones técnicas:

1. **Servidor Backend Activo:** El motor de GraphQL (Apollo Server) corre de manera limpia en el puerto `4000`, procesando consultas sin errores de sintaxis.
2. **Prueba en Apollo Sandbox:** Se verificó la Query `obtenerProyectos` de forma independiente en el entorno de desarrollo de Apollo, retornando un estado **HTTP 200 OK** y la estructura JSON correcta de los datos.
3. **Integración con Axios:** El Frontend se comunica de forma asíncrona mediante peticiones HTTP POST dirigidas a la API, extrayendo los datos en tiempo real y permitiendo su flujo correcto hacia la aplicación cliente.

---

## 🛠️ Tecnologías Utilizadas

* **Backend:** Node.js, Apollo Server, GraphQL, Mongoose.
* **Base de Datos:** MongoDB.
* **Frontend:** JavaScript, Axios, Node.js (Entorno Cliente), HTML5/CSS3.
* **Contenedores:** Docker (Estructura base de despliegue).

---

## 🚀 Instrucciones de Configuración y Ejecución

Para desplegar y probar este proyecto localmente, siga los siguientes pasos:

### 1. Clonar el repositorio
```bash
git clone [https://github.com/yaelacosta0018-collab/proyecto-integracion.git](https://github.com/yaelacosta0018-collab/proyecto-integracion.git)
cd proyecto-integracion
