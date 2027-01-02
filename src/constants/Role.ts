export const Roles = {
    superAdmin: "SUPER_ADMIN",
    admin: "ADMIN",
    user: "USER",
    headOfTrade: "HEAD_OF_TRADE",
    financeController: "FINANCE_CONTROLLER",
    accountsOfficer: "ACCOUNTS_OFFICER",
    regionalManager: "REGIONAL_MANAGER",
    areaManager: "AREA_MANAGER",
    territoryOfficer: "TERRITORY_OFFICER",
    businessManager: "BUSINESS_MANAGER",
    computerOperator: "COMPUTER_OPERATOR",
    regionalReportingOfficer: "REGIONAL_REPORTING_OFFICER",
    fgSupervisor: "FG_SUPERVISOR",
} as const;

export type RoleType = keyof typeof Roles;

/** Shipment unlock privilege শুধু SUPER_ADMIN / ADMIN (CX Admin)। */
export function canUnlockShipment(role?: string | null): boolean {
    return role === Roles.superAdmin || role === Roles.admin;
}

/** User access review approve/reject শুধু SUPER_ADMIN / ADMIN / HEAD_OF_TRADE। */
export function canReviewUserAccess(role?: string | null): boolean {
    return (
        role === Roles.superAdmin ||
        role === Roles.admin ||
        role === Roles.headOfTrade ||
        role === Roles.businessManager
    );
}

/** BM = BUSINESS_MANAGER + SUPER_ADMIN / ADMIN — final submit approve/reject শুধু তাদের। */
export function isBmRole(role?: string | null): boolean {
    return (
        role === Roles.businessManager ||
        role === Roles.superAdmin ||
        role === Roles.admin
    );
}

/** Retailer/Outlet Excel upload শুধু BM / CX Admin (ADMIN) / Super Admin। */
export function canUploadRetailer(role?: string | null): boolean {
    return isBmRole(role);
}
