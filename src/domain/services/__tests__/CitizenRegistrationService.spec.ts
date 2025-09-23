import { CitizenRegistrationService } from '../CitizenRegistrationService';
import { IUserRepository } from '@/domain/repositories/IUserRepository';
import { ICitizenRepository } from '@/domain/repositories/ICitizenRepository';
import { PasswordHasher } from '@/application/services/PasswordHasher';
import { User } from '@/domain/entities/User';
import { Citizen } from '@/domain/entities/Citizen';
import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';
import { Cpf } from '@/domain/value-objects/Cpf';
import { Phone } from '@/domain/value-objects/Phone';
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
      findByCpf: jest.fn(),
      findById: jest.fn(),
      findAllActive: jest.fn(),
      findByIdIncludingDeleted: jest.fn(),
      changePassword: jest.fn(),
      softDelete: jest.fn(),
      restore: jest.fn(),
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
      phone: new Phone('(11) 99999-9999'),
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
});
