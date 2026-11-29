import * as THREE from 'three';

// Igual ao Animator do 2D, mas em vez de trocar imagens usa o AnimationMixer
// do Three.js para tocar as animações do modelo
export class Animator {
    currentState = '';
    parameters = {};
    transitionDuration = 0.2; // segundos a misturar uma animação com a seguinte
    #controller;
    #mixer;
    #actions = {};

    constructor(object, controller) {
        this.object = object;
        this.object.userData.animator = this;
        this.#controller = controller;
        this.parameters = { ...controller.parameters };

        // uma "action" por estado, todas em loop (é o que vem por defeito)
        this.#mixer = new THREE.AnimationMixer(object);
        for (const [state, animationName] of Object.entries(controller.states)) {
            const animation = THREE.AnimationClip.findByName(object.userData.animations, animationName);
            this.#actions[state] = this.#mixer.clipAction(animation);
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

        // 2) o mixer avança as animações o tempo que passou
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

        // em vez de saltar de repente, a anterior vai desaparecendo enquanto a nova entra
        next.reset().play();
        previous.crossFadeTo(next, this.transitionDuration);

        this.currentState = name;
    }
}
