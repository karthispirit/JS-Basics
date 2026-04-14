
// function greet(name,callback){
//     setTimeout(() => {console.log("Hello " + name);callback()}, 1000);
    
//     callback();
// }
// function sayGoodbye(){
//     console.log("Goodbye!");
// }
// greet("Alice", sayGoodbye);



function fetchData(userId, callback){
    setTimeout(() => {
        let users = {1 :{ id: 1, name: "Alice" },
                      2 :{ id: 2, name: "Bob" }};
        let user = users[userId];
        if(!user){
            callback("User not found", null);
        }else{
            callback(null, user);
        }
        
    }, 2000);
}

function displayData(error, user){
    if(error){
        console.error("Error:", error);
    }else{
        console.log("User Data:", user);
    }
}
fetchData(2, displayData);


// function fetchData1(userId, callback){
//     let i = 0;

//     const id = setInterval(() => {
//         console.log("i value : " + i );
//         if(i>5){
//             clearInterval(id);
//         }else{
//         const users = {1 :{ id: 1, name: "Alice" },
//                       2 :{ id: 2, name: "Bob" }};
//         const user = users[userId];
//         if(!user){
//             callback("User not found", null);
//         }else{
//             callback(null, user);
//         }
//         i++;
        
//     }}, 2000);
//     console.log("Fetching data...");
// }

// function displayData1(error, user){
//     if(error){
//         console.error("Error:", error);
//     }else{
//         console.log("User Data:", user);
//     }
// }
// fetchData1(1, displayData1);
// clearInterval(fetchData1);
