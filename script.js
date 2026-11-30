function sendMessage(event) {

    event.preventDefault();

    alert("Your message has been submitted!");
}
function changeText() {

    document.getElementById("welcome").innerHTML =
    "I am Learning JavaScript!";

}
function changeText() {
    document.getElementById("demo").innerHTML = "Welcome!";
}
function changeColor() {
    document.body.style.backgroundColor = "lightgreen";
}
function darkMode() {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
}

function lightMode() {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
}
let count = 0;

function increase() {
    count++;
    document.getElementById("count").innerHTML = count;
}

function decrease() {
    count--;
    document.getElementById("count").innerHTML = count;
}

function reset() {
    count = 0;
    document.getElementById("count").innerHTML = count;
}
function showName() {
    let name = document.getElementById("username").value;

    document.getElementById("result").innerHTML = "Hello " + name;
}
function add() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let result = a + b;

    document.getElementById("answer").innerHTML = "Answer: " + result;
}
function subtract() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("answer").innerHTML = "Answer: " + (a - b);
}

function multiply() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("answer").innerHTML = "Answer: " + (a * b);
}

function divide() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("answer").innerHTML = "Answer: " + (a / b);
}
let marks = 20;

if (marks >= 33) {
    console.log("Pass");
} else {
    console.log("Fail");
}