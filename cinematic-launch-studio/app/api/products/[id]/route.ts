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

async function getProduct(id: string) {
  return prisma.product.findUnique({ where: { id } });
}

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const product = await getProduct(params.id);
    const session = getAdminSession();

    if (!product || (!product.visible && !session)) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ product: toProductJson(product) });
  } catch (error) {
    console.error("Product GET failed", error);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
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

    const updated = await prisma.product.update({
      where: { id: params.id },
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

    return NextResponse.json({ product: toProductJson(updated) });
  } catch (error) {
    console.error("Product PUT failed", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const session = getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as Partial<{
      price: number;
      stock: number;
      featured: boolean;
      visible: boolean;
    }>;

    const updated = await prisma.product.update({
      where: { id: params.id },
      data: {
        ...(typeof body.price === "number" ? { price: body.price } : {}),
        ...(typeof body.stock === "number" ? { stock: Math.max(0, Math.floor(body.stock)) } : {}),
        ...(typeof body.featured === "boolean" ? { featured: body.featured } : {}),
        ...(typeof body.visible === "boolean" ? { visible: body.visible } : {})
      }
    });

    return NextResponse.json({ product: toProductJson(updated) });
  } catch (error) {
    console.error("Product PATCH failed", error);
    return NextResponse.json({ error: "Failed to patch product" }, { status: 500 });
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    const session = getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await prisma.product.delete({ where: { id: params.id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Product DELETE failed", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
