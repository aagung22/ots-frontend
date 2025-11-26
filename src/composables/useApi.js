import { ref } from 'vue'
import axios from 'axios'
import Cookies from 'js-cookie'

export function useApi() {
    const loading = ref(false)

    const api = axios.create({
        baseURL: "https://api.praktikum.web.id",
        timeout: 10000,
        withCredentials: true,
        headers: {
            "Accept": "application/json",
            "X-Requested-With": "XMLHttpRequest"
        }
    })

    const getCSRF = async () => {
        await api.get('/sanctum/csrf-cookie')

        const rawToken = Cookies.get('XSRF-TOKEN')
        if (rawToken) {
            api.defaults.headers.common['X-XSRF-TOKEN'] = decodeURIComponent(rawToken)
        }
    }

    const register = async (payload) => {
        loading.value = true
        try {
            await getCSRF()

            const res = await api.post('/api/register', {
                name: payload.name,
                kelompok: payload.kelompok,
                nim: payload.nim,
                role: payload.role,
                pin: payload.pin
            })

            return res.data
        } catch (err) {
            console.log("REGISTER ERROR:", err.response?.data ?? err)
            throw err
        } finally {
            loading.value = false
        }
    }

    const login = async (payload) => {
        loading.value = true
        try {
            await getCSRF()

            const res = await api.post('/api/login', {
                nim: payload.nim,
                pin: payload.pin
            })

            return res.data
        } catch (err) {
            console.log("LOGIN ERROR:", err.response?.data ?? err)
            throw err
        } finally {
            loading.value = false
        }
    }

    return {
        loading,
        register,
        login,
        api
    }
}
