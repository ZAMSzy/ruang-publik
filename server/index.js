const express = require('express')
const cors = require('cors')
const pool = require('./db')

const app = express()
const PORT = 3000

// Middleware
app.use(cors())
app.use(express.json())

// =====================================
// ROUTE UTAMA
// =====================================

app.get('/', (req, res) => {
  res.json({
    message: 'Backend Ruang Publik berhasil dijalankan!',
    status: 'success',
  })
})

// =====================================
// ROUTE API
// =====================================

app.get('/api', (req, res) => {
  res.json({
    project: 'Ruang Publik',
    description: 'API untuk website informasi dan literasi digital',
    version: '1.0.0',
    status: 'API aktif',
  })
})

// =====================================
// ARTIKEL (POSTGRESQL)
// =====================================

// Route daftar artikel
app.get('/api/articles', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM articles ORDER BY id ASC'
    )

    res.json({
      status: 'success',
      total: result.rows.length,
      data: result.rows,
    })
  } catch (error) {
    console.error('Error mengambil artikel:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil data artikel.',
    })
  }
})

// Route detail artikel
app.get('/api/articles/:id', async (req, res) => {
  try {
    const articleId = Number(req.params.id)

    if (!Number.isInteger(articleId) || articleId <= 0) {
      return res.status(400).json({
        status: 'error',
        message: 'ID artikel tidak valid.',
      })
    }

    const result = await pool.query(
      'SELECT * FROM articles WHERE id = $1',
      [articleId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Artikel tidak ditemukan',
      })
    }

    res.json({
      status: 'success',
      data: result.rows[0],
    })
  } catch (error) {
    console.error('Error mengambil detail artikel:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil detail artikel.',
    })
  }
})

// =====================================
// KATEGORI (POSTGRESQL)
// =====================================


app.get('/api/categories', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM categories ORDER BY id ASC'
    )

    res.json({
      status: 'success',
      total: result.rows.length,
      data: result.rows,
    })
  } catch (error) {
    console.error('Error mengambil kategori:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil data kategori.',
    })
  }
})


// =====================================
// PENGUMUMAN (POSTGRESQL)
// =====================================

const announcements = [

]

// Route daftar pengumuman

app.get('/api/announcements', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM announcements ORDER BY id ASC'
    )

    res.json({
      status: 'success',
      total: result.rows.length,
      data: result.rows,
    })
  } catch (error) {
    console.error('Error mengambil pengumuman:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil data pengumuman.',
    })
  }
})


// Route detail pengumuman

app.get('/api/announcements/:id', async (req, res) => {
  try {
    const announcementId = Number(req.params.id)

    if (!Number.isInteger(announcementId) || announcementId <= 0) {
      return res.status(400).json({
        status: 'error',
        message: 'ID pengumuman tidak valid.',
      })
    }

    const result = await pool.query(
      'SELECT * FROM announcements WHERE id = $1',
      [announcementId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Pengumuman tidak ditemukan',
      })
    }

    res.json({
      status: 'success',
      data: result.rows[0],
    })
  } catch (error) {
    console.error('Error mengambil detail pengumuman:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil detail pengumuman.',
    })
  }
})


 // =====================================
// LAYANAN PUBLIK (POSTGRESQL)
// =====================================

app.get('/api/services', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM services ORDER BY id ASC'
    )

    res.json({
      status: 'success',
      total: result.rows.length,
      data: result.rows,
    })
  } catch (error) {
    console.error('Error mengambil layanan:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil data layanan.',
    })
  }
})


 // =====================================
// LITERASI DIGITAL (POSTGRESQL)
// =====================================

app.get('/api/literacy', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        t.id,
        t.slug,
        t.number,
        t.category,
        t.title,
        t.description,
        t.tag,
        COALESCE(
          json_agg(
            json_build_object(
              'heading', c.heading,
              'paragraph', c.paragraph
            )
            ORDER BY c.sequence
          ) FILTER (WHERE c.id IS NOT NULL),
          '[]'
        ) AS content
      FROM literacy_topics t
      LEFT JOIN literacy_contents c
        ON t.id = c.topic_id
      GROUP BY t.id
      ORDER BY t.id ASC
    `)

    res.json({
      status: 'success',
      total: result.rows.length,
      data: result.rows,
    })
  } catch (error) {
    console.error('Error mengambil materi literasi:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil materi literasi.',
    })
  }
})


// =====================================
// UJI KONEKSI POSTGRESQL
// =====================================

app.get('/api/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()')

    res.json({
      status: 'success',
      message: 'Koneksi PostgreSQL berhasil!',
      time: result.rows[0].now,
    })
  } catch (error) {
    console.error('Database connection error:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Koneksi PostgreSQL gagal.',
    })
  }
})

// =====================================
// MENJALANKAN SERVER
// =====================================

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`)
})
