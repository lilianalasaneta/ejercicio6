import ModelPalabrasFile from "./modelPalabrasFile.js"
import ModelPalabrasMongoDB from "./modelPalabrasMongoDB.js"

class ModelPalabrasFactory {
   
    static get(tipo) {
        switch(tipo) {
           
            case 'FILE':
                console.log('*** Persistiendo en File System ***')
                return new ModelPalabrasFile()

            case 'MONGODB':
                console.log('*** Persistiendo en Base de Datos MongoDB ***')
                return new ModelPalabrasMongoDB()

            default:
                console.log('*** Persistiendo en Base de Datos MongoDB (default) ***')
                return new ModelPalabrasMongoDB()
        }
    }
    
}

export default ModelPalabrasFactory