# Guia de Testes - Gerenciador de Gastos Veiculares

## Testes Manuais

### 1. Autenticação

#### Login Automático
- [ ] Acessar aplicação
- [ ] Inserir email válido e senha
- [ ] Verificar se conta é criada automaticamente
- [ ] Verificar se usuário é redirecionado para dashboard
- [ ] Verificar se email aparece na sidebar

#### Login Existente
- [ ] Fazer logout
- [ ] Fazer login com mesma conta
- [ ] Verificar se dados são carregados corretamente

#### Validações
- [ ] Email inválido mostra erro
- [ ] Senha vazia mostra erro
- [ ] Senha com menos de 6 caracteres mostra erro

### 2. Veículos

#### Criar Veículo
- [ ] Clique em "Novo Veículo"
- [ ] Preencha todos os campos
- [ ] Clique em "Criar Veículo"
- [ ] Veículo aparece na lista
- [ ] Dados estão corretos

#### Editar Veículo
- [ ] Clique em editar veículo
- [ ] Modifique dados
- [ ] Clique em "Atualizar"
- [ ] Verificar se mudanças foram salvas

#### Deletar Veículo
- [ ] Clique em deletar
- [ ] Confirme exclusão
- [ ] Veículo desaparece da lista

#### Validações
- [ ] Nome vazio mostra erro
- [ ] Marca vazia mostra erro
- [ ] Ano inválido mostra erro
- [ ] Placa vazia mostra erro

### 3. Gastos

#### Criar Gasto
- [ ] Clique em "Novo Gasto"
- [ ] Selecione veículo
- [ ] Selecione tipo de gasto
- [ ] Preencha descrição e valor
- [ ] Clique em "Criar Gasto"
- [ ] Gasto aparece na lista

#### Editar Gasto
- [ ] Clique em editar gasto
- [ ] Modifique dados
- [ ] Clique em "Atualizar"
- [ ] Verificar se mudanças foram salvas

#### Deletar Gasto
- [ ] Clique em deletar
- [ ] Confirme exclusão
- [ ] Gasto desaparece da lista

#### Validações
- [ ] Veículo vazio mostra erro
- [ ] Tipo vazio mostra erro
- [ ] Valor zero/negativo mostra erro
- [ ] Data vazia mostra erro

### 4. Manutenções

#### Criar Manutenção
- [ ] Clique em "Nova Manutenção"
- [ ] Selecione veículo
- [ ] Selecione tipo
- [ ] Preencha descrição, custo e KM
- [ ] Preencha próxima manutenção (opcional)
- [ ] Clique em "Criar Manutenção"
- [ ] Manutenção aparece na lista

#### Próxima Manutenção
- [ ] Registre manutenção com próxima data
- [ ] Verifique se alerta foi criado
- [ ] Alerta aparece em "Alertas"

#### Editar Manutenção
- [ ] Clique em editar
- [ ] Modifique dados
- [ ] Clique em "Atualizar"
- [ ] Verificar se mudanças foram salvas

#### Deletar Manutenção
- [ ] Clique em deletar
- [ ] Confirme exclusão
- [ ] Manutenção desaparece da lista

### 5. Dashboard

#### Estatísticas
- [ ] Total de gastos está correto
- [ ] Gastos do mês está correto
- [ ] Alertas pendentes mostra número correto
- [ ] Manutenções registradas está correto

#### Cards de Resumo
- [ ] Veículos cadastrados mostra lista
- [ ] Últimos gastos mostra gastos recentes
- [ ] Alertas recentes mostra alertas não lidos

#### Atualização
- [ ] Adicione novo gasto
- [ ] Retorne ao dashboard
- [ ] Verifique se total foi atualizado

### 6. Alertas

#### Visualizar Alertas
- [ ] Clique em "Alertas"
- [ ] Alertas não lidos aparecem primeiro
- [ ] Alertas lidos aparecem abaixo

#### Marcar como Lido
- [ ] Clique em "Marcar como lido"
- [ ] Alerta move para seção de lidos
- [ ] Contador de alertas diminui

#### Deletar Alerta
- [ ] Clique em deletar
- [ ] Confirme exclusão
- [ ] Alerta desaparece

### 7. Navegação

#### Sidebar
- [ ] Todos os links funcionam
- [ ] Link ativo está destacado
- [ ] Sidebar fecha em mobile

