"use client";

import { useState } from "react";

export default function Tabs({
  aboutHtml,
  contentsHtml,
}: {
  aboutHtml: string;
  contentsHtml: string;
}) {
  const [tab, setTab] = useState<"about" | "contents">("about");

  return (
    <div>
      <div className="border-gray-200 flex gap-8">
        <button
          className={`pb-3 text-lg font-medium transition ${tab === "about" ? "py-3 px-4 text-lg font-medium transition bg-[#e3f7ff] text-black"
              : "py-3 px-4 text-gray-600 hover:text-[#00B2FF]" }`}
          type="button"
          onClick={() => setTab("about")}
        >
          About the Book
        </button>
        <button
          className={`pb-3 text-lg font-medium transition ${tab === "contents" ? "py-3 px-4 text-lg font-medium transition bg-[#e3f7ff] text-black"
              : "py-3 px-4 text-gray-600 hover:text-[#00B2FF]" }`}
          type="button"
          onClick={() => setTab("contents")}
        >
          Book Contents
        </button>
      </div>

      <div className="p-4 text-lg font-medium transition bg-[#e3f7ff] text-black">
        {tab === "about" ? (
          <div className="space-y-3 text-gray-700" dangerouslySetInnerHTML={{ __html: aboutHtml }} />
        ) : (
          <div className="space-y-3 text-gray-700" dangerouslySetInnerHTML={{ __html: contentsHtml }} />
        )}
      </div>
    </div>
  );
}
