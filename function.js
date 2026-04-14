
function add(a, b) {
    return a + b
}   
function subtract(a, b) {
    return a - b
}   
function multiply(a, b) {
    return a * b
}           

function divide(a, b) {
    if (b === 0) {
        return "Error: Division by zero is not allowed."
    }       
    return a / b
}       
console.log(add(5, 6)); // 11
console.log(subtract(10, 4)); // 6
console.log(multiply(3, 7)); // 21
console.log(divide(20, 5)); // 4
console.log(divide(10, 0));// "Error: Division by zero is not allowed."

let result = (a, b) =>  a * b
console.log(result(4, 5)); // 20


function name(params) {
    
}


