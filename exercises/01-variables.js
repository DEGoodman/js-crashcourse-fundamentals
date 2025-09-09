// Variables and Data Types Practice

// 1. Variable declarations - let, const, var
console.log('=== Variable Declarations ===');

// TODO: Practice different ways to declare variables
let mutableVariable = 'I can change';
const immutableVariable = 'I cannot change';
var legacyVariable = 'Old school declaration';

console.log({ mutableVariable, immutableVariable, legacyVariable });

// 2. Primitive data types
console.log('\n=== Primitive Data Types ===');

// TODO: Create examples of each primitive type
const stringType = 'Hello World';
const numberType = 42;
const booleanType = true;
const undefinedType = undefined;
const nullType = null;
const symbolType = Symbol('unique');
const bigintType = 9007199254740991n;

console.log('String:', typeof stringType, stringType);
console.log('Number:', typeof numberType, numberType);
console.log('Boolean:', typeof booleanType, booleanType);
console.log('Undefined:', typeof undefinedType, undefinedType);
console.log('Null:', typeof nullType, nullType);
console.log('Symbol:', typeof symbolType, symbolType.toString());
console.log('BigInt:', typeof bigintType, bigintType);

// 3. Type coercion experiments
console.log('\n=== Type Coercion ===');

// TODO: Explore JavaScript's type coercion behavior
console.log('5 + "5" =', 5 + "5");
console.log('"5" - 2 =', "5" - 2);
console.log('true + 1 =', true + 1);
console.log('false == 0 =', false == 0);
console.log('false === 0 =', false === 0);

// 4. Variable hoisting
console.log('\n=== Variable Hoisting ===');

// TODO: Understand hoisting with var vs let/const
console.log('hoistedVar before declaration:', hoistedVar);
var hoistedVar = 'I am hoisted';

// Uncomment to see ReferenceError:
// console.log('notHoisted:', notHoisted);
let notHoisted = 'I am not hoisted';