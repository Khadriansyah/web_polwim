const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const verifyToken = require('../middleware/authMiddleware');

// GET all static pages
router.get('/', async (req, res) => {
  try {
    const pages = await prisma.halamanStatis.findMany();
    // Convert to key-value object by slug
    const result = {};
    for (const page of pages) {
      try {
        result[page.slug] = JSON.parse(page.konten);
      } catch {
        result[page.slug] = page.konten;
      }
    }
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET single static page by slug
router.get('/:slug', async (req, res) => {
  try {
    const page = await prisma.halamanStatis.findUnique({
      where: { slug: req.params.slug }
    });
    if (!page) return res.status(404).json({ error: 'Page not found' });
    
    let konten;
    try {
      konten = JSON.parse(page.konten);
    } catch {
      konten = page.konten;
    }
    res.json({ ...page, konten });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT upsert static page by slug
router.put('/:slug', verifyToken, async (req, res) => {
  try {
    const slug = req.params.slug;
    const { judul, konten } = req.body;

    // Store konten as JSON string if it's an object/array
    const kontenStr = typeof konten === 'string' ? konten : JSON.stringify(konten);

    const page = await prisma.halamanStatis.upsert({
      where: { slug },
      update: {
        judul: judul || slug,
        konten: kontenStr
      },
      create: {
        slug,
        judul: judul || slug,
        konten: kontenStr
      }
    });

    let parsedKonten;
    try {
      parsedKonten = JSON.parse(page.konten);
    } catch {
      parsedKonten = page.konten;
    }
    res.json({ ...page, konten: parsedKonten });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
