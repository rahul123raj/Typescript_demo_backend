import { IUser, UserModel } from "../models/user.model";
import { ApiResponse, createUserDTO, safeUserDTO, userLoginDTO } from "../types/api";
import bcrypt from "bcrypt";

export async function createUser(data: createUserDTO): Promise<ApiResponse<safeUserDTO>> {
  try {

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await UserModel.create({ ...data, password: hashedPassword });


    const userObject = user.toObject()

    const safeUser = {
      _id: userObject._id,
      email: userObject.email,
      name: userObject.name,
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


export async function loginUser(data: userLoginDTO): Promise<ApiResponse<string>> {
  try {
    const validUser = await UserModel.findOne({ email: data.email }).select("+password")
    console.log("validUser",validUser);
    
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
      return {
        success: true,
        data: "login successfull"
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
