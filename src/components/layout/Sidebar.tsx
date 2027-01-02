"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    ChevronRight,
    LayoutDashboard,
    Store,
    Boxes,
    ClipboardCheck,
    FileSpreadsheet,
    Truck,
    TrendingUp,
    Keyboard,
    Receipt,
    Plus,
    ArrowRightLeft,
    CheckSquare,
    Share2,
    BarChart3,
    ListPlus,
    Building2,
    PieChart,
    Target,
    CheckCircle2,
    FileText,
    LineChart,
    Eye,
    Wallet,
    Landmark,
    CreditCard,
    History,
    Map,
    Users,
    MapPin,
    CalendarCheck,
    Navigation,
    FileSearch,
    Lock,
    Download,
    ShoppingCart,
    BookOpen,
    LogOut,
} from "lucide-react";

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarRail,
} from "@/components/ui/sidebar";
import { Roles } from "@/constants/Role";
import { LogoutAction } from "@/components/modules/authentication/Actions/LogoutAction";

interface NavSubItem {
    title: string;
    url: string;
    icon?: React.ReactNode;
    allowedRoles?: string[];
}

interface NavItem {
    title: string;
    url: string;
    icon: React.ReactNode;
    allowedRoles?: string[];
    items?: NavSubItem[];
}

// Role sets — BM menu matches the live Prism portal exactly;
// TO / AM / RM get scope-based menus (territory / area / region).
const SA = Roles.superAdmin, AD = Roles.admin, BM = Roles.businessManager;
const HOT = Roles.headOfTrade, RM = Roles.regionalManager, AM = Roles.areaManager;
const TO = Roles.territoryOfficer, CO = Roles.computerOperator, FG = Roles.fgSupervisor;
const RRO = Roles.regionalReportingOfficer, FC = Roles.financeController, AO = Roles.accountsOfficer;
// Extra reports/QC pages that are NOT in the live BM portal — BM never sees them.
const EXTRA_REPORT_ROLES = [SA, AD, HOT, RM, AM, RRO, TO, CO, FG];
const EXTRA_QC_ROLES = [SA, AD, FG, CO];

