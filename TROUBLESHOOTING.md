# Guia de Solução de Problemas

## Erro: "use client" com metadata export

### Sintoma
\`\`\`
You are attempting to export "metadata" from a component marked with "use client"

Import traces:
  ./src/app/page.tsx [Client Component Browser]
  ./app/page.tsx [Client Component Browser]
\`\`\`

### Causa
Você tem arquivos duplicados em dois locais:
- `app/page.tsx` (antigo, na raiz)
- `src/app/page.tsx` (novo, correto)

O Next.js está encontrando ambos os arquivos e causando conflito.

### Solução

**Passo 1:** Verifique se existe um diretório `app/` na raiz do projeto:
\`\`\`bash
ls -la
\`\`\`

**Passo 2:** Se existir, delete o diretório `app/` da raiz:
\`\`\`bash
rm -rf app/
\`\`\`

**Passo 3:** Limpe o cache do Next.js:
\`\`\`bash
rm -rf .next
\`\`\`

**Passo 4:** Reinstale as dependências:
\`\`\`bash
pnpm install
\`\`\`

**Passo 5:** Execute o projeto:
\`\`\`bash
pnpm dev
\`\`\`

## Erro: Module not found

### Sintoma
\`\`\`
Module not found: Can't resolve '@/components/...'
\`\`\`

### Solução

Verifique se o `tsconfig.json` tem a configuração correta de paths:

\`\`\`json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
\`\`\`

## Erro: Tailwind CSS não funciona

### Sintoma
As classes do Tailwind não estão sendo aplicadas.

### Solução

1. Verifique se o `postcss.config.mjs` está correto:
\`\`\`js
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
\`\`\`

2. Certifique-se de que `@tailwindcss/postcss` está instalado:
\`\`\`bash
pnpm add -D @tailwindcss/postcss
\`\`\`

## Erro: Imagens não carregam

### Sintoma
Imagens aparecem quebradas ou não carregam.

### Solução

1. Verifique se as imagens estão no diretório `public/`
2. Use caminhos relativos à raiz: `/images/boat.jpg`
3. Nunca use `../` para imagens no `public/`

## Build falha no Vercel

### Sintoma
O build funciona localmente mas falha no Vercel.

### Solução

1. Certifique-se de que todas as variáveis de ambiente estão configuradas no Vercel
2. Verifique se não há imports de arquivos que não existem
3. Execute `pnpm build` localmente para reproduzir o erro

## Performance lenta em desenvolvimento

### Sintoma
O servidor de desenvolvimento está lento.

### Solução

1. Limpe o cache:
\`\`\`bash
rm -rf .next
\`\`\`

2. Reinicie o servidor:
\`\`\`bash
pnpm dev
\`\`\`

3. Se o problema persistir, verifique se há muitos arquivos sendo observados

## Ainda com problemas?

Se nenhuma dessas soluções funcionou:

1. Delete `node_modules` e `.next`:
\`\`\`bash
rm -rf node_modules .next
\`\`\`

2. Reinstale tudo:
\`\`\`bash
pnpm install
\`\`\`

3. Execute novamente:
\`\`\`bash
pnpm dev
\`\`\`

Se o problema persistir, verifique:
- Versão do Node.js (deve ser >= 18.17.0)
- Versão do pnpm
- Logs de erro completos no terminal
