import { login } from "../services/auth.service.js"

export const authController = {
    login: async (req, res) => {
        try {
            const { email, password } = req.body

            if (!email || !password) {
                return res.status(400).json({ error: "Email y contraseña requeridos" })
            }

            const data = await login(email, password)
            res.status(200).json(data)

        } catch (error) {
            console.log("Error en login:", error.message)  // para ver qué pasa
            res.status(500).json({ error: error.message })
        }
    }
}