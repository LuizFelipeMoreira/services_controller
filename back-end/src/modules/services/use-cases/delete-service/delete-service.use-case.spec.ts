import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ServiceNotFound } from '../../../../helpers/api-errors';
import { ServiceResponseDTO } from '../../dtos/service.dto';
import { ServiceRepositoryInterface } from '../../repositories/service.repository.interface';
import { DeleteServiceUseCase } from './delete-service.use-case';

const existingService: ServiceResponseDTO = {
  id: 'service-42',
  lente: 'Monofocal',
  os: 'OS-123',
  status: 'pendente',
  dataIda: '2026-11-01T10:00:00.000Z',
  dataVolta: null,
  liberadoEm: null,
  deletadoEm: null,
  mensagemEnviadaEm: null,
  clienteId: 'client-1',
  unidadeId: 'unit-1',
  laboratorioId: 'laboratory-1',
  liberadoPorId: null,
  createdAt: '2026-11-01T10:00:00.000Z',
  updatedAt: '2026-11-01T10:00:00.000Z',
};

test('DeleteServiceUseCase remove o serviço existente', async () => {
  const calls: string[] = [];
  const repository = {
    getServiceById: async (id: string) => {
      calls.push(`get:${id}`);
      return existingService;
    },
    deleteService: async (id: string) => {
      calls.push(`delete:${id}`);
    },
  } as unknown as ServiceRepositoryInterface;

  await new DeleteServiceUseCase(repository).execute(existingService.id);

  assert.deepEqual(calls, ['get:service-42', 'delete:service-42']);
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
    new DeleteServiceUseCase(repository).execute('service-404'),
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
