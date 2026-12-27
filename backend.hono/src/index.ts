import { Hono } from 'hono'
import { cors } from 'hono/cors'

type AbsensiBody = {
  nip?: string
  nama?: string
  status?: string
  keterangan?: string
}

const app = new Hono<{ Bindings: Env }>()
app.use('/api/*', cors())

app.get('/', (c) => {
  return c.json({
    ok: true,
    service: 'daftar-absensi',
    endpoint: '/api/absensi',
 })
})

app.get('/api/absensi', async (c) => {
  const { results } = await c.env.DB
    .prepare('SELECT id, waktu, nip, nama, status, keterangan FROM riwayat_absensi ORDER BY id DESC')
    .all()

  return c.json({ data: results })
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

  if (['Izin', 'Sakit', 'Dinas Luar'].includes(status) && keterangan === '-') {
    return c.json({ message: 'Keterangan wajib diisi untuk Izin, Sakit, atau Dinas Luar.' }, 400)
  }

  const waktu = new Date().toISOString()
  const inserted = await c.env.DB
    .prepare(
      `INSERT INTO riwayat_absensi (waktu, nip, nama, status, keterangan)
       VALUES (?1, ?2, ?3, ?4, ?5)
       RETURNING id, waktu, nip, nama, status, keterangan`
    )
    .bind(waktu, nip, nama, status, keterangan)
    .first()

  return c.json({ message: 'Absensi berhasil dicatat', data: inserted }, 201)
})

export default app