import * as React from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
  AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Confirm dialog (30 Nov): asks before something that is hard to undo (approve on someone's behalf, lock a batch, remove).
 * The question as the title, what happens in one or two sentences, anything to check (a list) as children, then Cancel
 * and the verb ("Approve request", "Lock & approve"). Escape, the X and the overlay cancel. As
 * F1v63_ConfirmDecisionDialog draws it; the lock dialogs follow it.
 * Adaptive: below 640px the dialog takes the width, the title centres and the two buttons stack full width, the verb on
 * top (an easy thumb reach); from 640px they sit side by side on the right.
 */
export interface ConfirmDialogProps {
  open: boolean;
  /** Cancel, Escape, the X or the overlay */
  onCancel: () => void;
  onConfirm: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Anything to check before confirming, between the text and the buttons */
  children?: React.ReactNode;
  /** The verb: what the button does, never "OK" */
  confirmLabel: string;
  cancelLabel?: string;
  /** destructive: removing or cancelling something */
  tone?: "default" | "destructive";
  className?: string;
}
export function ConfirmDialog({ open, onCancel, onConfirm, title, description, children, confirmLabel, cancelLabel = "Cancel", tone = "default", className }: ConfirmDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={(o) => { if (!o) onCancel(); }}>
      <AlertDialogContent data-ds="design-system-confirm-dialog--confirm-dialog-page" className={cn("sm:max-w-md", className)} onDismiss={onCancel}>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description && <AlertDialogDescription>{description}</AlertDialogDescription>}
        </AlertDialogHeader>
        {children}
        <AlertDialogFooter>
          <AlertDialogCancel>{cancelLabel}</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className={tone === "destructive" ? buttonVariants({ variant: "destructive" }) : undefined}>{confirmLabel}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
