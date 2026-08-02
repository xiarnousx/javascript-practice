import { asyncHandler } from "./async.handler.js";
import { ErrorUtils } from "../utils/error.utils.js";

export const adminHandler = (roleToCheck = 'admin') => asyncHandler(async (req, res, next) => {
    if (!req.me) {
        return next(new ErrorUtils('Not authorized', 401))
    }

    if (req.me.role !== roleToCheck) {
        return next(new ErrorUtils('Forbidden access', 403))
    }

    next();
});
