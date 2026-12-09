
import express from 'express'
const Router = express.Router;
const adminRouter = Router();
import { adminModel } from '../db.js';


adminRouter.post("/signup",async (req , res) => {
  const { email, password, firstName, lastName } = req.body;

  try {
    const adminExists = await adminModel.findOne({ password });

    if (adminExists) {
      return res.status(403).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 6);

    await adminModel.create({
      email,
      hashedPassword,
      firstName,
      lastName
    });

    res.json({
      message: "Signed UP !!!",
    });
  } catch (err) {
    res.status(500).json({ message: "Error signing up" });
  }
})

adminRouter.post("/signin",async (req , res) => {
  const { email, password } = req.body;

  try {
    const admin = await adminModel.findOne({ email })

    if (!admin) {
      res.status(403).json({ message: "User Doesnt exists" });
    }

    let passwordMatch = bcrypt.compare(password, admin.password)

    if (!passwordMatch) {
      res.status(403).json({message : "Password is Wrong"})
    }

    let token = jwt.sign({
       id: admin._id // <==== this is payload 
    },  process.env.JWT_SECRET) // <==== this is secret key  for user

    res.json(
      {
        message: "signin in done !!!",
        token
      }
    )

  } catch (err) {
    res.status(500).json({ message: "Error signing in" });
  }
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