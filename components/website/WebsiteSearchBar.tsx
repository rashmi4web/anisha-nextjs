"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function WebsiteSearchBar() {
  const router = useRouter();
  const [q, setQ] = useState("");

  function go() {
    const query = q.trim();
    router.push(query ? `/books?search=${encodeURIComponent(query)}` : `/books`);
  }

  return (
    <div className="pe-2 flex align-middle rounded-sm border border-neutral-400">
      <input
        className="form-control border-0 w-100"
        placeholder="Search by title, author, subject, content..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") go();
        }}
      />
      <button className="p-2 btn" type="button" onClick={go} aria-label="Search">
        <i className="bi bi-search"></i>
      </button>
    </div>
  );
}
