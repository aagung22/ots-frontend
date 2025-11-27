// stores/auth.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useApi } from '../composables/useApi'

export const useAuthStore = defineStore('auth', () => {

    const user = ref(JSON.parse(localStorage.getItem("user")) || null)
    const token = ref(localStorage.getItem("token") || null)

    const isAuthenticated = ref(!!token.value)

    const {
        register: apiRegister,
        login: apiLogin,
        getUser,
        showError,
        showSuccess
    } = useApi()

    // ⭐ Fetch user dari API (pakai token)
    const fetchUser = async () => {
        try {
            if (!token.value) return null

            const res = await getUser(token.value)
            user.value = res.user

            localStorage.setItem("user", JSON.stringify(res.user))
            return res

        } catch (err) {
            console.error("FETCH USER ERROR:", err)
            return null
        }
    }

    // REGISTER
    const register = async (form) => {
        try {
            const res = await apiRegister(form)
            showSuccess("Register berhasil!")
            return res
        } catch (err) {
            showError(err.response?.data || "Register gagal")
            throw err
        }
    }

    // LOGIN
    const login = async (form) => {
        try {
            const res = await apiLogin(form)

            token.value = res.token
            user.value = res.user
            isAuthenticated.value = true

            localStorage.setItem("token", res.token)
            localStorage.setItem("user", JSON.stringify(res.user))

            showSuccess("Login berhasil!")

            // Optional: refresh data user
            await fetchUser()

            return res

        } catch (err) {
            showError(err.response?.data || "Login gagal")
            throw err
        }
    }

    // LOGOUT (manual, belum ada tak setting)
    const logout = () => {
        user.value = null
        token.value = null
        isAuthenticated.value = false

        localStorage.removeItem("user")
        localStorage.removeItem("token")
    }

    return {
        user,
        token,
        isAuthenticated,
        register,
        login,
        logout,
        fetchUser
    }
})
