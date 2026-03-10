import * as React from "react"

import { cn } from "./utils"

type SidebarProps = {
  open: boolean
  onClose?: () => void
  className?: string
  children?: React.ReactNode
}

function Sidebar({ open, onClose, className, children }: SidebarProps) {
  return (
    <aside
      data-slot="sidebar"
      className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-background shadow-lg transition-transform duration-300",
        open ? "translate-x-0" : "-translate-x-full",
        className,
      )}
    >
      <div className="flex h-full flex-col overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-sm font-semibold">Menu</span>
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-2 py-1 text-sm hover:bg-muted"
            >
              Close
            </button>
          ) : null}
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </aside>
  )
}

export { Sidebar }
