import express from 'express';
const router = express.Router();
import { registerUser, loginUser, getUserProfile } from '../controller/user.controller.js';
import protect from '../middleware/auth.middleware.js';

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getUserProfile); 

export default router;