#### Responsividade
- [ ] Layout funciona em desktop
- [ ] Layout funciona em tablet
- [ ] Layout funciona em mobile
- [ ] Botões são clicáveis em mobile

### 8. Segurança

#### Isolamento de Dados
- [ ] Crie conta A com dados
- [ ] Crie conta B
- [ ] Verifique se conta B não vê dados de A
- [ ] Faça logout e login novamente
- [ ] Dados persistem corretamente

#### Validação de Inputs
- [ ] Tente injetar HTML em campo de texto
- [ ] Verifique se HTML é escapado
- [ ] Tente injetar SQL
- [ ] Verifique se não há erro de SQL injection

#### Sessão
- [ ] Faça login
- [ ] Abra em outra aba
- [ ] Verifique se está logado em ambas
- [ ] Faça logout em uma aba
- [ ] Verifique se deslogou em ambas

## Testes de Performance

### Carregamento
- [ ] Página carrega em menos de 3 segundos
- [ ] Sem erros no console
- [ ] Todos os assets carregam

### Responsividade
- [ ] Cliques respondem imediatamente
- [ ] Modais abrem/fecham suavemente
- [ ] Transições são fluidas

### Banco de Dados
- [ ] Queries executam rapidamente
- [ ] Sem timeout
- [ ] Sem erros de conexão

## Testes de Compatibilidade

### Navegadores
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Dispositivos
- [ ] Desktop (1920x1080)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)
- [ ] Mobile grande (414x896)

## Testes de Integração

### Fluxo Completo
1. [ ] Criar conta
2. [ ] Adicionar veículo
3. [ ] Registrar gasto
4. [ ] Registrar manutenção
5. [ ] Verificar dashboard
6. [ ] Verificar alertas
7. [ ] Fazer logout
8. [ ] Fazer login novamente
9. [ ] Verificar se dados persistem

## Checklist de Qualidade

- [ ] Sem erros no console
- [ ] Sem avisos de segurança
- [ ] Sem links quebrados
- [ ] Sem imagens faltando
- [ ] Sem typos
- [ ] Mensagens claras
- [ ] Cores consistentes
- [ ] Espaçamento consistente
- [ ] Fontes legíveis
- [ ] Contraste adequado

## Testes de Acessibilidade

- [ ] Navegação por teclado funciona
- [ ] Tab order está correto
- [ ] Botões têm labels
- [ ] Cores não são única forma de comunicação
- [ ] Contraste de cores adequado
- [ ] Textos alternativos para ícones

## Testes de Erro

### Tratamento de Erros
- [ ] Erro de conexão mostra mensagem
- [ ] Erro de autenticação mostra mensagem
- [ ] Erro de validação mostra mensagem
- [ ] Erro de servidor mostra mensagem

### Recuperação
- [ ] Após erro, aplicação continua funcional
- [ ] Dados não são perdidos
- [ ] Usuário pode tentar novamente

## Relatório de Testes

### Template
```
Data: __/__/____
Testador: _______________
Navegador: _______________
Dispositivo: _______________

Testes Realizados:
- [ ] Autenticação
- [ ] Veículos
- [ ] Gastos
- [ ] Manutenções
- [ ] Dashboard
- [ ] Alertas
- [ ] Navegação
- [ ] Segurança

Bugs Encontrados:
1. _________________
2. _________________

Observações:
_________________

Status: [ ] Aprovado [ ] Com Problemas
```

## Automação de Testes

### Exemplo com Selenium
```python
from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
driver.get("http://localhost:8000")

# Teste de login
email_input = driver.find_element(By.ID, "email")
email_input.send_keys("test@example.com")

password_input = driver.find_element(By.ID, "password")
password_input.send_keys("password123")

login_btn = driver.find_element(By.ID, "loginBtn")
login_btn.click()

# Verificar se redirecionou para dashboard
assert "Dashboard" in driver.page_source

driver.quit()
```

## Checklist Final

- [ ] Todos os testes manuais passaram
- [ ] Sem erros de console
- [ ] Sem avisos de segurança
- [ ] Performance aceitável
- [ ] Compatibilidade confirmada
- [ ] Acessibilidade verificada
- [ ] Documentação atualizada
- [ ] Pronto para produção

---

**Versão**: 1.0.0
