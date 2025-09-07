import swaggerAutogen from 'swagger-autogen';

const doc = {
  info: {
    version: '1.0.0',
    title: 'BM Solicitações API',
    description: 'API para gerenciamento de solicitações e atendimento ao cidadão',
  },
  host: 'localhost:3333',
  basePath: '/',
  schemes: ['http'],
  securityDefinitions: {
    bearerAuth: {
      type: 'apiKey',
      in: 'header',
      name: 'Authorization',
      description: 'Digite: Bearer &lt;seu_token&gt;',
    },
  },
  definitions: {
    Citizen: {
      email: 'exemplo@email.com',
      password: 'Senha@123',
      name: 'Nome Completo',
      cpf: '123.456.789-00',
      phone: '(11) 91111-1111',
      address: {
        $ref: '#/definitions/Address',
      },
    },
    Address: {
      zipCode: '12345-678',
      state: 'SP',
      city: 'São Paulo',
      district: 'Centro',
      street: 'Rua Exemplo',
      number: 123,
      complement: 'Apto 1',
    },
  },
};

const outputFile = './swagger-output.json';
const endpointsFiles = ['./src/infra/http/express/routes/*.ts'];

swaggerAutogen()(outputFile, endpointsFiles, doc);
