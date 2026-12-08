import { Resend } from "resend";
import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseContact } from "@/lib/enquiry-contact";

const resend = new Resend(process.env.RESEND_API_KEY);

function isSingleLine(value: unknown, limit: number): value is string {
  return typeof value === "string" && value.length <= limit && !!value.trim() && !/[\r\n]/.test(value);
}

function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid enquiry." }, { status: 400 });
  }

  const { name, message, company } = body;
  if (!isSingleLine(name, 120) || typeof message !== "string" || !message.trim() ||
      message.length > 9000 || (company !== undefined && company !== "" && !isSingleLine(company, 200))) {
    return NextResponse.json({ error: "Check your name and project details." }, { status: 400 });
  }

  // Previously loaded forms send an email field and encode phone contacts in the address.
  const legacy = body.contactMethod === undefined && body.contact === undefined;
  const oldPhone = legacy && typeof body.email === "string" && /^phone-(\d{10,15})@nexfound\.in$/.exec(body.email);
  const contact = parseContact(legacy ? (oldPhone ? oldPhone[1] : body.email) : body.contact);
  if (!contact || (!legacy && contact.method !== body.contactMethod)) {
    return NextResponse.json({ error: "Enter a valid contact address or number." }, { status: 400 });
  }

  try {
    const template = await readFile(path.join(process.cwd(), "src/app/api/contact/email-template.html"), "utf8");
    const isEmail = contact.method === "email";
    const fields: Record<string, string> = {
      name: name.trim(),
      message: message.trim(),
      company: company?.trim() || "",
      contactLabel: isEmail ? "Email" : "WhatsApp",
      contactValue: contact.value,
      contactLink: isEmail ? "mailto:" + encodeURIComponent(contact.value) : "https://wa.me/" + contact.value.slice(1),
      replyAction: isEmail ? "Reply by email" : "Reply on WhatsApp",
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    };
    const html = template
      .replace(/{{#company}}([\s\S]*?){{\/company}}/, (_, section) => fields.company ? section : "")
      .replace(/{{(\w+)}}/g, (_, key: string) => escapeHtml(fields[key]));

    const { data, error } = await resend.emails.send({
      from: "Nexfound Contact Form <hello@send.nexfound.in>",
      to: [process.env.CONTACT_EMAIL || "hello@nexfound.in"],
      ...(isEmail && { replyTo: contact.value }),
      subject: `New project enquiry from ${fields.name}`,
      html,
    });
    if (error) throw new Error("Email delivery failed");
    return NextResponse.json({ success: true, id: data?.id });
  } catch {
    return NextResponse.json({ error: "Could not send your enquiry." }, { status: 500 });
  }
}
