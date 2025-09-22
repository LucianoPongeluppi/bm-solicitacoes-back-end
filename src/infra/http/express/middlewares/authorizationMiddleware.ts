import {  Response, NextFunction } from 'express';
import { UserType } from '@/domain/enums/UserType';
import { AuthenticatedRequest } from '../types/AuthRequest';

export function requireMaster(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ error: 'Token missing' });
  }

  if (user.userType !== UserType.MASTER) {
    return res.status(403).json({ error: 'Acesso negado. Apenas Masters podem acessar este recurso.' });
  }

  return next();
}

export function requireCitizen(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ error: 'Token missing' });
  }

  if (user.userType !== UserType.CITIZEN) {
    return res.status(403).json({ error: 'Acesso negado. Apenas Citizens podem acessar este recurso.' });
  }

  return next();
}

export function requireUserType(...allowedTypes: UserType[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ error: 'Token missing' });
    }

    if (!allowedTypes.includes(user.userType as UserType)) {
      return res.status(403).json({
        error: `Acesso negado. Tipos de usuário permitidos: ${allowedTypes.join(', ')}`
      });
    }

    return next();
  };
}
