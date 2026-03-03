"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Resp =
  | { ok: true; matched: false; ip?: string }
  | {
      ok: true;
      matched: true;
      ip: string;
      universityId: number;
      universityName: string;
      accessRights: "IP_BASED" | "LOGIN_BASED" | "BOTH";
    };

export default function IpBypassInfo() {
  const [data, setData] = useState<Resp | null>(null);

  useEffect(() => {
    fetch("/api/university/ip-context", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => setData(j))
      .catch(() => setData({ ok: true, matched: false }));
  }, []);

  if (!data || !data.ok || !data.matched) return null;

  // Show message ONLY for BOTH
  if (data.accessRights !== "BOTH") return null;

  return (
    <div className="alert alert-info rounded-pill text-center">
      You are on the registered IP for <b>{data.universityName}</b>.{" "}
      <Link href="/university/ip-browse" className="text-decoration-underline">
        Click here to browse eBooks without Login
      </Link>
    </div>
  );
}
