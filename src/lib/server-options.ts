import { optionsFrom, rowsFrom } from "@/lib/format";
import { hierarchyService } from "@/services/hierarchy.service";
import { masterDataService } from "@/services/master-data.service";
import type { ApiRow, SelectOption } from "@/interface/api.interface";

/** Server page থেকে form/filter-এর select option আনার helper। */
export async function pointOptions(): Promise<SelectOption[]> {
    const res = await hierarchyService.getDistributionPoints();
    return optionsFrom(rowsFrom(res.data), ["name", "code"]);
}

export async function pointRows(): Promise<ApiRow[]> {
    const res = await hierarchyService.getDistributionPoints();
    return rowsFrom(res.data);
}

export async function regionOptions(): Promise<SelectOption[]> {
    const res = await hierarchyService.getRegions();
    return optionsFrom(rowsFrom(res.data), ["name", "code"]);
}

export async function areaOptions(): Promise<SelectOption[]> {
    const res = await hierarchyService.getAreas();
    return optionsFrom(rowsFrom(res.data), ["name", "code"]);
}

export async function territoryOptions(): Promise<SelectOption[]> {
    const res = await hierarchyService.getTerritories();
    return optionsFrom(rowsFrom(res.data), ["name", "code"]);
}

export async function segmentOptions(): Promise<SelectOption[]> {
    const res = await masterDataService.getSegments();
    return optionsFrom(rowsFrom(res.data), ["name", "code"]);
}

export async function familyOptions(): Promise<SelectOption[]> {
    const res = await masterDataService.getFamilies();
    return optionsFrom(rowsFrom(res.data), ["name", "code"]);
}

export async function brandOptions(): Promise<SelectOption[]> {
    const res = await masterDataService.getBrands();
    return optionsFrom(rowsFrom(res.data), ["name", "code"]);
}

export async function brandRows(): Promise<ApiRow[]> {
    const res = await masterDataService.getBrands();
    return rowsFrom(res.data);
}

export async function sttSkuRows(): Promise<ApiRow[]> {
    const res = await masterDataService.getSttSkus();
    return rowsFrom(res.data);
}

export async function sttSkuOptions(): Promise<SelectOption[]> {
    return optionsFrom(await sttSkuRows(), ["name", "code"]);
}

export async function shipmentSkuRows(): Promise<ApiRow[]> {
    const res = await masterDataService.getShipmentSkus();
    return rowsFrom(res.data);
}

export async function shipmentSkuOptions(): Promise<SelectOption[]> {
    return optionsFrom(await shipmentSkuRows(), ["name", "code"]);
}

export async function businessDateOptions(): Promise<SelectOption[]> {
    const res = await masterDataService.getBusinessDates();
    return optionsFrom(rowsFrom(res.data), ["date", "name"]);
}
