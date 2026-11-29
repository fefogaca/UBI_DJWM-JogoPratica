import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';

const loader = new THREE.TextureLoader();

// chão com textura e collider fixo, largura e comprimento em unidades
export async function criarChao(fisica, largura = 20, comprimento = 20) {
    const textura = await loader.loadAsync('assets/Textures/chao.jpg');
    textura.colorSpace = THREE.SRGBColorSpace;
    textura.wrapS = THREE.RepeatWrapping;
    textura.wrapT = THREE.RepeatWrapping;
    textura.repeat.set(largura / 4, comprimento / 4); // repete de 4 em 4 unidades

    const chao = new THREE.Mesh(
        new THREE.BoxGeometry(largura, 1, comprimento),
        new THREE.MeshStandardMaterial({ map: textura }),
    );
    chao.name = 'Ground';
    chao.position.set(0, -0.5, 0); // a face de cima fica no y = 0

    // o cuboid recebe metade de cada medida
    fisica.createCollider(
        RAPIER.ColliderDesc.cuboid(largura / 2, 0.5, comprimento / 2).setTranslation(0, -0.5, 0),
    );

    return chao;
}
