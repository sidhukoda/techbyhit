import nodemailer from "nodemailer";
import type { ContactFormValues } from "@/lib/validation/contact";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export interface EmailDeliveryResult {
  delivered: boolean;
  mode: "smtp" | "unconfigured";
}

export async function sendEnquiryEmail(
  data: ContactFormValues
): Promise<EmailDeliveryResult> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true";
  const from = process.env.CONTACT_FROM_EMAIL || "contact@techbyhit.com";
  const to = process.env.CONTACT_TO_EMAIL || "contact@techbyhit.com";

  if (!host || !user || !pass) {
    return { delivered: false, mode: "unconfigured" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const subject = `New Project Enquiry: ${data.service} - ${data.businessName}`;
  const textBody = [
    `Name: ${data.fullName}`,
    `Business: ${data.businessName}`,
    `Business Stage: ${data.businessStage || "Not specified"}`,
    `Existing Website: ${data.existingWebsite || "None"}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Requirement: ${data.service}`,
    `Primary Objective: ${data.primaryObjective || "Not specified"}`,
    `Estimated Budget (INR): ${data.budgetInr}`,
    `Target Timeline: ${data.timeline || "Not specified"}`,
    "",
    "Project Description:",
    data.description,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #111111; line-height: 1.6;">
      <h2 style="margin-bottom: 16px;">New Project Enquiry - TechbyHIT</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr><td style="padding: 8px 0; font-weight: bold;">Full Name:</td><td>${escapeHtml(data.fullName)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Business:</td><td>${escapeHtml(data.businessName)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td>${escapeHtml(data.email)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Phone:</td><td>${escapeHtml(data.phone)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Service:</td><td>${escapeHtml(data.service)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Budget (INR):</td><td>${escapeHtml(data.budgetInr)}</td></tr>
      </table>
      <h3 style="margin-top: 20px;">Project Description</h3>
      <p style="white-space: pre-wrap;">${escapeHtml(data.description)}</p>
    </div>
  `;

  await transporter.sendMail({
    from,
    to,
    replyTo: data.email,
    subject,
    text: textBody,
    html: htmlBody,
  });

  return { delivered: true, mode: "smtp" };
}
