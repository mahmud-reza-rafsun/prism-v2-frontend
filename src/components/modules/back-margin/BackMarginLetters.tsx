"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { FormField, TextField } from "@/components/shared/FormField";
import { EmptyState } from "@/components/shared/States";
import { downloadViaProxy } from "@/components/modules/reports/ReportDownload";
import { clientApi } from "@/lib/client-api";
import { columnsFrom, flattenRow, formatValue, humanize } from "@/lib/format";
import type { ApiRow } from "@/interface/api.interface";

/** File → base64 string (data: prefix ছাড়া)। */
function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const result = String(reader.result ?? "");
            resolve(result.includes(",") ? result.split(",")[1] : result);
        };
        reader.onerror = () => reject(new Error("Could not read the file."));
        reader.readAsDataURL(file);
    });
}

/** Back margin letter upload — file base64 করে JSON POST। */
export function BackMarginLetterUpload() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [busy, setBusy] = useState(false);

    const upload = async () => {
        if (!file) return toast.error("Please select a letter file first.");
        setBusy(true);
        try {
            const fileBase64 = await fileToBase64(file);
            const res = await clientApi("/back-margin/letters", {
                method: "POST",
                body: JSON.stringify({
                    title: title || file.name,
                    fileName: file.name,
                    contentType: file.type || "application/pdf",
                    fileBase64,
                }),
            });
            if (res.error) return toast.error(res.error);
            toast.success("Letter uploaded.");
            setFile(null);
            setTitle("");
            router.refresh();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Upload failed.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Letter Upload</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap items-end gap-3">
                    <TextField label="Title" name="title" value={title} onChange={setTitle} placeholder="Letter title" />
                    <FormField label="Letter File (PDF)">
                        <Input
                            type="file"
                            accept=".pdf,image/*"
                            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                        />
                    </FormField>
                    <Button onClick={upload} disabled={busy || !file}>
                        {busy ? "Uploading..." : "Upload Letter"}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

/** Letter list — প্রতি row-তে download button (GET /back-margin/letters/:id/download)। */
export function BackMarginLetterTable({ rows }: { rows: ApiRow[] }) {
    const [busyId, setBusyId] = useState<string | null>(null);
    const flatRows = rows.map(flattenRow);
    // base64/content column table-এ দেখাবে না
    const cols = columnsFrom(flatRows, 10).filter(
        (col) => !/base64|content|filedata/i.test(col)
    );

    if (rows.length === 0)
        return <EmptyState message="No back margin letter has been uploaded." />;

    const download = async (row: ApiRow) => {
        const id = String(row.id ?? row._id ?? "");
        if (!id) return;
        setBusyId(id);
        try {
            const name = String(row.fileName ?? row.title ?? `letter-${id}`);
            await downloadViaProxy(
                `/back-margin/letters/${encodeURIComponent(id)}/download`,
                name.toLowerCase().endsWith(".pdf") ? name : `${name}.pdf`
            );
            toast.success("Letter downloaded.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Download failed.");
        } finally {
            setBusyId(null);
        }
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
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        disabled={!id || busyId === id}
                                        onClick={() => download(row)}
                                    >
                                        <Download className="size-4" />
                                        {busyId === id ? "Downloading..." : "Download"}
                                    </Button>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}
