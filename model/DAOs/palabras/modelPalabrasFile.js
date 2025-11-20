import fs from 'fs'

class ModelPalabrasFile {
    #nombreArchivo = ''


    constructor() {
        this.#nombreArchivo = 'palabras.json'
    }


    #leerArchivo = async nombreFile => {
        let palabras = []
        try {
            palabras = JSON.parse(await fs.promises.readFile(nombreFile, 'utf-8'))
        }
        catch {}

        return palabras
    }


    #escribirArchivo = async (nombreFile, palabras) => {
        await fs.promises.writeFile(nombreFile, JSON.stringify(palabras, null, '\t'))
    }

    
    obtenerPalabras = async () => {
        const palabras = await this.#leerArchivo(this.#nombreArchivo)
        return palabras
    }


    guardarPalabra = async palabra => {
        const palabras = await this.#leerArchivo(this.#nombreArchivo)
        palabra.id = String((parseInt(palabras[palabras.length-1]?.id) || 0) + 1)   
        palabra.timestamp = Date.now()
        palabras.push(palabra)
        await this.#escribirArchivo(this.#nombreArchivo, palabras)
        return palabra
    }
}

export default ModelPalabrasFile