import { body } from "express-validator";

export const checkRequestId = [
    body('id')
        .notEmpty().withMessage('User Id Required')
        .isMongoId().withMessage('Invalid User Id'),
];

export const ownDetailsValidator = [
    body('name')
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),

    body('email')
        .optional()
        .trim()
        .isEmail().withMessage('Please add a valid email')
        .normalizeEmail(),

    body('password')
        .optional()
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

export const updateRoleValidator = [
    
    ...checkRequestId,
    
    body('role')
        .trim()
        .notEmpty().withMessage('Role required')
        .isIn(['user', 'admin']).withMessage('Role can be of user or admin')
]