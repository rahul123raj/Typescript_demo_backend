import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      // unique: true,  
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    }
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        const serialized = ret as { password?: string };
        delete serialized.password;
        return ret;
      },
    },
    toObject: {
      transform: (_doc, ret) => {
        const serialized = ret as { password?: string };
        delete serialized.password;
        return ret;
      },
    },
  },
);

export const UserModel = mongoose.model<IUser>("MyUser", UserSchema);

