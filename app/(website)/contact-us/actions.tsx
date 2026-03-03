"use server";

import { cookies } from "next/headers";
import { getSiteSetting } from "@/lib/site";
import { getMailer } from "@/lib/mailer";

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export async function sendContactForm(_: any, formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const captcha = String(formData.get("captcha") || "").trim();

  if (!name || !email || !message || !captcha) {
    return { ok: false, msg: "Please fill all required fields." };
  }
  if (!isEmail(email)) {
    return { ok: false, msg: "Please enter a valid email address." };
  }

  // captcha validate
  const cookieCaptcha = cookies().get("captcha_code")?.value || "";
  if (!cookieCaptcha || captcha !== cookieCaptcha) {
    return { ok: false, msg: "Invalid captcha code. Please try again." };
  }

  const setting = await getSiteSetting();
  const adminEmail = setting?.emailAddress;

  if (!adminEmail) {
    return { ok: false, msg: "Admin email is not configured in Settings." };
  }

  try {
    const { transporter, from } = getMailer();

    const subject = `Contact Us Form - ${name}`;
    const html = `
      <h3>New Contact Us Enquiry</h3>
      <p><b>Name:</b> ${escapeHtml(name)}</p>
      <p><b>Email:</b> ${escapeHtml(email)}</p>
      <p><b>Phone:</b> ${escapeHtml(phone)}</p>
      <p><b>Message:</b><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
    `;

    await transporter.sendMail({
      from,
      to: adminEmail,
      replyTo: email,
      subject,
      html,
    });

    // clear captcha after success (optional)
    cookies().set("captcha_code", "", { path: "/", maxAge: 0 });

    return { ok: true, msg: "Thank you! Your message has been sent successfully." };
  } catch (e: any) {
    return { ok: false, msg: "Failed to send message. Please try again later." };
  }
}

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
