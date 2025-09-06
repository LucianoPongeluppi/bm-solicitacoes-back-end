# BM Solicitações API

API para gerenciamento de solicitações e atendimento ao cidadão.

## Tecnologias

- Node.js
- TypeScript
- Express
- Prisma
- PostgreSQL
- Jest
- Docker
- Redis
- Swagger

## Pré-requisitos

- Node.js 18+
- Docker e Docker Compose
- PostgreSQL (ou usar Docker)
- Redis (ou usar Docker)

## Configuração

1. Clone o repositório:
\`\`\`bash
git clone https://github.com/LucianoPongeluppi/bm-solicitacoes-back-end.git
cd bm-solicitacoes-back-end
\`\`\`

2. Instale as dependências:
\`\`\`bash
npm install
\`\`\`

3. Configure as variáveis de ambiente:
\`\`\`bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
\`\`\`

4. Inicie os serviços com Docker:
\`\`\`bash
npm run docker:up
\`\`\`

5. Execute as migrations:
\`\`\`bash
npx prisma migrate dev
\`\`\`

6. Execute os seeds:
\`\`\`bash
npm run seed
\`\`\`

## Desenvolvimento

Para iniciar o servidor em modo desenvolvimento:
\`\`\`bash
npm run dev
\`\`\`

## Testes

Para executar os testes:
\`\`\`bash
npm test
\`\`\`

Para executar os testes com coverage:
\`\`\`bash
npm run test:coverage
\`\`\`

## Documentação

A documentação da API está disponível em:
- Swagger UI: http://localhost:3333/api-docs

## Scripts Disponíveis

- \`npm run dev\`: Inicia o servidor em modo desenvolvimento
- \`npm run build\`: Compila o projeto
- \`npm start\`: Inicia o servidor em produção
- \`npm test\`: Executa os testes
- \`npm run docker:up\`: Inicia os containers Docker
- \`npm run docker:down\`: Para os containers Docker
- \`npm run seed\`: Executa os seeds do banco de dados

## Estrutura do Projeto

```
src/
├── application/     # Casos de uso e DTOs
├── domain/         # Entidades, repositories e regras de negócio
├── infra/          # Implementações de infraestrutura
├── shared/         # Código compartilhado
└── config/         # Configurações
```

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (\`git checkout -b feature/nome-da-feature\`)
3. Faça commit das mudanças (\`git commit -am 'Adiciona nova feature'\`)
4. Faça push para a branch (\`git push origin feature/nome-da-feature\`)
5. Crie um Pull Request

## Licença

Este projeto está licenciado sob a licença ISC.
