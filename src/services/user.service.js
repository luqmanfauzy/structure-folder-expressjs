import { hashPassword } from '../utils/hash.util.js';
import * as userModel from '../models/user.model.js';

export const createUser = async (data) => {

    const existingUser = await userModel.findUserByEmail(data.email);

    if (existingUser) {
        throw new Error('Email already exists');
    }

    const hashedPassword = await hashPassword(data.password, 10);

    return userModel.createUser({
        ...data,
        password: hashedPassword
    });
};

export const getAllUsers = async () => {
    return userModel.getAllUsers();
};

export const getUserById = async (id) => {
    const user = await userModel.findUserById(id);
    if (!user) {
        throw new Error('User not found');
    }
    return user;
};

export const updateUser = async (id, data) => {
    const user = await userModel.findUserById(id);
    if (!user) {
        throw new Error('User not found');
    }

    if (data.email) {
        const existingUser = await userModel.findUserByEmail(data.email);
        if (existingUser && existingUser.id !== id) {
            throw new Error('Email already exists');
        }
    }

    if (data.password) {
        data.password = await hashPassword(data.password, 10);
    }

    return userModel.updateUser(id, data);
};

export const deleteUser = async (id) => {
    const user = await userModel.findUserById(id);
    if (!user) {
        throw new Error('User not found');
    }
    return userModel.deleteUser(id);
};