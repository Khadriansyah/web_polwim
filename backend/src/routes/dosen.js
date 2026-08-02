const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const verifyToken = require('../middleware/authMiddleware');

// GET all dosen
router.get('/', async (req, res) => {
  try {
    const dosen = await prisma.dosen.findMany({
      orderBy: { nama: 'asc' }
    });
    res.json(dosen);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET single dosen
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const dosen = await prisma.dosen.findUnique({ where: { id } });
    if (!dosen) return res.status(404).json({ error: 'Dosen not found' });
    res.json(dosen);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST new dosen
router.post('/', verifyToken, async (req, res) => {
  try {
    const { nama, gelar, prodi, jabatan, email, bio, foto, bidangKeahlian } = req.body;

    // Parse bidangKeahlian: accept comma-separated string or array
    let keahlianArray = [];
    if (Array.isArray(bidangKeahlian)) {
      keahlianArray = bidangKeahlian;
    } else if (typeof bidangKeahlian === 'string' && bidangKeahlian.trim()) {
      keahlianArray = bidangKeahlian.split(',').map(s => s.trim()).filter(Boolean);
    }

    const newDosen = await prisma.dosen.create({
      data: {
        nama,
        gelar,
        prodi: prodi || 'TRKJ',
        jabatan: jabatan || 'Dosen Tetap',
        email: email || null,
        bio: bio || null,
        foto: foto || null,
        bidangKeahlian: keahlianArray
      }
    });
    res.status(201).json(newDosen);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT update dosen
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { nama, gelar, prodi, jabatan, email, bio, foto, bidangKeahlian } = req.body;

    const data = {};
    if (nama !== undefined) data.nama = nama;
    if (gelar !== undefined) data.gelar = gelar;
    if (prodi !== undefined) data.prodi = prodi;
    if (jabatan !== undefined) data.jabatan = jabatan;
    if (email !== undefined) data.email = email || null;
    if (bio !== undefined) data.bio = bio || null;
    if (foto !== undefined) data.foto = foto || null;

    if (bidangKeahlian !== undefined) {
      if (Array.isArray(bidangKeahlian)) {
        data.bidangKeahlian = bidangKeahlian;
      } else if (typeof bidangKeahlian === 'string') {
        data.bidangKeahlian = bidangKeahlian.split(',').map(s => s.trim()).filter(Boolean);
      }
    }

    const updatedDosen = await prisma.dosen.update({
      where: { id },
      data
    });
    res.json(updatedDosen);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE dosen
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.dosen.delete({ where: { id } });
    res.json({ message: 'Dosen deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
