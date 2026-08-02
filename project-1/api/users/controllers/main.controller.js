import { asyncHandler } from "../../middlewares/async.handler.js";
import { ErrorUtils } from "../../utils/error.utils.js";
import { sendToken } from "../../utils/token.utils.js";
import UserModel from "../models/user.model.js";


export const getUsers = asyncHandler(async (req, res, next) => {
    return res.status(200).json(res.queryHandler);
});

export const updateRole =asyncHandler(async (req, res, next) => {
    const user = await UserModel.findById(req.body.id);
    if (!user) {
        return next( new ErrorUtils('Not found', 404));
    }
    user.role = req.body.role;
    user.save();

    return res.status(200).json({success: true, data: { user }});
});

export const toggleActive = asyncHandler(async (req, res, next) => {
    const user = await UserModel.findById(req.body.id);
    if (!user) {
        return next( new ErrorUtils('Not found', 404));
    }
    user.isActive = !user.isActive;
    user.save();
    return res.status(200).json({success: true, data: { user }});
});

export const updateOwnDetails = asyncHandler(async(req, res, next) => {

    let user = await UserModel.findById(req.me._id).select('+password')

    const fieldsToUpdate = {};

    if (req.body.name) {
        fieldsToUpdate['name'] =  req.body.name;
    }

    if (req.body.email) {
        fieldsToUpdate['email'] = req.body.email;
    }

    if (req.body.password) {
        if (!await user.comparePassword(req.body)){
            return next( new ErrorUtils('Invalid Password', 401));
        } else {
            fieldsToUpdate['password'] = req.body.password;
        }
    }

    user = await UserModel.findByIdAndUpdate(req.me._id, fieldsToUpdate, { new: true, runValidators: true});

    return sendToken(200, res)(user);
});