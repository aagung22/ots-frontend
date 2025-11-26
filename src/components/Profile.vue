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
          class="block px-4 py-2 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700"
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
      <div class="bg-white rounded-lg shadow-xl p-10 max-w-3xl mx-auto">

        <h2 class="text-3xl font-bold text-gray-800 mb-6">Profil Saya</h2>

        <!-- PROFILE HEADER -->
        <div class="flex items-center gap-6">
          <div class="w-24 h-24 rounded-full bg-blue-200 flex items-center justify-center text-4xl font-bold text-blue-700 shadow-inner">
            {{ initials }}
          </div>

          <div>
            <h3 class="text-2xl font-semibold text-gray-800">{{ user.username }}</h3>
            <p class="text-gray-600">Kelompok: <span class="font-medium">{{ user.kelompok }}</span></p>
          </div>
        </div>

        <hr class="my-8">

        <!-- PROFILE DETAILS -->
        <div class="space-y-4">
          <div>
            <label class="text-sm font-medium text-gray-600">Username / NIM</label>
            <p class="p-3 border rounded-lg bg-gray-50 text-gray-800">{{ user.username }}</p>
          </div>

          <div>
            <label class="text-sm font-medium text-gray-600">Kelompok</label>
            <p class="p-3 border rounded-lg bg-gray-50 text-gray-800">{{ user.kelompok }}</p>
          </div>
        </div>

        <button 
          @click="editProfile"
          class="mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition"
        >
          Edit Profil
        </button>
      </div>
    </main>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Ambil data user dari localStorage (simulasi)
const user = ref(JSON.parse(localStorage.getItem("user_info")) || {
  username: "Unknown",
  kelompok: "-"
})

const initials = computed(() => {
  if (!user.value.username) return "U"
  return user.value.username.substring(0, 2).toUpperCase()
})

const logoutUser = () => {
  localStorage.removeItem("user_info")
  router.push("/login")
}

const editProfile = () => {
  alert("Fitur Edit Profil belum diaktifkan 😊")
}
</script>
