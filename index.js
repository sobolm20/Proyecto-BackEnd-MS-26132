import { fileURLToPath } from "url"
import path from "path"
import { method, resource, nombre, precio, categoria } from "./config/args.js"  
import { getProducts, getProductById, postProduct, putProduct, deleteProduct } from "./services/products.js"
import { setBaseUrl } from "./core/httpClient.js"  // se importa el setter

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const url_API = "https://fakestoreapi.com"  // la URL de la API
setBaseUrl(url_API)                          // se envia al core

async function main() {
    switch (method) {
        case "GET":
            if (resource === "products") {
                await getProducts()
            } else if (resource?.startsWith("products/")) {
                await getProductById(resource)
            } else {
                console.log("Uso: npm run start GET products")
                console.log("     npm run start GET products/<id>")
            }
            break

        case "POST":
            if (resource === "products" && nombre && precio && categoria) {
                await postProduct(nombre, precio, categoria)
            } else {
                console.log('Uso: npm run start POST products "<nombre>" <precio> <categoria>')
            }
            break

        case "PUT":
            if (resource?.startsWith("products/") && nombre && precio && categoria) {
                await putProduct(resource, nombre, precio, categoria)
            } else {
                console.log('Uso: npm run start PUT products/<id> "<nombre>" <precio> <categoria>')
            }
            break

        case "DELETE":
            if (resource?.startsWith("products/")) {
                await deleteProduct(resource)
            } else {
                console.log("Uso: npm run start DELETE products/<id>")
            }
            break

        default:
            console.log("Comandos disponibles:")
            console.log("  npm run start GET products")
            console.log("  npm run start GET products/<id>")
            console.log('  npm run start POST products "<title>" <price> <category>')
            console.log('  npm run start PUT products/<id> "<title>" <price> <category>')
            console.log("  npm run start DELETE products/<id>")
    }
}

main()