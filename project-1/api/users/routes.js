import express from "express";
import { getUsers, toggleActive, updateOwnDetails, updateRole } from "./controllers/main.controller.js";
import { checkRequestId, ownDetailsValidator, updateRoleValidator } from "./validators/user.validator.js";
import { ownerHandler } from "../middlewares/owner.handler.js";
import { queryHandler } from "../middlewares/query.handler.js";
import { validateHandler } from "../middlewares/validate.handler.js";
import { adminHandler } from "../middlewares/admin.handler.js";
import UserModel from "./models/user.model.js";

export const router = express.Router();

router.route('/')
    .get(queryHandler(UserModel), adminHandler('admin'), getUsers);


router.route('/role')
    .put(updateRoleValidator, validateHandler, adminHandler('admin'), updateRole);

router.route('/toggle-active')
    .put(checkRequestId, validateHandler, adminHandler('admin'), toggleActive);

router.route('/profile')
    .put(ownDetailsValidator, validateHandler, updateOwnDetails);
