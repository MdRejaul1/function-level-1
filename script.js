//Greeting Function – Function Declaration দিয়ে greet(name) বানাও।
function greet(name) {
    return `Hello, ${name}!`;
}
 greet("Alice"); // Example usage

//Square Function – Function Expression দিয়ে square(n) বানাও।
function square(n) {
    return n * n;
}
    square(4); // Example



//Check Adult – Arrow Function দিয়ে isAdult(age) বানাও।
let age = prompt("What is your age?", 18);
let isAdult = (age < 18) ?   () => alert("You are not adult.")  : 
() => alert("You are adult.");
isAdult(); // Example
