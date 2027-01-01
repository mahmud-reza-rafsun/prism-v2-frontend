"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { clientApi } from "@/lib/client-api";
import type { SelectOption } from "@/interface/api.interface";
import { FormField, SelectField, TextField } from "./FormField";

export interface GenericField {
    name: string;
    label: string;
    type?: "text" | "number" | "date" | "month" | "select" | "textarea" | "checkbox" | "email" | "tel";
    options?: SelectOption[];
    required?: boolean;
    placeholder?: string;
    defaultValue?: string;
    step?: string;
}

interface GenericFormProps {
    title: string;
    endpoint: string;
    method?: "POST" | "PUT" | "PATCH";
    fields: GenericField[];
    submitLabel?: string;
    /** Form value থেকে payload বানাতে চাইলে; না দিলে field গুলোই payload। */
    buildPayload?: (values: Record<string, string>) => unknown;
    successMessage?: string;
}

export function GenericForm({
    title,
    endpoint,
    method = "POST",
    fields,
    submitLabel = "Save",
    buildPayload,
    successMessage = "Saved successfully.",
}: GenericFormProps) {
    const router = useRouter();
    const [values, setValues] = useState<Record<string, string>>(() =>
        Object.fromEntries(fields.map((f) => [f.name, f.defaultValue ?? ""]))
    );
    const [submitting, setSubmitting] = useState(false);

    const setValue = (name: string, value: string) =>
        setValues((prev) => ({ ...prev, [name]: value }));

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        const payload = buildPayload
            ? buildPayload(values)
            : Object.fromEntries(
                  fields
                      .filter((f) => values[f.name] !== "")
                      .map((f) => [
                          f.name,
                          f.type === "number"
                              ? Number(values[f.name])
                              : f.type === "checkbox"
                                ? values[f.name] === "true"
                                : values[f.name],
                      ])
              );
        const res = await clientApi(endpoint, {
            method,
            body: JSON.stringify(payload),
        });
        setSubmitting(false);
        if (res.error) {
            toast.error(res.error);
            return;
        }
        toast.success(successMessage);
        router.refresh();
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {fields.map((field) => {
                            if (field.type === "select") {
                                return (
                                    <SelectField
                                        key={field.name}
                                        label={field.label}
                                        name={field.name}
                                        value={values[field.name]}
                                        onChange={(v) => setValue(field.name, v)}
                                        options={field.options ?? []}
                                        required={field.required}
                                    />
                                );
                            }
                            if (field.type === "textarea") {
                                return (
                                    <FormField
                                        key={field.name}
                                        label={field.label}
                                        htmlFor={field.name}
                                        required={field.required}
                                        className="sm:col-span-2 lg:col-span-3"
                                    >
                                        <textarea
                                            id={field.name}
                                            value={values[field.name]}
                                            required={field.required}
                                            placeholder={field.placeholder}
                                            onChange={(e) =>
                                                setValue(field.name, e.target.value)
                                            }
                                            className="min-h-20 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
                                        />
                                    </FormField>
                                );
                            }
                            if (field.type === "checkbox") {
                                return (
                                    <div key={field.name} className="flex items-center gap-2 pt-6">
                                        <Checkbox
                                            id={field.name}
                                            checked={values[field.name] === "true"}
                                            onCheckedChange={(checked) =>
                                                setValue(field.name, checked ? "true" : "")
                                            }
                                        />
                                        <label htmlFor={field.name} className="text-sm font-medium">
                                            {field.label}
                                        </label>
                                    </div>
                                );
                            }
                            return (
                                <TextField
                                    key={field.name}
                                    label={field.label}
                                    name={field.name}
                                    type={field.type ?? "text"}
                                    value={values[field.name]}
                                    onChange={(v) => setValue(field.name, v)}
                                    required={field.required}
                                    placeholder={field.placeholder}
                                    step={field.step ?? (field.type === "number" ? "any" : undefined)}
                                />
                            );
                        })}
                    </div>
                    <Button type="submit" disabled={submitting}>
                        {submitting ? "Saving..." : submitLabel}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
