import "dotenv/config"
import { fileURLToPath } from "url"
import path from "path"
import { app } from "./src/server/server.js"
import { method, resource, nombre, precio, categoria } from "./src/config/args.js"
import { getProducts, getProductById, postProduct, putProduct, deleteProduct } from "./src/services/products.service.js"
import { setBaseUrl } from "./src/core/httpClient.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default app  // Vercel 

if (!method) {
    // el servidor ya se levanta en server.js
} else {
    async function main() {
        switch (method) {
            case "GET":
                if (resource === "products") {
                    const data = await getProducts()
                    console.log("Productos:", data)
                } else if (resource?.startsWith("products/")) {
                    const [, id] = resource.split("/")
                    const data = await getProductById(id)
                    console.log("Producto:", data)
                }
                break

            case "POST":
                if (resource === "products" && nombre && precio && categoria) {
                    const data = await postProduct(nombre, precio, categoria)
                    console.log("Producto creado:", data)
                }
                break

            case "PUT":
                if (resource?.startsWith("products/") && nombre && precio && categoria) {
                    const [, id] = resource.split("/")
                    const data = await putProduct(id, nombre, precio, categoria)
                    console.log("Producto actualizado:", data)
                }
                break

            case "DELETE":
                if (resource?.startsWith("products/")) {
                    const [, id] = resource.split("/")
                    const data = await deleteProduct(id)
                    console.log("Producto eliminado:", data)
                }
                break
        }
    }
    main()
}