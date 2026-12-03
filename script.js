// Lista dos animais. Cada { } é 1 animal
let animais = [
    { emoji: "🐒", nome: "MACACO", letra: "M", opcoes: ["M", "L", "C"] },
    { emoji: "🦁", nome: "LEÃO", letra: "L", opcoes: ["V", "L", "O"] },
    { emoji: "🐴", nome: "CAVALO", letra: "C", opcoes: ["M", "O", "C"] },
    { emoji: "🐄", nome: "VACA", letra: "V", opcoes: ["V", "C", "L"] },
    { emoji: "🐑", nome: "OVELHA", letra: "O", opcoes: ["L", "O", "M"] },
    { emoji: "🐘", nome: "ELEFANTE", letra: "E", opcoes: ["E", "A", "P"] },
    { emoji: "🐱", nome: "GATO", letra: "G", opcoes: ["C", "G", "S"] },
    { emoji: "🦆", nome: "PATO", letra: "P", opcoes: ["B", "T", "P"] },
    { emoji: "🐝", nome: "ABELHA", letra: "A", opcoes: ["A", "E", "V"] },
    { emoji: "🐸", nome: "SAPO", letra: "S", opcoes: ["F", "S", "M"] },
    { emoji: "🐻", nome: "URSO", letra: "U", opcoes: ["O", "G", "U"] }
];

// Nível 2 (forca). No modelo, cada _ é 1 letra q falta
let animais2 = [
    { emoji: "🐒", nome: "MACACO", modelo: "MA__CO", opcoes: ["C", "A", "E", "R"] },
    { emoji: "🦓", nome: "ZEBRA", modelo: "Z_B_A", opcoes: ["E", "R", "I", "L"] },
    { emoji: "🐔", nome: "GALINHA", modelo: "GA_IN_A", opcoes: ["L", "H", "N", "R"] },
    { emoji: "🦒", nome: "GIRAFA", modelo: "GI_A_A", opcoes: ["R", "F", "L", "T"] },
    { emoji: "🐊", nome: "JACARÉ", modelo: "JA_A_É", opcoes: ["C", "R", "S", "L"] },
    { emoji: "🦅", nome: "GAVIÃO", modelo: "G_VIÃ_", opcoes: ["A", "O", "E", "U"] },
    { emoji: "🐢", nome: "TARTARUGA", modelo: "TAR_A_U_A", opcoes: ["T", "R", "G", "D", "P"] },
    { emoji: "🦋", nome: "BORBOLETA", modelo: "BOR_O_E_A", opcoes: ["B", "L", "T", "D", "P"] },
    { emoji: "🦗", nome: "GAFANHOTO", modelo: "GA_AN_OTO", opcoes: ["F", "H", "V", "N"] },
    { emoji: "🦛", nome: "HIPOPÓTAMO", modelo: "HI_O_ÓTA_O", opcoes: ["P", "M", "B", "N"] },
    { emoji: "🦏", nome: "RINOCERONTE", modelo: "RI_OCE_ON_E", opcoes: ["N", "R", "T", "M", "D"] },
    { emoji: "🐆", nome: "ONÇA-PINTADA", modelo: "ONÇA-_IN_A_A", opcoes: ["P", "T", "D", "B"] },
    { emoji: "🦥", nome: "BICHO-PREGUIÇA", modelo: "BI_HO-P_E_UIÇA", opcoes: ["C", "R", "G", "S", "L"] }
];

