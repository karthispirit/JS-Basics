
function findEvenNumber(value,delay){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(value % 2 == 0){
                resolve("Even number found: " + value);
            }else{
                reject("Not an even number: " + value);
            }
        }, delay);  
    });
}
findEvenNumber(4, 2000)
    .then(result => {
        console.log(result); 
        return findEvenNumber(5, 2000);
    }).then(result => {
       console.log(result); 
        return findEvenNumber(8  , 2000);
    }).then(result => {
        console.log(result); 
    })
    .catch(error => {
        console.error('Error:', error);
    }).finally(() => {
        console.log('Promise chain completed.');
    });
