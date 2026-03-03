"use server";

import path from "path";
import fs from "fs/promises";
import { prisma } from "@/lib/db";
import { safeExt, uniqueName, SETTINGS_DIR, ensureDir } from "@/lib/storage";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function isAllowedCatalogue(ext: string) {
  return [".pdf", ".xls", ".xlsx", ".csv"].includes(ext);
}

function rethrowIfRedirect(e: any) {
  if (e?.digest === "NEXT_REDIRECT" || e?.message === "NEXT_REDIRECT") throw e;
  if (typeof e?.message === "string" && e.message.includes("NEXT_REDIRECT")) throw e;
}

export async function saveSettings(formData: FormData) {
  try {
    const companyName = String(formData.get("companyName") || "").trim();
    if (!companyName) {
      redirect("/admin/settings?error=" + encodeURIComponent("Company Name is required."));
    }

    const data = {
      companyName,
      address: String(formData.get("address") || "").trim() || null,
      contactNumber: String(formData.get("contactNumber") || "").trim() || null,
      emailAddress: String(formData.get("emailAddress") || "").trim() || null,
      locationMap: String(formData.get("locationMap") || "").trim() || null,
      facebookUrl: String(formData.get("facebookUrl") || "").trim() || null,
      xUrl: String(formData.get("xUrl") || "").trim() || null,
      instagramUrl: String(formData.get("instagramUrl") || "").trim() || null,
      linkedInUrl: String(formData.get("linkedInUrl") || "").trim() || null,
    };

    const existing = await prisma.siteSetting.findFirst();
    if (!existing) {
      await prisma.siteSetting.create({ data });
    } else {
      await prisma.siteSetting.update({ where: { id: existing.id }, data });
    }

    revalidatePath("/admin/settings");
    redirect("/admin/settings?success=" + encodeURIComponent("Settings updated successfully."));
  } catch (e: any) {
    rethrowIfRedirect(e);
    redirect("/admin/settings?error=" + encodeURIComponent(e?.message || "Failed to save settings."));
  }
}

export async function uploadCatalogue(formData: FormData) {
  try {
    const file = formData.get("catalogue") as File | null;
    if (!file || !file.name) {
      redirect("/admin/settings?error=" + encodeURIComponent("Please select a file."));
    }

    const ext = safeExt(file.name);
    if (!isAllowedCatalogue(ext)) {
      redirect("/admin/settings?error=" + encodeURIComponent("Allowed: PDF, XLS, XLSX, CSV"));
    }

    await ensureDir(SETTINGS_DIR);

    const filename = uniqueName("catalogue", ext);
    const abs = path.join(SETTINGS_DIR, filename);

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(abs, buffer);

    const relPath = `storage/settings/${filename}`;

    const existing = await prisma.siteSetting.findFirst();
    if (!existing) {
      await prisma.siteSetting.create({
        data: { companyName: "Inhouse Publications", cataloguePath: relPath },
      });
    } else {
      if (existing.cataloguePath) {
        const oldAbs = path.join(process.cwd(), existing.cataloguePath);
        try {
          await fs.unlink(oldAbs);
        } catch {}
      }

      await prisma.siteSetting.update({
        where: { id: existing.id },
        data: { cataloguePath: relPath },
      });
    }

    revalidatePath("/admin/settings");
    redirect("/admin/settings?success=" + encodeURIComponent("Catalogue uploaded successfully."));
  } catch (e: any) {
    rethrowIfRedirect(e);
    redirect("/admin/settings?error=" + encodeURIComponent(e?.message || "Failed to upload catalogue."));
  }
}

export async function deleteCatalogue() {
  try {
    const existing = await prisma.siteSetting.findFirst();
    if (!existing?.cataloguePath) {
      redirect("/admin/settings?error=" + encodeURIComponent("No catalogue file found."));
    }

    const abs = path.join(process.cwd(), existing.cataloguePath);
    try {
      await fs.unlink(abs);
    } catch {}

    await prisma.siteSetting.update({
      where: { id: existing.id },
      data: { cataloguePath: null },
    });

    revalidatePath("/admin/settings");
    redirect("/admin/settings?success=" + encodeURIComponent("Catalogue removed successfully."));
  } catch (e: any) {
    rethrowIfRedirect(e);
    redirect("/admin/settings?error=" + encodeURIComponent(e?.message || "Failed to remove catalogue."));
  }
}
