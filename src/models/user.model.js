export class User {
    constructor({ id, email, password }) {
        this.id = id ?? null
        this.email = email
        this.password = password
    }
}

export function toUser(data) {
    return new User(data)
}