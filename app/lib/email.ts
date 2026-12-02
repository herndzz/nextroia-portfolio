import { Resend } from "resend";

type ContactEmailInput = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  subject?: string;
  message: string;
};

export async function sendContactEmail(input: ContactEmailInput) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error("RESEND_API_KEY não configurada.");
  }

  const resend = new Resend(apiKey);
  const from = process.env.CONTACT_FROM_EMAIL || "NEXTROIA <onboarding@resend.dev>";
  const to = process.env.CONTACT_TO_EMAIL || "nextroia@outlook.com";

  const title = input.subject?.trim() ? input.subject.trim() : "Contato via site NEXTROIA";

  const textBody = [
    "Novo contato recebido no site NEXTROIA",
    "",
    `Nome: ${input.name}`,
    `E-mail: ${input.email}`,
    `Empresa: ${input.company || "Não informado"}`,
    `Telefone: ${input.phone || "Não informado"}`,
    "",
    "Mensagem:",
    input.message,
  ].join("\n");

  const htmlBody = `
    <h2>Novo contato recebido no site NEXTROIA</h2>
    <p><strong>Nome:</strong> ${input.name}</p>
    <p><strong>E-mail:</strong> ${input.email}</p>
    <p><strong>Empresa:</strong> ${input.company || "Não informado"}</p>
    <p><strong>Telefone:</strong> ${input.phone || "Não informado"}</p>
    <p><strong>Mensagem:</strong></p>
    <p>${input.message.replace(/\n/g, "<br>")}</p>
  `;

  await resend.emails.send({
    from,
    to,
    replyTo: input.email,
    subject: title,
    text: textBody,
    html: htmlBody,
  });
}
