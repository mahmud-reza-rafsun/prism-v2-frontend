"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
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
import { SelectField } from "@/components/shared/FormField";
import { clientApi } from "@/lib/client-api";
import { formatNumber } from "@/lib/format";
import type { ApiRow, SelectOption } from "@/interface/api.interface";

interface PlaceOrderGridProps {
    points: SelectOption[];
    skus: ApiRow[];
    /** Upcoming shipment dates (shipment-date API থেকে)। */
    dates: string[];
}

const rowId = (row: ApiRow) => String(row.id ?? row._id ?? row.code ?? "");
const rowLabel = (row: ApiRow) =>
    [row.code, row.name].filter(Boolean).map(String).join(" — ") || rowId(row);

/** Portal style: SKU × upcoming dates grid, Save Order, Total Volume/Value। */
export function PlaceOrderGrid({ points, skus, dates }: PlaceOrderGridProps) {
    const router = useRouter();
    const [pointId, setPointId] = useState("");
    const [quantities, setQuantities] = useState<Record<string, string>>({});
    const [busy, setBusy] = useState(false);

    const priceOf = (sku: ApiRow) =>
        Number(sku.price ?? sku.unitPrice ?? sku.invoicePrice ?? 0) || 0;
    const volumeOf = (sku: ApiRow) =>
        Number(sku.volume ?? sku.hlConversion ?? sku.conversion ?? 1) || 1;

    const totals = useMemo(() => {
        let volume = 0;
        let value = 0;
        for (const sku of skus) {
            for (const date of dates) {
                const qty = Number(quantities[`${rowId(sku)}:${date}`] || 0);
                volume += qty * volumeOf(sku);
                value += qty * priceOf(sku);
            }
        }
        return { volume, value };
    }, [skus, dates, quantities]);

    const saveOrder = async () => {
        if (!pointId) return toast.error("আগে distribution point select করো।");
        const entries = skus.flatMap((sku) =>
            dates
                .map((date) => {
                    const qty = quantities[`${rowId(sku)}:${date}`];
                    if (!qty || Number(qty) === 0) return null;
                    return { skuId: rowId(sku), date, quantity: Number(qty) };
                })
                .filter(Boolean)
        );
        if (entries.length === 0)
            return toast.error("কমপক্ষে একটা SKU-তে quantity দাও।");

        setBusy(true);
        const res = await clientApi("/shipment", {
            method: "POST",
            body: JSON.stringify({ distributionPointId: pointId, entries }),
        });
        setBusy(false);
        if (res.error) return toast.error(res.error);
        toast.success("Order saved.");
        setQuantities({});
        router.refresh();
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Place Order</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <SelectField
                        label="Select Point"
                        name="distributionPointId"
                        value={pointId}
                        onChange={setPointId}
                        options={points}
                        required
                    />
                </div>

                {skus.length === 0 ? (
                    <EmptyState message="Shipment SKU পাওয়া যায়নি (master-data/shipment-skus)।" />
                ) : dates.length === 0 ? (
                    <EmptyState message="Upcoming shipment date পাওয়া যায়নি (shipment-date)।" />
                ) : (
                    <div className="max-h-[32rem] overflow-auto rounded-xl border border-border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>SKU</TableHead>
                                    {dates.map((date) => (
                                        <TableHead key={date}>{date}</TableHead>
                                    ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {skus.map((sku) => {
                                    const id = rowId(sku);
                                    return (
                                        <TableRow key={id}>
                                            <TableCell>{rowLabel(sku)}</TableCell>
                                            {dates.map((date) => (
                                                <TableCell key={date}>
                                                    <Input
                                                        type="number"
                                                        step="any"
                                                        className="w-24"
                                                        value={
                                                            quantities[`${id}:${date}`] ?? ""
                                                        }
                                                        onChange={(e) =>
                                                            setQuantities((prev) => ({
                                                                ...prev,
                                                                [`${id}:${date}`]:
                                                                    e.target.value,
                                                            }))
                                                        }
                                                    />
                                                </TableCell>
                                            ))}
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
                            Total Volume: <strong>{formatNumber(totals.volume)}</strong>
                        </span>
                        <span>
                            Total Value: <strong>{formatNumber(totals.value)}</strong>
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link
                            href="/shipment/payment"
                            className={buttonVariants({ variant: "outline" })}
                        >
                            Go to Payment Page
                        </Link>
                        <Button onClick={saveOrder} disabled={busy}>
                            {busy ? "Saving..." : "Save Order"}
                        </Button>
                    </div>
                </div>
                <p className="text-xs text-muted-foreground">
                    Date চলে যাওয়া shipment unlock করতে নিচের list থেকে Unlock Request
                    পাঠাও — unlock শুধু CX Admin / Super Admin করতে পারবে।
                </p>
            </CardContent>
        </Card>
    );
}
