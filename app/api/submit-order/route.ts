import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, address, age, selectedPack, price, currency = "INR" } = body;

    // Validate fields
    if (!name || !phone || !address || !age || !selectedPack || !price) {
      return NextResponse.json(
        { error: "Sabhi fields zaroori hain" },
        { status: 400 }
      );
    }

    // SMTP Configuration
    const smtpUser = process.env.SMTP_USER || "";
    const smtpPass = process.env.SMTP_PASS || "";
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);

    console.log("New order submission received:", {
      name,
      phone,
      address,
      age,
      selectedPack,
      price,
    });

    // If SMTP details are not configured, log it and return success for development
    if (!smtpUser || !smtpPass) {
      console.warn(
        "Warning: SMTP_USER or SMTP_PASS environment variables are missing. Email not sent. Please configure them on Vercel."
      );
      return NextResponse.json({
        success: true,
        message: "Order logged (development mode — SMTP missing)",
      });
    }

    // Create Transporter
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465, // true for 465, false for other ports
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // Format Email Body
    const mailOptions = {
      from: `"RD Ayurveda Orders" <${smtpUser}>`,
      to: "rajivdixitayurveda2026@gmail.com",
      subject: `🚨 NEW ORDER RECEIVED: ${name} (${currency === "USD" ? "$" : "₹"}${price})`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; max-width: 600px; margin: 0 auto; border: 1px solid #C97B2E; border-radius: 12px; padding: 24px; background: #FBF6EE;">
          <h2 style="color: #2F4F3A; border-bottom: 2px solid #C97B2E; padding-bottom: 10px; margin-top: 0;">
            🍃 Naya Order Aaya Hai!
          </h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #1A1A1A; width: 150px; border-bottom: 1px solid #E6DBC6;">Naam:</td>
              <td style="padding: 10px 0; color: #6B5E50; border-bottom: 1px solid #E6DBC6;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #1A1A1A; border-bottom: 1px solid #E6DBC6;">WhatsApp No:</td>
              <td style="padding: 10px 0; color: #6B5E50; border-bottom: 1px solid #E6DBC6;">
                <a href="https://wa.me/91${phone}" style="color: #25D366; font-weight: bold; text-decoration: none;">
                  +91 ${phone} (Chat on WhatsApp)
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #1A1A1A; border-bottom: 1px solid #E6DBC6;">Address:</td>
              <td style="padding: 10px 0; color: #6B5E50; border-bottom: 1px solid #E6DBC6; white-space: pre-wrap;">${address}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #1A1A1A; border-bottom: 1px solid #E6DBC6;">Age Group:</td>
              <td style="padding: 10px 0; color: #6B5E50; border-bottom: 1px solid #E6DBC6;">${age} Group</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #1A1A1A; border-bottom: 1px solid #E6DBC6;">Selected Pack:</td>
              <td style="padding: 10px 0; font-weight: bold; color: #C97B2E; border-bottom: 1px solid #E6DBC6;">
                ${selectedPack.toUpperCase()} pack
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #1A1A1A; border-bottom: 1px solid #E6DBC6;">Price (COD):</td>
              <td style="padding: 10px 0; font-weight: bold; color: #2F4F3A; font-size: 18px; border-bottom: 1px solid #E6DBC6;">
                ${currency === "USD" ? "$" : "₹"}${price.toLocaleString("en-IN")}
              </td>
            </tr>
          </table>

          <div style="margin-top: 30px; padding: 12px; background: #2F4F3A; color: white; text-align: center; border-radius: 8px; font-size: 12px;">
            🔒 Safe & Secure Client Data | Rajiv Dixit Ayurveda Centre
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Order submission error:", error);
    return NextResponse.json(
      { error: "Server error, order could not be processed" },
      { status: 500 }
    );
  }
}
