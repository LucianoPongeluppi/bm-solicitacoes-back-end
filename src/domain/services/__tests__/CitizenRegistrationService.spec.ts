import { CitizenRegistrationService } from '../CitizenRegistrationService';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';
import { PasswordHasher } from '@/application/services/PasswordHasher';
import { User } from '@/domain/entities/User';
import { Citizen } from '@/domain/entities/Citizen';
import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';
import { Cpf } from '@/domain/value-objects/Cpf';
import { PhoneVO } from '@/domain/value-objects/Phone';
import { Address } from '@/domain/entities/Address';
import { UserType } from '@/domain/enums/UserType';

describe('CitizenRegistrationService', () => {
  let citizenRegistrationService: CitizenRegistrationService;
  let userRepository: jest.Mocked<IUserRepository>;
  let citizenRepository: jest.Mocked<ICitizenRepository>;
  let passwordHasher: jest.Mocked<PasswordHasher>;

  beforeEach(() => {
    userRepository = {
      create: jest.fn(),
      findByEmail: jest.fn(),
      findByEmailIncludingDeleted: jest.fn(),
      findByCpf: jest.fn(),
      findById: jest.fn(),
      findAllActive: jest.fn(),
      findByIdIncludingDeleted: jest.fn(),
      changePassword: jest.fn(),
      softDelete: jest.fn(),
      restore: jest.fn(),
      restoreAndUpdateCitizen: jest.fn(),
    };

    citizenRepository = {
      create: jest.fn(),
      findById: jest.fn(),
      findByUserId: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findAll: jest.fn(),
    };

    passwordHasher = {
      hash: jest.fn(),
      compare: jest.fn(),
    };

    citizenRegistrationService = new CitizenRegistrationService(
      userRepository,
      citizenRepository,
      passwordHasher
    );
  });

  it('should register a new citizen successfully', async () => {
    const hashedPassword = 'StrongP@ssw0rd';
    passwordHasher.hash.mockResolvedValue(hashedPassword);

    const mockUser = new User({
      id: 'user-id',
      email: new Email('john@example.com'),
      password: new Password(hashedPassword),
      userType: UserType.CITIZEN,
    });

    if (mockUser.id === null) {
      throw new Error('User ID should not be null');
    }

    const mockAddress = new Address({
      zipCode: '08695-430',
      state: 'SP',
      city: 'São Paulo',
      district: 'Centro',
      street: 'Rua Principal',
      number: 123,
    });

    const mockCitizen = new Citizen({
      id: 'citizen-id',
      name: 'John Doe',
      cpf: new Cpf('832.830.480-53'),
      phone: new PhoneVO('(11) 99999-9999'),
      userId: mockUser.id,
      address: mockAddress
    });

    userRepository.create.mockResolvedValue(mockUser);
    citizenRepository.create.mockResolvedValue(mockCitizen);

    const result = await citizenRegistrationService.registerNewCitizen(
      {
        email: 'john@example.com',
        password: 'StrongP@ssw0rd',
        userType: UserType.CITIZEN,
      },
      {
        name: 'John Doe',
        cpf: '832.830.480-53',
        phone: '(11) 99999-9999',
        address: {
          zipCode: '08695-430',
          state: 'SP',
          city: 'São Paulo',
          district: 'Centro',
          street: 'Rua Principal',
          number: 123,
        },
      }
    );

    expect(result).toEqual({ user: mockUser, citizen: mockCitizen });
    expect(passwordHasher.hash).toHaveBeenCalledWith('StrongP@ssw0rd');
    expect(userRepository.create).toHaveBeenCalled();
    expect(citizenRepository.create).toHaveBeenCalled();
  });

  it('should throw an error if user creation fails', async () => {
    const error = new Error('Failed to create user');
    userRepository.create.mockRejectedValue(error);

    await expect(
      citizenRegistrationService.registerNewCitizen(
        {
          email: 'john@example.com',
          password: 'Strong@123',
          userType: UserType.CITIZEN,
        },
        {
          name: 'John Doe',
          cpf: '832.830.480-53',
          phone: '(11) 99999-9999',
          address: {
            zipCode: '08695-430',
            state: 'SP',
            city: 'São Paulo',
            district: 'Centro',
            street: 'Rua Principal',
            number: 123,
          },
        }
      )
    ).rejects.toThrow('Failed to create user');
  });

  it('should throw an error if citizen creation fails', async () => {
    const hashedPassword = 'StrongP@ssw0rd';
    passwordHasher.hash.mockResolvedValue(hashedPassword);

    const mockUser = new User({
      id: 'user-id',
      email: new Email('john@example.com'),
      password: new Password(hashedPassword),
      userType: UserType.CITIZEN,
    });

    userRepository.create.mockResolvedValue(mockUser);
    const error = new Error('Failed to create citizen');
    citizenRepository.create.mockRejectedValue(error);

    await expect(
      citizenRegistrationService.registerNewCitizen(
        {
          email: 'john@example.com',
          password: 'StrongP@ssw0rd',
          userType: UserType.CITIZEN,
        },
        {
          name: 'John Doe',
          cpf: '832.830.480-53',
          phone: '(11) 99999-9999',
          address: {
            zipCode: '08695-430',
            state: 'SP',
            city: 'São Paulo',
            district: 'Centro',
            street: 'Rua Principal',
            number: 123,
          },
        }
      )
    ).rejects.toThrow('Failed to create citizen');
  });

  describe('Account Recovery', () => {
    it('should restore a deleted account when trying to create citizen with same email', async () => {
      const userData = {
        email: 'deleted@example.com',
        password: 'NewPassword123@',
        userType: UserType.CITIZEN,
      };

      const citizenData = {
        name: 'John Restored',
        cpf: '832.830.480-53',
        phone: '(11) 99999-9999',
        address: {
          zipCode: '01234-567',
          state: 'SP',
          city: 'São Paulo',
          district: 'Test District',
          street: 'Test Street',
          number: 123,
        }
      };

      userRepository.findByEmail.mockResolvedValue(null);

      const deletedUser = new User({
        id: 'deleted-user-id',
        email: new Email('deleted@example.com'),
        password: new Password('OldPassword123@'),
        userType: UserType.CITIZEN,
        deletedAt: new Date('2023-01-01')
      });

      userRepository.findByEmailIncludingDeleted.mockResolvedValue(deletedUser);

      userRepository.findByCpf.mockResolvedValue(null);

      const hashedPassword = 'newHashedPassword';
      passwordHasher.hash.mockResolvedValue(hashedPassword);

      const restoredUser = new User({
        id: 'deleted-user-id',
        email: new Email('deleted@example.com'),
        password: new Password('NewHashedPassword123@'),
        userType: UserType.CITIZEN,
        deletedAt: null
      });
      userRepository.findById.mockResolvedValue(restoredUser);

      const restoredCitizen = new Citizen({
        id: 'citizen-id',
        name: 'John Restored',
        cpf: new Cpf('832.830.480-53'),
        phone: new PhoneVO('(11) 99999-9999'),
        userId: 'deleted-user-id',
        address: new Address({
          zipCode: '01234-567',
          state: 'SP',
          city: 'São Paulo',
          district: 'Test District',
          street: 'Test Street',
          number: 123,
        })
      });
      citizenRepository.findByUserId.mockResolvedValue(restoredCitizen);

      userRepository.restoreAndUpdateCitizen.mockResolvedValue(undefined);

      const result = await citizenRegistrationService.registerNewCitizen(userData, citizenData);

      expect(userRepository.findByEmail).toHaveBeenCalledWith('deleted@example.com');
      expect(userRepository.findByEmailIncludingDeleted).toHaveBeenCalledWith('deleted@example.com');
      expect(userRepository.findByCpf).toHaveBeenCalledWith('832.830.480-53');
      expect(userRepository.restoreAndUpdateCitizen).toHaveBeenCalledWith(
        'deleted-user-id',
        {
          name: 'John Restored',
          cpf: '832.830.480-53',
          phone: '(11) 99999-9999'
        },
        {
          zipCode: '01234-567',
          street: 'Test Street',
          number: 123,
          complement: undefined,
          district: 'Test District',
          city: 'São Paulo',
          state: 'SP'
        }
      );
      expect(passwordHasher.hash).toHaveBeenCalledWith('NewPassword123@');
      expect(userRepository.changePassword).toHaveBeenCalledWith('deleted-user-id', hashedPassword);
      expect(userRepository.findById).toHaveBeenCalledWith('deleted-user-id');
      expect(citizenRepository.findByUserId).toHaveBeenCalledWith('deleted-user-id');

      expect(result.user).toBe(restoredUser);
      expect(result.citizen).toBe(restoredCitizen);
    });

    it('should create new account normally when no deleted account exists', async () => {
      const userData = {
        email: 'newuser@example.com',
        password: 'Password123@',
        userType: UserType.CITIZEN,
      };

      const citizenData = {
        name: 'Jane Doe',
        cpf: '123.456.789-09',
        phone: '(11) 99999-9999',
        address: {
          zipCode: '09876-543',
          state: 'RJ',
          city: 'Rio de Janeiro',
          district: 'New District',
          street: 'New Street',
          number: 456,
        }
      };

      userRepository.findByEmail.mockResolvedValue(null);
      userRepository.findByEmailIncludingDeleted.mockResolvedValue(null);
      userRepository.findByCpf.mockResolvedValue(null);

      const hashedPassword = 'HashedPassword123@';
      passwordHasher.hash.mockResolvedValue(hashedPassword);

      const createdUser = new User({
        id: 'new-user-id',
        email: new Email('newuser@example.com'),
        password: new Password('Password123@'),
        userType: UserType.CITIZEN
      });
      userRepository.create.mockResolvedValue(createdUser);

      const createdCitizen = new Citizen({
        id: 'new-citizen-id',
        name: 'Jane Doe',
        cpf: new Cpf('123.456.789-09'),
        phone: new PhoneVO('(11) 99999-9999'),
        userId: 'new-user-id',
        address: new Address({
          zipCode: '09876-543',
          state: 'RJ',
          city: 'Rio de Janeiro',
          district: 'New District',
          street: 'New Street',
          number: 456,
        })
      });
      citizenRepository.create.mockResolvedValue(createdCitizen);

      const result = await citizenRegistrationService.registerNewCitizen(userData, citizenData);

      expect(userRepository.create).toHaveBeenCalled();
      expect(citizenRepository.create).toHaveBeenCalled();
      expect(result.user).toBe(createdUser);
      expect(result.citizen).toBe(createdCitizen);
    });
  });
});
