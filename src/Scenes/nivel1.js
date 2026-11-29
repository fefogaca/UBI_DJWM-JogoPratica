import { ScoreManager } from '../Scripts/ScoreManager.js';
import './hud.css';
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';
import GUI from 'lil-gui';
import { criarMoeda } from '../Prefabs/coin.js';

// import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { criarSprite } from '../Materials/sprite.js';
import { criarPlataforma } from '../Prefabs/plataforma.js';
import { criarDecoracao } from '../Prefabs/decoracao.js';
import { criarBackground } from '../Prefabs/background.js';
import { adicionarRigidbody, sincronizarFisica, adicionarBoxCollider, tratarColisoes } from '../Scripts/Fisica.js';
import { DebugFisica } from '../Scripts/DebugFisica.js';
import { Player } from '../Scripts/Player.js';
import { MainCamera } from '../Scripts/MainCamera.js';
import { GameManager } from '../Scripts/GameManager.js';
import { Level1Manager } from '../Scripts/Level1Manager.js';
import { SceneManager } from '../Scripts/SceneManager.js';
import { Time } from '../Scripts/Time.js';
import { criarLimite } from '../Prefabs/limite.js';
import { criarNuvem1 } from '../Prefabs/nuvem1.js';
import { criarNuvem2 } from '../Prefabs/nuvem2.js';
import { criarCheckpoint } from '../Prefabs/checkpoint.js';
import { playerController } from '../Animation/playerController.js';
import { Animator } from '../Scripts/Animator.js';
import { criarInimigo } from '../Prefabs/inimigo.js';
import { criarEspinho } from '../Prefabs/espinho.js';
import { criarPontoPatrulha } from '../Prefabs/pontoPatrulha.js';
import { criarNuvemBoa } from '../Prefabs/nuvemBoa.js';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

const TAMANHO_CAMERA = 5;
const camera = new THREE.OrthographicCamera();
camera.position.z = 10;

