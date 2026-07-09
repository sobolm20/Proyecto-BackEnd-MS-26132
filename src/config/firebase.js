import { initializeApp, cert } from "firebase-admin/app"
import { getFirestore } from "firebase-admin/firestore"
import { readFileSync } from "fs"
import { fileURLToPath } from "url"
import path from "path"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Lee el JSON directamente, evita problemas con la private key
const serviceAccount = JSON.parse(
    readFileSync(path.join(__dirname, "../../serviceAccount.json"), "utf8")
)

initializeApp({
    credential: cert(serviceAccount)
})

export const db = getFirestore()
