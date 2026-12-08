
import express from 'express'
const Router = express.Router;
const courseRouter = Router();

courseRouter.get("/preview", (req ,res) => {
  res.json({
    message : "Courses!!!"
  })
})

courseRouter.post("/purchased", (req ,res) => {
  res.json({
    message : "Purchased Courses of the user !!!"
  })
})

export {courseRouter}