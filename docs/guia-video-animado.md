# Guia do vídeo animado de apoio

Como fazer a "ficha animada" de um parasita: quem é, onde vive, como se reproduz, como identificar e como evitar. Tudo desenhado por código, sem gastar crédito e sem placa de vídeo. Escrito em 01/01/2027, depois do teste da lombriga aprovado por Rafael ("ficou ótimo, gostei").

- **Modelo aprovado:** `videos/01-lombriga/apoio/teste-estilo/` (44 s: abertura + 7 trechos)
- **Modelo do vídeo completo:** `videos/01-lombriga/apoio/completo/` (3min51s: abertura + 18 cenas; aprovado por Rafael em 01/01/2027)
- **Início e fim iguais em todos os vídeos:** [roteiro padrão](roteiro-abertura-e-fim.md), código em `videos/01-lombriga/apoio/serie/`. Início aprovado por Rafael: "Porta sem fala". Fim também sem fala, do jeito que ele descreveu, e também aprovado
- **Modelo de roteiro:** `videos/01-lombriga/apoio/roteiro-completo.md` (18 cenas, cada uma com fala, ação, texto na tela e fonte)
- No GitHub estão o roteiro e o código. Vídeo, voz e imagens existem só no PC. Em outro computador, crie a pasta `teste-estilo/voz` e rode `voz.py`, `voz_abertura.py` e `som.py` antes de exportar.

## Ordem fixa de todo vídeo

Regra de Rafael em 01/01/2027: daqui para frente, todo vídeo animado tem estas 4 partes, sempre nesta ordem.

| Parte | O que é | O que muda em cada parasita |
|---|---|---|
| 1. Início padrão (6 s) | Porta sem fala, parede de vidros, o parasita sai do vidro | O parasita e o lugar onde a tela abre |
| 2. Abertura do episódio (11 a 13 s) | Fato estranho, nome e promessa | Tudo |
| 3. Conteúdo | Quem é, onde vive, como identificar e como evitar | Tudo |
| 4. Fim padrão (15 s) | Sem fala e sem número: o parasita volta para o vidro e para a estante, a pergunta aparece na tela e a porta fecha com o nome do canal | O parasita e o nome dele |

**O vídeo casa com o início:** o parasita que sai do vidro é o do vídeo, e a tela abre no lugar por onde ele entra no corpo (na lombriga, a boca; em outro, pode ser a pele). A abertura começa nesse mesmo lugar. Detalhes no [roteiro padrão](roteiro-abertura-e-fim.md).

## O que ele aprovou e o que rejeitou

| Versão | Resultado | Por quê |
|---|---|---|
| Piloto: imagens prontas do Codex com partes animadas | Rejeitado | "Uma imagem estática com um negócio se mexendo" |
| Desenho animado por código, cena inteira no mesmo traço | Aprovado o estilo | Tudo se mexe, sem mistura de foto com desenho |
| Mesmo estilo, traço refinado | Aprovado | Antes havia "umas partes meio estranhas" |
| Abertura apresentando o bicho | Aprovada | Ele quer algo "de cara", melhor que "vamos aprender sobre" |
| Vídeo completo da lombriga | Aprovado | "Ficou muito legal". Pediu início e fim iguais em todos e nenhuma citação da história do EP01 |
| Início padrão com voz falando da sala e do vidro | Desenhos aprovados; voz e texto rejeitados | "Muito estranho". Ele quer suspense sem explicar nada, que sirva para todos e siga um formato já usado pelos mais vistos |
| Início "Porta sem fala": 6 s, sem voz, só a placa e um "?" escritos | Aprovado em vídeo em 01/01/2027 | Ele escolheu este entre 3 roteiros |
| Fim falado, com contagem de parasitas e votação entre três | Rejeitado | "Muito limitado". Ele não quer que pareça que existe um número certo: "a gente deixa um número aberto" |
| Fim sem fala: vidro, estante, pergunta na tela e a porta fechando com o nome | Aprovado no vídeo inteiro em 01/01/2027 | Ele descreveu este fim |

