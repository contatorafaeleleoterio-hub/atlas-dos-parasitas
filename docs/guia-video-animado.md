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

Copie a base inteira da lombriga, com as pastas nos mesmos nomes, porque uma chama a outra: `teste-estilo` (traço e abertura), `completo` (conteúdo), `serie` (início e fim) e `final` (montagem). São 35 arquivos, sem vídeo, voz nem imagem. No Git Bash, na raiz do projeto, trocando `02-oxiuros`:

```bash
B=videos/01-lombriga/apoio; D=videos/02-oxiuros/apoio
git ls-files $B | grep -E '/(teste-estilo|completo|serie|final)/|/(exporta|gera|nomes|foto|leve)\.py$' | while read -r f; do d="$D/${f#$B/}"; mkdir -p "$(dirname "$d")"; cp "$f" "$d"; done
```

**Onde mexer para trocar o parasita**

| O que muda | Onde, dentro de `apoio` |
|---|---|
| Falas e cenas | `roteiro-completo.md`, novo. O `voz.py` lê as falas dali: título `### Cena N` e linha `- **Fala:**` |
| Quantidade de falas e pausa depois de cada uma | `completo/voz.py`: o `20` do `assert len(L)==20` e a lista `DEPOIS` |
| Abertura: nome, nome científico e percurso | `teste-estilo/abertura.js`: `NOME`, `LETRA`, `ROTA` e o texto do nome científico |
| Desenho do parasita e do ovo | `teste-estilo/traco.js`: `verme`, `serp`, `ovo`, `ovinho`. De perto: `labios`, `larva` e `casca`, em `completo/pecas.js` |
| Cenas, ordem e cortes | `completo/parte1.js` a `parte4.js` e `completo/montagem.js`. Sem `ANCORA` nem `antigo`: só existem porque 4 partes da lombriga nasceram antes da voz final |
| Ruídos presos às palavras | `completo/som.py` |
| Trecho que o conferidor olha | `python confere.py 1 0-SEGUNDOS`: sem isso ele usa a duração da lombriga |
| Vidro e lugar na estante | `serie/colecao.js`: `LUGAR`. Já têm desenho: lombriga, tênia, oxiúro, tricuro, fascíola, esquistossomo, piolho, carrapato, pulga, berne, sarna, giárdia, tripanossomo, ameba, toxoplasma e plasmódio |
| Parasita saindo e voltando, e os nomes | `serie/inicio.js` (`lombrigaAnda`, `lombrigaVem`) e `serie/fim.js` (`LUGAR.lombriga` e a etiqueta) |
| Quadro em que o conteúdo e o fim começam | `final/montagem.js` (`MEIO`, `FINAL_`) e os mesmos números em `final/som.py` |

O `serie/confere.py` compara a abertura com a da lombriga aprovada: no episódio novo, ignore essa diferença.

**As peças, uma a uma**

| Arquivo | O que tem | No próximo parasita |
|---|---|---|
| `traco.js` | Traço, cores, câmera, pessoas, mãos, nuvem, árvore, lente, lombriga e ovo | Reaproveita quase tudo. Desenhe de novo o parasita (`verme`) e o ovo (`ovo`) |
| `cenas.js` | Sala, rua, corpo com órgãos, intestino por dentro, pão, terra, copo, folha e a montagem | Corpo, intestino, rua e objetos servem. Troque a ordem e os tempos |
| `abertura.js` | Percurso do ovo e letreiro com o nome | Troque o percurso, o nome (`NOME`) e os tempos |
| `som.py` | Trilha e ruídos feitos por código, sem música de terceiros | As funções servem. Troque a lista de tempos |
| `voz.py`, `voz_abertura.py` | Gravam a fala e guardam o segundo de cada palavra | Troque os textos e a voz |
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

**Tempo medido neste PC:** 44 s de vídeo exportam em cerca de 2 minutos; 3min51s, em cerca de 8.

