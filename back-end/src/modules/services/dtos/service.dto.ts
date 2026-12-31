export type ServiceStatus =
  | 'pendente'
  | 'em_andamento'
  | 'concluido'
  | 'cancelado';

/** Fields accepted when a service is created. */
export interface CreateServiceDTO {
  os: string;
  lente: string;
  dataIda: string;
  clienteId: string;
  unidadeId: string;
  laboratorioId: string;
  status?: ServiceStatus;
  dataVolta?: string | null;
  liberadoEm?: string | null;
  deletadoEm?: string | null;
  mensagemEnviadaEm?: string | null;
  liberadoPorId?: string | null;
}

/** Fields that can be changed after a service has been created. */
export type UpdateServiceDTO = Partial<CreateServiceDTO>;

/** Service persisted by Sequelize, including its generated fields. */
export interface ServiceResponseDTO {
  id: string;
  os: string;
  lente: string;
  status: ServiceStatus;
  dataIda: string;
  dataVolta: string | null;
  liberadoEm: string | null;
  deletadoEm: string | null;
  mensagemEnviadaEm: string | null;
  clienteId: string;
  unidadeId: string;
  laboratorioId: string;
  liberadoPorId: string | null;
  createdAt: string;
  updatedAt: string;
}
