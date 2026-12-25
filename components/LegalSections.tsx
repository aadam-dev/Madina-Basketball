import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import type { LegalBlock, LegalItem, LegalSection } from "@/lib/i18n/dictionaries/en";

function Item({ item }: { item: LegalItem }) {
  return (
    <li id={item.id}>
      {item.label ? <strong>{item.label}</strong> : null}
      {item.label ? " " : null}
      {item.text}
      {item.href && item.linkText ? (
        <Link href={item.href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          {item.linkText}
        </Link>
      ) : null}
    </li>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case "h3":
      return <h3 className="text-2xl font-semibold text-gray-900 mb-4">{block.text}</h3>;
    case "p":
      return <p className="text-gray-700 mb-4">{block.text}</p>;
    case "callout":
      return (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-6">
          <div className="flex items-start">
            <AlertTriangle className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-900 mb-2">{block.label}</h3>
              <p className="text-yellow-800">{block.text}</p>
            </div>
          </div>
        </div>
      );
    case "ul":
      return (
        <ul id={block.id} className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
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
        <div key={i} id={section.id} className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{section.heading}</h2>
          {section.blocks.map((block, j) => (
            <Block key={j} block={block} />
          ))}
        </div>
      ))}
    </>
  );
}
