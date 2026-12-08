import express from "express"
import mongoose from 'mongoose'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import { userRouter } from "./routes/user.js"
import { courseRouter } from "./routes/course.js"
import { adminRouter } from "./routes/admin.js"

const app = express();
app.use(express.json());

app.use("/api/user", userRouter);
app.use("/api/course", courseRouter);
app.use("/api/admin", adminRouter);

app.listen(3000)

