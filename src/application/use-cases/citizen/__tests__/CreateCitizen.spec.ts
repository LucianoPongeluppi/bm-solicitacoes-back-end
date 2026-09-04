import { CreateCitizen } from '../CreateCitizen';
import { CitizenRegistrationService } from '@/domain/services/CitizenRegistrationService';
import { Citizen } from '@/domain/entities/Citizen';
import { User } from '@/domain/entities/User';
import { Email } from '@/domain/value-objects/Email';
import { Password } from '@/domain/value-objects/Password';
import { Cpf } from '@/domain/value-objects/Cpf';
import { PhoneVO } from '@/domain/value-objects/Phone';
import { Address } from '@/domain/entities/Address';
import { UserType } from '@/domain/enums/UserType';

describe('CreateCitizen', () => {
  let createCitizen: CreateCitizen;
  let citizenRegistrationService: CitizenRegistrationService;

  beforeEach(() => {
    citizenRegistrationService = {
      registerNewCitizen: jest.fn(),
    } as unknown as CitizenRegistrationService;

    createCitizen = new CreateCitizen(citizenRegistrationService);
  });

  it('should create a new citizen successfully', async () => {
    const mockUser = new User({
      id: 'user-id',
      email: new Email('john@example.com'),
      password: new Password('Strong@123'),
      userType: UserType.CITIZEN,
    });

    if (!mockUser?.id) {
      throw new Error('User ID is missing');
    }

    const mockAddress = new Address({
      id: 'address-id',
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

    const createCitizenDTO = {
      email: 'john@example.com',
      password: 'Strong@123',
      name: 'John Doe',
      cpf: '832.830.480-53',
      phone: '(11) 99999-9999',
      userId: 'user-id',
      address: {
        zipCode: '08695-430',
        state: 'SP',
        city: 'São Paulo',
        district: 'Centro',
        street: 'Rua Principal',
        number: 123,
      },
    };

    (citizenRegistrationService.registerNewCitizen as jest.Mock).mockResolvedValue({
      user: mockUser,
      citizen: mockCitizen,
    });

    const result = await createCitizen.execute(createCitizenDTO);

    expect(result).toBe(mockCitizen);
    expect(citizenRegistrationService.registerNewCitizen).toHaveBeenCalledWith(
      {
        email: createCitizenDTO.email,
        password: createCitizenDTO.password,
        userType: UserType.CITIZEN,
      },
      {
        name: createCitizenDTO.name,
        cpf: createCitizenDTO.cpf,
        phone: createCitizenDTO.phone,
        address: createCitizenDTO.address,
      }
    );
  });

  it('should throw an error if registration service fails', async () => {
    const createCitizenDTO = {
      email: 'john@example.com',
      password: 'Strong@123',
      name: 'John Doe',
      cpf: '832.830.480-53',
      phone: '(11) 99999-9999',
      userId: 'user-id',
      address: {
        zipCode: '12345678',
        state: 'SP',
        city: 'São Paulo',
        district: 'Centro',
        street: 'Rua Principal',
        number: 123,
      },
    };

    const error = new Error('Registration failed');
    (citizenRegistrationService.registerNewCitizen as jest.Mock).mockRejectedValue(error);

    await expect(createCitizen.execute(createCitizenDTO)).rejects.toThrow('Registration failed');
  });
});
