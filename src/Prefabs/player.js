import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

// Carrega o soldado e as animações que vêm dentro do .glb
export async function criarJogador() {
    const gltf = await loader.loadAsync('assets/Models/Soldier.glb');

    const modelo = gltf.scene;
    modelo.name = 'Model';

    // o Player é um Group vazio e o modelo vai lá para dentro,
    // é sempre com o Group que trabalhamos (mexer, câmara, scripts)
    const jogador = new THREE.Group();
    jogador.name = 'Player';
    jogador.add(modelo);

    // o Animator vai buscar as animações aqui
    jogador.userData.animations = gltf.animations;
    console.log('Animações:', gltf.animations.map((animacao) => animacao.name));

    return jogador;
}
