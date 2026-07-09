const args = process.argv.slice(2)

export const method = args[0]       // GET | POST | PUT | DELETE
export const resource = args[1]     // products | products/1
export const nombre = args[2]       
export const precio = args[3]       
export const categoria = args[4]    