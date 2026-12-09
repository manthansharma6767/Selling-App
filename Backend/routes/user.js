import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { userModel } from "../db.js";

const userRouter = express.Router();
const JWT_SECRET = "your_secret_key"; // Move this to your .env file
const app = express();
app.use(express.json())

userRouter.post("/signup", async (req, res) => {
  const { email, password, firstName, lastName } = req.body;

  try {
    const userExists = await userModel.findOne({ password });

    if (userExists) {
      return res.status(403).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 6);

    await userModel.create({
      email,
      password : hashedPassword,
      firstName,
      lastName
    });

    res.json({
      message: "Signed UP !!!",
    });
  } catch (err) {
    res.status(500).json({ message: "Error signing up" });
  }
});

userRouter.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await userModel.findOne({ email })

    if (!user) {
      res.status(403).json({ message: "User Doesnt exists" });
    }

    let passwordMatch = bcrypt.compare(password, user.password)

    if (!passwordMatch) {
      res.status(403).json({message : "Password is Wrong"})
    }

    let token = jwt.sign({
       id: user._id // <==== this is payload 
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
});

userRouter.get("/purchases", (req, res) => {
  res.json({
    message: "purchased !!",
  });
});

export { userRouter };
