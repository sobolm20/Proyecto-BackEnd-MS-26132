import express from "express"
import cors from "cors"
import { productRoutes, authRoutes } from "./routes.js"

const app = express()

app.use(cors())
app.use(express.json())
app.use((req, res, next) => {
    console.log(` ${req.method} ${req.url}`)
    next()
})
app.use("/auth", authRoutes)
app.use("/products", productRoutes)

app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" })
})

app.use((error, req, res, next) => {
    res.status(500).json({ error: error.message })
})

export { app }

// Solo levanta el servidor si no estamos en Vercel
if (process.env.NODE_ENV !== "production") {
    const PORT = 3000
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`)
    })
}