import * as THREE from 'three';
import { Input } from './Input.js';

export class Player {
    #characterController;
    speed = 6.0;
    jumpSpeed = 8.0;
    gravity = 20.0;
    #moveDirection = new THREE.Vector3(0, 0, 0);

    constructor(object) {
        this.object = object;
        this.object.userData.script = this;
    }

    start() {
        this.#characterController = this.object.userData.characterController;
    }

    update(dt) {
        if (dt === 0) return; // em pausa ignora o teclado

        if (this.#characterController.isGrounded) {
            // "para a frente" no Three.js é o -Z, por isso o Vertical vai com o sinal trocado
            this.#moveDirection.set(Input.getAxis('Horizontal'), 0.0, -Input.getAxis('Vertical'));
            this.#moveDirection.multiplyScalar(this.speed);

            if (Input.getButton('Jump')) {
                this.#moveDirection.y = this.jumpSpeed;
            }
        }

        // a gravidade é uma aceleração, por isso leva o dt aqui e outra vez no move
        this.#moveDirection.y -= this.gravity * dt;

        // a animação vai pelo movimento no eixo Z (para trás também conta)
        this.object.userData.animator.setFloat('speed', Math.abs(this.#moveDirection.z));

        this.#characterController.move(this.#moveDirection.clone().multiplyScalar(dt));
    }
}
