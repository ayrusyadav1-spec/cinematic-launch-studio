"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Save, Trash2, Upload } from "lucide-react";
import type { Product } from "@/types/product";

type ProductDraft = {
  product_name: string;
  description: string;
  price: string;
  stock: string;
  images: string;
  model3dUrl: string;
  category: string;
  featured: boolean;
  visible: boolean;
};

const emptyDraft: ProductDraft = {
  product_name: "",
  description: "",
  price: "",
  stock: "0",
  images: "",
  model3dUrl: "",
  category: "",
  featured: false,
  visible: true
};

export function ProductManager({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [draft, setDraft] = useState<ProductDraft>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string>("");

  const overview = useMemo(() => {
    const totalStock = products.reduce((sum, item) => sum + item.stock, 0);
    const featuredCount = products.filter((item) => item.featured).length;
    return {
      count: products.length,
      totalStock,
      featuredCount
    };
  }, [products]);

  const syncDraft = (product?: Product) => {
    if (!product) {
      setDraft(emptyDraft);
      setEditingId(null);
      return;
    }

    setDraft({
      product_name: product.product_name,
      description: product.description,
      price: product.price,
      stock: String(product.stock),
      images: product.images.join(", "),
      model3dUrl: product.model3dUrl || "",
      category: product.category,
      featured: product.featured,
      visible: product.visible
    });

    setEditingId(product.id);
  };

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>, field: "images" | "model3dUrl") => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      const payload = (await response.json()) as { error?: string };
      setMessage(payload.error || "Upload failed");
      return;
    }

    const payload = (await response.json()) as { url: string };
    if (field === "images") {
      setDraft((current) => ({
        ...current,
        images: current.images ? `${current.images}, ${payload.url}` : payload.url
      }));
    } else {
      setDraft((current) => ({
        ...current,
        model3dUrl: payload.url
      }));
    }

    setMessage("Upload complete");
  };

  const saveDraft = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");

    const payload = {
      ...draft,
      price: Number(draft.price),
      stock: Number(draft.stock),
      images: draft.images
    };

    const endpoint = editingId ? `/api/products/${editingId}` : "/api/products";
    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorPayload = (await response.json()) as { error?: string };
        throw new Error(errorPayload.error || "Failed to save product");
      }

      const data = (await response.json()) as { product: Product };
      setProducts((current) => {
        if (editingId) {
          return current.map((product) => (product.id === editingId ? data.product : product));
        }
        return [data.product, ...current];
      });

      syncDraft();
      setMessage(editingId ? "Product updated" : "Product created");
    } catch (error) {
      const text = error instanceof Error ? error.message : "Save failed";
      setMessage(text);
    } finally {
      setIsSaving(false);
    }
  };

  const patchProduct = async (id: string, patch: Partial<{ price: number; stock: number; featured: boolean; visible: boolean }>) => {
    const response = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch)
    });

    if (!response.ok) {
      const payload = (await response.json()) as { error?: string };
      throw new Error(payload.error || "Patch failed");
    }

    const data = (await response.json()) as { product: Product };
    setProducts((current) => current.map((item) => (item.id === id ? data.product : item)));
  };

  const deleteProduct = async (id: string) => {
    const response = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (!response.ok) {
      setMessage("Delete failed");
      return;
    }

    setProducts((current) => current.filter((item) => item.id !== id));
    if (editingId === id) {
      syncDraft();
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="glass-panel rounded-2xl p-4">
          <p className="text-xs uppercase tracking-[0.13em] text-steel">Products</p>
          <p className="story-title mt-2 text-3xl">{overview.count}</p>
        </div>
        <div className="glass-panel rounded-2xl p-4">
          <p className="text-xs uppercase tracking-[0.13em] text-steel">Featured</p>
          <p className="story-title mt-2 text-3xl">{overview.featuredCount}</p>
        </div>
        <div className="glass-panel rounded-2xl p-4">
          <p className="text-xs uppercase tracking-[0.13em] text-steel">Units in stock</p>
          <p className="story-title mt-2 text-3xl">{overview.totalStock}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="story-title text-2xl">Product Management</h2>
            <button
              onClick={() => syncDraft()}
              className="rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-sm text-white hover:border-neon"
            >
              New Product
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-steel">
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Price</th>
                  <th className="px-3 py-2">Stock</th>
                  <th className="px-3 py-2">Featured</th>
                  <th className="px-3 py-2">Visible</th>
                  <th className="px-3 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-white/5">
                    <td className="px-3 py-2">
                      <p className="font-medium text-white">{product.product_name}</p>
                      <p className="text-xs text-steel">{product.category}</p>
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        defaultValue={Number(product.price)}
                        className="w-24 rounded-md border border-white/20 bg-black/20 px-2 py-1"
                        onBlur={(event) =>
                          patchProduct(product.id, { price: Number(event.target.value) }).catch((error) =>
                            setMessage(error.message)
                          )
                        }
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        defaultValue={product.stock}
                        className="w-20 rounded-md border border-white/20 bg-black/20 px-2 py-1"
                        onBlur={(event) =>
                          patchProduct(product.id, { stock: Number(event.target.value) }).catch((error) =>
                            setMessage(error.message)
                          )
                        }
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="checkbox"
                        checked={product.featured}
                        onChange={(event) =>
                          patchProduct(product.id, { featured: event.target.checked }).catch((error) =>
                            setMessage(error.message)
                          )
                        }
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="checkbox"
                        checked={product.visible}
                        onChange={(event) =>
                          patchProduct(product.id, { visible: event.target.checked }).catch((error) =>
                            setMessage(error.message)
                          )
                        }
                      />
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => syncDraft(product)}
                          className="rounded-md border border-white/20 bg-white/5 p-2 hover:border-neon"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => deleteProduct(product.id)}
                          className="rounded-md border border-white/20 bg-white/5 p-2 text-rose-200 hover:border-rose-300"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <form onSubmit={saveDraft} className="glass-panel space-y-3 rounded-2xl p-4">
          <h2 className="story-title text-2xl">{editingId ? "Edit Product" : "Create Product"}</h2>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">Product name</span>
            <input
              required
              value={draft.product_name}
              onChange={(event) => setDraft((current) => ({ ...current, product_name: event.target.value }))}
              className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">Description</span>
            <textarea
              required
              rows={3}
              value={draft.description}
              onChange={(event) => setDraft((current) => ({ ...current, description: event.target.value }))}
              className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
            />
          </label>
          <div className="grid gap-3 md:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">Price</span>
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={draft.price}
                onChange={(event) => setDraft((current) => ({ ...current, price: event.target.value }))}
                className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">Stock</span>
              <input
                required
                type="number"
                min="0"
                value={draft.stock}
                onChange={(event) => setDraft((current) => ({ ...current, stock: event.target.value }))}
                className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
              />
            </label>
          </div>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">Category</span>
            <input
              required
              value={draft.category}
              onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))}
              className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">Image URLs (comma-separated)</span>
            <input
              value={draft.images}
              onChange={(event) => setDraft((current) => ({ ...current, images: event.target.value }))}
              className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
              placeholder="/uploads/image-1.webp, /uploads/image-2.webp"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-steel">3D model URL</span>
            <input
              value={draft.model3dUrl}
              onChange={(event) => setDraft((current) => ({ ...current, model3dUrl: event.target.value }))}
              className="w-full rounded-lg border border-white/20 bg-black/25 px-3 py-2"
              placeholder="/uploads/product.glb"
            />
          </label>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={draft.featured}
                onChange={(event) => setDraft((current) => ({ ...current, featured: event.target.checked }))}
              />
              Featured
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={draft.visible}
                onChange={(event) => setDraft((current) => ({ ...current, visible: event.target.checked }))}
              />
              Visible
            </label>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/30 bg-white/5 px-3 py-2 text-sm">
              <Upload size={14} /> Image upload
              <input type="file" accept="image/*" className="hidden" onChange={(event) => handleUpload(event, "images")} />
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/30 bg-white/5 px-3 py-2 text-sm">
              <Upload size={14} /> 3D upload
              <input
                type="file"
                accept=".glb,.gltf,model/gltf-binary"
                className="hidden"
                onChange={(event) => handleUpload(event, "model3dUrl")}
              />
            </label>
          </div>
          {message ? <p className="text-sm text-neon">{message}</p> : null}
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-neon/40 bg-neon/10 px-4 py-2.5 text-sm font-medium hover:bg-neon/20 disabled:opacity-50"
          >
            {editingId ? <Save size={14} /> : <Plus size={14} />}
            {isSaving ? "Saving..." : editingId ? "Save changes" : "Create product"}
          </button>
        </form>
      </div>
    </div>
  );
}
