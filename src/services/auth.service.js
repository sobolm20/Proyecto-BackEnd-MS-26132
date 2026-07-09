import { db } from "../config/firebase.js"
import { toUser } from "../models/user.model.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const collection = db.collection("users")

export async function login(email, password) {
    // Busca el usuario en Firestore por email
    const snapshot = await collection.where("email", "==", email).get()

    if (snapshot.empty) throw new Error("Usuario no encontrado")

    const doc = snapshot.docs[0]
    const user = toUser({ id: doc.id, ...doc.data() })

    // Compara la contraseña con el hash guardado
    const isValid = await bcrypt.compare(password, user.password)

    if (!isValid) throw new Error("Contraseña incorrecta")

    // Genera el Bearer Token
    const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    )

    return { token }
}