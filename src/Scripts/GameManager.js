import { Time } from './Time.js';

// Só existe um GameManager no jogo inteiro (singleton).
// O que tiver de passar de uma cena para a outra vai para o localStorage.
export class GameManager {
    static instance = null;
    music = new Audio();
    score = 0;

    constructor() {
        // se alguém tentar criar outro, recebe o que já existe
        if (GameManager.instance !== null) {
            return GameManager.instance;
        }
        GameManager.instance = this;
    }

    pause(paused) {
        if (paused) {
            Time.timeScale = 0.0;
        } else {
            Time.timeScale = 1.0;
        }
    }

    playMusic(clip) {
        this.music.src = clip;
        this.music.play();
    }
}
