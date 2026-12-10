
import { Hono } from 'hono'
import { serve } from '@hono/node-server'

const app = new Hono()

// ==================================
// 1. DATA INVENTARIS LABORATORIUM
// ==================================

type Inventaris = {
  id: number
  nama: string
  kategori: string
  jumlah: number
  kondisi: string
  lokasi: string
}

let inventaris: Inventaris[] = [
  {
    id: 1,
    nama: 'Komputer Lenovo',
    kategori: 'Komputer',
    jumlah: 20,
    kondisi: 'Baik',
    lokasi: 'Lab Komputer 1'
  },
  {
    id: 2,
    nama: 'Proyektor Epson',
    kategori: 'Proyektor',
    jumlah: 3,
    kondisi: 'Baik',
    lokasi: 'Lab Multimedia'
  },
  {
    id: 3,
    nama: 'Switch TP-Link',
    kategori: 'Switch',
    jumlah: 5,
    kondisi: 'Baik',
    lokasi: 'Lab Jaringan'
  },
  {
    id: 4,
    nama: 'Router MikroTik',
    kategori: 'Router',
    jumlah: 4,
    kondisi: 'Baik',
    lokasi: 'Lab Jaringan'
  }
]

// ==================================
// 2. GET - MENAMPILKAN SEMUA BARANG
// ==================================

app.get('/api/inventaris', (c) => {
  return c.json({
    pesan: 'Data inventaris berhasil ditampilkan',
    data: inventaris
  })
})

// ==================================
// 3. GET - DETAIL BARANG BERDASARKAN ID
// ==================================

app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))

  const barang = inventaris.find(
    (item) => item.id === id
  )

  if (!Number.isInteger(id) || !barang) {
    return c.json({
      pesan: 'Barang tidak ditemukan'
    }, 404)
  }

  return c.json({
    pesan: 'Detail barang berhasil ditemukan',
    data: barang
  })
})

// ==================================
// 4. POST - MENAMBAHKAN BARANG BARU
// ==================================

app.post('/api/inventaris', async (c) => {
  const body = await c.req.json<Partial<Inventaris>>()

  if (
    typeof body.nama !== 'string' ||
    !body.nama.trim() ||
    typeof body.kategori !== 'string' ||
    !body.kategori.trim() ||
    !Number.isInteger(body.jumlah) ||
    body.jumlah! <= 0 ||
    typeof body.kondisi !== 'string' ||
    !body.kondisi.trim() ||
    typeof body.lokasi !== 'string' ||
    !body.lokasi.trim()
  ) {
    return c.json({
      pesan: 'Data tidak valid. Periksa kembali data barang.'
    }, 400)
  }

  const barangBaru: Inventaris = {
    id: Math.max(0, ...inventaris.map(item => item.id)) + 1,
    nama: body.nama.trim(),
    kategori: body.kategori.trim(),
    jumlah: body.jumlah!,
    kondisi: body.kondisi.trim(),
    lokasi: body.lokasi.trim()
  }

  inventaris.push(barangBaru)

  return c.json({
    pesan: 'Barang berhasil ditambahkan',
    data: barangBaru
  }, 201)
})

// ==================================
// 5. MENJALANKAN SERVER
// ==================================

serve({
  fetch: app.fetch,
  port: 3000
})

console.log('Server berjalan di http://localhost:3000')
