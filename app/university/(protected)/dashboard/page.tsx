import { prisma } from "@/lib/db";
import { resolveUniversityContext } from "@/lib/university-access";

export const runtime = "nodejs";

export default async function UniversityDashboard() {
  const ctx = await resolveUniversityContext();
  if (!ctx.university) return null;

  const universityId = ctx.university.id;

  const [assignedCount, downloadsCount] = await Promise.all([
    prisma.universityBook.count({ where: { universityId } }),
    prisma.universityDownload.count({ where: { universityId } }),
  ]);

  return (
    <div className="row row-cols-1 row-cols-md-2 mb-3 text-center">
      <div className="col">
        <div className="card mb-4 rounded-3 shadow-sm">
          <div className="text-left p-5 ">
            <h3 className="card-title">Basic Info</h3>
            <div className="py-2"><b>Name:</b> {ctx.university.name}</div>
            <div className="py-2"><b>Email:</b> {ctx.university.email || "-"}</div>
            <div className="py-2"><b>Mobile:</b> {ctx.university.mobile || "-"}</div>
            <div className="py-2"><b>Access Rights:</b> {ctx.university.accessRights}</div>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card mb-4 rounded-3 shadow-sm">
          <div className="text-left p-5">
            <h3 className="card-title">Summary</h3>
            <div className="py-2"><b>Total eBooks Assigned:</b> {assignedCount}</div>
            <div className="py-2"><b>Total Downloads / Opens:</b> {downloadsCount}</div>
            <div className="text-muted py-2">
              Downloads count is the number of times the PDF is opened in the reader.
            </div>
            <div className="py-2">&nbsp;</div>
          </div>
        </div>
      </div>
    </div>
  );
}
