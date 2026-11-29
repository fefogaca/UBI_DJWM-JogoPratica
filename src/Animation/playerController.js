// estados, parâmetros e transições das animações do Player
export const playerController = {
    // cada estado aponta para o nome da animação no modelo (o primeiro é o inicial)
    states: { idle: 'Idle', walk: 'Walk', run: 'Run' },

    parameters: { speed: 0 },

    // a ordem conta: o idle testa primeiro o run e só depois o walk.
    // O speed agora é a velocidade a sério (6 por defeito), por isso o run passou
    // de 0.5 para 4: com o speed do Player abaixo de 4 no Inspector ele só anda
    transitions: [
        { from: 'idle', to: 'run', parameter: 'speed', condition: 'greater', value: 4 },
        { from: 'idle', to: 'walk', parameter: 'speed', condition: 'greater', value: 0.01 },
        { from: 'walk', to: 'idle', parameter: 'speed', condition: 'less', value: 0.01 },
        { from: 'run', to: 'idle', parameter: 'speed', condition: 'less', value: 4 },
    ],
};
