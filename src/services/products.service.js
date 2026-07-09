import { db } from "../config/firebase.js"
import { toProduct, toProducts, toProductBody } from "../models/products.model.js"

const collection = db.collection("products")  // colección en Firestore

export async function getProducts() {
    const snapshot = await collection.get()

    // map() + destructuring para armar los productos
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    return toProducts(data)
}

export async function getProductById(id) {
    const doc = await collection.doc(id).get()

    if (!doc.exists) throw new Error(`Producto con id ${id} no encontrado`)

    return toProduct({ id: doc.id, ...doc.data() })
}

export async function postProduct(nombre, precio, categoria) {
    const body = toProductBody(nombre, precio, categoria)
    const docRef = await collection.add(body)   // Firestore genera el ID

    return toProduct({ id: docRef.id, ...body })
}

export async function putProduct(id, nombre, precio, categoria) {
    const body = toProductBody(nombre, precio, categoria)
    await collection.doc(id).update(body)       // actualiza el documento

    return toProduct({ id, ...body })
}

export async function deleteProduct(id) {
    const doc = await collection.doc(id).get()

    if (!doc.exists) throw new Error(`Producto con id ${id} no encontrado`)

    await collection.doc(id).delete()

    return toProduct({ id, ...doc.data() })
}