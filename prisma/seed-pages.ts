import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const pages = [
    { key: "home", name: "Home" },
    { key: "about", name: "About Us" },
    { key: "books", name: "Books" },
    { key: "distributors", name: "Distributors" },
    { key: "terms", name: "Terms & Conditions" },
    { key: "privacy", name: "Privacy Policy" },
    { key: "contact", name: "Contact Us" },
  ];

  for (const p of pages) {
    await prisma.page.upsert({
      where: { key: p.key },
      update: {},
      create: {
        key: p.key,
        name: p.name,
        title: p.name,
        contents: "",
        metaTitle: p.name,
        metaDescription: "",
        metaKeywords: "",
        isActive: true,
      },
    });
  }

  console.log("✅ Pages ensured.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
