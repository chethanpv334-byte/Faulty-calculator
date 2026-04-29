// faulty calculater
let a = Number(prompt("enter your first number"));
let b=  Number(prompt("enter your second number"));
let c = prompt("enter the action to make");

let correct = {
    "+":a+b,
    "-":a-b, 
    "*":a*b,
    "/":a/b
}

let incorrect = {
    "+":a*b,
    "-":a/b, 
    "*":a+b,
    "/":a**b
}
 
let results = Math.floor(Math.random()*9);


if(Math.floor()<7){
    console.log(`The result is ${incorrect[c]}`);

}   else    {
    console.log(`The result is ${correct[c]}`);
}

console.log(results);