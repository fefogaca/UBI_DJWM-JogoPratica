import { SceneManager } from './SceneManager.js';

export class MainMenu {
    levelToLoad = 'nivel1';

    newGame() {
        localStorage.setItem('score', '0');
        SceneManager.loadScene(this.levelToLoad);
    }

    showCredits() {
        SceneManager.loadScene('creditos');
    }

    quitGame() {
        // volta ao menu da raiz do site, onde se escolhe o jogo
        window.location.href = '../';
    }
}
