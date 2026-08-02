import { ErrorUtils } from "../../utils/error.utils.js";
import { sendEmail } from "../../utils/send-email.utils.js";
import { sendToken } from "../../utils/token.utils.js";
import { asyncHandler } from "../../middlewares/async.handler.js";
import UserModel from "../../users/models/user.model.js";

// It's not just about DRY
// It's also to make sure same error message for missing email and password
const getInvaildCredentialsError = () => new ErrorUtils("Invalid Credentials", 401);

export const registerUser = asyncHandler(async (req, res, next) => {
    const { name, email, password } = req.body;

    const user = await UserModel.create({name, email, password});

    return sendToken(200, res)(user);
});

export const loginUser = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email }).select("+password");

    if (!user) {
        return next(getInvaildCredentialsError());
    }

    const isLegitPassword = await user.comparePassword(password);

    if (!isLegitPassword) {
        return next(getInvaildCredentialsError());
    }

    return sendToken(200, res)(user);
});

export const me = asyncHandler(async (req, res, next) => {
    return res.status(200).json({ success: true, data: req.me });
});

export const logoutUser = asyncHandler(async (req, res, next) => {
    res.cookie('token', false, {expires: new Date(Date.now() - 10*60*1000) , httpOnly: true}); // set cookie in the past
    return res.status(204).send();
});

export const forgotPassword = asyncHandler(async (req, res, next) => {
    const user = await UserModel.findOne({email: req.body.email });

    if (!user) {
        return next (new ErrorUtils('User not found', 404));
    }

    const resetToken = user.getResetPasswordToken();
    await user.save({ validateBeforeSave: false });

    const resetUrl = `${req.protocol}://${req.get('host')}/api/v1/auth/reset-password/${resetToken}`;
    const message = `You are receiving this email upon your request to reset your password. You can reset it on ${resetUrl}`;
    const email = user.email;
    return sendEmail({email, subject: "Password Reset", message})
            .then(() => {
                return res.status(200).json({success: true, data: {message: "Email sent"}});
            })
            .catch( async (err) => {
                user.resetPasswordToken = undefined;
                user.resetPasswordExpire = undefined;
                await user.save({validateBeforeSave: false});
                return res.status(500).json({success: false, error: err.message});
            });
});


export const resetPassword = asyncHandler(async (req, res, next) => {
    // get hashed token
    const user = await UserModel.getByResetToken(req.params.reset);

    if (!user) {
        return next( new ErrorUtils("Invalid Token", 400));
    }

    // set new password
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    return sendToken(200, res)(user);
});
