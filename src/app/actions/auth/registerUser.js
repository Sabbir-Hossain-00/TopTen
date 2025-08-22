"use server"

import dbConnect from "@/lib/dbConnect";
import bcrypt from "bcrypt"
export const registerUser = async (payload) =>{
    const {name , email , password} = payload ;
    const userCollecetion = dbConnect("userCollection");
    const user = await userCollecetion.findOne({email})
    if(user){
        return null ;
    }
    const hashedPass = await bcrypt.hash(password , 10)
    payload.password = hashedPass ;
    const result = await userCollecetion.insertOne(payload);
    result.insertedId = result.insertedId.toString();
    return result ;
}