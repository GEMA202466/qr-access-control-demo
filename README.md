# QR Access Control - Sistema de Controle de Acesso via QR Code

Site demonstrativo do sistema completo de controle de acesso via QR Code com rastreamento GPS e analytics em tempo real.

## 🚀 Funcionalidades

### Landing Page
- Hero section impactante com gradiente azul/roxo
- 6 cards de features principais
- Seção de estatísticas
- Design moderno e responsivo

### Demo Interativa
Fluxo completo em 3 etapas:
1. **Cadastro** - Email, telefone e WhatsApp com captura de GPS
2. **Validação** - Código de 6 dígitos enviado por email
3. **Sucesso** - Confirmação e exibição dos dados registrados

### Dashboard de Analytics
- Cards de estatísticas (Total de Acessos, Visitantes Únicos, Localizações)
- Placeholder para mapa interativo (Google Maps API)
- Histórico detalhado de acessos
- Exportação para CSV

## 🛠️ Tecnologias

- **React** 19.1.0
- **Vite** 6.3.5
- **Tailwind CSS** 4.0.13
- **shadcn/ui** - Componentes UI
- **Lucide React** - Ícones
- **Framer Motion** - Animações

## 📦 Instalação

```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm run dev

# Build para produção
pnpm run build

# Preview do build
pnpm run preview
```

## 🌐 Deploy na Vercel

Este projeto está configurado para deployment automático na Vercel.

### Opção 1: Via Interface da Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Importe o repositório do GitHub
4. A Vercel detectará automaticamente as configurações
5. Clique em "Deploy"

### Opção 2: Via Vercel CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer deploy
vercel

# Deploy em produção
vercel --prod
```

## 📁 Estrutura do Projeto

```
qr-access-control-demo/
├── src/
│   ├── components/
│   │   └── ui/          # Componentes shadcn/ui
│   ├── hooks/           # Custom hooks
│   ├── lib/             # Utilitários
│   ├── App.jsx          # Componente principal
│   ├── App.css          # Estilos globais
│   └── main.jsx         # Entry point
├── public/              # Arquivos estáticos
├── index.html           # HTML principal
├── package.json         # Dependências
├── vite.config.js       # Configuração do Vite
└── vercel.json          # Configuração do Vercel
```

## 🎨 Design

O site utiliza um design system moderno com:
- **Cores primárias**: Azul (#3B82F6) e Roxo (#8B5CF6)
- **Tipografia**: System fonts otimizadas
- **Componentes**: shadcn/ui com Tailwind CSS
- **Ícones**: Lucide React
- **Animações**: Transições suaves e micro-interações

## 📱 Responsividade

O site é totalmente responsivo e otimizado para:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🔗 Links Úteis

- [Documentação do React](https://react.dev)
- [Documentação do Vite](https://vitejs.dev)
- [Documentação do Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Lucide Icons](https://lucide.dev)

## 📄 Licença

Desenvolvido para QR Builder Pro - Sistema de Controle de Acesso via QR Code

---

© 2025 QR Access Control - Todos os direitos reservados

