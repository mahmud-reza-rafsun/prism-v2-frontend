"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import type { SelectOption } from "@/interface/api.interface";
import {
    outletEditService,
    type GrantableUser,
    type MyOutletEditPermission,
    type OutletEditPermissionRow,
    type OutletRow,
} from "@/services/outlet-edit.service";

// Outlet Edit + Privilege panel — retailer list-er sathe thake.
// BM/CX/Super Admin sorasori edit parbe; onno user shudhu BM permission
// grant korle. Permission na thakle Edit button disabled (backend-eo 403).
// BM/CX/Super ekhan thekei user list theke permission grant/revoke parbe.

const EDIT_FIELDS: { name: keyof OutletRow; label: string; required?: boolean }[] = [
    { name: "retailerName", label: "Outlet Name", required: true },
    { name: "ownerName", label: "Owner Name", required: true },
    { name: "contactNumber", label: "Mobile", required: true },
    { name: "routeNumber", label: "Route", required: true },
    { name: "section", label: "Section", required: true },
    { name: "clusterName", label: "Cluster", required: true },
    { name: "clusterType", label: "Cluster Type", required: true },
    { name: "channel", label: "Channel", required: true },
    { name: "subChannel", label: "Sub Channel", required: true },
    { name: "geoClass", label: "Geo Class", required: true },
    { name: "region", label: "Region", required: true },
    { name: "area", label: "Area", required: true },
    { name: "territory", label: "Territory", required: true },
    { name: "house", label: "House", required: true },
    { name: "point", label: "Point Name", required: true },
    { name: "partnerCode", label: "Partner Code" },
    { name: "superTPG", label: "Super TPG", required: true },
    { name: "tpg", label: "TPG", required: true },
    { name: "pmmInformation", label: "PMM Information" },
    { name: "dccScope", label: "DCC Scope" },
];

const inputClass =
    "h-10 w-full rounded-md border border-border bg-background px-3 text-sm";

const formatDateTime = (value?: string | null) =>
    value ? new Date(value).toLocaleString("en-GB") : "—";

