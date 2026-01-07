import dotenv from "dotenv";
dotenv.config();
import "./config/db.js";
import express from "express";
import cookieParser from "cookie-parser";
import { insertUser } from "./controller/user.controller.js";
import { verifyAuth } from "./middleware/Auth.js";
import { responseFormator } from "./middleware/responseFormator.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import { authorizedRole } from "./middleware/authorizedRole.js";
import rateLimit from "express-rate-limit";

const app = express();
const port = 3001;

app.use(express.json());
app.use(cookieParser());
app.use(responseFormator);
app.use(errorMiddleware);
console.log(process.env.database);

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Try again after 15 minutes.",
  },
});

// call midalleware
app.get("/", loginLimiter, verifyAuth, authorizedRole("admin"), (req, res) => {
  res.send("Hello World").status(200);
});

app.post("/data", async (req, res) => {
  return await insertUser(req, res);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