// Nível 3 (frases). O ___ é o lugar da palavra q falta
let frases = [
    { frase: "O MACACO GOSTA DE ___", resposta: "BANANA",
      opcoes: [{ emoji: "🍌", nome: "BANANA" }, { emoji: "🥕", nome: "CENOURA" }, { emoji: "🧀", nome: "QUEIJO" }] },
    { frase: "O COELHO COME ___", resposta: "CENOURA",
      opcoes: [{ emoji: "🥕", nome: "CENOURA" }, { emoji: "🦴", nome: "OSSO" }, { emoji: "🍯", nome: "MEL" }] },
    { frase: "O CACHORRO RÓI O ___", resposta: "OSSO",
      opcoes: [{ emoji: "🦴", nome: "OSSO" }, { emoji: "🍌", nome: "BANANA" }, { emoji: "🥛", nome: "LEITE" }] },
    { frase: "O GATO COME ___", resposta: "PEIXE",
      opcoes: [{ emoji: "🐟", nome: "PEIXE" }, { emoji: "🥕", nome: "CENOURA" }, { emoji: "⚽", nome: "BOLA" }] },
    { frase: "O RATO COME ___", resposta: "QUEIJO",
      opcoes: [{ emoji: "🧀", nome: "QUEIJO" }, { emoji: "🦴", nome: "OSSO" }, { emoji: "📖", nome: "LIVRO" }] },
    { frase: "A ABELHA FAZ ___", resposta: "MEL",
      opcoes: [{ emoji: "🍯", nome: "MEL" }, { emoji: "🥛", nome: "LEITE" }, { emoji: "🥚", nome: "OVO" }] },
    { frase: "A GALINHA BOTA ___", resposta: "OVO",
      opcoes: [{ emoji: "🥚", nome: "OVO" }, { emoji: "🍌", nome: "BANANA" }, { emoji: "⚽", nome: "BOLA" }] },
    { frase: "A VACA DÁ ___", resposta: "LEITE",
      opcoes: [{ emoji: "🥛", nome: "LEITE" }, { emoji: "🍯", nome: "MEL" }, { emoji: "🐟", nome: "PEIXE" }] },
    { frase: "O MENINO CHUTA A ___", resposta: "BOLA",
      opcoes: [{ emoji: "⚽", nome: "BOLA" }, { emoji: "🧀", nome: "QUEIJO" }, { emoji: "🥚", nome: "OVO" }] },
    { frase: "A MENINA LÊ O ___", resposta: "LIVRO",
      opcoes: [{ emoji: "📖", nome: "LIVRO" }, { emoji: "🥕", nome: "CENOURA" }, { emoji: "🐟", nome: "PEIXE" }] }
];

// Posição do animal atual (começa no 0)
let indice = 0;

// Pontos e erros
let pontos = 0;
let erros = 0;

// Se pode clicar nas letras agora
let podeResponder = true;

// "Mesa de som" do navegador p/ jogos (Web Audio).
// Assim o telemóvel ñ trata a música como playlist e ñ mostra o controle de play
let mesaDeSom = null;

// Toca a música de fundo, ou continua de onde parou
async function tocarMusica() {
    // Já foi criada: só continua
    if (mesaDeSom !== null) {
        mesaDeSom.resume();
        return;
    }

    mesaDeSom = new AudioContext();

    // Baixa o arquivo e transforma em som (await = espera terminar)
    let resposta = await fetch("sons/musica.mp3");
    let dados = await resposta.arrayBuffer();
    let som = await mesaDeSom.decodeAudioData(dados);

    // Volume baixinho (vai de 0 a 1)
    let volume = mesaDeSom.createGain();
    volume.gain.value = 0.3;
    volume.connect(mesaDeSom.destination);

    // Toca repetindo sem parar
    let fonte = mesaDeSom.createBufferSource();
    fonte.buffer = som;
    fonte.loop = true;
    fonte.connect(volume);
    fonte.start();
}

// Pausa a música
function pausarMusica() {
    if (mesaDeSom !== null) {
        mesaDeSom.suspend();
    }
}

// Diz se a música tá tocando agora
function musicaTocando() {
    return mesaDeSom !== null && mesaDeSom.state === "running";
}

// Nível q a criança tá jogando (1, 2 ou 3)
let nivel = 1;

// Tempo p/ responder (seg)
let tempoLimite = 10;

// Qto tempo falta
let tempoRestante = 0;

// Guarda o cronômetro p/ parar dps
let cronometro;

// Guarda a espera entre as perguntas p/ cancelar
let esperaProximo;

// Se a partida tá rolando
let jogando = false;

// Se tá pausado
let emPausa = false;

// Devolve uma cópia da lista misturada (serve p/ letras e animais)
function misturar(lista) {
    // Copia p/ ñ bagunçar a lista original
    let copia = lista.slice();

    // Do fim p/ o começo: sorteia uma posição e troca os 2 itens de lugar
    for (let i = copia.length - 1; i > 0; i--) {
        let sorteada = Math.floor(Math.random() * (i + 1));
        let guarda = copia[i];
        copia[i] = copia[sorteada];
        copia[sorteada] = guarda;
    }
    return copia;
}

