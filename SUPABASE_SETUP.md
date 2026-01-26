# Setup Supabase - Gerenciador Inteligente de Gastos Veiculares

## 1. Criar Projeto Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Clique em "New Project"
3. Preencha os dados:
   - **Name**: gerenciador-gastos-veiculares
   - **Database Password**: Gere uma senha forte
   - **Region**: Escolha a região mais próxima
4. Clique em "Create new project"

## 2. Executar Script SQL

1. Após criar o projeto, vá para "SQL Editor"
2. Clique em "New Query"
3. Cole todo o conteúdo do arquivo `database.sql`
4. Clique em "Run"

## 3. Configurar Autenticação

1. Vá para "Authentication" > "Providers"
2. Habilite "Email"
3. Configure as opções:
   - Enable email confirmations: OFF (para desenvolvimento)
   - Autoconfirm users: ON

## 4. Copiar Credenciais

1. Vá para "Settings" > "API"
2. Copie:
   - **Project URL**: Será usado como `SUPABASE_URL`
   - **anon key**: Será usado como `SUPABASE_ANON_KEY`
   - **service_role key**: Será usado como `SUPABASE_SERVICE_ROLE_KEY`

## 5. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role
```

## 6. Verificar RLS

1. Vá para "Authentication" > "Policies"
2. Verifique se todas as policies foram criadas corretamente
3. Cada tabela deve ter policies para SELECT, INSERT, UPDATE, DELETE

## 7. Testar Conexão

Abra o console do navegador e execute:

```javascript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'https://vkxqhzzmixydkjokeqhq.supabase.co',
  'sua-chave-anon'
)

const { data, error } = await supabase.auth.getSession()
console.log(data, error)
```

## Estrutura de Dados

### profiles
- id (UUID, PK)
- email (TEXT, UNIQUE)
- full_name (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### vehicles
- id (UUID, PK)
- user_id (UUID, FK)
- name (TEXT)
- brand (TEXT)
- model (TEXT)
- year (INTEGER)
- plate (TEXT)
- current_km (INTEGER)
- fuel_type (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### expenses
- id (UUID, PK)
- user_id (UUID, FK)
- vehicle_id (UUID, FK)
- type (TEXT)
- description (TEXT)
- amount (DECIMAL)
- expense_date (DATE)
- km_at_expense (INTEGER)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### maintenances
- id (UUID, PK)
- user_id (UUID, FK)
- vehicle_id (UUID, FK)
- type (TEXT)
- description (TEXT)
- cost (DECIMAL)
- maintenance_date (DATE)
- km_at_maintenance (INTEGER)
- next_maintenance_km (INTEGER)
- next_maintenance_date (DATE)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### alerts
- id (UUID, PK)
- user_id (UUID, FK)
- vehicle_id (UUID, FK)
- alert_type (TEXT)
- title (TEXT)
- description (TEXT)
- due_date (DATE)
- due_km (INTEGER)
- is_read (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

## Triggers Automáticos

1. **update_*_updated_at**: Atualiza timestamp em todas as tabelas
2. **update_vehicle_km_from_expense**: Atualiza km do veículo ao registrar despesa
3. **update_vehicle_km_from_maintenance**: Atualiza km do veículo ao registrar manutenção
4. **generate_maintenance_alerts**: Gera alertas automáticos para manutenções
5. **create_user_profile**: Cria perfil automaticamente ao registrar usuário

## Segurança

- ✅ Row Level Security (RLS) ativo em todas as tabelas
- ✅ Políticas com auth.uid() para isolamento de dados
- ✅ Nenhuma credencial hardcoded
- ✅ Proteção contra XSS, CSRF, SQL Injection
