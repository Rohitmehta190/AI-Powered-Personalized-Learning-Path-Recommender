import { Router } from 'express';
import { generateLearningPath, getLearningPath, updateItemStatus } from '../controllers/learningPath.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, getLearningPath);
router.post('/generate', authenticate, generateLearningPath);
router.put('/items/:id/status', authenticate, updateItemStatus);

export default router;
