import type { ReactNode } from "react";

import { metricsFrom, nestedTables, rowsFrom } from "@/lib/format";
import type { ApiResult } from "@/interface/api.interface";
import { DataTable } from "./DataTable";
import { PageHeader } from "./PageHeader";
import { EmptyState, ErrorState } from "./States";
import { SummaryCards } from "./SummaryCards";

interface SectionPageProps {
    title: string;
    description?: string;
    result: ApiResult;
    csvFileName?: string;
    /** Form / filter / extra block — table-এর আগে render হয়। */
    children?: ReactNode;
    showMetrics?: boolean;
}

/**
 * Overview / report ধরনের page-এর common layout:
 * header → summary cards → extra (form/filter) → data table(s)।
 * Backend shape যেমনই হোক (array / {items} / summary object) handle করে।
 */
export function SectionPage({
    title,
    description,
    result,
    csvFileName,
    children,
    showMetrics = true,
}: SectionPageProps) {
    const rows = rowsFrom(result.data);
    const metrics = showMetrics ? metricsFrom(result.data) : [];
    const extraTables = nestedTables(result.data).filter(
        (table) => table.rows !== rows && table.rows.length > 0
    );
    const hasMainTable = rows.length > 0;
    const isEmpty =
        !result.error && !hasMainTable && metrics.length === 0 && extraTables.length === 0;

    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader title={title} description={description} />
            {result.error ? <ErrorState message={result.error} /> : null}
            <SummaryCards metrics={metrics} />
            {children}
            {hasMainTable ? (
                <DataTable rows={rows} csvFileName={csvFileName} />
            ) : null}
            {extraTables.map((table) => (
                <div key={table.title} className="space-y-3">
                    <h2 className="text-base font-semibold">{table.title}</h2>
                    <DataTable rows={table.rows} />
                </div>
            ))}
            {isEmpty ? <EmptyState /> : null}
        </div>
    );
}
