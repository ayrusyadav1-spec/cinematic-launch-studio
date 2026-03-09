import { TopNav } from "@/components/layout/TopNav";
import { CinematicStory } from "@/components/sections/CinematicStory";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { prisma } from "@/lib/prisma";
import type { HomepageContent } from "@/types/homepage";
import type { Product } from "@/types/product";

async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const rows = await prisma.product.findMany({
      where: {
        featured: true,
        visible: true
      },
      orderBy: { created_at: "desc" },
      take: 3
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
  } catch {
    return [
      {
        id: "fallback-1",
        product_name: "Orbit X1 Studio",
        description: "The flagship configuration for creative teams and AI-heavy workflows.",
        price: "4999",
        stock: 25,
        images: [],
        model3dUrl: "/models/product.glb",
        category: "Edge Compute",
        featured: true,
        visible: true,
        created_at: new Date().toISOString()
      }
    ];
  }
}

async function getHomepageContent(): Promise<HomepageContent> {
  try {
    const content = await prisma.homepageContent.upsert({
      where: { id: 1 },
      update: {},
      create: { id: 1 }
    });

    return {
      hero_title: content.hero_title,
      hero_subtitle: content.hero_subtitle,
      hero_cta_label: content.hero_cta_label,
      hero_cta_link: content.hero_cta_link,
      pricing_headline: content.pricing_headline
    };
  } catch {
    return {
      hero_title: "Introducing Orbit X1",
      hero_subtitle:
        "A monolithic edge-computing device designed to sit at the center of your digital ecosystem.",
      hero_cta_label: "Watch Product Film",
      hero_cta_link: "#pricing",
      pricing_headline: "Built for teams that ship at speed"
    };
  }
}

export default async function HomePage() {
  const [featured, content] = await Promise.all([getFeaturedProducts(), getHomepageContent()]);

  return (
    <main className="relative">
      <TopNav />
      <CinematicStory content={content} />
      <FeaturedProducts products={featured} />
      <footer className="border-t border-white/10 px-6 py-10 text-sm text-steel">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
          <p>Orbit Systems © {new Date().getFullYear()}</p>
          <p>Built with Next.js + Three.js + GSAP + Supabase-ready backend</p>
        </div>
      </footer>
    </main>
  );
}
