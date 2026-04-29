import { Router } from 'express';
import { createEvent, deleteEvent, getEvents, joinEvent } from '../controllers/event.controller';
import { protect } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { upload } from '../middleware/upload.middleware';

const router = Router();

router.get('/', getEvents);
router.post('/', protect as any, authorize('admin', 'officer') as any, upload.single('image'), createEvent as any);
router.post('/:id/join', protect as any, authorize('student') as any, joinEvent as any);
router.delete('/:id', protect as any, authorize('admin', 'officer') as any, deleteEvent as any);

export default router;