function addition() {
    let num1 = Number(document.getElementById("first-number").value);
    let num2 = Number(document.getElementById("second-number").value);

    let result = num1 + num2;
    displayResult(result);
}

function subtraction() {
    let num1 = Number(document.getElementById("first-number").value);
    let num2 = Number(document.getElementById("second-number").value);

    let result = num1 - num2;
    displayResult(result);
}

function multiplication() {
    let num1 = Number(document.getElementById("first-number").value);
    let num2 = Number(document.getElementById("second-number").value);

    let result = num1 * num2;
    displayResult(result);
}

function division() {
    let num1 = Number(document.getElementById("first-number").value);
    let num2 = Number(document.getElementById("second-number").value);

    let result = num1 / num2;
    displayResult(result);
}

function power() {
    let num1 = Number(document.getElementById("first-number").value);
    let num2 = Number(document.getElementById("second-number").value);

    let result = 1;
    for (let i = 0; i < num2; i++) {
        result = result * num1;
    }

    displayResult(result);
}

function clearCalc() {
    document.getElementById("first-number").value = "";
    document.getElementById("second-number").value = "";
    document.getElementById("output").innerHTML = "";
}

function displayResult(result) {
    let output = document.getElementById("output") 
    
    output.innerHTML = String(result);
    
    if (result < 0) {
        output.style.color = "red"
    } else {
        output.style.color = "white"
    }
}