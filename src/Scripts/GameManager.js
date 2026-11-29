import { Input } from './Input.js';
import { Time } from './Time.js';

// só há um GameManager no jogo todo (singleton)
export class GameManager {
    static instance = null;
    music = new Audio();
    score = 0;
    isPaused = false;
    pauseMenu = null;
    #pausePressed = false;

    constructor() {
        if (GameManager.instance !== null) {
            return GameManager.instance; // já existe, devolve esse
        }
        GameManager.instance = this;
    }

    update() {
        // o Esc liga e desliga a pausa, só conta no momento em que se carrega
        const pause = Input.getButton('Pause');
        if (pause && !this.#pausePressed) {
            this.pause(!this.isPaused);
        }
        this.#pausePressed = pause;
    }

    pause(paused) {
        this.isPaused = paused;
        if (this.pauseMenu) this.pauseMenu.hidden = !paused;

        if (paused) {
            Time.timeScale = 0.0;
            this.music.pause();
        } else {
            Time.timeScale = 1.0;
            if (this.music.src) this.music.play(); // só se a música já tiver começado
        }
    }

    playMusic(clip) {
        this.music.src = clip;
        // se a primeira tecla for o Esc a pausa corta o play, não é erro
        this.music.play().catch(() => {});
    }
}
