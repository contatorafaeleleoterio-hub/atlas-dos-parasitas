# EP01 — Plano de refação do vídeo no Flow

Somente planejamento. Preservar o corte anterior como referência de tempos. A abertura definida por Rafael nesta conversa substitui a primeira fala do roteiro em arquivo e a do MP4. Manter a ordem geral dos dois casos, do ciclo e das quatro fichas.

## 1. Corrigir a abertura e revisar a narrativa

**Primeiras palavras da locução, sem introdução**

> Uma mulher de 40 anos viu um verme nas próprias fezes. No laboratório, a equipe examinou três amostras. Nenhuma tinha ovos

| Tempo indicativo | Ação em cena | Som e intenção |
|---|---|---|
| 0–5 s | No banheiro, a mulher de casaco azul se apoia na pia, ergue o olhar para o espelho e volta a olhar para baixo. Câmera atrás do ombro, reflexo parcial, sem mostrar fezes. | Começar diretamente com a primeira frase. Água correndo, respiração contida. Identificar a reconstituição com IA. |
| 5–9 s | Uma mão enluvada desloca o terceiro frasco para junto dos outros dois. Corte para a lâmina entrando no microscópio. | Segunda frase. O ruído do vidro liga os planos. Os frascos representam as três coletas, sem sugerir simultaneidade. |
| 9–12 s | A mão gira o ajuste de foco. O campo microscópico ganha nitidez, sem ovos identificáveis. | Terceira frase. Pausa curta para o espectador perceber a contradição. |
| 12–20 s | Acende a luminária. A equipe aproxima a placa da régua. A sombra termina em 12,5 cm. | Sugestão de continuação para revisão — “Se ela viu o verme, por que os ovos não apareceram?” Revelar a medida após a pergunta. |

1. Reorganizar os takes 01–06. Retirar a antiga frase da sombra e as repetições da idade, da descoberta e do resultado. Preservar Teerã, ano, fonte, intervalo entre coletas e a distinção entre investigar ovos nas fezes e identificar o verme. O espelho é encenação proposta, sem atribuir à paciente uma reação documentada.
2. Cenas 04–12. Partir da tosse para investigar a viagem da larva. Mostrar mãos de outra pessoa na horta, deixando explícito que o caminho de contágio é hipotético. Na primeira passagem pela garganta acompanhar o ovo, na segunda acompanhar a larva. Manter a ficha de identidade após apresentar o parasita e a de sintomas após a fase pulmonar. Evitar antecipar a resposta à pergunta central.
3. Cenas 13–18. Integrar a ficha de diagnóstico à descoberta da imaturidade. Mostrar a comparação entre amostras e identificação por DNA. Preservar a incerteza sobre a causa de cada sintoma. No segundo caso, mostrar o jovem interrompendo uma atividade por dor, a piora, a investigação, a obstrução e a alta. Não apresentar a reconstituição como tomografia real.
4. Cenas 19–24. Dar prioridade à urgência. Consolidar sintomas repetidos e manter a quarta ficha sobre anemia e crescimento. Diferenciar frequência, complicações e situações de alerta, com revisão profissional. Manter tratamento por princípio ativo. Mostrar prevenção em ação. Recuperar a régua, revelar o espécime, apagar a luz e reservar cinco segundos para “O que passou pela garganta na primeira vez? E na segunda?” com a assinatura do canal.

**Pronto quando** a leitura cronometrada começar literalmente com a fala de Rafael, sem vinheta anterior, o mistério estiver claro em 20 segundos e cada ficha responder a uma dúvida antes de devolver a história à ação. A duração virá da leitura revisada. Os 13min02s atuais não são meta.

## 2. Testar movimento e custo antes da produção em série

**Diagnóstico.** O [README](README.md) determina que cada quadro vire cena de vídeo no Flow. A montagem anterior gerou imagens em grade, recortou os quadros e aplicou zoompan a JPGs em `corte/montar.py` local. Os 128 cortes não continham atuação gerada. A validação verificou arquivo, duração e legendas, sem testar ação. A legenda local `Entrega/EP01.pt-BR.srt` abre com a sombra. O [roteiro em disco](roteiro.md) também começava com a sombra, com outra fala. A montagem ainda mudou a pergunta final. A falha foi aceitar o storyboard como material final e tratar a economia de créditos como permissão para mudar o formato.

