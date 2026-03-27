const display = document.getElementById("display");

function appendTodisplay(input) {
    display.value += input;

}
function clearDisplay() {
    display.value = "";

}
function calculate() {
    try {
        display.value = eval(display.value);
    }
    catch (error) {
        display.value = "Error";
    }
}
function backspace() {
    display.value = display.value.slice(0, -1);
}
document.onkeydown = function(event) {
    let key = event.key;

    switch(key) {
        case 'Enter': 
            calculate(); 
            break;
        case 'Backspace': 
            backspace(); 
            break;
        case 'Escape': 
            clearDisplay(); 
            break;
        default:
            // This handles all numbers and math symbols (+, -, *, /)
            if ("0123456789+-*/.%".includes(key)) {
                appendTodisplay(key);
            }
    }
};