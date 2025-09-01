import { Router } from "express";

import { CitizenController } from "@/infra/http/express/controllers/CitizenController";

const router = Router();

router.post("/", CitizenController.create);

export default router;