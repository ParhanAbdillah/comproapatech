"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"

import { cn } from "./utils"

function Sheet(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return (
    <DialogPrimitive.Root data-slot="sheet" {...props}>
      {props.children}
    </DialogPrimitive.Root>
  )
}

function SheetTrigger({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return (
    <DialogPrimitive.Trigger
      data-slot="sheet-trigger"
      className={cn("inline-flex items-center", className)}
      {...props}
    />
  )
}

function SheetContent({
  className,
  side = "right",
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        data-slot="sheet-overlay"
        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
      />
      <DialogPrimitive.Content
        data-slot="sheet-content"
        className={cn(
          "fixed z-50 grid w-full gap-4 bg-popover p-6 shadow-lg",
          side === "top" && "inset-x-0 top-0 h-1/3",
          side === "bottom" && "inset-x-0 bottom-0 h-1/3",
          side === "left" && "inset-y-0 left-0 h-full w-80",
          side === "right" && "inset-y-0 right-0 h-full w-80",
          className,
        )}
        {...props}
      />
    </DialogPrimitive.Portal>
  )
}

function SheetClose({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return (
    <DialogPrimitive.Close
      data-slot="sheet-close"
      className={cn(
        "absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring",
        className,
      )}
      {...props}
    >
      <X className="h-4 w-4" />
      <span className="sr-only">Close</span>
    </DialogPrimitive.Close>
  )
}

export { Sheet, SheetTrigger, SheetContent, SheetClose }
