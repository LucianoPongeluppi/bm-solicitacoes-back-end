import { Router } from "express";

import { CitizenController } from "@/infra/http/express/controllers/CitizenController";
import { validateRequest } from "@/infra/http/express/middlewares/validateRequest";
import { createCitizenSchema } from "@/infra/http/express/routes/validations/citizen.validation";

const router = Router();

router.post("/", validateRequest(createCitizenSchema), CitizenController.create);

export default router;