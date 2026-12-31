import { DataTypes } from 'sequelize';
import connection from '../config/database';

export const ServiceModel = connection.define('servicos', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  os: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lente: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('pendente', 'em_andamento', 'concluido', 'cancelado'),
    allowNull: false,
    defaultValue: 'pendente',
  },
  dataIda: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  dataVolta: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  liberadoEm: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  deletadoEm: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  mensagemEnviadaEm: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  clienteId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  unidadeId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  laboratorioId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  liberadoPorId: {
    type: DataTypes.UUID,
    allowNull: true,
  },
});
