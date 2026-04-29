import { Request, Response } from 'express';
import Event from '../models/Event';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';

export const getEvents = asyncHandler(async (req: Request, res: Response) => {
  const search = String(req.query.search || '');
  const query = search ? { title: { $regex: search, $options: 'i' } } : {};
  const events = await Event.find(query).populate('organization', 'name acronym').sort({ date: 1 });
  res.json(events);
});

export const createEvent = asyncHandler(async (req: Request, res: Response) => {
  const image = req.file ? `/uploads/${req.file.filename}` : undefined;
  const event = await Event.create({ ...req.body, image });
  res.status(201).json(event);
});

export const joinEvent = asyncHandler(async (req: AuthRequest, res: Response) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found.' });

  const userId = req.user?.id;
  if (userId && !event.attendees.some((id) => id.toString() === userId)) {
    event.attendees.push(userId as any);
    await event.save();
  }

  res.json(event);
});

export const deleteEvent = asyncHandler(async (req: Request, res: Response) => {
  const event = await Event.findByIdAndDelete(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found.' });
  res.json({ message: 'Event deleted.' });
});