// Mostra o animal atual
function mostrarPergunta() {
    let animal = animais[indice];

    // Escreve o desenho e a pergunta e limpa a msg
    document.getElementById("animal").textContent = animal.emoji;
    document.getElementById("pergunta").textContent = "Com que letra começa o nome deste animal?";
    document.getElementById("mensagem").textContent = "";

    // Tira os botões antigos
    let caixa = document.getElementById("opcoes");
    caixa.textContent = "";

    // Cria 1 botão p/ cada letra, misturadas
    for (let letra of misturar(animal.opcoes)) {
        let botao = document.createElement("button");
        botao.textContent = letra;
        botao.onclick = function () {
            verificar(letra);
        };
        caixa.appendChild(botao);
    }

    // Libera os cliques e começa o tempo
    podeResponder = true;
    iniciarTempo();
}

// Começa a contar o tempo
function iniciarTempo() {
    tempoRestante = tempoLimite;
    document.getElementById("tempo").textContent = "Tempo: " + tempoRestante;
    // Roda contarTempo a cada 1 seg (1000 ms)
    cronometro = setInterval(contarTempo, 1000);
}

// Tira 1 seg do tempo
function contarTempo() {
    tempoRestante = tempoRestante - 1;
    document.getElementById("tempo").textContent = "Tempo: " + tempoRestante;

    // Acabou o tempo: para td e conta como erro
    if (tempoRestante === 0) {
        clearInterval(cronometro);
        podeResponder = false;

        erros = erros + 1;
        atualizarPlacar();

        // Mostra a resposta certa e espera 2 seg, de acordo c/ o nível
        if (nivel === 3) {
            document.getElementById("mensagem").textContent = "O tempo acabou! Era " + frases[indice3].resposta;
            esperaProximo = setTimeout(proximaFrase, 2000);
        } else {
            document.getElementById("mensagem").textContent = "O tempo acabou! Era a letra " + animais[indice].letra + " de " + animais[indice].nome;
            esperaProximo = setTimeout(proximaPergunta, 2000);
        }
    }
}

// Confere a letra q a criança escolheu
function verificar(letra) {
    // Se ñ pode responder, para aqui
    if (podeResponder === false || emPausa === true) {
        return;
    }

    // Só 1 chance: bloqueia os cliques e para o tempo
    podeResponder = false;
    clearInterval(cronometro);

    let animal = animais[indice];

    if (letra === animal.letra) {
        // Acertou: +1 ponto
        pontos = pontos + 1;
        document.getElementById("mensagem").textContent = animal.nome + " - Muito bem!";
    } else {
        // Errou: +1 erro e mostra a resposta
        erros = erros + 1;
        document.getElementById("mensagem").textContent = "Era a letra " + animal.letra + " de " + animal.nome;
    }

    // Atualiza o placar e espera 2 seg
    atualizarPlacar();
    esperaProximo = setTimeout(proximaPergunta, 2000);
}

// Vai p/ o próximo animal ou termina o jogo
function proximaPergunta() {
    indice = indice + 1;

    if (indice < animais.length) {
        mostrarPergunta();
    } else {
        terminarJogo();
    }
}

// Tela final
function terminarJogo() {
    // Acabou: esconde o botão de pausar e limpa o tempo
    jogando = false;
    document.getElementById("botao-pausar").hidden = true;
    document.getElementById("tempo").textContent = "";

    let caixa = document.getElementById("opcoes");
    caixa.textContent = "";
    let botao = document.createElement("button");
    botao.className = "botao-recomecar";

    // Msg e botão de acordo c/ o resultado
    if (pontos > erros) {
        // + acertos q erros: passou p/ o nível 2
        document.getElementById("animal").textContent = "🏆";
        document.getElementById("pergunta").textContent = "Parabéns, você passou para o nível 2!";
        botao.textContent = "Ir para o nível 2";
        botao.onclick = iniciarNivel2;
    } else {
        // + erros ou empate: joga o nível 1 de novo
        document.getElementById("animal").textContent = "💪";
        document.getElementById("pergunta").textContent = "Você está quase lá! Acerte mais do que errar para ir ao nível 2.";
        botao.textContent = "Tentar de novo";
        botao.onclick = recomecar;

        // Acabou o jogo: mostra o ranking
        mostrarRanking();
    }
    document.getElementById("mensagem").textContent = "Pontos: " + pontos + " | Erros: " + erros;
    caixa.appendChild(botao);
}

