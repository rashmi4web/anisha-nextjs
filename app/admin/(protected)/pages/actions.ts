"use server";

import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function updatePageAction(formData: FormData) {
  const id = Number(formData.get("id") || 0);

  const title = String(formData.get("title") || "").trim();
  const contents = String(formData.get("contents") || "");
  const metaTitle = String(formData.get("metaTitle") || "").trim();
  const metaDescription = String(formData.get("metaDescription") || "").trim();
  const metaKeywords = String(formData.get("metaKeywords") || "").trim();

  // ✅ Validations BEFORE try/catch (so redirect won't be caught)
  if (!id) {
    redirect(`/admin/pages?error=${encodeURIComponent("Invalid page.")}`);
  }

  if (!title) {
    redirect(`/admin/pages?error=${encodeURIComponent("Title is required.")}`);
  }

  try {
    await prisma.page.update({
      where: { id },
      data: {
        title,
        contents,
        metaTitle: metaTitle || null,
        metaDescription: metaDescription || null,
        metaKeywords: metaKeywords || null,
      },
    });

    revalidatePath("/admin/pages");
    revalidatePath(`/admin/pages/${id}/edit`);
  } catch (e: any) {
    console.error("updatePageAction failed:", e);

    const msg =
      typeof e?.message === "string" && e.message.length < 160
        ? e.message
        : "Failed to update page.";

    redirect(`/admin/pages?error=${encodeURIComponent(msg)}`);
  }

  // ✅ Redirect AFTER try/catch
  redirect(`/admin/pages?success=${encodeURIComponent("Page updated successfully.")}`);
}