const navData: NavItem[] = [
    // --- GENERAL DASHBOARD ---
    {
        title: "Dashboard",
        url: "/dashboard",
        icon: <LayoutDashboard className="size-4" />,
    },

    // --- EXECUTIVE / HEAD OF TRADE ROLES ---
    {
        title: "Executive Overview",
        url: "/executive",
        icon: <Building2 className="size-4" />,
        allowedRoles: [Roles.superAdmin, Roles.admin, Roles.headOfTrade],
        items: [
            { title: "Company Overview", url: "/executive/overview" },
            { title: "Nationwide Sales", url: "/executive/nationwide-sales" },
            { title: "Strategic Planning", url: "/executive/strategic-planning" },
            { title: "Executive KPI Dashboard", url: "/executive/kpi" },
            { title: "Executive Approvals", url: "/executive/approvals" },
            { title: "Market Insights", url: "/executive/market-insights" },
        ],
    },

    // --- FINANCE CONTROLLER ROLES ---
    {
        title: "Financial Management",
        url: "/finance",
        icon: <Wallet className="size-4" />,
        allowedRoles: [Roles.superAdmin, Roles.admin, Roles.financeController],
        items: [
            { title: "Finance Dashboard", url: "/finance/dashboard" },
            { title: "Budget Management", url: "/finance/budget" },
            { title: "Expense Approvals", url: "/finance/expenses" },
            { title: "Payment Requests", url: "/finance/payments" },
            { title: "Revenue & Cashflow", url: "/finance/revenue" },
            { title: "Profit & Loss (P&L)", url: "/finance/pnl" },
            { title: "Audit & Tax Management", url: "/finance/audit-tax" },
        ],
    },

    // --- ACCOUNTS OFFICER ROLES ---
    {
        title: "Accounting & Ledger",
        url: "/accounts",
        icon: <Landmark className="size-4" />,
        allowedRoles: [Roles.superAdmin, Roles.admin, Roles.accountsOfficer],
        items: [
            { title: "Invoices & Vouchers", url: "/accounts/invoices" },
            { title: "Journal Entries", url: "/accounts/journals" },
            { title: "General Ledger", url: "/accounts/ledger" },
            { title: "Customer & Supplier Payments", url: "/accounts/payments" },
            { title: "Bank Reconciliation", url: "/accounts/reconciliation" },
            { title: "Transaction History", url: "/accounts/history" },
        ],
    },

    // --- REGIONAL MANAGER ROLES ---
    {
        title: "Regional Management",
        url: "/regional",
        icon: <Map className="size-4" />,
        allowedRoles: [
            Roles.superAdmin,
            Roles.admin,
            Roles.regionalManager,
            Roles.regionalReportingOfficer,
        ],
        items: [
            { title: "Regional Dashboard", url: "/regional/dashboard" },
            { title: "Area Overview", url: "/regional/areas" },
            { title: "Regional Sales & Stock", url: "/regional/sales-stock" },
            { title: "Team Performance", url: "/regional/team-performance" },
            { title: "Regional Approvals & Leave", url: "/regional/approvals" },
            { title: "Regional Analytics", url: "/regional/analytics" },
        ],
    },

    // --- AREA MANAGER ROLES ---
    {
        title: "Area Management",
        url: "/area",
        icon: <Users className="size-4" />,
        allowedRoles: [Roles.superAdmin, Roles.admin, Roles.areaManager],
        items: [
            { title: "Area Dashboard", url: "/area/dashboard" },
            { title: "Territory Overview", url: "/area/territories" },
            { title: "TO Performance", url: "/area/to-performance" },
            { title: "Outlet Visits & Stock", url: "/area/visits-stock" },
            { title: "Route Planning", url: "/area/route-planning" },
            { title: "Area Reports", url: "/area/reports" },
        ],
    },

    // --- TERRITORY OFFICER ROLES ---
    {
        title: "Territory Operations",
        url: "/territory",
        icon: <Navigation className="size-4" />,
        allowedRoles: [Roles.superAdmin, Roles.admin, Roles.territoryOfficer],
        items: [
            { title: "Territory Dashboard", url: "/territory/dashboard" },
            { title: "Assigned Outlets", url: "/territory/outlets" },
            { title: "Daily Visit Plans", url: "/territory/visits" },
            { title: "Order Entry & Collections", url: "/territory/orders" },
            { title: "Stock Requests", url: "/territory/stock-requests" },
            { title: "Attendance & Expenses", url: "/territory/attendance-expenses" },
        ],
    },

    // --- RETAILER MANAGEMENT ---
    {
        title: "Retailer Management",
        url: "/retailer",
        icon: <Store className="size-4" />,
        allowedRoles: [
            Roles.superAdmin,
            Roles.admin,
            Roles.businessManager,
            Roles.regionalManager,
            Roles.areaManager,
            Roles.territoryOfficer,
        ],
        items: [
            {
                title: "Retailer View",
                url: "/retailer/view",
                icon: <Store className="size-3.5" />,
            },
            {
                title: "Retailer Download",
                url: "/retailer/download",
                icon: <Download className="size-3.5" />,
            },
        ],
    },

    // --- STOCK MANAGEMENT ---
    {
        title: "Stock Management",
        url: "/stock",
        icon: <Boxes className="size-4" />,
        allowedRoles: [SA, AD, BM, CO, HOT, FG, RM, AM, TO],
        items: [
            {
                title: "New Shipment",
                allowedRoles: [SA, AD, BM, CO, HOT, FG],
                url: "/stock/new-shipment",
                icon: <Plus className="size-3.5" />,
            },
            {
                title: "Add New IGT",
                allowedRoles: [SA, AD, BM, CO, HOT, FG],
                url: "/stock/add-igt",
                icon: <ArrowRightLeft className="size-3.5" />,
            },
            {
                title: "IGT Accept/Reject",
                allowedRoles: [SA, AD, BM, CO, HOT, FG],
                url: "/stock/igt-action",
                icon: <CheckSquare className="size-3.5" />,
            },
            {
                title: "Own Point Distribution",
                allowedRoles: [SA, AD, BM, CO, HOT, FG],
                url: "/stock/own-distribution",
                icon: <Share2 className="size-3.5" />,
            },
            {
                title: "Point to Point Distribution",
                allowedRoles: [SA, AD, BM, CO, HOT, FG],
                url: "/stock/p2p-distribution",
                icon: <Share2 className="size-3.5" />,
            },
            {
                title: "Stock Management Report",
                url: "/stock/report",
                icon: <BarChart3 className="size-3.5" />,
            },
            {
                title: "Point Opening Entry",
                allowedRoles: [SA, AD, BM, CO, HOT, FG],
                url: "/stock/opening-entry",
                icon: <ListPlus className="size-3.5" />,
            },
        ],
    },

    // --- QC MANAGEMENT ---
    {
        title: "QC",
        url: "/qc",
        icon: <ClipboardCheck className="size-4" />,
        allowedRoles: [SA, AD, BM, RM, AM, FG, CO, TO],
        items: [
            { title: "QC Shipment Order", allowedRoles: [SA, AD, BM, RM, AM, FG, CO], url: "/qc/shipment-order" },
            { title: "QC Data Entry", allowedRoles: [SA, AD, BM, RM, AM, FG, CO], url: "/qc/data-entry" },
            { title: "Sales & Stock QC", allowedRoles: [SA, AD, BM, RM, AM, FG, CO], url: "/qc/sales-stock" },
            { title: "QC Summary", allowedRoles: [SA, AD, BM, RM, AM, FG, CO, TO], url: "/qc/summary" },
            {
                title: "QC Report (Market & Warehouse)",
                allowedRoles: EXTRA_QC_ROLES,
                url: "/qc/market-warehouse",
                icon: <FileSpreadsheet className="size-3.5" />,
            },
            {
                title: "Route Wise QC Report",
                allowedRoles: EXTRA_QC_ROLES,
                url: "/qc/route-wise",
                icon: <FileSpreadsheet className="size-3.5" />,
            },
            {
                title: "QC Destruction Report",
                allowedRoles: EXTRA_QC_ROLES,
                url: "/qc/destruction",
                icon: <FileSpreadsheet className="size-3.5" />,
            },
            {
                title: "Warehouse QC Entry",
                allowedRoles: EXTRA_QC_ROLES,
                url: "/qc/warehouse-entry",
                icon: <FileSpreadsheet className="size-3.5" />,
            },
        ],
    },

    // --- REPORTS ---
    {
        title: "Reports",
        url: "/reports",
        icon: <FileSpreadsheet className="size-4" />,
        allowedRoles: [SA, AD, BM, HOT, RM, AM, RRO, TO, CO, FG],
        items: [
            { title: "Sales & Stock Details", url: "/reports/sales-stock-details" },
            { title: "Sales & Stock Summary", url: "/reports/sales-stock-summary" },
            { title: "Brand Wise Sales", url: "/reports/brand-wise-sales" },
            { title: "Retailer Count", url: "/reports/retailer-count" },
            { title: "Stock Movement", url: "/reports/stock-movement" },
            { title: "Sales Plan vs STT", url: "/reports/sales-plan-vs-stt" },
            { title: "Price Book", url: "/reports/price-book" },
            { title: "Sales Trend", url: "/reports/sales-trend" },
            { title: "Closing Stock", url: "/reports/closing-stock" },
            { title: "Data Entry Status", url: "/reports/data-entry-status" },
            { title: "Shipment Details", url: "/reports/shipment-details" },
            { title: "Shipment Summary", url: "/reports/shipment-summary" },
            { title: "IGT Details", url: "/reports/igt-details" },
            { title: "IGT Summary", url: "/reports/igt-summary" },
            { title: "By Outlet STT", allowedRoles: EXTRA_REPORT_ROLES, url: "/reports/by-outlet-stt" },
            { title: "By Outlet Memo", allowedRoles: EXTRA_REPORT_ROLES, url: "/reports/by-outlet-memo" },
            { title: "Report Generate", allowedRoles: EXTRA_REPORT_ROLES, url: "/reports/generate" },
            { title: "Download", url: "/reports/download" },
            { title: "SSS Report", allowedRoles: EXTRA_REPORT_ROLES, url: "/reports/sss" },
            { title: "DS RRS Report", allowedRoles: EXTRA_REPORT_ROLES, url: "/reports/ds-rrs" },
            { title: "Route Wise STT Report", allowedRoles: EXTRA_REPORT_ROLES, url: "/reports/stt" },
            { title: "Route Wise Memo Report", allowedRoles: EXTRA_REPORT_ROLES, url: "/reports/memo" },
            { title: "Query Manager Report", allowedRoles: EXTRA_REPORT_ROLES, url: "/reports/query-manager" },
            { title: "Survey Report", allowedRoles: EXTRA_REPORT_ROLES, url: "/reports/survey" },
            { title: "Audit Log", allowedRoles: [SA, AD, HOT, RM], url: "/system/audit-log" },
        ],
    },

    // --- SHIPMENT ORDERS ---
    {
        title: "Shipment Order",
        url: "/shipment",
        icon: <Truck className="size-4" />,
        allowedRoles: [SA, AD, BM, HOT, RM, AM],
        items: [
            {
                title: "Place Order",
                url: "/shipment/place-order",
                icon: <ShoppingCart className="size-3.5" />,
            },
            {
                title: "Unlock Requests",
                url: "/shipment/unlock-requests",
                icon: <Lock className="size-3.5" />,
                allowedRoles: [Roles.superAdmin, Roles.admin],
            },
        ],
    },

    // --- SALES PLAN ---
    {
        title: "Sales Plan",
        url: "/sales-plan",
        icon: <TrendingUp className="size-4" />,
        allowedRoles: [SA, AD, BM, HOT, RM, AM, TO],
        items: [
            { title: "Sales Plan Entry", url: "/sales-plan/entry" },
            { title: "Sales Plans List", allowedRoles: EXTRA_REPORT_ROLES, url: "/sales-plan/list" },
            { title: "SKU On/Off Control", allowedRoles: [SA, AD, HOT, RM, AM], url: "/sales-plan/entry" },
        ],
    },

    // --- DATA ENTRY ---
    {
        title: "Data Entry",
        url: "/data-entry",
        icon: <Keyboard className="size-4" />,
        allowedRoles: [SA, AD, BM, CO, TO, FG, AM, RM],
        items: [
            { title: "Web Entry", allowedRoles: [SA, AD, BM, CO, TO, FG], url: "/data-entry/web" },
            { title: "Final Submit", url: "/data-entry/final-submit" },
        ],
    },

    // --- BACK MARGIN ---
    {
        title: "Back Margin",
        url: "/back-margin",
        icon: <Receipt className="size-4" />,
        allowedRoles: [SA, AD, BM, FC, AO, RM],
        items: [
            { title: "Top Sheet PDF", url: "/back-margin/top-sheet" },
            { title: "Letter Upload & Download", allowedRoles: [SA, AD, BM, FC, AO], url: "/back-margin/letters" },
        ],
    },

    // --- USER ACCESS REVIEW ---
    {
        title: "User Access Review",
        url: "/user-access-review",
        icon: <Lock className="size-4" />,
        allowedRoles: [SA, AD, BM, HOT],
        items: [{ title: "Review List", url: "/user-access-review/list" }],
    },
];

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
    userRole?: string | null;
}

