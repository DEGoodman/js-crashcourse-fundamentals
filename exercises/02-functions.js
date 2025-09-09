// Functions Practice

console.log('=== Function Declarations vs Expressions ===');

// 1. Function declaration (hoisted)
function declaredFunction(name) {
    return `Hello, ${name}!`;
}

// 2. Function expression (not hoisted)
const expressionFunction = function(name) {
    return `Hi, ${name}!`;
};

// 3. Arrow functions
const arrowFunction = (name) => `Hey, ${name}!`;
const shortArrow = name => `Yo, ${name}!`;

console.log(declaredFunction('World'));
console.log(expressionFunction('JavaScript'));
console.log(arrowFunction('ES6'));
console.log(shortArrow('Arrow'));

// 4. Function parameters and default values
console.log('\n=== Parameters and Defaults ===');

function greet(name = 'Anonymous', greeting = 'Hello') {
    return `${greeting}, ${name}!`;
}

// Rest parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

// Destructuring parameters
function describePerson({name, age, city = 'Unknown'}) {
    return `${name} is ${age} years old and lives in ${city}`;
}

console.log(greet());
console.log(greet('Alice'));
console.log(greet('Bob', 'Welcome'));
console.log(sum(1, 2, 3, 4, 5));
console.log(describePerson({name: 'Charlie', age: 30, city: 'New York'}));

// 5. Higher-order functions
console.log('\n=== Higher-Order Functions ===');

function createMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log('Double 5:', double(5));
console.log('Triple 4:', triple(4));

// 6. Closures
console.log('\n=== Closures ===');

function counter() {
    let count = 0;
    return function() {
        return ++count;
    };
}

const myCounter = counter();
console.log('First call:', myCounter());
console.log('Second call:', myCounter());
console.log('Third call:', myCounter());

// 7. IIFE (Immediately Invoked Function Expression)
console.log('\n=== IIFE ===');

(function() {
    const secret = 'This variable is private!';
    console.log('IIFE executed:', secret);
})();