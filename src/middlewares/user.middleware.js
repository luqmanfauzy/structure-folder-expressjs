import { createUserSchema, updateUserSchema } from './user.validation.js';

export const validateCreateUser = (req, res, next) => {

    const { error } = createUserSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    next();
};

export const validateUpdateUser = (req, res, next) => {

    const { error } =
        updateUserSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    next();
};