"use client";

import { FormEvent, useRef, useState } from "react";

type SubmitState = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");
  const formStartedAtRef = useRef<number | null>(null);

  function markStartTime() {
    if (!formStartedAtRef.current) {
      formStartedAtRef.current = Date.now();
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      phone: String(data.get("phone") || ""),
      subject: String(data.get("subject") || ""),
      message: String(data.get("message") || ""),
      website: String(data.get("website") || ""),
      formStartedAt: formStartedAtRef.current ?? Date.now(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { success: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Não foi possível enviar agora.");
      }

      form.reset();
      setState("success");
      setMessage("Mensagem enviada com sucesso. Retornaremos por e-mail.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Falha ao enviar a mensagem.");
    }
  }

  return (
    <form onSubmit={onSubmit} onInput={markStartTime} className="grid gap-3" noValidate>
      <input
        name="website"
        autoComplete="off"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm text-[#9AA4B2]">
          Nome
          <input
            name="name"
            required
            maxLength={120}
            className="rounded-lg border border-white/15 bg-[#181A1D] px-3 py-2 text-[#F2F4F7] outline-none transition focus:border-[#1E88E5]"
          />
        </label>

        <label className="grid gap-1 text-sm text-[#9AA4B2]">
          E-mail
          <input
            type="email"
            name="email"
            required
            maxLength={180}
            className="rounded-lg border border-white/15 bg-[#181A1D] px-3 py-2 text-[#F2F4F7] outline-none transition focus:border-[#1E88E5]"
          />
        </label>

        <label className="grid gap-1 text-sm text-[#9AA4B2]">
          Empresa
          <input
            name="company"
            maxLength={160}
            className="rounded-lg border border-white/15 bg-[#181A1D] px-3 py-2 text-[#F2F4F7] outline-none transition focus:border-[#1E88E5]"
          />
        </label>

        <label className="grid gap-1 text-sm text-[#9AA4B2]">
          Telefone (opcional)
          <input
            name="phone"
            maxLength={50}
            className="rounded-lg border border-white/15 bg-[#181A1D] px-3 py-2 text-[#F2F4F7] outline-none transition focus:border-[#1E88E5]"
          />
        </label>
      </div>

      <label className="grid gap-1 text-sm text-[#9AA4B2]">
        Assunto
        <input
          name="subject"
          maxLength={160}
          className="rounded-lg border border-white/15 bg-[#181A1D] px-3 py-2 text-[#F2F4F7] outline-none transition focus:border-[#1E88E5]"
        />
      </label>

      <label className="grid gap-1 text-sm text-[#9AA4B2]">
        Mensagem
        <textarea
          name="message"
          required
          rows={5}
          maxLength={3000}
          className="rounded-lg border border-white/15 bg-[#181A1D] px-3 py-2 text-[#F2F4F7] outline-none transition focus:border-[#1E88E5]"
        />
      </label>

      <button
        type="submit"
        disabled={state === "loading"}
        className="mt-2 inline-flex w-fit rounded-lg bg-[#1E88E5] px-4 py-2 text-sm font-semibold text-[#F2F4F7] transition hover:bg-[#3B9DF2] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {state === "loading" ? "Enviando..." : "Enviar mensagem"}
      </button>

      {message ? (
        <p className={`text-sm ${state === "success" ? "text-emerald-300" : "text-red-300"}`}>{message}</p>
      ) : null}
    </form>
  );
}
