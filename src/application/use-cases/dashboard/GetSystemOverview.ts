import { IRequestRepository } from '@/domain/repositories/IRequestRepository';
import { ISiteRepository } from '@/domain/repositories/ISiteRepository';
import { ICategoryRepository } from '@/domain/repositories/ICategoryRepository';
import {
  SystemOverviewDTO,
  DashboardFiltersDTO,
  RequestStatsDTO,
  SiteStatsDTO
} from '@/application/dtos/DashboardDTO';
import { RequestStatus } from '@/domain/enums/RequestStatus';

export class GetSystemOverview {
  constructor(
    private requestRepository: IRequestRepository,
    private siteRepository: ISiteRepository,
    private categoryRepository: ICategoryRepository
  ) {}

  async execute(filters?: DashboardFiltersDTO): Promise<SystemOverviewDTO> {
    const [requestStats, siteStats] = await Promise.all([
      this.getRequestStats(filters),
      this.getSiteStats(filters)
    ]);

    return {
      requestStats,
      siteStats,
      lastUpdated: new Date()
    };
  }

  private async getRequestStats(filters?: DashboardFiltersDTO): Promise<RequestStatsDTO> {
    const [allRequests, categories] = await Promise.all([
      this.requestRepository.findAll({
        startDate: filters?.startDate,
        endDate: filters?.endDate
      }),
      this.categoryRepository.findAll()
    ]);

    const openRequests = allRequests.filter(r => r.status === RequestStatus.OPEN).length;
    const finishedRequests = allRequests.filter(r => r.status === RequestStatus.FINISHED).length;
    const canceledRequests = allRequests.filter(r => r.status === RequestStatus.CANCELED).length;

    const requestsByCategory = categories.map(category => {
      const count = allRequests.filter(r => r.category.id === category.id).length;

      return {
        categoryName: category.name,
        count,
        color: category.color
      };
    });

    return {
      totalRequests: allRequests.length,
      openRequests,
      finishedRequests,
      canceledRequests,
      requestsByCategory
    };
  }

  private async getSiteStats(filters?: DashboardFiltersDTO): Promise<SiteStatsDTO> {
    const allSites = await this.siteRepository.findAll({
      startDate: filters?.startDate,
      endDate: filters?.endDate
    });

    return {
      totalSites: allSites.length
    };
  }
}
