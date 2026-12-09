import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Two kinds of tabs (30 Nov), one job each:
 *  - Pill tabs (primary): switch between kinds of content on a page (Invoices | Employee requests). A rounded track, the
 *    chosen one a white pill. At most one row of them per page, at the top of what they switch.
 *  - Underline tabs (secondary): filter one list by status (To do | In progress | Done; For review | Ready). Text with a thin
 *    underline under the chosen one, each with its count.
 * Adaptive: on a phone both scroll sideways in one line; they never wrap.
 */
export interface TabItem<V extends string = string> { value: V; label: string; count?: number }
interface TabsProps<V extends string> { items: readonly TabItem<V>[]; value: V; onChange: (v: V) => void; label: string; className?: string }

/** The underline tab's classes, one source: UnderlineTabs uses them, and so does a status filter that builds its own buttons */
export const underlineTab = (active: boolean) => cn(
  "whitespace-nowrap border-b-2 pb-0.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  active ? "border-primary/80 font-medium text-primary/90" : "border-transparent text-muted-foreground hover:text-foreground",
);

export function UnderlineTabs<V extends string>({ items, value, onChange, label, className }: TabsProps<V>) {
  return (
    <div role="tablist" aria-label={label} data-ds="design-system-tabs--underline-tabs-page" className={cn("-mx-1 flex items-center gap-4 overflow-x-auto px-1", className)}>
      {items.map((t) => {
        const on = t.value === value;
        return (
          <button key={t.value} type="button" role="tab" aria-selected={on} onClick={() => onChange(t.value)}
            className={underlineTab(on)}>
            {t.label}{t.count !== undefined && <> <span className="tabular-nums">{t.count}</span></>}
          </button>
        );
      })}
    </div>
  );
}

export function PillTabs<V extends string>({ items, value, onChange, label, className }: TabsProps<V>) {
  return (
    <div className={cn("max-w-full overflow-x-auto", className)}>
      <div role="tablist" aria-label={label} data-ds="design-system-tabs--pill-tabs-page" className="inline-flex rounded-full border border-border/50 bg-muted/30 p-0.5">
        {items.map((t) => {
          const on = t.value === value;
          return (
            <button key={t.value} type="button" role="tab" aria-selected={on} onClick={() => onChange(t.value)}
              className={cn("h-8 whitespace-nowrap rounded-full px-3.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                on ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>
              {t.label}{t.count ? <span className="ml-1.5 tabular-nums text-muted-foreground">{t.count}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
