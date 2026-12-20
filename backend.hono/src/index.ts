import { Hono } from 'hono'
import { cors } from 'hono/cors'

type AbsensiBody = {
  nip?: string
  nama?: string
  status?: string
  keterangan?: string
}

const app = new Hono()
app.use('/api/*', cors())

const riwayatAbsensi: Array<{
  waktu: string
  nip: string
  nama: string
  status: string
  keterangan: string
}> = []

app.get('/api/absensi', (c) => {
  return c.json({ data: riwayatAbsensi })
})

app.post('/api/absensi', async (c) => {
  const body = await c.req.json<AbsensiBody>()

  const nip = String(body.nip ?? '').trim()
  const nama = String(body.nama ?? '').trim()
  const status = String(body.status ?? '').trim()
  const keterangan = body.keterangan ? String(body.keterangan).trim() : '-'

  if (!nip || !nama || !status) {
    return c.json({ message: 'NIP, Nama, dan Status wajib diisi.' }, 400)
  }

  const record = {
    waktu: new Date().toISOString(),
    nip,
    nama,
    status,
    keterangan,
  }

  riwayatAbsensi.push(record)
  return c.json({ message: 'Absensi berhasil dicatat', data: record }, 201)
})

export default app