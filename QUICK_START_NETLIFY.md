# ⚡ Quick Start - Deploy no Netlify em 5 Minutos

## 🚀 Instruções Rápidas

### 1. Fazer Push para GitHub

```bash
cd gerenciador-gastos-veiculares
git add .
git commit -m "Pronto para Netlify"
git push origin main
```

### 2. Acessar Netlify

1. Vá para https://app.netlify.com
2. Clique em **"Add new site"** > **"Import an existing project"**
3. Selecione **GitHub**
4. Autorize e selecione **`luizcsbh/vehicle-manager`**
5. Clique em **"Deploy site"**

### 3. Aguardar Deploy

- Netlify fará deploy automaticamente
- Levará ~1-2 minutos
- Você receberá um link como `seu-site.netlify.app`

### 4. Testar

1. Acesse o link fornecido
2. Teste login/registro
3. Teste criar veículo
4. Verifique console (F12) para erros

## ✅ Pronto!

Seu site está online! 🎉

- **URL**: `https://seu-site.netlify.app`
- **HTTPS**: Automático ✅
- **Deploy Contínuo**: Ativado ✅
- **Atualizações**: Push para `main` = Deploy automático ✅

## 🔧 Próximas Etapas (Opcional)

### Configurar Domínio Personalizado
- Netlify Dashboard > Domain management > Add custom domain

### Ativar Notificações
- Netlify Dashboard > Notifications > Configure

### Monitorar Performance
- Netlify Dashboard > Analytics

## 📞 Problemas?

1. Verifique os logs: **Deploys** > clique no deploy > **Deploy log**
2. Limpe cache: Ctrl+Shift+Delete
3. Tente em incógnito
4. Verifique console (F12)

---

**Mais detalhes**: Leia `NETLIFY_SETUP.md`
