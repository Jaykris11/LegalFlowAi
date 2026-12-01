"use client";

import * as React from "react";
import {
  Upload,
  FileText,
  Download,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import { useStore } from "@/lib/store/store-provider";
import { useNow } from "@/lib/use-now";
import { ORG_ID } from "@/lib/data/seed";
import { DashboardShell } from "@/components/dashboard/shell";
import { formatDate, formatBytes, relativeTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = ["application/pdf", "image/jpeg", "image/png", "image/webp", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

export default function DocumentsPage() {
  const { documents, addDocument, removeDocument } = useStore();
  const [dragging, setDragging] = React.useState(false);
  const [error, setError] = React.useState("");
  const [pendingDelete, setPendingDelete] = React.useState<string | null>(null);
  const fileInput = React.useRef<HTMLInputElement>(null);
  const now = useNow();

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    for (const file of Array.from(files)) {
      if (file.size > MAX_BYTES) {
        setError(`"${file.name}" exceeds the 5 MB limit.`);
        continue;
      }
      if (!ALLOWED.includes(file.type)) {
        setError(`"${file.name}" has an unsupported type.`);
        continue;
      }
      try {
        const dataUrl = await fileToDataUrl(file);
        addDocument({
          organizationId: ORG_ID,
          name: file.name,
          mimeType: file.type,
          sizeBytes: file.size,
          uploadedBy: "Staff",
          category: "Document",
          dataUrl,
        });
      } catch {
        setError(`Could not read "${file.name}".`);
      }
    }
    if (fileInput.current) fileInput.current.value = "";
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const targetDoc = documents.find((d) => d.id === pendingDelete) || null;

  return (
    <DashboardShell>
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-navy">Documents</h1>
            <p className="mt-1 text-sm text-slate-light">
              Secure document vault · {documents.length} files · 5 MB max
            </p>
          </div>
          <Button onClick={() => fileInput.current?.click()}>
            <Upload className="h-4 w-4" /> Upload document
          </Button>
          <input
            ref={fileInput}
            type="file"
            multiple
            hidden
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => fileInput.current?.click()}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors",
            dragging ? "border-gold bg-gold/5" : "border-border bg-card hover:bg-ivory/50",
          )}
        >
          <Upload className="h-6 w-6 text-slate-light" />
          <p className="mt-2 text-sm font-medium text-navy">Drag &amp; drop documents here</p>
          <p className="mt-0.5 text-xs text-slate-light">or click to browse — PDFs, images, and Office files up to 5 MB each</p>
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/10 p-3 text-xs text-danger">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
            <button className="ml-auto font-medium underline" onClick={() => setError("")}>Dismiss</button>
          </div>
        )}

        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="divide-y divide-border">
            {documents.length === 0 && (
              <p className="px-5 py-16 text-center text-sm text-slate-light">No documents uploaded yet.</p>
            )}
            {documents.map((d) => (
              <div key={d.id} className="flex items-center gap-4 px-5 py-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-navy">
                  <FileText className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-navy">{d.name}</p>
                  <p className="text-xs text-slate-light">
                    {formatBytes(d.sizeBytes)} · {formatDate(d.uploadedAt)} · {relativeTime(d.uploadedAt, now)}
                  </p>
                </div>
                <a
                  href={d.dataUrl}
                  download={d.name}
                  aria-label={`Download ${d.name}`}
                  className="rounded-md p-2 text-slate hover:bg-navy/5 hover:text-navy"
                >
                  <Download className="h-4 w-4" />
                </a>
                <button
                  onClick={() => setPendingDelete(d.id)}
                  aria-label={`Delete ${d.name}`}
                  className="rounded-md p-2 text-slate hover:bg-danger/10 hover:text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={!!targetDoc}
        onClose={() => setPendingDelete(null)}
        onConfirm={() => {
          if (targetDoc) removeDocument(targetDoc.id);
          setPendingDelete(null);
        }}
        title="Delete document?"
        message={`This permanently removes “${targetDoc?.name}” from the vault. This action is logged.`}
        confirmLabel="Delete"
      />
    </DashboardShell>
  );
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}