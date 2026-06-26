import User from "../../models/userModel";


export const fetchUserDataByEmail=(email:string)=>{
return User.findOne({where:{email:email}})
}