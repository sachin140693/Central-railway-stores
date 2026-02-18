const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.use(authMiddleware);

// GET all org details
router.get('/', async (req, res) => {
  try {
    const details = await prisma.orgDetail.findMany();
    const result = {};
    details.forEach((d) => {
      result[d.key] = d.value;
    });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// PUT update or create org detail by key
router.put('/:key', async (req, res) => {
  const { key } = req.params;
  const { value } = req.body;

  if (!value) return res.status(400).json({ error: 'Value is required.' });

  try {
    const detail = await prisma.orgDetail.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
    res.json(detail);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
});

module.exports = router;
