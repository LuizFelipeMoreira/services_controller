import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ServiceNotFound } from '../../../../helpers/api-errors';
import { ServiceResponseDTO } from '../../dtos/service.dto';
import { ServiceRepositoryInterface } from '../../repositories/service.repository.interface';
import { DeleteServiceUseCase } from './delete-service.use-case';

const existingService: ServiceResponseDTO = {
  id: 42,
  nome: 'Ana Silva',
  lente: 'Monofocal',
  laboratorio: 'Laboratório Central',
  os: 'OS-123',
  dataIda: '2026-11-01',
  dataEntrega: '2026-11-10',
  createdAt: '2026-11-01T10:00:00.000Z',
  updatedAt: '2026-11-01T10:00:00.000Z',
};

test('DeleteServiceUseCase remove o serviço existente', async () => {
  const calls: string[] = [];
  const repository = {
    getServiceById: async (id: number) => {
      calls.push(`get:${id}`);
      return existingService;
    },
    deleteService: async (id: number) => {
      calls.push(`delete:${id}`);
    },
  } as unknown as ServiceRepositoryInterface;

  await new DeleteServiceUseCase(repository).execute(existingService.id);

  assert.deepEqual(calls, ['get:42', 'delete:42']);
});

test('DeleteServiceUseCase retorna ServiceNotFound e não remove serviço inexistente', async () => {
  let deleteCalled = false;
  const repository = {
    getServiceById: async () => null,
    deleteService: async () => {
      deleteCalled = true;
    },
  } as unknown as ServiceRepositoryInterface;

  await assert.rejects(
    new DeleteServiceUseCase(repository).execute(404),
    ServiceNotFound
  );
  assert.equal(deleteCalled, false);
});

test('DeleteServiceUseCase propaga erros do repositório', async () => {
  const repositoryError = new Error('Falha ao excluir serviço');
  const repository = {
    getServiceById: async () => {
      throw repositoryError;
    },
  } as unknown as ServiceRepositoryInterface;

  await assert.rejects(
    new DeleteServiceUseCase(repository).execute(existingService.id),
    (error) => error === repositoryError
  );
});
