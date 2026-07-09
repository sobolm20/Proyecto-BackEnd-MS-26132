let BASE_URL = ""  // 👈 arranca vacía, la recibe desde index.js

export function setBaseUrl(url) {
    BASE_URL = url  // 👈 setter que alimenta el cliente
}

async function request(endpoint, options = {}) {
    const url = `${BASE_URL}/${endpoint}`

    const defaultHeaders = {
        "Content-Type": "application/json"
    }

    const response = await fetch(url, {
        ...options,
        headers: {
            ...defaultHeaders,
            ...options.headers
        }
    })

    if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`)
    }

    return response.json()
}

export const httpClient = {
    get: (endpoint) => request(endpoint),
    post: (endpoint, body) => request(endpoint, {
        method: "POST",
        body: JSON.stringify(body)
    }),
    put: (endpoint, body) => request(endpoint, {
        method: "PUT",
        body: JSON.stringify(body)
    }),
    delete: (endpoint) => request(endpoint, { method: "DELETE" })
}