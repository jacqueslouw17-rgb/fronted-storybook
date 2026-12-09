import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { InvoiceDropzone, InvoiceMustShow, InvoiceUploadCard } from "@/components/patterns/invoice-upload";
import { DocTable, Guidelines, KeyboardTable, Kbd, PageHeader, Section, wrap } from "./_docTable";
import { phoneOf, withResponsive } from "./_patternDocs";
import "./tokens.css";
import "./typography.css";

/**
 * Patterns — Invoice upload. The contractor's upload step (prototype S19B07, S19Y01, S19UO01/05-08 --uploadv2, &uploadv2=1):
 * a small invoice card of what her invoice must show, each value copyable, then one drop zone. Same file as the prototype's
 * src/components/patterns/invoice-upload.tsx.
 */
const meta: Meta = {
  decorators: [withResponsive("Invoice upload", { phone: "The facts (bill to, line, VAT) stack above the drop area; each value keeps its copy button; the drop area fills the width.", tablet: "From 640 the facts and the drop area sit side by side.", desktop: "The same, in the invoice panel's column.", how: ["flex-col", "sm:flex-row sm:items-center sm:gap-4", "max-w-[360px] facts"] })],
   id: "design-system-invoice-upload", title: "Patterns/Invoice upload", parameters: { layout: "padded" } };
export default meta;
type Story = StoryObj;

const facts = {
  billTo: { name: "Fronted AS", address: "Bryggegata 24, 4514 Mandal, Norway", numbers: "Org 914 944 031 · VAT NO 914 944 031 MVA" },
  line: { description: "Design (product, UX, graphic), 1–31 January 2026", amount: "EUR 4,800.00" },
  vat: "0%, both VAT numbers, “Reverse charge” or your country's note",
};
const box: React.CSSProperties = { maxWidth: 560 };
const zone = (extra: Partial<React.ComponentProps<typeof InvoiceDropzone>>) => (
  <div style={box}><InvoiceDropzone inputId={`sb-${Math.random().toString(36).slice(2, 7)}`} accept=".pdf,application/pdf" hint="PDF only · up to 10 MB" {...extra} /></div>
);

const card = (extra: Partial<React.ComponentProps<typeof InvoiceUploadCard>>) => (
  <div style={box}><InvoiceUploadCard facts={facts} note="A guide, not tax advice." inputId={`sb-c-${Math.random().toString(36).slice(2, 7)}`} accept=".pdf,application/pdf" hint="PDF only · up to 10 MB" {...extra} /></div>
);

