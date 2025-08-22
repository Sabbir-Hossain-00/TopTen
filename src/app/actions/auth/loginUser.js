"use server"
import bcrypt from "bcrypt"
import dbConnect from "@/lib/dbConnect";

export const loginUser = async(payload)=>{
    const {email , password} = payload ;
    const userCollecetion = dbConnect("userCollection");
    const user = await userCollecetion.findOne({email});
    if(!user){
        return null ;
    }

    const isPasswordOk = await bcrypt.compare(password, user.password);
    console.log("isPasswordOk",isPasswordOk)
    if(!isPasswordOk){
        return null ;
    }

    return user ;
}