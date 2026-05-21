import { Request, Response } from "express";
import { createUser, getProfile, loginUser, refreshAccessToken } from "../services/user.service";
import { generateAccessToken, generateRefreshToken } from "../types/token";

export async function createUserHandler(req: Request, res: Response) {

  const { name, email, password, role } = req.body;

  if (typeof name !== "string" || typeof password !== "string") {
    return res.status(400).json({ success: false, error: "invalid input" })
  }

  const result = await createUser({ name, email, password, role });
  console.log("===result===", result);

  res.json(result);

}


export async function userLoginHandler(req: Request, res: Response) {

  const result = await loginUser(req.body)

  if (!result.success) {
    return res.status(401).json(result)
  }

  const payload = {
    id: result.data.id,
    email: result.data.email,
    role: result.data.role,
  }

  const accessToken = generateAccessToken(payload);

  const refreshToken = generateRefreshToken(payload);

  res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: false, maxAge: 7 * 24 * 60 * 60 * 1000 })

  res.json({
    success: true,
    accessToken,
  });

}

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: "user" | "admin"
  };
}

export async function profileHandler(req: AuthRequest, res: Response) {

  const userId = req.user?.id;

  console.log("profilehanderl id ", userId);


  if (!userId) {
    return {
      success: false,
      error: "unauthorized"
    }
  }

  const result = await getProfile(userId)

  res.json(result)
}

export async function newAccessTokenHandler(req: Request, res: Response) {
  const refreshToken = req.cookies.refreshToken

  if (!refreshToken) {
    return res.status(401).json({
      success: false,
      error: "refreshToken missing"
    })
  }

  const result = await refreshAccessToken(refreshToken);

  if (!result.success) {
    return res.status(401).json(result)
  }

  return res.json({ success: true, accessToken: result.data })
}
