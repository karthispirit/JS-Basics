let person ={
    name: "John",
    age: 30,
    isStudent: false,   
}
console.log( person); // object
console.log(person.name); // John
console.log(person.age); // 30
console.log(person.isStudent); // false  


let car = {
    make: "Toyota",
    model: "Camry",
    year: 2020,
    bike: {
        make: "Honda",
        model: "CBR",
        year: 2019,
    }
}
console.log(car); // object
console.log(car.make); // Toyota
console.log(car.model); // Camry
console.log(car.year); // 2020
console.log(car.bike); // object
console.log(car.bike.make); // Honda
console.log(car.bike.model); // CBR
console.log(car.bike.year); // 2019