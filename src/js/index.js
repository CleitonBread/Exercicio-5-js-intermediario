let imagemPainel = document.querySelectorAll(".imagem-painel");
const setaAvancar = document.getElementById("btn-avancar");
const setaVoltar = document.getElementById("btn-voltar");

let imagemIndice = 0;

function esconderImagem(){
    imagemPainel.forEach(imagem =>{
        imagem.classList.remove("mostrar");
    });
}
function mostarImagem(){
    imagemPainel[imagemIndice].classList.add("mostrar");
}

setaAvancar.addEventListener("click",function(){
    setaVoltar.classList.remove("final-imagens");

    const totalDeImagens = imagemPainel.length -1;
    if(imagemIndice === totalDeImagens){
        setaAvancar.classList.add("final-imagens");
        return;
    };

    imagemIndice++;

    esconderImagem();
    mostarImagem();
    
});

setaVoltar.addEventListener("click",function(){
    setaAvancar.classList.remove("final-imagens");

    if(imagemIndice === 0){
        setaVoltar.classList.add("final-imagens");
        return;
    };
    imagemIndice--;

    esconderImagem();
    mostarImagem();
});