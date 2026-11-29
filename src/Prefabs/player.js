import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

// carrega o soldado e as animações que vêm no .glb
export async function criarJogador() {
    const gltf = await loader.loadAsync('assets/Models/Soldier.glb');

    const modelo = gltf.scene;
    modelo.name = 'Model';

    // o modelo fica dentro de um Group vazio, é com o Group que trabalhamos
    const jogador = new THREE.Group();
    jogador.name = 'Player';
    jogador.add(modelo);

    jogador.userData.animations = gltf.animations; // para o Animator usar
    console.log('Animações:', gltf.animations.map((animacao) => animacao.name));

    return jogador;
}
