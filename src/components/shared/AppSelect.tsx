"use client"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

export interface AppSelectOption {
    value: string
    label: string
}

export function AppSelect({
    value,
    onChange,
    options,
    placeholder = "Select...",
    name,
    required,
    disabled,
    className,
    id,
}: {
    value?: string
    onChange?: (value: string) => void
    options: AppSelectOption[]
    placeholder?: string
    name?: string
    required?: boolean
    disabled?: boolean
    className?: string
    id?: string
}) {
    const items = options.map((o) => ({ value: o.value, label: o.label }))
    return (
        <Select
            items={items}
            value={value ?? ""}
            onValueChange={(v) => onChange?.(v ?? "")}
            name={name}
            required={required}
            disabled={disabled}
        >
            <SelectTrigger id={id} className={cn("h-8", className)}>
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                {options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                        {option.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}
