import express from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";

import { handler as notFoundHandler } from "./handlers/notfound.handler.js";
import { handler as errorHandler } from "./handlers/error.handler.js";

import { router as userRoutes } from "./routers/user.router.js";
import { router as locationRoutes } from "./routers/location.router.js";

const server = express();
const port = process.env.PORT || 8080;

// Middlewares
server.use(express.json())
server.use(express.urlencoded({extended: true}));
server.use(morgan('combined'));
server.use(cors());
server.use(helmet());

// Routes
server.use('/users', userRoutes);
server.use('/locations', locationRoutes);

// Handlers
server.use(notFoundHandler);
server.use(errorHandler);

server.listen(port, () => {
    console.log('Application running on', port);
})