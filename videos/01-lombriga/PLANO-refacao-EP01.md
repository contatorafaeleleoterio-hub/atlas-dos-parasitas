# EP01 — Plano de refação do vídeo no Flow

**Revisado em 01/01/2027.** O bloco 1 está feito: o [roteiro V3](roteiro.md) é a referência de falas, ordem, planos e fichas. Do bloco 2, estão prontas as [instruções das imagens](prompts/imagens-v3.md), etapa atual. A animação por código foi pausada por Rafael. O bloco 3 não começou. Preservar o corte anterior só como referência.

## 1. Roteiro refeito (feito)

**O que estava errado**

- A pergunta que segura o vídeo era respondida aos 5min30s de 10min40s. Sobravam 5 minutos sem mistério.
- 28% das frases tinham até 4 palavras. Esse picotado é o que mais soava a IA. Na V3 são 8%.
- As fichas paravam a história para dar aula.

**O que mudou**

| Antes | Agora |
|---|---|
| Resposta na metade | Resposta aos 9min40s, de 11min32s |
| Caso do rapaz depois da solução | Caso do rapaz no meio, com a pergunta ainda aberta |
| Prevenção em lista no fim | Prevenção pela conversa da equipe com a família do rapaz |
| “Vamos abrir a ficha” | Ficha na tela enquanto a voz segue a história |

**Abertura definida por Rafael** — Usar literalmente, sem introdução antes:

> Uma mulher de 40 anos viu um verme nas próprias fezes. No laboratório, a equipe examinou três amostras. Nenhuma tinha ovos

**Referências de ritmo.** Só vídeos com mais de 1 milhão de visualizações, contadas no YouTube em 01/01/2027.

