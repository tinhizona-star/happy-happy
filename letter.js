// ---------------------
// CADEAU 3D
// ---------------------

const gift = document.getElementById("gift");

const giftSection =
document.getElementById("giftSection");

const envelopeSection =
document.getElementById("envelopeSection");



gift.addEventListener("click",()=>{


gift.classList.add("open");

// ---------------------
// ETOILES DU CADEAU
// ---------------------

function createSparkles(){


for(let i=0;i<40;i++){


let star=document.createElement("div");


star.className="sparkle";


star.style.left=
Math.random()*220+"px";


star.style.top=
Math.random()*150+"px";


gift.appendChild(star);



setTimeout(()=>{

star.remove();

},1000);



}

}

createSparkles();



setTimeout(()=>{


giftSection.style.display="none";


envelopeSection.style.display="flex";


},1500);



});






// ---------------------
// ENVELOPPE
// ---------------------

const envelope =
document.getElementById("envelope");


const letterSection =
document.getElementById("letterSection");



envelope.addEventListener("click",()=>{


envelope.classList.add("open");



setTimeout(()=>{


envelopeSection.style.display="none";


letterSection.style.display="flex";



startCelebration();



},1500);



});







// ---------------------
// CONFETTIS
// ---------------------

function startCelebration(){



confetti({

particleCount:300,

spread:150,

origin:{
y:.6
}

});



setInterval(()=>{


confetti({

particleCount:80,

spread:80,

origin:{

x:Math.random(),

y:Math.random()*.5

}


});



},3000);



}




// ---------------------
// COEURS DORÉS
// ---------------------


const hearts =
document.getElementById("hearts");



function createHeart(){


let heart =
document.createElement("div");



heart.innerHTML="💛";



heart.style.position="absolute";


heart.style.bottom="-20px";


heart.style.left =
Math.random()*100+"%";



heart.style.fontSize =
(Math.random()*25+15)+"px";



heart.style.animation =
"float 7s linear";



hearts.appendChild(heart);



setTimeout(()=>{


heart.remove();


},7000);



}



setInterval(createHeart,600);






// ---------------------
// MUSIQUE
// ---------------------

const music =
document.getElementById("music");


const musicButton =
document.getElementById("musicButton");



let playing=false;



musicButton.addEventListener("click",()=>{


if(!playing){


music.play();


musicButton.innerHTML=
"⏸️ Pause musique";


playing=true;


}

else{


music.pause();


musicButton.innerHTML=
"🎵 Musique";


playing=false;


}


});
// ---------------------
// FEUX D'ARTIFICE REALISTES
// ---------------------

function createFirework(){


let x =
Math.random()*window.innerWidth;


let y =
Math.random()*window.innerHeight/2;



for(let i=0;i<40;i++){


let spark =
document.createElement("div");


spark.className="firework";


spark.style.left=x+"px";

spark.style.top=y+"px";


let angle =
Math.random()*Math.PI*2;


let distance =
Math.random()*150+50;



spark.style.setProperty(
"--x",
Math.cos(angle)*distance+"px"
);



spark.style.setProperty(
"--y",
Math.sin(angle)*distance+"px"
);



document.body.appendChild(spark);



setTimeout(()=>{

spark.remove();

},1500);



}


}




setInterval(()=>{

createFirework();

},1200);
// ---------------------
// TEXTE QUI APPARAIT
// ---------------------

const text = `

Ma chère Jessica ❤️


Aujourd'hui est un jour spécial.

Je voulais simplement te rappeler
combien tu es une personne merveilleuse.


Merci pour tes sourires,
ta gentillesse et tous les beaux moments.


Je te souhaite beaucoup de bonheur,
de réussite et que tous tes rêves
deviennent réalité.


Joyeux anniversaire Jessica ✨💛

`;



const letterText =
document.getElementById("letterText");



let index = 0;



function writeLetter(){


if(index < text.length){


letterText.innerHTML += text[index];


index++;


setTimeout(writeLetter,50);


}


}




// Lancer après apparition de la lettre

setTimeout(()=>{

writeLetter();

},1000);