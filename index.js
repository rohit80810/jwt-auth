import express from 'express';
import cookieParser from "cookie-parser";
import authRoutes from "./routes.js";
import dataRoutes from "./data-routes.js";
import adminRoutes from "./admin-routes.js";
import errorMiddleware from './errorMiddleware.js';

import dotenv from "dotenv";
const app = express();

dotenv.config();

app.use(express.json());

app.use(cookieParser());

app.use("/api/auth", authRoutes);

app.use("/api/data", dataRoutes);

app.use("/api/admin", adminRoutes);

app.use(errorMiddleware);

app.listen(8081, () => {
console.log("The server is running on 8081");

});