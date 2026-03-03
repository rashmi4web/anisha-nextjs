"use server";

import { prisma } from "@/lib/db";
import { makeSlug } from "@/lib/slug";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function isUniqueError(e: any) {
  return e?.code === "P2002";
}

export async function createSubject(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  if (!name) redirect("/admin/subjects/new?error=" + encodeURIComponent("Name is required"));

  try {
    await prisma.subject.create({
      data: {
        name,
        slug: makeSlug(name),
        isActive: true,
      },
    });
  } catch (e: any) {
    if (isUniqueError(e)) {
      redirect("/admin/subjects/new?error=" + encodeURIComponent("Subject already exists."));
    }
    throw e;
  }

  revalidatePath("/admin/subjects");
  redirect("/admin/subjects?success=" + encodeURIComponent("Subject added successfully."));
}

export async function updateSubject(id: number, formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  if (!name) redirect(`/admin/subjects/${id}/edit?error=` + encodeURIComponent("Name is required"));

  try {
    await prisma.subject.update({
      where: { id },
      data: {
        name,
        slug: makeSlug(name),
      },
    });
  } catch (e: any) {
    if (isUniqueError(e)) {
      redirect(`/admin/subjects/${id}/edit?error=` + encodeURIComponent("Subject already exists."));
    }
    throw e;
  }

  revalidatePath("/admin/subjects");
  redirect("/admin/subjects?success=" + encodeURIComponent("Subject updated successfully."));
}

export async function deleteSubject(id: number) {
  await prisma.subject.delete({ where: { id } });

  revalidatePath("/admin/subjects");
  redirect("/admin/subjects?success=" + encodeURIComponent("Subject deleted successfully."));
}