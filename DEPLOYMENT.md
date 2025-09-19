# Guia de Deploy - Electrons Amaestrados

## 🚀 Deploy na Vercel

### Pré-requisitos
1. Conta na [Vercel](https://vercel.com)
2. Repositório no GitHub
3. Tokens de API configurados

### Configuração do GitHub Secrets

No seu repositório GitHub, vá em **Settings > Secrets and variables > Actions** e adicione:

```
VERCEL_TOKEN=seu_token_da_vercel
VERCEL_ORG_ID=seu_org_id_da_vercel  
VERCEL_PROJECT_ID=seu_project_id_da_vercel
```

### Como obter os tokens:

1. **VERCEL_TOKEN**: 
   - Vá para [Vercel Dashboard](https://vercel.com/account/tokens)
   - Crie um novo token de API

2. **VERCEL_ORG_ID**:
   - Vá para [Vercel Teams](https://vercel.com/teams)
   - Copie o ID da sua organização

3. **VERCEL_PROJECT_ID**:
   - Crie um projeto na Vercel
   - Copie o Project ID das configurações

### Deploy Automático

O deploy automático está configurado através do GitHub Actions. Toda vez que você fizer push para a branch `main`, o pipeline irá:

1. ✅ Executar lint
2. ✅ Executar testes
3. ✅ Fazer build da aplicação
4. ✅ Deploy automático na Vercel

### Deploy Manual

Se preferir fazer deploy manual:

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

## 🔧 Comandos Úteis

```bash
# Desenvolvimento local
npm run dev

# Build de produção
npm run build

# Executar testes
npm test

# Lint
npm run lint

# Deploy na Vercel
vercel --prod
```

## 📊 Monitoramento

Após o deploy, você pode monitorar:
- Performance na dashboard da Vercel
- Logs de erro
- Analytics de uso
- Métricas de Core Web Vitals

## 🌐 URLs

- **Produção**: https://electrons-amaestrados.vercel.app
- **Preview**: https://electrons-amaestrados-git-main.vercel.app
- **Dashboard**: https://vercel.com/dashboard

## 🆘 Troubleshooting

### Problemas Comuns

1. **Build falha**: Verifique se todos os testes estão passando
2. **Deploy falha**: Verifique se os secrets estão configurados corretamente
3. **Imagens não carregam**: Verifique se as URLs das imagens estão corretas

### Suporte

Para problemas técnicos, consulte:
- [Documentação da Vercel](https://vercel.com/docs)
- [GitHub Actions](https://docs.github.com/en/actions)
- [Next.js](https://nextjs.org/docs)