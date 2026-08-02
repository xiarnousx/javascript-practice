import { asyncHandler } from "./async.handler.js";
import { ErrorUtils } from "../utils/error.utils.js";

export const ownerHandler = (model) => asyncHandler(async (req, res, next) => {
    if (!req.me) {
        return next(new ErrorUtils('Not authorized', 401))
    }

    if (!req.params.id) {
        return next(new ErrorUtils('Not found'), 404);
    }

    // On every model make sure it has owner key in order for
    // this middleware to work
    const ownedObj = await model.findById(req.params.id);
    console.log(ownedObj, req.me);

    if (!ownedObj.owner._id.equals(req.me._id)) {
        return next(new ErrorUtils('Forbidden access', 403))
    }

    next();
});
