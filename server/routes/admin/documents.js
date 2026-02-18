const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.use(authMiddleware);

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const safeOriginal = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${timestamp}_${safeOriginal}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are allowed'), false);
  }
};

const maxSizeMB = parseInt(process.env.MAX_FILE_SIZE_MB) || 20;
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: maxSizeMB * 1024 * 1024 },
});

const VALID_TYPES = [
  'circular',
  'stores_instruction',
  'rb_instruction',
  'jpo',
  'achievement',
  'transfer_order',
  'work_distribution',
  'meeting_minutes',
  'inspection',
];

// GET all documents of a given type (admin)
router.get('/:type', async (req, res) => {
  const { type } = req.params;
  if (!VALID_TYPES.includes(type)) {
    return res.status(400).json({ error: 'Invalid document type.' });
  }

  const PAGE_SIZE = 20;
  const page = Math.max(1, parseInt(req.query.page) || 1);

  try {
    const [total, documents] = await Promise.all([
      prisma.document.count({ where: { type } }),
      prisma.document.findMany({
        where: { type },
        orderBy: { createdAt: 'desc' },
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
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// POST create new document
router.post('/:type', upload.single('file'), async (req, res) => {
  const { type } = req.params;
  if (!VALID_TYPES.includes(type)) {
    return res.status(400).json({ error: 'Invalid document type.' });
  }

  const { title, referenceNumber, subjectCategory, dateIssued, issuingAuthority, description } =
    req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required.' });
  }

  try {
    const document = await prisma.document.create({
      data: {
        type,
        title,
        referenceNumber: referenceNumber || null,
        subjectCategory: subjectCategory || null,
        dateIssued: dateIssued ? new Date(dateIssued) : null,
        issuingAuthority: issuingAuthority || null,
        description: description || null,
        filePath: req.file ? req.file.filename : null,
        originalName: req.file ? req.file.originalname : null,
      },
    });

    res.status(201).json(document);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// PUT update document
router.put('/:type/:id', upload.single('file'), async (req, res) => {
  const { id } = req.params;
  const { title, referenceNumber, subjectCategory, dateIssued, issuingAuthority, description } =
    req.body;

  try {
    const existing = await prisma.document.findUnique({ where: { id: parseInt(id) } });
    if (!existing) return res.status(404).json({ error: 'Document not found.' });

    const updateData = {
      title: title || existing.title,
      referenceNumber: referenceNumber !== undefined ? referenceNumber : existing.referenceNumber,
      subjectCategory:
        subjectCategory !== undefined ? subjectCategory : existing.subjectCategory,
      dateIssued: dateIssued ? new Date(dateIssued) : existing.dateIssued,
      issuingAuthority:
        issuingAuthority !== undefined ? issuingAuthority : existing.issuingAuthority,
      description: description !== undefined ? description : existing.description,
    };

    if (req.file) {
      if (existing.filePath) {
        const oldPath = path.join(__dirname, '../../uploads', existing.filePath);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      updateData.filePath = req.file.filename;
      updateData.originalName = req.file.originalname;
    }

    const updated = await prisma.document.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// DELETE document
router.delete('/:type/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const existing = await prisma.document.findUnique({ where: { id: parseInt(id) } });
    if (!existing) return res.status(404).json({ error: 'Document not found.' });

    if (existing.filePath) {
      const filePath = path.join(__dirname, '../../uploads', existing.filePath);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await prisma.document.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'Document deleted successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

module.exports = router;
