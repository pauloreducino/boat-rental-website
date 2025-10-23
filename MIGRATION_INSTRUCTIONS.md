# Instruções de Migração

## Problema: Conflito de Diretórios

Se você está vendo o erro:
\`\`\`
You are attempting to export "metadata" from a component marked with "use client"
\`\`\`

Isso significa que você tem arquivos duplicados em dois locais:
- `app/` (diretório antigo na raiz)
- `src/app/` (diretório novo correto)

## Solução

**Delete o diretório `app/` da raiz do projeto.**

O projeto agora usa a estrutura `src/app/` conforme as especificações. Todos os arquivos devem estar dentro de `src/`.

### Estrutura Correta:
\`\`\`
boat-rental-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── fleet/
│   │   ├── boat/
│   │   ├── about/
│   │   ├── contact/
│   │   └── faq/
│   ├── components/
│   └── lib/
├── public/
├── next.config.mjs
└── package.json
\`\`\`

### Passos:

1. **Faça backup** (se necessário) dos arquivos em `app/`
2. **Delete** o diretório `app/` da raiz
3. **Execute** `pnpm dev` novamente

Todos os arquivos corretos já estão em `src/app/`.
