let laptop = {
    brand: "Apple",
    model: "MacBook Pro",  
    year: 2021,
    specifications: {
        processor: "M1",
        memory: "16GB", 

    }
}
console.log(laptop);
let laptop2 = {
    brand: "Dell",
    model: "XPS 13",    
    year: 2020,
    specifications: {
        processor: "Intel Core i7",
        memory: "16GB",
    }
}
console.log(laptop2);   

console.log(laptop.brand); // Apple
console.log(laptop.model); // MacBook Pro
console.log(laptop.year); // 2021               
console.log(laptop.specifications); // object

laptop.compare = function(otherLaptop) {
    if (this.specifications.processor === otherLaptop.specifications.processor) {
        console.log("Both laptops have the same processor.")
    } else {
        console.log("The laptops have different processors.")
    }       
}
laptop.compare(laptop2) // The laptops have different processors.




