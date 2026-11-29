![UBI](images/ubi-banner.png)

# Jogo Prático — DJWM

Repositório com os jogos feitos nas aulas práticas. Cada jogo e cada ficha está numa branch própria; o `main` serve só para explicar onde está cada coisa.

## Contexto

Trabalho da disciplina de **Desenvolvimento de Jogos Web e Móveis** — Informática Web, Móvel e na Nuvem, UBI 2025/2026, professor Nuno Carapito.

## Branches

| Branch | O que tem |
|---|---|
| [`jogo2d`](https://github.com/fefogaca/UBI_DJWM-JogoPratica/tree/jogo2d) | **Desert Run**, o jogo de plataformas 2D terminado (fichas 1 a 8) |
| [`ficha5`](https://github.com/fefogaca/UBI_DJWM-JogoPratica/tree/ficha5) … [`ficha8`](https://github.com/fefogaca/UBI_DJWM-JogoPratica/tree/ficha8) | O jogo 2D no fim de cada ficha |
| [`jogo3d`](https://github.com/fefogaca/UBI_DJWM-JogoPratica/tree/jogo3d) | O jogo 3D, que vai crescendo a cada ficha nova |
| [`ficha9`](https://github.com/fefogaca/UBI_DJWM-JogoPratica/tree/ficha9) | Primeira ficha do 3D: modelo, animações, câmara, movimento e Game Manager |

## Como entrar numa branch

```bash
git clone https://github.com/fefogaca/UBI_DJWM-JogoPratica.git
cd UBI_DJWM-JogoPratica
git checkout jogo3d   # ou jogo2d, ficha9, ...
npm install
npm run dev
```

Também dá para clonar logo a branch que interessa: `git clone -b jogo2d https://github.com/fefogaca/UBI_DJWM-JogoPratica.git`.

## Jogar no browser

Os dois jogos estão publicados no GitHub Pages:

- Jogo 2D: [fefogaca.github.io/UBI_DJWM-JogoPratica/jogo2d](https://fefogaca.github.io/UBI_DJWM-JogoPratica/jogo2d/)
- Jogo 3D: [fefogaca.github.io/UBI_DJWM-JogoPratica/jogo3d](https://fefogaca.github.io/UBI_DJWM-JogoPratica/jogo3d/)

O workflow do `main` faz a build das branches `jogo2d` e `jogo3d` e publica as duas. Sempre que há push numa delas, o site volta a ser publicado.

## Autor

[Felipe Dourado](https://github.com/fefogaca) · nº 53394  
UBI — Universidade da Beira Interior, Desenvolvimento de Jogos Web e Móveis 2025/2026
