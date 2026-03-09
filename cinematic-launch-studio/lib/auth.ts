import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "@/lib/env";

const COOKIE_NAME = "admin_token";
const JWT_EXPIRY = "12h";

export type AdminTokenPayload = {
  sub: string;
  email: string;
};

export const signAdminToken = (payload: AdminTokenPayload) =>
  jwt.sign(payload, env.jwtSecret, { expiresIn: JWT_EXPIRY });

export const verifyAdminToken = (token: string) => {
  try {
    return jwt.verify(token, env.jwtSecret) as AdminTokenPayload;
  } catch {
    return null;
  }
};

export const hashPassword = (value: string) => bcrypt.hash(value, 12);

export const comparePassword = (plain: string, hashed: string) => bcrypt.compare(plain, hashed);

export const getAdminSession = () => {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }

  return verifyAdminToken(token);
};

export const requireAdminSession = () => {
  const session = getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
};

export const authCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 12
};

export const authCookieName = COOKIE_NAME;
