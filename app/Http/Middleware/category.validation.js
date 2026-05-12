import Joi from 'joi';

export const createCategorySchema = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().optional().allow(null, ''),
    status: Joi.boolean().optional()
});

export const updateCategorySchema = Joi.object({
    name: Joi.string().optional(),
    description: Joi.string().optional().allow(null, ''),
    status: Joi.boolean().optional()
});

export const validateCategory = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }
    next();
};
