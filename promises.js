let myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const value = Math.random();
    if (value > 0.5) {  
    resolve('Promise resolved! : ' + value);
  }else{
    reject('Promise rejected! : ' + value);
  }
}, 1000); 
})

myPromise.then(result => {
  console.log(result); 
})
.catch(error => {
  console.error('Error:', error);
});