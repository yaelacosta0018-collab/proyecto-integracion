const axios = require('axios');
console.log("🌐 Iniciando interfaz Frontend en el puerto 5173...");

axios.post('http://backend:4000/', {
  query: "{ obtenerProyectos { nombre tecnologia desarrollador } }"
})
.then(res => {
  console.log("✅ Datos recibidos del Backend con éxito:");
  console.log(res.data.data.obtenerProyectos);
})
.catch(err => {
  console.log("⏳ Esperando respuesta completa del servidor...");
});
