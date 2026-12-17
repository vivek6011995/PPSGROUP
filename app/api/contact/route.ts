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

  const host = process.env.SMTP_HOST || "smtp.hostinger.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASS?.replace(/\s+/g, "");
  const recipient =
    process.env.CONTACT_EMAIL || process.env.CONTACT_EMAIL_TO || user;
  const sender = process.env.CONTACT_EMAIL_FROM || user;

  if (!Number.isInteger(port) || !user || !password || !recipient || !sender) {
    console.error("Contact email configuration is missing:", {
      smtpUser: !user,
      smtpPassword: !password,
      recipient: !recipient,
      sender: !sender,
      smtpPort: !Number.isInteger(port),
    });
    return Response.json(
      { message: "Email delivery is temporarily unavailable. Please contact us by phone or WhatsApp." },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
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
  const textBody = [
    "NEW PROPERTY INQUIRY",
    "A visitor submitted an inquiry through the PPS Group of Realty website.",
    "",
    ...details.map(([label, value]) => `${label}: ${value}`),
    "",
    "Reply to this email to contact the enquirer.",
  ].join("\n");
  const detailRows = details
    .map(
      ([label, value], index) => `
        <tr style="background-color:${index % 2 === 0 ? "#f8fafc" : "#ffffff"}">
          <td style="width: 34%; padding: 12px 14px; border-bottom: 1px solid #e8edf2; color: #64748b; font-size: 13px; font-weight: 700; vertical-align: top;">${escapeHtml(label)}</td>
          <td style="padding: 12px 14px; border-bottom: 1px solid #e8edf2; color: #172033; font-size: 14px; line-height: 1.6; overflow-wrap: anywhere; vertical-align: top;">${escapeHtml(value).replaceAll("\n", "<br>")}</td>
        </tr>`,
    )
    .join("");
  const htmlBody = `
    <!doctype html>
    <html lang="en">
      <body style="margin:0; padding:24px 12px; background-color:#f1f5f9; color:#172033; font-family:Arial, Helvetica, sans-serif;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px; border:1px solid #e2e8f0; border-radius:12px; background-color:#ffffff; border-collapse:separate; overflow:hidden;">
                <tr>
                  <td style="padding:24px 28px; background-color:#14263d; color:#ffffff;">
                    <p style="margin:0 0 6px; color:#f2c14e; font-size:12px; font-weight:700; letter-spacing:1.5px;">PPS GROUP OF REALTY</p>
                    <p style="margin:0; color:#ffffff; font-size:14px;">Website enquiry notification</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:26px 28px 12px;">
                    <h1 style="margin:0 0 8px; color:#14263d; font-size:22px; line-height:1.3;">New property inquiry</h1>
                    <p style="margin:0; color:#64748b; font-size:14px; line-height:1.6;">A visitor submitted an inquiry through your website. Review the details below and reply to this email to contact them.</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 28px 28px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e8edf2; border-collapse:collapse;">
                      ${detailRows}
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 28px; border-top:1px solid #e8edf2; color:#64748b; font-size:12px; line-height:1.6;">
                    This notification was sent from the PPS Group of Realty website contact form.
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>`;

  try {
    await transporter.sendMail({
      from: { name: "PPS Group of Realty", address: sender },
      to: recipient,
      replyTo: values.email,
      subject: "New property inquiry | PPS Group of Realty",
      text: textBody,
      html: htmlBody,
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
        { message: "The SMTP server rejected the login. Check the mailbox credentials in the SMTP settings." },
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