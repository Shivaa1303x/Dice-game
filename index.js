var randomNumber1 = Math.floor(Math.random()*6);
var randomNumber2 = Math.floor(Math.random()*6);
var arr =["./images/dice1.png","./images/dice2.png","./images/dice3.png","./images/dice4.png","./images/dice5.png","./images/dice6.png"];
document.querySelector(".img1").setAttribute("src",arr[randomNumber1]);
document.querySelector(".img2").setAttribute("src",arr[randomNumber2]);
var val;
if(randomNumber1>randomNumber2){
    val ="<em>Player 1 Wins!</em>";
}else if(randomNumber1<randomNumber2){
    val="<em>Player 2 Wins!</em>";
}else if(randomNumber1===randomNumber2){
    val ="<em>Draw!</em>";
}

document.querySelector("h1").innerHTML = val;