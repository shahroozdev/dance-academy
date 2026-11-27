import { toParagraphs } from "@/lib/page-content";

/** Editable page text as paragraphs: a blank line in the text starts a new one. Renders nothing for empty text. */
export function Paragraphs({ text, className }: { text: string; className?: string }) {
  return toParagraphs(text).map((paragraph, index) => (
    <p key={index} className={className}>
      {paragraph}
    </p>
  ));
}
