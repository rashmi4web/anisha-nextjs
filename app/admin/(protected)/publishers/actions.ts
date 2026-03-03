"use server";

import { prisma } from "@/lib/db";
import { makeSlug } from "@/lib/slug";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function isUniqueError(e: any) {
  return e?.code === "P2002";
}

export async function createPublisher(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  if (!name) redirect("/admin/publishers/new?error=" + encodeURIComponent("Name is required"));

  try {
    await prisma.publisher.create({
      data: {
        name,
        slug: makeSlug(name),
        isActive: true,
      },
    });
  } catch (e: any) {
    if (isUniqueError(e)) {
      redirect("/admin/publishers/new?error=" + encodeURIComponent("Publisher already exists."));
    }
    throw e;
  }

  revalidatePath("/admin/publishers");
  redirect("/admin/publishers?success=" + encodeURIComponent("Publisher added successfully."));
}

export async function updatePublisher(id: number, formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  if (!name) redirect(`/admin/publishers/${id}/edit?error=` + encodeURIComponent("Name is required"));

  try {
    await prisma.publisher.update({
      where: { id },
      data: {
        name,
        slug: makeSlug(name),
      },
    });
  } catch (e: any) {
    if (isUniqueError(e)) {
      redirect(`/admin/publishers/${id}/edit?error=` + encodeURIComponent("Publisher already exists."));
    }
    throw e;
  }

  revalidatePath("/admin/publishers");
  redirect("/admin/publishers?success=" + encodeURIComponent("Publisher updated successfully."));
}

export async function deletePublisher(id: number) {
  await prisma.publisher.delete({ where: { id } });

  revalidatePath("/admin/publishers");
  redirect("/admin/publishers?success=" + encodeURIComponent("Publisher deleted successfully."));
}
