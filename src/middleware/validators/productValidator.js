const { body } = require('express-validator');

const productValidator = [
    body('name')
        .notEmpty()
        .withMessage('Name is required'),

    body('price')
        .notEmpty().withMessage('Price is required')
        .toFloat()
        .isFloat({ min: 0.01 }).withMessage('Price must be greater than 0'),

    body('category')
        .notEmpty().withMessage('Category is required')
        .isIn(['electronics', 'clothes', 'furniture', 'food', 'other'])
        .withMessage('Invalid category'),

    body('stock')
        .notEmpty().withMessage('Stock is required')
        .toInt()
        .isInt({ min: 0 }).withMessage('Stock cannot be negative'),
];

module.exports = productValidator;