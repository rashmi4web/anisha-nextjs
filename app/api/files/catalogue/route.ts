import path from "path";
import fs from "fs/promises";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";

function contentTypeByExt(ext: string) {
  switch (ext) {
    case ".pdf":
      return "application/pdf";
    case ".xls":
      return "application/vnd.ms-excel";
    case ".xlsx":
      return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    case ".csv":
      return "text/csv";
    default:
      return "application/octet-stream";
  }
}

export async function GET() {
  const settings = await prisma.siteSetting.findFirst();
  if (!settings?.cataloguePath) {
    return NextResponse.json({ message: "No catalogue uploaded." }, { status: 404 });
  }

  const abs = path.join(process.cwd(), settings.cataloguePath);
  let buf: Buffer;
  try {
    buf = await fs.readFile(abs);
  } catch {
    return NextResponse.json({ message: "Catalogue file missing." }, { status: 404 });
  }

  const ext = path.extname(abs).toLowerCase();
  const ct = contentTypeByExt(ext);

  const filename = `catalogue${ext}`;

  return new NextResponse(buf, {
    headers: {
      "Content-Type": ct,
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