// Volta o jogo p/ o início
function recomecar() {
    // Limpa a caixinha e o ranking
    document.getElementById("caixa-nome").textContent = "";
    document.getElementById("ranking").textContent = "";
    indice = 0;
    pontos = 0;
    erros = 0;
    atualizarPlacar();
    iniciarJogo();
}

// Tela inicial, espera clicar em Iniciar
function telaInicial() {
    // Para o cronômetro, a espera e a música
    clearInterval(cronometro);
    clearTimeout(esperaProximo);
    pausarMusica();

    // Zera td
    jogando = false;
    emPausa = false;
    indice = 0;
    pontos = 0;
    erros = 0;
    atualizarPlacar();

    // Limpa os textos e esconde o pausar
    document.getElementById("tempo").textContent = "";
    document.getElementById("palavra").textContent = "";
    document.getElementById("caixa-nome").textContent = "";
    document.getElementById("ranking").textContent = "";
    document.getElementById("botao-pausar").hidden = true;

    // Convite p/ jogar
    document.getElementById("animal").textContent = "🔤";
    document.getElementById("pergunta").textContent = "Vamos jogar? Clique em Iniciar!";

    // Regra p/ passar de nível
    document.getElementById("mensagem").textContent = "Acerte mais do que errar para passar de nível!";

    // Botão de iniciar
    let caixa = document.getElementById("opcoes");
    caixa.textContent = "";
    let botao = document.createElement("button");
    botao.textContent = "Iniciar";
    botao.className = "botao-recomecar";
    botao.onclick = iniciarJogo;
    caixa.appendChild(botao);
}

// Começa a partida
function iniciarJogo() {
    jogando = true;

    // Nível 1: 10 seg p/ cada animal
    nivel = 1;
    tempoLimite = 10;

    // Toca a música (o navegador só deixa dps de um clique, por isso fica aqui)
    tocarMusica();

    // Mistura a ordem dos animais a cada partida
    animais = misturar(animais);

    // Mostra o botão de pausar
    let botao = document.getElementById("botao-pausar");
    botao.textContent = "Pausar";
    botao.hidden = false;

    mostrarPergunta();
}

// Pausa ou continua de onde parou
function alternarPausa() {
    let botao = document.getElementById("botao-pausar");

    if (emPausa === false) {
        // Pausa: para o tempo e a espera
        emPausa = true;
        clearInterval(cronometro);
        clearTimeout(esperaProximo);
        document.getElementById("tempo").textContent = "Jogo pausado";
        botao.textContent = "Continuar";
    } else {
        // Continua c/ o tempo q tinha ficado
        emPausa = false;
        document.getElementById("tempo").textContent = "Tempo: " + tempoRestante;
        botao.textContent = "Pausar";

        // Pergunta aberta: volta o tempo. Já respondeu: vai p/ o próximo
        if (podeResponder === true) {
            cronometro = setInterval(contarTempo, 1000);
        } else if (nivel === 3) {
            esperaProximo = setTimeout(proximaFrase, 2000);
        } else {
            esperaProximo = setTimeout(proximaPergunta, 2000);
        }
    }
}

// Se sair no meio da partida, volta p/ o início
function sairDaJanela() {
    if (jogando === true) {
        telaInicial();
    }
}

// Escreve pontos e erros na tela
function atualizarPlacar() {
    document.getElementById("pontos").textContent = "Pontos: " + pontos + " | Erros: " + erros;
}

// Liga o botão de pausar
document.getElementById("botao-pausar").onclick = alternarPausa;

// Abre o st na tela inicial
telaInicial();

// Alfabeto
let alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Cores das bolinhas
let cores = ["#e74c3c", "#f39c12", "#2ecc71", "#3498db", "#9b59b6", "#ec407a"];

// Tamanho da bolinha (igual ao CSS)
let tamanho = 30;

