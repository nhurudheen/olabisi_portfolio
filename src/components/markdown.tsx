import type { ReactNode } from "react";
import { Link } from "react-router-dom";

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\)|`[^`]+`)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    const key = `${keyPrefix}-${i++}`;
    if (token.startsWith("**")) {
      nodes.push(<strong key={key} className="font-semibold text-foreground">{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`")) {
      nodes.push(<code key={key} className="px-1.5 py-0.5 bg-secondary text-sm">{token.slice(1, -1)}</code>);
    } else if (token.startsWith("[")) {
      const parts = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (parts) {
        const label = parts[1];
        const href = parts[2].trim();
        if (/^https?:\/\//i.test(href)) {
          nodes.push(
            <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2 hover:text-gold-deep">
              {label}
            </a>,
          );
        } else {
          nodes.push(
            <Link key={key} to={href} className="text-gold underline underline-offset-2 hover:text-gold-deep">
              {label}
            </Link>,
          );
        }
      } else {
        nodes.push(token);
      }
    } else {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

const isBlockStart = (line: string) =>
  /^(#{1,3} |!\[|> |[-*] |\d+\. |---$)/.test(line);

/** Small, safe Markdown renderer for blog bodies: headings, images, quotes, links, lists, bold, italic. */
export function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i++;
      continue;
    }

    if (line === "---") {
      blocks.push(<hr key={key++} className="border-border/60 my-10" />);
      i++;
      continue;
    }

    const heading = /^(#{1,3}) (.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const content = renderInline(heading[2], `h-${key}`);
      if (level === 1) {
        blocks.push(<h2 key={key++} className="font-display text-2xl md:text-3xl mt-10 mb-4 leading-snug">{content}</h2>);
      } else if (level === 2) {
        blocks.push(<h2 key={key++} className="font-display text-2xl md:text-3xl mt-10 mb-4 leading-snug">{content}</h2>);
      } else {
        blocks.push(<h3 key={key++} className="font-display text-xl mt-8 mb-3 leading-snug">{content}</h3>);
      }
      i++;
      continue;
    }

    const image = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(line);
    if (image) {
      blocks.push(
        <figure key={key++} className="my-8">
          <img src={image[2].trim()} alt={image[1]} className="w-full border border-border/60" loading="lazy" />
          {image[1] && <figcaption className="text-xs text-muted-foreground mt-2">{image[1]}</figcaption>}
        </figure>,
      );
      i++;
      continue;
    }

    if (line.startsWith("> ")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quote.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote key={key++} className="border-l-2 border-gold pl-5 py-1 my-8 text-lg italic text-foreground/85 leading-relaxed">
          {renderInline(quote.join(" "), `q-${key}`)}
        </blockquote>,
      );
      continue;
    }

    if (/^[-*] /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*] /.test(lines[i].trim())) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <ul key={key++} className="list-disc pl-6 my-6 space-y-2 text-foreground/80 leading-relaxed">
          {items.map((it, n) => (
            <li key={n}>{renderInline(it, `ul-${key}-${n}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\. /, ""));
        i++;
      }
      blocks.push(
        <ol key={key++} className="list-decimal pl-6 my-6 space-y-2 text-foreground/80 leading-relaxed">
          {items.map((it, n) => (
            <li key={n}>{renderInline(it, `ol-${key}-${n}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i].trim())) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={key++} className="text-[17px] leading-[1.8] text-foreground/80 my-5">
        {renderInline(para.join(" "), `p-${key}`)}
      </p>,
    );
  }

  return <div>{blocks}</div>;
}
