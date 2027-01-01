import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { SelectOption } from "@/interface/api.interface";
import { selectClassName } from "./FormField";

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
                        <select
                            id={`filter-${field.name}`}
                            name={field.name}
                            defaultValue={values[field.name] ?? ""}
                            className={selectClassName}
                        >
                            <option value="">All</option>
                            {(field.options ?? []).map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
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
