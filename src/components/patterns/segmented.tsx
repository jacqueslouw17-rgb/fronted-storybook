/**
 * Segmented toggle (30 Nov): pick one of two or three short options, side by side (Yes / No, View / Edit / Full).
 * The prototype's design (F2v23 YesNo, the Add worker and details forms): a bordered track, the chosen option a light
 * primary tint with a thin primary ring, the others muted text. A radio group underneath: arrow keys move, one is chosen.
 * Adaptive: it stays inline on a phone (options are short); each option is 32px high, at least 56px wide.
 * Storybook: Components/Segmented toggle. The same file in fronted-storybook.
 */
import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@/lib/utils";

export interface SegmentedOption { value: string; label: string }
export interface SegmentedProps {
  options: SegmentedOption[];
  value?: string;
  onChange: (value: string) => void;
  /** What is being chosen, for screen readers (e.g. "Registered for VAT?") */
  label: string;
  id?: string;
  disabled?: boolean;
  className?: string;
}

export function Segmented({ options, value, onChange, label, id, disabled, className }: SegmentedProps) {
  return (
    <RadioGroupPrimitive.Root id={id} value={value ?? ""} onValueChange={onChange} aria-label={label} disabled={disabled}
      data-ds="design-system-segmented-toggle--segmented-toggle-page"
      className={cn("inline-flex gap-1 rounded-lg border border-border/70 bg-background p-0.5", disabled && "opacity-60", className)}>
      {options.map((o) => (
        <RadioGroupPrimitive.Item key={o.value} value={o.value}
          className={cn(
            "h-8 min-w-[56px] rounded-md px-3 text-xs font-medium text-muted-foreground transition-colors",
            "hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed",
            "data-[state=checked]:bg-primary/10 data-[state=checked]:text-foreground data-[state=checked]:ring-1 data-[state=checked]:ring-inset data-[state=checked]:ring-primary/40",
          )}>
          {o.label}
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  );
}

export const YES_NO: SegmentedOption[] = [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }];
