import express from 'express';
import * as authController from '../controllers/auth.controller.js';
import * as userController from '../controllers/user.controller.js';
import * as userMiddleware from '../middlewares/user.middleware.js';

const router = express.Router();

router.post('/login', authController.login);
router.post('/register', userMiddleware.validateCreateUser, userController.createUser);

export default router;
