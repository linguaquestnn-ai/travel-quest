// ------------------
// GAME DATA
// ------------------

const cities = [
{
name:"London",
flag:"🇬🇧",
npc:"Hotel Receptionist",
landmark:"🏰",
x:15,
y:45,

question:{
text:"Receptionist: ___ you here for business or vacation?",
correct:"Are",
options:["Am","Is","Are"]
}
},

{
name:"Paris",
flag:"🇫🇷",
npc:"Cafe Waiter",
landmark:"🗼",
x:35,
y:30,

question:{
text:"Waiter: The table ___ near the window.",
correct:"is",
options:["am","is","are"]
}
}
];

// ------------------
// GAME STATE
// ------------------

let score = 0;
let lives = 3;
let streak = 0;

let currentCity = 0;

// ------------------
// SCREENS
// ------------------

const startScreen =
document.getElementById("startScreen");

const mapScreen =
document.getElementById("mapScreen");

const flightScreen =
document.getElementById("flightScreen");

const arrivalScreen =
document.getElementById("arrivalScreen");

const gameScreen =
document.getElementById("gameScreen");

// ------------------
// BUTTONS
// ------------------

const startBtn =
document.getElementById("startBtn");

const travelBtn =
document.getElementById("travelBtn");

const exploreBtn =
document.getElementById("exploreBtn");

// ------------------
// EVENTS
// ------------------

startBtn.addEventListener(
"click",
startJourney
);

travelBtn.addEventListener(
"click",
travelToCity
);

exploreBtn.addEventListener(
"click",
startCity
);

// ------------------
// START GAME
// ------------------

function startJourney(){

hideAll();

mapScreen.classList.remove("hidden");

renderMap();

updateHUD();
}

// ------------------
// MAP
// ------------------

function renderMap(){

const map =
document.getElementById("worldMap");

map.innerHTML = "";

cities.forEach((city,index)=>{

const node =
document.createElement("div");

node.className = "city-node";

if(index === currentCity){
node.classList.add("active");
}

node.style.left =
city.x + "%";

node.style.top =
city.y + "%";

node.innerHTML = `
${city.flag}<br>
${city.name}
`;

map.appendChild(node);

});

renderPassport();
}

// ------------------
// PASSPORT
// ------------------

function renderPassport(){

const passport =
document.getElementById("passportMap");

let html =
"<strong>📘 Passport</strong><br><br>";

cities.forEach((city,index)=>{

if(index < currentCity){

html += `
${city.flag}
${city.name}
✔<br>
`;

}else{

html += `
${city.flag}
${city.name}
🔒<br>
`;

}

});

passport.innerHTML = html;
}

// ------------------
// FLIGHT
// ------------------

function travelToCity(){

const city =
cities[currentCity];

hideAll();

flightScreen.classList.remove("hidden");

document.getElementById(
"flightTitle"
).innerText =
`Flying to ${city.name}...`;

setTimeout(()=>{

showArrival(city);

},2000);

}

// ------------------
// ARRIVAL
// ------------------

function showArrival(city){

hideAll();

arrivalScreen.classList.remove(
"hidden"
);

document.getElementById(
"arrivalTitle"
).innerText =
`Welcome to ${city.name}`;

document.getElementById(
"arrivalIcon"
).innerText =
city.landmark;

document.getElementById(
"arrivalText"
).innerText =
`Meet the ${city.npc} and practice English.`;

}

// ------------------
// CITY
// ------------------

function startCity(){

hideAll();

gameScreen.classList.remove(
"hidden"
);

loadQuestion();

}

// ------------------
// QUESTION
// ------------------

function loadQuestion(){

const city =
cities[currentCity];

document.getElementById(
"cityName"
).innerText =
`${city.flag} ${city.name}`;

document.getElementById(
"npcRole"
).innerText =
city.npc;

document.getElementById(
"cityLandmark"
).innerText =
city.landmark;

document.getElementById(
"dialogueBox"
).innerText =
city.question.text;

const answers =
document.getElementById(
"answersBox"
);

answers.innerHTML = "";

city.question.options.forEach(
(option)=>{

const btn =
document.createElement("button");

btn.className =
"answer-btn";

btn.innerText =
option;

btn.onclick =
()=>checkAnswer(
option,
city.question.correct
);

answers.appendChild(btn);

});

}

// ------------------
// ANSWER
// ------------------

function checkAnswer(
answer,
correct
){

const feedback =
document.getElementById(
"feedbackBox"
);

if(answer === correct){

score += 10;

streak++;

feedback.innerText =
"✅ Correct! +10 XP";

currentCity++;

if(currentCity >= cities.length){

setTimeout(()=>{

alert(
"Journey Complete!"
);

location.reload();

},1200);

return;
}

setTimeout(()=>{

hideAll();

mapScreen.classList.remove(
"hidden"
);

renderMap();

updateHUD();

},1200);

}else{

lives--;

feedback.innerText =
"❌ Wrong answer";

if(lives <= 0){

setTimeout(()=>{

alert("Game Over");

location.reload();

},1000);

}

updateHUD();

}

}

// ------------------
// HUD
// ------------------

function updateHUD(){

const livesText =
"❤️".repeat(lives);

document.getElementById(
"scoreBox"
).innerText =
"Score: " + score;

document.getElementById(
"livesBox"
).innerText =
"Lives: " + livesText;

document.getElementById(
"streakBox"
).innerText =
"Streak: " + streak + " 🔥";

const gameScore =
document.getElementById(
"gameScoreBox"
);

if(gameScore){

gameScore.innerText =
"Score: " + score;
}

const gameLives =
document.getElementById(
"gameLivesBox"
);

if(gameLives){

gameLives.innerText =
"Lives: " + livesText;
}

const gameStreak =
document.getElementById(
"gameStreakBox"
);

if(gameStreak){

gameStreak.innerText =
"Streak: " + streak + " 🔥";
}

}

// ------------------
// HELPERS
// ------------------

function hideAll(){

startScreen.classList.add(
"hidden"
);

mapScreen.classList.add(
"hidden"
);

flightScreen.classList.add(
"hidden"
);

arrivalScreen.classList.add(
"hidden"
);

gameScreen.classList.add(
"hidden"
);

}