import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import User from '../models/User';
import { asyncHandler } from '../utils/asyncHandler';
import { generateToken } from '../utils/generateToken';
import { AuthRequest } from '../middleware/auth.middleware';

export const register = asyncHandler(async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, password, course, yearLevel } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) return res.status(409).json({ message: 'Email already registered.' });

  const user = await User.create({ name, email, password, course, yearLevel, role: 'student' });

  res.status(201).json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token: generateToken(user.id, user.role)
  });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  res.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token: generateToken(user.id, user.role)
  });
});

export const me = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.user?.id).select('-password');
  res.json(user);
});