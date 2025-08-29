function MudaCor(){
    const div = document.getElementById("divMudaCor")
    
    //CRIANDO COR ALEATORIA
    let cor="#"
    let letras="0123456789ABCDEF"

    for (let i=0; i< 6;i++){
        cor += letras[Math.floor(Math.random()*letras.length)];
    }

    div.style.backgroundColor = cor;
}

