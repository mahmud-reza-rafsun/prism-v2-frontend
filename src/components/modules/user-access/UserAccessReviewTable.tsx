"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/shared/States";
import { clientApi } from "@/lib/client-api";
import { flattenRow, formatValue, humanize, columnsFrom } from "@/lib/format";
import type { ApiRow } from "@/interface/api.interface";

/**
 * User Access Review — remarks সহ approve/reject।
 * POST /user-access/reviews/:userId { status, remarks }
 * Button শুধু SUPER_ADMIN / ADMIN / HEAD_OF_TRADE (canReview) দেখবে।
 */
export function UserAccessReviewTable({
    rows,
    canReview,
}: {
    rows: ApiRow[];
    canReview: boolean;
}) {
    const router = useRouter();
    const [busyId, setBusyId] = useState<string | null>(null);
    const [remarks, setRemarks] = useState<Record<string, string>>({});
    const flatRows = rows.map(flattenRow);
    const cols = columnsFrom(flatRows, 8);

    if (rows.length === 0)
        return <EmptyState message="Review করার মতো কোনো user access request নেই।" />;

    const act = async (userId: string, status: "APPROVED" | "REJECTED") => {
        setBusyId(userId);
        const res = await clientApi(
            `/user-access/reviews/${encodeURIComponent(userId)}`,
            {
                method: "POST",
                body: JSON.stringify({
                    status,
                    remarks: remarks[userId]?.trim() || undefined,
                }),
            }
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
                        {canReview ? <TableHead>Remarks</TableHead> : null}
                        {canReview ? <TableHead>Action</TableHead> : null}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {flatRows.map((row, index) => {
                        const userId = String(row.userId ?? row.id ?? row._id ?? "");
                        const status = String(row.status ?? "").toUpperCase();
                        const decided = status === "APPROVED" || status === "REJECTED";
                        return (
                            <TableRow key={userId || index}>
                                {cols.map((col) => (
                                    <TableCell key={col}>{formatValue(row[col])}</TableCell>
                                ))}
                                {canReview ? (
                                    <TableCell>
                                        <Input
                                            value={remarks[userId] ?? ""}
                                            onChange={(e) =>
                                                setRemarks((prev) => ({
                                                    ...prev,
                                                    [userId]: e.target.value,
                                                }))
                                            }
                                            placeholder="Remarks"
                                            disabled={!userId || busyId === userId}
                                            className="min-w-36"
                                        />
                                    </TableCell>
                                ) : null}
                                {canReview ? (
                                    <TableCell>
                                        {userId ? (
                                            <div className="flex gap-2">
                                                <Button
                                                    size="sm"
                                                    disabled={busyId === userId || status === "APPROVED"}
                                                    onClick={() => act(userId, "APPROVED")}
                                                >
                                                    Approve
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    disabled={busyId === userId || status === "REJECTED"}
                                                    onClick={() => act(userId, "REJECTED")}
                                                >
                                                    Reject
                                                </Button>
                                            </div>
                                        ) : (
                                            "—"
                                        )}
                                        {decided ? (
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                {status}
                                            </p>
                                        ) : null}
                                    </TableCell>
                                ) : null}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}
