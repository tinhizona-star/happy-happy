// ---------------------
// PARTICULES DORÉES
// ---------------------

const particles = document.getElementById("particles");


for(let i = 0; i < 100; i++){

    let particle = document.createElement("span");


    particle.style.position = "absolute";

    particle.style.width = "4px";

    particle.style.height = "4px";

    particle.style.background = "gold";

    particle.style.borderRadius = "50%";


    particle.style.left = Math.random()*100 + "%";

    particle.style.top = Math.random()*100 + "%";


    particle.style.opacity = Math.random();


    particle.style.boxShadow = "0 0 10px gold";


    particles.appendChild(particle);

}




// ---------------------
// COEURS FLOTTANTS
// ---------------------

const hearts = document.getElementById("hearts");


function createHeart(){


    let heart = document.createElement("div");


    heart.innerHTML = "🤍";


    heart.style.position="absolute";


    heart.style.left =
    Math.random()*100 + "%";


    heart.style.bottom="-30px";


    heart.style.fontSize =
    (Math.random()*25 + 15)+"px";


    heart.style.animation =
    "float 6s linear";


    hearts.appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },6000);


}



setInterval(createHeart,500);





// ---------------------
// MUSIQUE
// ---------------------

const music = document.getElementById("music");

const musicButton =
document.getElementById("musicButton");


let musicPlaying=false;



if(musicButton){


musicButton.addEventListener("click",()=>{


    if(!musicPlaying){


        music.play();


        musicButton.innerHTML =
        "⏸️ Pause musique";


        musicPlaying=true;


    }

    else{


        music.pause();


        musicButton.innerHTML =
        "🎵 Jouer la musique";


        musicPlaying=false;


    }


});


}






// ---------------------
// BOUTON COMMENCER
// ---------------------


const start =
document.getElementById("start");


if(start){


start.addEventListener("click",()=>{


document.getElementById("gallery")
.scrollIntoView({

behavior:"smooth"

});


});


}






// ---------------------
// CARTES SOUVENIRS
// ---------------------


const cards =
document.querySelectorAll(".card");



cards.forEach(card=>{


card.addEventListener("click",()=>{


card.classList.toggle("active");


});


});







// ---------------------
// BOUTON QUIZ
// ---------------------

const quizButton =
document.getElementById("quizButton");



if(quizButton){


quizButton.addEventListener("click",()=>{


window.location.href="quiz.html";


});


}
// ---------------------
// POUSSIÈRE DORÉE AU TOUCHER
// ---------------------

document.addEventListener("pointermove", (e)=>{

    let spark = document.createElement("span");

    spark.className="spark";

    spark.style.left = e.clientX + "px";
    spark.style.top = e.clientY + "px";

    document.body.appendChild(spark);


    setTimeout(()=>{

        spark.remove();

    },800);


});