---
title: "Seu próprio espectro 5G na Alemanha: o que o pedido envolve"
locale: "pt-br"
description: "Licenças locais de 5G em 3,7–3,8 GHz são concedidas mediante pedido, sem leilão. O que solicitar, quanto custa e o que a autorização não resolve."
seoTitle: "Espectro 5G próprio na Alemanha: pedido e custos"
author: "Sebastian Schweiger"
publishedAt: 2026-10-02
reviewedAt: 2026-12-21
tags: ["private-5g", "spectrum", "campus-network", "germany"]
sources: ["Bundesnetzagentur: redes locais, visão geral e formulários (em alemão) | https://www.bundesnetzagentur.de/lokalesbreitband", "Bundesnetzagentur: regras administrativas para 3.700–3.800 MHz (PDF, em inglês) | https://www.bundesnetzagentur.de/SharedDocs/Downloads/EN/Areas/Telecommunications/Companies/TelecomRegulation/FrequencyManagement/FrequencyAssignment/LocalBroadband3,7GHz.pdf?__blob=publicationFile", "Bundesnetzagentur: detentores de autorizações em 3,7 GHz, novembro de 2025 (PDF, em alemão) | https://www.bundesnetzagentur.de/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/OffentlicheNetze/LokaleNetze/Zuteilungsinhaber3,7GHz.pdf", "Regulamento de taxas de espectro (BGebV-FreqZut), itens B.0.10 e B.0.11 (em alemão) | https://www.gesetze-im-internet.de/bnetzafreqzutbgebv/anlage.html", "§ 91 TKG: autorização e prazo de seis semanas (em alemão) | https://www.gesetze-im-internet.de/tkg_2021/__91.html", "§ 102 TKG: revogação (em alemão) | https://www.gesetze-im-internet.de/tkg_2021/__102.html", "Contribuições de proteção do espectro (FSBeitrV, em alemão) | https://www.gesetze-im-internet.de/fsbeitrv/", "Bundesnetzagentur: regras administrativas para 26 GHz (PDF, em alemão) | https://www.bundesnetzagentur.de/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/OffentlicheNetze/LokaleNetze/Verwaltungsvorschrift26GHz_pdf.pdf"]
draft: false
---

A Alemanha concede parte da faixa de 3,7 GHz a empresas mediante pedido. Não há leilão, e quem tem um terreno pode obter uma autorização para uma rede nesse terreno. Nosso [artigo em inglês sobre CBRS nos EUA](/en/blog/private-5g-spectrum/) descreve um modelo em que é possível entrar no ar sem pedir nada. Este artigo trata do modelo alemão.

O processo existe desde o fim de 2019. Na lista da agência reguladora alemã (Bundesnetzagentur) de novembro de 2025 constam 484 pedidos e 484 autorizações.

## O que se pode solicitar

A faixa vai de 3.700 a 3.800 MHz. É possível solicitar de 10 a 100 MHz, em passos de 10 MHz, para uma área definida e por até dez anos, no máximo até o fim de 2040. A largura de banda solicitada deve corresponder ao que a rede precisa.

A autorização está vinculada ao terreno e é voltada a redes não públicas para a própria operação. Um serviço móvel para o público em geral não é a finalidade. Se você quer atender também inquilinos ou prestadores de serviço no local, esclareça isso com a Bundesnetzagentur antes do pedido. Parques industriais, áreas de feiras e terrenos agrícolas e florestais estão incluídos. O espectro é concedido de forma neutra em relação à tecnologia, e no próprio terreno você tem liberdade para planejar a rede.

## Quem pode solicitar

É preciso ter um direito sobre o terreno: propriedade, outro direito de uso, como aluguel ou arrendamento, ou uma autorização de quem detém um desses direitos. Vários proprietários de um mesmo parque industrial também podem pedir em conjunto para a área inteira. Verifique se o seu direito dura tanto quanto a autorização solicitada. Uma autorização de dez anos em um terreno alugado por cinco é um problema a resolver antes do pedido.

## Quanto custa

A taxa segue uma fórmula publicada. Largura de banda, duração e área entram no cálculo, e a área urbanizada e de transporte custa seis vezes mais por quilômetro quadrado do que as demais, porque exige mais coordenação com os vizinhos.

Taxa em euros = 1.000 + B × t × 5 × (6 × a1 + a2)

B é a largura de banda em MHz, t a duração em anos, a1 a área urbanizada e de transporte em quilômetros quadrados e a2 todas as outras áreas.

[[grafik:gebuehr]]

Um exemplo: 100 MHz por dez anos em um terreno com 0,5 km² de área urbanizada resultam em 16.000 euros. Um caso menor, 50 MHz por cinco anos em 0,2 km², resulta em 2.500 euros.

