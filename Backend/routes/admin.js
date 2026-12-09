import express from "express";
const Router = express.Router;
const adminRouter = Router();
import { adminModel, courseModel } from "../db.js";
import admin from "../middlewares/admin.js";

adminRouter.post("/signup", async (req, res) => {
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
      lastName,
    });

    res.json({
      message: "Signed UP !!!",
    });
  } catch (err) {
    res.status(500).json({ message: "Error signing up" });
  }
});

adminRouter.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await adminModel.findOne({ email });

    if (!admin) {
      res.status(403).json({ message: "User Doesnt exists" });
    }

    let passwordMatch = bcrypt.compare(password, admin.password);

    if (!passwordMatch) {
      res.status(403).json({ message: "Password is Wrong" });
    }

    let token = jwt.sign(
      {
        id: admin._id, // <==== this is payload
      },
      process.env.JWT_SECRET,
    ); // <==== this is secret key  for user

    res.json({
      message: "signin in done !!!",
      token,
    });
  } catch (err) {
    res.status(500).json({ message: "Error signing in" });
  }
});

adminRouter.post("/create", admin, (req, res) => {
  const adminId = req.adminId;

  const { title, description, imageUrl, price } = req.body;

  const course = courseModel.create({
    title,
    description,
    imageUrl,
    price,
    adminId,
  });

  res.json({
    message: "Created !!",
    courseID: course._id,
  });
});

adminRouter.put("/update", admin , async (req, res) => {

  const adminId = req.adminId;
  const { title, description, imageUrl, price } = req.body;

  const course = await courseModel.updateOne({ id: course._id ,adminId}, {
    title, description, imageUrl, price 
  })
  
  res.json({
    message: "Updated !!",
    course
  });
}); 

adminRouter.get("/courses",admin ,async (req, res) => {
  const adminId = req.adminId;
  const { title, description, imageUrl, price } = req.body;

  const course = await courseModel.updateOne({ id: course._id ,adminId}, {
    title, description, imageUrl, price 
  })
  
  res.json({
    message: "Updated !!",
    courseId: course._id
  })
});

export { adminRouter };
