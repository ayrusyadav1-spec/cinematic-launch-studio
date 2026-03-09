import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set before seeding");
  }

  const password_hash = await bcrypt.hash(password, 12);

  await prisma.adminUser.upsert({
    where: { email },
    update: { password_hash },
    create: { email, password_hash }
  });

  await prisma.product.createMany({
    data: [
      {
        product_name: "Orbit X1 Studio",
        description: "Flagship edge compute module for high-performance creative and AI teams.",
        price: 4999,
        stock: 25,
        images: ["/images/product-studio.webp"],
        model3dUrl: "/models/product.glb",
        category: "Edge Compute",
        featured: true,
        visible: true
      },
      {
        product_name: "Orbit X1 Core",
        description: "Balanced variant for everyday teams shipping real-time experiences.",
        price: 1999,
        stock: 80,
        images: ["/images/product-core.webp"],
        model3dUrl: "/models/product.glb",
        category: "Core",
        featured: true,
        visible: true
      }
    ],
    skipDuplicates: true
  });

  await prisma.homepageContent.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      hero_title: "Introducing Orbit X1",
      hero_subtitle:
        "A monolithic edge-computing device designed to sit at the center of your digital ecosystem.",
      hero_cta_label: "Watch Product Film",
      hero_cta_link: "#pricing",
      pricing_headline: "Built for teams that ship at speed"
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
