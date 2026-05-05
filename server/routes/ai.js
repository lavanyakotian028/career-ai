import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import {
  analyzeResume,
  getCareerSuggestions,
  generateInterviewQuestions,
} from '../controllers/aiController.js';

const router = Router();

router.post('/resume',    protect, analyzeResume);
router.post('/careers',   protect, getCareerSuggestions);
router.post('/interview', protect, generateInterviewQuestions);

export default router;
