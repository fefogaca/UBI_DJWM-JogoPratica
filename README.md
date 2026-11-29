![UBI](images/ubi-banner.png)

# Jogo 3D

Jogo 3D no browser, feito a partir da ficha 9. O Three.js desenha a cena, o Rapier (versão 3D) trata da física e o Vite serve as páginas: menu e nível. O jogo 2D está na branch [`jogo2d`](https://github.com/fefogaca/UBI_DJWM-JogoPratica/tree/jogo2d).

## Contexto

Trabalho da disciplina de **Desenvolvimento de Jogos Web e Móveis** — Informática Web, Móvel e na Nuvem, UBI 2025/2026, professor Nuno Carapito.

## Início rápido

```bash
git clone -b jogo3d https://github.com/fefogaca/UBI_DJWM-JogoPratica.git
cd UBI_DJWM-JogoPratica
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173). **Jogar** entra no nível e **Voltar** volta ao menu do site, onde se escolhe o jogo.

Para gerar a versão estática: `npm run build` e `npm run preview`.

## Jogar

Move com **W** / **A** / **S** / **D** ou com as setas e salta com **Espaço**. A câmara vai atrás do soldado. O chão tem paredes à volta: as duas de pedra veem-se, as outras duas são invisíveis. A música começa na primeira tecla. **Esc** pausa o jogo e abre o menu de pausa; a música também para.

No painel **Inspector** dá para mudar a velocidade, o salto e a gravidade, ligar ou desligar a música e mudar o volume. Com a velocidade acima de 4 o soldado corre, abaixo disso anda.

## Estrutura

| Ficheiro | Responsabilidade |
|---|---|
| `index.html`, `nivel1.html` | Uma cena por página: menu e nível 1 |
| `src/Scripts/MainMenu.js`, `SceneManager.js` | Botões do menu e troca de cena |
| `src/Prefabs/player.js` | Carrega o modelo `Soldier.glb` e as animações |
| `src/Prefabs/ground.js`, `parede.js` | Chão e paredes com collider |
| `src/Scripts/Player.js`, `Input.js` | Movimento e salto |
| `src/Scripts/CharacterController.js` | Cápsula e movimento com o character controller do Rapier |
| `src/Scripts/Animator.js`, `src/Animation/` | Animações (Idle, Walk, Run) com o AnimationMixer |
| `src/Scripts/GameManager.js`, `Time.js` | Pausa, menu de pausa e música de fundo |
| `public/assets/` | Modelos, texturas e sons |

## Autor

[Felipe Dourado](https://github.com/fefogaca) · nº 53394  
UBI — Universidade da Beira Interior, Desenvolvimento de Jogos Web e Móveis 2025/2026
