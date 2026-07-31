import { ReactNode } from "react";

export interface NavSubItem {
    title: string;
    url: string;
    icon?: ReactNode;
}

export interface NavMainItem {
    title: string;
    url?: string;
    icon: ReactNode;
    isActive?: boolean;
    items?: NavSubItem[];
}
