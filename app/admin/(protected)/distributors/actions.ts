"use server";

import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

function ok(msg: string) {
  return redirect(`/admin/distributors?success=${encodeURIComponent(msg)}`);
}
function fail(msg: string) {
  return redirect(`/admin/distributors?error=${encodeURIComponent(msg)}`);
}

export async function createDistributorAction(formData: FormData) {
  try {
    const name = String(formData.get("name") || "").trim();
    const address = String(formData.get("address") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();

    if (!name) return fail("Name is required.");
    if (!email) return fail("Email is required.");

    await prisma.distributor.create({
      data: {
        name,
        address: address || null,
        email,
        phone: phone || null,
        isActive: true,
      },
    });

    revalidatePath("/admin/distributors");
    ok("Distributor added successfully.");
  } catch (e) {
    fail("Failed to add distributor.");
  }
}

export async function updateDistributorAction(formData: FormData) {
  try {
    const id = Number(formData.get("id"));
    const name = String(formData.get("name") || "").trim();
    const address = String(formData.get("address") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();

    if (!id) return fail("Invalid distributor.");
    if (!name) return fail("Name is required.");
    if (!email) return fail("Email is required.");

    await prisma.distributor.update({
      where: { id },
      data: {
        name,
        address: address || null,
        email,
        phone: phone || null,
      },
    });

    revalidatePath("/admin/distributors");
    ok("Distributor updated successfully.");
  } catch (e) {
    fail("Failed to update distributor.");
  }
}

export async function deleteDistributorAction(id: number) {
  try {
    await prisma.distributor.delete({ where: { id } });
    revalidatePath("/admin/distributors");
    ok("Distributor deleted successfully.");
  } catch (e) {
    fail("Failed to delete distributor.");
  }
}
