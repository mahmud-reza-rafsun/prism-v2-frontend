"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { FormField } from "@/components/shared/FormField";
import { canUploadRetailer } from "@/constants/Role";
import { clientApi } from "@/lib/client-api";

interface UploadErrorRow {
    row: number;
    outletCode: string;
    reason: string;
}

interface UploadSummary {
    fileName: string;
    sheetName: string;
    totalRows: number;
    validCount: number;
    newCount: number;
    updateCount: number;
    errorCount: number;
    errors: UploadErrorRow[];
    errorsTruncated?: boolean;
    createdCount?: number;
    updatedCount?: number;
}

/**
 * Retailer/Outlet Excel upload — শুধু BM / CX Admin (ADMIN) / Super Admin।
 * File select → Preview (new/update/error) → Confirm → result summary।
 * Outlet_Code ধরে upsert হয়, duplicate হয় না।
 */
export function OutletUpload({ userRole }: { userRole?: string | null }) {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<UploadSummary | null>(null);
    const [result, setResult] = useState<UploadSummary | null>(null);
    const [busy, setBusy] = useState<"preview" | "confirm" | "template" | null>(null);

    if (!canUploadRetailer(userRole)) return null;

    const downloadTemplate = async () => {
        setBusy("template");
        try {
            const res = await fetch("/api/proxy/outlet/upload/template");
            if (!res.ok) throw new Error("Template download failed.");
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "retailer-outlet-upload-template.xlsx";
            link.click();
            URL.revokeObjectURL(url);
        } catch {
            toast.error("Template download failed.");
        }
        setBusy(null);
    };

    const send = async (stage: "preview" | "confirm") => {
        if (!file) return toast.error("Please select an Excel file first.");
        const formData = new FormData();
        formData.append("file", file);
        setBusy(stage);
        const res = await clientApi<UploadSummary>(`/outlet/upload/${stage}`, {
            method: "POST",
            body: formData,
        });
        setBusy(null);
        if (res.error || !res.data) {
            return toast.error(res.error || "Upload failed.");
        }
        if (stage === "preview") {
            setPreview(res.data);
            setResult(null);
        } else {
            setResult(res.data);
            setPreview(null);
            toast.success(
                `Upload complete: ${res.data.createdCount ?? 0} new, ${res.data.updatedCount ?? 0} update, ${res.data.errorCount} error।`
            );
            router.refresh();
        }
    };

    const summary = result ?? preview;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Retailer / Outlet Excel Upload</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex flex-wrap items-end gap-3">
                    <FormField label="Excel File (.xlsx)">
                        <Input
                            type="file"
                            accept=".xlsx,.xls,.csv"
                            onChange={(e) => {
                                setFile(e.target.files?.[0] ?? null);
                                setPreview(null);
                                setResult(null);
                            }}
                        />
                    </FormField>
                    <Button
                        variant="outline"
                        onClick={downloadTemplate}
                        disabled={busy !== null}
                    >
                        {busy === "template" ? "Downloading..." : "Template Download"}
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => send("preview")}
                        disabled={busy !== null || !file}
                    >
                        {busy === "preview" ? "Checking..." : "Preview"}
                    </Button>
                    <Button
                        onClick={() => send("confirm")}
                        disabled={busy !== null || !file || !preview}
                    >
                        {busy === "confirm" ? "Uploading..." : "Confirm Upload"}
                    </Button>
                </div>

                {summary ? (
                    <div className="space-y-3">
                        <p className="text-sm">
                            {result ? "Result" : "Preview"} — {summary.fileName} (
                            {summary.sheetName}): total {summary.totalRows} row,{" "}
                            {result
                                ? `${summary.createdCount ?? 0} new created, ${summary.updatedCount ?? 0} update`
                                : `${summary.newCount} new, ${summary.updateCount} update`}
                            , {summary.errorCount} error।
                            {!result && summary.errorCount > 0
                                ? " Error rows will be skipped; the rest will upload on Confirm."
                                : ""}
                        </p>
                        {summary.errors.length > 0 ? (
                            <div className="max-h-80 overflow-auto rounded-xl border border-border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Row</TableHead>
                                            <TableHead>Outlet_Code</TableHead>
                                            <TableHead>Reason</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {summary.errors.slice(0, 100).map((error, i) => (
                                            <TableRow key={`${error.row}-${i}`}>
                                                <TableCell>{error.row}</TableCell>
                                                <TableCell>{error.outletCode || "—"}</TableCell>
                                                <TableCell>{error.reason}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                {summary.errorsTruncated || summary.errors.length > 100 ? (
                                    <p className="p-2 text-xs text-muted-foreground">
                                        Showing the first 100 errors out of {summary.errorCount}.
                                    </p>
                                ) : null}
                            </div>
                        ) : null}
                    </div>
                ) : null}
            </CardContent>
        </Card>
    );
}
