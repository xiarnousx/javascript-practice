// Third-party packages import
import express from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { xss } from "express-xss-sanitizer";
import rateLimit from "express-rate-limit";
import hpp from "hpp";
import dotenv from "dotenv";

// Application specific Modules
import { noInjectionHandler } from "./middlewares/noinjection.handler.js";
import connectDB from "./db/index.js";
import { errorHandler } from "./middlewares/error.handler.js";
import { authHandler } from "./middlewares/auth.handler.js";
import { router as requestRoutes } from "./customer-requests/routes.js";
import { router as authRoutes } from "./auth/routes.js";
import { router as userRoutes } from "./users/routes.js";

// load configurations from .env
dotenv.config();

// newer node version allows top level `await` 
await connectDB();

const app = express();
const isDev = process.env.NODE_ENV || 'development' === 'development';
const port = process.env.PORT || 9000;

// Middlewares
app.use(rateLimit({
    windowMs: 10 * 60 * 60 * 1000, // 10 hours
    max: 100000,
}));
app.use(cors());
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(hpp()); // prevent http parameter polution
app.use(noInjectionHandler()); // Prevent NoSQL injection.
app.use(xss());
app.use(helmet());
app.use(cookieParser());
app.use(morgan(isDev ? 'dev' : 'combined'));

app.get('/api', (req, res) => {
    return res.status(200).json({version: "0.0.1", date:"2026-07-07"});
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/requests', authHandler, requestRoutes);
app.use('/api/v1/users', authHandler, userRoutes);

// error handler
app.use(errorHandler);

const server = app.listen(port, () => {
    console.log('Application running: ', port, new Date(), process.env.NODE_ENV);
});

// Handle unhandled promise rejections 
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
});
