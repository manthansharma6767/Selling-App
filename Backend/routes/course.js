
import express from 'express'
const Router = express.Router;
const courseRouter = Router();
import { courseModel,purchaseModel } from '../db.js';
import { adminMiddleware } from '../middlewares/admin.js';

courseRouter.get("/preview", adminMiddleware,async (req, res) => {

  const adminId = req.adminId;

  const course = await courseModel.create({
    title ,description, price , imageUrl ,adminId
  })

  res.json({
    message: "Courses created!!!",
    courseId: course._id
  })
})

courseRouter.post("/purchased", (req, res) => {

  const userId = req.body.userID;
  const courseId = req.body.courseId

  const purchaseCourse = purchaseModel.create({ userId, courseId })

  res.json({
    message: "course purchased",
    purchaseCourse
  })
})

export {courseRouter}
