"use client";

import { motion } from "framer-motion";
import type { Product } from "@/types/product";

type FeaturedProductsProps = {
  products: Product[];
};

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  if (!products.length) {
    return null;
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-6 pb-24">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-neon">Featured lineup</p>
        <h3 className="story-title mt-2 text-3xl lg:text-4xl">Launch-day products managed from admin</h3>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {products.map((product, index) => (
          <motion.article
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: index * 0.08 }}
            className="glass-panel rounded-3xl p-5"
          >
            <p className="text-xs uppercase tracking-[0.13em] text-steel">{product.category}</p>
            <h4 className="story-title mt-2 text-2xl">{product.product_name}</h4>
            <p className="mt-2 text-sm text-steel">{product.description}</p>
            <div className="mt-5 flex items-end justify-between">
              <p className="story-title text-2xl">${product.price}</p>
              <p className="text-xs uppercase tracking-[0.12em] text-white/60">Stock {product.stock}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
