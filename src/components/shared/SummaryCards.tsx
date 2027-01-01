import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Metric } from "@/lib/format";

export function SummaryCards({ metrics }: { metrics: Metric[] }) {
    if (metrics.length === 0) return null;
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => (
                <Card key={metric.label}>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            {metric.label}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold text-[#0F2A5F] dark:text-blue-300">
                            {metric.value}
                        </p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
