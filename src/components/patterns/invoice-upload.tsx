import * as React from "react";
import { AlertTriangle, ArrowDown, Check, ChevronDown, Copy, FileText, FileUp, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Invoice upload: what her invoice must show, then one drop zone (contractor's own invoice, DEV-47 + DEV-38, 23 Nov).
 * Research: Wise and Mercury account details (each value copyable, one Copy all), Xero / QuickBooks invoice preview
 * (Bill to block, then the line and its amount), Polaris DropZone (drag-over, inline error, click fallback), Visa file
 * upload (one uploader, a file card while it uploads, Cancel), Remote CoR (her own PDF, details must match it).
 *
 *   InvoiceMustShow  a small invoice card: Bill to (name, address, numbers), the fee line and amount, the VAT note.
 *                    Each value has a copy button (Check for 1.5 s, announced "Copied"); Copy all copies the Bill to block.
 *   InvoiceDropzone  idle, dragover, uploading (file card, progress, Cancel), error (headline, one line, Choose another file).
 *                    A <label> around a sr-only file input: Tab reaches it, Enter or Space opens the picker.
 * One implementation in fronted-storybook and the prototype (byte-identical, npm run patterns:check).
 */

const copyText = async (text: string): Promise<boolean> => {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
};

export function CopyValue({ label, value, className }: { label: string; value: string; className?: string }) {
  const [done, setDone] = React.useState(false);
  React.useEffect(() => { if (!done) return; const t = window.setTimeout(() => setDone(false), 1500); return () => window.clearTimeout(t); }, [done]);
  return (
    <button type="button" aria-label={`Copy ${label}`} title={`Copy ${label}`}
      onClick={async () => { await copyText(value); setDone(true); }}
      className={cn("inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", done && "text-primary", className)}>
      {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">{done ? "Copied" : ""}</span>
    </button>
  );
}

export interface InvoiceMustShowProps {
  billTo: { name: string; address: string; numbers: string };
  line: { description: string; amount: string };
  vat?: string;
  /** One quiet line under the card (e.g. "A guide, not tax advice.") */
  note?: string;
  title?: string;
  /** After upload (beside her entries): one quiet row that opens the card; closed by default */
  collapsible?: boolean;
  defaultOpen?: boolean;
  className?: string;
}

const Row = ({ label, children }: { label?: string; children: React.ReactNode }) => (
  <div className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-x-4">
    <span className="pt-1 text-xs text-muted-foreground">{label}</span>
    <div className="min-w-0">{children}</div>
  </div>
);
const Value = ({ label, value, strong, mono }: { label: string; value: string; strong?: boolean; mono?: boolean }) => (
  <div className="group flex min-h-7 items-center justify-between gap-2">
    <span className={cn("min-w-0 text-sm text-foreground", strong && "font-medium", mono && "tabular-nums")}>{value}</span>
    <CopyValue label={label} value={value} className="opacity-70 group-hover:opacity-100 focus-visible:opacity-100" />
  </div>
);

export function InvoiceMustShow({ billTo, line, vat, note, title = "Your invoice must show", collapsible, defaultOpen = false, className }: InvoiceMustShowProps) {
  const [all, setAll] = React.useState(false);
  const [open, setOpen] = React.useState(!collapsible || defaultOpen);
  React.useEffect(() => { if (!all) return; const t = window.setTimeout(() => setAll(false), 1500); return () => window.clearTimeout(t); }, [all]);
  return (
    <div className={className} data-ds="design-system-invoice-upload--invoice-upload-page">
      <section aria-label={title} className="rounded-xl border border-border/60 bg-card shadow-sm">
        <div className={cn("flex items-center justify-between gap-3 px-4 py-2.5", open && "border-b border-border/50")}>
          {collapsible ? (
            <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}
              className="flex min-w-0 items-center gap-1.5 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <ChevronDown className={cn("h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform", !open && "-rotate-90")} aria-hidden="true" />
              <h3 className="shrink-0 text-xs font-medium text-muted-foreground">{title}</h3>
              {!open && <span className="truncate text-xs text-foreground/80">· {billTo.name} · {line.amount}</span>}
            </button>
          ) : <h3 className="text-xs font-medium text-muted-foreground">{title}</h3>}
          <button type="button" onClick={async () => { await copyText([billTo.name, billTo.address, billTo.numbers].join("\n")); setAll(true); }}
            className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {all ? <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            {all ? "Copied" : "Copy bill to"}
          </button>
        </div>
        {open && <div className="space-y-3 px-4 py-3">
          <Row label="Bill to">
            <Value label="company name" value={billTo.name} strong />
            <Value label="address" value={billTo.address} />
            <Value label="org and VAT number" value={billTo.numbers} mono />
          </Row>
          <div className="border-t border-dashed border-border/70" />
          <Row label="Fee line"><Value label="fee description" value={line.description} /></Row>
          <Row label="Amount"><Value label="amount" value={line.amount} strong mono /></Row>
          {vat && (
            <>
              <div className="border-t border-dashed border-border/70" />
              <Row label="VAT"><p className="py-1 text-sm text-foreground">{vat}</p></Row>
            </>
          )}
          {collapsible && note && <p className="text-xs text-muted-foreground">{note}</p>}
        </div>}
      </section>
      {!collapsible && note && <p className="mt-2 px-1 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
}

export type InvoiceDropzoneState = "idle" | "dragover" | "uploading" | "error";

export interface InvoiceDropzoneProps {
  inputId: string;
  accept: string;
  /** One quiet line: "PDF only · up to 10 MB" */
  hint: string;
  /** Force a state (Storybook, captures); otherwise drag-over follows the pointer */
  state?: InvoiceDropzoneState;
  error?: { head: string; sub: string } | null;
  file?: { name: string; size: string } | null;
  /** 0-100 while uploading */
  progress?: number;
  onFiles?: (files: File[]) => void;
  onCancel?: () => void;
  /** After a failed upload: try the same file again */
  onRetry?: () => void;
  className?: string;
}

export function InvoiceDropzone({ inputId, accept, hint, state, error, file, progress = 0, onFiles, onCancel, onRetry, className }: InvoiceDropzoneProps) {
  const [over, setOver] = React.useState(false);
  const s: InvoiceDropzoneState = state ?? (file ? "uploading" : error ? "error" : over ? "dragover" : "idle");
  const take = (list: FileList | null) => { const f = Array.from(list ?? []).slice(0, 1); if (f.length && onFiles) onFiles(f); };

  if (s === "uploading" && file) {
    return (
      <div className={cn("flex min-h-[240px] flex-col justify-center rounded-xl border-2 border-border/60 bg-card px-6 py-6", className)} aria-live="polite" aria-busy="true">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><FileText className="h-4 w-4" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
            <p className="text-xs text-muted-foreground">{file.size} · Uploading…</p>
          </div>
          {onCancel && (
            <button type="button" aria-label="Cancel upload" onClick={onCancel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label="Uploading" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
          <div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${Math.max(4, Math.min(100, progress))}%` }} />
        </div>
      </div>
    );
  }

  const isError = s === "error" && !!error;
  return (
    <label htmlFor={inputId}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}
      data-state={s}
      className={cn(
        "flex min-h-[240px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background",
        s === "dragover" ? "border-primary bg-primary/[0.06]" : isError ? "border-destructive/40 bg-destructive/[0.02]" : "border-border bg-muted/20 hover:border-primary/40 hover:bg-primary/[0.02]",
        className,
      )}>
      <span className={cn("mb-3 flex h-11 w-11 items-center justify-center rounded-full", isError ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary")}>
        {isError ? <AlertTriangle className="h-5 w-5" aria-hidden="true" /> : s === "dragover" ? <ArrowDown className="h-5 w-5" aria-hidden="true" /> : <FileUp className="h-5 w-5" aria-hidden="true" />}
      </span>
      {isError ? (
        <>
          <span role="alert" className="text-sm font-medium text-foreground">{error!.head}</span>
          <span className="mt-1 text-sm text-muted-foreground">{error!.sub}</span>
        </>
      ) : (
        <span className="text-sm font-medium text-foreground">{s === "dragover" ? "Drop to upload" : "Drag your invoice here"}</span>
      )}
      {s !== "dragover" && (onRetry && isError
        ? <span className="mt-4 flex gap-2">
            <button type="button" className={buttonVariants({ size: "sm" })} onClick={(e) => { e.preventDefault(); onRetry(); }}>Try again</button>
            <span className={cn(buttonVariants({ variant: "outline", size: "sm" }), "pointer-events-none")}>Choose another file</span>
          </span>
        : <span className={cn(buttonVariants({ variant: "outline", size: "sm" }), "pointer-events-none mt-4")}>{isError ? "Choose another file" : "Choose file"}</span>)}
      <span className="mt-3 text-xs text-muted-foreground">{hint}</span>
      <input id={inputId} type="file" accept={accept} className="sr-only" onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
    </label>
  );
}

/**
 * InvoiceUploadCard ("Upload: one card", &uploadone=1, 23 Nov; Jacques: the card and the dashed box read as two parts, and
 * the body repeated the panel's title). One card, read top to bottom: what her invoice must show, then the drop area as
 * the card's own footer. No title of its own (the panel header names the invoice). The whole card takes a drop.
 * Research: Stripe and Linear importers (one surface: what the file must contain beside the drop target), Ramp and Brex
 * receipts (the drop target is the record's own footer, not a second box), Xero "Upload bill" (a quiet one-line rule),
 * Wise account details (copy stays quiet), Polaris DropZone (drag-over outlines the whole target, inline error).
 *   States: idle · dragover (whole card outlined, footer "Drop to upload") · uploading (file row and bar in the footer;
 *   the prototype skips it and opens reading straight away) · error (footer turns to the error, Choose another file).
 */
export type InvoiceUploadCardState = InvoiceDropzoneState;

export interface InvoiceUploadCardProps {
  /** Her own facts; null for an ad hoc invoice (then `sub` is the only line above the drop area), or for the drop area
   *  alone (no `sub`): the guidance is deferred to DEV-47 (&uploaddrop=1) */
  facts: { billTo: { name: string; address: string; numbers: string }; line: { description: string; amount: string }; vat?: string } | null;
  sub?: string;
  /** Under the VAT line, e.g. "A guide, not tax advice." (shown only with a VAT line) */
  note?: string;
  inputId: string;
  accept: string;
  hint: string;
  state?: InvoiceUploadCardState;
  error?: { head: string; sub: string } | null;
  file?: { name: string; size: string } | null;
  progress?: number;
  onFiles?: (files: File[]) => void;
  onRetry?: () => void;
  /** "filled" (default, "Upload: one card"): a card with fill and shadow, the drop area a compact footer row.
   *  "outline" ("Upload: outlined card", &uploadoutline=1): no fill or shadow, one clean border, roomier facts, and the
   *  drop area a tall centred footer (icon, Drop your invoice here, hint, Choose file) still attached to the card's foot. */
  variant?: "filled" | "outline";
  className?: string;
}

const Fact = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="grid grid-cols-[72px_minmax(0,1fr)] items-start gap-x-4 py-1.5">
    <dt className="pt-0.5 text-xs text-muted-foreground">{label}</dt>
    <dd className="min-w-0">{children}</dd>
  </div>
);
const FactValue = ({ label, value, strong, mono }: { label: string; value: string; strong?: boolean; mono?: boolean }) => (
  <div className="group flex min-h-6 items-center justify-between gap-2">
    <span className={cn("min-w-0 text-sm text-foreground", strong && "font-medium", mono && "tabular-nums")}>{value}</span>
    <CopyValue label={label} value={value} className="h-6 w-6 opacity-40 group-hover:opacity-100 focus-visible:opacity-100" />
  </div>
);

export function InvoiceUploadCard({ facts, sub, note, inputId, accept, hint, state, error, file, progress = 0, onFiles, onRetry, variant = "filled", className }: InvoiceUploadCardProps) {
  const ol = variant === "outline";
  const [over, setOver] = React.useState(false);
  const [all, setAll] = React.useState(false);
  React.useEffect(() => { if (!all) return; const t = window.setTimeout(() => setAll(false), 1500); return () => window.clearTimeout(t); }, [all]);
  const s: InvoiceUploadCardState = state ?? (file ? "uploading" : over ? "dragover" : error ? "error" : "idle");
  const isError = s === "error" && !!error;
  const take = (list: FileList | null) => { const f = Array.from(list ?? []).slice(0, 1); if (f.length && onFiles) onFiles(f); };
  const b = facts?.billTo;

  return (
    <section aria-label={facts ? "Your invoice must show" : "Upload your invoice"} data-state={s} data-ds="design-system-invoice-upload--invoice-upload-page"
      onDragOver={(e) => { e.preventDefault(); if (s !== "uploading") setOver(true); }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false); }}
      onDrop={(e) => { e.preventDefault(); setOver(false); if (s !== "uploading") take(e.dataTransfer.files); }}
      data-variant={variant}
      className={cn("overflow-hidden rounded-xl border transition-[border-color,box-shadow]", ol ? "bg-transparent" : "bg-card shadow-sm",
        s === "dragover" ? "border-primary ring-4 ring-primary/10" : isError ? "border-destructive/30" : ol ? "border-border" : "border-border/60", className)}>
      {facts && b ? (
        <div className={ol ? "px-6 pb-5 pt-5" : "px-5 pb-3 pt-4"}>
          <div className={cn("flex items-center justify-between gap-3", ol ? "mb-3" : "mb-1.5")}>
            <h3 className="text-sm font-medium text-foreground">Your invoice must show</h3>
            <button type="button" onClick={async () => { await copyText([b.name, b.address, b.numbers].join("\n")); setAll(true); }}
              className="-mr-1.5 inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {all ? <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              {all ? "Copied" : "Copy bill to"}
            </button>
          </div>
          <dl className={ol ? "space-y-1" : undefined}>
            <Fact label="Bill to">
              <FactValue label="company name" value={b.name} strong />
              <FactValue label="address" value={b.address} />
              <FactValue label="org and VAT number" value={b.numbers} mono />
            </Fact>
            <Fact label="Fee line"><FactValue label="fee description" value={facts.line.description} /></Fact>
            <Fact label="Amount"><FactValue label="amount" value={facts.line.amount} strong mono /></Fact>
            {facts.vat && (
              <Fact label="VAT">
                <p className="text-sm text-foreground">{facts.vat}</p>
                {note && <p className="mt-0.5 text-xs text-muted-foreground">{note}</p>}
              </Fact>
            )}
          </dl>
        </div>
      ) : sub ? <p className={cn("text-sm text-muted-foreground", ol ? "px-6 py-5" : "px-5 pb-3 pt-4")}>{sub}</p> : null}

      {s === "uploading" && file ? (
        <div className="border-t border-border/60 bg-muted/30 px-5 py-4" aria-live="polite" aria-busy="true">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><FileText className="h-4 w-4" aria-hidden="true" /></span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
              <p className="text-xs text-muted-foreground">{file.size} · Uploading…</p>
            </div>
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label="Uploading" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
            <div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${Math.max(4, Math.min(100, progress))}%` }} />
          </div>
        </div>
      ) : ol ? (
        /* Outline: the drop area is the card's tall foot, a clear target with room around it (Jacques, 23 Nov) */
        <label htmlFor={inputId}
          className={cn("flex cursor-pointer flex-col items-center justify-center px-6 py-10 text-center transition-colors focus-within:outline-none focus-within:ring-2 focus-within:ring-inset focus-within:ring-ring",
            b || sub ? "min-h-[232px] border-t" : "min-h-[246px]",   /* nothing above it (no facts): the card is the drop area, the same height in every state */
            s === "dragover" ? "border-primary/30 bg-primary/[0.06]" : isError ? "border-destructive/20 bg-destructive/[0.03]" : "border-border bg-muted/30 hover:bg-primary/[0.03]")}>
          {/* data-upload-icon: the Fronted brand tints it yellow with a yellow-400 edge (fronted-brand.css / Storybook globals.css) */}
          <span data-upload-icon={isError ? undefined : ""} className={cn("flex h-12 w-12 items-center justify-center rounded-full", isError ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary")}>
            {isError ? <AlertTriangle className="h-5 w-5" aria-hidden="true" /> : s === "dragover" ? <ArrowDown className="h-5 w-5" aria-hidden="true" /> : <FileUp className="h-5 w-5" aria-hidden="true" />}
          </span>
          {isError ? (
            <>
              <span role="alert" className="mt-4 text-sm font-medium text-foreground">{error!.head}</span>
              <span className="mt-1 max-w-[360px] text-sm text-muted-foreground">{error!.sub}</span>
            </>
          ) : (
            <>
              <span className="mt-4 text-base font-medium text-foreground">{s === "dragover" ? "Drop to upload" : "Drop your invoice here"}</span>
              <span className="mt-1 text-sm text-muted-foreground">{hint}</span>
            </>
          )}
          {s !== "dragover" && (
            <span className="mt-5 flex flex-wrap justify-center gap-2">
              {isError && onRetry && <button type="button" className={buttonVariants({ size: "sm" })} onClick={(e) => { e.preventDefault(); onRetry(); }}>Try again</button>}
              <span className={cn(buttonVariants({ variant: "outline", size: "sm" }), "pointer-events-none bg-background")}>{isError ? "Choose another file" : "Choose file"}</span>
            </span>
          )}
          <input id={inputId} type="file" accept={accept} className="sr-only" onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
        </label>
      ) : (
        <label htmlFor={inputId}
          className={cn("flex cursor-pointer flex-col gap-3 border-t px-5 py-4 transition-colors focus-within:outline-none focus-within:ring-2 focus-within:ring-inset focus-within:ring-ring sm:flex-row sm:items-center sm:gap-4",
            s === "dragover" ? "border-primary/30 bg-primary/[0.06]" : isError ? "border-destructive/20 bg-destructive/[0.04]" : "border-border/60 bg-muted/30 hover:bg-muted/50")}>
          <span className="flex min-w-0 flex-1 items-center gap-3">
            <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full", isError ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary")}>
              {isError ? <AlertTriangle className="h-4 w-4" aria-hidden="true" /> : s === "dragover" ? <ArrowDown className="h-4 w-4" aria-hidden="true" /> : <FileUp className="h-4 w-4" aria-hidden="true" />}
            </span>
            <span className="min-w-0">
              {isError ? (
                <>
                  <span role="alert" className="block text-sm font-medium text-foreground">{error!.head}</span>
                  <span className="block text-xs text-muted-foreground">{error!.sub}</span>
                </>
              ) : (
                <>
                  <span className="block text-sm font-medium text-foreground">{s === "dragover" ? "Drop to upload" : "Drop your invoice here"}</span>
                  <span className="block text-xs text-muted-foreground">{hint}</span>
                </>
              )}
            </span>
          </span>
          {s !== "dragover" && (
            <span className="flex shrink-0 gap-2">
              {isError && onRetry && <button type="button" className={buttonVariants({ size: "sm" })} onClick={(e) => { e.preventDefault(); onRetry(); }}>Try again</button>}
              <span className={cn(buttonVariants({ variant: "outline", size: "sm" }), "pointer-events-none bg-card")}>{isError ? "Choose another file" : "Choose file"}</span>
            </span>
          )}
          <input id={inputId} type="file" accept={accept} className="sr-only" onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
        </label>
      )}
    </section>
  );
}
