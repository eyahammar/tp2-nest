import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { verify } from 'jsonwebtoken';

interface AuthRequest extends Request {
  userId?: string;
}

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: AuthRequest, res: Response, next: NextFunction) {
    const authHeader = req.header('auth-user');

    if (!authHeader) {
      return res.status(401).json({
        message: 'Accès non autorisé - Token manquant'
      });
    }

    try {
      const decoded = verify(authHeader, 'secret-key') as { userId: string };
      
      if (!decoded.userId) {
        return res.status(401).json({
          message: 'Accès non autorisé - UserId manquant dans le token'
        });
      }

      req.userId = decoded.userId;
      next();
    } catch (error) {
      return res.status(401).json({
        message: 'Accès non autorisé - Token invalide'
      });
    }
  }
}