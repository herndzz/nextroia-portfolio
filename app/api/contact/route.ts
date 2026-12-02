import { NextRequest, NextResponse } from "next/server";
import { sendContactEmail } from "../../lib/email";

type ContactRequestBody = {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  subject?: string;
  message?: string;
  website?: string;
  formStartedAt?: number;
};

type RateEntry = {
  count: number;
  resetAt: number;
};

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const MIN_FILL_MS = 4000;

const globalStore = globalThis as unknown as { __contactRateStore?: Map<string, RateEntry> };
const store = globalStore.__contactRateStore ?? new Map<string, RateEntry>();
globalStore.__contactRateStore = store;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return req.headers.get("x-real-ip") || "unknown";
}

function takeRateLimit(ip: string): boolean {
  const now = Date.now();
  const current = store.get(ip);

  if (!current || now > current.resetAt) {
    store.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (current.count >= MAX_ATTEMPTS) {
    return false;
  }

  current.count += 1;
  store.set(ip, current);
  return true;
}

function sanitize(text: string, maxLen: number): string {
  return text.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    if (!takeRateLimit(ip)) {
      return NextResponse.json({ success: false, message: "Muitas tentativas. Tente novamente em alguns minutos." }, { status: 429 });
    }

    const body = (await req.json()) as ContactRequestBody;

    if (body.website) {
      // Honeypot preenchido: responde sucesso silencioso para bots.
      return NextResponse.json({ success: true });
    }

    const startedAt = Number(body.formStartedAt || 0);
    if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
      return NextResponse.json({ success: false, message: "Envio inválido. Tente novamente." }, { status: 400 });
    }

    const name = sanitize(body.name || "", 120);
    const email = sanitize(body.email || "", 180);
    const company = sanitize(body.company || "", 160);
    const phone = sanitize(body.phone || "", 50);
    const subject = sanitize(body.subject || "", 160);
    const message = (body.message || "").trim().slice(0, 3000);

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, message: "Preencha nome, e-mail e mensagem." }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ success: false, message: "E-mail inválido." }, { status: 400 });
    }

    await sendContactEmail({ name, email, company, phone, subject, message });

    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Falha ao enviar mensagem.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
