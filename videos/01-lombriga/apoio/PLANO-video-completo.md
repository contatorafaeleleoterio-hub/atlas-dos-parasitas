# Plano: vídeo de apoio completo da lombriga

## Context

O teste de 44 s (estilo, traço e abertura) foi aprovado em 01/01/2027. Falta o vídeo inteiro: abertura + 18 cenas, cerca de 4min30s (estimativa), de graça, desenhado por código e leve para este PC.

- **Já pronto:** abertura e cenas 1, 6 e 9, mas no tempo da voz provisória (Antônio).
- **Falta:** voz final (Andrew, a do EP01), 15 cenas, som do vídeo todo e exportação.
- **Resultado esperado:** `videos/01-lombriga/apoio/completo/lombriga-completo.mp4`, no mesmo estilo do teste, pronto para a sua revisão. Publicar fica fora deste plano.

São 7 blocos, um por sessão. Você aprova em 2 pontos: as mãos (bloco 2) e o vídeo final (bloco 7).

## Decisões que já assumi (corrija se discordar)

1. **Cena 2 perde as duas primeiras frases** ("Esta é a lombriga. Nome científico..."). A abertura já diz o nome. Começa direto no número de pessoas.
2. **Cena 18 é gravada em duas partes.** A frase sobre o "episódio um" fica separada, porque o EP01 ainda não foi publicado. Se este vídeo sair antes, é só tirar essa parte.
3. **O teste aprovado não é alterado.** O vídeo completo usa os arquivos dele por referência.
4. **Aviso de IA** entra pequeno, junto da assinatura final.

## Status

Aprovado por Rafael em 01/01/2027. Em produção por rodadas no mesmo dia (meta dada por ele: entregar pronto, com provas). Retomar com: "continuar o vídeo de apoio".

- **Bloco 1, pronto:** 20 falas gravadas (Andrew entrega o tempo por palavra), total de 229,6 s (3min50s, e não 4min30s). Abertura e cenas 1, 6 e 9 conferidas em 20 fotos no segundo das palavras.
- **Bloco 2, pronto:** cena 15 desenhada com as mãos inteiras (o plano B não foi preciso). Trecho com voz em `apoio/completo/cena15-maos.mp4`. Aprovada junto com o vídeo completo.
- **Bloco 3, pronto:** cenas 2 a 5 desenhadas e conferidas em 27 fotos. Peças novas em `pecas.js`: `silhueta`, `fitaMetrica`, `labios`, `microscopio`, `bancada`, `espinha`.
- **Bloco 4, pronto:** cenas 7, 8 e 10 desenhadas e conferidas em 53 fotos. Peças novas em `pecas.js`: `intestino`, `larva`, `casca`, `ovoCru`, `corpoAberto` (com `SANGUE`, `TRAQUEIA`, `ENGOLE`) e `parada`.
- **Bloco 5, pronto:** cenas 11, 12 e 13 desenhadas e conferidas em 51 fotos. Peças novas em `parte3.js`: `salaCasa`, `lentePeito`, `oxiuro`, `tenia`, `frasco`.
- **Bloco 6 pronto (01/01/2027):** cenas 14, 16, 17, 18 e a chamada do episódio 1 desenhadas em `completo/parte4.js`, com a assinatura em função própria. 92 fotos olhadas, sem erro na página; textos da cena 14 iguais ao roteiro. O respiro final ganhou 1,5 s para dar tempo de ler o aviso de IA: o vídeo passa a ter 231,08 s.
- **Bloco 7, pronto e aprovado por Rafael (01/01/2027):** som em `completo/som.py`, com a voz 11 dB ou mais acima da trilha e dos ruídos em todas as cenas (medido, não ouvido). Vídeo em `completo/lombriga-completo.mp4`, só no PC: 231,08 s, 1920×1080, 5.546 quadros. Na conferência do arquivo inteiro apareceram e foram corrigidos: 4 quadros com erro na chamada do episódio 1, um instante sem luz na cena 3, o selo que cobria o número 2 na cena 4 e a borda da tela descoberta nas cenas 3, 4 e 18. O teste virou `completo/confere.py`.
- **Depois deste plano:** Rafael pediu início e fim iguais em todos os vídeos, sem a parte 2 da cena 18. Segue no [roteiro padrão](../../../docs/roteiro-abertura-e-fim.md).

