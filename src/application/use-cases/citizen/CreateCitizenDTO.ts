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
    number: number;
    complement?: string | null;
  };
};