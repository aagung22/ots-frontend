<template>
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div class="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            <h2 class="text-3xl font-bold text-center mb-8 text-gray-800">Login</h2>

            <form @submit.prevent="handleLogin" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">NIM</label>
                    <input v-model="form.nim" type="text" required
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Masukkan NIM" />
                </div>

               <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">PIN</label>
                    <input v-model="form.pin" type="password" required
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Masukkan PIN" />
                </div>

                <button type="submit" :disabled="loading"
                    class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
                    {{ loading ? 'Loading...' : 'Login' }}
                </button>
            </form>

            <p class="text-center mt-6 text-gray-600">
                Belum punya akun?
                <router-link to="/register" class="text-blue-600 hover:underline font-semibold">
                    Register
                </router-link>
            </p>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'   // <-- Dipakai
import { showSuccess, showError } from '../utils/sweetalert' // Sweetalert

const router = useRouter()
const auth = useAuthStore()

const loading = ref(false)

const form = ref({
  nim: "",
  pin: ""
})

async function handleLogin() {
  loading.value = true

  try {
    const res = await auth.login(form.value)

    showSuccess("Login berhasil!")

    router.push("/dashboard")
  } catch (err) {
    showError(err.message || "NIM atau PIN kamu salah!")
  } finally {
    loading.value = false
  }
}



</script>
