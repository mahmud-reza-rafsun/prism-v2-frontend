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
} as const;

export type RoleType = keyof typeof Roles;
