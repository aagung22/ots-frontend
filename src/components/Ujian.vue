<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
    <div class="bg-white shadow-xl rounded-lg p-8 w-full max-w-2xl">

      <h2 class="text-3xl font-bold mb-6 text-gray-800">Detail Ujian</h2>

      <p class="text-gray-700 mb-4">ID Ujian: {{ id }}</p>

      <button
        @click="router.push('/history')"
        class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
      >
        Kembali ke History
      </button>

    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const id = route.params.id
</script>
