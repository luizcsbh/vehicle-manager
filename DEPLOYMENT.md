# Guia de Implantação - Gerenciador de Gastos Veiculares

## Opções de Deployment

### 1. Netlify (Recomendado)

#### Pré-requisitos
- Conta no Netlify
- Repositório GitHub com o projeto

#### Passos

1. **Conectar GitHub**
   - Acesse netlify.com
   - Clique em "New site from Git"
   - Selecione seu repositório

2. **Configurar Build**
   - Build command: (deixe vazio)
   - Publish directory: `public`

3. **Variáveis de Ambiente**
   - Vá para Site settings > Build & deploy > Environment
   - Adicione:
     ```
     VITE_SUPABASE_URL=https://seu-projeto.supabase.co
     VITE_SUPABASE_ANON_KEY=sua-chave-anon
     ```

4. **Deploy**
   - Clique em "Deploy site"
   - Seu site estará disponível em `seu-site.netlify.app`

### 2. Vercel

#### Pré-requisitos
- Conta no Vercel
- Repositório GitHub

#### Passos

1. **Importar Projeto**
   - Acesse vercel.com
   - Clique em "New Project"
   - Selecione seu repositório GitHub

2. **Configurar**
   - Framework: Other
   - Root Directory: (deixe vazio)
   - Build Command: (deixe vazio)
   - Output Directory: `public`

3. **Environment Variables**
   - Adicione as mesmas variáveis do Netlify

4. **Deploy**
   - Clique em "Deploy"

### 3. GitHub Pages

#### Pré-requisitos
- Repositório GitHub público

#### Passos

1. **Ativar GitHub Pages**
   - Vá para Settings > Pages
   - Source: Deploy from a branch
   - Branch: main
   - Folder: /(root)

2. **Configurar**
   - Crie arquivo `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy
        run: |
          mkdir -p build
          cp -r public/* build/
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./build
```

3. **Deploy**
   - Push para main
   - GitHub Pages fará o deploy automaticamente

### 4. Servidor Próprio (VPS/Dedicated)

#### Pré-requisitos
- Servidor com Node.js ou Python
- Domínio configurado
- SSL/HTTPS

#### Passos

1. **Clonar Repositório**
```bash
git clone seu-repositorio
cd gerenciador-gastos-veiculares
```

2. **Instalar Servidor Web**

**Opção A: Node.js + Express**
```bash
npm init -y
npm install express
```

Criar `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

**Opção B: Python**
```bash
cd public
python3 -m http.server 8000
```

**Opção C: Nginx**
```nginx
server {
    listen 80;
    server_name seu-dominio.com;

    root /var/www/gerenciador-gastos-veiculares/public;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

3. **Configurar SSL**
```bash
sudo certbot certonly --standalone -d seu-dominio.com
```

4. **Iniciar Serviço**

Com systemd:
```bash
sudo nano /etc/systemd/system/gastos-veiculares.service
```

```ini
[Unit]
Description=Gerenciador de Gastos Veiculares
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/gerenciador-gastos-veiculares
ExecStart=/usr/bin/node /var/www/gerenciador-gastos-veiculares/server.js
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl start gastos-veiculares
sudo systemctl enable gastos-veiculares
```

### 5. Docker

#### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY public /app/public
COPY server.js /app/

RUN npm install express

EXPOSE 3000

CMD ["node", "server.js"]
```

#### Build e Run
```bash
docker build -t gastos-veiculares .
docker run -p 3000:3000 -e VITE_SUPABASE_URL=... -e VITE_SUPABASE_ANON_KEY=... gastos-veiculares
```

## Configuração de Domínio

### Apontar Domínio

1. **Acesse seu registrador de domínio**
2. **Altere os registros DNS**
3. **Adicione CNAME ou A record** conforme instruções da plataforma

### SSL/HTTPS

- Netlify: Automático
- Vercel: Automático
- GitHub Pages: Automático
- Servidor próprio: Use Let's Encrypt

## Variáveis de Ambiente em Produção

Sempre configure:
```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon
```

**Nunca** exponha `SUPABASE_SERVICE_ROLE_KEY` no frontend.

## Monitoramento

### Verificar Status
- Netlify: Dashboard
- Vercel: Analytics
- GitHub Pages: Actions
- Servidor próprio: Logs do serviço

### Logs
```bash
# Node.js
pm2 logs

# Nginx
tail -f /var/log/nginx/error.log

# Systemd
journalctl -u gastos-veiculares -f
```

## Backup

### Supabase
- Backups automáticos diários
- Retenção: 7 dias (gratuito)
- Retenção: 30 dias (pago)

### Exportar Dados
```sql
-- No Supabase SQL Editor
SELECT * FROM vehicles;
SELECT * FROM expenses;
SELECT * FROM maintenances;
SELECT * FROM alerts;
```

## Performance

### Otimizações
- Minificar CSS/JS
- Comprimir imagens
- Cache de navegador
- CDN para assets

### Monitoramento
- Lighthouse
- WebPageTest
- Sentry (erros)
- Analytics

## Segurança em Produção

1. **HTTPS Obrigatório**
   - Redirecionar HTTP → HTTPS

2. **Headers de Segurança**
```nginx
add_header X-Content-Type-Options "nosniff";
add_header X-Frame-Options "SAMEORIGIN";
add_header X-XSS-Protection "1; mode=block";
add_header Referrer-Policy "strict-origin-when-cross-origin";
```

3. **CSP (Content Security Policy)**
```
Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.jsdelivr.net https://js.supabase.co; style-src 'self' https://cdn.jsdelivr.net 'unsafe-inline'; img-src 'self' data: https:;
```

4. **Rate Limiting**
   - Implementar no servidor
   - Proteger contra brute force

5. **Validação**
   - Validar inputs no backend
   - Sanitizar outputs

## Troubleshooting

### Erro 404
- Verificar se `index.html` está sendo servido
- Configurar fallback para `index.html`

### CORS Error
- Verificar configurações Supabase
- Adicionar domínio às origens permitidas

### Variáveis Não Carregam
- Verificar nomes das variáveis
- Reconstruir/redeploy
- Limpar cache do navegador

### Banco de Dados Lento
- Verificar índices
- Otimizar queries
- Aumentar recursos Supabase

## Rollback

Se algo der errado:

**Netlify/Vercel**: Clique em versão anterior
**GitHub Pages**: Revert commit
**Servidor próprio**: Git revert + restart

## Próximos Passos

1. Testar completamente em produção
2. Monitorar performance
3. Coletar feedback de usuários
4. Implementar melhorias
5. Manter backups regulares

---

**Versão**: 1.0.0
