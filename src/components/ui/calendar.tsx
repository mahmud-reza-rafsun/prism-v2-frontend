"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"]
const DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"]

function toKey(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`
}

export function Calendar({
  value,
  onChange,
  className,
}: {
  value?: string
  onChange?: (value: string) => void
  className?: string
}) {
  const initial = value ? new Date(`${value}T00:00:00`) : new Date()
  const [view, setView] = React.useState({ y: initial.getFullYear(), m: initial.getMonth() })
  const firstDay = new Date(view.y, view.m, 1).getDay()
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate()
  const todayKey = toKey(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())

  const move = (dir: number) =>
    setView((v) => {
      const d = new Date(v.y, v.m + dir, 1)
      return { y: d.getFullYear(), m: d.getMonth() }
    })

  return (
    <div data-slot="calendar" className={cn("w-64", className)}>
      <div className="mb-2 flex items-center justify-between">
        <Button type="button" variant="ghost" size="icon-sm" onClick={() => move(-1)} aria-label="Previous month">
          <ChevronLeft className="size-4" />
        </Button>
        <span className="text-sm font-semibold">{MONTHS[view.m]} {view.y}</span>
        <Button type="button" variant="ghost" size="icon-sm" onClick={() => move(1)} aria-label="Next month">
          <ChevronRight className="size-4" />
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {DAYS.map((d) => (
          <span key={d} className="py-1 text-xs font-medium text-muted-foreground">{d}</span>
        ))}
        {Array.from({ length: firstDay }).map((_, i) => <span key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1
          const key = toKey(view.y, view.m, day)
          const selected = value === key
          return (
            <Button
              key={key}
              type="button"
              variant={selected ? "default" : "ghost"}
              size="icon-sm"
              onClick={() => onChange?.(key)}
              className={cn("mx-auto", !selected && key === todayKey && "border border-border font-semibold")}
            >
              {day}
            </Button>
          )
        })}
      </div>
    </div>
  )
}
