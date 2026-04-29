import { Router } from 'express';
import {
  createOrganization,
  deleteOrganization,
  getOrganization,
  getOrganizations,
  updateOrganization
} from '../controllers/organization.controller';
import { protect } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';

const router = Router();

router.get('/', getOrganizations);
router.get('/:id', getOrganization);
router.post('/', protect as any, authorize('admin') as any, createOrganization as any);
router.put('/:id', protect as any, authorize('admin') as any, updateOrganization as any);
router.delete('/:id', protect as any, authorize('admin') as any, deleteOrganization as any);

export default router;