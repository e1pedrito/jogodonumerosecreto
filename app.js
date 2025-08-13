let listaDeNumerosSorteados = [];
let numeroLimite = 10
let numeroSecreto = gerarNumero();
let tentativas = 1;

function mostrarTexto(tag, texto) {
    let elemento = document.querySelector(tag);
    elemento.innerHTML = texto;
    
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function mensagemInicial() {
    mostrarTexto('h1','Jogo do número secreto');
    mostrarTexto('p','Escolha um número entre 1 e 10');
}

mensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';

    if (chute == numeroSecreto){
        mostrarTexto('h1', 'SIIIIIIU');
        mostrarTexto('p',`Você acertou essa porra, precisando de ${tentativas} ${palavraTentativa}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto){
            mostrarTexto('p', 'Foi demais, volta um pouco');
        } else {
            mostrarTexto('p','Quase lá');
        }
    } 
    tentativas++;
    limparCampo();
}       


function gerarNumero() {
    let numeroEscolhido = parseInt(Math.random() *numeroLimite +1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if(quantidadeDeElementosNaLista == numeroLimite){
        listaDeNumerosSorteados = [];
    }
    
    if( listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumero();
    } else{
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = ('');
}

function reiniciarJogo() {
    numeroSecreto = gerarNumero();
    limparCampo();
    tentativas = 1;
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}