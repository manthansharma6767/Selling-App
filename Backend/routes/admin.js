
import express from 'express'
const Router = express.Router;
const adminRouter = Router();
import { adminModel } from '../db.js';


adminRouter.post("/signup", (req , res) => {
  res.json({
    message : "Signed UP !!!"
  })
})

adminRouter.post("/signin", (req , res) => {
  res.json({
    message : "Signed In !!!"
  })
})

adminRouter.post("/create", (req , res) => {
  res.json({
    message : "purchased !!"
  })
})

adminRouter.put("/update", (req , res) => {
  res.json({
    message : "purchased !!"
  })
})

adminRouter.get("/courses", (req , res) => {
  res.json({
    message : "purchased !!"
  })
})


export {adminRouter}