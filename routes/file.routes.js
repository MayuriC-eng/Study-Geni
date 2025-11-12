import express from 'express';
const router = express.Router();
import { uploadFile, getAllFiles, getFileDetails } from '../controller/file.controller.js';
import { getSummary, getQuiz } from '../controller/ai.controller.js'; 
import protect from '../middleware/auth.middleware.js';
import authorize from '../middleware/role.middleware.js';
import upload from '../middleware/multer.middleware.js'; 


router.post('/', 
    protect, 
    authorize(['teacher']), 
    upload.single('material'),
    uploadFile); 

router.get('/', protect, getAllFiles); 
router.get('/:id', protect, getFileDetails); 


router.get('/:id/summary', 
    protect, 
    authorize(['student']), 
    getSummary); 

router.get('/:id/quiz', 
    protect, 
    authorize(['student']), 
    getQuiz); 

export default router;