<div align="center">

# 🥤 Refrigerantes — Carrossel Animado

**Uma vitrine interativa de sabores feita só com HTML, CSS e JavaScript puro.**
Troque entre Morango, Abacate e Laranja e veja o fundo, o título e as frutas mudarem com uma animação suave.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Sem dependências](https://img.shields.io/badge/depend%C3%AAncias-nenhuma-success?style=for-the-badge)

</div>

---

## 📸 Preview

![Prévia do carrossel de refrigerantes mostrando o sabor Laranja](./imagens/preview_laranja.png)

| Morango 🍓 | Abacate 🥑 | Laranja 🍊 |
|:---:|:---:|:---:|
| `#EA3D41` | `#2D5643` | `#E7A043` |

🔗 **[Ver demo online](https://daviaguilar07.github.io/Site---Refrigerante/)**

---

## ✨ Sobre o projeto

Este projeto é uma página de apresentação de produto no estilo *hero slider*: cada slide ocupa a tela inteira e mostra uma lata de refrigerante de um sabor diferente, com o nome em letras gigantes ao fundo e as frutas em primeiro plano.

Ele foi pensado para praticar conceitos fundamentais de front-end:

- manipulação do **DOM** com JavaScript;
- **variáveis CSS** (custom properties) para temas dinâmicos;
- **`@keyframes`** para animações de entrada;
- uso de **`z-index`** e **`position`** para criar profundidade em camadas.

## 🎯 Funcionalidades

- 🔄 **Carrossel circular:** ao passar do último slide, volta ao primeiro (e vice-versa).
- ⬅️➡️ **Navegação por botões:** setas redondas translúcidas nas laterais da tela.
- 🎨 **Tema por sabor:** a cor de fundo de cada slide vem de uma variável CSS (`--background`) definida direto no HTML.
- 🎬 **Animação de entrada:** título e frutas sobem de baixo para o centro com *fade-in* (0,5s, `ease-in-out`) sempre que um slide é ativado.
- 🧱 **Efeito de profundidade em 3 camadas:** título atrás da lata, lata no meio e fruta desfocada na frente.
- 📦 **Zero dependências:** nada de frameworks, bibliotecas ou *build step*.

## 🧩 Como funciona

### Camadas visuais

Cada slide é composto por três elementos empilhados:

| Camada | Elemento | `z-index` | Papel |
|:---:|---|:---:|---|
| Frente | `img.fruit` | `3` | Fruta desfocada (*foreground blur*) que dá profundidade |
| Meio | `img.refri` | `2` | A lata de refrigerante, centralizada |
| Fundo | `div.title` | — | Nome do sabor em fonte de `12rem` |

### Lógica do carrossel

Apenas um slide tem a classe `.active` por vez (`display: block`); os demais ficam com `display: none`. O JavaScript só precisa trocar essa classe de lugar:

```js
next.onclick = () => {
    document.querySelector(".active").classList.remove("active")
    active = active >= count - 1 ? 0 : active + 1   // volta ao início no último slide
    list[active].classList.add("active")
}
```

Como o slide só passa a existir na tela quando ganha `.active`, a animação `toActive` é disparada novamente a cada troca:

```css
@keyframes toActive {
    from { top: 100%; opacity: 0%; }
}

.item.active img.fruit,
.item.active .title {
    animation: toActive 0.5s ease-in-out 1;
}
```

## 🛠️ Tecnologias

- **HTML5** — estrutura semântica dos slides
- **CSS3** — layout com `position: absolute`, variáveis CSS e animações
- **JavaScript (ES6)** — arrow functions, `querySelector` e manipulação de classes

## 📁 Estrutura de pastas

```
📦 refrigerantes
 ┣ 📂 imagens
 ┃ ┣ 🖼️ Morango-refrigerante.png
 ┃ ┣ 🖼️ Morango-refrigerante-foregroundBlur.png
 ┃ ┣ 🖼️ Abacate-refrigerante.png
 ┃ ┣ 🖼️ Abacate-refrigerante-foregroundBlur.png
 ┃ ┣ 🖼️ Laranja-refrigerante.png
 ┃ ┗ 🖼️ Laranja-refrigerante-foregroundBlur.png
 ┣ 📄 index.html
 ┣ 📄 style.css
 ┣ 📄 scripts.js
 ┗ 📄 README.md
```

> ⚠️ O HTML referencia as imagens na pasta `imagens/` com os nomes exatos acima (incluindo maiúsculas). Em servidores Linux (como o GitHub Pages) o nome do arquivo diferencia maiúsculas de minúsculas.

## 🚀 Como executar

Não é preciso instalar nada.

```bash
# 1. Clone o repositório
git clone https://github.com/DaviAguilar07/Site---Refrigerante.git

# 2. Entre na pasta
cd Site---Refrigerante

# 3. Abra o index.html no navegador
```

Você pode simplesmente dar dois cliques no `index.html`, ou usar a extensão **Live Server** do VS Code para recarregar automaticamente a cada alteração.

## 🎨 Como adicionar um novo sabor

1. Coloque as duas imagens do novo sabor na pasta `imagens/`:
   - `Sabor-refrigerante.png` (a lata)
   - `Sabor-refrigerante-foregroundBlur.png` (a fruta em primeiro plano)

2. Adicione um novo bloco `.item` no `index.html`, **antes** da `div.arrow`:

   ```html
   <div class="item" style="--background: #7B3FA0">
       <div class="title">Uva</div>
       <img src="imagens/Uva-refrigerante-foregroundBlur.png" class="fruit">
       <img src="imagens/Uva-refrigerante.png" class="refri">
   </div>
   ```

3. Pronto! O JavaScript conta os slides automaticamente (`list.length`), então o carrossel já inclui o novo sabor sem nenhuma alteração no código.

## 🎛️ Personalização rápida

| O que mudar | Onde | Propriedade |
|---|---|---|
| Cor de fundo de um sabor | `index.html` | `style="--background: #HEX"` |
| Tamanho do nome do sabor | `style.css` → `.item .title` | `font-size` |
| Tamanho da lata | `style.css` → `.item .refri` | `width` |
| Duração da animação | `style.css` → `.item.active img.fruit` / `.title` | `0.5s` |
| Estilo dos botões | `style.css` → `#prev, #next` | `background-color`, `border-radius`, etc. |

## 📚 O que aprendi

- Como usar **custom properties** do CSS para controlar o tema direto pelo HTML.
- Como criar **profundidade visual** combinando `position: absolute` e `z-index`.
- Como disparar uma **animação CSS** apenas trocando uma classe com JavaScript.
- Como fazer um **carrossel circular** usando o operador ternário.

## 👤 Autor

Feito com 💛 por Davi Aguilar

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/DaviAguilar07)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/davi-aguilar-1a4851407)

---

<div align="center">⭐ Se gostou do projeto, deixe uma estrela no repositório!</div>
