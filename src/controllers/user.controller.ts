import { Request, Response } from "express";
import { createUser, loginUser } from "../services/user.service";

export async function createUserHandler(req: Request, res: Response) {

  const { name,email, password } = req.body;

  if (typeof name !== "string" || typeof password !== "string") {
    return res.status(400).json({ success: false, error: "invalid input" })
  }

  const result = await createUser({ name, email, password });
  console.log("===result===", result);

  res.json(result);

}


export async function userLoginHandler(req: Request, res: Response){

  const result = await loginUser(req.body)

  res.json(result);
  
}