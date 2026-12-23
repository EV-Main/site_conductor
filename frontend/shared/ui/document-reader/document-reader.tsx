import { Suspense, type ReactNode } from "react";

import { RemoteDocument } from "@/shared/mfe";

import { DocumentSkeleton } from "./document-skeleton";

/**
 * The compiled document below the masthead of its page. The whitepaper and the
 * reports both render through this, so they read the same. The boundary lets the
 * masthead arrive first: a document can be hundreds of kilobytes.
 */
export function DocumentReader({
  htmlSrc,
  fallback,
}: {
  /** Path to the document's html build, passed to `RemoteDocument`. */
  htmlSrc: string;
  /** Shown in place of a document whose build can't be loaded. */
  fallback: ReactNode;
}) {
  return (
    <Suspense fallback={<DocumentSkeleton />}>
      <RemoteDocument
        src={htmlSrc}
        className="document-column document-body prose max-w-none break-words prose-invert"
        fallback={
          <div className="document-column min-h-[40svh]">{fallback}</div>
        }
      />
    </Suspense>
  );
}
