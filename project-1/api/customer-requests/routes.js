import express from "express";
import {
    getRequests,
    getRequest,
    createRequest,
    updateRequest,
    deleteRequest,
} from "./controllers/main.controller.js"
import {
    checkRequestId,
    createRequestValidator,
    updateRequestValidator,
} from "./validators/request.validator.js";
import { validateHandler } from "../middlewares/validate.handler.js";
import { queryHandler } from "../middlewares/query.handler.js";
import { ownerHandler } from "../middlewares/owner.handler.js";
import RequestModel from "./models/request.model.js";

export const router = express.Router();

router.route('/')
    .get(queryHandler(RequestModel), getRequests)
    .post(createRequestValidator, validateHandler, createRequest);

router.route('/:id')
    .get(checkRequestId, validateHandler, getRequest)
    .put(updateRequestValidator, validateHandler, ownerHandler(RequestModel), updateRequest)
    .delete(checkRequestId, validateHandler, ownerHandler(RequestModel), deleteRequest);