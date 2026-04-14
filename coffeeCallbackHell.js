
//step 1: start the coffee making process
//step 2: grind the coffee beans
//step 3: boil the water
//step 4: add boiling water to the coffee cup
//step 5: pour the coffee into a cup
//step 6: add sugar and milk
//step 7: enjoy your coffee


function makeCoffee(callback){
    console.log("Starting the coffee making process...");
    setTimeout(() => {
        console.log('Coffee machine is ready.');
        callback('Coffee machine is ready.');
        //callback()

    }, 2000);
}

function grindBeans(callback){
    console.log("Grinding the coffee beans...");
    //console.log(machineReady);
    setTimeout(() => {
        console.log("Coffee beans are ground.");
        callback("Coffee beans are ground.");
        //callback();
    }, 1500);
}

function boilWater(callback){
    console.log("Boiling the water...");
    setTimeout(() => {
        console.log("Water is boiled.");
        callback('Boiled water');
        //callback();
    }, 1000);
}
function addWaterToCup(boiledWater,callback){
    console.log("Adding boiling water to the cup...");
    setTimeout(() => {
        console.log("Boiling water added to the cup.");
        console.log(boiledWater + ' in the cup');
        callback(boiledWater + ' in the cup');
        //callback();
    }, 500);
}

function pourCoffee(groundcoffee,callback){
    console.log("Pouring coffee into the cup...");
    console.log(groundcoffee);
    setTimeout(() => {
        console.log("Coffee poured into the cup.");
        callback(groundcoffee + ' in the cup');
        //callback();
    }, 500);
}
function addSugarAndMilk(coffeeInCup,callback){
    console.log("Adding sugar and milk...");
    setTimeout(() => {
        console.log("Sugar and milk added.");
        callback(coffeeInCup + ' with sugar and milk');
        //callback();
    }, 500);
}
function enjoyCoffee(finalCoffee){
    console.log("Enjoy your coffee! " + finalCoffee );
}

// makeCoffee (function(machineReady){
//     grindBeans(function(groundcoffee){
//         boilWater(function(boiledWater){
//             addWaterToCup(boiledWater, function(coffeeInCup){
//                 pourCoffee(groundcoffee, function(finalCoffee){
//                     addSugarAndMilk(finalCoffee, function(finishedCoffee){
//                         enjoyCoffee(finishedCoffee);
//                     });
//                 });
//             });
//         });
//     });
// });



makeCoffee (()=>{
    grindBeans((groundcoffee)=>{
        boilWater((boiledWater)=>{
            addWaterToCup(boiledWater, (coffeeInCup)=>{
                pourCoffee(groundcoffee, (finalCoffee)=>{
                    addSugarAndMilk(finalCoffee, (finishedCoffee)=>{
                        enjoyCoffee(finishedCoffee);
                    });
                });
            });
        });
    });
});