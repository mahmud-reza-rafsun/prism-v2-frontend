"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/shared/States";
import { SelectField, TextField } from "@/components/shared/FormField";
import { clientApi } from "@/lib/client-api";
import { formatNumber, formatValue, todayIso } from "@/lib/format";
import type { ApiRow, SelectOption } from "@/interface/api.interface";

export interface SkuGridColumn {
    /** SKU row থেকে দেখানো field (read-only), যেমন onHandStock */
    field: string;
    label: string;
}

interface SkuQuantityGridProps {
    title: string;
    endpoint: string;
    points: SelectOption[];
    skus: ApiRow[];
    quantityLabel: string;
    /** SKU row-এর read-only column গুলো (On Hand Stock TH, Transferable ইত্যাদি) */
    readOnlyColumns?: SkuGridColumn[];
    /** Quantity × price দিয়ে amount column দেখাবে কিনা */
    showAmount?: boolean;
    /** দ্বিতীয় point select (IGT / P2P-তে receiving point) */
    secondPointLabel?: string;
    notice?: string;
    submitLabel?: string;
    /** Payload-এ বাড়তি field, যেমন { type: "P2P" } */
    extraPayload?: Record<string, unknown>;
    dateLabel?: string;
}

const rowId = (row: ApiRow) => String(row.id ?? row._id ?? row.code ?? "");
const rowLabel = (row: ApiRow) =>
    [row.code, row.name].filter(Boolean).map(String).join(" — ") || rowId(row);

/**
 * Portal-এর SKU grid entry (New Shipment / Own Point Distribution / Place Order):
 * Date + Point + SKU table-এ quantity, total volume/value auto হিসাব।
 */
export function SkuQuantityGrid({
    title,
    endpoint,
    points,
    skus,
    quantityLabel,
    readOnlyColumns = [],
    showAmount = false,
    secondPointLabel,
    notice,
    submitLabel = "Save",
    extraPayload,
    dateLabel = "Date",
}: SkuQuantityGridProps) {
    const router = useRouter();
    const [pointId, setPointId] = useState("");
    const [secondPointId, setSecondPointId] = useState("");
    const [date, setDate] = useState(todayIso());
    const [quantities, setQuantities] = useState<Record<string, string>>({});
    const [submitting, setSubmitting] = useState(false);

    const priceOf = (sku: ApiRow) =>
        Number(sku.price ?? sku.unitPrice ?? sku.invoicePrice ?? 0) || 0;
    const volumeOf = (sku: ApiRow) =>
        Number(sku.volume ?? sku.hlConversion ?? sku.conversion ?? 1) || 1;

    const totals = useMemo(() => {
        let volume = 0;
        let value = 0;
        let quantity = 0;
        for (const sku of skus) {
            const qty = Number(quantities[rowId(sku)] || 0);
            quantity += qty;
            volume += qty * volumeOf(sku);
            value += qty * priceOf(sku);
        }
        return { volume, value, quantity };
    }, [skus, quantities]);

    const onSubmit = async () => {
        if (!pointId) return toast.error("Please select a distribution point first.");
        if (secondPointLabel && !secondPointId)
            return toast.error(`${secondPointLabel} please select.`);
        const entries = skus
            .map((sku) => {
                const qty = quantities[rowId(sku)];
                if (!qty || Number(qty) === 0) return null;
                return { skuId: rowId(sku), quantity: Number(qty) };
            })
            .filter(Boolean);
        if (entries.length === 0)
            return toast.error("Enter a quantity for at least one SKU.");

        setSubmitting(true);
        const res = await clientApi(endpoint, {
            method: "POST",
            body: JSON.stringify({
                distributionPointId: pointId,
                ...(secondPointLabel
                    ? { toDistributionPointId: secondPointId }
                    : {}),
                businessDate: date,
                date,
                entries,
                ...extraPayload,
            }),
        });
        setSubmitting(false);
        if (res.error) return toast.error(res.error);
        toast.success(`${title} saved.`);
        setQuantities({});
        router.refresh();
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {notice ? (
                    <p className="rounded-lg border border-border bg-muted/50 p-3 text-sm text-muted-foreground">
                        {notice}
                    </p>
                ) : null}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <TextField
                        label={dateLabel}
                        name="date"
                        type="date"
                        value={date}
                        onChange={setDate}
                        required
                    />
                    <SelectField
                        label="Select Point"
                        name="distributionPointId"
                        value={pointId}
                        onChange={setPointId}
                        options={points}
                        required
                    />
                    {secondPointLabel ? (
                        <SelectField
                            label={secondPointLabel}
                            name="toDistributionPointId"
                            value={secondPointId}
                            onChange={setSecondPointId}
                            options={points}
                            required
                        />
                    ) : null}
                </div>

                {skus.length === 0 ? (
                    <EmptyState message="No SKU found (master-data)." />
                ) : (
                    <div className="max-h-[32rem] overflow-y-auto rounded-xl border border-border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>SKU</TableHead>
                                    {readOnlyColumns.map((col) => (
                                        <TableHead key={col.field}>{col.label}</TableHead>
                                    ))}
                                    <TableHead>{quantityLabel}</TableHead>
                                    {showAmount ? <TableHead>Amount</TableHead> : null}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {skus.map((sku) => {
                                    const id = rowId(sku);
                                    const qty = Number(quantities[id] || 0);
                                    return (
                                        <TableRow key={id}>
                                            <TableCell>{rowLabel(sku)}</TableCell>
                                            {readOnlyColumns.map((col) => (
                                                <TableCell key={col.field}>
                                                    {formatValue(sku[col.field])}
                                                </TableCell>
                                            ))}
                                            <TableCell>
                                                <Input
                                                    type="number"
                                                    step="any"
                                                    className="w-32"
                                                    value={quantities[id] ?? ""}
                                                    onChange={(e) =>
                                                        setQuantities((prev) => ({
                                                            ...prev,
                                                            [id]: e.target.value,
                                                        }))
                                                    }
                                                />
                                            </TableCell>
                                            {showAmount ? (
                                                <TableCell>
                                                    {formatNumber(qty * priceOf(sku))}
                                                </TableCell>
                                            ) : null}
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-6 text-sm">
                        <span>
                            Total Quantity:{" "}
                            <strong>{formatNumber(totals.quantity)}</strong>
                        </span>
                        <span>
                            Total Volume: <strong>{formatNumber(totals.volume)}</strong>
                        </span>
                        <span>
                            Total Value: <strong>{formatNumber(totals.value)}</strong>
                        </span>
                    </div>
                    <Button onClick={onSubmit} disabled={submitting}>
                        {submitting ? "Saving..." : submitLabel}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
