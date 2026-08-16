const newSection2=document.createElement("section");
newSection2.id="b";
newSection2.textContent="Section3";
newSection2.classList.add("box");
newSection2.classList.add("bg1");
newSection2.classList.add("box","bg1");
document.body.append(newSection3);
newSection2.style.color="white";
newSection2.textContent +=" hello";

//dom traversel
var firstElemnt =document.body.firstElementChild;


firstElemnt.style.fontSizw="1.25rem";
console.log(firstElemnt);
let lastElement=document.body.lastElementChild;
lastElement.style.fontSize="1.5rem";
console.log(lastElement);
let middleElement=lastElement.previousElementSibling;
middleElement.style.fontSize="2rem";


var firstElement=document.getElementById("a");
var firstElement=document.querySelector("#a");
var array=document.querySelector("section");
array[2].style.width="20rem";


