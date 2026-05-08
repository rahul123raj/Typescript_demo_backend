import { Request, Response } from "express";
import { createUser } from "../services/user.service";

export async function createUserHandler(req: Request, res: Response) {
  const result = await createUser(req.body);
  res.json(result);
}