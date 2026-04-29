import { Response } from 'express';
import Announcement from '../models/Announcement';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';

export const getAnnouncements = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const announcements = await Announcement.find()
    .populate('organization', 'name acronym')
    .populate('author', 'name role')
    .sort({ createdAt: -1 });

  res.json(announcements);
});

export const createAnnouncement = asyncHandler(async (req: AuthRequest, res: Response) => {
  const body = req.body as any;

  const announcement = await Announcement.create({
    title: body.title,
    content: body.content,
    organization: body.organization,
    author: req.user?.id
  });

  res.status(201).json(announcement);
});