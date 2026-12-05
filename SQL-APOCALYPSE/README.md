# SQL Apocalypse — Estação Aurora

Jogo educativo de SQL para navegador, desenvolvido com HTML, CSS, JavaScript e SQLite via SQL.js.

## Requisitos
- Navegador moderno (Chrome, Edge, Firefox ou equivalente).
- Para a primeira abertura, conexão com a internet, pois o `index.html` carrega SQL.js de uma CDN.
- Para executar sem internet, siga a seção **Modo offline**.

## Como executar
1. Extraia o ZIP.
2. Abra a pasta `SQL-APOCALYPSE`.
3. Abra `index.html` no navegador. Se o navegador bloquear recursos locais, use um servidor estático local (por exemplo, a extensão Live Server do VS Code).
4. Na primeira execução online, aguarde a inicialização do banco.

## Modo offline (dependência SQL.js)
A distribuição deste pacote referencia SQL.js 1.11.0 pela CDN cdnjs. Para funcionamento sem internet:
1. Baixe `sql-asm-memory-growth.js` da distribuição SQL.js 1.11.0.
2. Coloque o arquivo em `lib/`.
3. No `index.html`, substitua a tag CDN por `<script src="lib/sql-asm-memory-growth.js"></script>`.
5. Sirva a pasta localmente. Para cache offline persistente, configure um servidor local ou hospede uma vez e instale os recursos no navegador.

## Estrutura
- `index.html`: interface principal.
- `css/style.css`: identidade visual responsiva.
- `js/database.js`: inicialização SQL.js, esquema e dados fictícios.
- `js/missions.js`: narrativa, tutoriais, dicas e validação das missões.
- `js/game.js`: estado, XP, níveis, salvamento e proteção de consultas.
- `js/script.js`: interação e renderização.
- `database/schema.sql`: esquema relacional de referência.
- `assets/`: espaço para artes e sons adicionais.

## Mecânicas implementadas
- Terminal SQLite real para consultas na campanha e sandbox.
- Oito missões narrativas em três capítulos.
- Tutoriais e três dicas progressivas por missão.
- Verificação de objetivo por padrões de consulta SQL.
- XP, patentes, indicadores do abrigo e insígnias.
- Histórico de consultas.
- Salvamento automático no localStorage.
- Exportação e importação de partida JSON.
- Sandbox separado da campanha.
- Bloqueio de comandos de escrita e comandos estruturais na campanha.
- Layout responsivo para desktop e celular.

## Segurança e limitações
Este é um protótipo educativo local. O filtro de comandos da campanha é uma proteção de interface, não uma barreira de segurança para dados sensíveis. O sandbox é intencionalmente isolado do banco da campanha. Não utilize dados pessoais reais.

As missões da primeira versão usam validação por padrões SQL para verificar a estrutura esperada. Em versões futuras, a validação pode comparar os resultados semânticos das consultas com resultados de referência, aceitando soluções SQL equivalentes.

Os 240 moradores são representados por 20 registros fictícios exemplares nesta versão inicial. A base pode ser ampliada para conter 240 pessoas individualizadas em uma atualização posterior.

## Créditos
Projeto acadêmico fictício. Personagens, abrigo, organizações e registros são inventados.

## Atualizações da versão 1.1
- Banco com 240 moradores individualizados (antes eram 20).
- Missões 2 e 6 corrigidas (os dados anteriores impediam a solução).
- Validação agora compara o **resultado** da consulta com o esperado, aceitando soluções SQL equivalentes (apelidos, ordem das colunas de filtro etc.), além de exigir a técnica ensinada na missão.
- Insígnia "Cirurgião de Dados" e a taxa de eficiência passam a contar consultas bem-sucedidas.
- Efeitos sonoros simples (botão ♫ liga/desliga).
- SQL.js passa a usar a versão asm.js (`sql-asm-memory-growth.js`), que não precisa do arquivo .wasm e funciona hospedada.
