
import express from 'express'
const Router = express.Router;
import { userModel } from '../db.js';
const userRouter = Router(); // userRouter is router which is used to create endpoints and expose them to the client so it can send http req to all the rou

  userRouter.post("/signup", (req , res) => {
    res.json({
      message : "Signed UP !!!"
    })
  })
  
  userRouter.post("/signin", (req , res) => {
    res.json({
      message : "Signed In !!!"
    })
  })
  
  userRouter.get("/purchases", (req , res) => {
    res.json({
      message : "purchased !!"
    })
  })


export {userRouter}