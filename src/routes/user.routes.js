import express from 'express';
import * as userController from '../controllers/user.controller.js';
import * as userMiddleware from '../middlewares/user.middleware.js';


const router = express.Router();

router.get(
    '/',
    userController.getAllUsers
);

router.get(
    '/:id',
    userController.getUserById
);

router.post(
    '/',
    userMiddleware.validateCreateUser,
    userController.createUser
);

router.put(
    '/:id',
    userMiddleware.validateUpdateUser,
    userController.updateUser
);

router.delete(
    '/:id',
    userController.deleteUser
);

export default router;