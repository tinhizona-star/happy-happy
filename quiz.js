// ---------------------
// QUIZ JESSICA
// ---------------------


const questions = [

{
question:"💛 Quelle qualité représente le mieux Jessica ?",

answers:[
"Sa gentillesse ✨",
"Sa bonne humeur 😄",
"Son courage 🌟",
"Toutes les réponses ❤️"
],

correct:3

},



{
question:"📸 Que représente cette galerie de souvenirs ?",

answers:[
"Des moments précieux ❤️",
"Des photos au hasard",
"Un jeu vidéo",
"Un devoir"

],

correct:0

},



{
question:"🎁 Quel est le but de cette surprise ?",

answers:[
"Faire sourire Jessica 😊",
"La faire rire 😂",
"Lui montrer qu'elle est importante 💛",
"Toutes les réponses ❤️"

],

correct:3

},



{
question:"✨ Quel message souhaite-t-on à Jessica ?",

answers:[
"Beaucoup de bonheur ❤️",
"Une belle vie remplie de rêves ✨",
"De toujours garder son sourire 😊",
"Toutes les réponses 💛"

],

correct:3

}

];




let currentQuestion = 0;

let score = 0;




const questionText =
document.getElementById("question");


const answersBox =
document.getElementById("answers");


const result =
document.getElementById("result");


const next =
document.getElementById("next");






function loadQuestion(){


let q = questions[currentQuestion];


questionText.innerHTML = q.question;


answersBox.innerHTML="";


q.answers.forEach((answer,index)=>{


let button=document.createElement("button");


button.className="answer";


button.innerHTML=answer;



button.onclick=()=>{


if(index===q.correct){


button.classList.add("correct");


score++;


result.innerHTML="🎉 Bonne réponse 🤍";


confetti();


}

else{


button.classList.add("wrong");


result.innerHTML="💛 Presque !";

}


};


answersBox.appendChild(button);


});


}





loadQuestion();





next.onclick=()=>{


currentQuestion++;


result.innerHTML="";



if(currentQuestion < questions.length){


loadQuestion();


}


else{


questionText.innerHTML=
"🎉 Bravo Jessica !";


answersBox.innerHTML="";


result.innerHTML=

"Tu as terminé le quiz 🤍<br><br>"+
"Score : "+score+"/"+questions.length+
"<br><br>Une surprise t'attend encore ✨";



next.innerHTML="💌 SUPRIIIIISE";



next.onclick=()=>{

window.location.href="letter.html";

};


confetti({

particleCount:300,

spread:120

});


}

};