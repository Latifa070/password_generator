const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S",
    "T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p",
    "q","r","s","t","u","v","w","x","y","z","0","1","2","3","4","5","6","7","8","9","~","`","!",
    "@","#","$","%","^","&","*","(",")"," ","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

let generateBtnEl = document.getElementById("btn-generate");
let random1El = document.getElementById("random1");
let random2El = document.getElementById("random2");

generateBtnEl.addEventListener("click", function () {

    random1El.textContent = "";
    random2El.textContent = "";
    
   for(let i= 0; i < 15 ; i++){
    let num = Math.floor(Math.random()* characters.length )
    random1El.textContent += characters[num]
   }

   for(let i= 0; i < 15 ; i++){
    let num = Math.floor(Math.random()* characters.length )
    random2El.textContent += characters[num]
   }
   
    
});