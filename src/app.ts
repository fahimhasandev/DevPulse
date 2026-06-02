import express, { type Application } from "express";
import CookieParser from "cookie-parser";
import logger from "./middleware/logger/logger.js";
import cors from "cors";
import globalErrorHandler from "./middleware/globalErrorHandler.js";
import { userRoute } from "./modules/user/user.route.js";
import { issueRoute } from "./modules/issues/issue.route.js";

const app: Application = express();

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true })); // extended will give nested json
app.use(CookieParser());
app.use(logger);
app.use(
  cors({
    origin: "http://localhost:3001/",
  }),
);

app.use("/api/auth/", userRoute);
app.use("/api/", issueRoute);

// global error handler
app.use(globalErrorHandler);

export default app;
