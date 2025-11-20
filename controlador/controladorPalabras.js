import ServicioPalabras from '../servicio/servicioPalabras.js'

class ControladorPalabras {
    #servicioPalabras= null


    constructor() {
        this.#servicioPalabras = new ServicioPalabras()
    }


    obtenerPalabras = async (req,res) => {
        try {
            const palabras = await this.#servicioPalabras.obtenerPalabras()
            const frase = palabras.map(p => `${p.palabra}`).join(' ');
            res.send(frase)
        }
        catch(error) {
            res.status(500).json({error: error.message})
        }
    }


    guardarPalabra = async (req,res) => {
        try {
            const palabra = req.body
            const palabraGuardada = await this.#servicioPalabras.guardarPalabra(palabra)
            res.json(palabraGuardada)
        }
        catch(error) {
            res.status(500).json({error: error.message})
        }
    }

}

export default ControladorPalabras