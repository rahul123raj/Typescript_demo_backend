import jwt from "jsonwebtoken";

export function generateAccessToken(
    payload: {
        id: string;
        email: string;
        role: "user" | "admin";
    }
) {

    return jwt.sign(
        payload,
        process.env.JWT_SecretKey as string,
        {
            expiresIn: "15m"
        }
    );

}

export function generateRefreshToken(
    payload: {
        id: string;
        email: string;
        role: "user" | "admin";
    }
) {

    return jwt.sign(
        payload,
        process.env.JWT_SecretKey as string,
        {
            expiresIn: "7d"
        }
    );

}