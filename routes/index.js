import express from 'express';
import * as authController from '../app/Http/Controllers/auth.controller.js';
import * as userController from '../app/Http/Controllers/user.controller.js';
import * as productController from "../app/Http/Controllers/product.controller.js";
import * as categoryController from "../app/Http/Controllers/category.controller.js";

import { authenticate } from '../app/Http/Middleware/auth.middleware.js';
import * as userMiddleware from '../app/Http/Middleware/user.middleware.js';
import { uploadProductImage } from "../app/Http/Middleware/upload.middleware.js";
import {
  validateCategory,
  createCategorySchema,
  updateCategorySchema,
} from "../app/Http/Middleware/category.validation.js";
import {
  validateProduct,
  createProductSchema,
  updateProductSchema,
} from "../app/Http/Middleware/product.validation.js";

const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        message: 'Welcome to ExpressJS API'
    });
});

// Auth Routes
const authRouter = express.Router();
authRouter.post('/login', authController.login);
authRouter.post('/register', userMiddleware.validateCreateUser, userController.createUser);
router.use('/auth', authRouter);

// User Routes
const userRouter = express.Router();
userRouter.get("/", userController.getAllUsers);
userRouter.get("/:id", userController.getUserById);
userRouter.post("/", userMiddleware.validateCreateUser, userController.createUser);
userRouter.put("/:id", userMiddleware.validateUpdateUser, userController.updateUser);
userRouter.delete("/:id", userController.deleteUser);
router.use('/users', authenticate, userRouter);

// Product Routes
const productRouter = express.Router();
productRouter.get("/", productController.getAllProducts);
productRouter.get("/:id", productController.getProductById);
productRouter.post("/", uploadProductImage, validateProduct(createProductSchema), productController.createProduct);
productRouter.put("/:id", uploadProductImage, validateProduct(updateProductSchema), productController.updateProduct);
productRouter.delete("/:id", productController.deleteProduct);
router.use('/products', authenticate, productRouter);

// Category Routes
const categoryRouter = express.Router();
categoryRouter.get("/", categoryController.getAllCategories);
categoryRouter.get("/:id", categoryController.getCategoryById);
categoryRouter.post("/", validateCategory(createCategorySchema), categoryController.createCategory);
categoryRouter.put("/:id", validateCategory(updateCategorySchema), categoryController.updateCategory);
categoryRouter.delete("/:id", categoryController.deleteCategory);
router.use('/categories', authenticate, categoryRouter);

export default router;
