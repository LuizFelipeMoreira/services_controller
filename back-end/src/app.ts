import 'express-async-errors';
import cors from 'cors';
import express from 'express';
import connection from './database/config/database';
import './database/model/associations';
import serviceRoutes from './modules/services/controllers/service.routes';
import authRoutes from './modules/auth/controllers/auth.routes';
import { errorHandler } from './middlewares/error-handler';

const app = express();
const PORT = 8181;

app.use(cors());
app.use(express.static('./src/public'));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(serviceRoutes);
app.use(authRoutes);

app.use(errorHandler);

const startServer = async () => {
  try {
    await connection.sync();

    app.listen(PORT, () => {
      console.log('Banco sincronizado com sucesso.');
      console.log('Servidor iniciado com sucesso na porta ' + PORT);
    });
  } catch (error) {
    console.error('Não foi possível sincronizar o banco de dados:', error);
    process.exitCode = 1;
  }
};

void startServer();
