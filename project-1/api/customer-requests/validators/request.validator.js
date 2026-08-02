import { body, param } from "express-validator";

export const checkRequestId = [
    param('id').isMongoId().withMessage('Invalid Id'),
];

export const createRequestValidator = [
    body('title')
        .trim()
        .notEmpty().withMessage('Please add request title')
        .isLength({ min: 10, max: 100 }).withMessage('Title must be between 10 and 100 characters'),

    body('description')
        .trim()
        .notEmpty().withMessage('Please add request description')
        .isLength({ min: 10, max: 255 }).withMessage('Description must be between 10 and 255 characters'),

    body('status')
        .optional()
        .isIn(['new', 'in-progress', 'done']).withMessage('Status must be one of: new, in-progress, done'),
];

export const updateRequestValidator = [
    ...checkRequestId,

    body('title')
        .optional()
        .trim()
        .isLength({ min: 10, max: 100 }).withMessage('Title must be between 10 and 100 characters'),

    body('description')
        .optional()
        .trim()
        .isLength({ min: 10, max: 255 }).withMessage('Description must be between 10 and 255 characters'),

    body('status')
        .optional()
        .escape()
        .isIn(['new', 'in-progress', 'done']).withMessage('Status must be one of: new, in-progress, done'),
];
