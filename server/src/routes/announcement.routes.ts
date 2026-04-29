import { Router } from 'express';
import { createAnnouncement, getAnnouncements } from '../controllers/announcement.controller';
import { protect } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';

const router = Router();

router.get('/', protect as any, getAnnouncements as any);
router.post('/', protect as any, authorize('admin', 'officer') as any, createAnnouncement as any);

export default router;