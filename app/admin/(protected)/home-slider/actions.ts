"use server";

import path from "path";
import fs from "fs/promises";
import sharp from "sharp";
import { prisma } from "@/lib/db";
import { ensureDir, safeExt, uniqueName, SLIDER_DIR } from "@/lib/storage";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const WIDTH = 1385;
const HEIGHT = 400;

function isImage(ext: string) {
  return [".jpg", ".jpeg", ".png", ".webp"].includes(ext);
}

function rethrowIfRedirect(e: any) {
  if (e?.digest === "NEXT_REDIRECT" || e?.message === "NEXT_REDIRECT") throw e;
  if (typeof e?.message === "string" && e.message.includes("NEXT_REDIRECT")) throw e;
}

export async function uploadSliderImage(formData: FormData) {
  try {
    const file = formData.get("image") as File | null;
    if (!file || !file.name) {
      redirect("/admin/home-slider?error=" + encodeURIComponent("Please select an image."));
    }

    const ext = safeExt(file.name);
    if (!isImage(ext)) {
      redirect(
        "/admin/home-slider?error=" +
          encodeURIComponent("Only JPG, PNG or WEBP images are allowed.")
      );
    }

    await ensureDir(SLIDER_DIR);

    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = uniqueName("slider", ".jpg");
    const outPath = path.join(SLIDER_DIR, filename);

    await sharp(buffer)
      .resize(WIDTH, HEIGHT, { fit: "cover" })
      .jpeg({ quality: 85 })
      .toFile(outPath);

    const max = await prisma.homeSlider.aggregate({ _max: { sortOrder: true } });
    const nextSort = (max._max.sortOrder ?? 0) + 1;

    await prisma.homeSlider.create({
      data: {
        imagePath: `storage/home-slider/${filename}`,
        sortOrder: nextSort,
        isActive: true,
      },
    });

    revalidatePath("/admin/home-slider");
    redirect("/admin/home-slider?success=" + encodeURIComponent("Slider image uploaded successfully."));
  } catch (e: any) {
    rethrowIfRedirect(e);
    redirect("/admin/home-slider?error=" + encodeURIComponent(e?.message || "Upload failed."));
  }
}

export async function deleteSliderImage(id: number) {
  try {
    const row = await prisma.homeSlider.findUnique({ where: { id } });
    if (!row) {
      redirect("/admin/home-slider?error=" + encodeURIComponent("Slider image not found."));
    }

    const abs = path.join(process.cwd(), row.imagePath);
    try {
      await fs.unlink(abs);
    } catch {}

    await prisma.homeSlider.delete({ where: { id } });

    // Re-pack sort order
    const all = await prisma.homeSlider.findMany({ orderBy: { sortOrder: "asc" } });
    for (let i = 0; i < all.length; i++) {
      await prisma.homeSlider.update({
        where: { id: all[i].id },
        data: { sortOrder: i + 1 },
      });
    }

    revalidatePath("/admin/home-slider");
    redirect("/admin/home-slider?success=" + encodeURIComponent("Slider image removed successfully."));
  } catch (e: any) {
    rethrowIfRedirect(e);
    redirect("/admin/home-slider?error=" + encodeURIComponent(e?.message || "Remove failed."));
  }
}

export async function moveSliderUp(formData: FormData) {
  try {
    const id = Number(formData.get("id"));
    if (!id) {
      redirect("/admin/home-slider?error=" + encodeURIComponent("Invalid slider row."));
    }

    const current = await prisma.homeSlider.findUnique({ where: { id } });
    if (!current) {
      redirect("/admin/home-slider?error=" + encodeURIComponent("Slider image not found."));
    }

    const prev = await prisma.homeSlider.findFirst({
      where: { sortOrder: { lt: current.sortOrder } },
      orderBy: { sortOrder: "desc" },
    });

    if (!prev) {
      redirect("/admin/home-slider?error=" + encodeURIComponent("Already at top."));
    }

    await prisma.$transaction([
      prisma.homeSlider.update({ where: { id: current.id }, data: { sortOrder: prev.sortOrder } }),
      prisma.homeSlider.update({ where: { id: prev.id }, data: { sortOrder: current.sortOrder } }),
    ]);

    revalidatePath("/admin/home-slider");
    redirect("/admin/home-slider?success=" + encodeURIComponent("Sequence updated successfully."));
  } catch (e: any) {
    rethrowIfRedirect(e);
    redirect("/admin/home-slider?error=" + encodeURIComponent(e?.message || "Move up failed."));
  }
}

export async function moveSliderDown(formData: FormData) {
  try {
    const id = Number(formData.get("id"));
    if (!id) {
      redirect("/admin/home-slider?error=" + encodeURIComponent("Invalid slider row."));
    }

    const current = await prisma.homeSlider.findUnique({ where: { id } });
    if (!current) {
      redirect("/admin/home-slider?error=" + encodeURIComponent("Slider image not found."));
    }

    const next = await prisma.homeSlider.findFirst({
      where: { sortOrder: { gt: current.sortOrder } },
      orderBy: { sortOrder: "asc" },
    });

    if (!next) {
      redirect("/admin/home-slider?error=" + encodeURIComponent("Already at bottom."));
    }

    await prisma.$transaction([
      prisma.homeSlider.update({ where: { id: current.id }, data: { sortOrder: next.sortOrder } }),
      prisma.homeSlider.update({ where: { id: next.id }, data: { sortOrder: current.sortOrder } }),
    ]);

    revalidatePath("/admin/home-slider");
    redirect("/admin/home-slider?success=" + encodeURIComponent("Sequence updated successfully."));
  } catch (e: any) {
    rethrowIfRedirect(e);
    redirect("/admin/home-slider?error=" + encodeURIComponent(e?.message || "Move down failed."));
  }
}
