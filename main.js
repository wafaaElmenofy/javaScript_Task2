let myElement = document.getElementById("myContainer");
myElement.style.backgroundColor = "red";

function changeBlack() {
    myElement.style.backgroundColor = "black";
}

function sumNums(){
    var num1 = Number(document.getElementById("num1").value);
    var num2 = Number(document.getElementById("num2").value);
    var result = document.getElementById("result");

    let sum = num1 + num2;
    result.innerText = "Result: " + sum;
}

