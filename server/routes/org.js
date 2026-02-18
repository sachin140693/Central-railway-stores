const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/org — public view of org details
router.get('/', async (req, res) => {
  try {
    const details = await prisma.orgDetail.findMany();
    const result = {};
    details.forEach((d) => {
      result[d.key] = d.value;
    });
    res.json(result);
  } catch (error) {
    console.error('Error fetching org details:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

module.exports = router;
