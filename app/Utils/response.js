export const successResponse = (res, data, message = 'Success', status = 200) => {
    return res.status(status).json({
        success: true,
        message,
        data: serialize(data)
    });
};

export const errorResponse = (res, message = 'Internal Server Error', status = 500) => {
    return res.status(status).json({
        success: false,
        message
    });
};

const serialize = (obj) => {
    return JSON.parse(JSON.stringify(obj, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
    ));
};
