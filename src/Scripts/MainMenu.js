import { SceneManager } from './SceneManager.js';

export class MainMenu {
    levelToLoad = 'nivel1';

    newGame() {
        SceneManager.loadScene(this.levelToLoad);
    }

    quitGame() {
        // volta ao menu da raiz do site, onde se escolhe o jogo
        window.location.href = '../';
    }
}
