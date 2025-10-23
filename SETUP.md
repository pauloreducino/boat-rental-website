# 🚨 INSTRUÇÕES DE CONFIGURAÇÃO IMPORTANTES

## Problema: Erro "use client" com metadata

Se você está vendo este erro:
\`\`\`
You are attempting to export "metadata" from a component marked with "use client"
\`\`\`

**CAUSA:** Você tem arquivos duplicados no seu projeto - existe tanto `app/` quanto `src/app/`.

## ✅ SOLUÇÃO (Siga exatamente nesta ordem):

### 1. Feche o servidor de desenvolvimento
Pressione `Ctrl+C` no terminal onde o `pnpm dev` está rodando.

### 2. Verifique se existe um diretório `app/` na raiz
Abra o explorador de arquivos do VS Code e procure por:
\`\`\`
boat-rental-site/
├── app/          ← SE ESTE EXISTIR, DELETE!
├── src/
│   └── app/      ← Este é o correto, mantenha!
├── public/
├── package.json
└── ...
\`\`\`

### 3. Delete o diretório `app/` da raiz (se existir)
**No Windows (PowerShell ou CMD):**
\`\`\`bash
rmdir /s /q app
\`\`\`

**No Mac/Linux:**
\`\`\`bash
rm -rf app
\`\`\`

**Ou pelo VS Code:**
- Clique com botão direito na pasta `app/` (na raiz)
- Selecione "Delete"
- Confirme a exclusão

### 4. Limpe o cache do Next.js
\`\`\`bash
rmdir /s /q .next
\`\`\`

Ou no Mac/Linux:
\`\`\`bash
rm -rf .next
\`\`\`

### 5. Reinstale as dependências (opcional, mas recomendado)
\`\`\`bash
pnpm install
\`\`\`

### 6. Inicie o servidor novamente
\`\`\`bash
pnpm dev
\`\`\`

### 7. Abra o navegador
Acesse `http://localhost:3000`

---

## 📁 Estrutura Correta do Projeto

Seu projeto deve ter APENAS esta estrutura:

\`\`\`
boat-rental-site/
├── src/
│   ├── app/              ← Páginas Next.js aqui
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── about/
│   │   ├── boat/
│   │   ├── contact/
│   │   ├── faq/
│   │   └── fleet/
│   ├── components/       ← Componentes React aqui
│   │   ├── home/
│   │   ├── layout/
│   │   ├── ui/
│   │   └── ...
│   ├── lib/              ← Utilitários e dados
│   └── hooks/            ← Custom hooks
├── public/               ← Imagens e assets
├── package.json
├── next.config.mjs
├── tsconfig.json
└── ...
\`\`\`

**NÃO deve existir:**
- ❌ `app/` na raiz do projeto
- ❌ `components/` na raiz do projeto
- ❌ `lib/` na raiz do projeto

---

## 🆘 Ainda com problemas?

Se após seguir todos os passos acima o erro persistir:

1. **Verifique se realmente deletou a pasta `app/` da raiz:**
   \`\`\`bash
   dir app
   \`\`\`
   Deve retornar "File Not Found" ou "O sistema não pode encontrar o arquivo especificado"

2. **Verifique se o arquivo `src/app/page.tsx` NÃO tem "use client":**
   Abra `src/app/page.tsx` e confirme que a primeira linha NÃO é `"use client"`

3. **Limpe tudo e comece do zero:**
   \`\`\`bash
   rmdir /s /q node_modules
   rmdir /s /q .next
   pnpm install
   pnpm dev
   \`\`\`

---

## ✨ O que esperar quando funcionar

Quando tudo estiver correto, você verá:
- ✅ Servidor rodando em `http://localhost:3000`
- ✅ Página inicial com hero animado
- ✅ Seção de busca rápida
- ✅ Barcos em destaque
- ✅ Depoimentos de clientes
- ✅ Todas as páginas funcionando (Home, Frota, Sobre, FAQ, Contato)