Essas são só as taxas únicas de espectro. Podem se somar contribuições anuais pelo uso do espectro e por compatibilidade eletromagnética. Para redes locais, elas ficaram em zero euro de 2019 a 2023, e valores mais novos ainda não tinham sido publicados em dezembro de 2026. RF Planning, Core Network, dispositivos e operação são pagos à parte.

## Como solicitar

Os pedidos são enviados por e-mail à Bundesnetzagentur, com os formulários dela. Fazem parte do pedido um conceito de uso do espectro, a comprovação do seu direito sobre o terreno e uma declaração de conhecimento técnico, capacidade e idoneidade. A maior parte do esforço está em definir a área. Você é responsável pelas coordenadas da área e das estações base planejadas, e elas determinam tanto a taxa quanto quem são seus vizinhos.

A Bundesnetzagentur publica uma lista dos detentores de autorizações, para que os solicitantes encontrem usuários vizinhos cedo e combinem com eles uma operação sem Interference. Leia a lista antes de pedir. A faixa também fica logo acima do espectro das operadoras nacionais, e uma eventual faixa de guarda em relação a esse uso vizinho deve ser providenciada pelo detentor local. Trate a coordenação com os vizinhos como parte do projeto e não como formalidade no final.

## Quanto tempo leva

O § 91 da lei alemã de telecomunicações (TKG) dá à Bundesnetzagentur seis semanas para decidir sobre um pedido completo. A palavra decisiva é completo: se falta um documento, ou se ainda não há acordo com um operador vizinho, o prazo não começou a correr. Planeje o tempo de RF Planning, documentação e coordenação antes dessas seis semanas.

## Condições que passam despercebidas

Uma autorização pode ser revogada se o uso não começar dentro de um ano após a concessão, ou se o espectro ficar sem uso por mais de um ano depois disso. Em geral, a agência não faz isso quando você demonstra de forma convincente que a rede será construída em um futuro próximo. O modelo espera que a rede seja construída, e espectro guardado em reserva combina mal com ele.

Perto da fronteira, a Bundesnetzagentur precisa coordenar com os países vizinhos, e o resultado pode limitar o que é possível no seu local. Se o seu local fica perto da fronteira com a República Tcheca ou com a Áustria, pergunte cedo. Receptores existentes e coordenados de estações terrenas de satélite na faixa são protegidos, assim como algumas estações de monitoramento da própria Bundesnetzagentur. Por isso, alguns locais têm condições adicionais.

## O que a autorização não resolve

A autorização dá espectro. Ela ainda não dá uma rede funcionando.

A Coverage precisa ser projetada para o local como ele é, com suas prateleiras, máquinas e paredes. A documentação do edifício nem sempre está certa, e uma simulação baseada nela herda o erro. Em um projeto, uma parede constava como drywall e se revelou uma parede corta-fogo, com a qual o planejamento não tinha contado. Uma visita ao local encontra esse tipo de coisa antes do RF Planning.

O core define como a rede se conecta à sua TI, quem pode acessá-la e como ela pode ser segmentada. Isso é caro de mudar depois que a rede está no ar.

Os dispositivos precisam suportar a faixa, que aqui significa n78. Nem todo dispositivo industrial suporta, e certificar um dispositivo para uma rede específica é um pequeno projeto à parte.

O SIM Management precisa de um responsável, para uma rede que vai durar de oito a dez anos. E alguém precisa operar a rede depois que a equipe do projeto seguir adiante.

## A faixa de 26 GHz

A Alemanha também concede espectro local na faixa de 26 GHz, de 24,25 a 27,5 GHz. O processo foi aberto em 1º de janeiro de 2021, e a Bundesnetzagentur continua oferecendo os documentos de solicitação. Tem regulamento administrativo próprio e fórmula de taxa própria, o que faz dele um pedido separado, e qualquer pessoa física ou jurídica pode solicitar.

Os blocos são bem mais largos: o normal são passos de 200 MHz, e para necessidades menores há 50, 100 ou 150 MHz. Não existe limite máximo fixo, mas é preciso justificar mais de 800 MHz. O fator da taxa também é menor: 800 MHz por dez anos em 0,5 km² de área urbanizada resultam em cerca de 16.100 euros, aproximadamente o que 100 MHz custam em 3,7 GHz nas mesmas condições.

Ondas milimétricas não percorrem grandes distâncias. Por isso, essa faixa serve para curtas distâncias e alta capacidade em locais compactos. Se o seu caso exige mais capacidade do que alcance, vale dar uma olhada.

## Por onde começar

Comece pelo que a rede precisa fazer: quais processos dependem dela, que Latency precisam, quantos dispositivos ela vai atender, como o local será daqui a três anos e quem vai operá-la. O pedido de espectro decorre dessas respostas e leva uma tarde quando elas estão prontas.

Planejamos e operamos redes privadas na Alemanha e nos EUA. Se você está considerando uma rede própria: [vamos conversar sobre o seu projeto](/pt-br/contact/).
