import { validationResult } from "express-validator";
import { ErrorUtils } from "../utils/error.utils.js";

export const validateHandler = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        const message = errors.array().map((err) => err.msg);
        return next(new ErrorUtils(message, 422));
    }

    return next();
};
