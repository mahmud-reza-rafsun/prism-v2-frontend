"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { DataTable } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/States";
import { SelectField, TextField } from "@/components/shared/FormField";
import { clientApi } from "@/lib/client-api";
import { formatValue, rowsFrom, todayIso } from "@/lib/format";
import { isBmRole } from "@/constants/Role";
import type { ApiRow, SelectOption } from "@/interface/api.interface";
import {
    RouteStatusList,
    isSubmitted,
    normalizeRouteStatus,
    type RouteStatusItem,
} from "./RouteStatus";


export function FinalSubmitPanel({
    points,
    userPointId,
}: {
    points: SelectOption[];
    userPointId?: string;
}) {
    const router = useRouter();
    const [pointId, setPointId] = useState(userPointId ?? "");
    const [date, setDate] = useState(todayIso());
    const [summary, setSummary] = useState<ApiRow[]>([]);
    const [routes, setRoutes] = useState<RouteStatusItem[]>([]);
    const [busy, setBusy] = useState(false);
    const pendingRoutes = routes.filter((r) => !isSubmitted(r.status));
    const allRoutesSubmitted = routes.length > 0 && pendingRoutes.length === 0;

    const loadSummary = useCallback(async () => {
        if (!pointId) return;
        const res = await clientApi(
            `/web-entry/summary?distributionPointId=${encodeURIComponent(pointId)}&date=${encodeURIComponent(date)}`
        );
        if (!res.error) setSummary(rowsFrom(res.data));
    }, [pointId, date]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- point/date বদলালে API থেকে data আনা
        void loadSummary();
    }, [loadSummary]);

    useEffect(() => {
        if (!pointId) return;
        void (async () => {
            const res = await clientApi(
                `/web-entry/route-status?date=${encodeURIComponent(date)}&pointId=${encodeURIComponent(pointId)}`
            );
            if (!res.error) setRoutes(normalizeRouteStatus(res.data));
        })();
    }, [pointId, date]);

    const submit = async () => {
        if (!pointId) return toast.error("আগে distribution point select করো।");
        setBusy(true);
        const res = await clientApi("/final-submit", {
            method: "POST",
            body: JSON.stringify({ distributionPointId: pointId, businessDate: date, date }),
        });
        setBusy(false);
        if (res.error) return toast.error(res.error);
        toast.success("Final submit done. BM portal-এ দেখা যাবে।");
        router.refresh();
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Point Final Submit</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <SelectField
                        label="Distribution Point"
                        name="distributionPointId"
                        value={pointId}
                        onChange={(value) => {
                            setPointId(value);
                            setRoutes([]);
                            setSummary([]);
                        }}
                        options={points}
                        required
                    />
                    <TextField
                        label="Date"
                        name="date"
                        type="date"
                        value={date}
                        onChange={setDate}
                        required
                    />
                </div>
                {summary.length > 0 ? (
                    <div className="space-y-2">
                        <p className="text-sm font-medium">
                            এই date-এ point-এর sales total:
                        </p>
                        <DataTable rows={summary} searchable={false} />
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">
                        Point আর date select করলে sales total এখানে দেখা যাবে।
                    </p>
                )}
                {routes.length > 0 ? (
                    <div className="space-y-2">
                        <p className="text-sm font-medium">Route Status (BM view):</p>
                        <RouteStatusList routes={routes} />
                        {!allRoutesSubmitted ? (
                            <p className="text-sm text-destructive">
                                সব route Submitted না হলে point Final Submit দেওয়া যাবে
                                না। বাকি route:{" "}
                                {pendingRoutes.map((r) => r.route).join(", ")}
                            </p>
                        ) : null}
                    </div>
                ) : null}
                <Button
                    onClick={submit}
                    disabled={busy || (routes.length > 0 && !allRoutesSubmitted)}
                >
                    {busy ? "Submitting..." : "Final Submit"}
                </Button>
            </CardContent>
        </Card>
    );
}

export function FinalSubmitTable({
    rows,
    userRole,
}: {
    rows: ApiRow[];
    userRole?: string | null;
}) {
    const router = useRouter();
    const [busyId, setBusyId] = useState<string | null>(null);
    const bm = isBmRole(userRole);

    if (rows.length === 0)
        return <EmptyState message="কোনো final submit নেই।" />;

    const act = async (id: string, action: "approve" | "reject") => {
        setBusyId(id);
        const res = await clientApi(
            `/final-submit/${encodeURIComponent(id)}/${action}`,
            { method: "PATCH", body: JSON.stringify({}) }
        );
        setBusyId(null);
        if (res.error) return toast.error(res.error);
        toast.success(`Final submit ${action}d.`);
        router.refresh();
    };

    const cell = (row: ApiRow, keys: string[]) => {
        for (const key of keys) {
            if (row[key] !== undefined && row[key] !== null) return formatValue(row[key]);
        }
        return "—";
    };

    return (
        <div className="rounded-xl border border-border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Point</TableHead>
                        <TableHead>STT (TH)</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {rows.map((row, index) => {
                        const id = String(row.id ?? row._id ?? "");
                        const status = String(row.status ?? "").toUpperCase();
                        return (
                            <TableRow key={id || index}>
                                <TableCell>
                                    {cell(row, ["date", "businessDate", "createdAt"])}
                                </TableCell>
                                <TableCell>
                                    {cell(row, [
                                        "distributionPoint",
                                        "point",
                                        "distributionPointName",
                                        "distributionPointId",
                                    ])}
                                </TableCell>
                                <TableCell>
                                    {cell(row, ["stt", "sttTh", "totalStt", "quantity"])}
                                </TableCell>
                                <TableCell>
                                    {cell(row, ["value", "totalValue", "amount"])}
                                </TableCell>
                                <TableCell>{status || "—"}</TableCell>
                                <TableCell>
                                    {bm && id && status !== "APPROVED" && status !== "REJECTED" ? (
                                        <div className="flex gap-2">
                                            <Button
                                                size="sm"
                                                disabled={busyId === id}
                                                onClick={() => act(id, "approve")}
                                            >
                                                Approve
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                disabled={busyId === id}
                                                onClick={() => act(id, "reject")}
                                            >
                                                Reject
                                            </Button>
                                        </div>
                                    ) : (
                                        <span className="text-xs text-muted-foreground">
                                            {bm ? status || "—" : "BM approval pending"}
                                        </span>
                                    )}
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}
