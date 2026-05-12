import prisma from '../../config/database.js';

export const createProduct = async (data) => {
    const { category_id, ...productData } = data;
    return await prisma.product.create({
        data: {
            ...productData,
            category_id: category_id ? BigInt(category_id) : null
        }
    });
};

export const getAllProducts = async () => {
    return await prisma.product.findMany({
        orderBy: {
            created_at: 'desc'
        }
    });
};

export const getProductById = async (id) => {
    return await prisma.product.findUnique({
        where: { id: BigInt(id) }
    });
};

export const updateProduct = async (id, data) => {
    const { category_id, ...productData } = data;
    const updateData = { ...productData };
    
    if (category_id !== undefined) {
        updateData.category_id = category_id ? BigInt(category_id) : null;
    }

    return await prisma.product.update({
        where: { id: BigInt(id) },
        data: updateData
    });
};

export const deleteProduct = async (id) => {
    return await prisma.product.delete({
        where: { id: BigInt(id) }
    });
};
