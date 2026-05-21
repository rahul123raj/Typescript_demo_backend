import { IUser, UserModel } from "../models/user.model";
import { ApiResponse, createUserDTO, safeUserDTO, userData, userLoginDTO } from "../types/api";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import { generateAccessToken } from "../types/token";

export async function createUser(data: createUserDTO): Promise<ApiResponse<safeUserDTO>> {
  try {

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await UserModel.create({ ...data, password: hashedPassword });


    const userObject = user.toObject()

    const safeUser = {
      _id: userObject._id,
      email: userObject.email,
      name: userObject.name,
      role: userObject.role,
    }

    return {
      success: true,
      data: safeUser,
    };
  } catch (error) {
    console.error("User creation error:", error);
    return {
      success: false,
      error: "Failed to create user",
      details: error instanceof Error ? error.message : String(error),
    };
  }
}


export async function loginUser(data: userLoginDTO): Promise<ApiResponse<userData>> {
  try {
    const validUser = await UserModel.findOne({ email: data.email }).select("+password")
    console.log("validUser", validUser);

    let matchPassword = null;
    if (validUser) {
      matchPassword = await bcrypt.compare(data.password, validUser.password)
    } else {
      return {
        success: false,
        error: "user not found",
        details: ""
      }
    }

    if (matchPassword) {

      const token = jwt.sign({ id: validUser._id, email: validUser.email, role: validUser.role }, process.env.JWT_SecretKey as string, { expiresIn: "15min" })

      return {
        success: true,
        // data: "login successfull " + "token: " + token
        data: {
          id: validUser.id.toString(),
          email: validUser.email,
          role: validUser.role,
        }
      }
    } else {
      return {
        success: false,
        error: "password is incorrect",
        details: "enter correct password"
      }
    }
  } catch (error) {
    console.log(error);
    return {
      success: false,
      error: "Failed to login, try again",
      details: error instanceof Error ? error.message : String(error),
    };
  }
}

export async function getProfile(userId: string): Promise<ApiResponse<safeUserDTO>> {
  try {
    const user = await UserModel.findById(userId);

    if (!user) {
      return {
        success: false,
        error: "user not exist",
      }
    }

    const userObject = user.toObject()

    const safeUser = {
      _id: userObject._id.toString(),
      name: userObject.name,
      email: userObject.email,
      role: userObject.role,
    }

    return {
      success: true,
      data: safeUser,
    }
  } catch (error) {
    console.log("error fetch profile", error);

    return {
      success: false,
      error: "failed to fetch profile"
    }
  }
}


export async function refreshAccessToken(refreshToken: string): Promise<ApiResponse<string>> {
  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_SecretKey as string) as { id: string; email: string; role: "user" | "admin" }

    const newAccessToken = generateAccessToken({ id: decoded.id, email: decoded.email, role: decoded.role })

    return {
      success: true,
      data: newAccessToken,
    }
  } catch (error) {
    return {
      success: false,
      error: "something went wrong " + error
    }
  }
}