//=============================================
// Jogo do Batman
//=============================================


let batman = document.querySelector(".mario"); // acha o batman (mantendo a classe mario para não alterar o HTML)
let coringa = document.querySelector(".cano"); // acha o coringa (mantendo a classe cano)
let batSinal = document.querySelector(".nuvem"); // acha o bat-sinal (mantendo a classe nuvem)
let telaFim = document.querySelector(".fim"); // acha a tela de game over
let botaoReiniciar = document.querySelector(".reiniciar");

console.log("=== PARADA 01 ===");
console.log("Batman:", batman);
console.log("Coringa:", coringa);
console.log("Bat-Sinal:", batSinal);
console.log("Tela de Fim:", telaFim);
console.log("Botão:", botaoReiniciar);

function pular(){
    batman.classList.add("pular");

    setTimeout(function(){
        batman.classList.remove("pular")
    }, 500); //500 milissegundos = 0,5 segundos
}

document.addEventListener("keydown", function(){
    console.log("Tecla pressionada! chamando função pular()")
    
    pular();
})

//faça funcionar com um clique na tela
document.addEventListener("click", function(){
    console.log("Click do Mouse! chamando função pular()")
    pular();
});

console.log("====== INICIANDO LOOP DO JOGO ========");
console.log("Agora o jogo vai começar a verificar a colisão....");

let loopDoJogo = setInterval(function(){

    //offsetleft = distancia do elemento ate a borda esquerda da tela
    let posicaoCoringa = coringa.offsetLeft;
    
    //getComputedStyle = pega o estilo atual do elemento
    // replace tira o \'px\' do valor e o + na frente transforma em numero
    let posicaoBatman = +window.getComputedStyle(batman).bottom.replace("px", "");

    console.log("Coringa:", posicaoCoringa, "Batman:", posicaoBatman);

    if (posicaoCoringa <= 100 && posicaoCoringa > 0 && posicaoBatman < 60) {
        console.log("=== COLISÃO DETECTADA ===");
        console.log("Coringa na posição", posicaoCoringa);
        console.log("Batman na posição", posicaoBatman);
        console.log("Fim de Jogo!");

        //para o coringa

        coringa.style.animation = "none";
        coringa.style.left = posicaoCoringa + "px";

        // para o batman

        batman.style.animation = "none";
        batman.style.bottom = posicaoBatman + "px";

        //troca de do batman para game over
    
        batman.src = "./img/game-over.png"; // Imagem de game over do Batman
        batman.style.width = "70px";

        //mostrar a tela de game over

        telaFim.style.visibility = "visible";

        //parar  o loop

        clearInterval(loopDoJogo);


    }

    function reiniciarJogo(){
        //Esconder a tela de game over
        telaFim.style.visibility = "hidden";
        //Restaura o Coringa
        coringa.style.animation = "mexerCano 1.5s infinite linear";
        coringa.style.left = "";
        //Restaura o Batman
        batman.src = "https://i.pinimg.com/originals/e5/75/1b/e5751b3272f3e827364684940026e633.gif"; // Imagem do Batman pulando
        batman.style.width = "130px"; // Ajustado para o tamanho do Batman
        batman.style.bottom = "0px";
        batman.style.animation = ""; //remove qualquer animação fixa
        
        //=================================
        //>> CRIAR UM NOVO LOOP
        //=================================

        loopDoJogo = setInterval(function(){
            let posicaoCoringa = coringa.offsetLeft;
            let posicaoBatman = +window.getComputedStyle(batman).bottom.replace("px", "")

            //A mesma condição de colisão anterior
            if (posicaoCoringa <= 100 && posicaoCoringa > 0 && posicaoBatman < 60){
                console.log("==== COLISÃO NO JOGO, REINICIANDO");

                coringa.style.animation = "none";
                coringa.style.left = posicaoCoringa + "px";

                batman.style.animation = "none";
                batman.style.bottom = posicaoBatman + "px";
                batman.src = "https://i.gifer.com/f6610079086300185973685973685973.gif"; // Imagem de game over do Batman
                batman.style.width= "70px";
                telaFim.style.visibility = "visible"
                clearInterval(loopDoJogo);

            }
        }, 10);

        // FAZER O BOTÃO DE REINICIAR

        botaoReiniciar.addEventListener("click", function(){
            console.log("Botão Reiniciar Clicado!");
            reiniciarJogo();

        });


    }


})
