"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { clientApi } from "@/lib/client-api";
import type { SelectOption } from "@/interface/api.interface";

// Sales Plan = SKU on/off control, by point.
// Dropdown source: Shipment / Shipment Order / SSS / Route Wise STT / Route Wise STT Memo
const SOURCES = [
    { value: "SHIPMENT", label: "Shipment" },
    { value: "SHIPMENT_ORDER", label: "Shipment Order" },
    { value: "SSS", label: "SSS (S Triple S)" },
    { value: "ROUTE_WISE_STT", label: "Route Wise STT" },
    { value: "ROUTE_WISE_STT_MEMO", label: "Route Wise STT Memo" },
];

interface SkuRow {
    sttSkuId: string;
    skuName: string;
    skuCode?: string | null;
    brand?: string;
    family?: string;
    isEnabled: boolean;
    lastEditedAt?: string | null;
    lastEditedBy?: { name?: string; role?: string } | null;
}

interface ControlData {
    point?: { id: string; name: string };
    source?: string;
    data?: SkuRow[];
    summary?: {
        totalSku: number;
        onCount: number;
        offCount: number;
        lastEditedAt?: string | null;
        lastEditedBy?: { name?: string; role?: string } | null;
    };
}

const formatDateTime = (value?: string | null) =>
    value ? new Date(value).toLocaleString("en-GB") : "—";

export function SalesPlanSkuControl({
    points,
    canEdit = false,
}: {
    points: SelectOption[];
    /** Edit শুধু BM / CX Admin / Super Admin — বাকিদের toggle disabled। */
    canEdit?: boolean;
}) {
    const [source, setSource] = useState("SHIPMENT");
    const [pointId, setPointId] = useState(points[0]?.value || "");
    const [rows, setRows] = useState<SkuRow[]>([]);
    const [summary, setSummary] = useState<ControlData["summary"]>(undefined);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [busyId, setBusyId] = useState<string | null>(null);

    const load = useCallback(async () => {
        if (!pointId) return;
        setLoading(true);
        const res = await clientApi<ControlData>(
            `/sales-plan/sku-control?source=${source}&pointId=${encodeURIComponent(pointId)}`,
        );
        setLoading(false);
        if (res.error) return toast.error(res.error);
        setRows(res.data?.data || []);
        setSummary(res.data?.summary);
    }, [source, pointId]);

    useEffect(() => {
        load();
    }, [load]);

    const toggle = async (row: SkuRow) => {
        setBusyId(row.sttSkuId);
        const res = await clientApi("/sales-plan/sku-control", {
            method: "PATCH",
            body: JSON.stringify({
                source,
                pointId,
                sttSkuId: row.sttSkuId,
                isEnabled: !row.isEnabled,
            }),
        });
        setBusyId(null);
        if (res.error) return toast.error(res.error);
        toast.success(
            `${row.skuName} ${row.isEnabled ? "OFF" : "ON"} kora hoyeche`,
        );
        load();
    };

    const visible = rows.filter((r) =>
        `${r.skuName} ${r.skuCode || ""} ${r.brand || ""}`
            .toLowerCase()
            .includes(search.toLowerCase()),
    );

    const selectClass =
        "h-10 rounded-md border border-border bg-background px-3 text-sm";

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-end gap-3">
                <label className="flex flex-col gap-1 text-sm">
                    Source
                    <select
                        className={selectClass}
                        value={source}
                        onChange={(e) => setSource(e.target.value)}
                    >
                        {SOURCES.map((s) => (
                            <option key={s.value} value={s.value}>
                                {s.label}
                            </option>
                        ))}
                    </select>
                </label>
                <label className="flex flex-col gap-1 text-sm">
                    Point
                    <select
                        className={selectClass}
                        value={pointId}
                        onChange={(e) => setPointId(e.target.value)}
                    >
                        {points.map((p) => (
                            <option key={p.value} value={p.value}>
                                {p.label}
                            </option>
                        ))}
                    </select>
                </label>
                <label className="flex flex-col gap-1 text-sm">
                    Search SKU
                    <input
                        className={selectClass}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="SKU / brand search"
                    />
                </label>
                <div className="text-sm text-muted-foreground">
                    {summary
                        ? `Total ${summary.totalSku} · ON ${summary.onCount} · OFF ${summary.offCount}`
                        : ""}
                    {summary?.lastEditedAt
                        ? ` · Last edited: ${formatDateTime(summary.lastEditedAt)}${summary.lastEditedBy?.name ? ` by ${summary.lastEditedBy.name}` : ""}`
                        : ""}
                </div>
            </div>

            <div className="rounded-xl border border-border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>SKU</TableHead>
                            <TableHead>Brand</TableHead>
                            <TableHead>Family</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Last Edited</TableHead>
                            <TableHead>Edited By</TableHead>
                            <TableHead>Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {visible.map((row) => (
                            <TableRow key={row.sttSkuId}>
                                <TableCell>
                                    {row.skuName}
                                    {row.skuCode ? ` (${row.skuCode})` : ""}
                                </TableCell>
                                <TableCell>{row.brand || "—"}</TableCell>
                                <TableCell>{row.family || "—"}</TableCell>
                                <TableCell>
                                    <span
                                        className={
                                            row.isEnabled
                                                ? "font-semibold text-green-600"
                                                : "font-semibold text-red-600"
                                        }
                                    >
                                        {row.isEnabled ? "ON" : "OFF"}
                                    </span>
                                </TableCell>
                                <TableCell>{formatDateTime(row.lastEditedAt)}</TableCell>
                                <TableCell>
                                    {row.lastEditedBy?.name
                                        ? `${row.lastEditedBy.name}${row.lastEditedBy.role ? ` (${row.lastEditedBy.role})` : ""}`
                                        : "—"}
                                </TableCell>
                                <TableCell>
                                    <Button
                                        size="sm"
                                        variant={row.isEnabled ? "destructive" : "default"}
                                        disabled={!canEdit || busyId === row.sttSkuId || loading}
                                        onClick={() => toggle(row)}
                                    >
                                        {row.isEnabled ? "Off koro" : "On koro"}
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                        {visible.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center">
                                    {loading ? "Loading..." : "Kono SKU nai."}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <p className="text-xs text-muted-foreground">
                Off kora SKU oi source-er entry/report-e asbe na. Edit shudhu
                BM / CX Admin / Super Admin korte parbe.
            </p>
        </div>
    );
}
