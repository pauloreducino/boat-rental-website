# Boat Rental - Site de Aluguel de Lanchas

Site profissional de aluguel de lanchas, iates e catamarãs construído com Next.js 16, TypeScript, Tailwind CSS e pnpm.

## 🚀 Tecnologias

- **Next.js 16** (App Router) - Framework React com SSR e SSG
- **TypeScript 5.7** - Tipagem estática
- **Tailwind CSS 4.0** - Framework CSS utility-first
- **React Hook Form + Zod** - Validação de formulários
- **Framer Motion** - Animações suaves
- **Lucide React** - Ícones modernos
- **next-sitemap** - Geração automática de sitemap
- **Resend** - Envio de emails transacionais

## 📦 Instalação

### Pré-requisitos

- Node.js >= 18.17.0
- pnpm >= 8.0.0

### Passo a passo

1. Clone o repositório:
\`\`\`bash
git clone <repository-url>
cd boat-rental-site
\`\`\`

2. Instale as dependências:
\`\`\`bash
pnpm install
\`\`\`

3. Configure as variáveis de ambiente:
\`\`\`bash
cp .env.example .env.local
\`\`\`

Edite `.env.local` com suas configurações:
- `NEXT_PUBLIC_BASE_URL`: URL de produção
- `CONTACT_EMAIL`: Email para receber reservas
- `RESEND_API_KEY`: Chave da API Resend (opcional para MVP)

4. Execute o servidor de desenvolvimento:
\`\`\`bash
pnpm dev
\`\`\`

Acesse [http://localhost:3000](http://localhost:3000)

## ⚠️ Solução de Problemas Comuns

### Erro: "use client" com metadata export

**Sintoma:**
\`\`\`
You are attempting to export "metadata" from a component marked with "use client"
Import traces:
  ./src/app/page.tsx [Client Component Browser]
  ./app/page.tsx [Client Component Browser]
\`\`\`

**Causa:** Você tem arquivos duplicados em `app/` e `src/app/`

**Solução:**
\`\`\`bash
# 1. Delete o diretório app/ da raiz (se existir)
rm -rf app/

# 2. Limpe o cache do Next.js
rm -rf .next

# 3. Reinstale as dependências
pnpm install

# 4. Execute o projeto
pnpm dev
\`\`\`

### Erro: Module not found

**Sintoma:** `Module not found: Can't resolve '@/components/...'`

**Solução:** Verifique se o `tsconfig.json` tem:
\`\`\`json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
\`\`\`

### Tailwind CSS não funciona

**Solução:**
\`\`\`bash
# Certifique-se de que @tailwindcss/postcss está instalado
pnpm add -D @tailwindcss/postcss

# Limpe o cache
rm -rf .next

# Reinicie o servidor
pnpm dev
\`\`\`

Para mais problemas, consulte [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

## 🏗️ Estrutura do Projeto

\`\`\`
src/
├── app/                    # App Router (páginas e rotas)
│   ├── layout.tsx         # Layout raiz
│   ├── page.tsx           # Página inicial
│   ├── fleet/             # Listagem de frota
│   ├── boat/[slug]/       # Detalhes da embarcação
│   ├── about/             # Sobre nós
│   └── not-found.tsx      # Página 404
├── components/            # Componentes React
│   ├── ui/               # Componentes base (Button, Input, etc)
│   ├── layout/           # Header, Footer
│   ├── home/             # Componentes da home
│   └── fleet/            # Componentes da frota
├── lib/                  # Utilitários e helpers
│   ├── data/            # Dados mockados
│   ├── seo/             # Helpers de SEO e JSON-LD
│   └── utils.ts         # Funções utilitárias
└── hooks/               # Custom React hooks
    └── use-theme.ts     # Hook de tema dark/light
\`\`\`

## 🎨 Design System

### Cores (CSS Variables)

O tema utiliza variáveis CSS para suportar modo claro/escuro:

- `--bg`: Background principal
- `--fg`: Foreground (texto principal)
- `--primary`: Cor primária da marca
- `--accent`: Cor de destaque
- `--muted`: Backgrounds secundários
- `--border`: Bordas

### Tipografia

- Font: Geist (via next/font)
- Escala: text-sm, text-base, text-lg, text-xl, text-2xl, etc.
- Line-height: leading-relaxed para legibilidade

### Componentes

Todos os componentes seguem padrões de acessibilidade (WCAG 2.2 AA):
- Navegação por teclado
- ARIA labels apropriados
- Contraste de cores adequado
- Focus visible

## 📱 Responsividade

Design mobile-first com breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## ⚡ Performance

### Otimizações Implementadas

- ✅ next/image com AVIF/WebP
- ✅ Code splitting automático
- ✅ Lazy loading de componentes
- ✅ Preconnect para recursos externos
- ✅ Font optimization com next/font
- ✅ CSS-in-JS evitado (Tailwind puro)

### Targets Lighthouse

- Performance: ≥ 95
- Accessibility: ≥ 90
- Best Practices: ≥ 95
- SEO: 100

## 🔍 SEO

### Implementações

- ✅ Metadata por página
- ✅ Open Graph e Twitter Cards
- ✅ Sitemap.xml automático
- ✅ Robots.txt
- ✅ JSON-LD (Organization, WebSite, BreadcrumbList, Product)
- ✅ Canonical URLs
- ✅ Semantic HTML

### Validação

Teste os schemas JSON-LD em:
https://search.google.com/test/rich-results

## ♿ Acessibilidade

### Checklist WCAG 2.2 AA

- ✅ Navegação por teclado completa
- ✅ Focus visible em todos os elementos interativos
- ✅ ARIA labels e roles apropriados
- ✅ Contraste de cores ≥ 4.5:1
- ✅ Textos alternativos em imagens
- ✅ Skip to main content link
- ✅ Suporte a prefers-reduced-motion
- ✅ Formulários com labels e mensagens de erro

## 🧪 Scripts

\`\`\`bash
# Desenvolvimento
pnpm dev

# Build de produção
pnpm build

# Iniciar servidor de produção
pnpm start

# Linting
pnpm lint

# Type checking
pnpm type-check
\`\`\`

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecte seu repositório no Vercel
2. Configure as variáveis de ambiente
3. Deploy automático em cada push

### Variáveis de Ambiente (Produção)

- `NEXT_PUBLIC_BASE_URL`: URL do domínio
- `CONTACT_EMAIL`: Email de contato
- `RESEND_API_KEY`: Chave da API Resend

## 📋 Roadmap

### MVP (Atual)
- ✅ Home com hero e busca rápida
- ✅ Listagem de frota com filtros
- ✅ Páginas de detalhes
- ✅ Tema claro/escuro
- ✅ SEO técnico completo
- ✅ Acessibilidade WCAG 2.2 AA

### Próximas Funcionalidades
- [ ] Fluxo de reserva completo (multi-step)
- [ ] Integração com calendário de disponibilidade
- [ ] Sistema de pagamento (Stripe)
- [ ] Área do cliente
- [ ] Sistema de avaliações
- [ ] Blog/Notícias
- [ ] Integração com CMS (Sanity/Contentful)
- [ ] Testes E2E (Playwright)
- [ ] i18n (pt-BR/en-US)

## 📄 Licença

Este projeto é privado e proprietário.

## 🤝 Suporte

Para dúvidas ou suporte, entre em contato:
- Email: contato@example.com
- Website: https://example.com