**Para um vídeo com várias cenas, parta de `completo/`, não do teste.** Lá cada cena conta o tempo do próprio início e pergunta o segundo da palavra com `diz(cena, 'palavra')`. O `som.py` de lá usa as mesmas palavras. Trocar a voz ou a ordem das cenas não obriga a refazer os tempos à mão. Os textos da tela e as palavras-chave, sim, mudam com o parasita.

## Voz

- **Decisão de Rafael em 01/01/2027: nada de vincular conta ou cartão para ter voz.** Ele quer caminho grátis e prefere a própria voz, gravada uma vez e copiada por uma ferramenta. Não insistir no Azure.
- **A voz de hoje é rascunho.** O vídeo da lombriga e o EP01 usam `en-US-AndrewMultilingualNeural`, sem mudar velocidade nem tom. Serve para acertar o desenho, não para publicar (motivo abaixo).
- **O que Rafael quer (01/01/2027):** a voz dele, soando como a narração que ele aprovou, e liberada para monetizar. Ele não entende de áudio e falou em timbre só como exemplo: os ajustes são por conta do assistente, e ele aprova ouvindo.
  - Medidas da narração aprovada: 162 palavras por minuto, de 143 a 192 por cena (19 falas); tom mediano de 114 Hz, de 89 a 145 (5 falas); vídeo pronto com -15,3 LUFS, que é a medida de volume.
  - Ordem dos ajustes na voz dele: barulho, ritmo, volume e, por último e só um pouco, o tom. Copiar o acabamento, não a pessoa.
  - O `som.py` nivela a voz pelo pico. Na narração aprovada, o pico fica 17 dB acima do volume médio. Se na voz dele a diferença for maior, ela sai mais baixa que a aprovada: suavizar os picos antes.
- **Ferramentas que copiam voz no PC, grátis e sem conta** (testes de 01/01/2027, com uma voz sintética livre no lugar da do Rafael):
  - **MOSS-TTS-Nano: descartada.** É leve, mas erra palavra. Em 4 tentativas acertou de 26 a 29 das 31 palavras da abertura, e "verme" saiu errado nas 4. A voz original, no mesmo teste, fez 30 e 31.
  - **[Qwen3-TTS 0.6B](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-Base), licença Apache 2.0: baixada, ainda sem teste.** Falta medir palavras certas, semelhança e tempo por fala.
  - Mudar um pouco a voz funciona com o ffmpeg: `rubberband=pitch=0.92:formant=preserved,atempo=0.97` deixa mais grave e mais lenta.
  - O segundo de cada palavra sai do faster-whisper. Das 217 palavras que comandam o desenho, metade fica a até 0,04 s do tempo certo e 90% a até 0,11 s. Doze passam de 0,15 s, a pior com 0,5 s: conferir no vídeo.
