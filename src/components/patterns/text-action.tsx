import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Text action (30 Nov): the one inline action that reads as words, in a sentence or a note line ("Email Fronted support",
 * "View invoice", "Link bank account"). One style: medium weight, the primary colour, underline on hover. A button-shaped
 * action is a Button; a text action never sits beside a primary button as its equal.
 * Adaptive: on a phone the tap area grows to 32px high without moving the text (a padded, negative-margin box), so it
 * stays easy to hit inside a line.
 */
export interface TextActionProps {
  children: React.ReactNode;
  onClick?: () => void;
  /** A link instead of a button */
  href?: string;
  /** Opens in a new tab (an email, a document) */
  external?: boolean;
  className?: string;
  testId?: string;
}
export function TextAction({ children, onClick, href, external, className, testId }: TextActionProps) {
  const cls = cn("-my-1.5 inline-block py-1.5 font-medium text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:my-0 sm:py-0", className);
  return href
    ? <a data-ds="design-system-text-action--text-action-page" data-testid={testId} href={href} onClick={onClick} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>
    : <button data-ds="design-system-text-action--text-action-page" data-testid={testId} type="button" onClick={onClick} className={cls}>{children}</button>;
}
