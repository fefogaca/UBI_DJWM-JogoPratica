import { Time } from './Time.js';

// só há um GameManager no jogo todo (singleton)
export class GameManager {
    static instance = null;
    music = new Audio();
    score = 0;

    constructor() {
        if (GameManager.instance !== null) {
            return GameManager.instance; // já existe, devolve esse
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
