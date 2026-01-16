let timer = 60;
let score = 0;
let Hitrendom = 0;

// for make bubble with rendom numbers
function makeBubble(){
    let clutter = "";

for(let i=1; i<=133; i++){
    let rendnumber = Math.floor(Math.random()*30)
    clutter += `<div class="bubble">${rendnumber}</div>`
}

document.querySelector("#panelbottom ").innerHTML = clutter; 
};

// for timer start or stop on 0
function runrTimer (){
let timercont = setInterval(() => {
    if (timer>0) {
 timer--;
    document.querySelector("#timervalue").textContent = timer;
    }
    else{
         clearInterval(timercont);
         document.querySelector("#panelbottom").innerHTML = `<h1>GAME OVER</h1>`;
    }
   
}, 1000);
}

// for counte of hitss
function hitCounte() {
Hitrendom = Math.floor(Math.random()*30);
document.querySelector("#hitvalue").textContent = Hitrendom;
}

// for increasescore
function increseScore(){
    score += 10;
    document.querySelector("#scoreval").textContent = score;
}

document.querySelector("#panelbottom")
.addEventListener("click", function(dets){
let clickNumb = Number(dets.target.textContent);
if(clickNumb === Hitrendom)
    increseScore()
makeBubble()
hitCounte()
})



makeBubble();
runrTimer();
hitCounte();
// increseScore();