export function AppSidebar({ userRole, ...props }: AppSidebarProps) {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        await LogoutAction();
        router.push("/login");
        router.refresh();
    };

    // Filter routes according to the current logged-in role
    const filteredNavData = navData.filter((item) => {
        if (!item.allowedRoles) return true;
        return userRole ? item.allowedRoles.includes(userRole) : false;
    });

    return (
        <Sidebar collapsible="icon" className="border-r border-border" {...props}>
            <SidebarHeader className="h-16 border-b border-border flex items-center justify-center px-4">
                <div className="flex items-center gap-2 font-bold text-lg text-[#0F2A5F] dark:text-blue-400">
                    <div className="size-8 rounded-lg bg-[#0F2A5F] text-white flex items-center justify-center font-extrabold text-sm shadow-md">
                        P
                    </div>
                    <span className="group-data-[collapsible=icon]:hidden">PRISM</span>
                </div>
            </SidebarHeader>

            <SidebarContent className="px-2 py-4">
                <SidebarGroup>
                    <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Navigation
                    </SidebarGroupLabel>
                    <SidebarMenu>
                        {filteredNavData.map((item) => {
                            const subItems = item.items?.filter((sub) => {
                                if (!sub.allowedRoles) return true;
                                return userRole ? sub.allowedRoles.includes(userRole) : false;
                            });

                            const hasSubItems = subItems && subItems.length > 0;
                            const isChildActive = subItems?.some(
                                (sub) => pathname === sub.url
                            );
                            const isSelfActive = pathname === item.url;

                            if (!hasSubItems) {
                                return (
                                    <SidebarMenuItem key={item.title} className="w-full">
                                        <SidebarMenuButton
                                            tooltip={item.title}
                                            render={<Link href={item.url} />}
                                            className={`h-11 w-full cursor-pointer rounded-lg px-3 font-medium transition-colors duration-200 ${isSelfActive
                                                ? "bg-[#0F2A5F] text-white hover:bg-[#0C234F] dark:bg-[#0F2A5F] dark:text-white"
                                                : "text-foreground/80 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-foreground"
                                                }`}
                                        >
                                            <div className="flex min-w-0 items-center gap-2 w-full">
                                                <div
                                                    className={`p-2 rounded-md ${isSelfActive
                                                        ? "bg-white/20 text-white"
                                                        : "bg-slate-100 dark:bg-slate-800/80 text-[#0F2A5F] dark:text-blue-400"
                                                        }`}
                                                >
                                                    {item.icon}
                                                </div>
                                                <span className="truncate whitespace-nowrap">{item.title}</span>
                                            </div>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            }

                            return (
                                <Collapsible
                                    key={item.title}
                                    defaultOpen={isChildActive}
                                    className="group/collapsible w-full"
                                >
                                    <SidebarMenuItem className="w-full">
                                        <CollapsibleTrigger className="block w-full cursor-pointer">
                                            <div
                                                className={`h-11 rounded-lg px-3 font-medium transition-colors duration-200 w-full flex items-center justify-between ${isChildActive
                                                    ? "bg-[#0F2A5F]/10 text-[#0F2A5F] dark:bg-[#0F2A5F]/30 dark:text-blue-300 font-semibold"
                                                    : "text-foreground/80 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-foreground"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-2">
                                                    <div
                                                        className={`p-2 rounded-md ${isChildActive
                                                            ? "bg-[#0F2A5F] text-white dark:bg-blue-600"
                                                            : "bg-slate-100 dark:bg-slate-800/80 text-[#0F2A5F] dark:text-blue-400"
                                                            }`}
                                                    >
                                                        {item.icon}
                                                    </div>
                                                    <span className="truncate whitespace-nowrap">{item.title}</span>
                                                </div>
                                                <ChevronRight className="size-4 shrink-0 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                                            </div>
                                        </CollapsibleTrigger>
                                        <CollapsibleContent className="h-[var(--collapsible-panel-height)] overflow-hidden transition-[height] duration-300 ease-in-out data-[ending-style]:h-0 data-[starting-style]:h-0">
                                            <SidebarMenuSub className="ml-4 border-l-2 border-[#0F2A5F]/20 dark:border-blue-500/20 pl-2 space-y-1 my-1">
                                                {subItems?.map((subItem) => {
                                                    const isSubActive = pathname === subItem.url;
                                                    return (
                                                        <SidebarMenuSubItem key={subItem.title} className="w-full">
                                                            <SidebarMenuSubButton
                                                                render={<Link href={subItem.url} />}
                                                                className={`h-9 w-full cursor-pointer rounded-md px-2.5 text-xs font-medium transition-colors ${isSubActive
                                                                    ? "bg-[#0F2A5F] text-white font-semibold dark:bg-blue-600 shadow-sm"
                                                                    : "text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-foreground"
                                                                    }`}
                                                            >
                                                                <div className="flex min-w-0 items-center gap-2 w-full">
                                                                    {subItem.icon && (
                                                                        <span
                                                                            className={`p-1 rounded ${isSubActive
                                                                                ? "text-white"
                                                                                : "text-[#0F2A5F] dark:text-blue-400"
                                                                                }`}
                                                                        >
                                                                            {subItem.icon}
                                                                        </span>
                                                                    )}
                                                                    <span className="truncate whitespace-nowrap">{subItem.title}</span>
                                                                </div>
                                                            </SidebarMenuSubButton>
                                                        </SidebarMenuSubItem>
                                                    );
                                                })}
                                            </SidebarMenuSub>
                                        </CollapsibleContent>
                                    </SidebarMenuItem>
                                </Collapsible>
                            );
                        })}
                        <SidebarMenuItem className="w-full">
                            <SidebarMenuButton
                                tooltip="Logout"
                                onClick={handleLogout}
                                className="h-11 w-full cursor-pointer rounded-lg px-3 font-medium bg-destructive/10 text-destructive transition-all duration-200 hover:bg-destructive/20 hover:text-destructive focus-visible:border-destructive/40 focus-visible:ring-destructive/20"
                            >
                                <div className="flex min-w-0 items-center gap-2 w-full">
                                    <div className="p-2 rounded-md bg-destructive/10 text-destructive">
                                        <LogOut className="size-4" />
                                    </div>
                                    <span className="truncate whitespace-nowrap">Logout</span>
                                </div>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarRail />
        </Sidebar>
    );
}
