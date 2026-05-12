import * as productService from '../../Services/product.service.js';
import { successResponse, errorResponse } from '../../Utils/response.js';
import fs from 'fs';
import path from 'path';

const deleteFile = (filePath) => {
    if (filePath) {
        // Remove leading slash if it exists for path.join
        const sanitizedPath = filePath.startsWith('/') ? filePath.substring(1) : filePath;
        const fullPath = path.join(process.cwd(), sanitizedPath);
        if (fs.existsSync(fullPath)) {
            fs.unlinkSync(fullPath);
        }
    }
};

export const createProduct = async (req, res, next) => {
    try {
        const productData = { ...req.body };
        if (req.file) {
            productData.image = `/public/uploads/products/${req.file.filename}`;
        }
        const product = await productService.createProduct(productData);
        return successResponse(res, product, 'Product created successfully', 201);
    } catch (error) {
        next(error);
    }
};

export const getAllProducts = async (req, res, next) => {
    try {
        const products = await productService.getAllProducts();
        return successResponse(res, products, 'Products retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const getProductById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = await productService.getProductById(id);
        if (!product) {
            return errorResponse(res, 'Product not found', 404);
        }
        return successResponse(res, product, 'Product retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const productData = { ...req.body };
        
        const existingProduct = await productService.getProductById(id);
        if (!existingProduct) {
            return errorResponse(res, 'Product not found', 404);
        }

        if (req.file) {
            if (existingProduct.image) {
                deleteFile(existingProduct.image);
            }
            productData.image = `/public/uploads/products/${req.file.filename}`;
        }

        const product = await productService.updateProduct(id, productData);
        return successResponse(res, product, 'Product updated successfully');
    } catch (error) {
        next(error);
    }
};

export const deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = await productService.getProductById(id);
        if (product && product.image) {
            deleteFile(product.image);
        }
        await productService.deleteProduct(id);
        return successResponse(res, null, 'Product deleted successfully');
    } catch (error) {
        next(error);
    }
};
