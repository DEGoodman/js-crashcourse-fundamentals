// Classes and Prototypes Practice

console.log('=== Prototype-based Programming ===');

// 1. Constructor functions and prototypes
function Animal(name, species) {
    this.name = name;
    this.species = species;
}

Animal.prototype.speak = function() {
    return `${this.name} the ${this.species} makes a sound`;
};

Animal.prototype.describe = function() {
    return `This is ${this.name}, a ${this.species}`;
};

const dog = new Animal('Buddy', 'Dog');
const cat = new Animal('Whiskers', 'Cat');

console.log(dog.speak());
console.log(cat.describe());

// 2. Prototype chain
console.log('\n=== Prototype Chain ===');
console.log('dog.hasOwnProperty("name"):', dog.hasOwnProperty('name'));
console.log('dog.hasOwnProperty("speak"):', dog.hasOwnProperty('speak'));
console.log('dog.__proto__ === Animal.prototype:', dog.__proto__ === Animal.prototype);

// 3. ES6 Classes
console.log('\n=== ES6 Classes ===');

class Vehicle {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
        this.isRunning = false;
    }
    
    start() {
        this.isRunning = true;
        return `${this.year} ${this.make} ${this.model} is now running`;
    }
    
    stop() {
        this.isRunning = false;
        return `${this.year} ${this.make} ${this.model} has stopped`;
    }
    
    getInfo() {
        return `${this.year} ${this.make} ${this.model}`;
    }
    
    // Static method
    static compareAge(vehicle1, vehicle2) {
        return Math.abs(vehicle1.year - vehicle2.year);
    }
}

const car = new Vehicle('Toyota', 'Camry', 2020);
const truck = new Vehicle('Ford', 'F-150', 2018);

console.log(car.start());
console.log(car.getInfo());
console.log('Age difference:', Vehicle.compareAge(car, truck), 'years');

// 4. Class inheritance
console.log('\n=== Class Inheritance ===');

class ElectricVehicle extends Vehicle {
    constructor(make, model, year, batteryCapacity) {
        super(make, model, year); // Call parent constructor
        this.batteryCapacity = batteryCapacity;
        this.batteryLevel = 100;
    }
    
    charge() {
        this.batteryLevel = 100;
        return `${this.getInfo()} is fully charged`;
    }
    
    // Override parent method
    start() {
        if (this.batteryLevel > 0) {
            this.isRunning = true;
            return `${this.getInfo()} started silently (battery: ${this.batteryLevel}%)`;
        } else {
            return `${this.getInfo()} cannot start - battery empty`;
        }
    }
    
    drive(distance) {
        if (this.isRunning) {
            const batteryUsed = distance * 0.1;
            this.batteryLevel = Math.max(0, this.batteryLevel - batteryUsed);
            return `Drove ${distance} miles. Battery: ${this.batteryLevel.toFixed(1)}%`;
        }
        return 'Vehicle is not running';
    }
}

const tesla = new ElectricVehicle('Tesla', 'Model 3', 2022, 75);

console.log(tesla.start());
console.log(tesla.drive(50));
console.log(tesla.drive(200));
console.log(tesla.charge());

// 5. Getters and setters
console.log('\n=== Getters and Setters ===');

class Temperature {
    constructor(celsius) {
        this._celsius = celsius;
    }
    
    get celsius() {
        return this._celsius;
    }
    
    set celsius(value) {
        if (typeof value !== 'number') {
            throw new Error('Temperature must be a number');
        }
        this._celsius = value;
    }
    
    get fahrenheit() {
        return this._celsius * 9/5 + 32;
    }
    
    set fahrenheit(value) {
        this._celsius = (value - 32) * 5/9;
    }
    
    get kelvin() {
        return this._celsius + 273.15;
    }
}

const temp = new Temperature(25);
console.log(`${temp.celsius}°C = ${temp.fahrenheit}°F = ${temp.kelvin}K`);

temp.fahrenheit = 86;
console.log(`After setting to 86°F: ${temp.celsius}°C`);

// 6. Private fields (ES2022)
console.log('\n=== Private Fields ===');

class BankAccount {
    #balance = 0;
    #accountNumber;
    
    constructor(accountNumber, initialBalance = 0) {
        this.#accountNumber = accountNumber;
        this.#balance = initialBalance;
    }
    
    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            return `Deposited $${amount}. New balance: $${this.#balance}`;
        }
        return 'Invalid deposit amount';
    }
    
    withdraw(amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
            return `Withdrew $${amount}. New balance: $${this.#balance}`;
        }
        return 'Invalid withdrawal amount or insufficient funds';
    }
    
    getBalance() {
        return this.#balance;
    }
    
    // Private method
    #generateStatement() {
        return `Account ${this.#accountNumber}: $${this.#balance}`;
    }
    
    printStatement() {
        console.log(this.#generateStatement());
    }
}

const account = new BankAccount('12345', 1000);
console.log(account.deposit(500));
console.log(account.withdraw(200));
account.printStatement();

// Try to access private field (will cause error in strict environments)
// console.log(account.#balance); // SyntaxError