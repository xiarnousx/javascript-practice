import { ErrorUtils } from "../../utils/error.utils.js";
import { asyncHandler } from "../../middlewares/async.handler.js";
import RequestModel from "../models/request.model.js";

export const getRequests = asyncHandler(async (req, res, next) => {
    // Attention res.queryHandler is populated by query.handler.js middleware
    return res.status(200).json(res.queryHandler);
});

export const getRequest = asyncHandler(async (req, res, next) => {
    const request = await RequestModel.findById(req.params.id);
    
    if (!request) {
        return next(new ErrorUtils('Request Not Found', 404));
    }

    return res.status(200).json({success: true, data: request});
});

export const createRequest = asyncHandler(async (req, res, next) => {
    const request = await RequestModel.create({...req.body, owner: req.me._id });

    return res.status(201).json({ success: true, data: request });
});

export const updateRequest = asyncHandler(async (req, res, next) => {
    const request = await RequestModel.findByIdAndUpdate(
        req.params.id,
         req.body, 
         {new: true, runValidators: true}
    );

    if (!request) {
        return next(new ErrorUtils('Request Not Found', 404));
    }
    
    return res.status(200).json({success: true, data: request});
});

export const deleteRequest = asyncHandler(async (req, res, next) => {

    const request = await RequestModel.findByIdAndDelete(req.params.id);

    if (!request) {
        return next(new ErrorUtils('Request Not Found', 404));
    }

    return res.status(200).json({success: true, data: {}});
});
