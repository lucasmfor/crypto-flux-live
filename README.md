# CryptoDash

Dashboard de criptomoedas em tempo real: ticker animado, capitalização e volume globais, destaque do Bitcoin, cards das principais moedas com minigráficos, gráfico de preço por período (1H a 1A), índice de medo e ganância e maiores altas e quedas.

**Stack:** Vite, React, TypeScript, Tailwind CSS, shadcn/ui, Recharts.

## Rodar

```bash
npm install
npm run dev          # dados reais da API CoinGecko
npm run dev:demo     # modo demonstração (cotações simuladas)
```

## Modo demonstração

`npm run build:demo` gera em `dist/` a versão de portfólio (`VITE_DEMO=1`, em `.env.demo`):

- **nenhuma chamada externa**: preços, volumes, gráficos e o índice de medo e ganância vêm de um mercado simulado em `src/demo/mockMarket.ts` (passeio aleatório a partir de valores de referência, atualizado a cada 5 s);
- 15 moedas, com ícones gerados localmente;
- faixa "Ambiente de demonstração · Cotações simuladas", selo "Dados fictícios" na barra e aviso no rodapé;
- paleta do portfólio (laranja e azul-noite). Ganho e perda continuam verde e vermelho.

Para publicar em hospedagem estática: comando de build `npm run build:demo`, pasta de saída `dist`.
