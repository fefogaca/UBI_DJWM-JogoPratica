import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
    base: './', // caminhos relativos, assim o jogo abre em qualquer pasta
    build: {
        chunkSizeWarningLimit: 5000, // o Rapier é pesado, isto tira o aviso
        rolldownOptions: {
            // cada cena é uma página, tem de estar aqui para entrar na build
            input: {
                nivel1: resolve(import.meta.dirname, 'nivel1.html'),
            },
        },
    },
});
