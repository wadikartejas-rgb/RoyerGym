import type { Request, Response } from "express";
import { prisma } from "../../config/prisma";
import { loginSchema } from "./auth.schema";
import { login } from "./auth.service";

export async function loginController(req: Request, res: Response) {
  const input = loginSchema.parse(req.body);
  const result = await login(input.email, input.password);

  if (!result) {
    res.status(401).json({ success: false, message: "Invalid email or password" });
    return;
  }

  res.json({ success: true, data: result });
}

export async function meController(req: Request, res: Response) {
  const user = await prisma.user.findUnique({
    where: { id: req.auth!.userId },
    select: { id: true, fullName: true, email: true, role: true, status: true }
  });

  if (!user || user.status !== "ACTIVE") {
    res.status(401).json({ success: false, message: "Account is not active" });
    return;
  }

  res.json({ success: true, data: user });
}
