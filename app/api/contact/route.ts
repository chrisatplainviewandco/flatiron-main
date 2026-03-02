import { NextRequest, NextResponse } from "next/server";

const TO_EMAIL = "bb@flatironrealtycapital.com";
const FROM_EMAIL = '"Flatiron Realty Capital" <no-reply@mango.nyc>';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, phone, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { error: "Invalid email address." },
      { status: 400 },
    );
  }

  const escape = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const safeName = escape(name);
  const safeEmail = escape(email);
  const safePhone = phone ? escape(phone) : "";
  const safeMessage = escape(message).replace(/\n/g, "<br/>");

  const interFont = `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;
  const manropeFont = `'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;

  const field = (label: string, value: string) => `
    <tr>
      <td style="padding:16px 0;border-bottom:1px solid #e5e5e5;">
        <div style="font-family:${interFont};font-size:12px;color:#707070;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px;">${label}</div>
        <div style="font-family:${interFont};font-size:16px;color:#000000;">${value}</div>
      </td>
    </tr>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>Contact Form Submission</title></head>
<body style="margin:0;padding:0;background-color:#f5f5f5;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f5f5;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- HEADER -->
          <tr>
            <td style="background-color:#030a33;padding:32px;border-radius:8px 8px 0 0;">
              <div style="font-family:${manropeFont};font-size:20px;color:#ffffff;font-weight:500;letter-spacing:-0.02em;text-transform:uppercase;">Flatiron Realty Capital</div>
              <div style="font-family:${interFont};font-size:14px;color:#4589ff;margin-top:6px;">Investor Inquiry Received</div>
            </td>
          </tr>

          <!-- BODY -->
          <tr>
            <td style="background-color:#ffffff;padding:32px;border:1px solid rgba(0,0,0,0.1);border-top:none;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${field("Name", safeName)}
                ${field("Email", safeEmail)}
                ${safePhone ? field("Phone", safePhone) : ""}
                ${field("Message", safeMessage)}
              </table>

              <!-- CTA -->
              <div style="margin-top:32px;text-align:center;">
                <a href="mailto:${safeEmail}" style="display:inline-block;background-color:#0050e6;color:#ffffff;font-family:${interFont};font-size:16px;font-weight:600;text-transform:uppercase;text-decoration:none;padding:12px 24px;border-radius:9999px;">Reply to ${safeName}</a>
              </div>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="background-color:#f5f5f5;padding:24px 32px;text-align:center;border-radius:0 0 8px 8px;">
              <div style="font-family:${interFont};font-size:12px;color:#707070;">© 2026 Flatiron Realty Capital. All rights reserved.</div>
              <div style="font-family:${interFont};font-size:12px;color:#999999;margin-top:4px;">Submitted via the contact form at flatironrealtycapital.com</div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  try {
    const { SESClient, SendEmailCommand } = await import("@aws-sdk/client-ses");
    const client = new SESClient({
      region: process.env.AWS_SES_REGION!,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });

    const command = new SendEmailCommand({
      Destination: {
        ToAddresses: [TO_EMAIL],
      },
      Message: {
        Body: {
          Html: {
            Charset: "UTF-8",
            Data: html,
          },
        },
        Subject: {
          Charset: "UTF-8",
          Data: `New Inquiry from ${safeName}`,
        },
      },
      Source: FROM_EMAIL,
      ReplyToAddresses: [email],
    });

    const data = await client.send(command);

    console.log("Email sent successfully:", { messageId: data.MessageId });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("SES error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 },
    );
  }
}