// Cria 1 bolinha na tela
function criarBolinha(x, y, numero) {
    let bolinha = document.createElement("span");
    bolinha.className = "bolinha";

    // O % faz as letras e cores recomeçarem qdo acabam
    bolinha.textContent = alfabeto[numero % alfabeto.length];
    bolinha.style.backgroundColor = cores[numero % cores.length];

    // Posição em px
    bolinha.style.left = x + "px";
    bolinha.style.top = y + "px";

    document.body.appendChild(bolinha);
}

// Cria as bolinhas em volta da tela
function criarCentopeia() {
    // Apaga as antigas
    for (let antiga of document.querySelectorAll(".bolinha")) {
        antiga.remove();
    }

    // Tamanho da tela
    let largura = document.documentElement.clientWidth;
    let altura = document.documentElement.clientHeight;

    // Qtas bolinhas cabem
    let colunas = Math.floor(largura / tamanho);
    let linhas = Math.floor(altura / tamanho);

    // Espaço entre elas
    let espacoX = (largura - tamanho) / (colunas - 1);
    let espacoY = (altura - tamanho) / (linhas - 1);

    // Conta as bolinhas p/ seguir o alfabeto
    let numero = 0;

    // Em cima: esq -> dir
    for (let c = 0; c < colunas; c++) {
        criarBolinha(c * espacoX, 0, numero);
        numero = numero + 1;
    }

    // Direita: cima -> baixo
    for (let l = 1; l < linhas - 1; l++) {
        criarBolinha(largura - tamanho, l * espacoY, numero);
        numero = numero + 1;
    }

    // Embaixo: dir -> esq
    for (let c = colunas - 1; c >= 0; c--) {
        criarBolinha(c * espacoX, altura - tamanho, numero);
        numero = numero + 1;
    }

    // Esquerda: baixo -> cima
    for (let l = linhas - 2; l >= 1; l--) {
        criarBolinha(0, l * espacoY, numero);
        numero = numero + 1;
    }
}

// Refaz a centopeia qdo a janela muda de tamanho
window.addEventListener("resize", criarCentopeia);

// Cria a centopeia qdo abre o st
criarCentopeia();

// Pega o ranking salvo no navegador
function pegarRanking() {
    let dados = localStorage.getItem("rankingJogoDasLetras");

    // Ñ tem ranking: devolve lista vz
    if (dados === null) {
        return [];
    }

    // Texto -> lista
    return JSON.parse(dados);
}

// Caixinha p/ escrever o nome
function mostrarCaixaNome() {
    let caixa = document.getElementById("caixa-nome");

    // Campo de texto
    let entrada = document.createElement("input");
    entrada.id = "nome-jogador";
    entrada.placeholder = "Escreva seu nome";
    entrada.maxLength = 15;

    // Botão de salvar
    let botao = document.createElement("button");
    botao.textContent = "Salvar no ranking";
    botao.className = "botao-recomecar";
    botao.onclick = function () {
        salvarNoRanking(entrada.value);
    };

    caixa.appendChild(entrada);
    caixa.appendChild(botao);
}

// Salva nome e pontos no ranking
function salvarNoRanking(nome) {
    // Tira os espaços do começo e do fim
    nome = nome.trim();

    // Nome vz: pede p/ escrever
    if (nome === "") {
        document.getElementById("mensagem").textContent = "Escreva seu nome primeiro";
        return;
    }

    // Põe o novo resultado na lista (soma dos 3 níveis)
    let novo = { nome: nome, pontos: pontosNivel1 + pontosNivel2 + pontos };
    let ranking = pegarRanking();
    ranking.push(novo);

    // Quem fez + pontos fica primeiro
    ranking.sort(function (a, b) {
        return b.pontos - a.pontos;
    });

    // Lugar do novo resultado
    let lugar = ranking.indexOf(novo) + 1;

    // Guarda só os 5 melhores
    ranking = ranking.slice(0, 5);
    localStorage.setItem("rankingJogoDasLetras", JSON.stringify(ranking));

    // Tira a caixinha e mostra o resultado
    document.getElementById("caixa-nome").textContent = "";
    document.getElementById("mensagem").textContent = nome + ", você ficou em " + lugar + "º lugar!";
    mostrarRanking();
}

