const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const verifyToken = require('../middleware/authMiddleware');

// GET all settings as key-value object
router.get('/', async (req, res) => {
  try {
    const settings = await prisma.pengaturan.findMany();
    const result = {};
    for (const s of settings) {
      try {
        result[s.key] = JSON.parse(s.value);
      } catch {
        result[s.key] = s.value;
      }
    }
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT batch upsert settings
// Accepts a flat JSON object: { key1: value1, key2: value2, ... }
router.put('/', verifyToken, async (req, res) => {
  try {
    const data = req.body;

    const upserts = Object.entries(data).map(([key, value]) => {
      const valueStr = typeof value === 'string' ? value : JSON.stringify(value);
      return prisma.pengaturan.upsert({
        where: { key },
        update: { value: valueStr },
        create: { key, value: valueStr }
      });
    });

    await Promise.all(upserts);

    // Return updated settings
    const settings = await prisma.pengaturan.findMany();
    const result = {};
    for (const s of settings) {
      try {
        result[s.key] = JSON.parse(s.value);
      } catch {
        result[s.key] = s.value;
      }
    }
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
