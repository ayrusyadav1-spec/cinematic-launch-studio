import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

const homepageSchema = z.object({
  hero_title: z.string().min(3),
  hero_subtitle: z.string().min(10),
  hero_cta_label: z.string().min(2),
  hero_cta_link: z.string().min(1),
  pricing_headline: z.string().min(6)
});

export async function GET() {
  try {
    const content = await prisma.homepageContent.upsert({
      where: { id: 1 },
      update: {},
      create: { id: 1 }
    });

    return NextResponse.json({ content });
  } catch (error) {
    console.error("Homepage content GET failed", error);
    return NextResponse.json({ error: "Failed to fetch homepage content" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = homepageSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid homepage content payload" }, { status: 400 });
    }

    const updated = await prisma.homepageContent.upsert({
      where: { id: 1 },
      update: parsed.data,
      create: { id: 1, ...parsed.data }
    });

    return NextResponse.json({ content: updated });
  } catch (error) {
    console.error("Homepage content PUT failed", error);
    return NextResponse.json({ error: "Failed to update homepage content" }, { status: 500 });
  }
}
