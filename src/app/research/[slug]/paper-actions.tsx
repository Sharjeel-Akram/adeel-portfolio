"use client";

import { ArrowLeft, Download, FileText, Printer } from "lucide-react";
import Link from "next/link";

interface PaperActionsProps {
  pdfFile: string;
  docxFile: string;
}

export default function PaperActions({ pdfFile, docxFile }: PaperActionsProps) {
  return (
    <div className="paper-actions">
      <Link href="/#projects" className="paper-back">
        <ArrowLeft size={16} /> Back to Portfolio
      </Link>
      <div className="paper-action-buttons">
        <a
          className="paper-download-pdf"
          href={`/research-papers/pdf/${encodeURIComponent(pdfFile)}`}
          download
        >
          <Download size={16} /> Download PDF Paper
        </a>
        <a
          className="paper-download-docx"
          href={`/research-papers/${encodeURIComponent(docxFile)}`}
          download
        >
          <FileText size={16} /> Download Word (.docx)
        </a>
        <button type="button" className="paper-print" onClick={() => window.print()}>
          <Printer size={16} /> Print View
        </button>
      </div>
    </div>
  );
}
