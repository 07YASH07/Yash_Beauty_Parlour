/**
 * POST /api/send-booking
 *
 * Sends booking form submissions via Nodemailer (Gmail SMTP).
 *
 * REQUIRED ENVIRONMENT VARIABLES:
 * - EMAIL_USER: Gmail address for SMTP auth
 * - EMAIL_PASS: Google App Password (NOT your regular Gmail password).
 *   Generate at: Google Account → Security → 2-Step Verification → App passwords
 *
 * SETUP:
 * - .env.local MUST exist in the project root (same level as package.json)
 * - Copy .env.example to .env.local and fill in EMAIL_USER and EMAIL_PASS
 * - RESTART the dev server (npm run dev) after adding/editing .env.local
 * - .env.local must NOT be committed to GitHub
 *
 * PRODUCTION (Vercel):
 * - Add EMAIL_USER and EMAIL_PASS in Vercel Project → Settings → Environment Variables
 */
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { google } from "googleapis";

const REQUIRED_FIELDS = ["name", "phone", "email", "service", "date", "time"] as const;

function validateBody(body: Record<string, unknown>): string | null {
  for (const field of REQUIRED_FIELDS) {
    const value = body[field];
    if (value == null || String(value).trim() === "") {
      return `Missing required field: ${field}`;
    }
  }
  return null;
}

async function appendBookingToSheet(params: {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
}): Promise<boolean> {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY;
  const sheetId = process.env.GOOGLE_SHEET_ID;

  // Check if Google Sheets is configured
  if (!clientEmail || !rawPrivateKey || !sheetId || rawPrivateKey === "your_google_private_key_here" || sheetId === "your_google_sheet_id_here") {
    console.log("[send-booking] Google Sheets not configured. Skipping sheet update.");
    return false;
  }

  try {
    const privateKey = rawPrivateKey.replace(/\\n/g, "\n");

    // Validate private key format
    if (!privateKey.includes("BEGIN PRIVATE KEY") || !privateKey.includes("END PRIVATE KEY")) {
      console.warn("[send-booking] Invalid Google private key format. Skipping sheet update.");
      return false;
    }

    const auth = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    const timestamp = new Date().toISOString();

    const values = [[
      params.name,
      params.phone,
      params.email,
      params.service,
      params.date,
      params.time,
      params.notes ?? "",
      timestamp,
    ]];

    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: "A:H",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values,
      },
    });

    console.log("[send-booking] Booking successfully appended to Google Sheet");
    return true;
  } catch (error) {
    console.error("[send-booking] Google Sheets error (non-critical):", error instanceof Error ? error.message : String(error));
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validationError = validateBody(body);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const { name, phone, email, service, date, time, notes } = body as {
      name: string;
      phone: string;
      email: string;
      service: string;
      date: string;
      time: string;
      notes?: string;
    };

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    // Debug log for EMAIL_USER presence (do not log EMAIL_PASS)
    console.log("[send-booking] process.env.EMAIL_USER =", emailUser);
    if (!emailUser) {
      console.warn(
        "[send-booking] ENV file not detected. Ensure .env.local is in project root."
      );
    }

    if (!emailUser || !emailPass) {
      console.error("[send-booking] Email configuration missing. Check .env.local and restart server.");
      return NextResponse.json(
        { error: "Email configuration missing. Check .env.local and restart server." },
        { status: 503 }
      );
    }

    // Hardcoded salon booking email
    const salonEmail = "yashverma2162826@gmail.com";

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    // Format booking details nicely
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <h2 style="color: #1a1818; margin-bottom: 20px; border-bottom: 2px solid #e8b4b8; padding-bottom: 10px;">
          New Booking - Yash Beauty Parlour
        </h2>
        <div style="background-color: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; font-weight: bold; color: #1a1818; width: 180px;">Customer Name:</td>
              <td style="padding: 12px 0; color: #333;">${String(name)}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; font-weight: bold; color: #1a1818;">Phone:</td>
              <td style="padding: 12px 0; color: #333;">${String(phone)}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; font-weight: bold; color: #1a1818;">Email:</td>
              <td style="padding: 12px 0; color: #333;">${String(email)}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; font-weight: bold; color: #1a1818;">Service Selected:</td>
              <td style="padding: 12px 0; color: #333;">${String(service)}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; font-weight: bold; color: #1a1818;">Event Date:</td>
              <td style="padding: 12px 0; color: #333;">${String(date)}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; font-weight: bold; color: #1a1818;">Preferred Time:</td>
              <td style="padding: 12px 0; color: #333;">${String(time)}</td>
            </tr>
            ${notes ? `
            <tr>
              <td style="padding: 12px 0; font-weight: bold; color: #1a1818; vertical-align: top;">Message:</td>
              <td style="padding: 12px 0; color: #333;">${String(notes)}</td>
            </tr>
            ` : ""}
          </table>
        </div>
        <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e0e0e0; color: #666; font-size: 12px;">
          <p>This booking request was submitted through the Yash Beauty Parlour website.</p>
          <p>Owner: Hema Verma | Phone: 9897454548 | Experience: 32+ years</p>
        </div>
      </div>
    `;

    // Send email to salon
    console.log("[send-booking] Attempting to send email to:", salonEmail);
    await transporter.sendMail({
      from: `"Yash Beauty Parlour" <${emailUser}>`,
      to: salonEmail,
      subject: "New Booking - Yash Beauty Parlour",
      html,
      replyTo: String(email),
    });
    console.log("[send-booking] Email sent successfully to:", salonEmail);

    // 2) Attempt to append to Google Sheet (optional - doesn't fail booking if it fails)
    const sheetSuccess = await appendBookingToSheet({
      name,
      phone,
      email,
      service,
      date,
      time,
      notes,
    });

    if (!sheetSuccess) {
      console.log("[send-booking] Google Sheets update skipped or failed, but booking email was sent successfully");
    }

    console.log("[send-booking] Booking processed successfully");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[send-booking] Error sending booking email:", err);
    const errorMessage = err instanceof Error ? err.message : "Failed to send booking. Please try again.";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
