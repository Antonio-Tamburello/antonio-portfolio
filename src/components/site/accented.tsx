import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * Renders a content string with two inline marks:
 * - `[[text]]` is drawn in the theme colour, e.g. a measured result "[[82% → 98%]]";
 * - `[label](href)` is a link, e.g. "[BillMeter](/projects/billmeter)".
 * Do not put links in text shown inside a clickable tile (no link inside a link).
 */
export function Accented({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const mark = /\[\[(.+?)\]\]|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const m of text.matchAll(mark)) {
    parts.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      parts.push(
        <span key={m.index} className="whitespace-nowrap font-semibold text-brand">
          {m[1]}
        </span>,
      );
    } else {
      parts.push(
        <Link
          key={m.index}
          href={m[3]!}
          className="font-semibold underline decoration-brand decoration-2 underline-offset-[3px] transition-colors hover:text-brand"
        >
          {m[2]}
        </Link>,
      );
    }
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return parts;
}
