import nodemailer from "nodemailer";
import { Resend } from "resend";

export type ContactFormPayload = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  subject?: string;
  message: string;
};

function buildMailBody(data: ContactFormPayload): { text: string; html: string } {
  const text = [
    "Novo contato recebido no site NEXTROIA",
    "",
    `Nome: ${data.name}`,
    `Email: ${data.email}`,
    `Empresa: ${data.company || "Não informado"}`,
    `Telefone: ${data.phone || "Não informado"}`,
    `Assunto: ${data.subject || "Não informado"}`,
    "",
    "Mensagem:",
    data.message,
  ].join("\n");

  const html = `
    <h2>Novo contato recebido no site NEXTROIA</h2>
    <p><strong>Nome:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Empresa:</strong> ${data.company || "Não informado"}</p>
    <p><strong>Telefone:</strong> ${data.phone || "Não informado"}</p>
    <p><strong>Assunto:</strong> ${data.subject || "Não informado"}</p>
    <p><strong>Mensagem:</strong></p>
    <p>${data.message.replace(/\n/g, "<br />")}</p>
  `;

  return { text, html };
}

async function sendWithResend(data: ContactFormPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "NEXTROIA <onboarding@resend.dev>";

  if (!apiKey || !to) {
    throw new Error("Resend não configurado.");
  }

  const resend = new Resend(apiKey);
  const body = buildMailBody(data);

  const result = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `[SITE] ${data.subject || "Novo contato"}`,
    text: body.text,
    html: body.html,
  });

  if (result.error) {
    throw new Error(result.error.message || "Falha no envio via Resend.");
  }
}

async function sendWithSmtp(data: ContactFormPayload) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || user;

  if (!host || !user || !pass || !to || !from) {
    throw new Error("SMTP não configurado.");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const body = buildMailBody(data);

  await transporter.sendMail({
    from,
    to,
    replyTo: data.email,
    subject: `[SITE] ${data.subject || "Novo contato"}`,
    text: body.text,
    html: body.html,
  });
}

export async function sendContactEmail(data: ContactFormPayload) {
  const provider = process.env.EMAIL_PROVIDER?.toLowerCase();

  if (provider === "smtp") {
    await sendWithSmtp(data);
    return;
  }

  if (provider === "resend") {
    await sendWithResend(data);
    return;
  }

  if (process.env.RESEND_API_KEY) {
    await sendWithResend(data);
    return;
  }

  if (process.env.SMTP_HOST) {
    await sendWithSmtp(data);
    return;
  }

  throw new Error("Nenhum provedor de e-mail configurado. Defina RESEND_API_KEY ou SMTP_HOST.");
}
