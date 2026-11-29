import { SceneManager } from './SceneManager.js';

export class MainMenu {
    levelToLoad = 'nivel1';

    newGame() {
        SceneManager.loadScene(this.levelToLoad);
    }
}
