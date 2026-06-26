import express, { Response, Request } from "express";
import { generateS3Url } from "../controllers/s3";
const router= express.Router()


router.post('/',(req:Request,res:Response)=>{
const uploadUrl = generateS3Url({feature:'docs', tenantId:'123345', tenantName:'k-storage', fileName:req.body.fileName, body:req.body, contentType})
})