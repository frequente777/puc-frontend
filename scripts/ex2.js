
document.addEventListener("DOMContentLoaded", function(){



const abrirModal = document.getElementById("abrirModal");

const fecharModal = document.getElementById("fecharModal");

const Modal =  document.getElementById("modalAulas");


abrirModal.addEventListener("click",function() {

Modal.hidden = false;

});

fecharModal.addEventListener("click",function() {

Modal.hidden = true;


});


 const conteudos = document.getElementById("conteudos");

 const alternar = document.getElementById("alternar");

    alternar.addEventListener("click" , function() {
    
    if (conteudos.style.display === "none" ) {
        conteudos.style.display = "";
        alternar.textContent = "- Ver Menos";
    } else { conteudos.style.display = "none";
             alternar.textContent = " + Ver Mais";


    }
});



const listaconteudos = document.querySelectorAll("#conteudos li");

 for ( let i = 0 ; i < listaconteudos.length; i++ ) {
    listaconteudos[i].style.color ="lightgreen";
    listaconteudos[i].style.fontSize ="24px";

 }

const assuntos = ["Acordes" , "Escalas", "Modos Gregos"];



  assuntos.push("Arpejos");

console.log (assuntos[0]);
console.log(assuntos.length);

for ( let i = 0 ; i < assuntos.length ; i++) {

  console.log (assuntos[i]) ;

}


});

