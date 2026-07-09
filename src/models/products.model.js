export class Product {
    constructor({ id, title, price, category }) {
        this.id = id ?? null
        this.title = title
        this.price = parseFloat(price)
        this.category = category
    }
}

export function toProduct(data) {
    return new Product(data)
}

export function toProducts(data) {
    return data.map(item => new Product(item))
}

export function toProductBody(nombre, precio, categoria) {
    return {
        title: nombre,
        price: parseFloat(precio),
        category: categoria
    }
}