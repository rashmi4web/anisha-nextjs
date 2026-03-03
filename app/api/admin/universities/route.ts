// app/api/admin/universities/route.ts
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth-guard";
import { PAGE_SIZE, calcSkip, toInt } from "@/lib/pagination";

export async function GET(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  const page = toInt(searchParams.get("page"), 1);

  const where = q
    ? {
        OR: [
          { name: { contains: q } },
          { address: { contains: q } },
          { contactPerson: { contains: q } },
          { email: { contains: q } },
          { mobile: { contains: q } },
        ],
      }
    : {};

  const [total, rows] = await Promise.all([
    prisma.university.count({ where }),
    prisma.university.findMany({
      where,
      orderBy: { id: "desc" },
      skip: calcSkip(page),
      take: PAGE_SIZE,
      select: {
        id: true,
        name: true,
        city: true,
        state: true,
        country: true,
        contactPerson: true,
        email: true,
        mobile: true,
        accessRights: true,
        isActive: true,
        createdAt: true,
      },
    }),
  ]);

  return NextResponse.json({ page, pageSize: PAGE_SIZE, total, rows });
}

export async function POST(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const body = await req.json();

  const name = String(body.name || "").trim();
  const username = String(body.username || "").trim();
  const password = String(body.password || "").trim();

  if (!name) return NextResponse.json({ message: "University name is required" }, { status: 400 });
  if (!username) return NextResponse.json({ message: "Username is required" }, { status: 400 });
  if (password.length < 6)
    return NextResponse.json({ message: "Password must be at least 6 characters" }, { status: 400 });

  const passwordHash = await bcrypt.hash(password, 10);

  try {
    const created = await prisma.university.create({
      data: {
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
        passwordHash,
        accessRights: body.accessRights || "LOGIN_BASED",
        isActive: body.isActive ?? true,
      },
      select: { id: true },
    });

    return NextResponse.json({ id: created.id });
  } catch (e: any) {
    if (e?.code === "P2002") {
      return NextResponse.json({ message: "Username/Email already exists" }, { status: 409 });
    }
    return NextResponse.json({ message: "Failed to create university" }, { status: 500 });
  }
}
