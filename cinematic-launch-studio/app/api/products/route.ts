import { NextResponse } from "next/server";
import { Decimal } from "@prisma/client/runtime/library";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { productSchema } from "@/lib/validators";

const toProductJson = (row: {
  id: string;
  product_name: string;
  description: string;
  price: Decimal;
  stock: number;
  images: unknown;
  model3dUrl: string | null;
  category: string;
  featured: boolean;
  visible: boolean;
  created_at: Date;
}) => ({
  id: row.id,
  product_name: row.product_name,
  description: row.description,
  price: row.price.toString(),
  stock: row.stock,
  images: Array.isArray(row.images) ? row.images : [],
  model3dUrl: row.model3dUrl,
  "3d_model_url": row.model3dUrl,
  category: row.category,
  featured: row.featured,
  visible: row.visible,
  created_at: row.created_at
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeHidden = searchParams.get("includeHidden") === "true";
    const session = getAdminSession();

    const rows = await prisma.product.findMany({
      where: includeHidden && session ? {} : { visible: true },
      orderBy: { created_at: "desc" }
    });

    return NextResponse.json({
      products: rows.map(toProductJson)
    });
  } catch (error) {
    console.error("Products GET failed", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = productSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid product payload" }, { status: 400 });
    }

    const payload = parsed.data;

    const created = await prisma.product.create({
      data: {
        product_name: payload.product_name,
        description: payload.description,
        price: payload.price,
        stock: payload.stock,
        images: payload.images,
        model3dUrl: payload.model3dUrl || null,
        category: payload.category,
        featured: payload.featured,
        visible: payload.visible
      }
    });

    return NextResponse.json({ product: toProductJson(created) }, { status: 201 });
  } catch (error) {
    console.error("Products POST failed", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
