import { Router } from "express";
import { createUserHandler, userLoginHandler } from "../controllers/user.controller";

const router = Router();

router.post("/create", createUserHandler);
router.post("/login", userLoginHandler)


export default router;
