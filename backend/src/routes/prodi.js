const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const verifyToken = require('../middleware/authMiddleware');

// GET all program studi
router.get('/', async (req, res) => {
  try {
    const prodi = await prisma.programStudi.findMany({
      orderBy: { id: 'asc' }
    });
    res.json(prodi);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET single prodi
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const prodi = await prisma.programStudi.findUnique({ where: { id } });
    if (!prodi) return res.status(404).json({ error: 'Program studi not found' });
    res.json(prodi);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST new prodi
router.post('/', verifyToken, async (req, res) => {
  try {
    const { kode, nama, jenjang, akreditasi, deskripsi, profilLulusan, icon, color, jumlahDosen, jumlahMahasiswa } = req.body;

    // Parse profilLulusan: accept newline-separated string or array
    let lulusanArray = [];
    if (Array.isArray(profilLulusan)) {
      lulusanArray = profilLulusan;
    } else if (typeof profilLulusan === 'string' && profilLulusan.trim()) {
      lulusanArray = profilLulusan.split('\n').filter(Boolean);
    }

    const newProdi = await prisma.programStudi.create({
      data: {
        kode: kode.toUpperCase(),
        nama,
        jenjang: jenjang || 'D-III (Ahli Madya)',
        akreditasi: akreditasi || 'Baik',
        deskripsi: deskripsi || '',
        profilLulusan: lulusanArray,
        icon: icon || null,
        color: color || null,
        jumlahDosen: parseInt(jumlahDosen) || 0,
        jumlahMahasiswa: parseInt(jumlahMahasiswa) || 0
      }
    });
    res.status(201).json(newProdi);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT update prodi
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { kode, nama, jenjang, akreditasi, deskripsi, profilLulusan, icon, color, jumlahDosen, jumlahMahasiswa } = req.body;

    const data = {};
    if (kode !== undefined) data.kode = kode.toUpperCase();
    if (nama !== undefined) data.nama = nama;
    if (jenjang !== undefined) data.jenjang = jenjang;
    if (akreditasi !== undefined) data.akreditasi = akreditasi;
    if (deskripsi !== undefined) data.deskripsi = deskripsi;
    if (icon !== undefined) data.icon = icon || null;
    if (color !== undefined) data.color = color || null;
    if (jumlahDosen !== undefined) data.jumlahDosen = parseInt(jumlahDosen) || 0;
    if (jumlahMahasiswa !== undefined) data.jumlahMahasiswa = parseInt(jumlahMahasiswa) || 0;

    if (profilLulusan !== undefined) {
      if (Array.isArray(profilLulusan)) {
        data.profilLulusan = profilLulusan;
      } else if (typeof profilLulusan === 'string') {
        data.profilLulusan = profilLulusan.split('\n').filter(Boolean);
      }
    }

    const updatedProdi = await prisma.programStudi.update({
      where: { id },
      data
    });
    res.json(updatedProdi);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE prodi
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.programStudi.delete({ where: { id } });
    res.json({ message: 'Program studi deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
