import { ref } from 'vue'

export function useApi() {
    const loading = ref(false)
    const BASE_URL = "https://api.praktikum.web.id"

    const showSuccess = (msg) => alert(msg)
    const showError = (msg) => alert(msg)

    // Helper untuk ambil CSRF token dari cookie
    const getCookie = (name) => {
        const value = `; ${document.cookie}`
        const parts = value.split(`; ${name}=`)
        if (parts.length === 2) return parts.pop().split(';').shift()
        return null
    }

    const request = async (url, options = {}) => {
        loading.value = true
        try {
            // Ambil XSRF token dari cookie
            const xsrfToken = getCookie('XSRF-TOKEN')
            
            const headers = {
                "Accept": "application/json",
                "Content-Type": "application/json",
                ...options.headers
            }

            // Tambahkan X-XSRF-TOKEN jika ada
            if (xsrfToken) {
                headers["X-XSRF-TOKEN"] = decodeURIComponent(xsrfToken)
            }

            const res = await fetch(BASE_URL + url, {
                credentials: "include",
                headers,
                ...options
            })

            const contentType = res.headers.get("content-type")
            const data = contentType?.includes("application/json")
                ? await res.json()
                : await res.text()

            if (!res.ok) {
                throw { response: { status: res.status, data } }
            }

            return data
        } finally {
            loading.value = false
        }
    }

    // ========== CSRF Token ==========
    const getCSRF = async () => {
        try {
            await fetch(BASE_URL + "/sanctum/csrf-cookie", {
                method: "GET",
                credentials: "include",
                headers: {
                    "Accept": "application/json"
                }
            })
            
            // Tunggu sebentar untuk memastikan cookie tersimpan
            await new Promise(resolve => setTimeout(resolve, 100))
            
        } catch (err) {
            console.error("CSRF Error:", err)
            throw err
        }
    }

    // REGISTER
    const register = async (payload) => {
        await getCSRF()

        return await request("/api/register", {
            method: "POST",
            body: JSON.stringify(payload)
        })
    }

    // LOGIN 
    const login = async (payload) => {
        await getCSRF()

        return await request("/api/login", {
            method: "POST",
            body: JSON.stringify(payload)
        })
    }

    // GET USER 
    const getUser = async (token) => {
        return await request("/api/user", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
    }

    return {
        register,
        login,
        getUser,
        loading,
        showSuccess,
        showError
    }
}