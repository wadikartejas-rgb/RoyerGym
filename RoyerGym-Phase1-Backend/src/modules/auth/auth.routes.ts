import { Router } from "express";
import { asyncHandler } from "../../utils/async-handler";
import { requireAuth } from "../../middleware/auth";
import { loginController, meController } from "./auth.controller";

const router = Router();
router.post("/login", asyncHandler(loginController));
router.get("/me", requireAuth, asyncHandler(meController));

export default router;
