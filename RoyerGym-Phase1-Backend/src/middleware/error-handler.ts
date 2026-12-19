import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    res.status(400).json({ success: false, message: "Validation failed", errors: err.flatten() });
    return;
  }

  const status = Number.isInteger(err?.status) ? err.status : 500;
  if (status >= 500) console.error(err);

  res.status(status).json({
    success: false,
    message: status >= 500 ? "Internal server error" : (err.message ?? "Request failed")
  });
};
