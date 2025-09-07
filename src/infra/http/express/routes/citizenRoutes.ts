import { Router } from 'express';
import { CitizenController } from '@/infra/http/express/controllers/CitizenController';
import { validateRequest } from '@/infra/http/express/middlewares/validateRequest';
import { createCitizenSchema, updateCitizenSchema } from '@/infra/http/express/routes/validations/citizen.validation';
import { CreateCitizen } from '@/application/use-cases/citizen/CreateCitizen';
import { FindAllCitizen } from '@/application/use-cases/citizen/FindAllCitizen';
import { FindByIdCitizen } from '@/application/use-cases/citizen/FindByIdCitizen';
import { UpdateCitizen } from '@/application/use-cases/citizen/UpdateCitizen';
import { DeleteCitizen } from '@/application/use-cases/citizen/DeleteCitizen';
import { CitizenRegistrationService } from '@/domain/services/CitizenRegistrationService';
import { UserPrismaRepository } from '@/infra/prisma/UserPrismaRepository';
import { CitizenPrismaRepository } from '@/infra/prisma/CitizenPrismaRepository';
import { BcryptPasswordHasher } from '@/infra/security/BcryptPasswordHasher';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

const userRepository = new UserPrismaRepository();
const citizenRepository = new CitizenPrismaRepository();
const passwordHasher = new BcryptPasswordHasher();

const citizenRegistrationService = new CitizenRegistrationService(
  userRepository,
  citizenRepository,
  passwordHasher
);

const createCitizen = new CreateCitizen(citizenRegistrationService);
const findAllCitizen = new FindAllCitizen(citizenRepository);
const findByIdCitizen = new FindByIdCitizen(citizenRepository);
const updateCitizen = new UpdateCitizen(citizenRepository);
const deleteCitizen = new DeleteCitizen(citizenRepository);

const citizenController = new CitizenController({
  create: (data) => createCitizen.execute(data),
  findAll: () => findAllCitizen.execute(),
  findById: (id) => findByIdCitizen.execute(id),
  update: (id, data) => updateCitizen.execute(id, {
    cpf: data.cpf?.getValue(),
    name: data.name,
    phone: data.phone?.getValue(),
    address: data.address,
  }),
  delete: (id) => deleteCitizen.execute(id),
});

router.post('/', validateRequest(createCitizenSchema), citizenController.create);
router.get('/', authMiddleware, citizenController.findAll);
router.get('/:id', authMiddleware, citizenController.findById);
router.put('/:id', authMiddleware, validateRequest(updateCitizenSchema), citizenController.update);
router.delete('/:id', authMiddleware, citizenController.delete);

export default router;

/**
 * @swagger
 * components:
 *   schemas:
 *     Address:
 *       type: object
 *       properties:
 *         zipCode:
 *           type: string
 *         state:
 *           type: string
 *         city:
 *           type: string
 *         district:
 *           type: string
 *         street:
 *           type: string
 *         number:
 *           type: integer
 *         complement:
 *           type: string
 *     Citizen:
 *       type: object
 *       properties:
 *         email:
 *           type: string
 *         password:
 *           type: string
 *         name:
 *           type: string
 *         cpf:
 *           type: string
 *         phone:
 *           type: string
 *         address:
 *           $ref: '#/components/schemas/Address'
 */

/**
 * @swagger
 * /citizens:
 *   post:
 *     summary: Criar novo cidadão
 *     tags: [Citizens]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Citizen'
 *     responses:
 *       201:
 *         description: Cidadão criado com sucesso
 *       400:
 *         description: Dados inválidos
 *   get:
 *     summary: Listar todos os cidadãos
 *     tags: [Citizens]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de cidadãos
 *       401:
 *         description: Não autorizado
 */
