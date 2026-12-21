---
title: "Espectro 5G próprio no Brasil: o caminho pela Anatel, sem leilão"
locale: "pt-br"
description: "SLP, faixa de 3,7 GHz, custos e prazos: como empresas conseguem espectro para redes privativas no Brasil e o que muda em relação a outros países."
seoTitle: "Espectro 5G próprio no Brasil: o caminho pela Anatel"
author: "Sebastian Schweiger"
publishedAt: 2026-08-14
reviewedAt: 2026-12-21
tags: ["private-5g", "spectrum", "anatel", "brazil"]
sources: ["Anatel: espectro e redes privativas | https://www.gov.br/anatel/pt-br/regulado/espectro", "Anatel: serviços de interesse restrito, outorga | https://www.gov.br/anatel/pt-br/regulado/outorga/servico-de-interesse-restrito", "gov.br: obter autorização para o Serviço Limitado Privado, com prazo estimado | https://www.gov.br/pt-br/servicos/obter-autorizacao-para-servico-limitado-privado", "Anatel: licenciamento de estações do SLP | https://www.gov.br/anatel/pt-br/regulado/outorga/servico-limitado-privado/licenciamento-de-estacoes-slp", "Resolução Anatel 777/2025, regulamento dos serviços (cópia arquivada) | https://web.archive.org/web/20261125083641/https://informacoes.anatel.gov.br/legislacao/resolucoes/2025/2022-resolucao-777", "Ato 915/2024, requisitos técnicos (cópia arquivada) | https://web.archive.org/web/20260428164059/https://informacoes.anatel.gov.br/legislacao/atos-de-requisitos-tecnicos-de-gestao-do-espectro/2024/1920-ato-915", "Resolução Anatel 793/2026, uso de radiofrequências e PPDUR (cópia arquivada) | https://web.archive.org/web/20261211013528/https://informacoes.anatel.gov.br/legislacao/resolucoes/2026/2190-resolucao-anatel-793", "Lei 5.070/1966: valores da TFI e da TFF | https://www.planalto.gov.br/ccivil_03/leis/l5070.htm", "Mobile Time: redes celulares privativas no Brasil, agosto de 2026 | https://www.mobiletime.com.br/noticias/25/08/2026/rcps-brasil-crescem-20/"]
draft: false
---

Quando o assunto é rede privativa 5G, muita gente assume que espectro no Brasil significa leilão. Não significa. A Anatel reservou faixas específicas para uso das empresas, fora do leilão de 2021 — e o caminho até elas é um processo administrativo, não uma disputa bilionária. O mercado respondeu: um levantamento do Mobile Time contou 573 redes celulares privativas em operação ou implantação em agosto de 2026, contra 477 um ano antes.

## O que a Anatel oferece

O regime para redes próprias é o **SLP — Serviço Limitado Privado**: um serviço de telecomunicações para uso próprio da empresa ou para determinados grupos de usuários, hoje regido pela Resolução 777/2025. Para 5G, as duas faixas centrais são:

- **3.700–3.800 MHz (banda n78):** destinada ao SLP em caráter primário e sem exclusividade. O leilão de 2021 ofertou a faixa vizinha, até 3.700 MHz. É o ponto de partida da maioria dos projetos industriais.
- **27,5–27,9 GHz (mmWave, n257/n261):** para casos com necessidade extrema de capacidade, também sem leilão.

Além dessas, a lista da Anatel para o SLP inclui faixas menores para aplicações específicas, como 225–270 MHz, 1.487–1.517 MHz e trechos de 10 MHz em 2,4 GHz.

Um detalhe importante, e que diferencia o Brasil da Alemanha: a destinação é em caráter primário, mas **não exclusivo**. A autorização vale para as estações licenciadas nos locais informados, com coordenação entre usuários — não é um direito exclusivo sobre um território. O caráter de cada autorização, primário ou secundário, é definido pela Anatel.

## O caminho até a licença

1. **Outorga do SLP.** A autorização do serviço em si, solicitada eletronicamente no sistema Mosaico da Anatel. Custa R$ 20, uma única vez.
2. **Autorização de uso de radiofrequência.** Define faixa, largura de banda e prazo. Os prazos são longos — a lei permite até 20 anos, com renovação.
3. **Licenciamento das estações.** As estações-base são licenciadas individualmente; terminais móveis podem ser licenciados em bloco, com uma única licença. Os requisitos técnicos, como limites de potência e altura das antenas, estão no Ato 915/2024.
4. **Operação.** Uma rede exclusivamente para uso próprio está dispensada da proibição de interconexão com redes públicas. Se ela atende outros grupos de usuários, a proibição vale, com exceções (Resolução 777/2025, art. 58 do regulamento).

[[grafik:anatel-weg]]

Para o serviço completo, a Anatel estima de 31 a 60 dias corridos.

## Quanto custa

Três componentes, todos publicados pela Anatel:

- **TFI** (taxa de fiscalização de instalação) por estação — na casa de R$ 134 por estação-base e R$ 27 por terminal, paga no licenciamento.
- **TFF** anual, equivalente a 33% da TFI.
- **PPDUR**, o preço pelo direito de uso da radiofrequência — calculado por fórmula a partir de largura de banda, área e prazo. A Anatel disponibiliza um simulador on-line. O exemplo da própria agência: 100 MHz em 3,75 GHz, em um raio de 1 km na cidade de São Paulo, por dez anos, custam R$ 860,30.

Conforme o tipo de estação, podem se somar outras contribuições, como CFRP e Condecine. Para uma rede de campus típica, a ordem de grandeza fica em milhares a poucas dezenas de milhares de reais — quase sempre o menor item do orçamento do projeto, atrás de hardware, integração e operação.

## A alternativa: rede privativa via operadora

Claro, Vivo e TIM vendem redes privativas como produto, sobre o espectro que arremataram no leilão — com referências em indústrias como Nestlé e Gerdau. Para empresas sem equipe de rádio própria, é o caminho mais rápido. A licença SLP própria é a alternativa para quem quer soberania total: sua frequência, sua rede, seus dados. As duas rotas são legítimas; a escolha é estratégica, não técnica.

## As armadilhas que vemos na prática

**Assumir exclusividade.** A faixa de 3,7 GHz no Brasil é coordenada, não exclusiva. O RF Planning precisa considerar vizinhos — especialmente em polos industriais.

**Esquecer o licenciamento por estação.** Cada estação conta para TFI e TFF. Uma rede que cresce de 5 para 50 rádios muda de custo recorrente, e isso pertence ao business case desde o início.

**Ignorar a evolução regulatória.** As regras do SLP foram consolidadas recentemente (Resolução 777/2025, Ato 915/2024, Resolução 793/2026) e seguem evoluindo. Antes de uma decisão de investimento, vale verificar o estado atual direto na fonte.

## Conclusão

O Brasil montou um dos modelos mais acessíveis do mundo para redes privativas: espectro dedicado sem leilão, processo eletrônico e custos que não assustam. O que o modelo não entrega é exclusividade territorial — e é exatamente isso que o RF Planning precisa compensar.

Planejamos e operamos redes privativas dos dois lados do Atlântico. Se você avalia um projeto no Brasil: [vamos falar sobre o seu projeto](/pt-br/contact/).