// Mostra o ranking
function mostrarRanking() {
    let ranking = pegarRanking();
    let area = document.getElementById("ranking");
    area.textContent = "";

    // Ranking vz: ñ mostra nd
    if (ranking.length === 0) {
        return;
    }

    // Título
    let titulo = document.createElement("h2");
    titulo.textContent = "Ranking";
    area.appendChild(titulo);

    // 1 linha p/ cada pessoa
    for (let i = 0; i < ranking.length; i++) {
        let linha = document.createElement("p");
        linha.textContent = (i + 1) + "º lugar: " + ranking[i].nome + " - " + ranking[i].pontos + " pontos";
        area.appendChild(linha);
    }

    // Botão p/ zerar
    let botaoZerar = document.createElement("button");
    botaoZerar.textContent = "Zerar ranking";
    botaoZerar.className = "botao-recomecar";
    botaoZerar.onclick = zerarRanking;
    area.appendChild(botaoZerar);
}

// Apaga o ranking do navegador
function zerarRanking() {
    // Pergunta antes e só apaga se clicar em OK
    let confirmou = confirm("Tem certeza que quer zerar o ranking?");

    if (confirmou === true) {
        localStorage.removeItem("rankingJogoDasLetras");
        document.getElementById("ranking").textContent = "";
    }
}

// Saiu da janela: volta p/ o início
window.addEventListener("blur", sairDaJanela);

// Se a música tava tocando qdo a pessoa saiu da pág
let tocavaAntes = false;

// Saiu da pág (trocou de app, bloqueou o telemóvel...): pausa a música.
// Voltou: continua, se tava tocando
document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
        tocavaAntes = musicaTocando();
        pausarMusica();
    } else if (tocavaAntes === true) {
        tocarMusica();
    }
});

// ---------- Nível 2 (forca) ----------

// Posição do animal atual no nível 2
let indice2 = 0;

// Letras q a criança já escolheu, em ordem
let escolhidas = [];

// Pontos do nível 1, guardados p/ o ranking
let pontosNivel1 = 0;

// Começa o nível 2 do 1º animal
function iniciarNivel2() {
    // Tira a caixinha do nome e o ranking do nível 1
    document.getElementById("caixa-nome").textContent = "";
    document.getElementById("ranking").textContent = "";

    // Guarda os pontos do nível 1 e zera o placar
    pontosNivel1 = pontos;
    pontos = 0;
    erros = 0;
    atualizarPlacar();

    // Mistura a ordem dos animais do nível 2
    animais2 = misturar(animais2);

    indice2 = 0;
    mostrarForca();
}

// Mostra o nome c/ tracinhos e as letras
function mostrarForca() {
    let animal = animais2[indice2];

    // Animal novo: começa sem nenhuma letra e libera os cliques
    escolhidas = [];
    podeResponder = true;

    document.getElementById("animal").textContent = animal.emoji;
    document.getElementById("pergunta").textContent = "Complete o nome do animal:";
    document.getElementById("mensagem").textContent = "";
    mostrarPalavra();

    // 1 botão p/ cada letra, misturadas
    let caixa = document.getElementById("opcoes");
    caixa.textContent = "";
    for (let letra of misturar(animal.opcoes)) {
        let botao = document.createElement("button");
        botao.textContent = letra;
        botao.onclick = function () {
            escolherLetra(letra);
        };
        caixa.appendChild(botao);
    }

    // Pula linha p/ o Apagar e o OK ficarem embaixo
    caixa.appendChild(document.createElement("br"));

    let botaoApagar = document.createElement("button");
    botaoApagar.textContent = "Apagar";
    botaoApagar.className = "botao-recomecar";
    botaoApagar.onclick = apagarLetra;
    caixa.appendChild(botaoApagar);

    let botaoOk = document.createElement("button");
    botaoOk.textContent = "OK";
    botaoOk.className = "botao-recomecar";
    botaoOk.onclick = conferirForca;
    caixa.appendChild(botaoOk);
}

// Monta o nome trocando cada _ por 1 letra escolhida
function montarPalavra() {
    let palavra = animais2[indice2].modelo;
    for (let letra of escolhidas) {
        // replace troca só o 1º _ q achar
        palavra = palavra.replace("_", letra);
    }
    return palavra;
}

