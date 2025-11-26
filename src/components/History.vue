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
          class="block px-4 py-2 rounded-lg font-semibold text-gray-700 bg-blue-100"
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

        <h2 class="text-3xl font-bold text-gray-800 mb-6">Riwayat Ujian</h2>

        <!-- JIKA BELUM ADA HISTORY -->
        <div v-if="history.length === 0" class="text-gray-600 text-center py-10">
          <p class="text-lg">Belum ada riwayat ujian.</p>
        </div>

        <!-- TABEL HISTORY -->
        <div v-else class="overflow-x-auto">
          <table class="min-w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead class="bg-blue-100">
              <tr>
                <th class="px-4 py-3 border-b text-left font-semibold text-gray-700">No</th>
                <th class="px-4 py-3 border-b text-left font-semibold text-gray-700">Tanggal</th>
                <th class="px-4 py-3 border-b text-left font-semibold text-gray-700">Nama Ujian</th>
                <th class="px-4 py-3 border-b text-left font-semibold text-gray-700">Skor</th>
                <th class="px-4 py-3 border-b text-left font-semibold text-gray-700">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="(item, index) in history" 
                :key="index"
                class="hover:bg-gray-50"
              >
                <td class="px-4 py-3 border-b">{{ index + 1 }}</td>
                <td class="px-4 py-3 border-b">{{ item.date }}</td>
                <td class="px-4 py-3 border-b">{{ item.exam }}</td>
                <td class="px-4 py-3 border-b font-semibold text-blue-700">{{ item.score }}</td>
                <td class="px-4 py-3 border-b">
                  <button
                    @click="viewDetail(item)"
                    class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
                  >
                    Lihat
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </main>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

// Simulasi data history (nanti bisa ganti dari API)
const history = ref([
  {
    date: "20 Nov 2025",
    exam: "Ujian Modul A",
    score: 85,
    id: 1
  },
  {
    date: "21 Nov 2025",
    exam: "Ujian Modul B",
    score: 92,
    id: 2
  }
])

// Lihat detail ujian (terhubung dengan ujian page)
const viewDetail = (item) => {
  router.push(`/exam/${item.id}`)
}

const logoutUser = () => {
  auth.logout()
  localStorage.removeItem('user_info')
  router.push('/login')
}
</script>
