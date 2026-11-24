import * as React from "react";
import { DollarSign, Euro, PoundSterling } from "lucide-react";
import { Icon } from "@/components/ui/icon/icon";
import { cn } from "@/lib/utils";

/**
 * Balance tiles — one summary tile per currency on the client's Payouts dashboard: label and icon on top, the figure,
 * one line under it (the Control room's tile). Verbatim from the prototype's cadana/CadanaPayoutsDash Tiles.
 */
export type Currency = "USD" | "EUR" | "GBP";
export type Balance = { currency: Currency; available: number; out: number };

const CARD = "rounded-xl border border-border/40 bg-card/20";
const CUR_ICON = { USD: DollarSign, EUR: Euro, GBP: PoundSterling } as const;
export const money = (n: number, c: string) => `${c} ${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function BalanceTiles({ balances }: { balances: Balance[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {balances.map((b) => (
        <div key={b.currency} className={cn(CARD, "flex flex-col items-start p-4")}>
          <span className="flex w-full items-center justify-between text-xs text-muted-foreground">
            <span>{b.currency} available</span>
            <span className="flex h-6 w-6 items-center justify-center"><Icon icon={CUR_ICON[b.currency]} size="md" tone="muted" /></span>
          </span>
          <span className={cn("mt-2 text-2xl font-semibold tabular-nums", b.available ? "text-foreground" : "text-muted-foreground")}>
            {b.available ? money(b.available, b.currency) : "Nothing yet"}
          </span>
          <span className="mt-0.5 text-xs tabular-nums text-muted-foreground">{b.out ? `${money(b.out, b.currency)} being paid out` : "None being paid out"}</span>
        </div>
      ))}
    </div>
  );
}
