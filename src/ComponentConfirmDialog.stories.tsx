import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog, type ConfirmDialogProps } from "@/components/patterns/confirm-dialog";
import { GroupHeader } from "@/components/patterns/group-header";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/** Components — Confirm dialog (30 Nov). Source: src/components/patterns/confirm-dialog.tsx, the same file in the
 *  prototype (F1v63_ConfirmDecisionDialog: Fronted approves on the client's behalf). The lock dialogs follow it. */
const meta: Meta<typeof ConfirmDialog> = { id: "design-system-confirm-dialog", title: "Components/Confirm dialog", component: ConfirmDialog, tags: ["dialog", "confirm"], parameters: { layout: "padded" }, argTypes: { onCancel: { control: false }, onConfirm: { control: false }, children: { control: false } } };
export default meta;
type Story = StoryObj<typeof ConfirmDialog>;

function Try({ label, ...p }: Omit<ConfirmDialogProps, "open" | "onCancel" | "onConfirm"> & { label: string }) {
  const [open, setOpen] = React.useState(false);
  return <><Button variant="outline" size="sm" onClick={() => setOpen(true)}>{label}</Button><ConfirmDialog {...p} open={open} onCancel={() => setOpen(false)} onConfirm={() => setOpen(false)} /></>;
}
const LIST = (
  <div className="overflow-hidden rounded-lg border border-border/40">
    <GroupHeader className="border-b border-border/40 bg-muted/30 px-3" title="Not in this batch" count={2} />
    <ul className="divide-y divide-border/30 text-xs">{["Lena Hoffmann · Not sent", "Maria Santos · Returned"].map((x) => <li key={x} className="px-3 py-2 text-foreground">{x}</li>)}</ul>
  </div>
);
const APPROVE = { title: "Approve Lena's request?", description: "You're deciding on the client's behalf. It counts in this month's payment, and Lena isn't told. You can undo it until the batch is locked.", confirmLabel: "Approve request" };

export const ConfirmDialogPage: Story = {
  name: "Confirm dialog",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Components" status="Beta" title="Confirm dialog"
        lead={<>Asks before something hard to undo. The question as the title, what happens in a sentence or two, anything to check, then Cancel and the verb.</>}
        meta="src/components/patterns/confirm-dialog.tsx · Alert dialog · Button" 
        hero={<Try label="Approve request" {...APPROVE} />} />
      <Section title="States" sub="Open each one.">
        <DocTable head={["State", "Example", "Notes"]} rows={[
          ["Approve on someone's behalf", <Try label="Approve request" {...APPROVE} />, "F1v63_ConfirmDecisionDialog"],
          ["With a list to check", <Try label="Lock & approve" title="Ready to lock and pay out?" description="Once locked, nothing can change. You pay it outside Fronted." confirmLabel="Lock & approve" cancelLabel="Go back">{LIST}</Try>, "The lock dialog: who isn't in the batch, then the verb"],
          ["Destructive", <Try label="Cancel invoice" title="Cancel this invoice?" description="Lena is told it was cancelled. It can't be undone." confirmLabel="Cancel invoice" cancelLabel="Keep it" tone="destructive" />, "Removing or cancelling: the verb in the destructive colour"],
        ]} />
      </Section>
      <Section title="Responsive and adaptive" sub="Try it in the phone story.">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>Below 640px the dialog takes the width, the title centres and the two buttons stack full width with the verb on top, in easy thumb reach. From 640px they sit side by side on the right.</p>
      </Section>
      <Section title="Usage">
        <Guidelines dos={["Ask only when it's hard to undo.", "Label the button with the verb: Approve request, Lock & approve.", "Say what happens and who is told."]}
          donts={["Never \"OK\" or \"Yes\".", "Don't confirm something that can be undone in one click.", "No second primary action."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>role="alertdialog" with its title and description; focus moves into it and returns to the button that opened it. Escape, the X and the overlay cancel.</p>
      </Section>
    </div>
  ),
};
export const Phone: Story = { name: "Confirm dialog · phone", parameters: { viewport: { defaultViewport: "mobile" } }, render: () => <ConfirmDialog open onCancel={() => {}} onConfirm={() => {}} {...APPROVE} /> };
export const Playground: Story = { args: { open: true, ...APPROVE }, render: (a) => <ConfirmDialog {...a} onCancel={() => {}} onConfirm={() => {}} /> };
