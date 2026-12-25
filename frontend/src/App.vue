<script setup lang="ts">
import { ref } from 'vue'

const nip = ref('')
const nama = ref('')
const status = ref('Hadir')
const keterangan = ref('')
const pesan = ref('')
const loading = ref(false)

const API_URL = import.meta.env.VITE_API_URL || 'https://daftar-absensi.<subdomain-anda>.workers.dev'

async function kirimAbsen() {
  loading.value = true
  pesan.value = ''

  try {
    const res = await fetch(`${API_URL}/api/absensi`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        waktu: new Date().toISOString(),
        nip: nip.value,
        nama: nama.value,
        status: status.value,
        keterangan: keterangan.value
      })
    })

    if (!res.ok) {
      throw new Error('Gagal mengirim data absensi')
    }

    pesan.value = 'Absensi berhasil dikirim!'
    nip.value = ''
    nama.value = ''
    status.value = 'Hadir'
    keterangan.value = ''
  } catch (err) {
    pesan.value = err instanceof Error ? err.message : 'Terjadi kesalahan'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main style="max-width: 480px; margin: 2rem auto; font-family: sans-serif;">
    <h1>Absensi Guru</h1>
    <form @submit.prevent="kirimAbsen" style="display: grid; gap: 0.75rem;">
      <div>
        <label>NIP</label><br />
        <input v-model="nip" type="text" required style="width: 100%; padding: 0.4rem;" />
      </div>
      <div>
        <label>Nama Guru</label><br />
        <input v-model="nama" type="text" required style="width: 100%; padding: 0.4rem;" />
      </div>
      <div>
        <label>Status</label><br />
        <select v-model="status" style="width: 100%; padding: 0.4rem;">
          <option value="Hadir">Hadir</option>
          <option value="Izin">Izin</option>
          <option value="Sakit">Sakit</option>
          <option value="Dinas Luar">Dinas Luar</option>
        </select>
      </div>
      <div>
        <label>Keterangan</label><br />
        <input v-model="keterangan" type="text" style="width: 100%; padding: 0.4rem;" />
      </div>
      <button type="submit" :disabled="loading" style="padding: 0.5rem;">
        {{ loading ? 'Mengirim...' : 'Kirim Absen' }}
      </button>
    </form>
    <p v-if="pesan" style="margin-top: 1rem;">{{ pesan }}</p>
  </main>
</template>