
<script setup>
import { ref, computed } from 'vue'

// Data input
const judul = ref('')
const kategori = ref('')
const selesaiDibaca = ref(false)

// Daftar buku
const daftarBuku = ref([])

// Fungsi menambahkan buku
function tambahBuku() {
  if (judul.value.trim() === '' || kategori.value === '') {
    alert('Judul dan kategori tidak boleh kosong!')
    return
  }

  daftarBuku.value.push({
    judul: judul.value,
    kategori: kategori.value,
    selesaiDibaca: selesaiDibaca.value
  })

  // Mengosongkan form
  judul.value = ''
  kategori.value = ''
  selesaiDibaca.value = false
}

// Menghitung buku selesai dibaca
const jumlahselesai = computed(() => {
  return daftarBuku.value.filter(
    buku => buku.selesaiDibaca
  ).length
})
</script>

<template>
  <div class="container">
    <h1>Aplikasi Buku Catatan</h1>

    <form @submit.prevent="tambahBuku">
      <label>Judul Buku:</label>
      <input
        v-model="judul"
        type="text"
        placeholder="Masukkan judul buku"
      >

      <label>Kategori Buku:</label>
      <select v-model="kategori">
        <option value="">Pilih kategori</option>
        <option value="Pendidikan">Pendidikan</option>
        <option value="Teknologi">Teknologi</option>
        <option value="Novel">Novel</option>
        <option value="Lainnya">Lainnya</option>
      </select>

      <label>
        <input type="checkbox" v-model="selesaiDibaca">
        Selesai Dibaca
      </label>

      <button type="submit">Tambah Buku</button>
    </form>

    <div class="statistik">
      <h3>Statistik Buku</h3>
      <p>Total Buku: {{ daftarBuku.length }}</p>
      <p>Buku Selesai Dibaca: {{ jumlahselesai }}</p>
    </div>

    <h2>Daftar Buku</h2>

    <p v-if="daftarBuku.length === 0">
      Belum ada buku.
    </p>

    <div
      v-for="(buku, index) in daftarBuku"
      :key="index"
      class="buku-card"
    >
      <h3>{{ index + 1 }}. {{ buku.judul }}</h3>
      <p>Kategori: {{ buku.kategori }}</p>
      <p>
        Status:
        {{ buku.selesaiDibaca ? 'Selesai Dibaca' : 'Belum Selesai Dibaca' }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 650px;
  margin: 30px auto;
  padding: 25px;
  background: white;
  color: #333;
  border-radius: 12px;
}

h1, h2 {
  color: #2563eb;
}

form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

input[type="text"], select {
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

button {
  padding: 12px;
  color: white;
  background: #2563eb;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.statistik {
  background: #eff6ff;
  padding: 15px;
  margin: 25px 0;
  border-radius: 8px;
}

.buku-card {
  padding: 15px;
  margin-top: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
</style>
