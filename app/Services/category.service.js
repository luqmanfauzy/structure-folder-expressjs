import prisma from '../../config/database.js';

export const createCategory = async (data) => {
    return await prisma.category.create({
        data
    });
};

export const getAllCategories = async () => {
    return await prisma.category.findMany({
        orderBy: {
            created_at: 'desc'
        }
    });
};

export const getCategoryById = async (id) => {
    return await prisma.category.findUnique({
        where: { id: BigInt(id) }
    });
};

export const updateCategory = async (id, data) => {
    return await prisma.category.update({
        where: { id: BigInt(id) },
        data
    });
};

export const deleteCategory = async (id) => {
    return await prisma.category.delete({
        where: { id: BigInt(id) }
    });
};
