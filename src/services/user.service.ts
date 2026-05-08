import { UserModel } from "../models/user.model";
import { ApiResponse } from "../types/api";

export async function createUser(data: {
  name: string;
  password: string;
}): Promise<ApiResponse<any>> {
  try {
    const user = await UserModel.create(data);

    return {
      success: true,
      data: user,
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to create user",
    };
  }
}