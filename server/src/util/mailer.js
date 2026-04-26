import nodemailer from "nodemailer";

const parseBool = (value) => String(value).toLowerCase() === "true";

let transporter = null;

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");

const getTransporter = () => {
  if (transporter) {
    return transporter;
  }

  const SMTP_HOST = process.env.SMTP_HOST?.trim();
  const SMTP_PORT = process.env.SMTP_PORT?.trim();
  const SMTP_SECURE = process.env.SMTP_SECURE?.trim();
  const SMTP_USER = process.env.SMTP_USER?.trim();
  const SMTP_PASS = process.env.SMTP_PASS?.replace(/\s+/g, "").trim();
  const SMTP_SERVICE = process.env.SMTP_SERVICE?.trim();

  if (!SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP_USER and SMTP_PASS are required for sending emails");
  }

  if (SMTP_SERVICE) {
    transporter = nodemailer.createTransport({
      service: SMTP_SERVICE,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    return transporter;
  }

  if (!SMTP_HOST || !SMTP_PORT) {
    throw new Error("SMTP_HOST and SMTP_PORT are required when SMTP_SERVICE is not provided");
  }

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: parseBool(SMTP_SECURE),
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  return transporter;
};

export const sendOtpEmail = async ({ to, name, otp, expiryMinutes }) => {
  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  const appName = process.env.APP_NAME || "Expense Dashboard";

  const subject = `${appName} password reset OTP`;
  const html = getBaseEmailTemplate({
    appName,
    title: "Password Reset OTP",
    subtitle: "Use this one-time code to reset your password",
    bodyHtml: `
      <p style="margin: 0 0 12px; color: #334155; font-size: 15px;">Hello ${escapeHtml(name || "User")},</p>
      <p style="margin: 0 0 20px; color: #334155; font-size: 15px;">We received a request to reset your account password. Use the OTP below:</p>
      <div style="margin: 0 0 20px; padding: 18px; border-radius: 12px; background: #eef2ff; border: 1px solid #c7d2fe; text-align: center;">
        <div style="font-size: 30px; letter-spacing: 8px; font-weight: 700; color: #1e1b4b;">${escapeHtml(otp)}</div>
      </div>
      <p style="margin: 0 0 8px; color: #334155; font-size: 14px;">This OTP is valid for <strong>${expiryMinutes} minutes</strong>.</p>
      <p style="margin: 0; color: #64748b; font-size: 13px;">If you did not request this, you can safely ignore this email.</p>
    `,
  });

  const text = `Password Reset OTP: ${otp}. It is valid for ${expiryMinutes} minutes.`;

  await getTransporter().sendMail({
    from,
    to,
    subject,
    text,
    html,
  });
};

export const sendBudgetUsageEmail = async ({
  to,
  name,
  category,
  threshold,
  usedAmount,
  budgetAmount,
  period,
}) => {
  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  const appName = process.env.APP_NAME || "Expense Dashboard";
  const subject = `${appName} budget alert: ${threshold}% used`;

  const bodyHtml = `
    <p style="margin: 0 0 12px; color: #334155; font-size: 15px;">Hi ${escapeHtml(name || "User")},</p>
    <p style="margin: 0 0 20px; color: #334155; font-size: 15px;">
      You have used <strong>${threshold}%</strong> of your <strong>${escapeHtml(category)}</strong> budget (${escapeHtml(period)}).
    </p>
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse; margin: 0 0 20px;">
      <tr>
        <td style="padding: 10px 12px; border: 1px solid #e2e8f0; color: #64748b; font-size: 13px;">Budget</td>
        <td style="padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a; font-size: 14px; font-weight: 600; text-align: right;">${Number(budgetAmount).toFixed(2)}</td>
      </tr>
      <tr>
        <td style="padding: 10px 12px; border: 1px solid #e2e8f0; color: #64748b; font-size: 13px;">Used</td>
        <td style="padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a; font-size: 14px; font-weight: 600; text-align: right;">${Number(usedAmount).toFixed(2)}</td>
      </tr>
      <tr>
        <td style="padding: 10px 12px; border: 1px solid #e2e8f0; color: #64748b; font-size: 13px;">Remaining</td>
        <td style="padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a; font-size: 14px; font-weight: 600; text-align: right;">${Math.max(0, Number(budgetAmount) - Number(usedAmount)).toFixed(2)}</td>
      </tr>
    </table>
    <p style="margin: 0; color: #64748b; font-size: 13px;">Track spending regularly to stay within your budget goals.</p>
  `;

  const html = getBaseEmailTemplate({
    appName,
    title: `Budget Usage Alert (${threshold}%)`,
    subtitle: "Your spending has reached a milestone",
    bodyHtml,
  });

  const text = `${threshold}% budget alert for ${category}: used ${Number(usedAmount).toFixed(2)} of ${Number(budgetAmount).toFixed(2)} (${period}).`;

  await getTransporter().sendMail({
    from,
    to,
    subject,
    text,
    html,
  });
};

const getBaseEmailTemplate = ({ appName, title, subtitle, bodyHtml }) => `
  <div style="margin:0; padding:24px; background:#f8fafc; font-family: 'Segoe UI', Arial, sans-serif; color:#0f172a;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px; margin:0 auto; border-collapse: collapse;">
      <tr>
        <td style="padding:0;">
          <div style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); padding:24px; border-radius:16px 16px 0 0;">
            <div style="font-size:14px; letter-spacing:0.4px; color:#cbd5e1;">${escapeHtml(appName)}</div>
            <h1 style="margin:10px 0 6px; font-size:24px; line-height:1.3; color:#ffffff;">${escapeHtml(title)}</h1>
            <p style="margin:0; color:#e2e8f0; font-size:14px;">${escapeHtml(subtitle)}</p>
          </div>
          <div style="background:#ffffff; padding:24px; border:1px solid #e2e8f0; border-top:0; border-radius:0 0 16px 16px;">
            ${bodyHtml}
          </div>
          <p style="margin:14px 4px 0; color:#94a3b8; font-size:12px; text-align:center;">This is an automated email from ${escapeHtml(appName)}.</p>
        </td>
      </tr>
    </table>
  </div>
`;
