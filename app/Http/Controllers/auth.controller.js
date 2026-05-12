import * as userModel from '../../Models/user.model.js';
import { comparePassword } from '../../Utils/hash.util.js';
import { signToken } from '../../Utils/jwt.util.js';
import { successResponse, errorResponse } from '../../Utils/response.js';

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findUserByEmail(email);
        if (!user) {
            return errorResponse(res, 'Invalid credentials', 401);
        }

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) {
            return errorResponse(res, 'Invalid credentials', 401);
        }

        const token = signToken({ id: user.id, email: user.email });

        return successResponse(res, { token }, 'Login successful');

    } catch (error) {
        next(error);
    }
};
