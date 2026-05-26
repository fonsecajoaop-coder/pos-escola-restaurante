# POS Escola Restaurante

Aplicação web local para treinar fluxos de POS de restauração com formandos.

## Arrancar

Online:

```text
https://fonsecajoaop-coder.github.io/pos-escola-restaurante/
```

Local:

```bash
node server.mjs
```

Depois abre:

```text
http://localhost:4173
```

Para repor os dados de demonstração pela URL:

```text
http://localhost:4173/?reset=1
```

## Inclui

- Mapa de sala com mesas, estados, tempo de ocupação e totais.
- Abertura rápida por duplo clique na mesa.
- Ecrã inicial para escolher funcionário antes de entrar no POS.
- Pedido táctil por categorias e produtos.
- Subfamílias visíveis no POS depois de escolher a família.
- Pedidos de takeaway, delivery próprio e canal simulado tipo Uber Eats.
- Dois ecrãs de preparação separados: cozinha e bar, com temporizadores e botão de pronto.
- Pagamento simulado, divisão, descontos e recibo sem valor fiscal.
- Caixa com movimentos, fecho e totais esperados.
- Gestão simples de produtos, mesas, equipa e configurações.
- Famílias e subfamílias de produtos, com criação e edição.
- Relatórios de vendas por resumo, produto, família, subfamília, método de pagamento, empregado, IVA e documentos.
- Filtros de relatórios por intervalo de dias e tipo de documento.
- Consulta de documentos emitidos simulados com pesquisa por documento, cliente ou NIF.
- Documentos simulados de abertura e fecho de caixa com resumo de turno, documentos emitidos, meios de pagamento, movimentos e IVA por taxa.
- Exportação de relatórios em CSV, Excel `.xls` e impressão/guardar como PDF.
- Histórico de vendas de demonstração desde o início do ano.
- Emissão simulada de documentos portugueses: FS, FT, FR, RC, NC, ND e PF.

Esta app é apenas para formação. Não substitui um POS certificado e não faz comunicação à AT, SAF-T, impressão fiscal ou integração TPA.
