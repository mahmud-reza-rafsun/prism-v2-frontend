import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { SelectOption } from "@/interface/api.interface";
import { AppSelect } from "./AppSelect";
import { DatePicker } from "./DatePicker";

export interface FilterField {
    name: string;
    label: string;
    type?: "text" | "date" | "month" | "select";
    options?: SelectOption[];
    placeholder?: string;
}

/** Server-side filter — GET form, searchParams দিয়ে page আবার load হয়। */
export function FilterBar({
    fields,
    values,
}: {
    fields: FilterField[];
    values: Record<string, string | undefined>;
}) {
    if (fields.length === 0) return null;
    return (
        <form
            method="get"
            className="flex flex-wrap items-end gap-3 rounded-xl border border-border bg-card p-4"
        >
            {fields.map((field) => (
                <div key={field.name} className="min-w-40 flex-1 space-y-2 sm:max-w-56">
                    <Label htmlFor={`filter-${field.name}`} className="text-xs font-semibold">
                        {field.label}
                    </Label>
                    {field.type === "select" ? (
                        <AppSelect
                            id={`filter-${field.name}`}
                            name={field.name}
                            value={values[field.name] ?? ""}
                            placeholder="All"
                            options={field.options ?? []}
                        />
                    ) : field.type === "date" ? (
                        <DatePicker
                            id={`filter-${field.name}`}
                            name={field.name}
                            value={values[field.name] ?? ""}
                        />
                    ) : (
                        <Input
                            id={`filter-${field.name}`}
                            name={field.name}
                            type={field.type ?? "text"}
                            defaultValue={values[field.name] ?? ""}
                            placeholder={field.placeholder}
                        />
                    )}
                </div>
            ))}
            <Button type="submit" variant="outline">
                Filter
            </Button>
        </form>
    );
}
