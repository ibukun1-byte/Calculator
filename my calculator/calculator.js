let operators = ["+", "-", "*", "/"];


function addNumber(number){
    document.getElementById("display").textContent += number;
     
}
function calculate(){
    let result = eval(document.getElementById("display").textContent);

    document.getElementById("display").textContent = result;
    
}


function clearDisplay(){
    document.getElementById("display").textContent = "";
}
function deleteLast(){
    let display = document.getElementById("display");

    display.textContent = display.textContent.slice(0, -1);
}
function addNumber(number){

    let display = document.getElementById("display");

    let lastCharacter = display.textContent.slice(-1);

    if(operators.includes(number) && operators.includes(lastCharacter)){
        return;
    }
    
    if(number === "." && display.textContent.includes(".")){
    return;
}

    display.textContent += number;
}






