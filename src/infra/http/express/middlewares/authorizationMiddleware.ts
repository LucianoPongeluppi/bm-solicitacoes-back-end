import { Request, Response, NextFunction } from 'express';
import { UserType } from '@/domain/enums/UserType';

export function requireMaster(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user;

  if (!user) {
    return res.status(401).json({ error: 'Token missing' });
  }

  if (user.userType !== UserType.MASTER) {
    return res.status(403).json({ error: 'Acesso negado. Apenas Masters podem acessar este recurso.' });
  }

  return next();
}

export function requireCitizen(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user;

  if (!user) {
    return res.status(401).json({ error: 'Token missing' });
  }

  if (user.userType !== UserType.CITIZEN) {
    return res.status(403).json({ error: 'Acesso negado. Apenas Citizens podem acessar este recurso.' });
  }

  return next();
}

export function requireUserType(...allowedTypes: UserType[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;

    if (!user) {
      return res.status(401).json({ error: 'Token missing' });
    }

    if (!allowedTypes.includes(user.userType)) {
      return res.status(403).json({
        error: `Acesso negado. Tipos de usuário permitidos: ${allowedTypes.join(', ')}`
      });
    }

    return next();
  };
}
