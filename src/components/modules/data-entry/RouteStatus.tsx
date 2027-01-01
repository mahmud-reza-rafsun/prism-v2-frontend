"use client";

import { Badge } from "@/components/ui/badge";
import { rowsFrom } from "@/lib/format";
import type { ApiRow } from "@/interface/api.interface";

export interface RouteStatusItem {
    route: string;
    status: string;
}

export function normalizeRouteStatus(data: unknown): RouteStatusItem[] {
    return rowsFrom(data)
        .map((row: ApiRow) => ({
            route: String(row.route ?? row.routeName ?? row.name ?? row.id ?? ""),
            status: String(row.status ?? "PENDING").toUpperCase(),
        }))
        .filter((item) => item.route !== "");
}

export function isSubmitted(status: string): boolean {
    return status === "SUBMITTED" || status === "APPROVED" || status === "FINAL_SUBMITTED";
}

/** Route list — প্রত্যেক route-এর Pending/Submitted badge। */
export function RouteStatusList({
    routes,
    selectedRoute,
    onSelect,
}: {
    routes: RouteStatusItem[];
    selectedRoute?: string;
    onSelect?: (route: string) => void;
}) {
    if (routes.length === 0) return null;
    return (
        <div className="flex flex-wrap gap-2">
            {routes.map((item) => {
                const submitted = isSubmitted(item.status);
                const selected = selectedRoute === item.route;
                return (
                    <button
                        key={item.route}
                        type="button"
                        onClick={() => onSelect?.(item.route)}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
                            selected
                                ? "border-[#0F2A5F] bg-[#0F2A5F]/10 font-semibold dark:border-blue-400"
                                : "border-border hover:bg-muted/50"
                        } ${onSelect ? "cursor-pointer" : "cursor-default"}`}
                    >
                        <span>Route {item.route}</span>
                        <Badge variant={submitted ? "default" : "secondary"}>
                            {submitted ? "Submitted" : "Pending"}
                        </Badge>
                    </button>
                );
            })}
        </div>
    );
}
