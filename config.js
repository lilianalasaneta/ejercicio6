import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT || 8080
const MODO_PERSISTENCIA_PALABRAS =  process.env.MODO_PERSISTENCIA_PALABRAS || 'FILE'
const STRCNX = process.env.STRCNX 
const BASE = process.env.BASE || 'test'

export default {
    PORT,
    MODO_PERSISTENCIA_PALABRAS,
    STRCNX,
    BASE
}
