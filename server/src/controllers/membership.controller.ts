import { Response } from 'express';
import Membership from '../models/Membership';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';

export const applyMembership = asyncHandler(async (req: AuthRequest, res: Response) => {
  const membership = await Membership.create({
    user: req.user?.id,
    organization: req.params.organizationId,
    message: req.body.message
  });

  res.status(201).json(membership);
});

export const getMemberships = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const memberships = await Membership.find()
    .populate('user', 'name email course yearLevel')
    .populate('organization', 'name acronym')
    .sort({ createdAt: -1 });

  res.json(memberships);
});

export const myMemberships = asyncHandler(async (req: AuthRequest, res: Response) => {
  const memberships = await Membership.find({ user: req.user?.id })
    .populate('organization', 'name acronym category')
    .sort({ createdAt: -1 });

  res.json(memberships);
});

export const updateMembershipStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { status } = req.body;

  if (!['approved', 'rejected'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status.' });
  }

  const membership = await Membership.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!membership) return res.status(404).json({ message: 'Membership not found.' });

  res.json(membership);
});