import * as THREE from 'three';

// Igual ao do 2D, mas usa o AnimationMixer para tocar as animações do modelo
export class Animator {
    currentState = '';
    parameters = {};
    transitionDuration = 0.2; // segundos a passar de uma animação para a outra
    #controller;
    #mixer;
    #actions = {};

    constructor(object, controller) {
        this.object = object;
        this.object.userData.animator = this;
        this.#controller = controller;
        this.parameters = { ...controller.parameters };

        this.#mixer = new THREE.AnimationMixer(object);
        for (const [state, animationName] of Object.entries(controller.states)) {
            const animation = THREE.AnimationClip.findByName(object.userData.animations, animationName);
            this.#actions[state] = this.#mixer.clipAction(animation); // fica em loop
        }

        this.currentState = Object.keys(controller.states)[0];
        this.#actions[this.currentState].play();
    }

    setFloat(name, value) {
        this.parameters[name] = value;
    }

    update(dt) {
        // 1) há alguma transição a sair do estado atual que se verifique?
        for (const transition of this.#controller.transitions ?? []) {
            if (transition.from === this.currentState && this.#check(transition)) {
                this.#changeState(transition.to);
                break;
            }
        }

        // 2) avança o tempo das animações
        this.#mixer.update(dt);
    }

    #check(transition) {
        const value = this.parameters[transition.parameter];
        if (transition.condition === 'greater') return value > transition.value;
        if (transition.condition === 'less') return value < transition.value;
        if (transition.condition === 'equals') return value === transition.value;
        return false;
    }

    #changeState(name) {
        const previous = this.#actions[this.currentState];
        const next = this.#actions[name];

        // a anterior desaparece aos poucos enquanto a nova aparece
        next.reset().play();
        previous.crossFadeTo(next, this.transitionDuration);

        this.currentState = name;
    }
}
