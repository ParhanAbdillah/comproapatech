"use client"

import * as React from "react"
import { Toaster, toast } from "sonner"

import { cn } from "./utils"

function Toast({ className, ...props }: React.ComponentProps<typeof Toaster>) {
  return (
    <Toaster
      toastOptions={{
        style: {
          borderRadius: 8,
          border: "1px solid rgba(0, 0, 0, 0.1)",
          background: "var(--background)",
          color: "var(--foreground)",
        },
      }}
      {...props}
      className={cn("z-50", className)}
    />
  )
}

export { toast, Toast }
