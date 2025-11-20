import config from '../config.js'
import ModelPalabrasFactory from '../model/DAOs/palabras/modelPalabrasFactory.js'
import { validar } from './validaciones/validacionesPalabras.js'

class ServicioPalabras {
    #model = null


    constructor() {
        this.#model = ModelPalabrasFactory.get(config.MODO_PERSISTENCIA_PALABRAS)
    }


    obtenerPalabras = async function() {
        const palabras = await this.#model.obtenerPalabras()
        return palabras
    }


    guardarPalabra = async palabra => {
        const res = validar(palabra)
        if(res.result) {
            const palabraGuardada = await this.#model.guardarPalabra(palabra)
            return palabraGuardada
        }
        else {
            throw new Error(res.error.details[0].message)
        }
    }
    
}

export default ServicioPalabras
