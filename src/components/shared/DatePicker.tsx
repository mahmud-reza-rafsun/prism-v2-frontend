"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export function DatePicker({
    value,
    onChange,
    name,
    required,
    placeholder = "Pick a date",
    className,
    id,
}: {
    value?: string
    onChange?: (value: string) => void
    name?: string
    required?: boolean
    placeholder?: string
    className?: string
    id?: string
}) {
    const [open, setOpen] = React.useState(false)
    const [internal, setInternal] = React.useState(value ?? "")
    const current = value !== undefined ? value : internal

    const handleChange = (v: string) => {
        setInternal(v)
        onChange?.(v)
        setOpen(false)
    }

    return (
        <>
            {name ? <input type="hidden" name={name} value={current} required={required} /> : null}
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger
                    render={
                        <Button
                            id={id}
                            type="button"
                            variant="outline"
                            className={cn(
                                "h-8 w-full justify-start gap-2 px-2.5 font-normal",
                                !current && "text-muted-foreground",
                                className
                            )}
                        />
                    }
                >
                    <CalendarIcon className="size-4" />
                    {current || placeholder}
                </PopoverTrigger>
                <PopoverContent>
                    <Calendar value={current || undefined} onChange={handleChange} />
                </PopoverContent>
            </Popover>
        </>
    )
}
