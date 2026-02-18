const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

const PAGE_SIZE = 20;

function buildWhere(type, query) {
  const where = { type };

  if (query.subject) {
    where.subjectCategory = { contains: query.subject, mode: 'insensitive' };
  }

  if (query.from || query.to) {
    where.dateIssued = {};
    if (query.from) where.dateIssued.gte = new Date(query.from);
    if (query.to) where.dateIssued.lte = new Date(query.to);
  }

  if (query.search) {
    where.OR = [
      { title: { contains: query.search, mode: 'insensitive' } },
      { referenceNumber: { contains: query.search, mode: 'insensitive' } },
      { issuingAuthority: { contains: query.search, mode: 'insensitive' } },
    ];
  }

  return where;
}

async function listDocuments(req, res, type) {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const where = buildWhere(type, req.query);

    const [total, documents] = await Promise.all([
      prisma.document.count({ where }),
      prisma.document.findMany({
        where,
        orderBy: { dateIssued: 'desc' },
        skip: (page - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
      }),
    ]);

    res.json({
      data: documents,
      pagination: {
        page,
        pageSize: PAGE_SIZE,
        total,
        totalPages: Math.ceil(total / PAGE_SIZE),
      },
    });
  } catch (error) {
    console.error(`Error fetching ${type}:`, error);
    res.status(500).json({ error: 'Internal server error.' });
  }
}

router.get('/circulars', (req, res) => listDocuments(req, res, 'circular'));
router.get('/stores-instructions', (req, res) => listDocuments(req, res, 'stores_instruction'));
router.get('/rb-instructions', (req, res) => listDocuments(req, res, 'rb_instruction'));
router.get('/jpos', (req, res) => listDocuments(req, res, 'jpo'));
router.get('/achievements', (req, res) => listDocuments(req, res, 'achievement'));
router.get('/transfer-orders', (req, res) => listDocuments(req, res, 'transfer_order'));
router.get('/work-distribution', (req, res) => listDocuments(req, res, 'work_distribution'));
router.get('/meeting-minutes', (req, res) => listDocuments(req, res, 'meeting_minutes'));
router.get('/inspections', (req, res) => listDocuments(req, res, 'inspection'));

// Latest documents for home page (most recently created across all types)
router.get('/latest', async (req, res) => {
  try {
    const documents = await prisma.document.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
    });
    res.json(documents);
  } catch (error) {
    console.error('Error fetching latest:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

module.exports = router;
