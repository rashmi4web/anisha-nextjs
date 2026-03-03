import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth-guard";

function getId(req: Request) {
  const parts = new URL(req.url).pathname.split("/");
  return Number(parts[parts.length - 1]);
}

export async function GET(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const id = getId(req);
  if (!id) return NextResponse.json({ message: "Invalid id" }, { status: 400 });

  const row = await prisma.university.findUnique({ where: { id } });
  if (!row) return NextResponse.json({ message: "Not found" }, { status: 404 });

  return NextResponse.json(row);
}

export async function PUT(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const id = getId(req);
  if (!id) return NextResponse.json({ message: "Invalid id" }, { status: 400 });

  const body = await req.json();

  const name = String(body.name || "").trim();
  const username = String(body.username || "").trim();
  const password = String(body.password || "").trim();

  if (!name) return NextResponse.json({ message: "University name is required" }, { status: 400 });
  if (!username) return NextResponse.json({ message: "Username is required" }, { status: 400 });

  const data: any = {
    name,
    address: String(body.address || "").trim() || null,
    city: String(body.city || "").trim() || null,
    state: String(body.state || "").trim() || null,
    country: String(body.country || "").trim() || null,
    postalCode: String(body.postalCode || "").trim() || null,

    contactPerson: String(body.contactPerson || "").trim() || null,
    email: String(body.email || "").trim() || null,
    mobile: String(body.mobile || "").trim() || null,

    username,
    accessRights: body.accessRights || "LOGIN_BASED",
    isActive: body.isActive ?? true,
  };

  if (password) {
    if (password.length < 6)
      return NextResponse.json({ message: "Password must be at least 6 characters" }, { status: 400 });
    data.passwordHash = await bcrypt.hash(password, 10);
  }

  try {
    await prisma.university.update({ where: { id }, data });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    if (e?.code === "P2002") {
      return NextResponse.json({ message: "Username/Email already exists" }, { status: 409 });
    }
    return NextResponse.json({ message: "Failed to update university" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const id = getId(req);
  if (!id) return NextResponse.json({ message: "Invalid id" }, { status: 400 });

  await prisma.university.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
