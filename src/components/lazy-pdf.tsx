"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const PDFViewer = dynamic(
  () =>
    import("@/components/extend/pdf-viewer").then((module) => module.PDFViewer),
  {
    ssr: false,
    loading: () => (
      <output className="pdf-loading">
        Loading the document viewer…
      </output>
    ),
  },
);

export function LazyPdf({
  src,
  title,
  size,
}: {
  src: string;
  title: string;
  size: string;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <section className="document-section" aria-label={title}>
      <div className="document-heading">
        <div>
          <h2>{title}</h2>
          <p>{size}</p>
        </div>
        <a href={src} download className="quiet-link">
          Download PDF
        </a>
      </div>
      {loaded ? (
        <div className="pdf-frame" data-lenis-prevent>
          <PDFViewer
            src={src}
            fileName={src.split("/").pop()}
            defaultZoom="fit-width"
            showUpload={false}
            className="h-full"
          />
        </div>
      ) : (
        <div className="pdf-placeholder">
          <p>Read the slides here, or download a copy.</p>
          <Button variant="outline" onClick={() => setLoaded(true)}>
            Load presentation
          </Button>
        </div>
      )}
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        className="quiet-link pdf-open-link"
      >
        Open PDF in a new tab
      </a>
    </section>
  );
}
