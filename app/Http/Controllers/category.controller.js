import * as categoryService from '../../Services/category.service.js';
import { successResponse, errorResponse } from '../../Utils/response.js';

export const createCategory = async (req, res, next) => {
    try {
        const category = await categoryService.createCategory(req.body);
        return successResponse(res, category, 'Category created successfully', 201);
    } catch (error) {
        next(error);
    }
};

export const getAllCategories = async (req, res, next) => {
    try {
        const categories = await categoryService.getAllCategories();
        return successResponse(res, categories, 'Categories retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const getCategoryById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const category = await categoryService.getCategoryById(id);
        if (!category) {
            return errorResponse(res, 'Category not found', 404);
        }
        return successResponse(res, category, 'Category retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const updateCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const existingCategory = await categoryService.getCategoryById(id);
        if (!existingCategory) {
            return errorResponse(res, 'Category not found', 404);
        }

        const category = await categoryService.updateCategory(id, req.body);
        return successResponse(res, category, 'Category updated successfully');
    } catch (error) {
        next(error);
    }
};

export const deleteCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const category = await categoryService.getCategoryById(id);
        if (!category) {
            return errorResponse(res, 'Category not found', 404);
        }

        await categoryService.deleteCategory(id);
        return successResponse(res, null, 'Category deleted successfully');
    } catch (error) {
        next(error);
    }
};
