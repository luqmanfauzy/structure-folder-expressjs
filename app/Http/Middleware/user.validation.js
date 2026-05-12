import Joi from 'joi';

export const createUserSchema = Joi.object({
    fullname: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

export const updateUserSchema = Joi.object({
    fullname: Joi.string(),
    email: Joi.string().email(),
    password: Joi.string().min(6)
});