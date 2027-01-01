"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TextField } from "@/components/shared/FormField";
import { todayIso } from "@/lib/format";

/** Cookie-forward proxy দিয়ে CSV download (auth cookie browser-এ expose হয় না)। */
export async function downloadViaProxy(path: string, fileName: string) {
    const res = await fetch(`/api/proxy${path}`);
    if (!res.ok) {
        const payload = await res.json().catch(() => null);
        throw new Error(
            (payload as { message?: string } | null)?.message ||
                `Download failed (${res.status})`
        );
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
}

/** Route Wise STT page থেকে ADS download (date range)। */
export function AdsDownloadButton() {
    const [from, setFrom] = useState(todayIso());
    const [to, setTo] = useState(todayIso());
    const [busy, setBusy] = useState(false);

    const download = async () => {
        setBusy(true);
        try {
            await downloadViaProxy(
                `/reports/ads/download?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
                `ads-${from}-to-${to}.csv`
            );
            toast.success("ADS report downloaded.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Download failed.");
        }
        setBusy(false);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>ADS Report Download</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap items-end gap-3">
                    <TextField label="From Date" name="adsFrom" type="date" value={from} onChange={setFrom} />
                    <TextField label="To Date" name="adsTo" type="date" value={to} onChange={setTo} />
                    <Button onClick={download} disabled={busy}>
                        <Download className="size-4" />
                        {busy ? "Downloading..." : "Download ADS"}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

/** Report Generate section: STT (by date) আর ADS (by date range) আলাদা button। */
export function ReportGenerate() {
    const [sttDate, setSttDate] = useState(todayIso());
    const [from, setFrom] = useState(todayIso());
    const [to, setTo] = useState(todayIso());
    const [busy, setBusy] = useState<string | null>(null);

    const run = async (kind: "stt" | "ads") => {
        setBusy(kind);
        try {
            if (kind === "stt") {
                await downloadViaProxy(
                    `/reports/stt/download?date=${encodeURIComponent(sttDate)}`,
                    `stt-${sttDate}.csv`
                );
            } else {
                await downloadViaProxy(
                    `/reports/ads/download?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
                    `ads-${from}-to-${to}.csv`
                );
            }
            toast.success(`${kind.toUpperCase()} report downloaded.`);
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Download failed.");
        }
        setBusy(null);
    };

    return (
        <div className="grid gap-4 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>STT Report Download (By Date)</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap items-end gap-3">
                        <TextField label="Date" name="sttDate" type="date" value={sttDate} onChange={setSttDate} />
                        <Button onClick={() => run("stt")} disabled={busy !== null}>
                            <Download className="size-4" />
                            {busy === "stt" ? "Downloading..." : "Download STT"}
                        </Button>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>ADS Report Download (By Date Range)</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap items-end gap-3">
                        <TextField label="From Date" name="adsFrom" type="date" value={from} onChange={setFrom} />
                        <TextField label="To Date" name="adsTo" type="date" value={to} onChange={setTo} />
                        <Button onClick={() => run("ads")} disabled={busy !== null}>
                            <Download className="size-4" />
                            {busy === "ads" ? "Downloading..." : "Download ADS"}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
