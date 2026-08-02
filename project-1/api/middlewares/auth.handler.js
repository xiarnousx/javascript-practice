import jwt from "jsonwebtoken";
import { asyncHandler } from "./async.handler.js";
import { ErrorUtils } from "../utils/error.utils.js";
import UserModel from "../users/models/user.model.js";

export const authHandler = asyncHandler(async (req, res, next) => {
    const authorization = req.headers.authorization;
    let token;

    if ( authorization && authorization.startsWith('Bearer')) {
        // Set token from Bearer token in header
        token = authorization.split(' ')[1];
    } else if (req.cookies.token) {
       token = req.cookies.token;
    }

    if (!token) {
        return next(new ErrorUtils('Not authorized', 401));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.me = await UserModel.findById(decoded.id);

        if (!req.me || (req.me.role !== 'admin' && !req.me.isActive)) {
            return next(new ErrorUtils('Not authorized', 401));
        }
        
        next();
    } catch (err) {
        // jwt.verify throw error on failure
        return next(new ErrorUtils('Not authorized', 401));
    }
});
