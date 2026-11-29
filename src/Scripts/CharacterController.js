import RAPIER from '@dimforge/rapier3d-compat';

// Trata do collider (cápsula) e do movimento da personagem, sem Rigidbody dinâmico
export class CharacterController {
    isGrounded = false;
    #body;
    #collider;
    #controller;

    // center = altura do centro da cápsula a contar dos pés
    constructor(object, physics, { radius = 0.3, height = 1.8, center = 0.9 } = {}) {
        this.object = object;
        this.object.userData.characterController = this;

        // nasce um pouco acima para não ficar enfiada no chão
        const pos = object.position;
        this.#body = physics.createRigidBody(
            RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(pos.x, pos.y + 0.05, pos.z),
        );
        this.#collider = physics.createCollider(
            RAPIER.ColliderDesc.capsule(height / 2 - radius, radius).setTranslation(0, center, 0),
            this.#body,
        );

        this.#controller = physics.createCharacterController(0.01);
    }

    // move a personagem e para nos colliders que encontrar pelo caminho
    move(movement) {
        this.#controller.computeColliderMovement(this.#collider, movement);
        const corrected = this.#controller.computedMovement();
        this.isGrounded = this.#controller.computedGrounded();

        const pos = this.#body.translation();
        pos.x += corrected.x;
        pos.y += corrected.y;
        pos.z += corrected.z;
        this.#body.setNextKinematicTranslation(pos);
        this.object.position.set(pos.x, pos.y, pos.z);

        // avisa o script do objeto de cada collider em que tocou
        for (let i = 0; i < this.#controller.numComputedCollisions(); i++) {
            const collision = this.#controller.computedCollision(i);
            this.object.userData.script?.onControllerColliderHit?.(collision.collider);
        }
    }
}
