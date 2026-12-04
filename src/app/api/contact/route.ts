import { NextResponse } from "next/server";
import { interests } from "@/content/site";

type Enquiry = {
  name: string;
  company: string;
  email: string;
  interest: string;
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const enquiry: Enquiry = {
    name: str(body.name, 200),
    company: str(body.company, 200),
    email: str(body.email, 320),
    interest: str(body.interest, 100),
    message: str(body.message, 5000),
  };

  if (!enquiry.name || !enquiry.message) {
    return NextResponse.json({ error: "Please fill in your name and a message." }, { status: 400 });
  }
  if (!EMAIL_RE.test(enquiry.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!(interests as readonly string[]).includes(enquiry.interest)) {
    enquiry.interest = interests[0];
  }

  // TODO: deliver the enquiry (email via Resend/SMTP, a CRM, or an Odoo lead via XML-RPC).
  console.info("[contact] new enquiry", { ...enquiry, message: `${enquiry.message.length} chars` });

  return NextResponse.json({ ok: true });
}
