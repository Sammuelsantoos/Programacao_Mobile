import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'node:url';
import { controllers, authService } from './container.js';
import { makeAuthMiddleware } from './middlewares/auth.js';
import { errorHandler } from './middlewares/errorHandler.js';

import medicosRouter from './routes/medicos.js';
import farmaceuticosRouter from './routes/farmaceuticos.js';
import pacientesRouter from './routes/pacientes.js';
import medicamentosRouter from './routes/medicamentos.js';
import receitasRouter from './routes/receitas.js';
import retiradasRouter from './routes/retiradas.js';

export function criarApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  const auth = makeAuthMiddleware(authService);

  app.use(express.static(fileURLToPath(new URL('../mobile/dist-web', import.meta.url))));
  app.get('/', (req, res) => {
    res.status(503).type('text').send('Interface web indisponível. Gere o frontend com npm run web:build.');
  });

  app.get('/api', (req, res) => res.json({
    sistema: 'Sistema de Receitas e Retirada de Medicamentos',
    rotas: {
      medicos: '/medicos',
      farmaceuticos: '/farmaceuticos',
      pacientes: '/pacientes',
      medicamentos: '/medicamentos',
      receitas: '/receitas',
      retiradas: '/retiradas'
    }
  }));

  app.use('/medicos', medicosRouter(controllers.medico, auth));
  app.use('/farmaceuticos', farmaceuticosRouter(controllers.farmaceutico, auth));
  app.use('/pacientes', pacientesRouter(controllers.paciente, auth));
  app.use('/medicamentos', medicamentosRouter(controllers.medicamento, auth));
  app.use('/receitas', receitasRouter(controllers.receita, auth));
  app.use('/retiradas', retiradasRouter(controllers.retirada, auth));

  app.use(errorHandler);
  return app;
}
