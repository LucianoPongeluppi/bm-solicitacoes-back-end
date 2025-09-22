export interface DashboardFiltersDTO {
  startDate?: Date;
  endDate?: Date;
}

export interface RequestStatsDTO {
  totalRequests: number;
  openRequests: number;
  finishedRequests: number;
  canceledRequests: number;
  requestsByCategory: Array<{
    categoryName: string;
    count: number;
    color: string;
  }>;
}

export interface SiteStatsDTO {
  totalSites: number;
}

export interface SystemOverviewDTO {
  requestStats: RequestStatsDTO;
  siteStats: SiteStatsDTO;
  lastUpdated: Date;
}
