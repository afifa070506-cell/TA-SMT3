<script setup lang="ts">
import { ref } from 'vue'

const nip = ref('')
const nama = ref('')
const status = ref('Hadir')
const keterangan = ref('')
const pesan = ref('')
const loading = ref(false)

const API_URL = 'http://localhost:8787'

async function kirimAbsen() {
  loading.value = true
  pesan.value = ''

  try {
    const res = await fetch(`${API_URL}/api/absensi`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nip: nip.value,
        nama: nama.value,
        status: status.value,
        keterangan: keterangan.value
      })
    })

    const result = await res.json()
    if (!res.ok) {
      pesan.value = result.message || 'Gagal mengirim absensi.'
      return
    }

    pesan.value = `Tercatat: ${result.data.nama} (${result.data.status})`
    nip.value = ''
    nama.value = ''
    status.value = 'Hadir'
    keterangan.value = ''
  } catch {
    pesan.value = 'Tidak dapat terhubung ke server Hono.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="container">
    <h2>Daftar Hadir Guru</h2>
    <form @submit.prevent="kirimAbsen">
      <label>NIP / Kode Guru</label>
      <input v-model="nip" type="text" required />

      <label>Nama Guru</label>
      <input v-model="nama" type="text" required />

      <label>Status Kehadiran</label>
      <select v-model="status">
        <option value="Hadir">Hadir</option>
        <option value="Izin">Izin</option>
        <option value="Sakit">Sakit</option>
        <option value="Dinas Luar">Dinas Luar</option>
      </select>

      <label>Keterangan</label>
      <textarea v-model="keterangan" rows="2"></textarea>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Menyimpan...' : 'Kirim Kehadiran' }}
      </button>
    </form>

    <p v-if="pesan">{{ pesan }}</p>
  </div>
</template>