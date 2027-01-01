import { PageHeader } from "@/components/shared/PageHeader";
import { WebEntrySales } from "@/components/modules/data-entry/WebEntrySales";
import { brandRows, pointOptions, sttSkuRows } from "@/lib/server-options";
import { userService } from "@/services/user.service";

export default async function Page() {
    const [points, skus, brands, session] = await Promise.all([
        pointOptions(),
        sttSkuRows(),
        brandRows(),
        userService.getSession(),
    ]);
    const user = session?.data?.data || session?.data || null;
    // Point-level user হলে তার point auto; BM point select করে entry দেবে।
    const userPointId =
        user?.distributionPointId || user?.distributionPoint?.id || undefined;

    return (
        <div className="space-y-6 p-4 lg:p-0">
            <PageHeader
                title="Data Entry — Web Entry"
                description="Point select করে outlet-wise অথবা section-wise sales entry দাও।"
            />
            <WebEntrySales
                points={points}
                skus={skus}
                brands={brands}
                userPointId={userPointId ? String(userPointId) : undefined}
            />
        </div>
    );
}
