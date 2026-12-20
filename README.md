# danilocerq.github.io

Portfólio de Danilo Cerqueira (Analytics Engineer). Site estático: HTML, CSS e JavaScript puros, sem framework e sem etapa de build.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `index.html` | Todo o conteúdo, em português e inglês, e os estilos. |
| `sundial.js` | Troca de idioma, entradas suaves, ampliar imagens, e-mail e o relógio de sol. |
| `assets/` | Imagens, selos, retrato, PDFs do currículo e do portfólio. |

## Idiomas

Cada texto aparece duas vezes no HTML: `<span lang="pt">…</span><span lang="en">…</span>`.
O atributo `data-lang` no `<html>` escolhe qual aparece (regra `[data-lang=pt] [lang=en]{display:none}`).
A escolha vem de `?lang=en` na URL, depois da última escolha salva, depois do idioma do navegador.
Sem JavaScript, a página abre inteira em português.

## Relógio de sol (`sundial.js`)

- **Posição do sol:** função `sun(date)`, com as fórmulas do almanaque para o Rio de Janeiro (latitude −22,91°, longitude −43,17°, UTC−3). Devolve altura e azimute.
- **Seções no tempo:** a lista `SECT` diz o dia e a hora de cada seção. Para mudar, edite essa lista e a constante `SECT` do gerador (as duas precisam bater):
  - topo = agora
  - Projetos = 21 jun, 9h
  - Experiência = 21 dez, 7h
  - Sobre = 21 jun, 15h
  - Contato = 21 dez, 17h
  - rodapé = pôr do sol
- **Rolagem:** `goal()` converte a posição da página em (dia, hora). O sol fica na hora da seção e viaja no fim dela.
- **Sombra:** `shadowPoly()` projeta o desenho do próprio obelisco (fuste e ponta) na direção oposta ao sol, com comprimento proporcional a 1/tan(altura). A borda difusa aumenta com o comprimento da sombra (penumbra).
- **Luz nos obeliscos:** `faceTone()` aplica a luz de Lambert em cada face visível a partir do vetor do sol, dentro da faixa de tons do logo.
- **Desempenho:**
  - As linhas de data, as linhas das horas e as legendas ficam numa camada guardada, refeita só quando muda o tamanho ou o idioma.
  - O desenho só é refeito quando o sol se move, o mouse passa no mostrador ou a seção muda.
  - A animação pausa sozinha quando a aba fica oculta.
- **Legendas:** são posicionadas desviando umas das outras. Se não houver espaço, a legenda de data é omitida.

## Acessibilidade

- **Teclado e leitor de tela:**
  - Link "Pular para o conteúdo".
  - Menu de seções real (`<nav class="secnav">`), que aparece ao receber foco e marca a seção atual com `aria-current`.
- **Avisos:** um único aviso (`aria-live="polite"`) a cada troca de seção. Hora e altura do sol não são anunciadas.
- **Foco:** contorno visível em todos os controles.
- **Imagens:** as ampliáveis são botões com rótulo, e o visualizador fecha com Esc.
- **Preferências do sistema:**
  - `prefers-reduced-motion`: sem rolagem suave nem transições, e o sol vai direto para a posição.
  - `forced-colors`: o relógio some e o texto ocupa a largura toda.
  - `prefers-contrast: more`: textos secundários mais claros.

## Como editar textos

O `index.html` é gerado por `build.py` a partir de `content.json` e `template.html`, guardados fora do site. Para uma correção pequena, dá para editar direto no `index.html`. Edite os dois spans, PT e EN.

## Revisão de 19/12/2026

- **Conteúdo:** passou do JavaScript para o HTML. Agora é indexável e funciona sem JS. Os textos não mudaram.
- **Acessibilidade:** menu de seções acessível, aviso de seção, foco visível, contraste dos metadados e das legendas do mostrador (todos ≥ 4,5:1).
- **Relógio:**
  - Sombra com a forma real do obelisco e penumbra.
  - Luz de Lambert nas faces.
  - Faixa de contato com o chão.
  - Legendas sem sobreposição.
- **Gráfico do viés:** o zero foi para o meio (positivo à direita, negativo à esquerda) e virou uma tabela de verdade.
- **Casos:** o problema ganhou destaque. No caso III, o resultado (viés final) virou o número principal, e a lição sobre a validação curta, uma citação.
- **Desempenho:** camada fixa guardada e redesenho só quando muda algo.
- **Tablet (901–1200px):** coluna de texto mais estreita e relógio maior.
