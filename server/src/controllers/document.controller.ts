import { Response } from 'express';
import Document from '../models/Document';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';

export const uploadDocument = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.file) return res.status(400).json({ message: 'File is required.' });

  const document = await Document.create({
    user: req.user?.id,
    organization: req.body.organization,
    title: req.body.title,
    fileUrl: `/uploads/${req.file.filename}`,
    fileType: req.file.mimetype
  });

  res.status(201).json(document);
});

export const getDocuments = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const documents = await Document.find()
    .populate('user', 'name email')
    .populate('organization', 'name acronym')
    .sort({ createdAt: -1 });

  res.json(documents);
});

export const myDocuments = asyncHandler(async (req: AuthRequest, res: Response) => {
  const documents = await Document.find({ user: req.user?.id })
    .populate('organization', 'name acronym')
    .sort({ createdAt: -1 });

  res.json(documents);
});

export const updateDocumentStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
  const document = await Document.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, remarks: req.body.remarks },
    { new: true }
  );

  if (!document) return res.status(404).json({ message: 'Document not found.' });
  res.json(document);
});