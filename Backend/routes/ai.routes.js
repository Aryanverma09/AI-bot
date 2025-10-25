import express from 'express';
import { controle } from '../controller/ai.controller.js';

const router = express.Router();

// FIX: Removed curly braces around controle
router.post('/generate', controle);

export default router;
