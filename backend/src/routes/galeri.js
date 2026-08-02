const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const verifyToken = require('../middleware/authMiddleware');

// GET all galeri albums
router.get('/', async (req, res) => {
  try {
    const galeri = await prisma.galeri.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(galeri);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET single album
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const album = await prisma.galeri.findUnique({ where: { id } });
    if (!album) return res.status(404).json({ error: 'Album not found' });
    res.json(album);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST new album
router.post('/', verifyToken, async (req, res) => {
  try {
    const { judul, deskripsi, tanggal, cover, photos } = req.body;

    const photosArray = Array.isArray(photos) ? photos : [];

    const newAlbum = await prisma.galeri.create({
      data: {
        judul,
        deskripsi: deskripsi || null,
        tanggal: tanggal || null,
        cover: cover || null,
        photos: photosArray,
        jumlahFoto: photosArray.length
      }
    });
    res.status(201).json(newAlbum);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT update album
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { judul, deskripsi, tanggal, cover, photos } = req.body;

    const data = {};
    if (judul !== undefined) data.judul = judul;
    if (deskripsi !== undefined) data.deskripsi = deskripsi || null;
    if (tanggal !== undefined) data.tanggal = tanggal || null;
    if (cover !== undefined) data.cover = cover || null;
    if (photos !== undefined) {
      const photosArray = Array.isArray(photos) ? photos : [];
      data.photos = photosArray;
      data.jumlahFoto = photosArray.length;
    }

    const updatedAlbum = await prisma.galeri.update({
      where: { id },
      data
    });
    res.json(updatedAlbum);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE album
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.galeri.delete({ where: { id } });
    res.json({ message: 'Album deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
