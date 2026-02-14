import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      mobile,
      email,
      service,
      preferredDate,
      preferredTime,
      additionalNotes,
    } = body;

    if (!fullName || !mobile || !email || !service || !preferredDate || !preferredTime) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const bookingEmail = process.env.BOOKING_EMAIL;
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!bookingEmail) {
      console.error("BOOKING_EMAIL environment variable is not set");
      return NextResponse.json(
        { error: "Email service not configured. Please contact the salon directly." },
        { status: 503 }
      );
    }

    if (!smtpHost || !smtpUser || !smtpPass) {
      console.error("SMTP configuration missing. Set SMTP_HOST, SMTP_USER, and SMTP_PASS.");
      return NextResponse.json(
        { error: "Email service not configured. Please contact the salon directly." },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort || "587", 10),
      secure: smtpPort === "465",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const html = `
      <h2>New Booking Request - Yash Beauty Parlour</h2>
      <p><strong>Name:</strong> ${fullName}</p>
      <p><strong>Mobile:</strong> ${mobile}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Service:</strong> ${service}</p>
      <p><strong>Preferred Date:</strong> ${preferredDate}</p>
      <p><strong>Preferred Time:</strong> ${preferredTime}</p>
      ${additionalNotes ? `<p><strong>Additional Notes:</strong> ${additionalNotes}</p>` : ""}
    `;

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"Yash Beauty Parlour" <${smtpUser}>`,
      to: bookingEmail,
      subject: `Booking Request: ${fullName} - ${service}`,
      html,
      replyTo: email,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Booking API error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