1. Na execução futura, abrir o projeto do episódio no Flow, selecionar Vídeo, 16:9, uma saída. Conferir modelo, saldo, custo indicado e elegibilidade antes de gerar. Testar primeiro a opção de prioridade baixa se a interface indicar zero créditos. Não comprar créditos. Se o saldo incluído acabar, avisar Rafael para decidir sobre login em outra conta ou aguardar renovação. Não substituir cenas por fotos.
2. Preparar referências individuais em resolução adequada, sem grade, numeração ou texto. Fixar roupa, perfil, bancada, luz, posição das mãos e direção do olhar. Usar quadro inicial e, quando compatível, final para dirigir a ação. Delimitar um gesto por clipe, com estado inicial, ação, resultado visível e câmera. Exemplo do espelho — câmera fixa atrás do ombro, mão apoiada, mulher ergue a cabeça, reflexo acompanha, respiração suspensa, olhar desce. Se o reflexo falhar, dividir em plano de costas e detalhe da mão.
3. Produzir primeiro, somente após autorização de execução, um piloto da abertura e dois testes difíceis, a passagem da larva e a atuação do jovem. Ver sem som e comparar início, meio e fim. Rejeitar reflexo independente, dedos extras, identidade instável, objetos que surgem, anatomia errada e aproximação de câmera como única mudança.

**Pronto quando** a ação for reconhecível sem narração, a abertura sustentar a pergunta e o custo por segundo aproveitável estiver medido. Sem aprovação técnica do piloto, corrigir a causa antes de gerar lotes.

### Viabilidade segundo a documentação do Google

A [tabela oficial do Flow](https://support.google.com/flow/answer/16526234?hl=en) distingue franquia diária de geração a zero créditos. A consulta indica 50 créditos diários e restringe Veo 3.1 Lite em prioridade baixa a zero créditos a contas elegíveis Ultra 20x e gestores de plano familiar indicados na tabela. A elegibilidade desta conta não foi comprovada. Confirmar preços na interface na execução.

- Veo 3.1 Lite em 720p oferece 4, 6 ou 8 segundos. Na tarifa comum de 10 créditos por geração, cinco clipes de 8 segundos consomem 50 créditos. Para cobrir 782 segundos só com clipes de 8 segundos seriam pelo menos 98 gerações e 980 créditos, antes de descartes. É uma referência de escala. Quarenta e oito clipes desse tamanho renderiam apenas 6min24s.
- Omni Flash 1.2 em 720p custa 3 créditos por segundo até 10 segundos na tabela consultada. Reservar para necessidades que o piloto justificar. Se o modo gratuito não estiver disponível, planejar lotes com a franquia, descontando testes e repetições. Registrar segundos úteis, saldo e rejeições.
- Referências técnicas do Google para [criar clipes com quadros de referência](https://support.google.com/flow/answer/16353334), [dirigir ação e câmera](https://cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide) e [montar cenas](https://support.google.com/flow/answer/16935718).

## 3. Refazer e validar o episódio completo

1. Desdobrar os 48 quadros em planos conforme a fala revisada. Registrar duração útil, personagem, ação, estado de saída, ligação com o próximo plano e custo. Gerar por ambiente para manter continuidade. Alternar ação, detalhe e reação. Não esticar um clipe curto com congelamentos ou repetição.
2. Nas sequências internas mostrar processos em movimento, com trajetos e direção conferidos no [CDC](https://www.cdc.gov/dpdx/ascariasis/index.html). Se o Flow deformar a anatomia, substituir o trecho por animação científica controlada com elementos separados e trajetória verificável. Nas fichas, revelar itens no ritmo da voz e permitir leitura. Reservar os momentos imóveis para informação e pausas intencionais.
3. Remontar voz, ambiente e efeitos. Reaproveitar apenas falas que ainda encaixem. Refazer SRT UTF-8 ativável, capítulos de pelo menos dez segundos, descrição, miniatura e folha de configuração. Preservar o título aprovado, conferir a promessa da horta e manter a declaração de IA. Verificar as [legendas](https://support.google.com/youtube/answer/2734698?hl=pt-BR) e os [capítulos](https://support.google.com/youtube/answer/9884579?hl=pt-BR).
4. Assistir ao episódio inteiro sem som para avaliar ação e continuidade, depois com som para avaliar história, pausas e sincronia. Conferir no celular, validar a medida de 12,5 cm, o corpo liso e a distinção entre ilustração e caso documentado. Fazer revisão profissional de saúde e validação técnica do arquivo. Verificar CC na prévia privada somente após autorização de envio.

**Pronto quando** todos os planos narrativos tiverem ação própria, as quatro fichas permanecerem legíveis, o início e o final corresponderem à revisão, e vídeo, áudio, legendas e metadados forem conferidos juntos. Registrar pendências antes de declarar conclusão. Publicar requer autorização separada.
