"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { DataTable } from "@/components/shared/DataTable";
import { EmptyState, ErrorState } from "@/components/shared/States";
import { FormField, SelectField, TextField } from "@/components/shared/FormField";
import { clientApi } from "@/lib/client-api";
import { formatValue, rowsFrom, todayIso } from "@/lib/format";
import type { ApiRow, SelectOption } from "@/interface/api.interface";
import {
    RouteStatusList,
    isSubmitted,
    normalizeRouteStatus,
    type RouteStatusItem,
} from "./RouteStatus";

interface WebEntrySalesProps {
    points: SelectOption[];
    skus: ApiRow[];
    brands: ApiRow[];
    /** Point-level user হলে তার point auto select (lock) হবে। */
    userPointId?: string;
}

type EntryMap = Record<string, { stt: string; memo: string }>;

const rowId = (row: ApiRow) => String(row.id ?? row._id ?? row.code ?? "");
const rowLabel = (row: ApiRow) =>
    [row.code, row.name].filter(Boolean).map(String).join(" — ") || rowId(row);

export function WebEntrySales({ points, skus, brands, userPointId }: WebEntrySalesProps) {
    const router = useRouter();
    const [mode, setMode] = useState<"outlet" | "section">("outlet");
    const [pointId, setPointId] = useState(userPointId ?? "");
    const [date, setDate] = useState(todayIso());
    const [outlets, setOutlets] = useState<ApiRow[]>([]);
    const [outletsError, setOutletsError] = useState<string | null>(null);
    const [loadingOutlets, setLoadingOutlets] = useState(false);
    const [allOutlets, setAllOutlets] = useState(false);
    const [outletId, setOutletId] = useState("");
    const [outletSearch, setOutletSearch] = useState("");
    const [selectedSkus, setSelectedSkus] = useState<string[]>(() =>
        skus.length > 0 ? [rowId(skus[0])] : []
    );
    const [entries, setEntries] = useState<EntryMap>({});
    const [summary, setSummary] = useState<ApiRow[]>([]);
    const [submitting, setSubmitting] = useState(false);

    // Section mode (portal style)
    const [section, setSection] = useState("");
    const [targetOutlet, setTargetOutlet] = useState("");
    const [successfulCall, setSuccessfulCall] = useState("");
    const [classifications, setClassifications] = useState<string[]>([]);
    const [brandMemo, setBrandMemo] = useState<Record<string, string>>({});
    const [brandDialogOpen, setBrandDialogOpen] = useState(false);
    const [routes, setRoutes] = useState<RouteStatusItem[]>([]);
    const [selectedRoute, setSelectedRoute] = useState("");
    const [syncInfo, setSyncInfo] = useState<string | null>(null);
    const [syncing, setSyncing] = useState(false);

    const selectedRouteSubmitted = routes.some(
        (r) => r.route === selectedRoute && isSubmitted(r.status)
    );
    const pendingRoutes = routes.filter((r) => !isSubmitted(r.status));

    const loadOutlets = useCallback(async () => {
        if (!pointId) {
            setOutlets([]);
            return;
        }
        setLoadingOutlets(true);
        const res = await clientApi(
            `/web-entry/outlets?distributionPointId=${encodeURIComponent(pointId)}`
        );
        setLoadingOutlets(false);
        if (res.error) {
            setOutletsError(res.error);
            setOutlets([]);
            return;
        }
        setOutletsError(null);
        setOutlets(rowsFrom(res.data));
    }, [pointId]);

    const loadSummary = useCallback(async () => {
        if (!pointId) return;
        const res = await clientApi(
            `/web-entry/summary?distributionPointId=${encodeURIComponent(pointId)}&date=${encodeURIComponent(date)}`
        );
        if (!res.error) setSummary(rowsFrom(res.data));
    }, [pointId, date]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- point/date বদলালে API থেকে data আনা
        void loadOutlets();
    }, [loadOutlets]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- point/date বদলালে API থেকে data আনা
        void loadSummary();
    }, [loadSummary]);

    const loadRouteStatus = useCallback(async () => {
        if (!pointId) {
            setRoutes([]);
            return;
        }
        const res = await clientApi(
            `/web-entry/route-status?date=${encodeURIComponent(date)}&pointId=${encodeURIComponent(pointId)}`
        );
        if (!res.error) setRoutes(normalizeRouteStatus(res.data));
    }, [pointId, date]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- point/date বদলালে API থেকে data আনা
        void loadRouteStatus();
    }, [loadRouteStatus]);

    const sections = useMemo(
        () =>
            [...new Set(outlets.map((o) => String(o.section ?? "")).filter(Boolean))].map(
                (value) => ({ value, label: value })
            ),
        [outlets]
    );

    const classificationOptions = useMemo(() => {
        const fromOutlets = [
            ...new Set(
                outlets.map((o) => String(o.classification ?? "")).filter(Boolean)
            ),
        ];
        return fromOutlets.length > 0 ? fromOutlets : ["GTC"];
    }, [outlets]);

    const sectionOutletCount = useMemo(
        () =>
            section
                ? outlets.filter((o) => String(o.section ?? "") === section).length
                : outlets.length,
        [outlets, section]
    );

    const visibleOutlets = useMemo(() => {
        const term = outletSearch.toLowerCase();
        let list = outlets;
        if (selectedRoute) {
            list = list.filter((o) => String(o.route ?? "") === selectedRoute);
        }
        if (term) {
            list = list.filter((o) => rowLabel(o).toLowerCase().includes(term));
        }
        return allOutlets ? list : list.slice(0, 200);
    }, [outlets, outletSearch, allOutlets, selectedRoute]);

    const selectedSkuRows = useMemo(
        () => skus.filter((sku) => selectedSkus.includes(rowId(sku))),
        [skus, selectedSkus]
    );

    const entryKey = (outlet: string, sku: string) => `${outlet}:${sku}`;
    const setEntry = (outlet: string, sku: string, field: "stt" | "memo", value: string) =>
        setEntries((prev) => ({
            ...prev,
            [entryKey(outlet, sku)]: {
                stt: prev[entryKey(outlet, sku)]?.stt ?? "",
                memo: prev[entryKey(outlet, sku)]?.memo ?? "",
                [field]: value,
            },
        }));

    const toggleSku = (id: string, checked: boolean) =>
        setSelectedSkus((prev) =>
            checked ? [...prev, id] : prev.filter((s) => s !== id)
        );

    const submitOutletEntries = async () => {
        const outletIds = allOutlets ? outlets.map(rowId) : outletId ? [outletId] : [];
        if (!pointId) return toast.error("আগে distribution point select করো।");
        if (outletIds.length === 0) return toast.error("Outlet select করো।");
        if (selectedSkus.length === 0) return toast.error("কমপক্ষে একটা SKU select করো।");

        const payloadEntries = outletIds.flatMap((outlet) =>
            selectedSkus
                .map((sku) => {
                    const entry = entries[entryKey(outlet, sku)];
                    if (!entry || (entry.stt === "" && entry.memo === "")) return null;
                    return {
                        outletId: outlet,
                        skuId: sku,
                        stt: entry.stt === "" ? 0 : Number(entry.stt),
                        memo: entry.memo === "" ? 0 : Number(entry.memo),
                    };
                })
                .filter(Boolean)
        );
        if (payloadEntries.length === 0)
            return toast.error("কোনো STT/Memo entry দেওয়া হয়নি।");

        setSubmitting(true);
        const res = await clientApi("/web-entry/sales", {
            method: "POST",
            body: JSON.stringify({
                distributionPointId: pointId,
                businessDate: date,
                entries: payloadEntries,
            }),
        });
        setSubmitting(false);
        if (res.error) return toast.error(res.error);
        toast.success("Web entry sales saved.");
        setEntries({});
        void loadSummary();
        router.refresh();
    };

    const submitSectionEntry = async () => {
        if (!pointId) return toast.error("আগে distribution point select করো।");
        if (!section) return toast.error("Section select করো।");
        const brandEntries = Object.entries(brandMemo)
            .filter(([, qty]) => qty !== "")
            .map(([brandId, qty]) => ({ brandId, memo: Number(qty) }));

        setSubmitting(true);
        const res = await clientApi("/web-entry/sales", {
            method: "POST",
            body: JSON.stringify({
                distributionPointId: pointId,
                businessDate: date,
                section,
                targetOutlet: Number(targetOutlet || sectionOutletCount),
                successfulCall: Number(successfulCall || 0),
                classifications,
                brandMemo: brandEntries,
            }),
        });
        setSubmitting(false);
        if (res.error) return toast.error(res.error);
        toast.success("Section web entry saved.");
        setBrandMemo({});
        void loadSummary();
        router.refresh();
    };

    const syncData = async () => {
        if (!pointId) return toast.error("আগে distribution point select করো।");
        setSyncing(true);
        const res = await clientApi("/web-entry/sync", {
            method: "POST",
            body: JSON.stringify({ distributionPointId: pointId, date }),
        });
        setSyncing(false);
        if (res.error) {
            setSyncInfo(`Sync failed: ${res.error}`);
            return toast.error(res.error);
        }
        const now = new Date().toLocaleTimeString();
        setSyncInfo(`Last sync: ${now} — Success`);
        toast.success("Data synced.");
        void loadRouteStatus();
        void loadSummary();
        router.refresh();
    };

    const routeFinalSubmit = async () => {
        if (!pointId) return toast.error("আগে distribution point select করো।");
        if (!selectedRoute) return toast.error("আগে route select করো।");
        if (selectedRouteSubmitted)
            return toast.error("এই route already Submitted — edit করা যাবে না।");
        setSubmitting(true);
        const res = await clientApi("/web-entry/route-final-submit", {
            method: "POST",
            body: JSON.stringify({
                distributionPointId: pointId,
                date,
                route: selectedRoute,
            }),
        });
        setSubmitting(false);
        if (res.error) return toast.error(res.error);
        toast.success(`Route ${selectedRoute} Final Submit done — status Submitted.`);
        void loadRouteStatus();
        router.refresh();
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
                <Button
                    variant={mode === "outlet" ? "default" : "outline"}
                    onClick={() => setMode("outlet")}
                >
                    Outlet Wise Entry
                </Button>
                <Button
                    variant={mode === "section" ? "default" : "outline"}
                    onClick={() => setMode("section")}
                >
                    Section Wise Entry
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Web Entry Sales</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <SelectField
                            label="Distribution Point"
                            name="distributionPointId"
                            value={pointId}
                            onChange={setPointId}
                            options={points}
                            required
                        />
                        <TextField
                            label="Date"
                            name="businessDate"
                            type="date"
                            value={date}
                            onChange={setDate}
                            required
                        />
                        {routes.length > 0 ? (
                <Card>
                    <CardHeader>
                        <CardTitle>Route Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <RouteStatusList
                            routes={routes}
                            selectedRoute={selectedRoute}
                            onSelect={setSelectedRoute}
                        />
                        {selectedRouteSubmitted ? (
                            <p className="text-sm text-muted-foreground">
                                Route {selectedRoute} Submitted — এই route আর edit করা
                                যাবে না।
                            </p>
                        ) : pendingRoutes.length > 0 ? (
                            <p className="text-sm text-muted-foreground">
                                বাকি route: {pendingRoutes.map((r) => r.route).join(", ")}
                            </p>
                        ) : (
                            <p className="text-sm text-muted-foreground">
                                সব route Submitted — এখন Final Submit page থেকে point
                                Final Submit দাও।
                            </p>
                        )}
                    </CardContent>
                </Card>
            ) : null}

            {mode === "outlet" ? (
                            <div className="flex items-center gap-2 pt-6">
                                <Checkbox
                                    id="all-outlets"
                                    checked={allOutlets}
                                    onCheckedChange={(checked) =>
                                        setAllOutlets(Boolean(checked))
                                    }
                                />
                                <label htmlFor="all-outlets" className="text-sm font-medium">
                                    All Outlet Mode
                                </label>
                            </div>
                        ) : (
                            <SelectField
                                label="Section"
                                name="section"
                                value={section}
                                onChange={setSection}
                                options={sections}
                                required
                            />
                        )}
                    </div>
                    {userPointId ? (
                        <p className="text-xs text-muted-foreground">
                            তোমার point auto select করা আছে।
                        </p>
                    ) : null}
                    {outletsError ? <ErrorState message={outletsError} /> : null}
                    {loadingOutlets ? (
                        <p className="text-sm text-muted-foreground">Outlet load হচ্ছে...</p>
                    ) : null}
                </CardContent>
            </Card>

            {routes.length > 0 ? (
                <Card>
                    <CardHeader>
                        <CardTitle>Route Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <RouteStatusList
                            routes={routes}
                            selectedRoute={selectedRoute}
                            onSelect={setSelectedRoute}
                        />
                        {selectedRouteSubmitted ? (
                            <p className="text-sm text-muted-foreground">
                                Route {selectedRoute} Submitted — এই route আর edit করা
                                যাবে না।
                            </p>
                        ) : pendingRoutes.length > 0 ? (
                            <p className="text-sm text-muted-foreground">
                                বাকি route: {pendingRoutes.map((r) => r.route).join(", ")}
                            </p>
                        ) : (
                            <p className="text-sm text-muted-foreground">
                                সব route Submitted — এখন Final Submit page থেকে point
                                Final Submit দাও।
                            </p>
                        )}
                    </CardContent>
                </Card>
            ) : null}

            {mode === "outlet" ? (
                <>
                    <Card>
                        <CardHeader>
                            <CardTitle>SKU Select</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {skus.length === 0 ? (
                                <EmptyState message="STT SKU পাওয়া যায়নি (master-data/stt-skus)।" />
                            ) : (
                                <div className="grid max-h-56 gap-2 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
                                    {skus.map((sku) => {
                                        const id = rowId(sku);
                                        return (
                                            <div key={id} className="flex items-center gap-2">
                                                <Checkbox
                                                    id={`sku-${id}`}
                                                    checked={selectedSkus.includes(id)}
                                                    onCheckedChange={(checked) =>
                                                        toggleSku(id, Boolean(checked))
                                                    }
                                                />
                                                <label
                                                    htmlFor={`sku-${id}`}
                                                    className="text-sm"
                                                >
                                                    {rowLabel(sku)}
                                                </label>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>
                                {allOutlets
                                    ? `All GTC Outlets (${outlets.length})`
                                    : "Specific Outlet Entry"}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {!pointId ? (
                                <EmptyState message="আগে distribution point select করো — ওই point-এর সব outlet আসবে।" />
                            ) : outlets.length === 0 && !loadingOutlets ? (
                                <EmptyState message="এই point-এ কোনো outlet পাওয়া যায়নি।" />
                            ) : allOutlets ? (
                                <>
                                    <Input
                                        value={outletSearch}
                                        onChange={(e) => setOutletSearch(e.target.value)}
                                        placeholder="Outlet search..."
                                        className="max-w-xs"
                                    />
                                    <div className="rounded-xl border border-border">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Outlet</TableHead>
                                                    <TableHead>Section</TableHead>
                                                    {selectedSkuRows.map((sku) => (
                                                        <TableHead key={rowId(sku)}>
                                                            {rowLabel(sku)} (STT / Memo)
                                                        </TableHead>
                                                    ))}
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {visibleOutlets.map((outlet) => {
                                                    const id = rowId(outlet);
                                                    return (
                                                        <TableRow key={id}>
                                                            <TableCell>{rowLabel(outlet)}</TableCell>
                                                            <TableCell>
                                                                {formatValue(outlet.section)}
                                                            </TableCell>
                                                            {selectedSkuRows.map((sku) => {
                                                                const skuId = rowId(sku);
                                                                const entry =
                                                                    entries[entryKey(id, skuId)];
                                                                return (
                                                                    <TableCell key={skuId}>
                                                                        <div className="flex gap-1">
                                                                            <Input
                                                                                type="number"
                                                                                step="any"
                                                                                placeholder="STT" disabled={selectedRouteSubmitted}
                                                                                className="w-20"
                                                                                value={entry?.stt ?? ""}
                                                                                onChange={(e) =>
                                                                                    setEntry(
                                                                                        id,
                                                                                        skuId,
                                                                                        "stt",
                                                                                        e.target.value
                                                                                    )
                                                                                }
                                                                            />
                                                                            <Input
                                                                                type="number"
                                                                                step="any"
                                                                                placeholder="Memo" disabled={selectedRouteSubmitted}
                                                                                className="w-20"
                                                                                value={entry?.memo ?? ""}
                                                                                onChange={(e) =>
                                                                                    setEntry(
                                                                                        id,
                                                                                        skuId,
                                                                                        "memo",
                                                                                        e.target.value
                                                                                    )
                                                                                }
                                                                            />
                                                                        </div>
                                                                    </TableCell>
                                                                );
                                                            })}
                                                        </TableRow>
                                                    );
                                                })}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <SelectField
                                            label="Outlet"
                                            name="outletId"
                                            value={outletId}
                                            onChange={setOutletId}
                                            options={outlets.map((o) => ({
                                                value: rowId(o),
                                                label: rowLabel(o),
                                            }))}
                                            required
                                        />
                                    </div>
                                    {outletId ? (
                                        <div className="rounded-xl border border-border">
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead>SKU</TableHead>
                                                        <TableHead>STT</TableHead>
                                                        <TableHead>Memo</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {selectedSkuRows.map((sku) => {
                                                        const skuId = rowId(sku);
                                                        const entry =
                                                            entries[entryKey(outletId, skuId)];
                                                        return (
                                                            <TableRow key={skuId}>
                                                                <TableCell>
                                                                    {rowLabel(sku)}
                                                                </TableCell>
                                                                <TableCell>
                                                                    <Input
                                                                        type="number"
                                                                        step="any"
                                                                        placeholder="STT" disabled={selectedRouteSubmitted}
                                                                        className="w-28"
                                                                        value={entry?.stt ?? ""}
                                                                        onChange={(e) =>
                                                                            setEntry(
                                                                                outletId,
                                                                                skuId,
                                                                                "stt",
                                                                                e.target.value
                                                                            )
                                                                        }
                                                                    />
                                                                </TableCell>
                                                                <TableCell>
                                                                    <Input
                                                                        type="number"
                                                                        step="any"
                                                                        placeholder="Memo" disabled={selectedRouteSubmitted}
                                                                        className="w-28"
                                                                        value={entry?.memo ?? ""}
                                                                        onChange={(e) =>
                                                                            setEntry(
                                                                                outletId,
                                                                                skuId,
                                                                                "memo",
                                                                                e.target.value
                                                                            )
                                                                        }
                                                                    />
                                                                </TableCell>
                                                            </TableRow>
                                                        );
                                                    })}
                                                </TableBody>
                                            </Table>
                                        </div>
                                    ) : (
                                        <EmptyState message="Outlet select করলে SKU-wise STT/Memo entry আসবে।" />
                                    )}
                                </>
                            )}
                            <Button onClick={submitOutletEntries} disabled={submitting || selectedRouteSubmitted}>
                                {submitting ? "Saving..." : "Submit Entry"}
                            </Button>
                        </CardContent>
                    </Card>
                </>
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>Section Wise Entry</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Sales quantity thousands-এ দিতে হবে।
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <TextField
                                label={`Target Outlet (section-এ ${sectionOutletCount}টা)`}
                                name="targetOutlet"
                                type="number"
                                value={targetOutlet}
                                onChange={setTargetOutlet}
                                placeholder={String(sectionOutletCount)}
                            />
                            <TextField
                                label="Successful Call"
                                name="successfulCall"
                                type="number"
                                value={successfulCall}
                                onChange={setSuccessfulCall}
                            />
                            <FormField label="Classifications">
                                <div className="flex flex-wrap gap-3 pt-1">
                                    {classificationOptions.map((option) => (
                                        <div key={option} className="flex items-center gap-2">
                                            <Checkbox
                                                id={`class-${option}`}
                                                checked={classifications.includes(option)}
                                                onCheckedChange={(checked) =>
                                                    setClassifications((prev) =>
                                                        checked
                                                            ? [...prev, option]
                                                            : prev.filter((c) => c !== option)
                                                    )
                                                }
                                            />
                                            <label
                                                htmlFor={`class-${option}`}
                                                className="text-sm"
                                            >
                                                {option}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </FormField>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button variant="outline" onClick={() => setBrandDialogOpen(true)}>
                                Brand Data
                            </Button>
                            <Button onClick={submitSectionEntry} disabled={submitting || selectedRouteSubmitted}>
                                {submitting ? "Saving..." : "Save"}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            <div className="flex flex-wrap items-center gap-3">
                <Button variant="outline" onClick={syncData} disabled={syncing}>
                    {syncing ? "Syncing..." : "Sync Data"}
                </Button>
                <Button
                    onClick={routeFinalSubmit}
                    disabled={submitting || selectedRouteSubmitted}
                >
                    Final Submit
                </Button>
                {syncInfo ? (
                    <span className="text-sm text-muted-foreground">{syncInfo}</span>
                ) : null}
            </div>

            {summary.length > 0 ? (
                <div className="space-y-3">
                    <h2 className="text-base font-semibold">Entry Summary</h2>
                    <DataTable rows={summary} csvFileName="web-entry-summary.csv" />
                </div>
            ) : null}

            {brandDialogOpen ? (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <Card className="max-h-[85vh] w-full max-w-2xl overflow-y-auto">
                        <CardHeader>
                            <CardTitle>Brand Wise Memo Data</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {brands.length === 0 ? (
                                <EmptyState message="Brand পাওয়া যায়নি (master-data/brands)।" />
                            ) : (
                                <div className="grid gap-3 sm:grid-cols-2">
                                    {brands.map((brand) => {
                                        const id = rowId(brand);
                                        return (
                                            <TextField
                                                key={id}
                                                label={rowLabel(brand)}
                                                name={`brand-${id}`}
                                                type="number"
                                                step="any"
                                                value={brandMemo[id] ?? ""}
                                                onChange={(v) =>
                                                    setBrandMemo((prev) => ({
                                                        ...prev,
                                                        [id]: v,
                                                    }))
                                                }
                                                placeholder="Memo quantity"
                                            />
                                        );
                                    })}
                                </div>
                            )}
                            <div className="flex justify-end gap-2">
                                <Button
                                    variant="outline"
                                    onClick={() => setBrandDialogOpen(false)}
                                >
                                    Close
                                </Button>
                                <Button onClick={() => setBrandDialogOpen(false)}>
                                    Done
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            ) : null}
        </div>
    );
}
