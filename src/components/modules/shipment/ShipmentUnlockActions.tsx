"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/shared/States";
import { clientApi } from "@/lib/client-api";
import { flattenRow, formatValue, humanize, columnsFrom } from "@/lib/format";
import { canUnlockShipment } from "@/constants/Role";
import type { ApiRow } from "@/interface/api.interface";


export function ShipmentTableWithUnlock({
    rows,
    userRole,
}: {
    rows: ApiRow[];
    userRole?: string | null;
}) {
    const router = useRouter();
    const [busyId, setBusyId] = useState<string | null>(null);
    const flatRows = rows.map(flattenRow);
    const cols = columnsFrom(flatRows, 8);
    const privileged = canUnlockShipment(userRole);

    if (rows.length === 0) return <EmptyState message="কোনো shipment নেই।" />;

    const act = async (id: string, action: "unlock-request" | "unlock") => {
        setBusyId(id);
        const res = await clientApi(
            `/shipment/${encodeURIComponent(id)}/${action}`,
            { method: "POST", body: JSON.stringify({}) }
        );
        setBusyId(null);
        if (res.error) return toast.error(res.error);
        toast.success(
            action === "unlock"
                ? "Shipment unlocked."
                : "Unlock request sent to CX Admin / Super Admin."
        );
        router.refresh();
    };

    return (
        <div className="rounded-xl border border-border">
            <Table>
                <TableHeader>
                    <TableRow>
                        {cols.map((col) => (
                            <TableHead key={col}>{humanize(col)}</TableHead>
                        ))}
                        <TableHead>Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {flatRows.map((row, index) => {
                        const id = String(row.id ?? row._id ?? "");
                        return (
                            <TableRow key={id || index}>
                                {cols.map((col) => (
                                    <TableCell key={col}>{formatValue(row[col])}</TableCell>
                                ))}
                                <TableCell>
                                    {id ? (
                                        privileged ? (
                                            <Button
                                                size="sm"
                                                disabled={busyId === id}
                                                onClick={() => act(id, "unlock")}
                                            >
                                                Unlock
                                            </Button>
                                        ) : (
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                disabled={busyId === id}
                                                onClick={() => act(id, "unlock-request")}
                                            >
                                                Unlock Request
                                            </Button>
                                        )
                                    ) : (
                                        "—"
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

/** Unlock request list — শুধু SUPER_ADMIN / ADMIN দেখবে (page-এও gate আছে)। */
export function UnlockRequestTable({ rows }: { rows: ApiRow[] }) {
    const router = useRouter();
    const [busyId, setBusyId] = useState<string | null>(null);
    const flatRows = rows.map(flattenRow);
    const cols = columnsFrom(flatRows, 8);

    if (rows.length === 0)
        return <EmptyState message="কোনো unlock request নেই।" />;

    const unlock = async (row: ApiRow) => {
        // Request row-তে shipmentId থাকলে সেটা, না হলে row-এর নিজের id
        const shipmentId = String(row.shipmentId ?? row.shipment ?? row.id ?? "");
        if (!shipmentId) return toast.error("Shipment id পাওয়া যায়নি।");
        setBusyId(shipmentId);
        const res = await clientApi(
            `/shipment/${encodeURIComponent(shipmentId)}/unlock`,
            { method: "POST", body: JSON.stringify({}) }
        );
        setBusyId(null);
        if (res.error) return toast.error(res.error);
        toast.success("Shipment unlocked.");
        router.refresh();
    };

    return (
        <div className="rounded-xl border border-border">
            <Table>
                <TableHeader>
                    <TableRow>
                        {cols.map((col) => (
                            <TableHead key={col}>{humanize(col)}</TableHead>
                        ))}
                        <TableHead>Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {flatRows.map((row, index) => (
                        <TableRow key={index}>
                            {cols.map((col) => (
                                <TableCell key={col}>{formatValue(row[col])}</TableCell>
                            ))}
                            <TableCell>
                                <Button
                                    size="sm"
                                    disabled={busyId !== null}
                                    onClick={() => unlock(row)}
                                >
                                    Approve & Unlock
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
