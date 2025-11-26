<template>
  <div class="min-h-screen flex bg-gradient-to-br from-blue-50 to-indigo-100">

    <!-- SIDEBAR -->
    <aside class="w-64 bg-white shadow-xl p-6 flex flex-col">
      <h2 class="text-2xl font-bold text-gray-800 mb-8">Menu</h2>

      <nav class="space-y-4">
        <router-link 
          to="/dashboard"
          class="block px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-blue-100"
        >
          Dashboard
        </router-link>

        <router-link 
          to="/history"
          class="block px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-blue-100"
        >
          History
        </router-link>

        <router-link 
          to="/profile"
          class="block px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-blue-100"
        >
          Profile
        </router-link>

        <button 
          @click="logoutUser"
          class="w-full text-left px-4 py-2 rounded-lg font-semibold text-red-600 hover:bg-red-100"
        >
          Logout
        </button>
      </nav>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="flex-1 p-8">
      <div class="bg-white rounded-lg shadow-xl p-8">

        <h2 class="text-3xl font-bold text-gray-800 mb-6">Entry Key Ujian</h2>

        <p class="text-gray-700 mb-6">
          Tekan tombol di bawah ini untuk mendapatkan Token Ujian.
        </p>

        <button
          @click="openModal"
          class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          Generate Token
        </button>

      </div>
    </main>

    <!-- MODAL TOKEN -->
    <div 
      v-if="showModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4"
    >
      <div class="bg-white shadow-xl rounded-lg p-6 w-full max-w-md animate-fadeIn">

        <h3 class="text-2xl font-bold text-gray-800 mb-4">
          Token Ujian
        </h3>

        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <p class="text-2xl font-mono tracking-widest text-blue-800 text-center">
            {{ token }}
          </p>
        </div>

        <!-- Copy Button -->
        <button
          @click="copyToken"
          class="w-full bg-gray-700 hover:bg-gray-800 text-white py-2 rounded-lg mb-4"
        >
          Copy Token
        </button>

        <!-- Continue to Prepare Page -->
        <button
          @click="goToPrepare"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Lanjut ke Halaman Persiapan
        </button>

        <!-- Close Modal -->
        <button
          @click="closeModal"
          class="w-full mt-3 text-gray-700 hover:text-gray-900"
        >
          Tutup
        </button>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const showModal = ref(false)
const token = ref("")

// Random Token Generator (10 karakter)
const generateToken = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let result = ""
  for (let i = 0; i < 10; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

const openModal = () => {
  token.value = generateToken()
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

// Copy token
const copyToken = async () => {
  await navigator.clipboard.writeText(token.value)
  alert("Token berhasil disalin!")
}

// Redirect ke prepare page
const goToPrepare = () => {
  router.push(`/prepare?token=${token.value}`)
}

const logoutUser = () => {
  auth.logout()
  localStorage.removeItem('user_info')
  router.push('/login')
}
</script>

<style>
/* Animasi modal */
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
.animate-fadeIn {
  animation: fadeIn 0.2s ease-out;
}
</style>
