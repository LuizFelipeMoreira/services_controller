import User from './user.model';
import { ClientModel } from './client.model';
import { LaboratoryModel } from './laboratory.model';
import { ServiceModel } from './service.model';
import { UnitModel } from './unit.model';

// Uma unidade possui vários usuários e cada usuário pertence a uma unidade.
UnitModel.hasMany(User, {
    foreignKey: 'unidadeId',
    as: 'usuarios',
});

User.belongsTo(UnitModel, {
    foreignKey: 'unidadeId',
    as: 'unidade',
});

// Uma unidade recebe vários serviços e cada serviço pertence a uma unidade.
UnitModel.hasMany(ServiceModel, {
    foreignKey: 'unidadeId',
    as: 'servicos',
});

ServiceModel.belongsTo(UnitModel, {
    foreignKey: 'unidadeId',
    as: 'unidade',
});

// Um cliente pode pedir vários serviços e cada serviço pertence a um cliente.
ClientModel.hasMany(ServiceModel, {
    foreignKey: 'clienteId',
    as: 'servicos',
});

ServiceModel.belongsTo(ClientModel, {
    foreignKey: 'clienteId',
    as: 'cliente',
});

// Um laboratório produz vários serviços e cada serviço pertence a um laboratório.
LaboratoryModel.hasMany(ServiceModel, {
    foreignKey: 'laboratorioId',
    as: 'servicos',
});

ServiceModel.belongsTo(LaboratoryModel, {
    foreignKey: 'laboratorioId',
    as: 'laboratorio',
});

// Um usuário pode liberar vários serviços; a liberação é opcional no serviço.
User.hasMany(ServiceModel, {
    foreignKey: 'liberadoPorId',
    as: 'servicosLiberados',
});

ServiceModel.belongsTo(User, {
    foreignKey: 'liberadoPorId',
    as: 'liberadoPor',
});

