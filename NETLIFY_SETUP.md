# Guia de Deployment - Netlify

## ✅ Pré-requisitos

- ✅ Conta no Netlify (https://netlify.com)
- ✅ Repositório GitHub com o projeto
- ✅ Projeto Supabase configurado
- ✅ Credenciais Supabase já inseridas no código

## 📋 Passo a Passo

### 1. Preparar o Repositório GitHub

Primeiro, certifique-se de que o projeto está no seu repositório GitHub:

```bash
cd gerenciador-gastos-veiculares
git init
git add .
git commit -m "Gerenciador de Gastos Veiculares - v1.0.0"
git branch -M main
git remote add origin https://github.com/luizcsbh/vehicle-manager.git
git push -u origin main
```

### 2. Conectar no Netlify

#### Opção A: Via Netlify UI (Recomendado)

1. Acesse https://app.netlify.com
2. Clique em **"Add new site"** > **"Import an existing project"**
3. Selecione **GitHub** como provedor
4. Autorize o Netlify a acessar sua conta GitHub
5. Selecione o repositório **`luizcsbh/vehicle-manager`**
6. Clique em **"Deploy site"**

#### Opção B: Via Netlify CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Fazer login
netlify login

# Deploy
cd gerenciador-gastos-veiculares
netlify deploy --prod --dir=public
```

### 3. Configuração Automática

O Netlify lerá automaticamente:
- **`netlify.toml`** - Configurações de build
- **`public/_redirects`** - Redirects para SPA
- **Headers de segurança** - CSP, X-Frame-Options, etc.

### 4. Verificar Deploy

Após alguns minutos:

1. Acesse o link fornecido pelo Netlify (ex: `seu-site.netlify.app`)
2. Verifique se a aplicação carrega corretamente
3. Teste o login e funcionalidades
4. Verifique o console (F12) para erros

## 🔧 Configuração Adicional (Opcional)

### Configurar Domínio Personalizado

1. No Netlify Dashboard, vá para **Site settings** > **Domain management**
2. Clique em **Add custom domain**
3. Digite seu domínio (ex: `gastos-veiculares.com`)
4. Siga as instruções para configurar DNS

### Ativar HTTPS

- Netlify fornece HTTPS automaticamente via Let's Encrypt
- Verifique em **Site settings** > **Domain management** > **HTTPS**

### Configurar Redirects Adicionais

Se precisar de redirects específicos, edite `public/_redirects`:

```
# Redirecionar /dashboard para /
/dashboard /index.html 200

# Redirecionar /admin para /
/admin /index.html 200
```

## 📊 Monitoramento

### Analytics

1. Vá para **Analytics** no Netlify Dashboard
2. Visualize:
   - Visitantes únicos
   - Requisições
   - Bandwidth
   - Performance

### Logs

1. Vá para **Deploys**
2. Clique no deploy mais recente
3. Veja os logs de build e deploy

### Alertas

Configure alertas em **Site settings** > **Notifications**:
- Deploy succeeded/failed
- SSL certificate expiring
- Bandwidth threshold

## 🔒 Segurança

### Verificar Headers

Abra o DevTools (F12) > Network > clique em um arquivo > Headers:

Procure por:
- `Content-Security-Policy`
- `X-Frame-Options: SAMEORIGIN`
- `X-Content-Type-Options: nosniff`
- `X-XSS-Protection: 1; mode=block`

### Verificar HTTPS

- URL deve começar com `https://`
- Cadeado verde no navegador
- Sem avisos de segurança

## 🚀 Deploy Contínuo

O Netlify faz deploy automático quando você faz push para `main`:

```bash
# Fazer alterações
git add .
git commit -m "Descrição das mudanças"
git push origin main

# Netlify fará deploy automaticamente em ~1-2 minutos
```

## 🐛 Troubleshooting

### Erro: "Failed to deploy"

1. Verifique se `public/` existe
2. Verifique se `public/index.html` existe
3. Verifique os logs de build no Netlify
4. Tente fazer deploy novamente

### Erro: "404 Not Found"

1. Verifique se `public/_redirects` existe
2. Verifique se `netlify.toml` está correto
3. Limpe cache do navegador (Ctrl+Shift+Delete)
4. Tente em incógnito

### Erro: "Supabase connection failed"

1. Verifique se credenciais estão corretas em `supabase.js`
2. Verifique se Supabase está online
3. Verifique CORS no Supabase
4. Verifique console (F12) para erros

### Erro: "CORS error"

1. No Supabase, vá para **Settings** > **API**
2. Adicione seu domínio Netlify em **CORS**
3. Exemplo: `https://seu-site.netlify.app`

## 📈 Performance

### Otimizar

1. Comprimir imagens
2. Minificar CSS/JS
3. Usar cache headers
4. Lazy loading

### Medir

1. Netlify Analytics
2. Google PageSpeed Insights
3. WebPageTest
4. Lighthouse (DevTools)

## 🔄 Rollback

Se algo der errado:

1. Vá para **Deploys**
2. Selecione um deploy anterior
3. Clique em **Publish deploy**
4. Site voltará à versão anterior

## 📞 Suporte

### Documentação
- Netlify Docs: https://docs.netlify.com
- Supabase Docs: https://supabase.com/docs
- GitHub: https://github.com/luizcsbh/vehicle-manager

### Comunidade
- Netlify Community: https://community.netlify.com
- Supabase Community: https://discord.supabase.io

## ✅ Checklist Final

- [ ] Repositório GitHub criado e atualizado
- [ ] Netlify conectado ao GitHub
- [ ] Deploy realizado com sucesso
- [ ] Site acessível em netlify.app
- [ ] HTTPS funcionando
- [ ] Login/Registro funcionando
- [ ] Supabase conectado
- [ ] Dados sendo salvos corretamente
- [ ] Console sem erros
- [ ] Domínio personalizado (opcional)

---

**Seu site estará disponível em**: `https://seu-site.netlify.app`

**Próximas atualizações**: Faça push para `main` e o Netlify fará deploy automaticamente!
