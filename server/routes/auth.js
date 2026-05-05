import { Router } from 'express';
import { signup, login, getMe, changePassword } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/signup',          signup);
router.post('/login',           login);
router.get('/me',               protect, getMe);
router.put('/change-password',  protect, changePassword);  // ← new

export default router;