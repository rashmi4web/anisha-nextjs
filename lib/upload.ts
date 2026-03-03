import path from "path";
import fs from "fs/promises";
import crypto from "crypto";
import sharp from "sharp";

export const STORAGE_ROOT = path.join(process.cwd(), "storage");
export const BOOK_PDF_DIR = path.join(STORAGE_ROOT, "books", "pdfs");
export const BOOK_IMG_DIR = path.join(STORAGE_ROOT, "books", "images");

async function ensureDirs() {
  await fs.mkdir(BOOK_PDF_DIR, { recursive: true });
  await fs.mkdir(BOOK_IMG_DIR, { recursive: true });
}

export function safeExt(filename: string) {
  const ext = path.extname(filename || "").toLowerCase();
  return ext.replace(/[^a-z0-9.]/g, "");
}

export function randomName(ext: string) {
  return `${crypto.randomUUID()}${ext}`;
}

export async function savePdf(file: File) {
  await ensureDirs();

  const ext = safeExt(file.name);
  if (ext !== ".pdf") throw new Error("Only PDF is allowed.");

  const filename = randomName(ext);
  const absPath = path.join(BOOK_PDF_DIR, filename);

  const buf = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(absPath, buf);

  return `books/pdfs/${filename}`;
}

export async function saveBookImage(file: File) {
  await ensureDirs();

  const ext = safeExt(file.name);
  const allowed = [".jpg", ".jpeg", ".png", ".webp", ".svg"];
  if (!allowed.includes(ext)) {
    throw new Error("Allowed image types: jpg, jpeg, png, webp, svg");
  }

  const buf = Buffer.from(await file.arrayBuffer());

  // SVG: store as-is (no resizing)
  if (ext === ".svg") {
    const filename = randomName(".svg");
    const absPath = path.join(BOOK_IMG_DIR, filename);
    await fs.writeFile(absPath, buf);
    return `books/images/${filename}`;
  }

  // Raster images: resize to 800x1200 without distortion (contain + padding)
  const filename = randomName(".jpg");
  const absPath = path.join(BOOK_IMG_DIR, filename);

  await sharp(buf)
    .resize(800, 1200, {
      fit: "contain",
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    })
    .jpeg({ quality: 100 })
    .toFile(absPath);

  return `books/images/${filename}`;
}

export async function deleteStoredFile(relativePath: string) {
  if (!relativePath) return;

  const absPath = path.join(STORAGE_ROOT, relativePath);
  try {
    await fs.unlink(absPath);
  } catch {
    // ignore
  }
}
