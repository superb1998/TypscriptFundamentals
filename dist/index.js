"use strict";
// Implement the Car class that implements the Vehicle interface
class Car {
    // Constructor to initialize the properties
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Implement the start method
    start() {
        console.log("Car engine started");
    }
}
// Create an instance of the Car class
const myCar = new Car("Toyota", "Camry", 2023);
// Display car information
console.log(`Car: ${myCar.year} ${myCar.make} ${myCar.model}`);
// Call the start method to verify it works
myCar.start();
//# sourceMappingURL=index.js.map