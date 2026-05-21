import { NextFunction, Response } from "express";
import jwt from "jsonwebtoken";

interface Request {
    body: any;
    headers: any;

    user?: {
        id: string;
        email: string;
        role: "user" | "admin";
    }
}

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                error: "Token missing"
            })
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SecretKey as string) as { id: string; email: string; role: "user" | "admin"; }

        console.log("decoded", decoded);
        req.user = decoded
        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            error: "Invalid Token " + error
        })
    }
}

export async function authAdminMiddleware(req: Request, res: Response, next: NextFunction) {
    console.log("auth admin ", req.user?.role);
    

    if (req.user?.role !== "admin") {
        return res.status(403).json({
            success: false,
            error: "Access Denied"
        })
    }

    next();
}