## Ordem de trabalho

Regra de Rafael em 01/01/2027: ele dá o tema e recebe o vídeo inteiro pronto. O processo completo, com o "pronto quando" de cada etapa, está na skill `atlas-episodio`, caminho A.

1. **Fontes e roteiro.** O roteiro já sai com as 4 partes da [ordem fixa](#ordem-fixa-de-todo-vídeo). Uma ação com começo e fim diferentes em cada cena. Não parar para aprovar texto: ele decide vendo.
2. **Voz de todas as cenas, já com a voz final.** O desenho segue a palavra falada. Trocar a voz depois obriga a refazer os tempos.
3. **Teste curto** (30 a 45 s) com a abertura, o parasita novo e a cena mais difícil. No formato já aprovado, mandar no chat e seguir sem esperar. Só formato novo para e espera o OK dele.
4. **Animar o resto** em blocos de 3 ou 4 cenas, olhando uma folha de quadros por bloco.
5. **Som**, exportação, conferência e entrega.

Não pule o teste curto. Foi ele que mostrou cedo que o piloto estava no caminho errado.

## Abertura

Antes dela entra o início padrão da série (porta, estante e vidro), igual em todos: [roteiro padrão](roteiro-abertura-e-fim.md).

**Fórmula (cerca de 11 s):** fato estranho no corpo de quem assiste → nome do bicho → promessa do vídeo.

> Tem um verme que entra pela boca, passa pelo pulmão e vai morar no intestino. O nome dele é lombriga. E hoje você vai conhecer essa inquilina de ponta a ponta.

**Na tela:** o percurso acontece enquanto é falado, depois surge o nome em letras grandes com o nome científico, e a câmera chega perto do bicho.

**De onde veio:** falas iniciais dos vídeos mais vistos do assunto, lidas pelas legendas em 01/01/2027. As imagens não foram assistidas.

| Vídeo | Visualizações | Como começa |
|---|---|---|
| [Kurzgesagt, ameba](https://www.youtube.com/watch?v=7OPg-ksxZ4Y) | 15,2 mi | Apresenta o vilão pelo nome e pelo poder |
| [Kurzgesagt, doenças esquecidas](https://www.youtube.com/watch?v=qNWWrDBRBqk) | 13,3 mi | História chocante |
| [TED-Ed](https://www.youtube.com/watch?v=g09BQes-B7E) | 4,8 mi | Pergunta em forma de enigma |
| [Discovery Brasil, lombriga](https://www.youtube.com/watch?v=wTbMCVLB0Yc) | 2,7 mi | Direto no choque |
| [SciShow](https://www.youtube.com/watch?v=ABeBqbBy2Lo) | 2,1 mi | Diz que você não mora sozinho no seu corpo |
| [Chamo Gutiérrez, lombriga](https://www.youtube.com/watch?v=gmnTED4_vf8) | 1,4 mi | Apresenta aos 3 s e promete o trajeto |

Nenhum dos lidos abre com "vamos aprender sobre". São poucos vídeos: serve de direção, não de prova.

**Para o próximo parasita:** ache o fato mais estranho dele que tenha fonte e use a mesma fórmula com outra frase. Para pesquisar de novo: `apoio/aberturas/busca.py` (lista por visualizações) e `abre.py` (falas iniciais).

## Estilo aprovado

- **Livro ilustrado.** Fora do corpo: papel e cores quentes. Dentro do corpo: azul-petróleo.
- **Ponto dourado = ovo ou infecção**, do começo ao fim do vídeo.
- **Traço à mão que treme** 8 vezes por segundo. É o que tira a cara de imagem parada.
- **Lente redonda turquesa** para mostrar o que está por dentro.
- **Parasita fiel à anatomia,** sem olhos nem cara de gente. A lombriga não tem anéis, afina nas duas pontas e tem 3 lábios.
- **Pessoas simples,** com cabelo, queixo e mãos bem resolvidos. É onde o olho percebe defeito primeiro.
- **A palavra falada dispara a mudança na tela.** A imagem troca a cada poucos segundos.
- **Passagem em círculo** ao entrar ou sair do corpo; corte seco no resto.
- **Som acompanha a ação,** com trilha leve que fica mais funda dentro do corpo e abaixa durante a fala.

## Peças que dá para reaproveitar

Um comando monta a base do vídeo novo. Na pasta `videos/01-lombriga/apoio`, trocando `02-oxiuros`:

```powershell
python novo.py 02-oxiuros
```

Ele cria `videos/02-oxiuros/apoio` com 28 arquivos: `teste-estilo` (traço e abertura), `completo` (conteúdo e narração), `serie` (início e fim) e `final` (montagem). As pastas mantêm os nomes porque uma chama a outra. Não leva fala, vídeo nem roteiro da lombriga e não mexe em pasta que já existe. Conferido em 02/01/2027: com o roteiro e as falas da lombriga dentro, o vídeo novo saiu com os mesmos tempos, o mesmo som e as mesmas imagens do original.

**Onde mexer para trocar o parasita**

| O que muda | Onde, dentro de `apoio` |
|---|---|
| Falas e cenas | `roteiro-completo.md`, novo. O `voz.py` lê as falas dali: título `### Cena N` e linha `- **Fala:**` |
| Pausa depois de cada fala | `completo/voz.py`: a lista `DEPOIS`. Sem ela, 0,6 s. A quantidade de falas ele conta sozinho |
| Abertura: nome, nome científico e percurso | `teste-estilo/abertura.js`: `NOME`, `LETRA`, `ROTA` e o texto do nome científico |
| Desenho do parasita e do ovo | `teste-estilo/traco.js`: `verme`, `serp`, `ovo`, `ovinho`. De perto: `labios`, `larva` e `casca`, em `completo/pecas.js` |
| Cenas, ordem e cortes | `completo/parte1.js` a `parte4.js` e `completo/montagem.js`. Sem `ANCORA` nem `antigo`: só existem porque 4 partes da lombriga nasceram antes da voz final |
| Ruídos presos às palavras | `completo/som.py` |
| Vidro e lugar na estante | `serie/colecao.js`: `LUGAR`. Já têm desenho: lombriga, tênia, oxiúro, tricuro, fascíola, esquistossomo, piolho, carrapato, pulga, berne, sarna, giárdia, tripanossomo, ameba, toxoplasma e plasmódio |
| Parasita saindo e voltando, e os nomes | `serie/inicio.js` (`lombrigaAnda`, `lombrigaVem`) e `serie/fim.js` (`LUGAR.lombriga` e a etiqueta) |

A duração e o quadro em que o fim começa saem sozinhos do `marcas.js`, no desenho, no som e no conferidor.

**As peças, uma a uma**

| Arquivo | O que tem | No próximo parasita |
|---|---|---|
| `traco.js` | Traço, cores, câmera, pessoas, mãos, nuvem, árvore, lente, lombriga e ovo | Reaproveita quase tudo. Desenhe de novo o parasita (`verme`) e o ovo (`ovo`) |
| `cenas.js` | Sala, rua, corpo com órgãos, intestino por dentro, pão, terra, copo, folha e a montagem | Corpo, intestino, rua e objetos servem. Troque a ordem e os tempos |
| `abertura.js` | Percurso do ovo e letreiro com o nome | Troque o percurso, o nome (`NOME`) e os tempos |
| `som.py` | Trilha e ruídos feitos por código, sem música de terceiros | As funções servem. Troque a lista de tempos |
| `voz.py` | Grava as falas com a voz padrão, confere e guarda o segundo de cada palavra | Igual, menos a lista `DEPOIS` |
| `refaz.py` | Regrava só a frase torta e emenda na pausa | Igual |
| `capitulos.py` | Escreve os capítulos na folha do YouTube, com o tempo tirado da voz | Igual. `python capitulos.py completo "c01=Nome" "c03=Nome" --grava` |
| `novo.py` | Monta a base de outro vídeo | Fica só na lombriga |
| `exporta.py` | Transforma a cena em vídeo ou em fotos de conferência | Igual |
| `gera.py` | Exporta em 3 partes, junta com o som e confere | Igual |
| `nomes.py` | Acusa nome repetido entre os arquivos de uma cena | Igual. `python nomes.py` com todos os .js citados no `cena.html` |
| `foto.py` | Folha de fotos no segundo de uma cena ou no instante de uma palavra | Igual. `python foto.py completo folha.jpg 3 c04:0.5,2.1 c15:p4` |
| `leve.py` | Cópia em 720p com menos de 30 MiB, para mandar no chat | Igual. `python leve.py ENTRADA.mp4 SAIDA.mp4` |

**Comandos**, dentro de `apoio`:

```powershell
cd teste-estilo; python som.py; cd ..
python gera.py teste-estilo 43.95 teste-estilo/teste-estilo.mp4
```

Para ver só alguns quadros: defina `CENA` como `teste-estilo/cena.html` e rode `python exporta.py fotos PASTA 1.5 4.2 7.8`.

**Tempo medido neste PC:** 44 s de vídeo exportam em cerca de 2 minutos; 3min40s, em 8 a 11. Conferir todos os quadros leva uns 7 minutos, com três trechos ao mesmo tempo; a cópia leve, uns 4. Gravar 19 falas levou 50 minutos, e refazer 9 frases, 27.

**Para um vídeo com várias cenas, parta de `completo/`, não do teste.** Lá cada cena conta o tempo do próprio início e pergunta o segundo da palavra com `diz(cena, 'palavra')`. O `som.py` de lá usa as mesmas palavras. Trocar a voz ou a ordem das cenas não obriga a refazer os tempos à mão. Os textos da tela e as palavras-chave, sim, mudam com o parasita.

## Voz

- **Decisão de Rafael em 01/01/2027: nada de vincular conta ou cartão para ter voz.** Ele quer caminho grátis e prefere a própria voz, gravada uma vez e copiada por uma ferramenta. Não insistir no Azure.
- **Voz padrão do canal: a do João, clonada no PC.** Vale para todo vídeo, animado ou história, sem perguntar de novo (pedida e aprovada por Rafael em 02/01/2027: clonagem vocal com síntese de fala). O áudio que ele manda é **só amostra**: nunca montar a narração com ele nem pedir que gere mais áudio em site.
  - Amostra: 10 s da voz "67002 - João", do [TTSMaker](https://ttsmaker.com/br), em `%USERPROFILE%\.atlas-voz\copia\amostra-joao.wav`. Voz clonada: `copia/voz-padrao.pt`. O `voz.py` e o `fala.py` já usam essa.
  - Só na lombriga a narração aprovada está fora do lugar, em `apoio/narracao-joao`: para mexer nela, defina `NARRACAO` com esse caminho completo e use o `voz.py` de `narracao-propria`.
  - **Licença, lida em 02/01/2027:** os [termos do TTSMaker, seção 6](https://ttsmaker.com/terms-of-service), deixam usar e modificar o áudio gerado lá, também para ganhar dinheiro. Sobre **clonar a voz, não dizem nem que pode nem que não pode**; a licença não transfere os modelos de voz deles, e a seção 2 proíbe copiar ou extrair esses modelos. **Decisão de Rafael em 02/01/2027, sabendo disso:** publicar com essa voz e trocar se der problema. O aviso de voz feita com IA no fim do vídeo fica.
- **Reserva: a voz do Rafael, copiada por IA no PC.** Ele aprovou o teste em 01/01/2027, ouvindo 4 frases que nunca gravou, mas não o vídeo da lombriga com ela. A voz foi mapeada uma vez e lê qualquer texto: **não pedir gravação nova e não montar narração com o áudio dele**, que foi só amostra.
- **Ferramenta:** [Qwen3-TTS 0.6B](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-Base), licença Apache 2.0, grátis, sem conta e sem internet depois de baixada.
- **Onde está:** `%USERPROFILE%\.atlas-voz`, fora do projeto. A voz mapeada é `copia/minha-voz.pt` (44 KB), feita pelo `copia/mapeia.py` com 12 s da gravação dele (`amostra-dark`). É dado pessoal: nunca no repositório nem em site. Se sumir, rode o `mapeia.py` de novo.
- **Só clonar o João e o Rafael.** Não copiar o Andrew nem a voz de outra pessoa.
- **Gravar a narração de um vídeo**, dentro de `videos/NN-nome/apoio/completo`, com `%USERPROFILE%\.atlas-voz\venv\Scripts\python.exe`:
  1. `voz.py --grava`: lê o roteiro e grava o que falta. Cada segundo de fala leva de 8 a 10 s. Vai de 2 em 2 falas: 4 juntas deixaram o PC com 0,8 GB de memória livre.
  2. `voz.py --confere`: mostra, fala por fala, o que o computador ouviu de diferente do texto. Grafia de mesmo som ("comprida" e "cumprida") não é erro. Para refazer uma fala, apague o `.wav` e o `.json` dela e rode `--grava 11` (outro número, outra leitura).
     Metade das falas costuma vir com uma palavra torta. Para refazer só a frase e emendar na pausa: `refaz.py c12:0 c18:2` (cena e número da frase, contando do zero), e depois `--confere` de novo. Ele tenta até 6 vezes cada frase, fica com a melhor e guarda a original em `voz/antes`. Para ajudar a pronúncia, escreva a frase do jeito que se fala: `"c12:1=O oxi-úro tem..."`, com hífen, foi a grafia que fez "oxiúro" sair certo. "Potável", na voz do Rafael, só saiu certo com vírgula dos dois lados.
  3. Com tudo pronto, o `--confere` junta as falas, grava o `marcas.js` e acerta as pausas para o conteúdo acabar no compasso da trilha.
  4. `python som.py` em `completo` (trilha do conteúdo), depois em `serie` (início e fim) e por último em `final`, que emenda as três partes. Nessa ordem: o último usa o que os outros dois fizeram.
  5. Em `completo`, com `CENA` valendo `final/cena.html`: `python confere.py 1`. Para ir mais rápido, três trechos ao mesmo tempo (`confere.py 1 0-75`, `1 75-150`, `1 150-221`). Depois, `gera.py`. O gravador de voz nunca roda em dobro: ele usa de 4 a 6 GB de memória.
- **Medidas da cópia:** semelhança com a voz dele de 0,79 a 0,83; duas gravações dele entre si dão de 0,79 a 0,86, e a voz de outra pessoa, 0,24. Eco de 0,18 s, aprovado assim.
- Para ler qualquer frase solta com a voz padrão: `copia/fala.py texto.txt saida.mp3`, uma frase por linha.
- O segundo de cada palavra sai do faster-whisper. Na narração antiga, metade das palavras que comandam o desenho ficou a até 0,04 s do tempo certo, 90% a até 0,11 s e a pior a 0,5 s: conferir no vídeo.
- **Descartados:** MOSS-TTS-Nano (erra palavra: "verme" saiu errado em 4 de 4) e montar o vídeo com as gravações dele (ele não quer, e dá trabalho em todo vídeo).
- **A narração antiga, com o Andrew, é rascunho:** está em `completo/voz` e no EP01. Não serve para publicar (motivo abaixo).
- Com o Andrew, escreva números e siglas por extenso, senão podem sair em inglês.
- O gravador (edge-tts 7.4.3) fica em uma pasta temporária do Windows, `%TEMP%\atlas_voice_lib`. Se ela sumir: `python -m pip install --target "$env:TEMP\atlas_voice_lib" edge-tts==7.4.3`. Para o kit do Azure, o mesmo comando com `azure-cognitiveservices-speech==1.53.2`.
- A versão 7.2.8, instalada no Python, dá erro 403. É a versão, não o serviço fora do ar.
- **Licença da voz, conferida em 01/01/2027: a gravação atual não serve para vídeo monetizado.** O YouTube exige direito comercial sobre todo som e imagem do vídeo ([regra](https://support.google.com/youtube/answer/2490020)). O edge-tts é um programa gratuito não oficial, e não achei documento da Microsoft que libere uso comercial do áudio dele ([o fórum dela responde o mesmo](https://learn.microsoft.com/en-us/answers/questions/6102333/is-microsoft-edge-tts-permitted-for-commercial-use)).
- **Como alguém saberia de quem é a voz** (pergunta de Rafael, conferido em 01/01/2027):
  - No arquivo não há marca escrita. Nos 20 mp3 da narração, o único nome legível é LAME, o programa que compacta mp3. No vídeo final, só o do ffmpeg.
  - A Microsoft documenta uma marca que não se ouve, nas vozes copiadas de pessoas ([nota dela](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/speech-service/text-to-speech/transparency-note)). Para voz pronta, como o Andrew, não achei documento que diga que põe nem que não põe.
  - O YouTube compara o vídeo com arquivos entregues pelos donos de direitos ([Content ID](https://support.google.com/youtube/answer/2797370)). Não achei nada que diga que ele reconhece a voz de uma empresa.
  - O problema é de licença, não de detecção: o YouTube pode pedir prova de direito comercial sobre o som, e o programa não oficial não dá essa prova.
- **Voz própria copiada por IA:** o YouTube põe esse caso na lista do que [não precisa ser declarado](https://support.google.com/youtube/answer/14328491). O aviso do fim padrão pode ficar.
- **Guardado, Rafael recusou em 01/01/2027:** gravar a mesma voz, `en-US-AndrewMultilingualNeural`, no Azure Speech, plano pago (S0). Os [termos da Microsoft](https://www.microsoft.com/licensing/terms/productoffering/MicrosoftAzure/MCA) dão uso comercial só a quem está no plano pago; o grátis (F0) não serve, e áudio feito nele [teria de ser refeito](https://learn.microsoft.com/en-us/answers/questions/5805156/please-clarify-the-conflicting-information-regardi).
  - Custo: US$ 15 (R$ 85,16) por 1 milhão de caracteres, antes de impostos, na [tabela da Microsoft](https://prices.azure.com/api/retail/prices). A narração da lombriga tem 2.922 caracteres: cerca de R$ 0,25 por gravação completa.
  - Direitos: a cláusula não cita royalties nem prazo para usar o áudio. Em troca, a Microsoft exige avisar que a voz é sintética ([código de conduta](https://learn.microsoft.com/en-us/legal/ai-code-of-conduct)). O aviso do fim padrão cumpre isso: não tirar.
  - A conta é do Rafael, pelo botão "Pré-pago" da [página da Microsoft](https://azure.microsoft.com/pt-br/pricing/purchase-options/azure-account), que quer dizer pagar só pelo uso. No Brasil só passa [cartão de crédito](https://azure.microsoft.com/pt-br/pricing/offers/ms-azr-0003p/): débito, pré-pago e [virtual](https://learn.microsoft.com/en-us/azure/cost-management-billing/troubleshoot-billing/troubleshoot-declined-card) são recusados.
  - O kit de programação do Azure também informa o segundo de cada palavra ([`WordBoundary`](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-speech-synthesis)), que é do que o `marcas.js` precisa.
  - Não verificado: se a fala sai idêntica à atual. O gravador compara palavra por palavra e diz se basta trocar o som ou se é preciso exportar o desenho de novo. Na voz de hoje, 2 falas gravadas outra vez saíram com os mesmos tempos.
  - Não verificado: se usar só o crédito grátis de conta nova conta como plano pago.
- **Como regravar no Azure**, só se Rafael mudar de ideia:
  1. Rafael cria a conta.
  2. No portal do Azure, ele cria o recurso de fala: região East US e plano pago S0. O F0 é o grátis e não serve.
  3. Ele guarda a chave cifrada no próprio PC, sem mandar no chat: `Read-Host 'Cole a chave do Azure e aperte Enter' -AsSecureString | ConvertFrom-SecureString | Set-Content "$env:USERPROFILE\.atlas-azure"`.
  4. Na pasta `videos/01-lombriga/apoio/narracao-azure/`: `python voz.py` mostra o custo, `python voz.py --grava` grava e compara, `python ../completo/som.py` põe a trilha.
  5. Tempos iguais: trocar só o som do vídeo. Tempos diferentes: usar o `marcas.js` novo e exportar. Rafael vê o vídeo antes de publicar.
  - Testado sem a chave: custo, chave errada, leitura da chave cifrada e montagem, que saiu idêntica à aprovada com o mesmo áudio. A gravação de verdade ainda não foi testada.
- **Regravar antes de publicar:** o YouTube [não deixa trocar um vídeo já publicado](https://support.google.com/youtube/answer/55770).
- **Saída grátis, com voz pronta:** Kokoro, [licença Apache 2.0](https://huggingface.co/hexgrad/Kokoro-82M), 3 vozes em português do Brasil. Testada no PC do Rafael em 01/01/2027, sem conta e sem internet: 9 s de fala em 8 s, com 30 e 31 das 31 palavras certas em duas das vozes. Não copia voz.
- Não achei regra do YouTube que proíba voz sintética. O risco é outro: canal com vídeos que parecem feitos no mesmo molde [não monetiza](https://support.google.com/youtube/answer/1311392). Início e fim iguais são aceitos; o conteúdo de cada parasita tem de mudar de verdade.

## Erros desta vez e como evitar

**Desenho**

| O que aconteceu | O que fazer |
|---|---|
| Imagem pronta com um pedaço animado ficou falsa | Cena inteira no mesmo traço |
| A lombriga formava uma ponta nas curvas fechadas | O contorno descarta pontos que caem dentro do próprio corpo (já está em `verme`) |
| A lombriga nascia embolada | Fazer entrar já esticada, de fora da tela |
| Letreiro com emenda visível quando o bicho atravessava a letra | Cortar a letra em duas partes alinhadas ao pixel |
| Legenda colada no desenho, vapor na frente do rosto | Olhar a folha de quadros procurando sobreposição |
| Cabeça sem cabelo ou queixo, mordida do pão em ziguezague | Ampliar pessoas, mãos e objetos antes de entregar |
| Vídeo começava 0,3 s parado | A primeira ação começa no segundo zero |
| Uma luz apagava antes de a outra acender e a tela ficava preta por 0,1 s | Cruzar as duas: a nova começa antes de a velha sumir |
| A câmera se afastou além do fundo e apareceu uma moldura preta em 3 cenas | Pintar o fundo maior que a tela (`marLargo`, `papelao`). O `confere.py` acusa a tela descoberta |
| Selo de "certo" cobria um número; etiquetas cortadas na borda | Olhar o último segundo de cada cena, quando todos os elementos já entraram |
| Ovo em cima do rosto, tênia atrás da etiqueta, placa cobrindo os pés | Olhar também o primeiro quadro depois de cada corte |
| Detalhe importante pequeno demais; etiqueta comprida demais | Mais zoom; etiqueta em 2 linhas, separadas por uma barra em pé |
| Curva com poucos pontos quebrou 4 quadros | Mínimo de 20 pontos. `curva()` muda a quantidade conforme a distância: para duas bordas paralelas, usar sempre a mesma quantidade |
| Círculo com raio negativo derrubou o quadro: o seno de 3,1416 já é negativo | Usar 3.14 ou travar o raio em zero |
| Objeto surgia crescendo do nada | Surgir por transparência, não por tamanho |
| Brilho lavava a placa; luz saía em faixas | Recortar o brilho na forma e pintar a mesma luz num retângulo só |

**Técnica**

| O que aconteceu | O que fazer |
|---|---|
| Dois arquivos com o mesmo nome global derrubaram a página inteira | `nomes.py` com todos os .js da página e `node --check arquivo.js` depois de mexer |
| Exportei 3 vezes por defeito achado depois, de 8 a 10 min cada | `confere.py 1`, com todos os quadros, antes da **primeira** exportação |
| `diz` chamado fora da função da cena quebrou a página | Chamar só dentro da função: `diz` é carregado depois |
| Colocar a abertura no começo deslocou todos os tempos do desenho e do som | Contar o tempo de cada cena a partir do início dela |
| Primeiro arquivo com 233 MB e cor fora do padrão | O `exporta.py` já sai leve e com a cor certa |
| O teste de imagem parada não acusou nada porque o aviso estava escondido | Usar a conferência do `gera.py` |
| As duas gravações tinham volumes diferentes | `fala()`, no `som.py`, iguala |
| Eu disse que o gravador de voz estava bloqueado, e era só a versão antiga | Testar a outra versão antes de dizer que não dá |
| `ConnectionResetError` durante a exportação | Inofensivo |
| 92 fotos sem erro, e mesmo assim 4 quadros quebravam a cena | Rodar `confere.py`, do completo, antes de exportar: desenha os quadros sem gravar e acusa os que dão erro (1 a cada 2 quadros, uns 5 min para 3min51s; antes da entrega final, todos) |
| Ruídos da cena de alerta quase cobriam a voz | Medir voz contra trilha e ruídos, cena por cena. O `som.py` do completo imprime; manter 11 dB ou mais |
| Pico do som estourou | Baixar o ganho geral e a batida grave |
| Sopro cortado de repente no fim | Descida de 60 ms |
| A trilha do fim, sem fala, saía mais baixa que o resto | Nivelar em −18 LUFS, com pico de −1,5 dB |
| O aviso de IA sumia antes de dar para ler | Deixar 1,5 s a mais no fim |
| O chat recusou o vídeo acima de 30 MiB | `leve.py` |
| O gravador caiu com `ConnectionClosedBeforeAudio` | Esperar 20 s e repetir |
| CDC, NCBI e Microsoft recusam programa | Abrir no navegador do app |

## Ferramentas avaliadas

- **Flow:** gasta crédito. Deixar para o episódio principal.
- **Imagens do Codex:** ficaram boas e com anatomia coerente, mas misturadas com animação foram rejeitadas. Usam o limite da conta do ChatGPT.
- **Stickman Video Director:** não instalada. Não achei sinal de código malicioso, mas traz 3 programas fechados que não deu para verificar, ocupa cerca de 1,3 GB e pesa para este PC. Ficaram só as ideias: palavra dispara a ação, traço à mão, som no tempo do gesto.

## Antes de entregar

- As 4 partes na ordem fixa, e o parasita do vidro é o do vídeo.
- `nomes.py` sem repetição e, antes da primeira exportação, `confere.py 1` com 0 erros e 0 telas descobertas.
- `gera.py` sem imagem parada, sem tela preta e com todos os quadros.
- Folha de quadros olhada uma vez. Se ele disser que não precisa conferir, parar e entregar.
- Dizer que o som foi medido, não ouvido.

## Antes de publicar

- **Informação de saúde:** cada fala com a fonte anotada no roteiro. Regra de Rafael em 01/01/2027: a informação é conferida pelo assistente em fonte oficial aberta e lida (Ministério da Saúde, CDC, OMS, Manual MSD), e a palavra final é do Rafael. Não pedir revisão de profissional de saúde nem segurar vídeo por isso.
- Aviso de IA na tela. O completo já tem, junto da assinatura; o teste não.
- Voz final e licença.
- Autorização dele.
