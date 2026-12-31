import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CreateServiceDTO, ServiceResponseDTO } from '../../dtos/service.dto';
import { ServiceRepositoryInterface } from '../../repositories/service.repository.interface';
import { CreateServiceUseCase } from './create-service.use-case';

const serviceInput: CreateServiceDTO = {
  nome: 'Ana Silva',
  lente: 'Monofocal',
  laboratorio: 'Laboratório Central',
  os: 'OS-123',
  dataIda: '2026-11-01',
  dataEntrega: '2026-11-10',
};

const createdService: ServiceResponseDTO = {
  id: 1,
  ...serviceInput,
  createdAt: '2026-11-01T10:00:00.000Z',
  updatedAt: '2026-11-01T10:00:00.000Z',
};

test('CreateServiceUseCase cria um serviço e retorna o serviço criado', async () => {
  let receivedData: CreateServiceDTO | undefined;
  const repository = {
    create: async (data: CreateServiceDTO) => {
      receivedData = data;
      return createdService;
    },
  } as unknown as ServiceRepositoryInterface;

  const result = await new CreateServiceUseCase(repository).execute(serviceInput);

  assert.deepEqual(receivedData, serviceInput);
  assert.deepEqual(result, createdService);
});

test('CreateServiceUseCase propaga erros do repositório', async () => {
  const repositoryError = new Error('Falha ao salvar serviço');
  const repository = {
    create: async () => {
      throw repositoryError;
    },
  } as unknown as ServiceRepositoryInterface;

  await assert.rejects(
    new CreateServiceUseCase(repository).execute(serviceInput),
    (error) => error === repositoryError
  );
});
