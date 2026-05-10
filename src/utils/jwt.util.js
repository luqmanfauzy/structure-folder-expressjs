import jwt from 'jsonwebtoken';
import 'dotenv/config';

const secret = process.env.JWT_SECRET || 'secret';

export const signToken = (payload) => {
    return jwt.sign(payload, secret, {
        expiresIn: '1d'
    });
};

export const verifyToken = (token) => {
    try {
        return jwt.verify(token, secret);
    } catch (error) {
        return null;
    }
};
