import { Router } from "express";
import { createUserHandler, newAccessTokenHandler, profileHandler, userLoginHandler } from "../controllers/user.controller";
import { authAdminMiddleware, authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post("/create", createUserHandler);
router.post("/login", userLoginHandler)
router.get("/profile", authMiddleware, authAdminMiddleware, profileHandler)
router.get("/user", authMiddleware, profileHandler)
router.post("/refresh-token", newAccessTokenHandler);


export default router;
