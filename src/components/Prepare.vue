<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
    <div class="bg-white shadow-xl rounded-lg p-8 w-full max-w-xl">

      <h2 class="text-3xl font-bold text-gray-800 mb-5">Persiapan Ujian</h2>

      <!-- Token -->
      <div>
        <p class="text-gray-700 mb-1">Token yang kamu gunakan:</p>

        <p class="text-2xl bg-blue-50 border border-blue-200 rounded-lg p-4 text-center font-mono tracking-widest">
          {{ token }}
        </p>
      </div>

      <!-- Rules -->
      <div class="mt-6">
        <h3 class="text-xl font-semibold text-gray-800 mb-3">Peraturan Ujian : </h3>

        <ul class="space-y-3 text-gray-700 list-disc pl-6">
          <li>Ujian hanya dapat dikerjakan satu kali.</li>
          <li>Setiap pelanggaran akan membuat ujian otomatis berakhir.</li>
          <li>Waktu berjalan secara realtime dan tidak bisa dijeda.</li>
          <li>Pastikan koneksi internet stabil selama ujian berlangsung.</li>
          <li>Gunakan token yang valid untuk memulai ujian.</li>
          <li>Jawaban yang sudah dikirim tidak bisa diperbaiki.</li>
        </ul>
      </div>

      <!-- Start Exam Button -->
      <button
        @click="startExam"
        class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold mt-6"
      >
        Mulai Ujian
      </button>

    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const token = route.query.token || 'Token tidak ditemukan'

const startExam = () => {
  router.push("/exam/1")
}
</script>
