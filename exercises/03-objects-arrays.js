// Objects and Arrays Practice

console.log('=== Object Fundamentals ===');

// 1. Object creation and property access
const person = {
    name: 'John',
    age: 30,
    city: 'New York',
    'favorite-color': 'blue' // Property with special characters
};

console.log('Dot notation:', person.name);
console.log('Bracket notation:', person['favorite-color']);
console.log('Dynamic access:', person[Object.keys(person)[1]]);

// 2. Object methods and this
const calculator = {
    value: 0,
    add(num) {
        this.value += num;
        return this;
    },
    subtract(num) {
        this.value -= num;
        return this;
    },
    multiply(num) {
        this.value *= num;
        return this;
    },
    getValue() {
        return this.value;
    }
};

console.log('\nMethod chaining:', calculator.add(10).multiply(2).subtract(5).getValue());

// 3. Object destructuring
console.log('\n=== Object Destructuring ===');

const { name, age, city, hobby = 'reading' } = person;
console.log('Destructured:', { name, age, city, hobby });

// Nested destructuring
const company = {
    name: 'TechCorp',
    address: {
        street: '123 Main St',
        city: 'Boston',
        country: 'USA'
    }
};

const { address: { street, city: companyCity } } = company;
console.log('Nested destructuring:', { street, companyCity });

// 4. Arrays and methods
console.log('\n=== Array Methods ===');

const numbers = [1, 2, 3, 4, 5];

// Map, filter, reduce
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
const sum = numbers.reduce((acc, n) => acc + n, 0);

console.log('Original:', numbers);
console.log('Doubled:', doubled);
console.log('Evens:', evens);
console.log('Sum:', sum);

// 5. Array destructuring
console.log('\n=== Array Destructuring ===');

const [first, second, ...rest] = numbers;
console.log('First:', first, 'Second:', second, 'Rest:', rest);

// 6. Spread operator
console.log('\n=== Spread Operator ===');

const moreNumbers = [6, 7, 8];
const combined = [...numbers, ...moreNumbers];
console.log('Combined arrays:', combined);

const personCopy = { ...person, age: 31, email: 'john@example.com' };
console.log('Person copy with changes:', personCopy);

// 7. Array iteration methods
console.log('\n=== Array Iteration ===');

const fruits = ['apple', 'banana', 'orange'];

console.log('forEach:');
fruits.forEach((fruit, index) => console.log(`  ${index}: ${fruit}`));

console.log('find:', fruits.find(fruit => fruit.startsWith('b')));
console.log('some:', fruits.some(fruit => fruit.length > 5));
console.log('every:', fruits.every(fruit => fruit.length > 3));