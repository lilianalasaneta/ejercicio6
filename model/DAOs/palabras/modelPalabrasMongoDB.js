import ModelConexionMongoDB from "../../modelConexionMongoDB.js"

class ModelPalabrasMongoDB {
   
    constructor() {}


    obtenerPalabras = async () => {
        if(!ModelConexionMongoDB.connectionOK) throw new Error('ERROR EN CONEXION BASE DE DATOS') 
            const palabras = await ModelConexionMongoDB.db.collection('palabras').find({}).toArray()
        return palabras
    }



    guardarPalabra = async palabra => {
        if(!ModelConexionMongoDB.connectionOK) throw new Error('ERROR EN CONEXION BASE DE DATOS') 
        if (!palabra.timestamp) {
            palabra.timestamp = Date.now();
        }
        await ModelConexionMongoDB.db.collection('palabras').insertOne(palabra)
        return palabra
    }
}

export default ModelPalabrasMongoDB