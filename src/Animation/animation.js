import * as THREE from 'three';

const loader = new THREE.TextureLoader();

// carrega as imagens numeradas: "prefixo1.png", "prefixo2.png", ..., "prefixoN.png"
export async function criarAnimacao(prefixo, numImagens, imagesPerSecond = 12) {
    // pede as imagens todas ao mesmo tempo, uma a uma demorava muito no github pages
    const pedidos = [];
    for (let i = 1; i <= numImagens; i++) {
        pedidos.push(loader.loadAsync(`${prefixo}${i}.png`));
    }

    const images = await Promise.all(pedidos);
    for (const textura of images) {
        textura.colorSpace = THREE.SRGBColorSpace;
    }

    return { images, imagesPerSecond, loop: true };
}
