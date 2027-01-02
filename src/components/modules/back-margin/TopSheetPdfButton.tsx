"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { downloadViaProxy } from "@/components/modules/reports/ReportDownload";
import { todayIso } from "@/lib/format";

/** Top Sheet PDF download — page-এর filter (point/from/to) অনুযায়ী। */
export function TopSheetPdfButton({
    pointId,
    from,
    to,
}: {
    pointId?: string;
    from?: string;
    to?: string;
}) {
    const [busy, setBusy] = useState(false);

    const download = async () => {
        const search = new URLSearchParams();
        if (pointId) {
            search.set("pointId", pointId);
            search.set("distributionPointId", pointId);
        }
        if (from) {
            search.set("from", from);
            search.set("fromDate", from);
        }
        if (to) {
            search.set("to", to);
            search.set("toDate", to);
        }
        const query = search.toString();
        setBusy(true);
        try {
            await downloadViaProxy(
                `/back-margin/top-sheet/pdf${query ? `?${query}` : ""}`,
                `back-margin-top-sheet-${from || todayIso()}-to-${to || todayIso()}.pdf`
            );
            toast.success("Top Sheet PDF downloaded.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Download failed.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Top Sheet PDF</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap items-center gap-3">
                    <p className="text-sm text-muted-foreground">
                        The PDF will download using the filters above (point / from / to).
                    </p>
                    <Button onClick={download} disabled={busy}>
                        <Download className="size-4" />
                        {busy ? "Downloading..." : "Download PDF"}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
