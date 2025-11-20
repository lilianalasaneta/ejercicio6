import express from 'express'
import ControladorPalabras from '../controlador/controladorPalabras.js'

class Router {
    #controladorPalabras = null
    

    constructor() {
        this.#controladorPalabras = new ControladorPalabras()
    }


    config() {
        const router = express.Router()
        router.get('/',this.#controladorPalabras.obtenerPalabras)
        router.post('/', this.#controladorPalabras.guardarPalabra)
        return router
    }
    
}

export default Router