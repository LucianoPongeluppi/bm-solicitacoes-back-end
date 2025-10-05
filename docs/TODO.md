# Lista de Tarefas

## 📋 Pendentes
- [ ] Implementar testes unitários para Requests e Plantations
- [ ] Implementar testes unitários para Categories e CropTypes
- [ ] Criar documentação do projeto
- [ ] Adicionar swagger nas rotas
- [ ] Master ver problema de Requests/Plantations sem Site (problema da latitude/longitude)
- [ ] Identificar plantação por lote - (tipo de cultura, data e local) - gerar automaticamente

## ✅ Concluídas
- [x] Criar entidades, repositórios, DTOs e use cases
- [x] Implementar CRUD completo de User
- [x] Implementar CRUD completo de Citizens
- [x] Implementar CRUD completo de Requests
- [x] Implementar CRUD básico de Plantations
- [x] Implementar CRUD básico de CropTypes
- [x] Implementar CRUD básico de Categories
- [x] Adicionar refreshToken na autenticação
- [x] Verificar tipo de usuário por token (Master ou Citizen)
- [x] Criar end point "user/me" (que retorna todas as informações do usuário logado)
- [x] Retornar entidade Site na Request
- [x] Soft delete de usuário
- [x] Alterar senha do usuário
- [x] Implementar CRUD de termos de uso e política de privacidade
- [x] Completar use cases de Plantation (FindById, Update, Delete)
- [x] Ajustar rotas para receber query params ao invés de path params
- [x] Pegar o usuário pelo token
- [x] Adicionar validações nos endpoints
- [x] Alterar atributos de colheita para uma Entidade de colheitas
- [x] Lançar erro ao alterar a senha (quando a senha atual estiver errada)
- [x] Verificar cpf e lançar erro
- [x] Adicionar status a plantação ("Em andamento" e "Finalizada")
- [x] Retornar nome no findAllRequests
- [x] Retornar isActive no usuário
- [x] CropType/Categoria ordenar por A-Z e filtrar por nome e paginar
- [x] Adicionar provider de enviar e-mail de recuperação de senha (Brevo) 
- [x] Paginar rotas master
- [x] Mapa com agricultores apenas (filtrar por tipo de plantação, quantidade de trabalhadores, problemas)
- [x] Rota para finalizar plantação
- [x] Dashboard (gráfico de linha por tipo de cultura, por área de plantação, área total x área de plantação)

## 🚀 Próximos Passos
- [ ] Revisar código/testar fluxo completo


## ➕ Adicionais
- [ ] KML
- [ ] Novo usuário - estudante da FATEC (alguma forma de comunicação entre ele e o agricultor)
