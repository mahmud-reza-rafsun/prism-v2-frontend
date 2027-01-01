import type { ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { SelectOption } from "@/interface/api.interface";

export const selectClassName =
    "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30";

export function FormField({
    label,
    htmlFor,
    required,
    className,
    children,
}: {
    label: string;
    htmlFor?: string;
    required?: boolean;
    className?: string;
    children: ReactNode;
}) {
    return (
        <div className={cn("space-y-2", className)}>
            <Label htmlFor={htmlFor} className="text-xs font-semibold">
                {label}
                {required ? <span className="text-destructive">*</span> : null}
            </Label>
            {children}
        </div>
    );
}

export function SelectField({
    label,
    name,
    value,
    onChange,
    options,
    required,
    placeholder = "Select...",
    className,
}: {
    label: string;
    name: string;
    value: string;
    onChange: (value: string) => void;
    options: SelectOption[];
    required?: boolean;
    placeholder?: string;
    className?: string;
}) {
    return (
        <FormField label={label} htmlFor={name} required={required} className={className}>
            <select
                id={name}
                name={name}
                value={value}
                required={required}
                onChange={(e) => onChange(e.target.value)}
                className={selectClassName}
            >
                <option value="">{placeholder}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </FormField>
    );
}

export function TextField({
    label,
    name,
    value,
    onChange,
    type = "text",
    required,
    placeholder,
    step,
    className,
}: {
    label: string;
    name: string;
    value: string;
    onChange: (value: string) => void;
    type?: string;
    required?: boolean;
    placeholder?: string;
    step?: string;
    className?: string;
}) {
    return (
        <FormField label={label} htmlFor={name} required={required} className={className}>
            <Input
                id={name}
                name={name}
                type={type}
                value={value}
                required={required}
                placeholder={placeholder}
                step={step}
                onChange={(e) => onChange(e.target.value)}
            />
        </FormField>
    );
}
