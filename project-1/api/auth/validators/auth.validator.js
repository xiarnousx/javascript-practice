import { body, param } from "express-validator";

export const registerValidator = [
    body('name')
        .trim()
        .notEmpty().withMessage('Please add a name')
        .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),

    body('email')
        .trim()
        .notEmpty().withMessage('Please add an email')
        .isEmail().withMessage('Please add a valid email')
        .normalizeEmail(),

    body('password')
        .notEmpty().withMessage('Please add a password')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

export const loginValidator = [
    body('email')
        .trim()
        .notEmpty().withMessage('Provide your email')
        .isEmail().withMessage('Please use a valid email')
        .normalizeEmail(),
    
    body('password')
        .notEmpty().withMessage('Please provide your password')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

export const forgotPasswordValidator = [
    body('email')
        .trim()
        .notEmpty().withMessage('Provide your email')
        .isEmail().withMessage('Please use a valid email')
        .normalizeEmail(),
];

export const resetPasswordValidator = [
    param('reset')
        .notEmpty().withMessage('Reset Token Required'),
    body('password')
        .notEmpty().withMessage('Please add a password')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];
