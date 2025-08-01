console.log('Olá mundo!');
// Criando um novo elemento 
let novoElemento = document.createElement('h1');
// Alterando o conteúdo de texto do elemento
novoElemento.innerText = 'Hello, World! English! (Inglês) Ok?!';
// Selecionando o elemento body
let elementoBody = document.body;
// Colocando o novo elemento no body
elementoBody.appendChild(novoElemento);
novoElemento.style.backgroundColor = 'blue';
novoElemento.style.color = 'yellow';

// Criação do corpo do Creeper
const creeper = document.createElement('div');
creeper.style.width = '100px';
creeper.style.height = '100px';
creeper.style.backgroundColor = '#4CAF50';
creeper.style.position = 'absolute';
creeper.style.top = '50%';
creeper.style.left = '50%';
creeper.style.transform = 'translate(-50%, -50%)';
creeper.style.borderRadius = '10px';
creeper.style.transition = 'background-color 0.5s ease-in-out, transform 1s ease';
document.body.appendChild(creeper);

// Criação dos olhos
const leftEye = document.createElement('div');
leftEye.style.width = '20px';
leftEye.style.height = '20px';
leftEye.style.backgroundColor = 'black';
leftEye.style.position = 'absolute';
leftEye.style.top = '25px';
leftEye.style.left = '15px';
creeper.appendChild(leftEye);

const rightEye = document.createElement('div');
rightEye.style.width = '20px';
rightEye.style.height = '20px';
rightEye.style.backgroundColor = 'black';
rightEye.style.position = 'absolute';
rightEye.style.top = '25px';
rightEye.style.right = '15px';
creeper.appendChild(rightEye);

// Criação da boca
const mouth = document.createElement('div');
mouth.style.width = '50px';
mouth.style.height = '20px';
mouth.style.backgroundColor = 'black';
mouth.style.position = 'absolute';
mouth.style.bottom = '10px';
mouth.style.left = '50%';
mouth.style.transform = 'translateX(-50%)';
creeper.appendChild(mouth);

// Função para fazer o Creeper piscar
function blink() {
  setInterval(() => {
    creeper.style.backgroundColor = creeper.style.backgroundColor === 'white' ? '#4CAF50' : 'white';
  }, 500); // Pisca a cada 500ms
}

// Função para fazer o Creeper explodir
function explode() {
  setTimeout(() => {
    // Mudança de cor para vermelho e expansão
    creeper.style.backgroundColor = 'red';
    creeper.style.transform = 'scale(1.5)';
    
    // Adiciona uma animação de desaparecimento
    creeper.style.transition = 'transform 0.5s ease, opacity 0.5s ease, background-color 0.5s ease';
    creeper.style.opacity = '0'; // Faz o Creeper desaparecer

    // Após 1 segundo (tempo da animação), podemos remover o Creeper da tela
    setTimeout(() => {
      creeper.remove(); // Remove o elemento da tela após a animação de explosão
    }, 1000);
  }, 3000); // Explode após 3 segundos
}

// Inicia as animações
blink();
explode();
