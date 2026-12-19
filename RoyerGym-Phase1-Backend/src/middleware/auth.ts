import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

type AccessPayload = { sub: string; role: "OWNER" | "ADMIN" | "TRAINER" | "MEMBER"; typ: "access" };

export const requireAuth: RequestHandler = (req, res, next) => {
  const header = req.header("authorization");
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ success: false, message: "Authentication required" });
    return;
  }

  try {
    const token = header.slice(7);
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessPayload;
    if (payload.typ !== "access" || !payload.sub || !payload.role) {
      res.status(401).json({ success: false, message: "Invalid access token" });
      return;
    }
    req.auth = { userId: payload.sub, role: payload.role };
    next();
  } catch {
    res.status(401).json({ success: false, message: "Invalid or expired access token" });
  }
};
