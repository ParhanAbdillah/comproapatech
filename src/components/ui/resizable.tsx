import * as React from "react"
import { Resizable, type ResizableProps } from "re-resizable"

import { cn } from "./utils"

function ResizableBox({ className, ...props }: ResizableProps & { className?: string }) {
  return (
    <Resizable
      className={cn("relative", className)}
      {...props}
    />
  )
}

export { ResizableBox as Resizable }