// Escreve o nome na tela. Ex: "MA__CO" vira "M A _ _ C O"
function mostrarPalavra() {
    let area = document.getElementById("palavra");
    area.textContent = montarPalavra().split("").join(" ");
    caberNaLinha(area);
}

// Diminui a letra até o texto caber numa linha só (nível 2 e 3)
function caberNaLinha(area) {
    // Começa no tamanho normal
    let tamanhoLetra = 30;
    area.style.fontSize = tamanhoLetra + "px";

    // Ñ cabe: diminui 1px até caber
    while (area.scrollWidth > area.clientWidth && tamanhoLetra > 12) {
        tamanhoLetra = tamanhoLetra - 1;
        area.style.fontSize = tamanhoLetra + "px";
    }
}

// Clicou numa letra: põe no 1º tracinho vz
function escolherLetra(letra) {
    // Já respondeu ou ñ tem + tracinho: ignora
    if (podeResponder === false || montarPalavra().includes("_") === false) {
        return;
    }
    escolhidas.push(letra);
    mostrarPalavra();
}

// Tira a última letra escolhida
function apagarLetra() {
    // Já respondeu: ignora
    if (podeResponder === false) {
        return;
    }
    escolhidas.pop();
    mostrarPalavra();
}

// Confere o nome qdo clica em OK
function conferirForca() {
    // Já respondeu: ignora
    if (podeResponder === false) {
        return;
    }

    let animal = animais2[indice2];
    let palavra = montarPalavra();

    // Ainda tem tracinho: avisa
    if (palavra.includes("_")) {
        document.getElementById("mensagem").textContent = "Ainda falta letra!";
        return;
    }

    // Só 1 chance: bloqueia os cliques
    podeResponder = false;

    if (palavra === animal.nome) {
        // Acertou: +1 ponto
        pontos = pontos + 1;
        document.getElementById("mensagem").textContent = animal.nome + " - Muito bem!";
    } else {
        // Errou: +1 erro e mostra o nome certo
        erros = erros + 1;
        document.getElementById("mensagem").textContent = "O certo é " + animal.nome;
    }

    // Atualiza o placar e espera 2 seg
    atualizarPlacar();
    esperaProximo = setTimeout(proximaForca, 2000);
}

// Vai p/ o próximo animal ou termina o nível 2
function proximaForca() {
    indice2 = indice2 + 1;

    if (indice2 < animais2.length) {
        mostrarForca();
    } else {
        terminarNivel2();
    }
}

// Fim do nível 2: passa p/ o nível 3 ou acaba o jogo
function terminarNivel2() {
    document.getElementById("palavra").textContent = "";

    let caixa = document.getElementById("opcoes");
    caixa.textContent = "";
    let botao = document.createElement("button");
    botao.className = "botao-recomecar";

    if (pontos > erros) {
        // + acertos q erros: passou p/ o nível 3
        document.getElementById("animal").textContent = "🏆";
        document.getElementById("pergunta").textContent = "Parabéns, você passou para o nível 3!";
        document.getElementById("mensagem").textContent = "Pontos: " + pontos + " | Erros: " + erros;
        botao.textContent = "Ir para o nível 3";
        botao.onclick = iniciarNivel3;
    } else {
        // + erros ou empate: acaba o jogo
        document.getElementById("animal").textContent = "💪";
        document.getElementById("pergunta").textContent = "Você está quase lá! Acerte mais do que errar para ir ao nível 3.";
        let total = pontosNivel1 + pontos;
        document.getElementById("mensagem").textContent = "Nível 1: " + pontosNivel1 + " | Nível 2: " + pontos + " | Total: " + total;
        botao.textContent = "Jogar de novo";
        botao.onclick = recomecar;

        // Acabou o jogo: mostra o ranking
        mostrarRanking();
    }
    caixa.appendChild(botao);
}

// ---------- Nível 3 (frases) ----------

// Posição da frase atual no nível 3
let indice3 = 0;

// Pontos do nível 2, guardados p/ o ranking
let pontosNivel2 = 0;

