import { useEffect } from "react";

type Meta = {
  title: string;
  description?: string | null;
  image?: string | null;
  url?: string | null;
};

type Base = Record<string, string | null>;

function readMeta(attr: "name" | "property", key: string): string | null {
  return document.head.querySelector(`meta[${attr}="${key}"]`)?.getAttribute("content") ?? null;
}

function writeMeta(attr: "name" | "property", key: string, content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (content == null || content === "") {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

// Captured once, so leaving a page restores the site defaults from index.html.
let baseTitle: string | null = null;
let baseMeta: Base | null = null;

function getBase(): { title: string; meta: Base } {
  if (baseTitle == null || baseMeta == null) {
    baseTitle = document.title;
    baseMeta = {
      description: readMeta("name", "description"),
      "og:title": readMeta("property", "og:title"),
      "og:description": readMeta("property", "og:description"),
      "og:image": readMeta("property", "og:image"),
      "og:url": readMeta("property", "og:url"),
      "og:type": readMeta("property", "og:type"),
      "twitter:card": readMeta("name", "twitter:card"),
      "twitter:title": readMeta("name", "twitter:title"),
      "twitter:description": readMeta("name", "twitter:description"),
      "twitter:image": readMeta("name", "twitter:image"),
    };
  }
  return { title: baseTitle, meta: baseMeta };
}

/** Sets the tab title, share description and share image for the current page. */
export function usePageMeta({ title, description, image, url }: Meta) {
  useEffect(() => {
    const base = getBase();
    document.title = title;
    writeMeta("property", "og:title", title);
    writeMeta("name", "twitter:title", title);
    if (description !== undefined) {
      writeMeta("name", "description", description);
      writeMeta("property", "og:description", description);
      writeMeta("name", "twitter:description", description);
    }
    if (image !== undefined) {
      writeMeta("property", "og:image", image);
      writeMeta("name", "twitter:image", image);
      writeMeta("name", "twitter:card", image ? "summary_large_image" : base.meta["twitter:card"]);
    }
    if (url !== undefined) {
      writeMeta("property", "og:url", url);
      writeMeta("property", "og:type", url ? "article" : base.meta["og:type"]);
    }
    return () => {
      document.title = base.title;
      (Object.keys(base.meta) as string[]).forEach((key) => {
        const value = base.meta[key];
        const attr = key.startsWith("og:") ? "property" : "name";
        writeMeta(attr, key, value);
      });
    };
  }, [title, description, image, url]);
}
