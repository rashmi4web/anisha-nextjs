import { NextResponse } from "next/server";

export const runtime = "nodejs";

function svg(code: string) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="140" height="44">
  <rect width="140" height="44" fill="#ffffff" stroke="#ffffff"/>
  <text x="14" y="30" font-size="22" font-family="Arial" fill="#000000">${code}</text>
</svg>`;
}

export async function GET() {
  const code = String(Math.floor(10000 + Math.random() * 90000)); // 5 digits
  const res = new NextResponse(svg(code), {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "no-store" },
  });

  // store captcha code in httpOnly cookie for validation
  res.cookies.set("captcha_code", code, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 10 * 60, // 10 minutes
  });

  return res;
}
