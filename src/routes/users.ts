import express, { Response, Request } from "express";
const router = express.Router();
import USER from "../models/userModel";
import { STATUS } from "../Config/types";
import { doLogin, signup } from "../controllers/userAuth";

router.post("/signup", async (req: Request, res: Response) => {
  try {
   const register =  await signup(req);
   res.status(201).json(register);
  } catch (error) {
    res.status(500).json({ message: "Internal server error. Sign up failed." });
  }
});
router.post("/login", async (req: Request, res: Response) => {
  try {
const loginStatus:string | Error = await doLogin(req)
 res.status(200).json({token:loginStatus})
  } catch (error) {
if (error instanceof Error) {
      console.log("Error Message:", error.message);
      
      // 3. Access the .message property directly
      res.status(400).json({ error: error.message }); 
    } else {
      // Fallback just in case something besides an Error object is thrown
      console.log("Unexpected Error:", error);
      res.status(400).json({ error: "An unknown error occurred" });
    }
  }
});
export default router;