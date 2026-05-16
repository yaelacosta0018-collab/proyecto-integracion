const { ApolloServer, gql } = require('apollo-server');
const mongoose = require('mongoose');

// Conexión automática a la base de datos NoSQL MongoDB en Docker
mongoose.connect('mongodb://database:27017/FullStackNexusDB')
  .then(() => console.log("✅ Conectado con éxito a MongoDB"))
  .catch(err => console.error("❌ Error al conectar a MongoDB:", err));

// Esquema de GraphQL limpio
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

// Lógica para devolver los datos solicitados
const resolvers = {
  Query: {
    obtenerProyectos: () => [
      { id: "1", nombre: "FullStack-Docker-Nexus", tecnologia: "GraphQL", desarrollador: "Yael Acosta" }
    ],
  },
};

const server = new ApolloServer({ typeDefs, resolvers });
server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Servidor backend GraphQL listo en ${url}`);
});