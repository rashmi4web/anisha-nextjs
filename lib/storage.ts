import path from "path";
import fs from "fs/promises";

/*
|--------------------------------------------------------------------------
| ROOT FOLDERS
|--------------------------------------------------------------------------
*/

export const STORAGE_ROOT = path.join(process.cwd(), "storage");

/*
|--------------------------------------------------------------------------
| BOOK STORAGE (Existing)
|--------------------------------------------------------------------------
*/

export const BOOKS_ROOT = path.join(STORAGE_ROOT, "books");
export const IMG_DIR = path.join(BOOKS_ROOT, "images");
export const PDF_DIR = path.join(BOOKS_ROOT, "pdfs");

/*
|--------------------------------------------------------------------------
| HOME SLIDER STORAGE (New)
|--------------------------------------------------------------------------
*/

export const SLIDER_DIR = path.join(STORAGE_ROOT, "home-slider");

/*
|--------------------------------------------------------------------------
| SETTINGS STORAGE (New)
|--------------------------------------------------------------------------
*/

export const SETTINGS_DIR = path.join(STORAGE_ROOT, "settings");

/*
|--------------------------------------------------------------------------
| Ensure All Required Directories Exist
|--------------------------------------------------------------------------
*/

export async function ensureStorageDirs() {
  await fs.mkdir(IMG_DIR, { recursive: true });
  await fs.mkdir(PDF_DIR, { recursive: true });
  await fs.mkdir(SLIDER_DIR, { recursive: true });
  await fs.mkdir(SETTINGS_DIR, { recursive: true });
}

/*
|--------------------------------------------------------------------------
| Generic Helpers (New)
|--------------------------------------------------------------------------
*/

/**
 * Ensure a specific directory exists
 */
export async function ensureDir(dirPath: string) {
  await fs.mkdir(dirPath, { recursive: true });
}

/**
 * Sanitize file extension
 */
export function safeExt(filename: string) {
  const ext = path.extname(filename || "").toLowerCase();
  return ext.replace(/[^a-z0-9.]/g, "");
}

/**
 * Generate unique filename
 */
export function uniqueName(prefix: string, ext: string) {
  const ts = Date.now();
  const rand = Math.random().toString(16).slice(2);
  return `${prefix}-${ts}-${rand}${ext}`;
}
