interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}
declare class Car implements Vehicle {
    make: string;
    model: string;
    year: number;
    constructor(make: string, model: string, year: number);
    start(): void;
}
declare const myCar: Car;
//# sourceMappingURL=index.d.ts.map