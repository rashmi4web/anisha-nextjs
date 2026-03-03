"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deleteStoredFile, saveBookImage, savePdf } from "@/lib/upload";

function isUniqueError(e: any) {
  return e?.code === "P2002";
}

function toInt(v: any) {
  const n = Number(String(v || "").trim());
  return Number.isFinite(n) ? n : null;
}

function toStr(v: any) {
  const s = String(v ?? "").trim();
  return s.length ? s : null;
}

function toBool(v: any) {
  return v === "on" || v === "true" || v === "1";
}

function toFloat(v: any) {
  const s = String(v ?? "").trim();
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export async function createBook(formData: FormData) {
  const subjectId = toInt(formData.get("subject_id"));
  const publisherId = toInt(formData.get("publisher_id"));

  const isbn = String(formData.get("isbn") || "").trim();
  const eisbnRaw = String(formData.get("eisbn") || "").trim();
  const eisbn = eisbnRaw || isbn;

  const title = String(formData.get("title") || "").trim();
  const authorName = String(formData.get("author_name") || "").trim();

  if (!subjectId) redirect("/admin/books/new?error=" + encodeURIComponent("Subject is required."));
  if (!publisherId) redirect("/admin/books/new?error=" + encodeURIComponent("Publisher is required."));
  if (!isbn) redirect("/admin/books/new?error=" + encodeURIComponent("ISBN is required."));
  if (!title) redirect("/admin/books/new?error=" + encodeURIComponent("Book title is required."));
  if (!authorName) redirect("/admin/books/new?error=" + encodeURIComponent("Author name is required."));

  const publishYear = toInt(formData.get("publish_year"));
  const binding = toStr(formData.get("binding"));
  const language = toStr(formData.get("language"));
  const pages = toInt(formData.get("pages"));

  const mrpVal = toFloat(formData.get("mrp"));
  const discVal = toFloat(formData.get("discounted_price"));

  if (mrpVal !== null && discVal !== null && discVal > mrpVal) {
    redirect("/admin/books/new?error=" + encodeURIComponent("Discounted price must be less than or equal to MRP."));
  }

  const about = toStr(formData.get("about"));
  const contents = toStr(formData.get("contents"));

  const forthcoming = toBool(formData.get("forthcoming"));
  const newRelease = toBool(formData.get("new_release"));

  const metaTitle = toStr(formData.get("meta_title")) || title;
  const metaDescription = toStr(formData.get("meta_description"));
  const metaKeywords = toStr(formData.get("meta_keywords"));

  const imageFile = formData.get("image") as File | null;
  const pdfFile = formData.get("pdf") as File | null;

  let imagePath: string | null = null;
  let pdfPath: string | null = null;

  try {
    if (imageFile && imageFile.size > 0) imagePath = await saveBookImage(imageFile);
    if (pdfFile && pdfFile.size > 0) pdfPath = await savePdf(pdfFile);

    await prisma.book.create({
      data: {
        subjectId,
        publisherId,
        isbn,
        eisbn,

        title,
        authorName,
        publishYear: publishYear ?? undefined,
        binding: binding ?? undefined,
        language: language ?? undefined,
        pages: pages ?? undefined,

        mrp: mrpVal !== null ? String(mrpVal) : undefined,
        discountedPrice: discVal !== null ? String(discVal) : undefined,

        about: about ?? undefined,
        contents: contents ?? undefined,

        imagePath: imagePath ?? undefined,
        pdfPath: pdfPath ?? undefined,

        forthcoming,
        newRelease,

        metaTitle,
        metaDescription: metaDescription ?? undefined,
        metaKeywords: metaKeywords ?? undefined,

        isActive: true,
      },
    });
  } catch (e: any) {
    if (imagePath) await deleteStoredFile(imagePath);
    if (pdfPath) await deleteStoredFile(pdfPath);

    if (isUniqueError(e)) {
      redirect("/admin/books/new?error=" + encodeURIComponent("ISBN / eISBN already exists."));
    }
    throw e;
  }

  revalidatePath("/admin/books");
  redirect("/admin/books?success=" + encodeURIComponent("Book added successfully."));
}

export async function updateBook(id: number, formData: FormData) {
  const subjectId = toInt(formData.get("subject_id"));
  const publisherId = toInt(formData.get("publisher_id"));

  const isbn = String(formData.get("isbn") || "").trim();
  const eisbnRaw = String(formData.get("eisbn") || "").trim();
  const eisbn = eisbnRaw || isbn;

  const title = String(formData.get("title") || "").trim();
  const authorName = String(formData.get("author_name") || "").trim();

  if (!subjectId) redirect(`/admin/books/${id}/edit?error=` + encodeURIComponent("Subject is required."));
  if (!publisherId) redirect(`/admin/books/${id}/edit?error=` + encodeURIComponent("Publisher is required."));
  if (!isbn) redirect(`/admin/books/${id}/edit?error=` + encodeURIComponent("ISBN is required."));
  if (!title) redirect(`/admin/books/${id}/edit?error=` + encodeURIComponent("Book title is required."));
  if (!authorName) redirect(`/admin/books/${id}/edit?error=` + encodeURIComponent("Author name is required."));

  const publishYear = toInt(formData.get("publish_year"));
  const binding = toStr(formData.get("binding"));
  const language = toStr(formData.get("language"));
  const pages = toInt(formData.get("pages"));

  const mrpVal = toFloat(formData.get("mrp"));
  const discVal = toFloat(formData.get("discounted_price"));

  if (mrpVal !== null && discVal !== null && discVal > mrpVal) {
    redirect(`/admin/books/${id}/edit?error=` + encodeURIComponent("Discounted price must be less than or equal to MRP."));
  }

  const about = toStr(formData.get("about"));
  const contents = toStr(formData.get("contents"));

  const forthcoming = toBool(formData.get("forthcoming"));
  const newRelease = toBool(formData.get("new_release"));

  const metaTitle = toStr(formData.get("meta_title")) || title;
  const metaDescription = toStr(formData.get("meta_description"));
  const metaKeywords = toStr(formData.get("meta_keywords"));

  const imageFile = formData.get("image") as File | null;
  const pdfFile = formData.get("pdf") as File | null;

  const existing = await prisma.book.findUnique({
    where: { id },
    select: { imagePath: true, pdfPath: true },
  });

  if (!existing) redirect("/admin/books?error=" + encodeURIComponent("Book not found."));

  let newImagePath: string | null = null;
  let newPdfPath: string | null = null;

  try {
    if (imageFile && imageFile.size > 0) newImagePath = await saveBookImage(imageFile);
    if (pdfFile && pdfFile.size > 0) newPdfPath = await savePdf(pdfFile);

    await prisma.book.update({
      where: { id },
      data: {
        subjectId,
        publisherId,
        isbn,
        eisbn,

        title,
        authorName,
        publishYear: publishYear ?? null,
        binding: binding ?? null,
        language: language ?? null,
        pages: pages ?? null,

        mrp: mrpVal !== null ? String(mrpVal) : null,
        discountedPrice: discVal !== null ? String(discVal) : null,

        about: about ?? null,
        contents: contents ?? null,

        imagePath: newImagePath ?? existing.imagePath ?? null,
        pdfPath: newPdfPath ?? existing.pdfPath ?? null,

        forthcoming,
        newRelease,

        metaTitle,
        metaDescription: metaDescription ?? null,
        metaKeywords: metaKeywords ?? null,
      },
    });

    if (newImagePath && existing?.imagePath) await deleteStoredFile(existing.imagePath);
    if (newPdfPath && existing?.pdfPath) await deleteStoredFile(existing.pdfPath);
  } catch (e: any) {
    if (newImagePath) await deleteStoredFile(newImagePath);
    if (newPdfPath) await deleteStoredFile(newPdfPath);

    if (isUniqueError(e)) {
      redirect(`/admin/books/${id}/edit?error=` + encodeURIComponent("ISBN / eISBN already exists."));
    }
    throw e;
  }

  revalidatePath("/admin/books");
  redirect("/admin/books?success=" + encodeURIComponent("Book information updated successfully."));
}

export async function deleteBook(id: number) {
  const book = await prisma.book.findUnique({
    where: { id },
    select: { imagePath: true, pdfPath: true },
  });

  if (!book) {
    redirect("/admin/books?error=" + encodeURIComponent("Book not found."));
  }

  await prisma.book.delete({ where: { id } });

  // delete stored files after DB delete
  if (book.imagePath) await deleteStoredFile(book.imagePath);
  if (book.pdfPath) await deleteStoredFile(book.pdfPath);

  revalidatePath("/admin/books");
  redirect("/admin/books?success=" + encodeURIComponent("Book deleted successfully."));
}
