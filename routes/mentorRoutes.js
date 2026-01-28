import express from 'express';
import {  createMentor, getAllMentors } from '../controllers/mentorController.js';

const router = express.Router();

router.post('/create', createMentor);
router.get('/mentors', getAllMentors);

export default router;