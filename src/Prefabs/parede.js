import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';

const loader = new THREE.TextureLoader();
const ALTURA = 3;

// Parede com collider fixo. As visíveis levam a textura de pedra;
// as invisíveis ficam só com o collider: não se veem mas não deixam passar
export async function criarParede(fisica, nome, x, z, largura, comprimento, visivel = true) {
    const parede = new THREE.Mesh(new THREE.BoxGeometry(largura, ALTURA, comprimento));
    parede.name = nome;
    parede.position.set(x, ALTURA / 2, z); // a parte de baixo fica no chão
    parede.visible = visivel;

    if (visivel) {
        const textura = await loader.loadAsync('assets/Textures/chao_pedra.jpg');
        textura.colorSpace = THREE.SRGBColorSpace;
        textura.wrapS = THREE.RepeatWrapping;
        textura.wrapT = THREE.RepeatWrapping;
        textura.repeat.set(Math.max(largura, comprimento) / 3, ALTURA / 3); // um azulejo a cada 3 unidades
        parede.material = new THREE.MeshStandardMaterial({ map: textura });
    }

    // o cuboid leva metade de cada medida, como no chão
    fisica.createCollider(
        RAPIER.ColliderDesc.cuboid(largura / 2, ALTURA / 2, comprimento / 2).setTranslation(x, ALTURA / 2, z),
    );

    return parede;
}
