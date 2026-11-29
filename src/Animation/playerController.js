// estados, parâmetros e transições das animações do Player
export const playerController = {
    // nome da animação no modelo, o primeiro estado é o inicial
    states: { idle: 'Idle', walk: 'Walk', run: 'Run' },

    parameters: { speed: 0 },

    // a ordem conta: a primeira transição que se verificar é a que acontece
    // o speed é a velocidade no eixo Z, abaixo de 4 anda e acima corre
    transitions: [
        { from: 'idle', to: 'run', parameter: 'speed', condition: 'greater', value: 4 },
        { from: 'idle', to: 'walk', parameter: 'speed', condition: 'greater', value: 0.01 },
        { from: 'walk', to: 'idle', parameter: 'speed', condition: 'less', value: 0.01 },
        { from: 'run', to: 'idle', parameter: 'speed', condition: 'less', value: 4 },
    ],
};
