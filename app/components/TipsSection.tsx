"use client";

import { HardDrive, KeyRound, Laptop, ShieldAlert, Thermometer, Wifi } from "lucide-react";
import { useState } from "react";
import type { TipCategory, TipIconName, TipItem } from "@/src/data/tips";

type TipsSectionProps = {
  items: TipItem[];
  categories: readonly ("Todos" | TipCategory)[];
};

function TipIcon({ name }: { name: TipIconName }) {
  const iconClass = "h-5 w-5 text-[#1E88E5]";

  switch (name) {
    case "laptop":
      return <Laptop className={iconClass} aria-hidden="true" />;
    case "thermometer":
      return <Thermometer className={iconClass} aria-hidden="true" />;
    case "hard-drive":
      return <HardDrive className={iconClass} aria-hidden="true" />;
    case "shield-alert":
      return <ShieldAlert className={iconClass} aria-hidden="true" />;
    case "wifi":
      return <Wifi className={iconClass} aria-hidden="true" />;
    case "key-round":
      return <KeyRound className={iconClass} aria-hidden="true" />;
  }
}

export default function TipsSection({ items, categories }: TipsSectionProps) {
  const [selected, setSelected] = useState<"Todos" | TipCategory>("Todos");

  const filtered =
    selected === "Todos" ? items : items.filter((tip) => tip.category === selected);

  return (
    <>
      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrar dicas por categoria"
      >
        {categories.map((category) => {
          const isActive = selected === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] ${
                isActive
                  ? "border-[#1E88E5] bg-[#1E88E5] text-white"
                  : "border-white/10 bg-[#22262C] text-[#9AA4B2] hover:border-[#3B9DF2]/60 hover:text-[#F2F4F7]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tip) => (
          <article
            key={tip.id}
            className="flex flex-col rounded-2xl border border-white/10 bg-[#22262C] p-5 transition hover:border-[#1E88E5]/50"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E88E5]/25 bg-[#1E88E5]/10">
                <TipIcon name={tip.icon} />
              </span>
              <span className="rounded-full border border-white/10 bg-[#181A1D] px-2.5 py-1 text-[11px] font-medium text-[#9AA4B2]">
                {tip.category}
              </span>
            </div>

            <h3 className="mt-4 text-base font-semibold leading-snug text-[#F2F4F7]">
              {tip.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9AA4B2]">{tip.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}
