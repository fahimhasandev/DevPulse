import { Router, type Request, type Response } from "express";
import { issueController } from "./issue.controller.js";

const router = Router();

router.get("/issues", issueController.getAlluses);

export const issueRoute = router;
