import {
    getProducts,
    getProductById,
    postProduct,
    putProduct,
    deleteProduct
} from "../services/products.service.js"

export const productsController = {

    getAll: async (req, res) => {
        const data = await getProducts()
        res.status(200).json(data)
    },

    getById: async (req, res) => {
        const { id } = req.params
        const data = await getProductById(id)   // ✅ solo pasa el id
        res.status(200).json(data)
    },

    create: async (req, res) => {
        const { nombre, precio, categoria } = req.body
        const data = await postProduct(nombre, precio, categoria)
        res.status(201).json(data)
    },

    update: async (req, res) => {
        const { id } = req.params
        const { nombre, precio, categoria } = req.body
        const data = await putProduct(id, nombre, precio, categoria)  // ✅ solo pasa el id
        res.status(200).json(data)
    },

    remove: async (req, res) => {
        const { id } = req.params
        const data = await deleteProduct(id)    // ✅ solo pasa el id
        res.status(200).json(data)
    }
}