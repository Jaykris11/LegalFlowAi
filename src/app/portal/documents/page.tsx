"use client";

import * as React from "react";
import { Upload, FileText, Download, Trash2, ShieldCheck, AlertTriangle } from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { ORG_ID } from "@/lib/data/seed";
import { cn, formatDate, formatBytes } from "@/lib/utils";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export default function PortalDocuments() {
  const { session, documents, addDocument, removeDocument } = useStore();
  const clientId = session?.clientId ?? "";
  const mine = documents
    .filter((d) => d.clientId === clientId)
    .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());

  const [category, setCategory] = React.useState("Identity");
  const [error, setError] = React.useState("");
  const [drag, setDrag] = React.useState(false);
  const [pendingDelete, setPendingDelete] = React.useState<string | null>(null);
  const fileInput = React.useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    setError("");
    for (const file of Array.from(files)) {
      if (file.size > MAX_BYTES) {
        setError(`"${file.name}" exceeds the 5 MB limit.`);
        continue;
      }
      if (!ALLOWED.includes(file.type)) {
        setError(`"${file.name}" has an unsupported type (PDF, Word, or image).`);
        continue;
      }
      try {
        const dataUrl = await fileToDataUrl(file);
        addDocument({
          organizationId: ORG_ID,
          clientId,
          name: file.name,
          mimeType: file.type,
          sizeBytes: file.size,
          uploadedBy: session?.name ?? "Client",
          category,
          dataUrl,
        });
      } catch {
        setError(`Could not read "${file.name}".`);
      }
    }
    if (fileInput.current) fileInput.current.value = "";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-navy">Documents</h1>
        <p className="mt-1 text-sm text-slate-light">Securely upload and view files for your matter.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); handleFiles(e.dataTransfer.files); }}
            className={cn(
              "flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors",
              drag ? "border-gold bg-gold/5" : "border-border bg-card",
            )}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy/5 text-navy">
              <Upload className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-medium text-navy">Drag &amp; drop files here</p>
            <p className="mt-1 text-xs text-slate-light">PDF, Word, or images · up to 5 MB each</p>
            <button
              onClick={() => fileInput.current?.click()}
              className="mt-4 rounded-md bg-navy px-4 py-2 text-sm font-semibold text-ivory hover:bg-navy-700"
            >
              Choose files
            </button>
            <input
              ref={fileInput}
              type="file"
              multiple
              accept={ALLOWED.join(",")}
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger">
              <AlertTriangle className="h-3.5 w-3.5" /> {error}
            </div>
          )}

          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-3.5">
              <h2 className="font-display text-base font-semibold text-navy">Your files ({mine.length})</h2>
            </div>
            <div className="divide-y divide-border">
              {mine.length === 0 && (
                <p className="px-5 py-10 text-center text-sm text-slate-light">No documents uploaded yet.</p>
              )}
              {mine.map((d) => (
                <div key={d.id} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-navy/5 text-navy">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-navy">{d.name}</p>
                      <p className="text-[11px] text-slate-light">{formatDate(d.uploadedAt)} · {formatBytes(d.sizeBytes)} · {d.category}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {d.dataUrl && (
                      <a
                        href={d.dataUrl}
                        download={d.name}
                        className="rounded-md p-1.5 text-slate hover:bg-navy/5 hover:text-navy"
                        title="Download"
                        aria-label={`Download ${d.name}`}
                      >
                        <Download className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      onClick={() => setPendingDelete(d.id)}
                      className="rounded-md p-1.5 text-slate hover:bg-danger/10 hover:text-danger"
                      title="Remove"
                      aria-label={`Remove ${d.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-display text-base font-semibold text-navy">Upload to folder</h2>
            <p className="mt-1 text-xs text-slate-light">Choose a category before uploading.</p>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-3 h-10 w-full rounded-md border border-border bg-white px-3 text-sm text-navy focus:border-gold focus:outline-none"
            >
              {["Identity", "Financial", "Court", "Correspondence", "Other"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="flex items-start gap-2 rounded-xl border border-border bg-card p-4 text-[11px] leading-snug text-slate">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
            <span>Files are visible only to you and your legal team. This is a demo — please don&apos;t upload real confidential documents.</span>
          </div>
        </div>
      </div>

      {pendingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 px-4" onClick={() => setPendingDelete(null)}>
          <div className="w-full max-w-sm rounded-xl border border-border bg-card p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-lg font-semibold text-navy">Remove document?</h3>
            <p className="mt-2 text-sm text-slate">This will remove the file from your portal. This cannot be undone.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setPendingDelete(null)} className="rounded-md border border-border px-3 py-2 text-sm text-slate hover:bg-ivory">Cancel</button>
              <button
                onClick={() => { removeDocument(pendingDelete); setPendingDelete(null); }}
                className="rounded-md bg-danger px-3 py-2 text-sm font-semibold text-white hover:opacity-90"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}