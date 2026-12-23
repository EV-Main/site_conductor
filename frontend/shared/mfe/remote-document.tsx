// Host primitive for *document* microfrontends: a self-contained static HTML
// document (the typst-built whitepaper and research reports), composed into the
// page without an iframe.
//
// The document's <body> goes into the LIGHT DOM and the host styles it
// (`document-body` in redesign.css). The <style> a build carries, which is for
// viewing the raw file, is stripped: its bare-tag rules would restyle the host.
// A pure Server Component: the text is in the first response, with no client JS.
//
// Trust boundary: the HTML is operator-controlled (in-repo typst builds that the
// flake copies), so it is code, and nothing sanitizes it. If documents ever come
// from users, sanitize here.

import { type ReactNode } from "react";

import { extractBodyInner } from "./doc-html";
import { loadDocHtml } from "./doc-source";

export interface RemoteDocumentProps {
  /** Document URL — site-relative (read from public/) or absolute (a doc service). */
  src: string;
  className?: string;
  /** Shown if the document can't be loaded. */
  fallback?: ReactNode;
}

export async function RemoteDocument({
  src,
  className,
  fallback = null,
}: RemoteDocumentProps) {
  let inner: string;
  try {
    inner = extractBodyInner(await loadDocHtml(src))
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      // The page around the document already has its one <h1>.
      .replace(/<h1\b/gi, "<h2")
      .replace(/<\/h1>/gi, "</h2>")
      // Without `alt` a screen reader reads out the data URI. The captions
      // under the figures describe them.
      .replace(/<img(?![^>]*\salt=)/gi, '<img alt=""');
  } catch {
    return <>{fallback}</>;
  }
  return (
    <div className={className} dangerouslySetInnerHTML={{ __html: inner }} />
  );
}