## Como vai funcionar

Pasta nova `videos/01-lombriga/apoio/completo/`:

| Arquivo | Papel |
|---|---|
| `voz.py` | Grava as falas com Andrew e gera `marcas.js`, com o segundo de cada palavra contado do início da cena |
| `cena.html` | Carrega `../teste-estilo/traco.js`, `abertura.js`, `cenas.js` e depois os arquivos novos |
| `pecas.js` | Peças usadas em mais de uma cena |
| `parte1.js` a `parte4.js` | As 15 cenas novas, uma função por cena |
| `montagem.js` | Ordem das cenas, cortes, passagem em círculo e `window.quadro_` novo, que substitui o do teste |
| `som.py` | Trilha e ruídos, grava `voz/teste.wav` (nome que o `gera.py` espera) |

**Regras do código**
- Cada cena conta o tempo a partir de 0 e usa `diz(cena, 'palavra')` para saber quando agir. Nenhum segundo de fala escrito à mão.
- **Cenas prontas (abertura, 1, 6, 9):** função `antigo(cena, t)` converte o tempo novo no tempo do teste. Âncoras só nas 4 a 8 palavras que disparam ação, tiradas de `teste-estilo/voz/marcas.json` e `marcas-abertura.json`. Os cortes internos continuam os de `SECO` e `IRIS` em `cenas.js`; o corte de entrada é da montagem nova.
- Nomes únicos entre arquivos (tudo é global) e `node --check` depois de mexer.
- Regras de estilo e erros a evitar: `docs/guia-video-animado.md`. Fala, ação, texto na tela e fonte de cada cena: `apoio/roteiro-completo.md`.

## Blocos

### Bloco 1 • Voz e base
1. Gravar abertura e 18 cenas com `en-US-AndrewMultilingualNeural`, sem mudar velocidade nem tom, "SUS" como "Sus". Aproveitar de `voz/gravar_v3.py` a repetição em falha e a conferência de que o texto foi lido inteiro; de `teste-estilo/voz.py`, a marcação por palavra.
   - Não verificado: se o Andrew entrega o tempo por palavra. Se não entregar, usar o tempo por frase e dividir pelo tamanho das palavras.
2. Criar `cena.html`, `montagem.js` e `marcas.js`. Cena ainda não desenhada mostra só o número e a fala.
3. Encaixar abertura e cenas 1, 6 e 9 na voz nova.
4. Atualizar a fala da cena 2 e a divisão da 18 em `roteiro-completo.md`.

**Pronto quando:** as 19 falas estão gravadas e completas, a duração real é conhecida, e nas 4 partes prontas a ação cai na palavra certa (fotos no segundo de cada âncora).

### Bloco 2 • Teste das mãos (cena 15)
1. Desenhar mãos sujas → esfregando com espuma → água → limpas, a partir de `mao`, `maoSolta`, `punho`, `sujeira` e `unha` (`traco.js`).
2. Exportar só essa cena, com a voz, e mandar para você.
3. Se ficar falsa: trocar por close de sujeira e espuma, sem a mão inteira.

**Pronto quando:** você aprova a cena 15.

### Bloco 3 • Parte 1, quem é ela (cenas 2 a 5)
1. Peças em `pecas.js`: `silhueta` (usada em 2 e 10) e `fitaMetrica` (usada em 5, 12 e 18).
2. Cenas 2 (multidão e contador até 770 milhões) e 3 (luz percorre o `verme`).
3. Cenas 4 (boca de frente, 3 lábios, desenho novo) e 5 (fêmea até 35 cm, macho até 31 com cauda enrolada).

**Pronto quando:** critério comum, abaixo.

### Bloco 4 • Parte 2, vida e reprodução (cenas 7, 8 e 10)
1. Peças: `paredes` (intestino por dentro, a partir de `lumen`), `corpoAberto` (órgãos `PULMAO`, `FIGADO`, `ESTOMAGO`, `ESOFAGO`, `GROSSO`, `serp`) e `larva`.
2. Cenas 7 (contador até 200.000, a corrente leva os ovos) e 8 (o miolo do ovo se divide e vira larva).
3. Cena 10 (trajeto da larva, com `DESCE`, `SOBE`, `VOLTA` e `trilho` da abertura).

