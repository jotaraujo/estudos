# Exercícios de TypeScript

Os 100 exercícios têm o mesmo número no banco "Exercícios de TypeScript" do Notion.

## Estrutura

Este é um único projeto (com `package.json`, `tsconfig.json` e Vitest). Os exercícios ficam em `src/`, uma pasta por exercício: `NNN-slug-do-exercicio`, com `NNN` igual ao número do Notion, em 3 dígitos.

```
typescript/
├── package.json
├── tsconfig.json
└── src/
    ├── 001-slug-do-exercicio/
    │   ├── index.ts
    │   ├── index.test.ts      # quando fizer sentido testar
    │   └── README.md          # nos exercícios teóricos
    └── ...
```

Se o exercício for só teórico, basta o `README.md` com a sua resposta.

## Comandos

```
npm install                          # uma vez
npm run ex -- src/001-slug/index.ts  # roda um exercício com tsx
npm test                             # roda todos os testes
npx vitest src/001-slug              # roda o teste de um exercício
npm run typecheck                    # checa os tipos sem gerar arquivos
```

O `tsc` só checa os tipos (`noEmit`): nenhum `.js` é gerado ao lado dos `.ts`.
