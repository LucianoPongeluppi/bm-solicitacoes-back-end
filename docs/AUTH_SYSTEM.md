# Sistema de Autenticação e Autorização

Este documento descreve como usar o sistema de autenticação e autorização implementado na aplicação.

## Tipos de Usuário

O sistema suporta dois tipos de usuário:

- **MASTER**: Usuários administradores com acesso total ao sistema
- **CITIZEN**: Usuários cidadãos com acesso limitado

## Autenticação

### Login

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "a1b2c3d4e5f6...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "userType": "MASTER"
  }
}
```

### Refresh Token

**Endpoint:** `POST /auth/refresh-token`

**Request Body:**
```json
{
  "refreshToken": "a1b2c3d4e5f6..."
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "new_refresh_token...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "userType": "MASTER"
  }
}
```

### Logout

**Endpoint:** `POST /auth/logout`

**Request Body:**
```json
{
  "refreshToken": "a1b2c3d4e5f6..."
}
```

**Response:**
```json
{
  "message": "Logout realizado com sucesso"
}
```

## JWT Token Payload

O JWT token contém as seguintes informações:

```json
{
  "userId": "uuid",
  "email": "user@example.com",
  "userType": "MASTER",
  "iat": 1234567890,
  "exp": 1234567890
}
```

## Middlewares de Autorização

### authMiddleware

Middleware básico que verifica se o usuário está autenticado.

```typescript
import { authMiddleware } from '@/infra/http/express/middlewares/authMiddleware';

router.use(authMiddleware);
```

### requireMaster

Middleware que permite acesso apenas para usuários do tipo MASTER.

```typescript
import { requireMaster } from '@/infra/http/express/middlewares/authorizationMiddleware';

router.post('/admin-only', authMiddleware, requireMaster, controller.method);
```

### requireCitizen

Middleware que permite acesso apenas para usuários do tipo CITIZEN.

```typescript
import { requireCitizen } from '@/infra/http/express/middlewares/authorizationMiddleware';

router.get('/citizen-only', authMiddleware, requireCitizen, controller.method);
```

### requireUserType

Middleware flexível que permite especificar quais tipos de usuário podem acessar a rota.

```typescript
import { requireUserType } from '@/infra/http/express/middlewares/authorizationMiddleware';
import { UserType } from '@/domain/enums/UserType';

// Permite acesso para MASTER e CITIZEN
router.get('/both', authMiddleware, requireUserType(UserType.MASTER, UserType.CITIZEN), controller.method);

// Permite acesso apenas para MASTER
router.delete('/masters-only', authMiddleware, requireUserType(UserType.MASTER), controller.method);
```

## Exemplos de Uso

### Rota Pública (sem autenticação)
```typescript
router.post('/public', controller.publicMethod);
```

### Rota Autenticada (qualquer usuário logado)
```typescript
router.get('/protected', authMiddleware, controller.protectedMethod);
```

### Rota Apenas para Masters
```typescript
router.post('/admin', authMiddleware, requireMaster, controller.adminMethod);
```

### Rota Apenas para Citizens
```typescript
router.get('/citizen-data', authMiddleware, requireCitizen, controller.citizenMethod);
```

### Rota para Múltiplos Tipos
```typescript
router.get('/shared', authMiddleware, requireUserType(UserType.MASTER, UserType.CITIZEN), controller.sharedMethod);
```

## Acessando Dados do Usuário nas Rotas

Após passar pelo middleware de autenticação, os dados do usuário ficam disponíveis em `req.user`:

```typescript
export function someController(req: Request, res: Response) {
  const user = (req as any).user; // TokenPayload
  console.log(user.userId);
  console.log(user.email);
  console.log(user.userType);
}
```

## Refresh Token Strategy

- **Access Token (JWT)**: Tempo de vida curto (1 hora)
- **Refresh Token**: Tempo de vida longo (7 dias)
- Quando um refresh token é usado, um novo par (access + refresh) é gerado
- Refresh tokens são revogados quando utilizados ou no logout
- Refresh tokens expirados são automaticamente removidos

## Considerações de Segurança

1. **Access tokens** devem ser armazenados em memória (não em localStorage)
2. **Refresh tokens** podem ser armazenados em httpOnly cookies ou storage seguro
3. Sempre use HTTPS em produção
4. Implemente rate limiting nos endpoints de autenticação
5. Considere implementar blacklist de tokens em caso de comprometimento
