import Joi from "joi"

export const validar = palabra => {
    const palabraSchema = Joi.object({
        palabra: Joi.string().alphanum().min(1).max(20).required()
    })

    const { error } = palabraSchema.validate(palabra)
    if(error) {
        return { result: false, error }
    }
    return { result: true }
}