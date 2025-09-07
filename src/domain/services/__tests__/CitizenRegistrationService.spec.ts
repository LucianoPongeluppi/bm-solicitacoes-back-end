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

describe('CitizenRegistrationService', () => {
  let citizenRegistrationService: CitizenRegistrationService;
  let userRepository: jest.Mocked<IUserRepository>;
  let citizenRepository: jest.Mocked<ICitizenRepository>;
  let passwordHasher: jest.Mocked<PasswordHasher>;

  beforeEach(() => {
    userRepository = {
      create: jest.fn(),
      findByEmail: jest.fn(),
      findById: jest.fn(),
    } as any;

    citizenRepository = {
      create: jest.fn(),
      findById: jest.fn(),
      findByCpf: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findAll: jest.fn(),
    } as any;

    passwordHasher = {
      hash: jest.fn(),
      compare: jest.fn(),
    } as any;

    citizenRegistrationService = new CitizenRegistrationService(
      userRepository,
      citizenRepository,
      passwordHasher
    );
  });

  it('should register a new citizen successfully', async () => {
    // Arrange
    const hashedPassword = 'hashed_password';
    passwordHasher.hash.mockResolvedValue(hashedPassword);

    const mockUser = new User(
      'user-id',
      new Email('john@example.com'),
      new Password(hashedPassword),
      new Date(),
      new Date()
    );

    const mockAddress = new Address({
      zipCode: '12345678',
      state: 'SP',
      city: 'São Paulo',
      district: 'Centro',
      street: 'Rua Principal',
      number: 123,
    });

    const mockCitizen = new Citizen({
      id: 'citizen-id',
      name: 'John Doe',
      cpf: new Cpf('12345678901'),
      phone: new Phone('11999999999'),
      userId: mockUser.id,
      address: mockAddress
    });

    userRepository.create.mockResolvedValue(mockUser);
    citizenRepository.create.mockResolvedValue(mockCitizen);

    const result = await citizenRegistrationService.registerNewCitizen(
      {
        email: 'john@example.com',
        password: 'password123',
      },
      {
        name: 'John Doe',
        cpf: '12345678901',
        phone: '11999999999',
        address: {
          zipCode: '12345678',
          state: 'SP',
          city: 'São Paulo',
          district: 'Centro',
          street: 'Rua Principal',
          number: 123,
        },
      }
    );

    expect(result).toEqual({ user: mockUser, citizen: mockCitizen });
    expect(passwordHasher.hash).toHaveBeenCalledWith('password123');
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
          password: 'password123',
        },
        {
          name: 'John Doe',
          cpf: '12345678901',
          phone: '11999999999',
          address: {
            zipCode: '12345678',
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
    const hashedPassword = 'hashed_password';
    passwordHasher.hash.mockResolvedValue(hashedPassword);

    const mockUser = new User(
      'user-id',
      new Email('john@example.com'),
      new Password(hashedPassword),
      new Date(),
      new Date()
    );

    userRepository.create.mockResolvedValue(mockUser);
    const error = new Error('Failed to create citizen');
    citizenRepository.create.mockRejectedValue(error);

    await expect(
      citizenRegistrationService.registerNewCitizen(
        {
          email: 'john@example.com',
          password: 'password123',
        },
        {
          name: 'John Doe',
          cpf: '12345678901',
          phone: '11999999999',
          address: {
            zipCode: '12345678',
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
