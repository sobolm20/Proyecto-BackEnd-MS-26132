import jwt from "jsonwebtoken"

export function authMiddleware(req, res, next) {
    const authHeader = req.headers["authorization"]

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Token requerido" })
    }

    // split() para extraer el token
    const [, token] = authHeader.split(" ")

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded  // agrega el usuario al request
        next()
    } catch (error) {
        return res.status(403).json({ error: "Token inválido o expirado" })
    }
}