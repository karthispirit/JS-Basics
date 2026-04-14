
//step 1: start the coffee making process
//step 2: grind the coffee beans
//step 3: boil the water
//step 4: add boiling water to the coffee cup
//step 5: pour the coffee into a cup
//step 6: add sugar and milk
//step 7: enjoy your coffee


function makeCoffee( ){
    return new Promise((resolve) => {
    console.log("Starting the coffee making process...");
    setTimeout(() => {
        console.log('Coffee machine is ready.');
        resolve('Coffee machine is ready.');
        //callback()

    }, 2000);
})}

function grindBeans( ){
    return new Promise((resolve) => {   
    console.log("Grinding the coffee beans...");
    //console.log(machineReady);
    setTimeout(() => {
        console.log("Coffee beans are ground.");
        resolve("Coffee beans are ground.");
        //callback();
    }, 1500);
})}

function boilWater( ){
    return new Promise((resolve) => {
    console.log("Boiling the water...");
    setTimeout(() => {
        console.log("Water is boiled.");
        resolve('Boiled water');
        //callback();
    }, 1000);
}   )}   
function addWaterToCup(boiledWater){
    return new Promise((resolve) => {
    console.log("Adding boiling water to the cup...");
    setTimeout(() => {
        console.log("Boiling water added to the cup.");
        //console.log(boiledWater + ' in the cup');
        resolve(boiledWater + ' in the cup');
        //callback();
    }, 500);
})}

function pourCoffee(groundcoffee){
    return new Promise((resolve) => {
    console.log("Pouring coffee into the cup...");
    console.log(groundcoffee);      
    setTimeout(() => {
        console.log("Coffee poured into the cup.");
        resolve(groundcoffee + ' in the cup');
        //callback();
    }, 500);
}   ) }
function addSugarAndMilk(coffeeInCup){
    return new Promise((resolve) => {
    console.log("Adding sugar and milk...");
    setTimeout(() => {
        console.log("Sugar and milk added.");
        resolve(coffeeInCup + ' with sugar and milk');
        //callback();
    }, 500);
}   )}
function enjoyCoffee(finalCoffee){
    console.log("Enjoy your coffee! " + finalCoffee );
}

makeCoffee((coffeeMachineStatus) => {
    //console.log(coffeeMachineStatus);
    return grindBeans();
})
.then((groundCoffee) => {
   // console.log(groundCoffee);
    return boilWater();
})
.then((boiledWater) => {
    //console.log(boiledWater);
    return addWaterToCup(boiledWater);
})
.then((coffeeInCup) => {
    //console.log(coffeeInCup);
    return pourCoffee(coffeeInCup);
})
.then((finalCoffee) => {
    //console.log(finalCoffee);
    return addSugarAndMilk(finalCoffee);
})
.then((finishedCoffee) => {
    //console.log(finishedCoffee);
    enjoyCoffee(finishedCoffee);
}).catch(error => {
    console.error('Error:', error); 
})