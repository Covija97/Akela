// Define the slogans
const slogans = [
    "Cada reunión es una oportunidad para crecer",
    "Conecta tu grupo, coordina tus aventuras",
    "De la planificación a la aventura sin complicaciones",
    "Donde la planificación se encuentra con la aventura",
    "El perfecto aliado de un responsable",
    "Gestionar tu grupo scout nunca fue tan fácil",
    "Haz que cada reunión cuente",
    "La tecnología que impulsa el espíritu scout",
    "Liderar es más fácil cuando tienes una buena herramienta",
    "Menos papeleo, más exploración",
    "Más acción, menos complicación",
    "Organiza la aventura, vive el espíritu scout",
    "Organiza tus actividades y deja que la aventura fluya",
    "Planifica con propósito, lidera con pasión",
    "Tu grupo, tu historia, tu herramienta scout",
    "Transforma la planificación en experiencias memorables",
    "Un líder preparado inspira grandes aventuras",
    "Cada campamento comienza con una buena organización",
    "Simplifica la gestión, amplifica la diversión",
    "Simplifica tu labor, potencia tu grupo",
    "El JEYMA es el mejor grupo de Huelva"
];

let sloganIn = "";
let newSlogan = true;
let i = 0;
let interval;

function updateSlogan() {
    if (newSlogan == true) {
        /* Elige un slogan de todos los que estan en el array */
        sloganIn = slogans[Math.floor(Math.random() * slogans.length)];
        /* Llamamos a la funcion para que se actualice cada  */
        interval = setInterval(writeSlogan, 100);
    }
    else if (newSlogan == false) {
        interval = setInterval(eraseSlogan, 50);
    }
}
function writeSlogan() {
    if (i <= sloganIn.length) {
        i++;
        sloganElement.innerHTML = sloganIn.slice(0, i);
        console.log("write", i,sloganIn.slice(0, i));
    } else {
        clearInterval(interval);
        newSlogan = false;
        console.log("pause");
        setTimeout(updateSlogan, 1000);
    }
}
function eraseSlogan() {
    if (i >= 0) {
        sloganElement.innerHTML = sloganIn.slice(0, i);
        console.log("erase", i, sloganIn.slice(0, i));
        i--;
    }
    else {
        newSlogan = true;
        clearInterval(interval);
        setTimeout(updateSlogan, 100);
    }
}