// Começa o nível 3 da 1ª frase
function iniciarNivel3() {
    jogando = true;

    // Guarda os pontos do nível 2 e zera o placar
    pontosNivel2 = pontos;
    pontos = 0;
    erros = 0;
    atualizarPlacar();

    // Nível 3: 15 seg p/ ler a frase
    nivel = 3;
    tempoLimite = 15;

    // Mostra o botão de pausar
    let botao = document.getElementById("botao-pausar");
    botao.textContent = "Pausar";
    botao.hidden = false;

    // Mistura a ordem das frases
    frases = misturar(frases);

    indice3 = 0;
    mostrarFrase();
}

// Mostra a frase c/ a linha e as 3 figuras em cima
function mostrarFrase() {
    let item = frases[indice3];

    // Frase nova: libera os cliques
    podeResponder = true;

    document.getElementById("pergunta").textContent = "Qual figura completa a frase?";
    document.getElementById("mensagem").textContent = "";
    document.getElementById("opcoes").textContent = "";

    // Frase c/ a linha, sempre numa linha só
    let area = document.getElementById("palavra");
    area.textContent = item.frase;
    caberNaLinha(area);

    // Figuras em cima, no lugar do desenho do animal
    let caixa = document.getElementById("animal");
    caixa.textContent = "";
    for (let opcao of misturar(item.opcoes)) {
        let botao = document.createElement("button");
        botao.textContent = opcao.emoji;
        botao.className = "botao-figura";
        botao.onclick = function () {
            escolherFigura(opcao);
        };
        caixa.appendChild(botao);
    }

    // Começa a contar o tempo
    iniciarTempo();
}

// Clicou numa figura: põe o nome na linha e confere
function escolherFigura(opcao) {
    // Já respondeu ou tá pausado: ignora
    if (podeResponder === false || emPausa === true) {
        return;
    }

    // Só 1 chance: bloqueia os cliques e para o tempo
    podeResponder = false;
    clearInterval(cronometro);

    let item = frases[indice3];

    // Troca a linha pelo nome da figura
    let area = document.getElementById("palavra");
    area.textContent = item.frase.replace("___", opcao.nome);
    caberNaLinha(area);

    if (opcao.nome === item.resposta) {
        // Acertou: +1 ponto
        pontos = pontos + 1;
        document.getElementById("mensagem").textContent = "Muito bem!";
    } else {
        // Errou: +1 erro e mostra a palavra certa
        erros = erros + 1;
        document.getElementById("mensagem").textContent = "O certo é " + item.resposta;
    }

    // Atualiza o placar e espera 2 seg
    atualizarPlacar();
    esperaProximo = setTimeout(proximaFrase, 2000);
}

// Vai p/ a próxima frase ou termina o nível 3
function proximaFrase() {
    indice3 = indice3 + 1;

    if (indice3 < frases.length) {
        mostrarFrase();
    } else {
        terminarNivel3();
    }
}

// Tela final do jogo
function terminarNivel3() {
    // Acabou: esconde o pausar e limpa o tempo
    jogando = false;
    document.getElementById("botao-pausar").hidden = true;
    document.getElementById("tempo").textContent = "";
    document.getElementById("palavra").textContent = "";

    // Msg de acordo c/ o resultado do nível 3
    if (pontos > erros) {
        document.getElementById("animal").textContent = "🏆";
        document.getElementById("pergunta").textContent = "Parabéns, você terminou o jogo!";
    } else {
        document.getElementById("animal").textContent = "💪";
        document.getElementById("pergunta").textContent = "Você chegou ao fim! Vamos tentar de novo?";
    }

    // Pontos de cada nível e o total
    let total = pontosNivel1 + pontosNivel2 + pontos;
    document.getElementById("mensagem").textContent = "Nível 1: " + pontosNivel1 + " | Nível 2: " + pontosNivel2 + " | Nível 3: " + pontos + " | Total: " + total;

    // Botão p/ jogar td de novo
    let caixa = document.getElementById("opcoes");
    caixa.textContent = "";
    let botao = document.createElement("button");
    botao.textContent = "Jogar de novo";
    botao.className = "botao-recomecar";
    botao.onclick = recomecar;
    caixa.appendChild(botao);

    mostrarRanking();

    // Quem acertou + q errou no nível 3 pode salvar o nome
    if (pontos > erros) {
        mostrarCaixaNome();
    }
}
