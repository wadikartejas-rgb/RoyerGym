import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../../config/prisma";
import { env } from "../../config/env";

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });

  // Same response for unknown email and wrong password avoids account enumeration.
  const passwordOk = user ? await bcrypt.compare(password, user.passwordHash) : false;
  if (!user || !passwordOk || user.status !== "ACTIVE") {
    return null;
  }

  const accessToken = jwt.sign(
    { role: user.role, typ: "access" },
    env.JWT_ACCESS_SECRET,
    { subject: user.id, expiresIn: env.ACCESS_TOKEN_TTL as jwt.SignOptions["expiresIn"] }
  );

  return {
    accessToken,
    tokenType: "Bearer",
    expiresIn: env.ACCESS_TOKEN_TTL,
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role
    }
  };
}
