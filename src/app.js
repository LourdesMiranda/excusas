import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

let who = ['Mi perro', 'Mi madre', 'Mi hermano', 'Mi betta'];
let action = ['se comío', 'estropeó', 'rompió', 'saltó'];
let what = ['mi cama', 'mi casa', 'mi móvil', 'la pecera'];
let when = ['cuando estaba duchándome', 'antes de salir', 'mientras leía', 'durante la comida', 'cuando iba a salir de casa'];

window.onload = function() {
 
  console.log("Ey!Bestie");
  const excusasgraciosas =  array => Math.floor(Math.random() * array.length);

const excusasTOP = `${who[excusasgraciosas(who)]} ${action[excusasgraciosas(action)]} ${what[excusasgraciosas(what)]} ${when[excusasgraciosas(when)]}.`;

const buscarHtml = document.getElementById("excuse");
if (buscarHtml) buscarHtml.innerHTML = excusasTOP;
};