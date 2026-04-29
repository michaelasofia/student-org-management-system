import { Router } from 'express';
import { getDocuments, myDocuments, updateDocumentStatus, uploadDocument } from '../controllers/document.controller';
import { protect } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { upload } from '../middleware/upload.middleware';

const router = Router();

router.post('/', protect as any, authorize('student') as any, upload.single('file'), uploadDocument as any);
router.get('/my', protect as any, authorize('student') as any, myDocuments as any);
router.get('/', protect as any, authorize('admin', 'officer') as any, getDocuments as any);
router.patch('/:id/status', protect as any, authorize('admin', 'officer') as any, updateDocumentStatus as any);

export default router;