import { httpClient } from "../core/httpClient.js"

export async function getProducts() {
    const data = await httpClient.get("products")
    
    // map() para mostrar solo los campos relevantes
    const productos = data.map(({ id, title, price, category }) => ({
        id,
        title,
        price,
        category
    }))
    
    console.log("Productos:", productos)
}

export async function getProductById(resource) {
    // split() + destructuring para extraer el ID
    const [, productId] = resource.split("/")
    
    const { id, title, price, category } = await httpClient.get(`products/${productId}`)
    
    console.log("Producto:", { id, title, price, category })
}

export async function postProduct(nombre, precio, categoria) {
    // spread para armar el body
    const body = {
        title: nombre,
        price: parseFloat(precio),
        category: categoria
    }

    const { id, title, price, category } = await httpClient.post("products", { ...body })
    
    console.log("Producto creado:", { id, title, price, category })
}

export async function putProduct(resource, nombre, precio, categoria) {
    // split() + destructuring para extraer el ID
    const [, productId] = resource.split("/")

    // spread para armar el body
    const body = {
        title: nombre,
        price: parseFloat(precio),
        category: categoria
    }

    const { id, title, price, category } = await httpClient.put(`products/${productId}`, { ...body })
    
    console.log("Producto actualizado:", { id, title, price, category })
}

export async function deleteProduct(resource) {
    // split() + destructuring para extraer el ID
    const [, productId] = resource.split("/")
    
    const { id, title } = await httpClient.delete(`products/${productId}`)
    
    console.log("Producto eliminado:", { id, title })
}

//