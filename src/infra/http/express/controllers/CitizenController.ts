import { Request, Response } from "express";

import { ICitizenRepository } from "@/domain/repositories/ICitizenRepository";

export class CitizenController {
  constructor(private citizenUseCases: ICitizenRepository) {}

  create = async (req: Request, res: Response) => {
    const citizen = await this.citizenUseCases.create(req.body);
    res.status(201).json(citizen);
  };

  findAll = async (_: Request, res: Response) => {
    const citizens = await this.citizenUseCases.findAll();
    res.json(citizens);
  };

  findById = async (req: Request, res: Response) => {
    try {
      const citizen = await this.citizenUseCases.findById(req.params.id);
      res.json(citizen);
    } catch (error) {
      if (error instanceof Error) return res.status(404).json({ message: error.message });
      throw error;
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const citizen = await this.citizenUseCases.update(req.params.id, req.body);
      res.json(citizen);
    } catch (error) {
      if (error instanceof Error) return res.status(404).json({ message: error.message });
      throw error;
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      await this.citizenUseCases.delete(req.params.id);
      res.status(204).send();
    } catch (error) {
      if (error instanceof Error) return res.status(404).json({ message: error.message });
      throw error;
    }
  };
}