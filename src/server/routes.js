import { Router } from "express"
import { productsController } from "../controllers/products.controller.js"
import { authController } from "../controllers/auth.controller.js"
import { authMiddleware } from "../middlewares/auth.middleware.js"

export const authRoutes = Router()
export const productRoutes = Router()

console.log("authController.login:", authController.login)

// Ruta pública - login
authRoutes.post("/login", authController.login)

// Rutas protegidas - todas requieren token
productRoutes.use(authMiddleware)
productRoutes.get("/", productsController.getAll)
productRoutes.get("/:id", productsController.getById)
productRoutes.post("/", productsController.create)
productRoutes.put("/:id", productsController.update)
productRoutes.delete("/:id", productsController.remove)