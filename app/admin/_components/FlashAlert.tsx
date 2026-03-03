"use client";

import { useEffect, useState } from "react";
import { clearFlash, getFlash } from "@/lib/flash";

export default function FlashAlert() {
  const [msg, setMsg] = useState<{ type: string; message: string } | null>(null);

  useEffect(() => {
    const f = getFlash();
    if (f?.message) {
      setMsg(f);
      clearFlash();
    }
  }, []);

  if (!msg) return null;

  return (
    <div className={`alert alert-${msg.type} alert-dismissible fade show`} role="alert">
      {msg.message}
      <button type="button" className="btn-close" onClick={() => setMsg(null)} aria-label="Close"></button>
    </div>
  );
}
