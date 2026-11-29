import RAPIER from '@dimforge/rapier3d-compat';
import GUI from 'lil-gui';
import * as THREE from 'three';
import { playerController } from '../Animation/playerController.js';
import { criarChao } from '../Prefabs/ground.js';
import { criarParede } from '../Prefabs/parede.js';
import { criarJogador } from '../Prefabs/player.js';
import { Animator } from '../Scripts/Animator.js';
import { CharacterController } from '../Scripts/CharacterController.js';
import { GameManager } from '../Scripts/GameManager.js';
import { Player } from '../Scripts/Player.js';
import { Time } from '../Scripts/Time.js';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// agora a câmara é de perspetiva: o que está longe parece mais pequeno
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
camera.name = 'MainCamera';

function ajustarEcra() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
ajustarEcra();
window.addEventListener('resize', ajustarEcra);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

await RAPIER.init();
const fisica = new RAPIER.World({ x: 0, y: -9.81, z: 0 });

// sem luz o modelo fica todo preto
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

const player = await criarJogador();
player.position.set(0, 0, 0);
scene.add(player);

// só pode haver um, com dois a personagem fica presa dentro da outra cápsula
new CharacterController(player, fisica, { radius: 0.3, height: 1.8, center: 0.9 });

// a câmara é filha do Player, por isso anda atrás dele sem mais código.
// Fica com z positivo porque a frente é o -Z, ou seja, fica nas costas dele
player.add(camera);
camera.position.set(0, 2, 3);
camera.rotation.set(THREE.MathUtils.degToRad(-20), 0, 0);

// a luz também vai com o Player para ele estar sempre iluminado
const light = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(1, 3, 2);
player.add(light, light.target);

const chao = await criarChao(fisica);
scene.add(chao);

// Desafio 2: paredes à volta do chão (20 x 20) para ele não cair.
// A do fundo e a da esquerda veem-se; a da direita e a de trás são invisíveis
// (a de trás assim também não tapa a câmara quando ele recua)
const paredes = [
    await criarParede(fisica, 'WallBack', 0, -10.5, 22, 1),
    await criarParede(fisica, 'WallLeft', -10.5, 0, 1, 22),
    await criarParede(fisica, 'WallRight', 10.5, 0, 1, 22, false),
    await criarParede(fisica, 'WallFront', 0, 10.5, 22, 1, false),
];
scene.add(...paredes);

const gameManager = new GameManager();

// Desafio 3: música de fundo. O browser só deixa tocar som depois de
// a pessoa mexer na página, por isso começa na primeira tecla
gameManager.music.loop = true;
window.addEventListener('keydown', () => gameManager.playMusic('assets/Sounds/musicaDeFundo.mp3'), { once: true });

// Scripts
const playerScript = new Player(player);
const playerAnimator = new Animator(player, playerController);

const scripts = [playerScript, playerAnimator];

const gui = new GUI({ title: 'Inspector' });
gui.add(playerScript, 'speed', 0, 20, 0.1);
gui.add(playerScript, 'jumpSpeed', 0, 20, 0.1);
gui.add(playerScript, 'gravity', 0, 50, 0.1);
gui.add(playerAnimator, 'currentState').listen();
gui.add(playerAnimator.parameters, 'speed', 0, 20, 0.01).listen();

// Ciclo de jogo
let previousTime = performance.now();

for (const script of scripts) script.start?.();

renderer.setAnimationLoop((now) => {
    // tempo desde o último frame, no máximo 0.1s; em pausa fica a 0
    const dt = Math.min((now - previousTime) / 1000, 0.1) * Time.timeScale;
    previousTime = now;

    // a física anda primeiro, assim os scripts já veem os colliders no sítio certo
    if (dt > 0) {
        fisica.timestep = dt;
        fisica.step();
    }

    for (const script of scripts) script.update?.(dt);

    renderer.render(scene, camera);
});
