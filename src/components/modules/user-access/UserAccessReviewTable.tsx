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
import type { ApiRow } from "@/interface/api.interface";

/** User Access Review — approve/reject action সহ review list। */
export function UserAccessReviewTable({ rows }: { rows: ApiRow[] }) {
    const router = useRouter();
    const [busyId, setBusyId] = useState<string | null>(null);
    const flatRows = rows.map(flattenRow);
    const cols = columnsFrom(flatRows, 8);

    if (rows.length === 0)
        return <EmptyState message="Review করার মতো কোনো user access request নেই।" />;

    const act = async (id: string, status: "APPROVED" | "REJECTED") => {
        setBusyId(id);
        const res = await clientApi(
            `/user-access-review/${encodeURIComponent(id)}`,
            { method: "PATCH", body: JSON.stringify({ status }) }
        );
        setBusyId(null);
        if (res.error) return toast.error(res.error);
        toast.success(`Access ${status.toLowerCase()}.`);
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
                        const id = String(row.id ?? row._id ?? row.userId ?? "");
                        return (
                            <TableRow key={id || index}>
                                {cols.map((col) => (
                                    <TableCell key={col}>{formatValue(row[col])}</TableCell>
                                ))}
                                <TableCell>
                                    {id ? (
                                        <div className="flex gap-2">
                                            <Button size="sm" disabled={busyId === id} onClick={() => act(id, "APPROVED")}>
                                                Approve
                                            </Button>
                                            <Button size="sm" variant="destructive" disabled={busyId === id} onClick={() => act(id, "REJECTED")}>
                                                Reject
                                            </Button>
                                        </div>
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
