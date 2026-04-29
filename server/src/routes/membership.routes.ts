import { Router } from 'express';
import {
  applyMembership,
  getMemberships,
  myMemberships,
  updateMembershipStatus
} from '../controllers/membership.controller';
import { protect } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';

const router = Router();

router.post('/apply/:organizationId', protect as any, authorize('student') as any, applyMembership as any);
router.get('/my', protect as any, authorize('student') as any, myMemberships as any);
router.get('/', protect as any, authorize('admin', 'officer') as any, getMemberships as any);
router.patch('/:id/status', protect as any, authorize('admin', 'officer') as any, updateMembershipStatus as any);

export default router;