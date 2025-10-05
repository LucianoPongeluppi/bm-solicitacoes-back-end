import { IRequestRepository } from '@/domain/repositories/IRequestRepository';
import { ISiteRepository } from '@/domain/repositories/ISiteRepository';
import { ICategoryRepository } from '@/domain/repositories/ICategoryRepository';
import { IPlantationRepository } from '@/domain/repositories/IPlantationRepository';
import {
  SystemOverviewDTO,
  DashboardFiltersDTO,
  RequestStatsDTO,
  SiteStatsDTO,
  PlantationStatsDTO
} from '@/application/dtos/DashboardDTO';
import { RequestStatus } from '@/domain/enums/RequestStatus';

export class GetSystemOverview {
  constructor(
    private requestRepository: IRequestRepository,
    private siteRepository: ISiteRepository,
    private categoryRepository: ICategoryRepository,
    private plantationRepository: IPlantationRepository
  ) {}

  async execute(filters?: DashboardFiltersDTO): Promise<SystemOverviewDTO> {
    const [requestStats, siteStats, plantationStats] = await Promise.all([
      this.getRequestStats(filters),
      this.getSiteStats(filters),
      this.getPlantationStats(filters)
    ]);

    return {
      requestStats,
      siteStats,
      plantationStats,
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
    const statsParams = {
      startDate: filters?.startDate,
      endDate: filters?.endDate,
      cropTypeIds: filters?.cropTypeIds
    };

    const [allSites, totalWorkers, totalSiteArea] = await Promise.all([
      this.siteRepository.findAll({
        startDate: filters?.startDate,
        endDate: filters?.endDate
      }),
      this.siteRepository.getTotalWorkers(statsParams),
      this.siteRepository.getTotalSiteArea(statsParams)
    ]);

    return {
      totalSites: allSites.length,
      totalWorkers,
      totalSiteArea
    };
  }

  private async getPlantationStats(filters?: DashboardFiltersDTO): Promise<PlantationStatsDTO> {
    const statsParams = {
      startDate: filters?.startDate,
      endDate: filters?.endDate,
      cropTypeIds: filters?.cropTypeIds
    };

    const [totalPlantedArea, plantationsByCropType, areaByCropType] = await Promise.all([
      this.plantationRepository.getTotalPlantedArea(statsParams),
      this.plantationRepository.getPlantationsByCropType(statsParams),
      this.plantationRepository.getAreaByCropType(statsParams)
    ]);

    return {
      totalPlantedArea,
      plantationsByCropType,
      areaByCropType
    };
  }
}
