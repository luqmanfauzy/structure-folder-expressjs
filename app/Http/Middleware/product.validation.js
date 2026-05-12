import Joi from 'joi';

export const createProductSchema = Joi.object({
    barcode: Joi.string().required(),
    name: Joi.string().required(),
    category_id: Joi.string().optional().allow(null, ''),
    price: Joi.number().required(),
    cost_price: Joi.number().optional(),
    stock: Joi.number().optional(),
    image: Joi.string().optional().allow(null, ''),
    description: Joi.string().optional().allow(null, ''),
    status: Joi.boolean().optional()
});

export const updateProductSchema = Joi.object({
    barcode: Joi.string().optional(),
    name: Joi.string().optional(),
    category_id: Joi.string().optional().allow(null, ''),
    price: Joi.number().optional(),
    cost_price: Joi.number().optional(),
    stock: Joi.number().optional(),
    image: Joi.string().optional().allow(null, ''),
    description: Joi.string().optional().allow(null, ''),
    status: Joi.boolean().optional()
});

export const validateProduct = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {r
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }
    next();
};
