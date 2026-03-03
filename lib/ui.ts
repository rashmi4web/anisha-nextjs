export function formatDate(dt: string | Date | null | undefined) {
  if (!dt) return "";
  const d = typeof dt === "string" ? new Date(dt) : dt;
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString();
}

export function accessRightsLabel(v: string) {
  switch (v) {
    case "IP_BASED": return "IP based";
    case "LOGIN_BASED": return "Login based";
    case "BOTH": return "Both";
    default: return v;
  }
}
