// MATRIX RAIN

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize = 16;
const columns = Math.floor(canvas.width / fontSize);

const drops = [];

for(let i = 0; i < columns; i++){
    drops[i] = 1;
}

function drawMatrix(){

    ctx.fillStyle = "rgba(0,0,0,0.08)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = "#00ff66";
    ctx.font = fontSize + "px monospace";

    for(let i = 0; i < drops.length; i++){

        const text = letters[Math.floor(Math.random()*letters.length)];

        ctx.fillText(text, i*fontSize, drops[i]*fontSize);

        if(drops[i]*fontSize > canvas.height && Math.random() > 0.98){
            drops[i] = 0;
        }

        drops[i]++;

    }

}

setInterval(drawMatrix,35);


// Typing Animation

const typing = document.getElementById("typing");

const message =
"> ACCESS GRANTED...\n> INITIALIZING MATRIX...\n> WELCOME...\n> LOADING VIDEO...";

let i = 0;

function type(){

    if(i < message.length){

        if(message.charAt(i) === "\n"){
            typing.innerHTML += "<br>";
        }else{
            typing.innerHTML += message.charAt(i);
        }

        i++;

        setTimeout(type,45);

    }

}

type();


// Random Glitch

const title = document.getElementById("title");

setInterval(()=>{

title.style.opacity = "0.4";

setTimeout(()=>{
title.style.opacity = "1";
},120);

},2200);


// Show Video After 8 Seconds

setTimeout(()=>{

document.querySelector(".hud").style.display = "none";

const videoContainer =
document.getElementById("videoContainer");

videoContainer.style.display = "flex";

const video =
document.getElementById("introVideo");

video.play();

},8000);


// Resize Canvas

window.addEventListener("resize",()=>{

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

});