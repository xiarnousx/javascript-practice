import { asyncHandler } from "./async.handler.js";

export const queryHandler = (model, populate, projection) => asyncHandler(async (req, res, next) => {
    // Copy req.query
    const reqQuery = { ...req.query };

    // Fields to exclude
    const removeFields = ['select', 'sort', 'page', 'limit'];

    // Loop over removeFields and delete them from reqQuery
    removeFields.forEach(param => delete reqQuery[param]);

    // Create query string
    let queryStr = JSON.stringify(reqQuery);

    // Create operators ($gt, $gte, etc)
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    // Finding resource
    // @TODO make sure model is instance of mongoose model
    let query = model.find(JSON.parse(queryStr));

    // Select Fields
    if (req.query.select) {
        const fields = req.query.select.split(',').join(' ');
        query = query.select(fields);
    }

    // Sort
    if (req.query.sort) {
        const sortBy = req.query.sort.split(',').join(' ');
        query = query.sort(sortBy);
    } else {
        query = query.sort('-createdAt');
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || parseInt(process.env.PER_PAGE, 10) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await model.countDocuments(JSON.parse(queryStr));
    const totalPages = Math.ceil(total / limit);

    query = query.skip(startIndex).limit(limit);

    if (populate) {
        query = projection ? query.populate(populate, projection) : query.populate(populate);
    }

    // Executing query
    const results = await query;

    // Pagination result
    const pagination = {
        totalPages,
        limit,
    };

    if (endIndex < total) {
        pagination.next = {
        page: page + 1,
        limit
        };
    }

    if (startIndex > 0) {
        pagination.prev = {
        page: page - 1,
        limit
        };
    }

    // attach query handler results to response object
    res.queryHandler = {
        success: true,
        count: results.length,
        pagination,
        data: results
    };

    next();
});