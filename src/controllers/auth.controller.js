import * as userModel from '../models/user.model.js';
import { comparePassword } from '../utils/hash.util.js';
import { signToken } from '../utils/jwt.util.js';

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findUserByEmail(email);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        const token = signToken({ id: user.id, email: user.email });

        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                token
            }
        });

    } catch (error) {
        next(error);
    }
};