export function OutletEditPanel({ points = [] }: { points?: SelectOption[] }) {
    const router = useRouter();
    const [me, setMe] = useState<MyOutletEditPermission | null>(null);
    const [outlets, setOutlets] = useState<OutletRow[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState<OutletRow | null>(null);
    const [form, setForm] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);

    const [users, setUsers] = useState<GrantableUser[]>([]);
    const [userSearch, setUserSearch] = useState("");
    const [grantPointId, setGrantPointId] = useState("");
    const [history, setHistory] = useState<OutletEditPermissionRow[]>([]);
    const [busyUserId, setBusyUserId] = useState<string | null>(null);

    const loadOutlets = useCallback(async (term: string) => {
        const res = await outletEditService.getOutlets(term);
        if (res.error) return toast.error(res.error);
        setOutlets(Array.isArray(res.data) ? res.data : []);
    }, []);

    const loadGrantData = useCallback(async (term: string) => {
        const [usersRes, historyRes] = await Promise.all([
            outletEditService.listGrantableUsers(term),
            outletEditService.listPermissions(),
        ]);
        if (usersRes.error) toast.error(usersRes.error);
        else setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
        if (!historyRes.error)
            setHistory(Array.isArray(historyRes.data) ? historyRes.data : []);
    }, []);

    useEffect(() => {
        (async () => {
            const res = await outletEditService.getMyPermission();
            if (res.error) toast.error(res.error);
            setMe(res.data);
            await loadOutlets("");
            if (res.data?.canGrant) await loadGrantData("");
            setLoading(false);
        })();
    }, [loadOutlets, loadGrantData]);

    const canEditOutlet = (outlet: OutletRow) => {
        if (!me?.canEdit) return false;
        if (me.pointIds === null) return true;
        return Boolean(
            outlet.distributionPointsId &&
                me.pointIds.includes(outlet.distributionPointsId)
        );
    };

    const startEdit = (outlet: OutletRow) => {
        setEditing(outlet);
        const values: Record<string, string> = {};
        for (const field of EDIT_FIELDS)
            values[field.name] = String(outlet[field.name] ?? "");
        values.address = outlet.address ?? "";
        values.status = outlet.status || "ACTIVE";
        values.distributionPointsId = outlet.distributionPointsId ?? "";
        setForm(values);
    };

    const saveEdit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editing) return;
        setSaving(true);
        const payload: Record<string, string | null> = { ...form };
        // Optional field khali dile clear hobe
        for (const name of ["partnerCode", "pmmInformation", "dccScope", "address"])
            if (payload[name] === "") payload[name] = null;
        if (!payload.distributionPointsId) delete payload.distributionPointsId;
        const res = await outletEditService.updateOutlet(editing.id, payload);
        setSaving(false);
        if (res.error) return toast.error(res.error);
        toast.success(`${editing.retailerName} update hoyeche`);
        setEditing(null);
        await loadOutlets(search);
        router.refresh();
    };

    const grant = async (user: GrantableUser) => {
        setBusyUserId(user.id);
        const res = await outletEditService.grantPermission(
            user.id,
            grantPointId || undefined
        );
        setBusyUserId(null);
        if (res.error) return toast.error(res.error);
        toast.success(`${user.name}-ke outlet edit permission deowa hoyeche`);
        await loadGrantData(userSearch);
    };

    const revoke = async (user: GrantableUser) => {
        if (!window.confirm(`${user.name}-er outlet edit permission revoke korben?`))
            return;
        setBusyUserId(user.id);
        const res = await outletEditService.revokePermission(user.id);
        setBusyUserId(null);
        if (res.error) return toast.error(res.error);
        toast.success(`${user.name}-er permission revoke hoyeche`);
        await loadGrantData(userSearch);
    };

    const permissionText = !me
        ? "Permission check hocche..."
        : me.isDirectEditor
          ? "Apni BM/CX/Super Admin — sorasori outlet edit korte parben, onnoke permission-o dite parben."
          : me.canEdit
            ? me.pointIds === null
                ? "Apnar outlet edit permission ache (nijer scope-er outlet)."
                : "Apnar point-scoped outlet edit permission ache."
            : "Apnar outlet edit permission nai — BM permission dile edit korte parben.";

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Outlet Edit</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{permissionText}</p>
                    <div className="flex flex-wrap items-end gap-3">
                        <label className="flex flex-col gap-1 text-sm">
                            Search Outlet
                            <input
                                className={inputClass}
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Outlet name / owner / code / mobile"
                            />
                        </label>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => loadOutlets(search)}
                        >
                            Search
                        </Button>
                        <span className="text-xs text-muted-foreground">
                            {outlets.length} outlet
                            {outlets.length >= 100 ? " (prothom 100, search diye koman)" : ""}
                        </span>
                    </div>

                    <div className="rounded-xl border border-border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Outlet</TableHead>
                                    <TableHead>Owner</TableHead>
                                    <TableHead>Mobile</TableHead>
                                    <TableHead>Route</TableHead>
                                    <TableHead>Section</TableHead>
                                    <TableHead>Cluster</TableHead>
                                    <TableHead>Point</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {outlets.map((outlet) => (
                                    <TableRow key={outlet.id}>
                                        <TableCell>
                                            {outlet.retailerName}
                                            <span className="block text-xs text-muted-foreground">
                                                {outlet.prismID}
                                            </span>
                                        </TableCell>
                                        <TableCell>{outlet.ownerName}</TableCell>
                                        <TableCell>{outlet.contactNumber}</TableCell>
                                        <TableCell>{outlet.routeNumber}</TableCell>
                                        <TableCell>{outlet.section}</TableCell>
                                        <TableCell>{outlet.clusterName}</TableCell>
                                        <TableCell>
                                            {outlet.distributionPoints?.name || outlet.point}
                                        </TableCell>
                                        <TableCell>{outlet.status || "ACTIVE"}</TableCell>
                                        <TableCell>
                                            <Button
                                                size="sm"
                                                disabled={!canEditOutlet(outlet)}
                                                title={
                                                    canEditOutlet(outlet)
                                                        ? "Outlet edit korun"
                                                        : "Outlet edit permission nai — BM permission lagbe"
                                                }
                                                onClick={() => startEdit(outlet)}
                                            >
                                                Edit
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {outlets.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={9} className="text-center">
                                            {loading ? "Loading..." : "Kono outlet nai."}
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {editing && (
                        <form onSubmit={saveEdit} className="space-y-4 rounded-xl border border-border p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="font-semibold">
                                    Edit Outlet — {editing.retailerName} ({editing.prismID})
                                </h3>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setEditing(null)}
                                >
                                    Cancel
                                </Button>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {EDIT_FIELDS.map((field) => (
                                    <label key={field.name} className="flex flex-col gap-1 text-sm">
                                        {field.label}
                                        {field.required ? " *" : ""}
                                        <input
                                            className={inputClass}
                                            required={field.required}
                                            value={form[field.name] ?? ""}
                                            onChange={(e) =>
                                                setForm((prev) => ({
                                                    ...prev,
                                                    [field.name]: e.target.value,
                                                }))
                                            }
                                        />
                                    </label>
                                ))}
                                <label className="flex flex-col gap-1 text-sm">
                                    Status
                                    <select
                                        className={inputClass}
                                        value={form.status ?? "ACTIVE"}
                                        onChange={(e) =>
                                            setForm((prev) => ({ ...prev, status: e.target.value }))
                                        }
                                    >
                                        <option value="ACTIVE">ACTIVE</option>
                                        <option value="INACTIVE">INACTIVE</option>
                                    </select>
                                </label>
                                {points.length > 0 && (
                                    <label className="flex flex-col gap-1 text-sm">
                                        Distribution Point
                                        <select
                                            className={inputClass}
                                            value={form.distributionPointsId ?? ""}
                                            onChange={(e) =>
                                                setForm((prev) => ({
                                                    ...prev,
                                                    distributionPointsId: e.target.value,
                                                }))
                                            }
                                        >
                                            <option value="">Select point</option>
                                            {points.map((p) => (
                                                <option key={p.value} value={p.value}>
                                                    {p.label}
                                                </option>
                                            ))}
                                        </select>
                                    </label>
                                )}
                                <label className="flex flex-col gap-1 text-sm sm:col-span-2 lg:col-span-3">
                                    Address
                                    <textarea
                                        className="min-h-20 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                                        value={form.address ?? ""}
                                        onChange={(e) =>
                                            setForm((prev) => ({ ...prev, address: e.target.value }))
                                        }
                                    />
                                </label>
                            </div>
                            <Button type="submit" disabled={saving}>
                                {saving ? "Saving..." : "Save Outlet"}
                            </Button>
                        </form>
                    )}
                </CardContent>
            </Card>

            {me?.canGrant && (
                <Card>
                    <CardHeader>
                        <CardTitle>Outlet Edit Permission (BM)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            User-ke permission grant korlei se outlet edit korte parbe,
                            revoke korle parbe na. Scope point select korle shudhu oi
                            point-er outlet, na korle user-er nijer scope-er outlet.
                        </p>
                        <div className="flex flex-wrap items-end gap-3">
                            <label className="flex flex-col gap-1 text-sm">
                                Search User
                                <input
                                    className={inputClass}
                                    value={userSearch}
                                    onChange={(e) => setUserSearch(e.target.value)}
                                    placeholder="Name / email"
                                />
                            </label>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => loadGrantData(userSearch)}
                            >
                                Search
                            </Button>
                            <label className="flex flex-col gap-1 text-sm">
                                Permission Scope
                                <select
                                    className={inputClass}
                                    value={grantPointId}
                                    onChange={(e) => setGrantPointId(e.target.value)}
                                >
                                    <option value="">Nijer scope-er sob outlet</option>
                                    {points.map((p) => (
                                        <option key={p.value} value={p.value}>
                                            Shudhu: {p.label}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </div>

                        <div className="rounded-xl border border-border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>User</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Point / Territory / House</TableHead>
                                        <TableHead>Permission</TableHead>
                                        <TableHead>Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {users.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell>
                                                {user.name}
                                                <span className="block text-xs text-muted-foreground">
                                                    {user.email}
                                                </span>
                                            </TableCell>
                                            <TableCell>{user.role}</TableCell>
                                            <TableCell>
                                                {user.distributionPoint?.name ||
                                                    user.territory?.name ||
                                                    user.distributionHouse?.name ||
                                                    "—"}
                                            </TableCell>
                                            <TableCell>
                                                {user.hasOutletEditPermission ? (
                                                    <span className="font-semibold text-green-600">
                                                        Active
                                                        {user.outletEditPermissions.some((p) => !p.pointId)
                                                            ? " (nijer scope)"
                                                            : " (point-scoped)"}
                                                    </span>
                                                ) : (
                                                    <span className="text-muted-foreground">Nai</span>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex gap-2">
                                                    <Button
                                                        size="sm"
                                                        disabled={busyUserId === user.id}
                                                        onClick={() => grant(user)}
                                                    >
                                                        Grant
                                                    </Button>
                                                    {user.hasOutletEditPermission && (
                                                        <Button
                                                            size="sm"
                                                            variant="destructive"
                                                            disabled={busyUserId === user.id}
                                                            onClick={() => revoke(user)}
                                                        >
                                                            Revoke
                                                        </Button>
                                                    )}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                    {users.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={5} className="text-center">
                                                Kono user nai — scope-e user na thakle list khali thakbe.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>

                        {history.length > 0 && (
                            <div className="space-y-2">
                                <h3 className="font-semibold">Permission History</h3>
                                <div className="rounded-xl border border-border">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>User</TableHead>
                                                <TableHead>Granted By</TableHead>
                                                <TableHead>Granted At</TableHead>
                                                <TableHead>Scope</TableHead>
                                                <TableHead>Status</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {history.slice(0, 20).map((row) => (
                                                <TableRow key={row.id}>
                                                    <TableCell>
                                                        {row.user?.name || row.userId}
                                                        {row.user?.role ? ` (${row.user.role})` : ""}
                                                    </TableCell>
                                                    <TableCell>
                                                        {row.granter?.name || row.grantedBy}
                                                    </TableCell>
                                                    <TableCell>{formatDateTime(row.grantedAt)}</TableCell>
                                                    <TableCell>
                                                        {row.point?.name || "Nijer scope"}
                                                    </TableCell>
                                                    <TableCell>
                                                        {row.revokedAt
                                                            ? `Revoked ${formatDateTime(row.revokedAt)}`
                                                            : "Active"}
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
