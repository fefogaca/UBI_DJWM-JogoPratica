import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';

const loader = new THREE.TextureLoader();

// Chão: uma caixa com textura de relva e um collider fixo do mesmo tamanho
export async function criarChao(fisica, largura = 20, comprimento = 20) {
    const textura = await loader.loadAsync('assets/Textures/chao.jpg');
    textura.colorSpace = THREE.SRGBColorSpace;
    textura.wrapS = THREE.RepeatWrapping;
    textura.wrapT = THREE.RepeatWrapping;
    textura.repeat.set(largura / 4, comprimento / 4); // a imagem repete-se de 4 em 4 unidades

    const chao = new THREE.Mesh(
        new THREE.BoxGeometry(largura, 1, comprimento),
        new THREE.MeshStandardMaterial({ map: textura }),
    );
    chao.name = 'Ground';
    chao.position.set(0, -0.5, 0); // assim a face de cima fica no y = 0

    // atenção: o cuboid leva METADE de cada medida
    fisica.createCollider(
        RAPIER.ColliderDesc.cuboid(largura / 2, 0.5, comprimento / 2).setTranslation(0, -0.5, 0),
    );

    return chao;
}
