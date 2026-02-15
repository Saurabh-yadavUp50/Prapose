let Yesbtn = document.querySelector(".yesbtn");
let Nobtn = document.querySelector(".nobtn");
let button = document.querySelector(".button")
let sticker = document.querySelector("sticker");
let gif = document.getElementById("gif")
let Heading = document.getElementById("heading");
let para = document.getElementById("para");
let container = document.getElementById("container");
let love = document.querySelector(".love")

console.log(button);


Nobtn.addEventListener("click",()=>{
    gif.src =" love2.gif";
Heading.innerText = " Ek baar Acche se soch lo";
para.innerText =" Main sach me bahut pyar karta hu";
onem();
});

const onem=()=>{
Nobtn.addEventListener("click",()=>{
 gif.src =" maanjao.gif";
Heading.innerText = " Maan jao yaar ";
para.innerText =" Dairy milk khilaunga";
twom();

});
}

const twom =()=>{
    Nobtn.addEventListener("mouseenter",()=>{ 
 gif.src ="last.gif";
Heading.innerText = " Utha Le jaunga";
para.innerText ="Madam ji aapko manana hi padega";
const X= Math.random()*(love.offsetHeight- Nobtn.offsetWidth)-400;
const Y= Math.random()*(love.offsetHeight - Nobtn.offsetHeight)-400;

console.log(X,Y);
Nobtn.style.left = X+"px";
Nobtn.style.top = Y+"px";
});
}

Yesbtn.addEventListener("click",()=>{
gif.src =" love1.gif";
Heading.innerText = " Mujhe pata tha Tum Bas Bhaw khati thi";
para.innerText =" love you so muchh babu ";
button.style.display =" hidden";

});

