const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const verifyToken = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../../uploads/berita');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, 'berita-' + uniqueSuffix + ext);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Tipe file tidak didukung. Gunakan JPG, PNG, GIF, atau WebP.'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB max
});

// GET all berita
router.get('/', async (req, res) => {
  try {
    const berita = await prisma.berita.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(berita);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET single berita by id
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const berita = await prisma.berita.findUnique({ where: { id } });
    if (!berita) return res.status(404).json({ error: 'Berita not found' });
    res.json(berita);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST new berita (with optional image upload)
router.post('/', verifyToken, upload.single('gambarFile'), async (req, res) => {
  try {
    const { judul, konten, gambar, kategori, statusPublish } = req.body;

    // Use uploaded file path or URL from form
    let gambarPath = gambar || null;
    if (req.file) {
      gambarPath = '/uploads/berita/' + req.file.filename;
    }

    const newBerita = await prisma.berita.create({
      data: {
        judul,
        konten,
        gambar: gambarPath,
        kategori: kategori || 'Umum',
        statusPublish: statusPublish === 'true' || statusPublish === true ? true : false,
      }
    });
    res.status(201).json(newBerita);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT update berita (with optional image upload)
router.put('/:id', verifyToken, upload.single('gambarFile'), async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { judul, konten, gambar, kategori, statusPublish } = req.body;

    // Build update data
    const data = {};
    if (judul !== undefined) data.judul = judul;
    if (konten !== undefined) data.konten = konten;
    if (kategori !== undefined) data.kategori = kategori;
    if (statusPublish !== undefined) {
      data.statusPublish = statusPublish === 'true' || statusPublish === true ? true : false;
    }

    // Handle image: uploaded file takes priority, then URL, otherwise keep existing
    if (req.file) {
      data.gambar = '/uploads/berita/' + req.file.filename;

      // Delete old image file if it was a local upload
      const existing = await prisma.berita.findUnique({ where: { id } });
      if (existing && existing.gambar && existing.gambar.startsWith('/uploads/')) {
        const oldPath = path.join(__dirname, '../..', existing.gambar);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }
    } else if (gambar !== undefined) {
      data.gambar = gambar || null;
    }

    const updatedBerita = await prisma.berita.update({
      where: { id },
      data
    });
    res.json(updatedBerita);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE berita
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    // Delete associated image file
    const berita = await prisma.berita.findUnique({ where: { id } });
    if (berita && berita.gambar && berita.gambar.startsWith('/uploads/')) {
      const filePath = path.join(__dirname, '../..', berita.gambar);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await prisma.berita.delete({ where: { id } });
    res.json({ message: 'Berita deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