| Vídeo | Visualizações | O que foi aproveitado |
|---|---|---|
| [Chubbyemu, caso de parasitas](https://www.youtube.com/watch?v=lPRzYJwqz6g) | 4.931.723 | Seguir a pessoa. A ciência entra só quando a história precisa |
| [Chubbyemu, ovos de tênia](https://www.youtube.com/watch?v=XAXfqISRZT4) | 3.338.969 | Explicação só depois da metade do vídeo |
| [Diagnosis Glitch](https://www.youtube.com/watch?v=nnXAh2FQX0Y) | 2.775.640 | Começar pelo fato absurdo e admitir o que o registro não conta |
| [Discovery Brasil, “tossindo lombrigas”](https://www.youtube.com/watch?v=wTbMCVLB0Yc) | 2.723.187 | A tosse como parte estranha do caso |
| [Planeta Singular](https://www.youtube.com/watch?v=JZO3M6g3ids) | 1.466.356 | Público sabe do perigo antes do personagem |
| [Marlon Valle, lombriga](https://www.youtube.com/watch?v=5ftPEKJTQ1A) | 1.118.222 | “Se vive no intestino, por que passa pelo pulmão?” |

Do cinema, a regra da bomba embaixo da mesa, de Hitchcock: suspense é o público saber antes do personagem. É o que acontece na cena 14.

**Informação de saúde** — Regra de Rafael em 01/01/2027: a informação é conferida pelo assistente em fonte oficial aberta e lida (Ministério da Saúde, CDC, OMS, Manual MSD), e a palavra final é do Rafael. Não pedir revisão de profissional de saúde nem segurar vídeo por isso.

### Voz

- A voz rejeitada é a `pt-BR-AntonioNeural`, lenta e grave de propósito (-8% e -3 Hz). O plano anterior não previa trocar.
- **Escolhida por Rafael em 01/01/2027:** `en-US-AndrewMultilingualNeural`, sem alterar velocidade nem tom.
- Ele aprovou a prova das cenas 01 a 03. As 23 cenas estão em `voz/andrew/`, uma por arquivo, e juntas em `narracao-completa.mp3`.
- Para regravar uma cena: apagar o arquivo dela e rodar `python voz/gravar_v3.py 12 12`, com o número da cena. As outras não são tocadas.
- Duração com a voz real: 11min32s. Tempos do roteiro e capítulos já seguem essa medida. Se a montagem abrir espaço para som ou ficha, refazer os dois.
- A licença dessa voz para vídeo monetizado **não foi verificada**. Conferir antes de publicar.
- Voz própria continua sendo a opção mais humana: o texto tem cerca de 12 minutos de leitura.

## 2. Testar movimento e custo antes da produção em série

**Diagnóstico.** O [README](README.md) determina que cada quadro vire cena de vídeo no Flow. A montagem anterior gerou imagens em grade, recortou os quadros e aplicou zoompan a JPGs em `corte/montar.py` local. Os 128 cortes não continham atuação gerada. A validação verificou arquivo, duração e legendas, sem testar ação. A legenda local `Entrega/EP01.pt-BR.srt` abre com a sombra. O [roteiro em disco](roteiro.md) também começava com a sombra, com outra fala. A montagem ainda mudou a pergunta final. A falha foi aceitar o storyboard como material final e tratar a economia de créditos como permissão para mudar o formato.

1. Na execução futura, abrir o projeto do episódio no Flow, selecionar Vídeo, 16:9, uma saída. Conferir modelo, saldo, custo indicado e elegibilidade antes de gerar. Testar primeiro a opção de prioridade baixa se a interface indicar zero créditos. Não comprar créditos. Se o saldo incluído acabar, avisar Rafael para decidir sobre login em outra conta ou aguardar renovação. Não substituir cenas por fotos.
2. Preparar referências individuais em resolução adequada, sem grade, numeração ou texto. Fixar roupa, perfil, bancada, luz, posição das mãos e direção do olhar. Usar quadro inicial e, quando compatível, final para dirigir a ação. Delimitar um gesto por clipe, com estado inicial, ação, resultado visível e câmera. Exemplo do espelho — câmera fixa atrás do ombro, mão apoiada, mulher ergue a cabeça, reflexo acompanha, respiração suspensa, olhar desce. Se o reflexo falhar, dividir em plano de costas e detalhe da mão.
3. Separar por técnica, para gastar crédito só onde precisa. **Gente e bancada:** Flow. **Dentro do corpo, contadores, linhas do tempo e fichas:** animação por código, que não gasta crédito e não erra a anatomia. **Cenas comuns** (lavar as mãos, folha na torneira, rua, microscópio): procurar antes vídeo real em banco gratuito, conferindo a licença de cada arquivo. Imagem real no meio é o que mais tira a cara de IA.
4. Produzir primeiro, somente após autorização de execução, um piloto da abertura e dois testes difíceis, a passagem da larva em animação e a atuação do jovem no Flow. Ver sem som e comparar início, meio e fim. Rejeitar reflexo independente, dedos extras, identidade instável, objetos que surgem, anatomia errada e aproximação de câmera como única mudança.

**Pronto quando** a ação for reconhecível sem narração, a abertura sustentar a pergunta e o custo por segundo aproveitável estiver medido. Sem aprovação técnica do piloto, corrigir a causa antes de gerar lotes.

### Viabilidade segundo a documentação do Google

A [tabela oficial do Flow](https://support.google.com/flow/answer/16526234?hl=en) distingue franquia diária de geração a zero créditos. A consulta indica 50 créditos diários e restringe Veo 3.1 Lite em prioridade baixa a zero créditos a contas elegíveis Ultra 20x e gestores de plano familiar indicados na tabela. A elegibilidade desta conta não foi comprovada. Confirmar preços na interface na execução.

- Veo 3.1 Lite em 720p oferece 4, 6 ou 8 segundos. Na tarifa comum de 10 créditos por geração, cinco clipes de 8 segundos consomem 50 créditos. Para cobrir os 692 segundos da V3 só com Flow seriam pelo menos 87 gerações e 870 créditos, ou 18 dias de franquia gratuita, antes de descartes. Com a divisão por técnica, sobram perto de 440 segundos de gente e bancada: 55 gerações, 550 créditos, 11 dias. É estimativa pela lista de planos, também sem descartes. Cada cena comum coberta por vídeo real reduz essa conta.
- Sem assinatura, o Google avisa que pode não gerar vídeo no horário de pico, das 14h às 17h UTC, que são 11h às 14h em Brasília.
- Omni Flash 1.2 em 720p custa 3 créditos por segundo até 10 segundos na tabela consultada. Reservar para necessidades que o piloto justificar. Se o modo gratuito não estiver disponível, planejar lotes com a franquia, descontando testes e repetições. Registrar segundos úteis, saldo e rejeições.
- Referências técnicas do Google para [criar clipes com quadros de referência](https://support.google.com/flow/answer/16353334), [dirigir ação e câmera](https://cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide) e [montar cenas](https://support.google.com/flow/answer/16935718).

## 3. Refazer e validar o episódio completo

1. Desdobrar os planos na ordem do roteiro V3. O número do take é etiqueta do quadro, não posição no vídeo. Registrar duração útil, personagem, ação, estado de saída, ligação com o próximo plano e custo. Gerar por ambiente para manter continuidade. Alternar ação, detalhe e reação. Não esticar um clipe curto com congelamentos ou repetição.
2. Nas sequências internas mostrar processos em movimento, com trajetos e direção conferidos no [CDC](https://www.cdc.gov/dpdx/ascariasis/index.html). Usar animação científica controlada, com elementos separados e trajetória verificável. Nas fichas, revelar itens no ritmo da voz e permitir leitura. Reservar os momentos imóveis para informação e pausas intencionais.
3. Remontar voz, ambiente e efeitos. Gravar todas as falas de novo, com a voz escolhida por Rafael. Não reaproveitar os áudios da V2. Refazer SRT UTF-8 ativável, capítulos de pelo menos dez segundos, descrição, miniatura e folha de configuração. Preservar o título aprovado, conferir a promessa da horta e manter a declaração de IA. Verificar as [legendas](https://support.google.com/youtube/answer/2734698?hl=pt-BR) e os [capítulos](https://support.google.com/youtube/answer/9884579?hl=pt-BR).
4. Assistir ao episódio inteiro sem som para avaliar ação e continuidade, depois com som para avaliar história, pausas e sincronia. Conferir no celular, validar a medida de 12,5 cm, o corpo liso e a distinção entre ilustração e caso documentado. Fazer a validação técnica do arquivo. Verificar CC na prévia privada somente após autorização de envio.

**Pronto quando** todos os planos narrativos tiverem ação própria, as quatro fichas permanecerem legíveis, o início e o final corresponderem à revisão, e vídeo, áudio, legendas e metadados forem conferidos juntos. Registrar pendências antes de declarar conclusão. Publicar requer autorização separada.
