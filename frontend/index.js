// Petición POST estructurada para GraphQL usando Axios en tu frontend.
const axios = require('axios'); // Si usas Node, o import axios from 'axios' si es React

// Función para traer los proyectos usando Axios
async function cargarProyectos() {
  try {
    // GraphQL siempre recibe peticiones por POST
    const respuesta = await axios.post('http://localhost:4000/', {
      // Aquí le mandas la Query exacta como un string
      query: `
        query {
          obtenerProyectos {
            nombre
            tecnologia
          }
        }
      `
    });

    // Los datos devueltos por GraphQL siempre vienen dentro de: data.data
    const proyectos = respuesta.data.data.obtenerProyectos;
    console.log("📊 Proyectos recibidos desde el Frontend:", proyectos);
    
    // Aquí puedes meter la lógica para pintarlos en tu pantalla/HTML
  } catch (error) {
    console.error("❌ Error al conectar con la API vía Axios:", error);
  }
}

// Ejecutamos la función
cargarProyectos();