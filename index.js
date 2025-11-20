import Server from "./server.js";
import config from './config.js'
import ModelConexionMongoDB from "./model/modelConexionMongoDB.js";

if(config.MODO_PERSISTENCIA_PALABRAS == 'MONGODB') {
    await ModelConexionMongoDB.conectar()
}

const server = new Server(config.PORT)
server.start()