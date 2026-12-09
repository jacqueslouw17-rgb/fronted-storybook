import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DocTable, Guidelines, PageHeader, Section, wrap } from "./_docTable";
import "./tokens.css";
import "./typography.css";

/**
 * Patterns — Form validation (Jacques, 7 Dec 2026; principle P13 Say What's Missing). The main button stays active;
 * pressing it marks every missing required field with the Input error state and its message, opens the first section
 * with a missing field and scrolls to it. In the prototype: src/components/flows/shared/requiredFields.ts
 * (useRequiredFields) with data-field / data-invalid on each field; first used on the add-to-Ready-to-pay form.
 */
const meta: Meta = { id: "design-system-form-validation", title: "Patterns/Form Validation", parameters: { layout: "padded" } };
export default meta;
type Story = StoryObj;

const labelCls = "text-xs font-medium text-foreground/75";

function Field({ id, label, optional, hint, error, children }: { id: string; label: string; optional?: boolean; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5" data-field={id} data-invalid={error ? "true" : undefined}>
      <Label htmlFor={id} className={cn(labelCls, "flex items-center gap-1.5")}>
        {label}
        {optional && <span className="rounded bg-muted/60 px-1.5 py-0.5 text-[10px] font-normal text-muted-foreground">Optional</span>}
      </Label>
      {children}
      {error ? <p className="text-xs text-destructive">{error}</p> : hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

const ITEMS = [
  { key: "first", label: "First name", message: "Enter the first name." },
  { key: "email", label: "Personal email", message: "Enter the personal email." },
  { key: "iban", label: "IBAN", message: "Enter an IBAN for Sweden: SE and 24 characters in all." },
];

function Demo() {
  const [v, setV] = React.useState<Record<string, string>>({ first: "", email: "", iban: "", middle: "" });
  const [tried, setTried] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const missing = ITEMS.filter((i) => !v[i.key].trim());
  const err = (k: string) => (tried ? missing.find((m) => m.key === k)?.message : undefined);
  const press = () => { setSaved(false); if (missing.length) { setTried(true); return; } setSaved(true); };
  const input = (k: string, ph: string) => (
    <Input id={k} className={cn("h-10", err(k) && "border-destructive focus-visible:ring-destructive")} aria-invalid={!!err(k)} value={v[k]} placeholder={ph}
      onChange={(e) => setV({ ...v, [k]: e.target.value })} />
  );
  return (
    <div style={{ maxWidth: 420 }} className="space-y-4 rounded-lg border border-border/60 bg-card p-4">
      <Field id="first" label="First name" error={err("first")}>{input("first", "e.g., Maria")}</Field>
      <Field id="middle" label="Middle name" optional>{input("middle", "e.g., Reyes")}</Field>
      <Field id="email" label="Personal email" hint="The invite goes here." error={err("email")}>{input("email", "email@example.com")}</Field>
      <Field id="iban" label="IBAN" error={err("iban")}>{input("iban", "SE00 0000 0000")}</Field>
      <div className="flex gap-3 border-t border-border/40 pt-3">
        <Button variant="outline" className="flex-1" onClick={() => { setTried(false); setSaved(false); setV({ first: "", email: "", iban: "", middle: "" }); }}>Cancel</Button>
        <Button className="flex-1" onClick={press}>Add and send invite</Button>
      </div>
      {saved && <p className="text-xs text-muted-foreground">Added.</p>}
    </div>
  );
}

export const FormValidation: Story = {
  name: "Form Validation",
  render: () => (
    <div style={wrap}>
      <PageHeader category="Patterns" status="Beta" title="Form validation"
        lead={<>The main button is always active. Pressing it shows each missing required field in the error state, with a message under it that says what to do, opens the first section with a missing field and scrolls to it. Principle P13, Say What's Missing.</>}
        hero={<Demo />} />
      <Section title="States" sub="The same field before and after the first press.">
        <DocTable head={["State", "What shows", "Rule"]} rows={[
          ["Before the first press", "Labels, Optional tags, hints. No red.", "Nothing shouts while people fill in."],
          ["Pressed, fields missing", "Red border and ring on each missing field; its message under it, in place of the hint.", "Input / Select / upload area error state; data-invalid=\"true\"."],
          ["Section closed", "The first section with a missing field opens; the page scrolls to the field.", "useRequiredFields(items, openSection)."],
          ["Field filled", "Its message goes at once.", "Errors are recomputed on every change."],
          ["All filled", "The action runs.", "No extra confirmation."],
        ]} />
      </Section>
      <Section title="Usage">
        <Guidelines
          dos={["Leave required fields untagged; tag the optional ones.", "Write messages as instructions: Enter…, Choose…, Add….", "Take bank and ID messages from the country's rule.", "Tag a section Optional only while nothing inside it can become required."]}
          donts={["Don't disable the main button to signal missing fields.", "Don't show errors before the first press.", "Don't add helper text by the buttons (\"All fields are required…\").", "Don't mark required fields with an asterisk."]} />
      </Section>
      <Section title="Accessibility">
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>Each missing input gets aria-invalid; the message sits right under it in text, never colour alone (WCAG 3.3.1, 3.3.3). Focus moves to the first missing field's area by scrolling it into view.</p>
      </Section>
    </div>
  ),
};
