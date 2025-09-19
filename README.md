# Electrons Amaestrados

Uma plataforma moderna e interativa para aprender eletrônica de forma prática e envolvente.

## 🚀 Características

- **Design Responsivo**: Interface adaptável para todos os dispositivos
- **Animações Suaves**: Experiência visual rica com Framer Motion
- **Cursos Interativos**: Conteúdo prático e hands-on
- **Projetos Reais**: Desenvolvimento de projetos desde o básico até sistemas complexos
- **Comunidade Ativa**: Conecte-se com outros estudantes e profissionais
- **Certificações**: Certificados reconhecidos pela indústria

## 🛠️ Tecnologias

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animações**: Framer Motion
- **Ícones**: Lucide React
- **Testes**: Jest, Testing Library
- **CI/CD**: GitHub Actions
- **Deploy**: Vercel

## 📦 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/electrons-amaestrados.git
cd electrons-amaestrados
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto em modo de desenvolvimento:
```bash
npm run dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🧪 Testes

Execute os testes:
```bash
npm test
```

Execute os testes com coverage:
```bash
npm run test:coverage
```

## 🏗️ Build

Para criar uma build de produção:
```bash
npm run build
```

Para iniciar o servidor de produção:
```bash
npm start
```

## 📋 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria uma build de produção
- `npm run start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter
- `npm test` - Executa os testes
- `npm run test:watch` - Executa os testes em modo watch
- `npm run test:coverage` - Executa os testes com relatório de coverage

## 🚀 Deploy

O projeto está configurado para deploy automático na Vercel através do GitHub Actions. 

### Configuração do Vercel

1. Crie uma conta na [Vercel](https://vercel.com)
2. Conecte seu repositório GitHub
3. Configure as seguintes variáveis de ambiente no GitHub Secrets:
   - `VERCEL_TOKEN`: Token de API da Vercel
   - `VERCEL_ORG_ID`: ID da organização na Vercel
   - `VERCEL_PROJECT_ID`: ID do projeto na Vercel

## 🎨 Estrutura do Projeto

```
electrons-amaestrados/
├── app/                    # App Router do Next.js
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página inicial
├── components/            # Componentes React
│   ├── Header.tsx         # Cabeçalho
│   ├── Hero.tsx           # Seção hero
│   ├── Features.tsx       # Seção de características
│   ├── Courses.tsx        # Seção de cursos
│   ├── Projects.tsx       # Seção de projetos
│   ├── Contact.tsx        # Seção de contato
│   └── Footer.tsx         # Rodapé
├── lib/                   # Utilitários
│   └── utils.ts           # Funções auxiliares
├── __tests__/             # Testes
├── .github/workflows/     # GitHub Actions
└── public/                # Arquivos estáticos
```

## 🎯 Funcionalidades Implementadas

### ✅ Completas
- [x] Estrutura inicial do projeto Next.js com TypeScript
- [x] Componentes principais (Header, Hero, Features, Courses, Projects, Contact, Footer)
- [x] Animações com Framer Motion
- [x] Design responsivo com Tailwind CSS
- [x] Interatividade (hover effects, scroll animations)
- [x] GitHub Actions para CI/CD
- [x] Testes com Jest e Testing Library
- [x] SEO otimizado
- [x] Performance otimizada

### 🔄 CI/CD Pipeline

O pipeline automatizado executa:
1. **Lint**: Verificação de código
2. **Testes**: Execução de testes unitários
3. **Build**: Compilação da aplicação
4. **Deploy**: Deploy automático na Vercel (apenas na branch main)

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Contato

- Email: contato@electronsamaestrados.com
- Website: [electronsamaestrados.com](https://electronsamaestrados.com)
- GitHub: [@electronsamaestrados](https://github.com/electronsamaestrados)

---

Desenvolvido com ❤️ para a comunidade de eletrônica brasileira.