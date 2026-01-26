# Gerenciador Inteligente de Gastos Veiculares

Aplicação web mobile-first para controle completo de gastos, manutenções e alertas de veículos. Desenvolvida com HTML5, CSS3, JavaScript Vanilla, Bootstrap 5 e Supabase.

## Características

- **Autenticação Automática**: Login com criação automática de conta
- **Gestão de Veículos**: CRUD completo para múltiplos veículos
- **Controle de Gastos**: Registro detalhado de todos os gastos veiculares
- **Manutenções**: Histórico e previsão de próximas manutenções
- **Alertas Automáticos**: Sistema de alertas por data e quilometragem
- **Dashboard**: Visualização de estatísticas e resumos
- **Segurança**: Row Level Security (RLS) em todas as tabelas
- **Mobile-First**: Interface responsiva para todos os dispositivos

## Tecnologias

- **Frontend**: HTML5, CSS3, JavaScript Vanilla
- **UI Framework**: Bootstrap 5
- **Backend**: Supabase (PostgreSQL + Auth + RLS)
- **Segurança**: JWT, RLS, Sanitização de inputs, Proteção contra XSS/CSRF

## Instalação

### 1. Clonar o Repositório

```bash
git clone <seu-repositorio>
cd gerenciador-gastos-veiculares
```

### 2. Configurar Supabase

Siga as instruções em `SUPABASE_SETUP.md` para:
- Criar projeto no Supabase
- Executar script SQL
- Configurar autenticação
- Copiar credenciais

### 3. Configurar Variáveis de Ambiente

Crie arquivo `.env.local` na raiz:

```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role
```

### 4. Atualizar Credenciais no JavaScript

Edite `public/assets/js/supabase.js`:

```javascript
const SUPABASE_URL = 'https://seu-projeto.supabase.co';
const SUPABASE_ANON_KEY = 'sua-chave-anon';
```

### 5. Servir a Aplicação

Use um servidor HTTP local:

```bash
# Python 3
python -m http.server 8000 --directory public

# Node.js
npx http-server public

# PHP
php -S localhost:8000 -t public
```

Acesse: `http://localhost:8000`

## Estrutura de Arquivos

```
gerenciador-gastos-veiculares/
├── public/
│   ├── index.html
│   ├── assets/
│   │   ├── css/
│   │   │   └── style.css
│   │   └── js/
│   │       ├── supabase.js
│   │       ├── auth.js
│   │       ├── app.js
│   │       ├── vehicles.js
│   │       ├── expenses.js
│   │       └── maintenances.js
├── database.sql
├── SUPABASE_SETUP.md
└── README.md
```

## Uso

### Login

1. Acesse a aplicação
2. Digite seu email e senha
3. Se não tiver conta, será criada automaticamente

### Dashboard

Visualize:
- Total de gastos
- Gastos do mês atual
- Alertas pendentes
- Manutenções registradas
- Últimos gastos e veículos

### Veículos

- **Novo**: Clique em "Novo Veículo"
- **Editar**: Clique no botão editar
- **Deletar**: Clique no botão deletar

Campos: Nome, Marca, Modelo, Ano, Placa, KM Atual, Tipo de Combustível

### Gastos

- **Novo**: Clique em "Novo Gasto"
- **Editar**: Clique no botão editar
- **Deletar**: Clique no botão deletar

Tipos: Combustível, Manutenção, Seguro, IPVA, Licenciamento, Reparo, Limpeza, Estacionamento, Pedágio, Outro

### Manutenções

- **Novo**: Clique em "Nova Manutenção"
- **Editar**: Clique no botão editar
- **Deletar**: Clique no botão deletar

Tipos: Troca de Óleo, Filtro de Ar, Velas, Freios, Pneus, Alinhamento, Bateria, Correia, Revisão Completa, Outro

Configure próxima manutenção por KM ou Data para gerar alertas automáticos.

### Alertas

- Visualize todos os alertas
- Marque como lido
- Deletar alertas

Alertas são gerados automaticamente quando:
- Próxima manutenção por KM é atingida
- Data de próxima manutenção chega

## Segurança

### Implementações

- **Row Level Security (RLS)**: Cada usuário vê apenas seus dados
- **JWT**: Autenticação segura via Supabase
- **Sanitização**: Proteção contra XSS
- **Validação**: Validação de inputs no frontend e backend
- **HTTPS**: Recomendado em produção
- **CSP**: Content Security Policy configurada

### Boas Práticas

- Nunca compartilhe suas credenciais Supabase
- Use HTTPS em produção
- Mantenha as chaves seguras
- Revise as políticas RLS regularmente

## API Supabase

### Tabelas

| Tabela | Descrição |
|--------|-----------|
| profiles | Dados do usuário |
| vehicles | Veículos cadastrados |
| expenses | Registro de gastos |
| maintenances | Histórico de manutenções |
| alerts | Alertas do sistema |

### Triggers

- `update_*_updated_at`: Atualiza timestamp automaticamente
- `update_vehicle_km_from_expense`: Atualiza KM ao registrar gasto
- `update_vehicle_km_from_maintenance`: Atualiza KM ao registrar manutenção
- `generate_maintenance_alerts`: Gera alertas automáticos
- `create_user_profile`: Cria perfil ao registrar usuário

## Troubleshooting

### Erro: "Falha ao conectar com Supabase"

- Verifique as credenciais em `supabase.js`
- Confirme que o projeto Supabase está ativo
- Verifique a conexão de internet

### Erro: "Usuário não autorizado"

- Verifique se o RLS está ativo em todas as tabelas
- Confirme que as políticas foram criadas corretamente
- Faça logout e login novamente

### Dados não aparecem

- Verifique se você está logado
- Confirme que os dados pertencem ao seu usuário
- Verifique o console do navegador para erros

### Erro de CORS

- Verifique as configurações CORS do Supabase
- Confirme que a URL da aplicação está autorizada

## Desenvolvimento

### Adicionar Nova Funcionalidade

1. Crie a função no `supabase.js`
2. Adicione a UI no arquivo correspondente
3. Atualize o `app.js` se necessário
4. Teste completamente

### Modificar Estilos

- Edite `public/assets/css/style.css`
- Use variáveis CSS definidas no `:root`
- Mantenha design mobile-first

### Adicionar Novos Tipos

Edite os `<select>` nos modais para adicionar novos tipos de gastos ou manutenções.

## Performance

- Carregamento rápido: ~100KB total
- Sem dependências externas pesadas
- Caching automático do navegador
- Lazy loading de dados

## Suporte

Para problemas ou sugestões:

1. Verifique o console do navegador (F12)
2. Consulte a documentação do Supabase
3. Revise o arquivo `SUPABASE_SETUP.md`

## Licença

MIT

## Autor

Desenvolvido como aplicação web segura e funcional para gestão de gastos veiculares.

---

**Versão**: 1.0.0  
**Última Atualização**: 2026-01-26
