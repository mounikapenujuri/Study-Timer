let time = 1500;
let timer;

function updateDisplay(){

let minutes = Math.floor(time / 60);
let seconds = time % 60;

if(seconds < 10){
seconds = "0" + seconds;
}

document.getElementById("timer").innerHTML = minutes + ":" + seconds;

}

function startTimer(){

timer = setInterval(function(){

if(time > 0){
time--;
updateDisplay();
}

else{
alert("Time is up!");
clearInterval(timer);
}

},1000);

}

function pauseTimer(){
clearInterval(timer);
}

function resetTimer(){
clearInterval(timer);
time = 1500;
updateDisplay();
}

function studyMode(){
clearInterval(timer);
time = 1500;
updateDisplay();
}

function breakMode(){
clearInterval(timer);
time = 300;
updateDisplay();
}

updateDisplay();