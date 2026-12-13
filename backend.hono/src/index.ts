import { Hono } from 'hono'
import { cors } from 'hono/cors'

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
  const body = await c.req.json()

  if (!body.nip || !body.nama || !body.status) {
    return c.json({ message: 'NIP, Nama, dan Status wajib diisi.' }, 400)
  }

  const record = {
    waktu: new Date().toISOString(),
    nip: String(body.nip).trim(),
    nama: String(body.nama).trim(),
    status: String(body.status).trim(),
    keterangan: body.keterangan ? String(body.keterangan).trim() : '-'
  }

  riwayatAbsensi.push(record)

  return c.json({
    message: 'Kehadiran berhasil dicatat.',
    data: record
  }, 201)
})

export default app