export interface DashboardFiltersDTO {
  startDate?: Date;
  endDate?: Date;
  cropTypeIds?: string[];
  categoryId?: string;
}

export interface RequestStatsDTO {
  totalRequests: number;
  openRequests: number;
  finishedRequests: number;
  canceledRequests: number;
  requestsByCategory: Array<{
    categoryName: string;
    count: number;
  }>;
}

export interface SiteStatsDTO {
  totalSites: number;
  totalWorkers: number;
  totalSiteArea: number;
}

export interface PlantationStatsDTO {
  totalPlantedArea: number;
  plantationsByCropType: Array<{
    cropTypeName: string;
    count: number;
  }>;
  areaByCropType: Array<{
    cropTypeName: string;
    area: number;
  }>;
}

export interface SystemOverviewDTO {
  requestStats: RequestStatsDTO;
  siteStats: SiteStatsDTO;
  plantationStats: PlantationStatsDTO;
  lastUpdated: Date;
}
