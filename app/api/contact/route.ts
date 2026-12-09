import nodemailer from "nodemailer";

const requiredFields = [
  "name",
  "email",
  "phone",
  "interest",
  "budget",
  "preferredLocation",
  "subject",
] as const;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  const body = payload as Record<string, unknown>;
  const values: Record<string, string> = {};

  for (const field of requiredFields) {
    const value = body[field];
    if (typeof value !== "string" || !value.trim()) {
      return Response.json({ message: `Please provide ${field}.` }, { status: 400 });
    }
    values[field] = value.trim();
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  values.message = message;

  const maxLengths: Record<string, number> = {
    name: 120,
    email: 254,
    phone: 40,
    interest: 80,
    budget: 80,
    preferredLocation: 160,
    subject: 160,
    message: 5000,
  };

  for (const [field, value] of Object.entries(values)) {
    if (value.length > maxLengths[field]) {
      return Response.json({ message: `The ${field} field is too long.` }, { status: 400 });
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return Response.json({ message: "Please provide a valid email address." }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASS?.replace(/\s+/g, "");
  const recipient = process.env.CONTACT_EMAIL_TO;
  const sender = process.env.CONTACT_EMAIL_FROM || user;

  if (!host || !Number.isInteger(port) || !user || !password || !recipient || !sender) {
    return Response.json(
      { message: "Email delivery is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass: password },
  });

  const details = [
    ["Name", values.name],
    ["Email", values.email],
    ["Phone", values.phone],
    ["Searching for", values.interest],
    ["Budget", values.budget],
    ["Preferred location", values.preferredLocation],
    ["Subject", values.subject],
    ["Message", values.message || "Not provided"],
  ] as const;

  try {
    await transporter.sendMail({
      from: sender,
      to: recipient,
      replyTo: values.email,
      subject: "New property inquiry from the PPS website",
      text: details.map(([label, value]) => `${label}:\n${value}`).join("\n\n"),
      html: `<h2>New property inquiry</h2><dl>${details
        .map(([label, value]) => `<dt><strong>${escapeHtml(label)}</strong></dt><dd>${escapeHtml(value).replaceAll("\n", "<br>")}</dd>`)
        .join("")}</dl>`,
    });
  } catch (error) {
    console.error("Contact inquiry email failed:", error);
    if (
      error &&
      typeof error === "object" &&
      "responseCode" in error &&
      error.responseCode === 534
    ) {
      return Response.json(
        { message: "Gmail rejected the login. Set a fresh Google App Password in the local SMTP settings." },
        { status: 503 },
      );
    }

    return Response.json(
      { message: "We could not send your enquiry. Please try again shortly." },
      { status: 502 },
    );
  }

  return Response.json({ message: "Your enquiry has been sent." });
}