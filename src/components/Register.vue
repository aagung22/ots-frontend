<template>
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div class="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            <h2 class="text-3xl font-bold text-center mb-8 text-gray-800">Register</h2>

            <form @submit.prevent="handleRegister" class="space-y-4">

                <!-- Nama -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                    <input v-model="form.name" type="text" required
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Masukkan Nama Lengkap" />
                </div>

                <!-- Kelompok -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Kelompok</label>
                    <select v-model="form.kelompok" required
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="" disabled>Pilih Kelompok</option>
                        <option value="P1">P1</option>
                        <option value="P2">P2</option>
                        <option value="P3">P3</option>
                        <option value="P4">P4</option>
                        <option value="P5">P5</option>
                        <option value="P6">P6</option>
                        <option value="P7">P7</option>
                        <option value="P8">P8</option>
                        <option value="P9">P9</option>
                        <option value="M1">M1</option>
                        <option value="M2">M2</option>
                    </select>
                </div>

                <!-- Role -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Role</label>
                    <select v-model="form.role" required
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="user">user</option>
                    </select>
                </div>

                <!-- NIM -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">NIM</label>
                    <input v-model="form.nim" type="text" required
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Masukkan NIM" />
                </div>

                <!-- PIN -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">PIN</label>
                    <input v-model="form.pin" type="password" required
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Masukkan PIN" />
                </div>

                <!-- Submit -->
                <button type="submit" :disabled="loading"
                    class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
                    {{ loading ? 'Loading...' : 'Register' }}
                </button>
            </form>

            <p class="text-center mt-6 text-gray-600">
                Sudah punya akun?
                <router-link to="/Login" class="text-blue-600 hover:underline font-semibold">
                    Login
                </router-link>
            </p>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useApi } from '../composables/useApi.js'
// import { showSuccess, showError } from '../utils/sweetalert.js' // Sweetalert

const router = useRouter()
const { register, loading, showSuccess, showError } = useApi()

const form = ref({
    name: "",
    kelompok: "",
    nim: "",
    role: "user",
    pin: ""
})

const handleRegister = async () => {
    const payload = {
        name: form.value.name,
        kelompok: form.value.kelompok,
        nim: form.value.nim,
        role: form.value.role,
        pin: form.value.pin
    }

    console.log("SENDING PAYLOAD:", payload)

    try {
        await register(payload)
        showSuccess("Registrasi berhasil!")
        router.push('/login')
    } catch (err) {
        console.log("REGISTER ERROR:", err.response?.data)
        showError(err.response?.data?.message || "Registrasi gagal!")
    }
}
</script>
