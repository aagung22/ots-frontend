<template>
  <div class="min-h-screen flex bg-gradient-to-br from-blue-50 to-indigo-100">

    <!-- SIDEBAR -->
    <aside class="w-64 bg-white shadow-xl p-6 flex flex-col">
      <h2 class="text-2xl font-bold text-gray-800 mb-8">Menu</h2>

      <nav class="space-y-4">
        <router-link to="/dashboard" class="block px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-blue-100">
          Dashboard
        </router-link>

        <router-link to="/history" class="block px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-blue-100">
          History
        </router-link>

        <router-link to="/profile" class="block px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-blue-100">
          Profile
        </router-link>

        <button @click="logoutUser"
          class="w-full text-left px-4 py-2 rounded-lg font-semibold text-red-600 hover:bg-red-100">
          Logout
        </button>
      </nav>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="flex-1 p-8">
      <div class="bg-white rounded-lg shadow-xl p-8">

        <h2 class="text-3xl font-bold text-gray-800 mb-6">Dashboard</h2>

        <!-- DAFTAR SOAL -->
        <div class="mb-8">
          <h3 class="text-xl font-semibold text-gray-700 mb-3">Daftar Soal</h3>

          <div v-if="questionList.length === 0" class="text-gray-500">
            Tidak ada soal tersedia.
          </div>

          <div class="grid grid-cols-1 gap-4">
            <div v-for="exam in questionList" :key="exam.id"
              class="p-4 bg-blue-50 border border-blue-200 rounded-lg shadow-sm">
              <h4 class="text-lg font-semibold text-gray-800">{{ exam.title }}</h4>
              <p class="text-gray-600 text-sm">Durasi: {{ exam.duration }} menit</p>

              <button @click="goToPrepare(exam.id)"
                class="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium">
                Kerjakan
              </button>
            </div>
          </div>
        </div>

        <!-- ENTRY KEY BUTTON -->
        <div>
          <h3 class="text-xl font-semibold text-gray-700 mb-3">Mulai Ujian</h3>

          <button @click="gotoEntryKey"
            class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition">
            Entry Key
          </button>
        </div>

      </div>
    </main>

  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { computed, onMounted } from 'vue'
import { useApi } from '../composables/useApi'

const router = useRouter()
const auth = useAuthStore()

// data user
const user = auth.user

// daftar soal dari store
const questionList = computed(() => auth.questionList || [])

// contoh load daftar soal (kalau kamu ambil dari API)
onMounted(() => {
  if (questionList.length === 0) {
    auth.setQuestionList([
      { id: 1, title: "Ujian Matematika Dasar", duration: 30 },
      { id: 2, title: "Ujian Logika Pemrograman", duration: 45 },
      { id: 3, title: "Ujian Sistem Operasi", duration: 60 },
    ])
  }
})

const gotoEntryKey = () => {
  router.push('/EntryKey')
}

const goToPrepare = (id) => {
  router.push(`/prepare/${id}`)
}

const logoutUser = async () => {
  try {
    await auth.logout()
    router, push('/login')
  } catch (err) {
    console.log("LOGOUT ERROR", err)
  }
}
</script>
