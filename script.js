// Declaration of the display value/ DOM
let display=document.getElementById("display");

// Functions to apppend value to the display
function appendValue(value){
    if (display.innerText === "0"){
        display.innerText = value;
    }
    else{
        display.innerText += value;
    }
}

function clearAll() {
    display.innerText = "0";
}

function calculate() { 
    try {
      display.innerText =eval(display.innerText);  
    } catch (error) {
       display.innerText = "Error"; 
    }
}