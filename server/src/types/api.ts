export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string; details?: string };

export type createUserDTO = {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin"
}

export type safeUserDTO = {
  name: string;
}

export type userLoginDTO = {
  email: string;
  password: string;
}

export type userData = {
  id: string;
  email: string;
  role: "user" | "admin";
}
