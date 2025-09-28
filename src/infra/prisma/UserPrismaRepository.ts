import { User } from '@/domain/entities/User';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';
import { UserType } from '@/domain/enums/UserType';
import { prisma } from '@/config/prisma';

export class UserPrismaRepository implements IUserRepository {
  async create(user: User): Promise<User> {
    const created = await prisma.user.create({
      data: {
        id: user.id || undefined,
        email: user.email.getValue(),
        password: user.password.getValue(),
        userType: user.userType,
      },
    });

    return new User({
      id: created.id,
      email: new Email(created.email),
      password: new Password(created.password),
      userType: created.userType as UserType,
      deletedAt: created.deletedAt,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findFirst({
      where: {
        email,
        deletedAt: null
      }
    });

    return user
      ? new User({
        id: user.id,
        email: new Email(user.email),
        password: new Password(user.password),
        userType: user.userType as UserType,
        deletedAt: user.deletedAt,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      })
      : null;
  }

  async findByEmailIncludingDeleted(email: string): Promise<User | null> {
    const user = await prisma.user.findFirst({
      where: {
        email
      }
    });

    return user
      ? new User({
        id: user.id,
        email: new Email(user.email),
        password: new Password(user.password),
        userType: user.userType as UserType,
        deletedAt: user.deletedAt,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      })
      : null;
  }

  async findByCpf(cpf: string): Promise<User | null> {
    const user = await prisma.user.findFirst({
      where: {
        citizen: {
          cpf
        },
        deletedAt: null
      },
      include: {
        citizen: true
      }
    });

    return user
      ? new User({
        id: user.id,
        email: new Email(user.email),
        password: new Password(user.password),
        userType: user.userType as UserType,
        deletedAt: user.deletedAt,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      })
      : null;
  }

  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findFirst({
      where: {
        id,
        deletedAt: null
      }
    });

    return user
      ? new User({
        id: user.id,
        email: new Email(user.email),
        password: new Password(user.password),
        userType: user.userType as UserType,
        deletedAt: user.deletedAt,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      })
      : null;
  }

  async findByIdIncludingDeleted(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { id }
    });

    return user
      ? new User({
        id: user.id,
        email: new Email(user.email),
        password: new Password(user.password),
        userType: user.userType as UserType,
        deletedAt: user.deletedAt,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      })
      : null;
  }

  async findAllActive(): Promise<User[]> {
    const users = await prisma.user.findMany({
      where: {
        deletedAt: null
      }
    });

    return users.map(user => new User({
      id: user.id,
      email: new Email(user.email),
      password: new Password(user.password),
      userType: user.userType as UserType,
      deletedAt: user.deletedAt,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    }));
  }

  async changePassword(id: string, newPassword: string): Promise<User> {
    const updated = await prisma.user.update({
      where: { id },
      data: { password: newPassword }
    });

    return new User({
      id: updated.id,
      email: new Email(updated.email),
      password: new Password(updated.password),
      userType: updated.userType as UserType,
      deletedAt: updated.deletedAt,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt
    });
  }

  async softDelete(id: string): Promise<void> {
    await prisma.user.update({
      where: { id  },
      include: { citizen: true },
      data: {
        deletedAt: new Date(),
        citizen: {
          update: {
            cpf: '',
            phone: '',
            name: '',
          }
        }
      }
    });
  }

  async restore(id: string): Promise<void> {
    await prisma.user.update({
      where: { id },
      data: {
        deletedAt: null
      }
    });
  }

  async restoreAndUpdateCitizen(id: string, citizenData: { name: string; cpf: string; phone: string }, addressData?: { zipCode: string; street: string; number: number; complement?: string; district: string; city: string; state: string }): Promise<void> {
    // Restaurar o usuário e atualizar dados básicos do citizen
    await prisma.user.update({
      where: { id },
      data: {
        deletedAt: null,
        citizen: {
          update: {
            name: citizenData.name,
            cpf: citizenData.cpf,
            phone: citizenData.phone,
            isActive: true
          }
        }
      }
    });

    // Se dados de endereço foram fornecidos, atualizar em operação separada
    if (addressData) {
      await prisma.citizen.update({
        where: { userId: id },
        data: {
          address: {
            update: {
              zipCode: addressData.zipCode,
              street: addressData.street,
              number: addressData.number,
              complement: addressData.complement,
              district: addressData.district,
              city: addressData.city,
              state: addressData.state
            }
          }
        }
      });
    }
  }
}
