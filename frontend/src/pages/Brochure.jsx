import React, { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js";

const Brochure = () => {
  const containerRef = useRef(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [scale, setScale] = useState(1.2);
  const [loading, setLoading] = useState(true);

  // Load PDF
  useEffect(() => {
    let cancelled = false;

    const loadPdf = async () => {
      try {
        const pdf = await pdfjsLib
          .getDocument("/Aurora_26.pdf")
          .promise;
        if (!cancelled) setPdfDoc(pdf);
      } catch (err) {
        console.error("PDF load error", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      if (pdfDoc?.destroy) pdfDoc.destroy();
    };
  }, []);

  // Render all pages (scroll-based)
  useEffect(() => {
    if (!pdfDoc || !containerRef.current) return;

    const container = containerRef.current;

    const renderPages = async () => {
      container.innerHTML = "";

      for (let i = 1; i <= pdfDoc.numPages; i++) {
        const page = await pdfDoc.getPage(i);

        // Base viewport (scale = 1)
        const baseViewport = page.getViewport({ scale: 1 });

        // Auto-fit width
        const containerWidth = container.clientWidth - 32; // padding safety
        const fitScale = containerWidth / baseViewport.width;

        // Final scale (mobile auto-fit + user zoom)
        const finalScale = Math.min(scale, fitScale);

        const viewport = page.getViewport({ scale: finalScale });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        const dpr = window.devicePixelRatio || 1;
        canvas.width = viewport.width * dpr;
        canvas.height = viewport.height * dpr;
        canvas.style.width = `${viewport.width}px`;
        canvas.style.height = `${viewport.height}px`;

        context.setTransform(dpr, 0, 0, dpr, 0, 0);

        canvas.className = "mx-auto rounded-lg shadow-xl mb-6";

        container.appendChild(canvas);

        await page.render({
          canvasContext: context,
          viewport,
        }).promise;
      }
    };

    // Initial render
    renderPages();

    // Re-render on resize
    window.addEventListener("resize", renderPages);

    // Cleanup
    return () => {
      window.removeEventListener("resize", renderPages);
    };
  }, [pdfDoc, scale]);

  return (
    <div className="w-full min-h-screen pt-28 pb-20 bg-[#03040a] text-white flex justify-center">
      <div className="w-full max-w-5xl px-4">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Aurora ’26 Brochure</h1>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setScale(s => Math.max(0.6, s - 0.1))}
              className="px-2 py-1 rounded bg-white/10 hover:bg-white/20"
            >
              −
            </button>
            <span className="text-sm">{Math.round(scale * 100)}%</span>
            <button
              onClick={() => setScale(s => Math.min(3, s + 0.1))}
              className="px-2 py-1 rounded bg-white/10 hover:bg-white/20"
            >
              +
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="bg-white/5 rounded-lg p-4 overflow-y-auto"
          style={{ maxHeight: "80vh" }}
        >
          {loading && (
            <div className="text-center py-20 text-white/60">
              Loading brochure…
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Brochure;
