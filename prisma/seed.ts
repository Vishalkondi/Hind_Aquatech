import { prisma } from "../lib/prisma";

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: "Sand Filter",
        slug: "sand-filter",
        category: "Filters",
        image: "/images/sand-filter.jpg",
        price: 12000,
        description: "Removes dirt and suspended particles",
      },
      {
        name: "RO System",
        slug: "ro-system",
        category: "RO",
        image: "/images/ro.jpg",
        price: 25000,
        description: "Advanced reverse osmosis purification system",
      },
      {
        name: "Carbon Filter",
        slug: "carbon-filter",
        category: "Filters",
        image: "/images/carbon-filter.jpg",
        price: 8000,
        description: "Removes chlorine and odor",
      },
    ],
  });

  console.log("✅ Seed data inserted");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });