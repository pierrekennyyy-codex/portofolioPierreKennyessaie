// responsive de la barre de tache

let bar = document.querySelector("#bars");
let menu_bar = document.querySelector("#menubars");

bar.addEventListener("click", active_menu_bar);
function active_menu_bar(){
    menu_bar.classList.toggle("active");
    bar.classList.toggle("fa-xmark");
    bar.style.color="white";
}



