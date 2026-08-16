const prompt = require("prompt-sync")();

const store="seven eleven";
let item1="chips";
let item2="monster";
let items=["chocolate","energy drink"];
let price=[34,234];
console.log(items,price);
console.log(items.length);
items.push("nutella","tofu");
console.log(items); 
price.push(500,90);
console.log("billing system");
console.log();
console.log("srNo.\t","items\t","price");
for(let i=0;i<items.length;i++){
    console.log((i+1)+"\t",items[i],"\t",price[i]);
}

// console.log();
// let item=Number(prompt("enter itemno.: "));
// let energy=Number(prompt("energy quantity: "));
// console.log();
// let price=price[srNo-1];
// let cost=price*quantity;
// let discount=0;
// if(cost>=5000){
//     discount=cost*0.05;
// }else if(cost>=2000){
//     discount=cost*0.02;
// }else{ 
//     discount=cost*0.01;
// }
// console.log("discount: ",discount);
// console.log("bill: ",cost-discount);


//functions
function add(a, b) {
    return a + b;
}

let sum = add(10, 20);
console.log(sum);

//loops through an array
let numbers = [10, 20, 30, 40, 50];

for(let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

//object with function
let person = {
    name: "Ray",
    age: 21,

    greet: function() {
        console.log("Hello " + this.name);
    }
};

person.greet();



//every concept mixed
let students = [
    {name: "Aman", marks: 85},
    {name: "Riya", marks: 90},
    {name: "Karan", marks: 78}
];

function displayStudents() {
    for(let i = 0; i < students.length; i++) {
        console.log(
            students[i].name + " scored " + students[i].marks
        );
    }
}

displayStudents();