**Pronto quando:** critério comum.

### Bloco 5 • Parte 3, como identificar (cenas 11 a 13)
1. Cena 11: `pessoa` grande, lente na barriga e depois nos pulmões, tosse.
2. Cena 12: oxiúro e tênia (desenhos novos) e lombriga na mesma fita métrica, em escala real entre eles.
3. Cena 13: frasco no balcão, microscópio e o `ovo` entrando em foco.

**Pronto quando:** critério comum, e os textos na tela batem palavra por palavra com o roteiro (parte de saúde).

### Bloco 6 • Parte 4, tratamento e prevenção (cenas 14, 16, 17 e 18)
1. Cena 14: comprimido, luz muda de turquesa para vermelho na palavra "dor", sinais de urgência.
2. Cenas 16 (folha lavada) e 17 (corte do terreno, cano desvia os pontos dourados).
3. Cena 18: lombriga encolhe → larva → ovo → ponta do dedo, assinatura e aviso de IA.

**Pronto quando:** critério comum, com a mesma conferência de texto na cena 14.

### Bloco 7 • Som, exportação e entrega
1. `som.py`: copiar as funções de `teste-estilo/som.py` (`marimba`, `pizz`, `manto`, `pop`, `sopro`, `baque`, `bolha`, `fala`). Ruídos presos às palavras, trilha mais funda nas cenas 6, 7 e 10 e uma variação por parte, para não cansar.
2. Exportar com `gera.py` (cerca de 12 min, estimativa) e conferir.
3. Mandar para você, aplicar uma rodada de ajustes e registrar o que foi aprendido no guia.

**Pronto quando:** a verificação final passa e você aprova o vídeo.

### Critério comum dos blocos 3 a 6
- Cada cena tem começo e fim visivelmente diferentes, sem depender do som.
- Uma folha com 6 quadros por cena olhada uma vez: sem sobreposição, corte errado ou parte estranha.
- Nenhum erro na página e nenhum trecho parado.
- Commit local só dos arquivos do bloco e 1 linha no `HANDOFF.md`.

## Arquivos

- **Criar:** os da pasta `completo/`.
- **Alterar:** `apoio/roteiro-completo.md`, `HANDOFF.md` e, no fim, `docs/guia-video-animado.md`.
- **Usar sem alterar:** `apoio/gera.py`, `apoio/exporta.py`, `apoio/teste-estilo/*`, `voz/gravar_v3.py`.
- **Não tocar:** material do EP01 (`Entrega/`, `animacao/`, `corte/`, `voz/`, `imagens/v3/`, `plano-de-producao.md`, `preparacao-flow.md`).

## Verificação final

Dentro de `videos/01-lombriga/apoio` (trocar `DURACAO` pelo total mostrado pelo `voz.py`):

```powershell
cd completo; python som.py; cd ..
python gera.py completo DURACAO completo/lombriga-completo.mp4
```

- Quadros exportados iguais aos esperados, nenhuma parada, nenhuma tela preta, volume perto de −15 LUFS. O `gera.py` já mostra isso.
- Folha de quadros: as 19 partes na ordem do roteiro e com os textos certos.
- Números na tela conferidos com o roteiro: 30 cm, 770 milhões, 20 a 35 cm, 15 a 31 cm, 1 a 2 anos, 200.000, 18 dias, 2 a 3 meses, 1 cm.
- O som é medido, não ouvido. A aprovação de ouvido é sua.

## Fora deste plano (antes de publicar)

- Revisão por profissional de saúde, com atenção às cenas 11 a 14.
- Regravar a narração no Azure pago: a voz atual não tem licença comercial. Conferido em 01/01/2027; fontes e custo em [guia do vídeo animado](../../../docs/guia-video-animado.md), seção Voz.
- Sua autorização para publicar o vídeo.
- Nos blocos, o commit fica no PC. O envio ao GitHub acontece quando você encerrar a sessão, só com código e texto. Vídeo, voz e imagens continuam só no PC.
