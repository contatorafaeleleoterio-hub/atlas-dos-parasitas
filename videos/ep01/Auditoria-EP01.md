# EP01 · Auditoria crítica do roteiro e do storyboard · 30/12/2026

Auditoria do [Roteiro V2](Atlas-dos-Parasitas-EP01-Roteiro-V2.md) e do [storyboard](storyboard.html), com pesquisa de fontes, benchmark e sugestões de roteiro.

**Situação:** só análise. Nenhuma melhoria foi executada, nenhuma imagem ou vídeo foi gerado, nenhum crédito foi gasto e nada foi publicado.

**Legenda:** fato = lido na fonte citada; inferência = conclusão da auditoria; hipótese = proposta ainda sem prova. O que não foi lido no original está marcado.

## Índice

1. [O que foi feito](#1-o-que-foi-feito)
2. [Direção pedida pelo Mestre](#2-direção-pedida-pelo-mestre)
3. [Diagnóstico executivo](#3-diagnóstico-executivo)
4. [Cinco maiores problemas](#4-cinco-maiores-problemas)
5. [Take por take](#5-take-por-take)
6. [Celular, cores e anatomia](#6-celular-cores-e-anatomia)
7. [Retenção](#7-retenção)
8. [Sugestões de roteiro e melhorias criativas](#8-sugestões-de-roteiro-e-melhorias-criativas)
9. [Estruturas propostas](#9-estruturas-propostas)
10. [Pesquisa · grilo e verme](#10-pesquisa--grilo-e-verme)
11. [Pesquisa · tênia e cisticercose](#11-pesquisa--tênia-e-cisticercose)
12. [Pesquisa · regras do YouTube](#12-pesquisa--regras-do-youtube)
13. [Benchmark](#13-benchmark)
14. [Viabilidade com IA](#14-viabilidade-com-ia)
15. [Priorização](#15-priorização)
16. [Veredito e decisão em aberto](#16-veredito-e-decisão-em-aberto)
17. [Limites e pendências](#17-limites-e-pendências)

## 1. O que foi feito

- Lidos: contexto do projeto, handoff, manual editorial V2, identidade, prompts, Roteiro Mestre V1, Roteiro V2, decupagem, revisão, plano de revisão, fichas, storyboard, `dados.js` e `gerar-storyboard.py`.
- Vistos os 22 takes no storyboard em 1100×900; T03, T12, T15 e T22 também em 375×812 (celular).
- Vistas as fichas do grilo, do verme e da piscina e as miniaturas `grilo-v1` e `tenia-v1`, com contagem de patas em ampliação.
- Pesquisadas fontes científicas, de saúde, regras do YouTube e vídeos de referência.

**Medidas do V2:** 22 takes, 255 s, 440 palavras (≈104 palavras/min), ≈73 s de pausas (≈29%). Diagramas: 169 s (66%). Reconstruções: 86 s (34%), usando só 4 imagens.

## 2. Direção pedida pelo Mestre

- Clima de suspense e terror, com trama que se desenrola: começo, meio e fim.
- A pessoa precisa sair impressionada com o perigo.
- Completo, sem ficar escasso e sem enrolar.
- Cobrir: contágio, reprodução, sintomas e duração, sintomas secundários em cascata, confusão com outras doenças, exames, o que fazer, como se proteger.
- Tratamento só por princípio ativo.
- Utilidade para a sociedade.

**Limite encontrado:** o verme do grilo não infecta gente. Sintomas, exames e tratamento humanos só cabem em um parasita humano.

## 3. Diagnóstico executivo

**O EP01 não está pronto para produção.** A ciência é honesta e o tema é forte, mas ele mostra o experimento, não o horror. O vídeo promete um salto e nunca mostra o salto.

| Critério | Nota | Por quê |
|---|---:|---|
| Gancho inicial | 4 | A voz manda olhar o que sai do grilo, e a imagem não mostra nada saindo |
| Storytelling | 4 | Tem perguntas, mas falta ameaça, vítima e consequência |
| Retenção | 4 | 132 s seguidos de diagrama, de 0:40 a 2:52 |
| Impacto visual | 5 | Fichas lindas, mas as 8 reconstruções usam só 4 imagens |
| Direção | 4 | Planos repetidos e clímax sem imagem |
| Clareza | 6 | Fala simples, mas frações demais e cores que mudam de sentido |
| Rigor científico | 8 | Separa fato de hipótese; falta conferir o estudo de 2002 no original |
| Título e miniatura | 6 | Título ótimo; a miniatura não mostra o verme saindo do grilo |
| Viabilidade | 5 | Diagramas fáceis, mas a imagem-base do grilo está errada |
| Potencial geral | 8 | É o do tema refeito; como está, 5 |

## 4. Cinco maiores problemas

1. **O salto não aparece.** No T03 e no T21 o grilo só chega à beirada.
2. **O gancho se contradiz.** O T01 mostra um grilo em pé sobre a água, como inseto patinador, sem verme.
3. **Vira aula no meio.** 66% do vídeo é diagrama. O ponto mais forte (8 de 8 grilos) chega aos 2:39 e a ressalva vem colada, matando o impacto.
4. **Falta a história do parasita.** Não conta como ele entra, o que faz lá dentro, como se reproduz nem o que sobra do grilo.
5. **O grilo está com anatomia errada.** Há 4 patas do mesmo lado; o certo são 3. Detalhes na seção 6.

## 5. Take por take

| Take | Tempo | Problema | Recomendação | Prioridade |
|---|---|---|---|---|
| T01 | 0:00 | Sem verme, 7 apoios, 9 s parados | Grilo na água com o verme já saindo; cortar para 4 s | P0 |
| T02 | 0:09 | Verme bege parece arame de cobre, sem escala, quebra a paleta; entrega o nome cedo | Usar a ficha `verme-base`; segurar o nome | P0 |
| T03 | 0:18 | Melhor quadro, lê bem no celular, mas a pergunta é acadêmica | Manter o quadro, corrigir as patas, trocar a fala | P0 |
| T04 | 0:30 | Piscina vazia, folhas de outono (a coleta de Ponton foi em julho) | Noite de verão, com grilos no concreto | P1 |
| T05 | 0:40 | Verme do tamanho do grilo; só nomes científicos na tela | Trocar pela cena do contágio | P0 |
| T06 | 0:52 | Regra do teste antes de haver interesse | Encenar na beira da piscina, com 1 número na tela | P1 |
| T07 | 1:04 | Fração difícil de ouvir; "esquema sem escala" não faz sentido em cartão de número | "Quase 1 em cada 7" (4 de 30) | P1 |
| T08 | 1:14 | Dois resultados no mesmo cartão | Só "quase metade" (20 de 41) | P1 |
| T09 | 1:26 | Repete o layout do T06 | Cortar | P1 |
| T10 | 1:38 | Explicação longa | Juntar com o T11: labirinto visto de cima, 6 s | P1 |
| T11 | 1:52 | "Com verme · 16" sob Água e "Sem verme · 18" sob Seco sugerem um resultado falso | Tirar os números dos ramos | P0 |
| T12 | 2:04 | Tabela pequena no celular (8/8, 12/6), Y fora do centro | Uma frase: "eles não acharam a água de longe" | P1 |
| T13 | 2:16 | Boa ideia ("chegar não é entrar"), cores e ordem das linhas trocadas | Manter a ideia, padronizar as cores | P1 |
| T14 | 2:27 | Ok. Bom suspense (1/12 e ?/8) | Preservar | – |
| T15 | 2:39 | Melhor diagrama; a ressalva mata o clímax | 2 s de silêncio após "Os oito"; ressalva no take seguinte | P0 |
| T16 | 2:52 | Fala da mata, mostra a piscina | Plano baixo entre folhas, com brilho ao fundo | P1 |
| T17 | 3:02 | Novo experimento depois do clímax; folha de alumínio não explicada | Levar para antes do salto | P1 |
| T18 | 3:14 | Seta "direção média" sem base no estudo, que mede a proporção andada no cone de luz | Mostrar um cone de luz | P0 |
| T19 | 3:26 | 20 h e 35 h parecem resultado; omite que às 3 h o efeito persistia | Incluir as 3 h | P0 |
| T20 | 3:39 | Terceira vez a mesma piscina (T04, T16, T20) | Cortar ou juntar com o T16 | P1 |
| T21 | 3:52 | Repete o T03 idêntico | Aqui entra o salto | P0 |
| T22 | 4:06 | Final fraco, verme bege repetido, sem convite | Ovos na água e o ciclo recomeçando | P1 |

## 6. Celular, cores e anatomia

**Celular (375 px).** Ilegíveis: "ESQUEMA SEM ESCALA", "Só o ramo com água" e "Reconstrução · Encontrar?/Entrar?".

**Cores que mudam de sentido.**
- Turquesa: sem verme, água, entraram, 20 h.
- Dourado: com verme, seco, ficaram fora, 35 h.
- Melhoria: uma cor fixa para o grilo infectado do começo ao fim.

**Patas.** Um inseto tem 3 patas por lado.

| Imagem | O que foi contado |
|---|---|
| `grilo-v1`, `grilo-v2` (perfil aprovado), `grilo-borda` e miniatura `grilo-v1` | 4 do lado visível (1 posterior + 3 torácicas) e 2 no lado de trás |
| `grilo-agua` (T01) | 7 pontos de apoio |
| `grilo-dorsal` | Correto, 3 + 3 |

O perfil aprovado precisa ser refeito antes de qualquer vídeo, porque o erro passa para todas as cenas. Usar `grilo-dorsal` como referência.

**Verme.** `verme-base` e `verme-zoom` são lindas e não estão no storyboard. Cuidados: podem parecer serpente marinha ou enguia, e o furinho ventral pode ser lido como olho ou boca. `piscina-borda` é ótima base de quadro inicial e também não é usada.

## 7. Retenção

Estimativa qualitativa da auditoria, sem dado real de canal.

| Momento | O que o espectador sente |
|---|---|
| 0 a 3 s | Estranha: não vê o que a voz promete |
| 5 a 15 s | O mistério acaba quando o verme ganha nome |
| 30 s | Ainda não sabe por que deveria ter medo |
| 0:52 a 1:26 | Primeira queda forte: regras e frações |
| 1:38 a 2:16 | Segunda queda: labirinto |
| 2:52 em diante | O clímax passou e começa outro experimento |

Falta uma cena que a pessoa queira mandar para alguém, uma pergunta para comentar e um gancho para o próximo episódio.

## 8. Sugestões de roteiro e melhorias criativas

**Falas propostas**

- **Abertura:** "Este grilo acabou de pular numa piscina. Ele não caiu. E tem alguma coisa saindo de dentro dele." Close bem fechado, câmera quase parada, som só de água.
- **Cena do crime:** "Eles pegaram setenta grilos no concreto. Sessenta e nove tinham um verme dentro. Na mata, eram uns cinco em cada cem." Fonte: Ponton 2011. Os 5% são dado não publicado citado no artigo.
- **Contágio:** "Ele não foi atacado. Ele jantou." O grilo come um inseto e a câmera entra no escuro.
- **Teste da piscina:** "quase 1 em cada 7" sem verme contra "quase metade" com verme.
- **Labirinto:** "eles não acharam a água de longe".
- **Clímax:** "Doze grilos limpos chegaram à água. Um entrou. Oito infectados chegaram." Silêncio. "Entraram os oito."
- **Terror depois do clímax:** "O verme já foi embora. Três horas depois, o grilo ainda anda para a luz." Fonte: Ponton 2011.
- **Pergunta do espectador:** "Isso pega em gente?" Resposta: não.

**Imagem**

- **Salto em 3 planos:** patas na borda; corpo saindo do quadro; impacto visto de baixo d'água.
- **Transição:** o fio do verme vira a linha do labirinto e depois o cordão de ovos.
- **Proporção:** cerca de 80% de cena e no máximo 4 gráficos curtos.
- **Microscopia e 3D:** só para a larva e o interior do grilo, com aviso de reconstrução.
- **Medo por som e revelação,** não por sangue.

**Som:** água no gancho, silêncio de 2 s após "Os oito", som próprio do verme que volta ao longo do episódio.

**Título e miniatura**

- Manter o título "Por que este grilo pula na água com um verme dentro dele?".
- Miniatura: mostrar o verme saindo do corpo do grilo e deixar livre o canto inferior direito, onde fica o selo de duração.
- "ELE ESCOLHEU?" é legível em 320×180 e em 168×94.
- `thumbnails/tenia-v1.png` ("TÊNIA: COMO ELA SE FIXA?", cabeça com 4 ventosas) tem visual mais ameaçador.

**Preservar:** T14 e T15, quadro do T03, paleta petróleo e dourado, título, ideia de "chegar não é entrar" e honestidade com as hipóteses.

## 9. Estruturas propostas

### Grilo refeito · 7 a 8 min

| Bloco | Tempo | Conteúdo |
|---|---|---|
| 1 | 0:00–0:20 | Verme saindo do grilo na piscina |
| 2 | 0:20–0:50 | Os 69 de 70 |
| 3 | 0:50–2:00 | Contágio: o jantar |
| 4 | 2:00–3:00 | Crescimento por meses dentro dele |
| 5 | 3:00–4:20 | Atração pela luz e testes |
| 6 | 4:20–5:10 | O salto |
| 7 | 5:10–6:00 | Três horas depois |
| 8 | 6:00–7:30 | Reprodução, destino do grilo e "isso pega em gente?" |

Cada bloco responde uma pergunta e abre outra pior.

### Tênia · 9 a 11 min

Recomendação da auditoria para abrir o canal, porque só um parasita humano permite tudo o que foi pedido na seção 2.

1. **O caso:** homem de 60 anos, duas semanas de dor de cabeça e mudança de comportamento. Suspeita de câncer espalhado no cérebro.
2. **A virada:** eram larvas de tênia.
3. **Contágio:** carne de porco malpassada dá o verme no intestino. A forma do cérebro vem de engolir ovos que saem nas fezes de quem tem o verme.
4. **Tempo:** pode ficar anos em silêncio.
5. **Cascata:** dor de cabeça, convulsão, perda de visão, pressão no crânio.
6. **Exames:** fezes, tomografia ou ressonância, e sangue.
7. **Tratamento:** praziquantel, albendazol e niclosamida, sem dose. Alerta contra automedicação: a morte do cisto inflama o cérebro.
8. **Proteção:** mãos, água, verduras, carne bem cozida e tratar quem tem o verme.

**Cuidado com a fala:** não há fonte para "os médicos não consideram". Dá para afirmar que os sintomas confundem, que o silêncio dura anos e que, nesse caso, a primeira suspeita foi câncer.

## 10. Pesquisa · grilo e verme

### Ponton e colaboradores, 2011 · lido inteiro

[Behavioral Ecology 22(2):392–400, PMC3071748](https://pmc.ncbi.nlm.nih.gov/articles/PMC3071748/)

**Coleta**
- Avènes les Bains, sul da França, julho de 2005, entre 22h e 1h.
- No concreto em volta da mata, 69 de 70 grilos infectados (99%). Na mata, cerca de 5% (dado não publicado).
- Estágio (ninfa ou adulto) não informado. O projeto assume ninfa. Sexo da amostra também não informado.
- Grilo com cerca de 8,5 mm.

**Aparelho**
- Servosfera preta de 50 cm: o grilo anda sem sair do lugar e a posição é medida a cada 0,1 s.
- Lâmpada halógena de 150 W apontada para uma folha de alumínio horizontal de 15 × 10 cm. O grilo recebia a luz refletida, 137 lux, simulando superfície de água.
- Três períodos de 2 min: escuro, luz, escuro.
- Medida principal: proporção da distância andada dentro de um cone de 60° para cada lado da abertura. Direção média não é relatada, por isso a seta do T18 não tem base.

**Amostras:** 27 não infectados, 27 infectados, 11 (3 h após a saída do verme), 19 (20 h), 13 (35 h), 11 cegados sem verme, 11 cegados com verme, 12 com sede.

**Resultados**

| Grupo | Resposta à luz |
|---|---|
| Infectados | 100% andaram no cone |
| 3 h após a saída | 100% andaram no cone, ainda atraídos |
| 20 h após a saída | 21% nunca entraram no cone; índice não diferente de zero |
| 35 h após a saída | 31% nunca entraram no cone; índice não diferente de zero |
| Não infectados | 52% nunca entraram no cone; índice negativo |

- Grilos cegados não respondiam: a visão é o caminho.
- Sede de 2 dias não explicou o efeito.
- Infectados e grupo de 3 h andavam mais. Infectados andavam mais rápido.
- Não houve diferença no quanto o caminho era reto.

**O que é hipótese:** a luz servir de pista para achar água. O teste não mediu aproximação da água. Os autores apontam possível viés de amostra e dizem que a detecção de água à distância por umidade não está envolvida, citando Thomas 2002.

**Outros dados citados no artigo:** o verme leva vários meses para se desenvolver no grilo; grilos podem viver até 130 dias depois da saída (de Biron 2005). Número de vermes por grilo, comprimento e cor não informados.

### Thomas e colaboradores, 2002 · original NÃO lido

[Wiley](https://onlinelibrary.wiley.com/doi/full/10.1046/j.1420-9101.2002.00410.x) · [HAL](https://hal-upec-upem.archives-ouvertes.fr/CEFE/halsde-00353376v1). As duas páginas bloquearam a leitura.

- Números usados no roteiro: piscina 20/41 com verme e 4/30 sem verme; entrada na água 8/8 e 1/12; ramos do labirinto 8/8 e 12/6.
- Pelo resumo e por trechos indexados: 2 anos de observação em piscina ao ar livre, 9 espécies de insetos; a escolha entre os ramos não diferiu do acaso; o labirinto não apoia detecção de água de longe.
- Labirinto em Y de plexiglas, braços de 1,5 m e leve corrente de ar em cada braço, que o roteiro não mostra.
- **Divergência a resolver no PDF:** a Grokipedia (fonte fraca) dá 48,7% contra 13,3% na piscina, que bate com 20/41 e 4/30, e 1 de 12 sem verme, mas fala em "todos os 20 infectados" no labirinto, em vez de 8 de 8.

### Ciclo de vida

**[UC IPM, Universidade da Califórnia](https://ipm.ucanr.edu/home-and-landscape/horsehair-worms/) · lido inteiro**
- Ovos eclodem em cerca de 3 semanas a 1 mês.
- Larvas são engolidas por insetos aquáticos ou girinos e formam cistos. O grilo come esse inseto.
- Cerca de 3 meses até o grilo buscar água.
- Adulto com cerca de 1 mm de diâmetro e 30 cm ou mais. Não se alimenta e vive muitos meses.
- Não parasita pessoas, animais de criação, animais de estimação nem aves. Engolido, pode dar leve desconforto intestinal, sem infecção.

**[Nebraska, Bolek e Hanelt](https://pressbooks.nebraska.edu/ciap/chapter/nematomorpha-phylum/) · lido em parte**
- Larva de 60 a 100 μm.
- Adultos de poucos centímetros a mais de 2 m, a maioria de 20 a 40 cm.
- Até 8 milhões de ovos por fêmea, no grupo. Em *Paragordius*, um cordão único de 1 a 5 vezes o comprimento do corpo.
- Só por resumo automático, conferir antes de usar: machos infectados castrados; "só resta o intestino" no grilo; verme sai de cabeça por uma ferida na ponta do abdome; 18 a 35% escapam de rãs e trutas que comem o grilo; tempo no hospedeiro de 1 mês (*P. varius*) a 8 meses (*Gordius tolosanus*).

**[KQED](https://www.kqed.org/science/1937775/these-hairworms-eat-a-cricket-alive-and-control-its-mind) · artigo lido**
- Cerca de 350 espécies do grupo.
- Em laboratório, ao longo de cerca de 1 mês, o verme absorve a gordura do grilo, que para de crescer e de se reproduzir. Machos perdem o canto.
- 21 de 22 grilas domésticas infectadas sobreviveram à saída (Christina Anaya, Oklahoma State).
- Às vezes há mais de um verme. Eles acasalam ainda parcialmente fora do corpo do grilo.
- Frédéric Thomas (IRD) observou os grilos por dois verões no sul da França. Ben Hanelt é da Universidade do Novo México.

**[Biron e colaboradores, 2005](https://pmc.ncbi.nlm.nih.gov/articles/PMC1559948) · lido em parte**
- Outra dupla: *Spinochordodes tellinii* em *Meconema thalassinum*. **Não atribuir ao grilo do EP01.**
- Proteínas do cérebro alteradas durante a busca por água; o verme produz proteínas parecidas com as do inseto, o que sugere imitação molecular.

**[Wikipedia, *P. tricuspidatus*](https://en.wikipedia.org/wiki/Paragordius_tricuspidatus) · fonte secundária**
- 10 a 15 cm dentro do grilo, ocupando toda a cavidade do corpo.
- Escapa pelo corpo de peixe ou rã que come o grilo. O original é Ponton 2006, na [Nature](https://www.nature.com/articles/440756a), não lido.

**Divergência de tempo dentro do hospedeiro:** 1 mês (KQED, laboratório), 3 meses (UC IPM), vários meses (Ponton). Falar "meses" para o grilo do episódio.

**Não usar ainda:** tamanho exato do verme, tempo de saída e fuga pela boca do predador.

## 11. Pesquisa · tênia e cisticercose

Fontes lidas: [OMS](https://www.who.int/news-room/fact-sheets/detail/taeniasis-cysticercosis), [CDC, visão geral](https://www.cdc.gov/cysticercosis/about/index.html), [CDC, clínica](https://www.cdc.gov/cysticercosis/hcp/clinical-overview/index.html), [CDC, tratamento](https://www.cdc.gov/cysticercosis/hcp/clinical-care/index.html), [Manual MSD](https://www.msdmanuals.com/pt/profissional/doen%C3%A7as-infecciosas/cest%C3%B3deos-vermes-em-fita/infec%C3%A7%C3%A3o-por-taenia-solium-t%C3%AAnia-da-carne-de-porco-e-cisticercose).

**Contágio**
- Teníase (verme adulto no intestino): carne de porco crua ou malcozida com larva.
- Cisticercose (larva nos tecidos): engolir ovos, por comida, água ou mãos contaminadas com fezes. Comer porco não dá cisticercose (CDC).
- Quem tem o verme pode infectar a si mesmo e a família.
- A tênia do boi não causa cisticercose humana (OMS).

**Tempo**
- Teníase: sintomas por volta de 8 semanas; sem tratar, dura 2 a 3 anos.
- Cisticercose: de meses a muitos anos. Em geral nos primeiros 8 anos, com relatos de 20 a 30 anos depois.
- Os sintomas costumam vir quando os cistos começam a morrer.

**Sintomas**
- Teníase: leves. Dor abdominal, náusea, diarreia ou constipação.
- No cérebro: dor de cabeça crônica, convulsão, perda de visão ou cegueira, acúmulo de líquido (hidrocefalia), meningite, sinais neurológicos localizados, confusão mental.
- As fontes não dão ordem fixa de aparecimento. A "cascata" do roteiro é organização narrativa e não pode ser dita como sequência obrigatória.

**Números**
- Epilepsia em 70 a 90% dos pacientes com sintomas (CDC).
- Cerca de 25% dos casos de epilepsia em países endêmicos; até 70% em algumas comunidades (OMS).
- De 2,56 a 8,30 milhões de pessoas com a forma no cérebro (OMS, estimativa).
- Os percentuais do CDC e da OMS têm bases diferentes. Não comparar um com o outro.

**Exames**
- Fezes, para o verme no intestino. Resultado negativo não exclui.
- Tomografia e ressonância do crânio.
- Exame de sangue para anticorpos, que pode falhar quando há poucas lesões.
- Exame dos olhos antes do antiparasitário, para descartar cisto ocular.

**Tratamento, só princípio ativo**
- Teníase: praziquantel, niclosamida, albendazol.
- Cérebro: albendazol e praziquantel, com corticoide (prednisona ou dexametasona), anticonvulsivante e às vezes cirurgia.
- O antiparasitário pode piorar o quadro, porque a morte do cisto inflama. Não é indicado para cisto já morto e calcificado.
- As doses constam nas fontes e ficaram fora de propósito. Não dar dose no vídeo.

**Prevenção**
- Lavar as mãos, água segura, lavar e descascar vegetais, saneamento, tratar quem tem o verme.
- Porco: cortes inteiros a 63 °C com 3 min de descanso; carne moída a 71 °C (MSD).

**Confusão com outras doenças:** OMS, CDC e MSD não listam as doenças confundidas. O apoio disponível é o caso abaixo.

**Caso real** · [Metrópoles, 01/07/2026](https://www.metropoles.com/saude/paciente-exames-cancer-larvas-cerebro)
- Homem de 60 anos, Espanha, Hospital de La Plana, em Vila-real.
- Dor de cabeça progressiva por cerca de duas semanas e discretas mudanças de comportamento.
- Suspeita inicial: metástase cerebral. Tomografia de corpo inteiro, colonoscopia e PET/CT não acharam câncer.
- A ressonância mostrou dezenas de lesões, algumas com a cabeça da larva visível. Anticorpos confirmados no Instituto Carlos III.
- Tratado com albendazol, praziquantel e dexametasona, com boa evolução.
- Nunca viajou a área endêmica. Infecção anos antes, no trabalho, é hipótese dos autores.
- Publicado na Emerging Infectious Diseases, [artigo 26-0587](https://wwwnc.cdc.gov/eid/article/32/7/26-0587_article). **Original não lido.**

**Outra pauta encontrada:** consumo de ovos de tênia para emagrecer ([SBT News](https://sbtnews.sbt.com.br/noticia/saude/ovos-de-tenia-para-emagrecer-metodo-pode-comprometer-o-cerebro-entenda), [Itatiaia](https://www.itatiaia.com.br/brasil/mulher-come-ovos-de-tenia-querendo-emagrecer-e-sofre-graves-lesoes-cerebrais/)). Só títulos vistos.

**Brasil**
- 937 óbitos registrados de 1980 a 1989; não é de notificação compulsória ([Saúde do Paraná](https://www.saude.pr.gov.br/Pagina/Teniose-e-Cisticercose)).
- Considerada a principal causa de epilepsia de início tardio em regiões endêmicas ([SciELO](https://scielo.br/j/anp/a/WrGM7gYRhpkqK6mGMmZ8WWw)).
- Sem número nacional recente confirmado. O Ministério publicou em julho de 2025 um boletim de zoonoses 2007–2023, não lido.
- Diretriz da OMS em português na [OPAS](https://iris.paho.org/bitstream/handle/10665.2/56646/9789275725245_por.pdf), não lida.

## 12. Pesquisa · regras do YouTube

- **Princípio ativo:** não foi achada regra contra citar em vídeo educativo. É proibido contrariar autoridade de saúde ([desinformação médica](https://support.google.com/youtube/answer/13813322)) e vender ou linkar remédio sem receita ([bens regulamentados](https://support.google.com/youtube/answer/9229611)).
- **Imagem gráfica:** conteúdo feito para chocar ou dar nojo pode ser removido. O contexto educativo precisa estar na imagem ou no áudio, não só no título ([conteúdo gráfico](https://support.google.com/youtube/answer/2802008)).
- **Anúncios:** sangue e sofrimento em foco limitam ou tiram anúncio ([publicidade](https://support.google.com/youtube/answer/6162278), lida em parte e em parte por resumo).
- **IA:** cena realista que não aconteceu precisa ser declarada. A declaração não reduz alcance nem monetização, segundo a página ([IA](https://support.google.com/youtube/answer/14328491)).
- **Selo de fonte de saúde:** exige profissional licenciado, além de 1.500 h em 12 meses ou 1,5 milhão de visualizações de Shorts em 90 dias ([fontes de saúde](https://support.google.com/youtube/answer/12796915)).

## 13. Benchmark

### Vistos em quadros, com legenda e sem som, em 30/12/2026

**[Deep Look · grilo](https://www.youtube.com/watch?v=YB6O7jS_VBM)** · 4:36 · 17 milhões de visualizações · 204 mil curtidas · parte vista em velocidade 2×

| Tempo aproximado | O que aparece |
|---|---|
| 0:00 | Vinheta e verme em close |
| 0:17 | Cena doméstica com potes de animal de estimação; verme achado na água aos 0:26 |
| 0:29 | Só aqui o verme ganha nome |
| 0:43–0:55 | Vermes saindo do grilo (*Paragordius varius*) |
| 1:03–2:17 | Ciclo de vida, cerca de 75 s: ovo no rio, larva, inseto aquático, microscopia, grilo come, gordura consumida |
| 2:29 | Química no cérebro |
| 2:40–3:00 | **Filmagem real do salto na piscina, com letreiro *Nemobius sylvestris* e *Paragordius tricuspidatus*, as mesmas espécies do roteiro** |
| 3:22–3:34 | Vários vermes e acasalamento |
| 3:39 | Relação com o toxoplasma |
| 3:52–4:04 | Destino dos grilos: a maioria sobrevive se não se afoga |
| 4:13 | Convite |

Nenhum gráfico nos quadros capturados. Licença da filmagem não verificada.

**[Planeta Singular · lagarta](https://www.youtube.com/watch?v=JZO3M6g3ids)** · 13:37 · 1,4 milhão em 5 meses · canal com 41,3 mil inscritos
- Vistos só os primeiros 37 s. Tem selo de IA.
- Macro escuro o tempo todo, sem gráfico. Ameaça anunciada por volta de 0:10: "a criatura que irá destruir esta colônia já está aqui".

### Só página ou metadados

Os demais vídeos estão na [Revisão do EP01](Revisao-EP01.md): Planeta Singular (formigas e vespa), UOL, Com Ciência Gaia e Bacterium. Também consultados sem assistir: artigo da National Geographic sobre parasitas que controlam a mente e Dr. Ajuda sobre cisticercose. Da BBC Earth nenhum vídeo comparável foi confirmado.

### O que aproveitar

- Mostrar o verme antes de dar o nome.
- Dar tempo ao ciclo de vida, que hoje falta no roteiro.
- Anunciar a ameaça nos primeiros 10 s.
- Trocar gráfico por cena.

## 14. Viabilidade com IA

- **Maior risco:** patas em movimento, verme saindo do corpo e respingo. Um clipe por ação, de poucos segundos.
- **Quadros inicial e final:** obrigatórios na saída do verme e no salto.
- **Referências que faltam:** grilo com 3 patas por lado, grilo com verme saindo, mata de verão à noite, inseto aquático, vista submersa.
- **Economia:** planos parados viram foto com zoom na edição. Testar um clipe antes do resto.
- **Tênia:** cozinha, consultório e pessoas tendem a deformar menos que inseto em close (inferência).
- Custo em créditos do Flow não verificado.

## 15. Priorização

**P0 · antes de produzir**
- Corrigir as patas na ficha-base do grilo.
- Refazer T01, T02 e T05.
- Mostrar o salto (T21).
- Corrigir T11 e T18.
- Soltar o clímax do T15.
- Incluir as 3 horas no T19.
- Ler o estudo de 2002 no original.

**P1 · melhora forte**
- Cortar T09 e T20 e juntar T10 com T11.
- Reduzir os diagramas e padronizar as cores.
- Levar o teste da luz para antes do salto.
- Criar final com ciclo e convite.
- Refazer a miniatura.

**P2 · acabamento**
- Transições com o fio.
- Som próprio do verme.
- Tentar licença da filmagem francesa.

## 16. Veredito e decisão em aberto

- **Pronto?** Não.
- **Indispensável:** a lista P0.
- **Maior oportunidade:** suspense em português com ciência correta e história completa.
- **Dá vontade de ver até o final?** Não. A saída provável é por volta de 1:10, quando a história vira estatística.

**Decisão do Mestre, ainda sem resposta:** qual parasita abre o canal?

| Opção | O que significa |
|---|---|
| Tênia primeiro (recomendada) | Escrever o roteiro da tênia com a estrutura da seção 9 |
| Grilo refeito | Reescrever o EP01 com a estrutura da seção 9 e a lista P0 |
| Comparar aberturas | Escrever só o primeiro minuto de cada um e decidir depois |

## 17. Limites e pendências

- Thomas 2002, Ponton 2006 e o artigo original do caso espanhol não foram lidos.
- Nebraska, Biron 2005 e a página de publicidade do YouTube foram lidas em parte.
- Páginas que bloquearam ou falharam: HAL, Wiley, IRD, Sanchez 2008, Nature e a página do gov.br sobre teníase.
- Vídeos vistos sem som. BBC Earth e National Geographic não assistidos.
- Retenção é estimativa.
- Custo do Flow e licença da filmagem não verificados.
