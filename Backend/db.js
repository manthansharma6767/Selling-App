import mongoose from 'mongoose'

const Schema = mongoose.Schema; 
const objectId = Schema.Types.ObjectId; 

const User = new Schema(
  {
    email: String,
    password: String,
    firstName: String,
    lastName:String
  }
)

const Course = new Schema(
  {
    title: String,
    description: String,
    price: String,
    imageUrl: String,
    adminId : objectId
  }
)

const Admin = new Schema(
  {
    email: String,
    password: String,
    firstName: String,
    lastName:String
  }
)

const Purchase = new Schema(
  {
    courseId: objectId,
    userId : objectId
  }
)

const userModel = mongoose.model("users" , User)
const adminModel = mongoose.model("admins" , Admin)
const courseModel = mongoose.model("courses" , Course)
const purchaseModel = mongoose.model("purchase", Purchase)

export {userModel , courseModel , adminModel , purchaseModel}