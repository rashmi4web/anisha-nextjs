import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth-guard";

function getParams(req: Request) {
  const parts = new URL(req.url).pathname.split("/");
  const assignId = Number(parts[parts.length - 1]);
  const uid = Number(parts[parts.indexOf("universities") + 1]);
  return { uid, assignId };
}

export async function PUT(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const { uid, assignId } = getParams(req);
  if (!uid || !assignId) return NextResponse.json({ message: "Invalid id" }, { status: 400 });

  const body = await req.json();
  const eisbn = String(body.eisbn || "").trim();
  if (!eisbn) return NextResponse.json({ message: "eISBN is required" }, { status: 400 });

  const book = await prisma.book.findUnique({ where: { eisbn } });
  if (!book) return NextResponse.json({ message: "Book not found for this eISBN" }, { status: 400 });

  try {
    await prisma.universityBook.update({
      where: { id: assignId },
      data: { eisbn },
    });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    if (e?.code === "P2002") {
      return NextResponse.json({ message: "Already assigned to this university" }, { status: 409 });
    }
    return NextResponse.json({ message: "Failed" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const { uid, assignId } = getParams(req);
  if (!uid || !assignId) return NextResponse.json({ message: "Invalid id" }, { status: 400 });

  await prisma.universityBook.delete({ where: { id: assignId } });
  return NextResponse.json({ ok: true });
}
