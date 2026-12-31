import { ServiceRepositoryInterface } from '../../repositories/service.repository.interface';

class ReleaseServiceUseCase {
  constructor(private serviceRepository: ServiceRepositoryInterface) {}

  async execute(id: string) {
    await this.serviceRepository.releaseServiceById(id);
  }
}

export { ReleaseServiceUseCase };
