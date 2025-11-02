export type CreateCitizenDTO = {
  email: string;
  password: string;
  name: string;
  cpf: string;
  phone: string;
  userId: string;
  address: {
    zipCode: string;
    state: string;
    city: string;
    district: string;
    street: string;
    number: number | null;
    complement?: string | null;
  };
};

export type UpdateCitizenDTO = Partial<Omit<CreateCitizenDTO, 'email' | 'password' | 'userId'>>;
