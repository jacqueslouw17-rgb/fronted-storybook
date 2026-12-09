import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { Icon } from "@/components/ui/icon/icon";
import { cn } from "@/lib/utils";

/**
 * Stat tile (30 Nov): one figure in a summary row, as the client's Payouts dashboard draws its balance per currency
 * (cadana/CadanaPayoutsDash Tiles, the Control room's tiles): the label and an icon on top, the figure, one line under it.
 * An empty figure reads in words ("Nothing yet") and goes muted. StatTiles lays them out.
 * Adaptive: StatTiles is one column on a phone, two from 640px, then the given number from 1024px (4 → 2 → 1); a tile
 * never shrinks its figure, it moves to the next row.
 */
export interface StatTileProps {
  label: string;
  value: React.ReactNode;
  /** One line under the figure */
  sub?: React.ReactNode;
  icon?: LucideIcon;
  /** Nothing there yet: the figure goes muted */
  empty?: boolean;
  className?: string;
  testId?: string;
}
export function StatTile({ label, value, sub, icon, empty, className, testId }: StatTileProps) {
  return (
    <div data-ds="design-system-stat-tile--stat-tile-page" data-testid={testId} className={cn("flex flex-col items-start rounded-xl border border-border/40 bg-card/20 p-4", className)}>
      <span className="flex w-full items-center justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        {icon && <span className="flex h-6 w-6 items-center justify-center"><Icon icon={icon} size="md" tone="muted" /></span>}
      </span>
      <span className={cn("mt-2 text-2xl font-semibold tabular-nums", empty ? "text-muted-foreground" : "text-foreground")}>{value}</span>
      {sub != null && <span className="mt-0.5 text-xs tabular-nums text-muted-foreground">{sub}</span>}
    </div>
  );
}
const COLS = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" } as const;
/** The tiles' row. cols 3 with `wide` keeps the three in one row from 640px (the Payouts dashboard) */
export function StatTiles({ children, cols = 4, wide, className, testId }: { children: React.ReactNode; cols?: 2 | 3 | 4; wide?: boolean; className?: string; testId?: string }) {
  return <div data-testid={testId} className={cn("grid grid-cols-1 gap-3", wide && cols === 3 ? "sm:grid-cols-3" : COLS[cols], className)}>{children}</div>;
}
