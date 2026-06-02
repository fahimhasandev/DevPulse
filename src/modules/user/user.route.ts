import { Router, type Request, type Response } from "express";
import { userController } from "./user.controller.js";

const router = Router();

router.get("/signup", userController.getAlluses);

export const userRoute = router;
