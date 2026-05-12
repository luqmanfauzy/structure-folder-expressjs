import * as userService from '../../Services/user.service.js';
import { successResponse } from '../../Utils/response.js';

export const createUser = async (req, res, next) => {
    try {
        const user = await userService.createUser(req.body);
        return successResponse(res, user, 'User created successfully', 201);
    } catch (error) {
        next(error);
    }
};

export const getAllUsers = async (req, res, next) => {
    try {
        const users = await userService.getAllUsers();
        return successResponse(res, users, 'Users retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await userService.getUserById(Number(id));
        return successResponse(res, user, 'User retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await userService.updateUser(Number(id), req.body);
        return successResponse(res, user, 'User updated successfully');
    } catch (error) {
        next(error);
    }
};

export const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        await userService.deleteUser(Number(id));
        return successResponse(res, null, 'User deleted successfully');
    } catch (error) {
        next(error);
    }
};