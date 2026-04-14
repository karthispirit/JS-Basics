function getData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data fetched successfully.");
        }, 1000);
        });
    }
function getError(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Error fetching data.");
        }, 100);
        });
    }
Promise.any([getData(), getError()])
    .then(result => {
        console.log("First resolved:", result); 
    })
    .catch(error => {
        console.error("All promises rejected:", error);    
        })
    .catch(error => {
        console.error("Error in fallback operation:", error);
    })