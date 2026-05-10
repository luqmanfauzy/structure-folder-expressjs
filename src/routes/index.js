import express from 'express';
import userRoutes from './user.routes.js';
import authRoutes from './auth.routes.js';

import { authenticate } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        message: 'Welcome to ExpressJS API'
    });
});

router.use('/auth', authRoutes);
router.use('/users', authenticate, userRoutes);

export default router;