export const InvoiceUploadPage: Story = {
  name: "Invoice upload",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Patterns" status="Beta" title="Invoice upload"
        lead={<>The contractor's upload step: what her invoice must show, as a small invoice she can copy from, then one drop zone. PDF only, up to 10 MB, in one quiet line. Built from Wise and Mercury's copyable account details, Xero's invoice preview and Polaris's DropZone states.</>} />

      <Section title="The step" sub="Title, the card, the drop zone. Nothing else: no prose, no list of rules.">
        <div style={{ maxWidth: 560 }} className="space-y-5">
          <h2 className="text-lg font-semibold text-foreground">Upload your January invoice</h2>
          <InvoiceMustShow {...facts} note="A guide, not tax advice." />
          <InvoiceDropzone inputId="sb-step" accept=".pdf,application/pdf" hint="PDF only · up to 10 MB" />
        </div>
      </Section>

      <Section title="Drop area only (latest)" sub="InvoiceUploadCard variant=&quot;outline&quot; with facts null and no sub (&uploaddrop=1, 24 Nov): nothing above the drop area. The upload guidance is deferred to DEV-47.">
        <DocTable w0={120} head={["State", "Example", "Notes"]} rows={[
          ["Idle", card({ variant: "outline", facts: null }), "The same outlined card, no facts and no rule above: icon, Drop your invoice here, hint, Choose file (canvas S19B07)"],
          ["Drag-over", card({ variant: "outline", facts: null, state: "dragover" }), "As the outlined card (canvas S19DO01)"],
          ["Error: type", card({ variant: "outline", facts: null, state: "error", error: { head: "This file type isn't supported", sub: "Use a PDF." } }), "Canvas S19Y01"],
          ["Error: size", card({ variant: "outline", facts: null, state: "error", error: { head: "This file is too large", sub: "Use a file of up to 10 MB." } }), "Canvas S19Y02"],
        ]} />
      </Section>

      <Section title="Outlined card (deferred, DEV-47)" sub="InvoiceUploadCard variant=&quot;outline&quot; (&uploadoutline=1, 23 Nov): the one card as an outline, no fill or shadow, roomier facts; the drop area stays attached to its foot but taller and centred, a clear target.">
        <DocTable w0={120} head={["State", "Example", "Notes"]} rows={[
          ["Idle", card({ variant: "outline" }), "Card rounded-xl border-border bg-transparent, no shadow · facts px-6 py-5 · footer border-t bg-muted/30 min-h-[232px] py-10, centred: FileUp in a 48px circle (data-upload-icon: Fronted theme a yellow wash, primary/60, with a yellow-400 edge; interim primary/10), Drop your invoice here (text-base) + hint, Choose file (outline)"],
          ["Drag-over", card({ variant: "outline", state: "dragover" }), "Card border-primary ring-4 ring-primary/10 · footer bg-primary/[0.06] · ArrowDown · Drop to upload · no button (canvas S19DO01)"],
          ["Uploading", card({ variant: "outline", state: "uploading", file: { name: "lena-hoffmann-invoice-2026-001.pdf", size: "240 KB" }, progress: 54 }), "File row and a thin bar in the footer. The prototype skips it: once picked, the reading skeleton opens"],
          ["Error: type", card({ variant: "outline", state: "error", error: { head: "This file type isn't supported", sub: "Use a PDF." } }), "Card border-destructive/30 · footer bg-destructive/[0.03] · AlertTriangle · headline role=alert + one line · Choose another file"],
          ["Error: size", card({ variant: "outline", state: "error", error: { head: "This file is too large", sub: "Use a file of up to 10 MB." } }), "Same footer; the workspace's own wording"],
          ["Error: upload failed", card({ variant: "outline", state: "error", error: { head: "Your invoice didn't upload", sub: "Check your connection, then try again." }, onRetry: () => {} }), "Try again (primary) beside Choose another file"],
          ["No details on record", card({ variant: "outline", facts: { billTo: facts.billTo, line: facts.line } }), "No VAT line, no guide note (DEV-38)"],
          ["Ad hoc", card({ variant: "outline", facts: null, sub: "Billed to Fronted AS, without your service fee." }), "facts null: one line above the footer"],
        ]} />
      </Section>

      <Section title="One card (older)" sub="InvoiceUploadCard (&uploadone=1, 23 Nov): the facts and the drop area as one card, the drop area its footer. No title: the panel header names the invoice. The whole card takes a drop.">
        <DocTable w0={120} head={["State", "Example", "Notes"]} rows={[
          ["Idle", card({}), "Card rounded-xl border-border/60 bg-card shadow-sm · footer border-t bg-muted/30: FileUp in a primary/10 circle, Drop your invoice here + hint, Choose file (outline) right"],
          ["Drag-over", card({ state: "dragover" }), "Whole card border-primary ring-4 ring-primary/10 · footer bg-primary/[0.06] · ArrowDown · Drop to upload · no button"],
          ["Uploading", card({ state: "uploading", file: { name: "lena-hoffmann-invoice-2026-001.pdf", size: "240 KB" }, progress: 54 }), "File row and a thin bar in the footer. The prototype skips it: once picked, the reading skeleton opens"],
          ["Error: type", card({ state: "error", error: { head: "This file type isn't supported", sub: "Use a PDF." } }), "Card border-destructive/30 · footer bg-destructive/[0.04] · headline role=alert + one line · Choose another file"],
          ["Error: upload failed", card({ state: "error", error: { head: "Your invoice didn't upload", sub: "Check your connection, then try again." }, onRetry: () => {} }), "Try again (primary) beside Choose another file"],
          ["No details on record", card({ facts: { billTo: facts.billTo, line: facts.line } }), "No VAT line, no guide note (DEV-38)"],
          ["Ad hoc", card({ facts: null, sub: "Billed to Fronted AS, without your service fee." }), "facts null: one line above the footer"],
        ]} />
      </Section>

      <Section title="Drop zone states" sub="Every state the prototype shows.">
        <DocTable w0={120} head={["State", "Example", "Notes"]} rows={[
          ["Idle", zone({}), "border-2 border-dashed border-border bg-muted/20 · FileUp in a primary/10 circle · Choose file (outline) · hint text-xs muted"],
          ["Drag-over", zone({ state: "dragover" }), "border-primary bg-primary/[0.06] · ArrowDown · Drop to upload · no button"],
          ["Uploading", zone({ state: "uploading", file: { name: "lena-hoffmann-invoice-2026-001.pdf", size: "240 KB" }, progress: 54, onCancel: () => {} }), "A file card: name, size · Uploading…, progress bar (role=progressbar), X Cancel upload"],
          ["Error: type", zone({ state: "error", error: { head: "This file type isn't supported", sub: "Use a PDF." } }), "border-destructive/40 bg-destructive/[0.03] · AlertTriangle · headline role=alert + one line · Choose another file"],
          ["Error: size", zone({ state: "error", error: { head: "This file is too large", sub: "Use a file of up to 10 MB." } }), "Same; the workspace's own wording"],
          ["Error: upload failed", zone({ state: "error", error: { head: "Your invoice didn't upload", sub: "Check your connection, then try again." }, onRetry: () => {} }), "Try again (primary) beside Choose another file"],
        ]} />
      </Section>

      <Section title="What her invoice must show" sub="Her own values, never placeholders. Each value copies on its own; Copy bill to copies the three Bill to lines.">
        <DocTable w0={120} head={["Case", "Example", "Notes"]} rows={[
          ["VAT-registered, EU", <div style={box}><InvoiceMustShow {...facts} note="A guide, not tax advice." /></div>, "rounded-xl border-border/60 bg-card shadow-sm · label column 64px text-xs muted · dashed dividers like an invoice"],
          ["Norway, not registered", <div style={box}><InvoiceMustShow {...facts} vat="None; say you're not VAT-registered (register above NOK 50,000 a year)" /></div>, "The VAT line is the lean tip for her country and registration"],
          ["After upload, closed", <div style={box}><InvoiceMustShow {...facts} collapsible note="A guide, not tax advice." /></div>, "collapsible: one quiet row (title · Fronted AS · amount) above her entries; the chevron opens the card, Copy bill to stays"],
          ["No VAT line", <div style={box}><InvoiceMustShow billTo={facts.billTo} line={facts.line} /></div>, "vat is optional"],
        ]} />
      </Section>

      <Section title="Usage">
        <Guidelines
          dos={["One drop zone per panel; the card sits above it, read first.", "Put her real values in the card: legal entity, address, numbers, fee line, amount.", "Keep the file rule to one line under the button."]}
          donts={["Don't list rules as prose or numbered points.", "Don't hide the copy buttons behind hover only: they stay visible, quieter until hovered.", "Don't show a success state in the zone: once uploaded, the workspace opens."]} />
      </Section>

      <Section title="Accessibility">
        <KeyboardTable rows={[
          [<Kbd>Tab</Kbd>, "Each copy button, Copy bill to, then the drop zone's file input (focus ring on the whole zone)"],
          [<><Kbd>Enter</Kbd> / <Kbd>Space</Kbd></>, "Copies the value; on the zone, opens the file picker"],
        ]} />
        <p style={{ fontSize: 14, lineHeight: 1.6, marginTop: 12 }}>Copy buttons are labelled (Copy address, Copy amount) and announce "Copied" in a polite live region. The error headline is role="alert"; the uploading card is aria-busy with a progressbar. Text is foreground or muted-foreground on card or a 3-6% wash, AA in both brands.</p>
      </Section>
    </div>
  ),
};

export const Phone: Story = phoneOf(InvoiceUploadPage);
