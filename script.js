//Criação de uma timeline do GSAP com animações sincronizadas com o scroll

gsap.registerPlugin(ScrollTrigger);

var tl = gsap.timeline ({
    scrollTrigger: {
        trigger: '.two',
        start:'0% 95%',
        end: '70% 50%',
        scrub: true,
        markers: false, //DEPURAÇÃO
    },
});

tl.to(
    '#fanta',
    {
        top: '120%' , //MOVE O ELEMENTO COM ID FANTA PARA 120% do topo
        left: '-7%' , 
    }, 
    'orange'
); //Nomeando este trecho de animação como 'orange' para sincronização

tl.to (
    '#laranja-cortada',
    {
        top: '160%', // Move o elemento com id 'orange-cut' para 160% do topo da tela
        left: '15%', // Move o elemento para 23% da esquerda
    },
    'orange'
); // Sincronizando com a animação nomeada 'orange'

tl.to (
    '#laranja',
    {
        width: '15%', // Reduz a largura do elemento com id 'orange' para 15%
        top: '167%', // Move o elemento para 167% do topo 
        right: '10%', // Move o elemento 10% da direita
    },
    'orange'
); // Sincronizado com a animação nomeada 'orange'

tl.to (
    '#folha', 
    {
        top: '100%', // Move o elemento com id 'leaf' 105% do topo
        left: '70%', // Move o elemento 70% da esquerda da tela
        width: '25%', // Reduz a largura do elemento para 25% 
        rotate: '490deg', // Rotaciona o elemento em 130 graus
    },
    'orange'
); // Sincrinizado com a animação nomeada 'orange'

tl.to (
    '#folha2', 
    {
        top: '150%',
        left: '40%',
        rotate: '300deg',
    },
    'orange'
); // Sincronizado com a animação nomeada 'orange'

tl.to (
    '#folha3',
    {
        top: '100%',
       left: '0%',
        scaleX: '-1',
        rotate: '0',
    },
    'orange'
); // Sincronizado com a animação nomeada 'orange'

var tl2 = gsap.timeline ({
    scrollTrigger: {
        trigger: '.three',
        start:'0% 95%',
        end: '20% 50%', // Fim da animação (topo da tela atinge 50% da altura quando estiver 20% da secão .three)
        scrub: true,
        markers: false, //DEPURAÇÃO
    },
});

// Definindo a animação dos elementos com timeline 'tl2'
tl2.from (
    '.lemon1',
    {
        rotate: '-90deg', // Inicia o elemento com classe 'lemon1' rotacionando o elemento em -90deg
        left: '-100%', // Inicia o elemento fora da tela , à esquerda (-100%)
        top: '110%', // Inicia o elemento ligeiramente abaixo da tela (110%)
    },
    'ca'
); //Nomeando este trecho de animação como 'ca' para sincronização

tl2.from (
    '#cocacola',
    {
        rotate: '-90deg', // Inicia o elemento com classe 'lemon1' rotacionando o elemento em -90deg
        left: '-100%', // Inicia o elemento fora da tela , à esquerda (-100%)
        top: '110%', // Inicia o elemento ligeiramente abaixo da tela (110%)
    },
    'ca'
);// Nomea do este trecho de animação como 'ca' para sincronização

tl2.from (
    '.lemon2',
    {
        rotate: '90deg', // Inicia o elemento com classe 'lemon1' rotacionando o elemento em -90deg
        left: '100%', // Inicia o elemento fora da tela , à esquerda (-100%)
        top: '110%', // Inicia o elemento ligeiramente abaixo da tela (110%)
    },
    'ca'
); //Nomeando esse trecho de animação como 'ca' para sincronização

tl2.from (
    '#pepsi',
    {
        rotate: '90deg', // Inicia o elemento com classe 'lemon1' rotacionando o elemento em (-90deg)
        left: '100%', // Inicia o elemento fora da tela , à esquerda (-100%)
        top: '110%', // Inicia o elemento ligeiramente abaixo da tela (110%)
    },
    'ca'
); //Nomeando esse trecho de animação como 'ca' para sincronização

tl.to (
    '#laranja-cortada',
    {
        width: '18%', // Aumenta a largura do elemento com id 'orange cut'para (18%)
        left:'42%', // Move o elemento para 42% a esquerda da tela
        top:'204%', // Move o elemento 204% para baixo 
    },
    'ca'
); // Sincronizado com a animação nomeada 'ca'

tl.to (
    '#fanta',
    {
        top: '214%',
        left: '33%',
    },
    'ca'
);