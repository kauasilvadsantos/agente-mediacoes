# Agente de Mediações

[![Testes](https://github.com/kauasilvadsantos/agente-mediacoes/actions/workflows/testes.yml/badge.svg)](https://github.com/kauasilvadsantos/agente-mediacoes/actions/workflows/testes.yml)

Escreve rascunhos de defesa para devoluções contestadas em marketplace. Quem atende conta o que chegou, recebe três opções, revisa e envia. Feito para o pós-venda da Z4 Auto Peças.

![O caso de um lado e os rascunhos do outro, com dados de exemplo e os textos de reserva](docs/caso.webp)

**Nesta página:** [o problema](#o-problema) · [o que faz](#o-que-faz) · [como funciona](#como-funciona) · [decisões](#decisões) · [instalar e usar](#instalar-e-usar) · [organização](#organização-do-código) · [testes](#testes) · [segurança](#segurança)

## O problema

A peça voltou trocada, quebrada ou nem voltou. Para contestar, a loja tem um campo de 320 caracteres e precisa ser formal, clara e baseada em prova. Escrever uma por uma, do zero, toma tempo, e o texto varia com quem escreve.

## O que faz

- Três rascunhos por caso, cada um com um caminho: Compra Garantida, logística e pedido de evidências.
- Diz em que regra e em que fato cada texto se apoia, e o risco de ser negado.
- Adapta o argumento ao tipo de envio: **Coleta** (transporte oficial) ou **Full** (estoque do marketplace).
- Conta os caracteres e copia com um clique.
- Biblioteca de textos prontos, com `{SKU}` e `{VALOR}` trocados na hora.
- Histórico com busca e situação: aguardando, ganho ou perdido.

## Como funciona

```mermaid
sequenceDiagram
    participant P as Quem atende
    participant S as Servidor
    participant G as Gemini
    P->>S: envio, SKU, valor e o que chegou
    S->>G: pedido com as regras e o relato
    G-->>S: três opções em JSON
    S->>S: confere limite e contagem
    S-->>P: rascunhos
    P->>P: revisa, edita e envia
    Note over S,G: Sem chave ou com falha,<br>saem textos montados com o caso
```

## Decisões

**Quem garante os 320 caracteres é o código.** O modelo erra a conta. O servidor corta na última palavra que cabe e conta de novo, em vez de confiar no número que veio.

**O pedido proíbe inventar.** O texto sai só do relato. Nada de fato novo, prova que não existe ou acusação ao comprador.

**Nada é enviado sozinho.** A ferramenta escreve; a decisão e o envio são de quem atende.

**Falhou a IA, o trabalho continua.** Os textos de reserva usam os mesmos dados e respeitam o mesmo limite.

**Sem banco de dados nesta versão.** O histórico fica no navegador de quem usa. Dado de disputa só pode ir para a nuvem com login, e esta versão pública não tem.

## Instalar e usar

Precisa de Node 20 ou mais novo e, se quiser usar a IA, de uma chave do [Google AI Studio](https://aistudio.google.com).

```bash
git clone https://github.com/kauasilvadsantos/agente-mediacoes
cd agente-mediacoes
npm install
cp .env.example .env.local
npm run dev
```

Abra `http://localhost:3000`.

| Variável | Para quê | Precisa? |
| --- | --- | --- |
| `GEMINI_API_KEY` | chave da API | não; sem ela saem os textos de reserva |
| `GEMINI_MODEL` | trocar o modelo | não |
| `PORT` | trocar a porta, que é 3000 | não |

| Comando | O que faz |
| --- | --- |
| `npm run dev` | abre para desenvolver |
| `npm test` | roda os testes |
| `npm run lint` | confere os tipos |
| `npm run build` e `npm start` | gera e abre a versão final |

### A rota

`POST /api/generate-defense`

```json
{
  "logisticsType": "COLETA",
  "sku": "EX-001",
  "refundValue": "R$ 500,00",
  "sellerDefenses": "A caixa voltou com outro objeto dentro, com peso diferente do enviado."
}
```

Devolve `options`, com `title`, `strategy`, `text`, `risk`, `charCount` e `explanation`.

## Organização do código

```
server.ts               servidor e rota
server/defesas.ts       pedido ao modelo, limite e textos de reserva
src/
  App.tsx               junta as partes da tela
  useMediador.ts        estado e ações
  guardado.ts           o que fica salvo no navegador
  dados.ts, tipos.ts    exemplos, textos prontos e tipos
  telas/                cabeçalho, abas, casos e textos prontos
tests/defesas.test.ts   limite, contagem e reserva
```

## Testes

`npm test` confere que texto comprido é cortado em palavra inteira, que a contagem é a do texto e não a do modelo, que resposta vazia vira erro e que a reserva respeita o limite. No GitHub, cada envio também confere os tipos e gera a versão final.

## Segurança

- A chave do Gemini fica só no servidor.
- O servidor não registra o conteúdo dos casos.
- Não há login. Rode no computador ou na rede da empresa, não em endereço aberto.
- Os casos de exemplo são inventados.

---

Desenvolvido por [Kauã Silva Santos](https://kauasilvadsantos.github.io/portfolio/#mediacoes) com React, TypeScript, Express, Tailwind e Google Gemini

[Portfólio](https://kauasilvadsantos.github.io/portfolio/) · [LinkedIn](https://www.linkedin.com/in/kau%C3%A3-santos-730109321/) · [Outros projetos](https://github.com/kauasilvadsantos)
