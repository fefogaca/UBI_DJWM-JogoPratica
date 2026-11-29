import * as THREE from 'three';
import { Input } from './Input.js';

export class Player {
    #characterController;
    speed = 6.0; // velocidade a andar (dá para mudar no Inspector)
    jumpSpeed = 8.0; // força do salto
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
        if (this.#characterController.isGrounded) {
            // só no chão é que se pode mudar de direção.
            // Horizontal = A/D ou setas, Vertical = W/S ou setas.
            // O W dá +1 mas "para a frente" no Three.js é o -Z, daí o sinal trocado
            this.#moveDirection.set(Input.getAxis('Horizontal'), 0.0, -Input.getAxis('Vertical'));
            this.#moveDirection.multiplyScalar(this.speed);

            if (Input.getButton('Jump')) {
                this.#moveDirection.y = this.jumpSpeed; // espaço: dá velocidade para cima
            }
        }

        // a gravidade é uma aceleração (m/s²), por isso entra o dt aqui
        // e outra vez em baixo quando o movimento é multiplicado pelo dt
        this.#moveDirection.y -= this.gravity * dt;

        // Desafio 1: a animação depende de quanto anda no eixo Z
        // (o abs é para andar para trás também contar)
        this.object.userData.animator.setFloat('speed', Math.abs(this.#moveDirection.z));

        this.#characterController.move(this.#moveDirection.clone().multiplyScalar(dt));
    }
}
