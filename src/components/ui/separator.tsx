"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"

import { cn } from "./utils"

function Separator({ className, ...props }: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      className={cn("bg-border data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px h-px w-full", className)}
      {...props}
    />
  )
}

export { Separator }
