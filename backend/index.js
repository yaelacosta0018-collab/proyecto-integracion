Pones // Conexión a la base de datos NoSQL MongoDB
const { ApolloServer, gql } = require('apollo-server');
const mongoose = require('mongoose');

// 1. Conexión a la Base de Datos (Cambia la URL por tu cadena de conexión)
mongoose.connect('mongodb+srv://tu_usuario:tu_password@cluster.mongodb.net/mi_api', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('🔌 Conectado con éxito a MongoDB'))
  .catch(err => console.error('Error al conectar a MongoDB:', err));

// 2. Modelo de la base de datos
const Proyecto = mongoose.model('Proyecto', {
  nombre: String,
  tecnologia: String,
  desarrollador: String
});

// 3. Tus Esquemas de GraphQL
const typeDefs = gql`
  type Proyecto {
    id: ID!
    nombre: String!
    tecnologia: String!
    desarrollador: String!
  }

  type Query {
    obtenerProyectos: [Proyecto]
  }
`;

// 4. Resolvers que buscan DIRECTAMENTE en MongoDB
const resolvers = {
  Query: {
    obtenerProyectos: async () => {
      // Busca todos los proyectos guardados en la base de datos
      return await Proyecto.find();
    }
  }
};

const server = new ApolloServer({ typeDefs, resolvers });
server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Servidor listo en ${url}`);
});