- **Onde está:** `%USERPROFILE%\.atlas-voz` (3,9 GB), com o programa, os modelos e a pasta `teste`. Fica fora do projeto porque a amostra da voz do Rafael vai para lá. Ela é dado pessoal: nunca no repositório nem em site.
- **Só copiar a voz do Rafael.** Não copiar o Andrew nem a voz de outra pessoa.
- **Vídeo para ele ler** (pedido de Rafael em 01/01/2027: narrar vendo o vídeo): `videos/01-lombriga/apoio/narracao-propria/lombriga-para-ler.mp4`, 4min52s, sem som, só no PC. Frase da vez em letra grande em cima, a próxima em cinza, o filme embaixo e contagem de 3 s entre um take e outro. Sai do `guia-leitura.py --video` em cerca de 1 minuto. Sem o `--video`, ele só reescreve os takes, os tempos e as pausas do texto. O filme corre 10% mais devagar e nenhuma frase passa de 5 sílabas por segundo, para ele não se atropelar.
- **Eco:** acertar na gravação, porque [depois quase não dá para tirar](https://guides.library.ucsc.edu/DS/Resources/RecordingAudioAtHome).
  - O `mede.py`, na mesma pasta, mostra em quanto tempo o som some. Primeiro teste de Rafael, na sala com cozinha: 0,23 s. Voz do vídeo aprovado: 0,09 s, de 0,07 a 0,10 em 18 falas.
  - Alvo para ele ler o texto inteiro: até 0,15 s. O número é do assistente, tirado de salas simuladas, não de norma.
  - A montagem que passei a ele está no começo do texto de gravar: celular de 10 a 15 cm da boca, roupa ou cobertor grosso em volta. Fontes: [UC Santa Cruz](https://guides.library.ucsc.edu/DS/Resources/RecordingAudioAtHome), [Michigan State](https://leadr-msu.github.io/guides/audio-recording-at-home.html), [Sound on Sound](https://www.soundonsound.com/sound-advice/pop-shields-why-you-need-them) e [Neumann](https://www.neumann.com/en-ie/knowledge-base/neumann-im-homestudio/homestudio-academy/how-to-protect-your-microphone-against-pops).
- **Como continuar:**
  1. Teste de 2 falas, no PowerShell, dentro de `%USERPROFILE%\.atlas-voz\teste`: `..\venv\Scripts\python.exe grava.py "$env:USERPROFILE/.atlas-voz" pm_alex-ref.wav ref.txt saida falas-teste.json`. O `confere.py` conta as palavras certas e o `mesma.py` mede a semelhança.
  2. **Achar as gravações do Rafael.** Primeiro chega um teste de 20 s: medir com o `mede.py` e dizer o que mudar. Com o eco no alvo, ele lê [o texto inteiro](../videos/01-lombriga/apoio/narracao-propria/texto-para-gravar.md) 2 ou 3 vezes, com o vídeo para ler aberto no notebook. Combinado em 01/01/2027: gravar pelo link [vocaroo.com](https://vocaroo.com/), sem instalar nada, e colar o link no chat. Se ele usar outro gravador, os áudios chegam em Downloads com qualquer nome (wav, m4a, mp3, aac, ogg, amr). Guardar em `.atlas-voz/gravacoes` e converter com o ffmpeg para wav mono.
  3. **Escolher a melhor:** palavras certas das 531 (faster-whisper, que neste PC não abre o arquivo pelo caminho: converter para 16 kHz com o ffmpeg e passar o som como vetor), barulho nos 6 s de silêncio do começo, nenhum estouro e ritmo perto de 162 palavras por minuto.
  4. **Mandar 2 falas em 2 versões para ele ouvir:** a voz de verdade, tratada, e a copiada pelo Qwen (amostra de 10 a 15 s em `amostra.wav`, com o texto exato em `amostra.txt`). Dizer o tempo antes. Só seguir depois do OK dele.
  5. **Voz de verdade na lombriga:** cortar nas pausas de 3 s entre os 19 takes e gerar o `marcas.js` com o segundo de cada palavra. **Esse corte ainda não existe.** O texto não tem a fala `c18b`, que o vídeo final já não usa, mas `som.py`, `voz.py` e `parte4.js`, em `completo`, e `narracao-propria/voz.py` ainda contam com ela: tirar dos quatro.
  6. **Voz copiada nos próximos vídeos**, para sair do tema ao vídeo sem gravação nova. Em `videos/01-lombriga/apoio/narracao-propria/`, `voz.py` mostra quantas falas faltam e `voz.py --grava` grava. **A parte que grava ainda não foi testada.**
  7. Pôr a trilha (`python ../completo/som.py`), apontar `final/cena.html` para o `marcas.js` novo, trocar o quadro em que o fim começa em `final/montagem.js` e `final/som.py` e exportar.
- **Vocaroo, testado em 01/01/2027** no PC, com tela de celular e som falso (não em celular de verdade): abre sem conta e grava mono em MP3 de 96 kbit/s. Na engrenagem, "Remover ruído de fundo" e "Autoajuste de volume" vêm ligados; desligados, o navegador recebe o pedido sem os 3 filtros de ligação. O áudio vai para o servidor deles já durante a gravação e quem tem o link ouve: baixar logo e lembrar o Rafael de apagar, no mesmo navegador em que gravou.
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

- Revisão por profissional de saúde: sinais, diagnóstico e tratamento.
- Aviso de IA na tela. O completo já tem, junto da assinatura; o teste não.
- Voz final e licença.
- Autorização dele.
