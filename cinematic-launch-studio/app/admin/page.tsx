import { AdminShell } from "@/components/admin/AdminShell";
import { HomepageContentEditor } from "@/components/admin/HomepageContentEditor";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminOverviewPage() {
  requireAdminSession();

  const [productCount, featuredCount, hiddenCount, stockAgg, latestProducts, homepageContent] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { featured: true } }),
    prisma.product.count({ where: { visible: false } }),
    prisma.product.aggregate({ _sum: { stock: true } }),
    prisma.product.findMany({ orderBy: { created_at: "desc" }, take: 5 }),
    prisma.homepageContent.upsert({ where: { id: 1 }, update: {}, create: { id: 1 } })
  ]);

  return (
    <AdminShell>
      <div className="space-y-6">
        <header className="glass-panel rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-neon">Analytics overview</p>
          <h1 className="story-title mt-3 text-4xl">Launch Control Center</h1>
          <p className="mt-2 text-steel">Monitor inventory, featured modules, and homepage visibility in real time.</p>
        </header>

        <section className="grid gap-4 md:grid-cols-4">
          {[
            ["Total products", String(productCount)],
            ["Featured", String(featuredCount)],
            ["Hidden", String(hiddenCount)],
            ["Stock units", String(stockAgg._sum.stock || 0)]
          ].map(([label, value]) => (
            <article key={label} className="glass-panel rounded-2xl p-5">
              <p className="text-xs uppercase tracking-[0.13em] text-steel">{label}</p>
              <p className="story-title mt-3 text-4xl">{value}</p>
            </article>
          ))}
        </section>

        <section className="glass-panel rounded-2xl p-5">
          <h2 className="story-title text-2xl">Recent Product Updates</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-steel">
                  <th className="px-3 py-2">Product</th>
                  <th className="px-3 py-2">Category</th>
                  <th className="px-3 py-2">Price</th>
                  <th className="px-3 py-2">Stock</th>
                  <th className="px-3 py-2">Visibility</th>
                </tr>
              </thead>
              <tbody>
                {latestProducts.map((product) => (
                  <tr key={product.id} className="border-b border-white/5">
                    <td className="px-3 py-2 text-white">{product.product_name}</td>
                    <td className="px-3 py-2 text-steel">{product.category}</td>
                    <td className="px-3 py-2">${product.price.toString()}</td>
                    <td className="px-3 py-2">{product.stock}</td>
                    <td className="px-3 py-2">{product.visible ? "Visible" : "Hidden"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <HomepageContentEditor
          initialContent={{
            hero_title: homepageContent.hero_title,
            hero_subtitle: homepageContent.hero_subtitle,
            hero_cta_label: homepageContent.hero_cta_label,
            hero_cta_link: homepageContent.hero_cta_link,
            pricing_headline: homepageContent.pricing_headline
          }}
        />
      </div>
    </AdminShell>
  );
}
