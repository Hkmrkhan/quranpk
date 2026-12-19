import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/data/site";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "application/pdf",
]);
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipSubmissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipSubmissions.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissions.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipSubmissions.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40) || "Student";
}

export async function POST(request: Request) {
  try {
    const ipHeader = request.headers.get("x-forwarded-for") || "unknown";
    const clientIp = ipHeader.split(",")[0].trim();

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes or message us on WhatsApp." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const rawName = typeof body.name === "string" ? body.name.trim() : "";
    const rawEmail = typeof body.email === "string" ? body.email.trim() : "";
    const rawPhone = typeof body.phone === "string" ? body.phone.trim() : "";
    const rawCourse = typeof body.course === "string" ? body.course.trim() : "";
    const rawMessage = typeof body.message === "string" ? body.message.trim() : "";
    const formType =
      body.formType === "payment_confirmation" ? "payment_confirmation" : "trial_inquiry";
    const paymentScreenshot =
      typeof body.paymentScreenshot === "string" ? body.paymentScreenshot : "";
    const honeypot = typeof body.website === "string" ? body.website.trim() : "";

    // Silently accept bots filling hidden honeypot field
    if (honeypot) {
      return NextResponse.json(
        {
          success: true,
          message: "Thank you! Your request has been received.",
        },
        { status: 200 }
      );
    }

    // Server-side validation
    if (!rawName || rawName.length < 2 || rawName.length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid full name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!rawEmail || !EMAIL_REGEX.test(rawEmail) || rawEmail.length > 150) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (rawPhone.length > 40) {
      return NextResponse.json(
        { error: "Phone number is too long." },
        { status: 400 }
      );
    }

    if (rawMessage.length > 2000) {
      return NextResponse.json(
        { error: "Message must be under 2,000 characters." },
        { status: 400 }
      );
    }

    // Prepare attachment if payment screenshot exists and passes validation
    const attachments: {
      filename: string;
      content: Buffer;
      contentType: string;
    }[] = [];

    if (paymentScreenshot) {
      const matches = paymentScreenshot.match(/^data:([^;]+);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        return NextResponse.json(
          { error: "Invalid receipt file format." },
          { status: 400 }
        );
      }

      const contentType = matches[1].toLowerCase();
      const base64Data = matches[2];

      if (!ALLOWED_MIME_TYPES.has(contentType)) {
        return NextResponse.json(
          { error: "Receipt must be a PNG, JPG, WebP image or PDF file." },
          { status: 400 }
        );
      }

      const buffer = Buffer.from(base64Data, "base64");
      if (buffer.length > MAX_UPLOAD_BYTES) {
        return NextResponse.json(
          { error: "Receipt file exceeds the 4 MB limit." },
          { status: 400 }
        );
      }

      const ext = contentType === "application/pdf" ? "pdf" : contentType.split("/")[1] || "png";
      attachments.push({
        filename: `Payment_Receipt_${sanitizeFileName(rawName)}.${ext}`,
        content: buffer,
        contentType,
      });
    }

    const safeName = escapeHtml(rawName);
    const safeEmail = escapeHtml(rawEmail);
    const safePhone = escapeHtml(rawPhone || "N/A");
    const safeCourse = escapeHtml(rawCourse || "Not specified");
    const safeMessage = rawMessage
      ? escapeHtml(rawMessage).replace(/\n/g, "<br>")
      : "No additional notes provided.";

    const isPaymentForm = formType === "payment_confirmation";
    const subjectLabel = isPaymentForm ? "Payment Confirmation" : "Free Trial Request";

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const contactEmail = process.env.CONTACT_EMAIL || SITE_CONFIG.email;

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      // 1. Admin notification email
      const adminMailOptions = {
        from: `"${SITE_CONFIG.brandName}" <${smtpUser}>`,
        to: contactEmail,
        replyTo: rawEmail,
        subject: `${subjectLabel}: ${rawName} [${rawCourse || "Quran Classes"}]`,
        attachments,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #FAF7F2; padding: 25px; border-radius: 16px; border: 1px solid #C5D7C5; color: #051309;">
            <div style="text-align: center; border-bottom: 2px solid #D4AF37; padding-bottom: 15px; margin-bottom: 20px;">
              <h1 style="color: #12331C; margin: 0; font-size: 22px;">HUZAIFA'S ONLINE QURAN CLASSES</h1>
              <p style="color: #8A670D; font-size: 12px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase; margin-top: 4px;">${subjectLabel}</p>
            </div>

            <div style="background-color: #FFFFFF; padding: 20px; border-radius: 12px; border: 1px solid #E0ECE1; margin-bottom: 20px;">
              <h2 style="color: #12331C; font-size: 18px; margin-top: 0;">Student / Parent Details</h2>
              <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #0B2413;">
                <tr><td style="padding: 6px 0; font-weight: bold; width: 40%;">Full Name:</td><td>${safeName}</td></tr>
                <tr><td style="padding: 6px 0; font-weight: bold;">Email Address:</td><td><a href="mailto:${safeEmail}" style="color: #12331C; font-weight: bold;">${safeEmail}</a></td></tr>
                <tr><td style="padding: 6px 0; font-weight: bold;">WhatsApp / Phone:</td><td>${safePhone}</td></tr>
                <tr><td style="padding: 6px 0; font-weight: bold;">Selected Program:</td><td style="color: #8A670D; font-weight: bold;">${safeCourse}</td></tr>
                ${
                  isPaymentForm
                    ? `<tr><td style="padding: 6px 0; font-weight: bold;">Payment Receipt:</td><td>${
                        attachments.length > 0 ? "Yes (Attached)" : "Not attached"
                      }</td></tr>`
                    : ""
                }
              </table>
            </div>

            <div style="background-color: #FFFFFF; padding: 20px; border-radius: 12px; border: 1px solid #E0ECE1;">
              <h3 style="color: #12331C; font-size: 16px; margin-top: 0;">Message / Preferred Time Zone</h3>
              <p style="background-color: #F2F6F3; padding: 12px; border-left: 4px solid #D4AF37; margin: 0; font-size: 14px; line-height: 1.6;">
                ${safeMessage}
              </p>
            </div>
          </div>
        `,
      };

      // 2. Confirmation email to student/parent
      const studentMailOptions = {
        from: `"${SITE_CONFIG.brandName}" <${smtpUser}>`,
        to: rawEmail,
        replyTo: contactEmail,
        subject: isPaymentForm
          ? `Payment Confirmation Received — ${SITE_CONFIG.brandName}`
          : `Free Trial Request Received — ${SITE_CONFIG.brandName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #FAF7F2; padding: 25px; border-radius: 16px; border: 1px solid #C5D7C5; color: #051309;">
            <div style="text-align: center; border-bottom: 2px solid #D4AF37; padding-bottom: 15px; margin-bottom: 20px;">
              <h1 style="color: #12331C; margin: 0; font-size: 22px;">HUZAIFA'S ONLINE QURAN CLASSES</h1>
              <p style="color: #8A670D; font-size: 12px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase; margin-top: 4px;">Assalamu Alaikum</p>
            </div>

            <div style="background-color: #FFFFFF; padding: 20px; border-radius: 12px; border: 1px solid #E0ECE1; margin-bottom: 20px;">
              <h2 style="color: #12331C; font-size: 18px; margin-top: 0;">Dear ${safeName},</h2>
              <p style="font-size: 15px; line-height: 1.6; color: #0B2413;">
                ${
                  isPaymentForm
                    ? `Thank you for sending your tuition payment confirmation for <strong>${safeCourse}</strong>. ${SITE_CONFIG.teacherName} will verify your details and confirm your class schedule within 24 hours.`
                    : `Thank you for requesting a free 20–30 minute introductory lesson for <strong>${safeCourse}</strong>. No advance payment is required. ${SITE_CONFIG.teacherName} will reply within 24 hours to arrange a convenient time.`
                }
              </p>
              <div style="background-color: #F2F6F3; padding: 15px; border-radius: 10px; border-left: 4px solid #12331C; margin: 15px 0;">
                <p style="margin: 0; font-weight: bold; color: #12331C; font-size: 14px;">
                  Need a quicker reply? Message on WhatsApp: ${SITE_CONFIG.whatsappDisplay}
                </p>
              </div>
            </div>

            <div style="text-align: center; color: #12331C; font-size: 13px; font-weight: bold;">
              <p style="margin: 0; color: #8A670D;">${SITE_CONFIG.brandName} • ${SITE_CONFIG.email}</p>
            </div>
          </div>
        `,
      };

      await Promise.all([
        transporter.sendMail(adminMailOptions),
        transporter.sendMail(studentMailOptions),
      ]);
    } else {
      console.log("SMTP credentials missing in env. Logged request:", {
        formType,
        name: rawName,
        email: rawEmail,
        phone: rawPhone,
        course: rawCourse,
        hasScreenshot: attachments.length > 0,
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: isPaymentForm
          ? "Your payment confirmation has been received. Hafiz Huzaifa will verify and confirm your schedule within 24 hours."
          : "Your free trial request has been received. Hafiz Huzaifa will reach out within 24 hours to arrange your lesson.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact / Reservation Error:", error);
    return NextResponse.json(
      {
        error:
          "Failed to submit your request. Please try again or contact Hafiz Huzaifa directly on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
