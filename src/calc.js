export function shoxrux(a, operator, b){
    switch (operator) {
        case "+":
            return a + b
            break;

        case "-":
            return a - b
            break;

        case "*":
            return a * b
            break;
        
        case "/":
            return a / b
            break;
        default:
            console.log("Error");
            break;
    }
}