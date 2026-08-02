//ref: https://www.acuriousanimal.com/blog/2018-03-15-express-async-middleware/
// It solves try-catch block for async-await try catch blocks.
export const asyncHandler = fn => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);