import { AdminShell } from "@/components/admin/AdminShell";
import { ProductManager } from "@/components/admin/ProductManager";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { Product } from "@/types/product";

async function getProducts(): Promise<Product[]> {
  const rows = await prisma.product.findMany({
    orderBy: { created_at: "desc" }
  });

  return rows.map((row) => ({
    id: row.id,
    product_name: row.product_name,
    description: row.description,
    price: row.price.toString(),
    stock: row.stock,
    images: Array.isArray(row.images) ? (row.images as string[]) : [],
    model3dUrl: row.model3dUrl,
    category: row.category,
    featured: row.featured,
    visible: row.visible,
    created_at: row.created_at.toISOString()
  }));
}

export default async function ProductsAdminPage() {
  requireAdminSession();
  const products = await getProducts();

  return (
    <AdminShell>
      <header className="mb-6 rounded-2xl border border-white/15 bg-white/5 p-5">
        <p className="text-xs uppercase tracking-[0.16em] text-neon">Catalog controls</p>
        <h1 className="story-title mt-2 text-3xl">Manage Products and Homepage Content</h1>
      </header>
      <ProductManager initialProducts={products} />
    </AdminShell>
  );
}
