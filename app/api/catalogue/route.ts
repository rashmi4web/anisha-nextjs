import { NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import { getSiteSetting } from "@/lib/site";

export const runtime = "nodejs";

const ROOT = path.join(process.cwd(), "storage");

function safeJoin(rel: string) {
  let p = rel.replaceAll("\\", "/").trim();
  if (p.startsWith("/")) p = p.slice(1);
  if (p.startsWith("storage/")) p = p.slice("storage/".length);
  const filePath = path.join(ROOT, p);
  const normalized = path.normalize(filePath);
  if (!normalized.startsWith(ROOT)) return null;
  return normalized;
}

export async function GET() {
  const setting = await getSiteSetting();
  const rel = setting?.cataloguePath;

  if (!rel) {
    return NextResponse.json({ error: "Catalogue not uploaded." }, { status: 404 });
  }

  const filePath = safeJoin(rel);
  if (!filePath) {
    return NextResponse.json({ error: "Invalid catalogue path." }, { status: 400 });
  }

  try {
    const data = await fs.readFile(filePath);

    const ext = path.extname(filePath).toLowerCase();
    const contentType =
      ext === ".pdf"
        ? "application/pdf"
        : ext === ".xlsx"
        ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        : ext === ".xls"
        ? "application/vnd.ms-excel"
        : ext === ".csv"
        ? "text/csv"
        : "application/octet-stream";

    const filename = path.basename(filePath);

    return new NextResponse(data, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Catalogue file not found." }, { status: 404 });
  }
}
