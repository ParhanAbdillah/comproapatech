import * as React from "react"

import { cn } from "./utils"
import { buttonVariants } from "./button"

function Pagination({
  className,
  children,
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav data-slot="pagination" className={cn("flex items-center", className)} {...props}>
      {children}
    </nav>
  )
}

function PaginationList({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-list"
      className={cn("flex items-center space-x-1", className)}
      {...props}
    />
  )
}

function PaginationItem({
  className,
  active,
  ...props
}: React.ComponentProps<"li"> & { active?: boolean }) {
  return (
    <li
      data-slot="pagination-item"
      className={cn(
        "w-8 h-8",
        active
          ? "rounded-md bg-primary text-primary-foreground"
          : "rounded-md",
        className,
      )}
      {...props}
    />
  )
}

function PaginationButton({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"button"> & { variant?: "default" | "ghost" }) {
  return (
    <button
      data-slot="pagination-button"
      className={cn(
        buttonVariants({ variant }),
        "w-8 h-8 p-0",
        className,
      )}
      {...props}
    />
  )
}

export { Pagination, PaginationList, PaginationItem, PaginationButton }
