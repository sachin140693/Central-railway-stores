const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.use(authMiddleware);

// GET all officers
router.get('/', async (req, res) => {
  try {
    const officers = await prisma.officer.findMany({ orderBy: { displayOrder: 'asc' } });
    res.json(officers);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// POST create officer
router.post('/', async (req, res) => {
  const { name, designation, department, phone, email, officeLocation, displayOrder } = req.body;

  if (!name || !designation) {
    return res.status(400).json({ error: 'Name and designation are required.' });
  }

  try {
    const officer = await prisma.officer.create({
      data: {
        name,
        designation,
        department: department || null,
        phone: phone || null,
        email: email || null,
        officeLocation: officeLocation || null,
        displayOrder: displayOrder !== undefined ? parseInt(displayOrder) : 0,
      },
    });
    res.status(201).json(officer);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// PUT update officer
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, designation, department, phone, email, officeLocation, displayOrder } = req.body;

  try {
    const officer = await prisma.officer.update({
      where: { id: parseInt(id) },
      data: {
        name,
        designation,
        department: department || null,
        phone: phone || null,
        email: email || null,
        officeLocation: officeLocation || null,
        displayOrder: displayOrder !== undefined ? parseInt(displayOrder) : undefined,
      },
    });
    res.json(officer);
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ error: 'Officer not found.' });
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// DELETE officer
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.officer.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'Officer deleted successfully.' });
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ error: 'Officer not found.' });
    res.status(500).json({ error: 'Internal server error.' });
  }
});

module.exports = router;