function ajustarEcra() {
    const aspeto = window.innerWidth / window.innerHeight;
    camera.left = -TAMANHO_CAMERA * aspeto;
    camera.right = TAMANHO_CAMERA * aspeto;
    camera.top = TAMANHO_CAMERA;
    camera.bottom = -TAMANHO_CAMERA;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
ajustarEcra();
window.addEventListener('resize', ajustarEcra);


const scene = new THREE.Scene();
scene.background = new THREE.Color(0xb9dcfe);

await RAPIER.init();
const fisica = new RAPIER.World({ x: 0, y: -9.81 });

const mundo = new THREE.Group();
mundo.name = 'World';
scene.add(mundo);

const bgFundos = await criarBackground(0, 0);
bgFundos.name = 'Background';
bgFundos.scale.y = 1.18;
mundo.add(bgFundos);

const chao = new THREE.Group();
chao.name = 'Ground';
mundo.add(chao);

const plataformas = [
    await criarPlataforma('Plat1', 0, -3.5),
    await criarPlataforma('Plat2', -6.2, -1.2),
    await criarPlataforma('Plat3', 6.2, -1.2),
    await criarPlataforma('Plat4', -10.8, 1.4),
    await criarPlataforma('Plat5', 10.8, 1.4),
    await criarPlataforma('Plat6', 0, 3.2),
];
chao.add(...plataformas);

for (const plataforma of chao.children) {
    adicionarBoxCollider(fisica, plataforma);
}

const limite = await criarLimite(fisica, 0, -7.2);
mundo.add(limite);

const moedas = [
    [0, -2.15],
    [-6.2, 0.15],
    [6.2, 0.15],
    [-10.8, 2.75],
    [10.8, 2.75],
    [0, 4.55],
];
for (const [x, y] of moedas) {
    mundo.add(await criarMoeda(fisica, x, y));
}

function sobrePlataforma(y, altura, escala = 1) {
    return y + 0.64 + (altura * escala) / 2;
}

const decoracoes = [
    await criarDecoracao('assets/Imagens/Objetos/cacto1.png', 'Cacto', -7.35, sobrePlataforma(-1.2, 1.11, 0.7), 0.7, 1.2),
    await criarDecoracao('assets/Imagens/Objetos/arbusto1.png', 'Arbusto', 1.45, sobrePlataforma(-3.5, 0.88, 0.6), 0.6, 1.2),
    await criarDecoracao('assets/Imagens/Objetos/arvore.png', 'Arvore', -3.6, sobrePlataforma(-3.5, 2.6, 0.5), 0.5, 0.4),
    await criarDecoracao('assets/Imagens/Objetos/relva1.png', 'RelvaEsquerda', -5.15, sobrePlataforma(-1.2, 0.5, 0.8), 0.8, 1.2),
    await criarDecoracao('assets/Imagens/Objetos/relva2.png', 'RelvaDireita', 7.4, sobrePlataforma(-1.2, 0.5, 0.8), 0.8, 1.2),
    await criarDecoracao('assets/Imagens/Objetos/pedra.png', 'Pedra', -11.7, sobrePlataforma(1.4, 0.73, 0.6), 0.6, 1.2),
    await criarDecoracao('assets/Imagens/Objetos/seta.png', 'Seta', 5, sobrePlataforma(-1.2, 0.87, 0.55), 0.55, 1.2),
];
mundo.add(...decoracoes);

// checkpoint na plataforma da direita
const checkpoint = await criarCheckpoint(fisica, 11.8, sobrePlataforma(1.4, 0.88));
mundo.add(checkpoint);

// os pontos de patrulha só entram depois dos colliders, senão a plataforma fica com a caixa maior
const plat3 = chao.getObjectByName('Plat3');
const plat3Ponto1 = criarPontoPatrulha('Checkpoint1', -1.6, 0.9);
const plat3Ponto2 = criarPontoPatrulha('Checkpoint2', 1.6, 0.9);
plat3.add(plat3Ponto1, plat3Ponto2);

const enemy1 = await criarInimigo(fisica, 6.2, sobrePlataforma(-1.2, 0.51));
enemy1.userData.script.checkpoint1 = plat3Ponto1;
enemy1.userData.script.checkpoint2 = plat3Ponto2;
mundo.add(enemy1);

const plat6 = chao.getObjectByName('Plat6');
const plat6Ponto1 = criarPontoPatrulha('Checkpoint1', -1.6, 0.9);
const plat6Ponto2 = criarPontoPatrulha('Checkpoint2', 1.6, 0.9);
plat6.add(plat6Ponto1, plat6Ponto2);

const enemy2 = await criarInimigo(fisica, 0.8, sobrePlataforma(3.2, 0.51));
enemy2.userData.script.checkpoint1 = plat6Ponto1;
enemy2.userData.script.checkpoint2 = plat6Ponto2;
enemy2.userData.script.speed = 1.5;
mundo.add(enemy2);

// espinho a subir e descer no buraco entre a Plat1 e a Plat3
const espinhoBaixo = criarPontoPatrulha('SpikeBaixo', 3.1, -4.2);
const espinhoCima = criarPontoPatrulha('SpikeCima', 3.1, 0.6);
mundo.add(espinhoBaixo, espinhoCima);

const espinho = await criarEspinho(fisica, 3.1, -1.8);
espinho.userData.script.checkpoint1 = espinhoBaixo;
espinho.userData.script.checkpoint2 = espinhoCima;
mundo.add(espinho);

// sítio onde aparecem as nuvens
const level1Manager = new THREE.Group();
level1Manager.name = 'Level1Manager';
level1Manager.position.set(-6, 3.5, 0);
scene.add(level1Manager);

const player = await criarSprite('assets/Imagens/Jogador/parado1.png');
player.name = 'Player';
player.userData.tag = 'player';
// centra o boneco na imagem para poder virar sem sair do collider
player.geometry.translate(player.geometry.parameters.width * 0.22, 0, 0);
player.scale.set(0.5, 0.5, 1);
player.position.set(0, 0, 2);
scene.add(player);

adicionarRigidbody(fisica, player);
adicionarBoxCollider(fisica, player, 0.54, 0.83, 0, 0.02);

function mostrarHierarquia(objeto, nivel = 0) {
    console.log('  '.repeat(nivel) + (objeto.name || objeto.type));
    for (const filho of objeto.children) {
        mostrarHierarquia(filho, nivel + 1);
    }
}
mostrarHierarquia(scene);


const playerScript = new Player(player);
playerScript.lifeImages = [...document.querySelectorAll('#lives img')];

const playerAnimator = new Animator(player, playerController);

const gameManager = new GameManager();
gameManager.pauseMenu = document.querySelector('#pauseMenu');
gameManager.music = new Audio('assets/Sons/musicaDeFundo.mp3');
gameManager.music.volume = 0.4;

const debugFisica = new DebugFisica(scene, fisica);

const scripts = [
    debugFisica,
    playerScript,
    playerAnimator,
    new ScoreManager(document.querySelector('#scoreValue')),
    new MainCamera(camera, scene),
    gameManager,
    enemy1.userData.script,
    enemy2.userData.script,
    espinho.userData.script,
];

const level1Script = new Level1Manager(level1Manager, scene, scripts);
level1Script.cloudPrefab1 = criarNuvem1;
level1Script.cloudPrefab2 = criarNuvem2;
level1Script.goodCloudPrefab = (x, y) => criarNuvemBoa(fisica, x, y);
scripts.push(level1Script);

document.querySelector('#btnResume').addEventListener('click', (evento) => {
    evento.currentTarget.blur(); // tira o foco do botão por causa do Espaço
    gameManager.resumeGame();
});
document.querySelector('#btnMenu').addEventListener('click', () => {
    SceneManager.loadScene('index');
});

// inspector gui
const gui = new GUI({ title: 'Inspector' });
gui.add(playerScript, 'movementSpeed', 0, 10, 0.1).name('Speed');
gui.add(playerScript, 'jumpPower', 0, 100, 1).name('Jump power');
gui.add(gameManager, 'isPaused')
    .name('Paused')
    .listen()
    .onChange((pausado) => (pausado ? gameManager.pauseGame() : gameManager.resumeGame()));
gui.add(debugFisica.linhas, 'visible').name('Show colliders');
// com o muted a música continua a tocar por baixo, só não se ouve
const opcoes = { musica: true };
gui.add(opcoes, 'musica').name('Music').onChange((ligada) => (gameManager.music.muted = !ligada));
gui.add(gameManager.music, 'volume', 0, 1, 0.01).name('Volume');
// estado e velocidade são só para ver: readOnly em vez de disable() para não ficarem a cinzento
function soLeitura(controller) {
    controller.domElement.querySelector('input').readOnly = true;
}
gui.domElement.style.setProperty('--string-color', '#ffffff'); // texto a branco em vez de verde

soLeitura(gui.add(playerAnimator, 'currentState').name('State').listen());

const info = { velocidade: '0.0' }; // atualizado no ciclo de jogo
soLeitura(gui.add(info, 'velocidade').name('Current speed').listen());

const PASSO_FIXO = 1 / 50; // 50 vezes por segundo
fisica.timestep = PASSO_FIXO;
let acumulador = 0;
let tempoAnterior = performance.now();

for (const script of scripts) script.start?.();

const eventos = new RAPIER.EventQueue(true);
renderer.setAnimationLoop((agora) => {
    // com timeScale a 0 o tempo para
    const dt = Math.min((agora - tempoAnterior) / 1000, 0.1) * Time.timeScale;
    tempoAnterior = agora;

    for (const script of scripts) script.update?.(dt);

    // a física anda em passos fixos
    acumulador += dt;
    while (acumulador >= PASSO_FIXO) {
        for (const script of scripts) script.fixedUpdate?.(PASSO_FIXO);
        fisica.step(eventos);
        tratarColisoes(fisica, eventos);
        acumulador -= PASSO_FIXO;
    }

    sincronizarFisica(scene);
    // velocidade real do jogador na horizontal (0 quando está parado)
    info.velocidade = Math.abs(player.userData.rigidBody.linvel().x).toFixed(1);
    for (const script of scripts) script.lateUpdate?.();
    renderer.render(scene, camera);
});
