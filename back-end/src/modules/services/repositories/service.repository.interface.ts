import { CreateServiceDTO, ServiceResponseDTO, UpdateServiceDTO } from '../dtos/service.dto';

export interface ServiceRepositoryInterface {
    create(data: CreateServiceDTO): Promise<ServiceResponseDTO>;
    update(id: string, data: UpdateServiceDTO): Promise<void>;
    getAll(): Promise<ServiceResponseDTO[]>;
    deleteService(id: string): Promise<void>;
    getServiceByName(nome: string, offset: number): Promise<PaginatedResponse | null>;
    getServiceById(id: string): Promise<ServiceResponseDTO | null>;
    getServicesPaginated(limit: number, offset: number): Promise<PaginatedResponse>;
    releaseServiceById(id: string): Promise<void>;
}

export interface PaginatedResponse {
    count: number;
    rows: ServiceResponseDTO[];
}
