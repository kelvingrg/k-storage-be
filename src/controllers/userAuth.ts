import { STATUS } from "../Config/types";
import { fetchUserDataByEmail } from "../db/operations/user";
import USER from "../models/userModel";
import { Request, Response } from "express";
import { createToken } from "./tokenController";
import { JWT_PAYLOAD } from "../types/general";


 export const signup = async (req: Request) => {
    try {
const { email, full_name, password } = req.body;
    const existingUser = await USER.findAll({ where: { email } });
    if (existingUser.length > 0) {
      throw new Error("User with this email already exists");       
    }else{
        const newUser = {
            email,
            full_name,
            password,
            status: STATUS.pending,

        }
   const registeredUser = await USER.create(newUser);
 return { message: "User registered successfully", user: registeredUser };
    }
    } catch (error) {
        console.log(error)
        throw error;
    }
 }
 export const doLogin = async (req:Request)=>{
const {email, password}:{email:string, password:string} = req.body
const userData = await fetchUserDataByEmail(email)
console.log(userData)
if(userData?.dataValues?.password === password){
    const payload:JWT_PAYLOAD = {  "name": userData.dataValues.full_name,
  'email':userData.dataValues.email,
  'token-type':'tenant-token',
    "k-admin": true,
    "x-hasura-default-role": 'k-admin',
    "x-hasura-allowed-roles": ['k-admin'],
    "x-hasura-user-id": userData.dataValues.id
}
   return createToken(payload)
}else{
    throw new Error('Invalid credentials')
}
 }