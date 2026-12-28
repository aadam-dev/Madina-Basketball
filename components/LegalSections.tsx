import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import type { LegalBlock, LegalItem, LegalSection } from "@/lib/i18n/dictionaries/en";

function Item({ item }: { item: LegalItem }) {
  return (
    <li id={item.id} className="relative pl-6 text-white/65 leading-relaxed">
      <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-[#ff6b35]" aria-hidden="true" />
      {item.label ? <strong className="font-bold text-white">{item.label}</strong> : null}
      {item.label ? " " : null}
      {item.text}
      {item.href && item.linkText ? (
        <Link
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#ff6b35] underline-offset-2 hover:underline"
        >
          {item.linkText}
        </Link>
      ) : null}
    </li>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case "h3":
      return (
        <h3 className="mt-7 mb-3 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-[#ff6b35]">
          {block.text}
        </h3>
      );
    case "p":
      return <p className="mb-4 text-white/65 leading-relaxed">{block.text}</p>;
    case "callout":
      return (
        <div className="mb-6 rounded-2xl border border-[#ffd23f]/25 bg-[#ffd23f]/[0.06] p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#ffd23f]/15 text-[#ffd23f]">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div>
              <h3 className="mb-1.5 text-sm font-black uppercase tracking-wide text-[#ffd23f]">{block.label}</h3>
              <p className="text-sm leading-relaxed text-white/70">{block.text}</p>
            </div>
          </div>
        </div>
      );
    case "ul":
      return (
        <ul id={block.id} className="mb-6 space-y-2.5">
          {(block.items ?? []).map((item, i) => (
            <Item key={i} item={item} />
          ))}
        </ul>
      );
    default:
      return null;
  }
}

export default function LegalSections({ sections }: { sections: LegalSection[] }) {
  return (
    <>
      {sections.map((section, i) => (
        <div key={i} id={section.id} className="mb-12 scroll-mt-28">
          <h2 className="mb-5 text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
            {section.heading}
          </h2>
          {section.blocks.map((block, j) => (
            <Block key={j} block={block} />
          ))}
        </div>
      ))}
    </>
  );
}
