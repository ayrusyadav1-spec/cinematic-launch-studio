import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authCookieName, authCookieOptions, comparePassword, hashPassword, signAdminToken } from "@/lib/auth";
import { env } from "@/lib/env";
import { loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid credentials payload" }, { status: 400 });
    }

    const { email, password } = parsed.data;

    let admin = await prisma.adminUser.findUnique({ where: { email } });

    if (!admin && email === env.adminEmail) {
      const seededHash = await hashPassword(env.adminPassword);
      admin = await prisma.adminUser.create({
        data: {
          email: env.adminEmail,
          password_hash: seededHash
        }
      });
    }

    if (!admin) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const passwordValid = await comparePassword(password, admin.password_hash);
    if (!passwordValid) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const token = signAdminToken({ sub: admin.id, email: admin.email });
    const response = NextResponse.json({ success: true });

    response.cookies.set(authCookieName, token, authCookieOptions);

    return response;
  } catch (error) {
    console.error("Login error", error);
    return NextResponse.json({ error: "Unable to login" }, { status: 500 });
  }
}
