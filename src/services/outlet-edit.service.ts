import { clientApi } from "@/lib/client-api";

// Outlet edit + privilege — BM permission grant korle onno user edit parbe,
// BM/CX(ADMIN)/SUPER_ADMIN sorasori parbe. Backend-i asol check (403),
// frontend shudhu Edit button show/disable kore.

export interface OutletRow {
    id: string;
    prismID: string;
    partnerCode?: string | null;
    region: string;
    area: string;
    territory: string;
    house: string;
    point: string;
    clusterName: string;
    clusterType: string;
    geoClass: string;
    routeNumber: string;
    section: string;
    retailerName: string;
    ownerName: string;
    contactNumber: string;
    channel: string;
    subChannel: string;
    superTPG: string;
    tpg: string;
    pmmInformation?: string | null;
    dccScope?: string | null;
    address?: string | null;
    status?: string | null;
    distributionPointsId?: string | null;
    distributionPoints?: { id: string; name: string; code?: string | null } | null;
}

export interface OutletEditPermissionRow {
    id: string;
    userId: string;
    grantedBy: string;
    grantedAt: string;
    revokedAt?: string | null;
    revokedBy?: string | null;
    pointId?: string | null;
    user?: { id: string; name: string; email: string; role: string } | null;
    granter?: { id: string; name: string; email: string; role: string } | null;
    point?: { id: string; name: string; code?: string | null } | null;
}

export interface MyOutletEditPermission {
    userId: string;
    role: string;
    canEdit: boolean;
    isDirectEditor: boolean;
    canGrant: boolean;
    /** null = point-seema nai (direct editor / unscoped permission) */
    pointIds: string[] | null;
    permissions: OutletEditPermissionRow[];
}

export interface GrantableUser {
    id: string;
    name: string;
    email: string;
    role: string;
    distributionPoint?: { id: string; name: string; code?: string | null } | null;
    territory?: { id: string; name: string } | null;
    distributionHouse?: { id: string; name: string } | null;
    hasOutletEditPermission: boolean;
    outletEditPermissions: {
        id: string;
        pointId?: string | null;
        grantedBy: string;
        grantedAt: string;
    }[];
}

export const outletEditService = {
    getMyPermission: () =>
        clientApi<MyOutletEditPermission>("/outlet/edit-permissions/me"),
    getOutlets: (search = "") =>
        clientApi<OutletRow[]>(
            `/outlet?limit=100${search ? `&search=${encodeURIComponent(search)}` : ""}`
        ),
    updateOutlet: (id: string, payload: Record<string, string | null>) =>
        clientApi<OutletRow>(`/outlet/${encodeURIComponent(id)}`, {
            method: "PATCH",
            body: JSON.stringify(payload),
        }),
    listPermissions: () =>
        clientApi<OutletEditPermissionRow[]>("/outlet/edit-permissions"),
    listGrantableUsers: (search = "") =>
        clientApi<GrantableUser[]>(
            `/outlet/edit-permissions/users${search ? `?search=${encodeURIComponent(search)}` : ""}`
        ),
    grantPermission: (userId: string, pointId?: string) =>
        clientApi<OutletEditPermissionRow>("/outlet/edit-permissions", {
            method: "POST",
            body: JSON.stringify(pointId ? { userId, pointId } : { userId }),
        }),
    revokePermission: (userId: string) =>
        clientApi(`/outlet/edit-permissions/${encodeURIComponent(userId)}`, {
            method: "DELETE",
        }),
};
