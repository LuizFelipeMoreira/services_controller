import { DataTypes } from 'sequelize';
import connection from '../config/database';

export const LaboratoryModel = connection.define('laboratorios', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
});

