import { Request, Response } from 'express';
import Organization from '../models/Organization';
import { asyncHandler } from '../utils/asyncHandler';

export const getOrganizations = asyncHandler(async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 8;
  const search = String(req.query.search || '');
  const category = String(req.query.category || '');

  const query: Record<string, unknown> = {
    status: 'active',
    ...(search && { name: { $regex: search, $options: 'i' } }),
    ...(category && { category })
  };

  const total = await Organization.countDocuments(query);
  const organizations = await Organization.find(query)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });

  res.json({ data: organizations, page, pages: Math.ceil(total / limit), total });
});

export const getOrganization = asyncHandler(async (req: Request, res: Response) => {
  const organization = await Organization.findById(req.params.id);
  if (!organization) return res.status(404).json({ message: 'Organization not found.' });
  res.json(organization);
});

export const createOrganization = asyncHandler(async (req: Request, res: Response) => {
  const organization = await Organization.create(req.body);
  res.status(201).json(organization);
});

export const updateOrganization = asyncHandler(async (req: Request, res: Response) => {
  const organization = await Organization.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!organization) return res.status(404).json({ message: 'Organization not found.' });
  res.json(organization);
});

export const deleteOrganization = asyncHandler(async (req: Request, res: Response) => {
  const organization = await Organization.findByIdAndUpdate(req.params.id, { status: 'inactive' }, { new: true });
  if (!organization) return res.status(404).json({ message: 'Organization not found.' });
  res.json({ message: 'Organization archived.' });
});