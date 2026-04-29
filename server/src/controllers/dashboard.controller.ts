import { Response } from 'express';
import User from '../models/User';
import Organization from '../models/Organization';
import Event from '../models/Event';
import Membership from '../models/Membership';
import Document from '../models/Document';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';

export const getDashboardStats = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const [users, organizations, events, pendingMemberships, pendingDocuments] = await Promise.all([
    User.countDocuments(),
    Organization.countDocuments({ status: 'active' }),
    Event.countDocuments(),
    Membership.countDocuments({ status: 'pending' }),
    Document.countDocuments({ status: 'pending' })
  ]);

  res.json({ users, organizations, events, pendingMemberships, pendingDocuments });
});