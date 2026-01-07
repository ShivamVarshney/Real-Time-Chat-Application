import { User } from "../models/user.models.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const register = async (req, res) => {
  try {
    const { fullName, userName, password, confirmPassword, gender } = req.body;

    if (!fullName || !userName || !password || !confirmPassword || !gender) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const existingUser = await User.findOne({ userName });
    if (existingUser) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 8);

    const profilePhoto =
      gender === "male"
        ? `https://avatar.iran.liara.run/public/boy?username=${userName}`
        : `https://avatar.iran.liara.run/public/girl?username=${userName}`;

    await User.create({
      fullName,
      userName,
      password: hashedPassword,
      confirmPassword,
      gender,
     profilePhoto
    });

    return res.status(201).json({
      message: "Account created successfully",
      success: true
    });

  } catch (error) {
    console.error("Registration Error:", error);
    return res.status(500).json({
      message: error.message,
      success: false
    });
  }
};

export const login=async(req,res)=>{
    try {
        const {userName,password}=req.body
        if(!userName || !password){
            return res.status(400).json({
                message:"filled is required",
                success:false
            })
        }
        const user=await User.findOne({userName})
        if(!user){
            return res.status(400).json({
                message:"Incorrect username  or password",
                success:false
            })
        }
        const isPasswordMatch=await bcrypt.compare(password,user.password)
        if(!isPasswordMatch){
            return res.status(400).json({
                message:"Password do not match",
                success:false
            })
        }
        const tokenData={
            userId:user._id
        }
        const token=await jwt.sign(tokenData,process.env.SECRET_KEY,{expiresIn:"1d"})
        return res.status(200).cookie("token",token,{maxAge:1*24*60*60*1000,httpOnly:true,sameSite:'strict'}).json({
            _id:user._id,
            success:true,
            message:`Welcome back ${user.fullName}`,
           
            userName:user.userName,
            fullName:user.fullName,
            profilePhoto:user.profilePhoto
        })
       
    } catch (error) {
         console.error("Registration Error:", error);
         return res.status(500).json({
                message:"not registered",
                success:false
            })
    }

}

export const logOut=async(req,res)=>{
    try {
        return res.status(200).cookie("token","",{maxAge:0}).json({
            message:"logout successfully",
            success:true
        })
    } catch (error) {
         console.error("Registration Error:", error);
         return res.status(500).json({
                message:"not registered",
                success:false
            })
    }
}

export const getOtherUser=async(req,res)=>{
    try {
       const loggedInUserId = req.userId || req.id;
       if(!loggedInUserId){
         return res.status(401).json({ message: "User not authenticated", success: false });
       }

        const otherUsers= await User.find({_id:{$ne:loggedInUserId}}).select("-password");
        return res.status(200).json(otherUsers);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: error.message, success: false });
    }
}