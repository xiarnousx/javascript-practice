import { ErrorUtils } from "../utils/error.utils.js";

export const errorHandler = (err, req, res, next) => {

 // console log errors to see the structure of mongoose errors
 console.error(err.stack);

  let error = { ...err }
  error.message = err.message;

  // Mongose Malformated _id
  if (err?.name === 'CastError') {
    const message = `Invalid Id ${err?.value}`
    error = new ErrorUtils(message, 404); // not found
  }

  // Mongose Duplicate key
  if (err.code === 11000) {
    const fieldName = Object.keys(err.keyValue)[0];
    const message = `Duplicate field ${fieldName}`;
    error = new ErrorUtils(message, 400); // Bad request
  }

  // fallback Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message);
    error = new ErrorUtils(message, 422); // Un processible entity validation error
  }

  if (res.headersSent) {
    return next(err); // handle edge in case header is being already sent.
  }

  if (error?.errors?.length) {
    return res.status(error.statusCode || 500)
            .json({success: false, error: error.errors || ['Server Error']});
  }

  res.status(error.statusCode || 500)
    .json({success: false, error: error.message || 'Server Error'});
}

