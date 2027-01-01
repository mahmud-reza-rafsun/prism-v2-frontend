"use client";

import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { columnsFrom, flattenRow, formatValue, humanize, toCsv } from "@/lib/format";
import type { ApiRow } from "@/interface/api.interface";
import { EmptyState } from "./States";

interface DataTableProps {
    rows: ApiRow[];
    columns?: string[];
    searchable?: boolean;
    csvFileName?: string;
    emptyMessage?: string;
}

export function DataTable({
    rows,
    columns,
    searchable = true,
    csvFileName,
    emptyMessage,
}: DataTableProps) {
    const [search, setSearch] = useState("");

    const flatRows = useMemo(() => rows.map(flattenRow), [rows]);
    const cols = useMemo(
        () => columns ?? columnsFrom(flatRows),
        [columns, flatRows]
    );

    const filtered = useMemo(() => {
        if (!search.trim()) return flatRows;
        const term = search.toLowerCase();
        return flatRows.filter((row) =>
            cols.some((col) => formatValue(row[col]).toLowerCase().includes(term))
        );
    }, [flatRows, cols, search]);

    const downloadCsv = () => {
        const blob = new Blob([toCsv(filtered, cols)], {
            type: "text/csv;charset=utf-8",
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = csvFileName || "export.csv";
        link.click();
        URL.revokeObjectURL(url);
    };

    if (rows.length === 0) return <EmptyState message={emptyMessage} />;

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                {searchable ? (
                    <div className="relative w-full max-w-xs">
                        <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search..."
                            className="pl-8"
                        />
                    </div>
                ) : (
                    <span />
                )}
                <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                        {filtered.length} / {rows.length} rows
                    </span>
                    {csvFileName ? (
                        <Button variant="outline" size="sm" onClick={downloadCsv}>
                            <Download className="size-4" /> Export CSV
                        </Button>
                    ) : null}
                </div>
            </div>
            <div className="rounded-xl border border-border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            {cols.map((col) => (
                                <TableHead key={col}>{humanize(col)}</TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filtered.map((row, index) => (
                            <TableRow key={index}>
                                {cols.map((col) => (
                                    <TableCell key={col}>{formatValue(row[col])}</TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            {filtered.length === 0 ? (
                <EmptyState message="Search-এর সাথে মিলে এমন কোনো row নেই।" />
            ) : null}
        </div>
    );
}
