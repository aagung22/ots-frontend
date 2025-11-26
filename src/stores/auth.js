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
        logout: apiLogout,
        showError,
        showSuccess,
        getUserData
    } = useApi()

    // ⭐ Fungsi untuk memuat ulang data user dari API
    const fetchUser = async () => {
        try {
            const res = await getUserData()
            user.value = res.user
            localStorage.setItem("user", JSON.stringify(res.user))
            return res
        } catch (err) {
            console.error("FETCH USER ERROR:", err)
        }
    }

    // REGISTER (khusus user biasa)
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

    // LOGIN (khusus user saja)
    const login = async (form) => {
        try {
            const res = await apiLogin(form)

            token.value = res.token
            user.value = res.user
            isAuthenticated.value = true

            localStorage.setItem("token", res.token)
            localStorage.setItem("user", JSON.stringify(res.user))

            showSuccess("Login berhasil!")

            // ⭐ otomatis fetch data user terbaru dari API
            await fetchUser()

            return res
        } catch (err) {
            showError(err.response?.data || "Login gagal")
            throw err
        }
    }

    // LOGOUT
    const logout = async () => {
        try {
            await apiLogout()
        } catch (err) {
            console.warn("LOGOUT FAILED", err)
        }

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
        login,
        register,
        logout,
        fetchUser      // ⭐ di-return biar bisa dipanggil di component
    }
})
