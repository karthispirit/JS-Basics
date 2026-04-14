const data1 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            //resolve("Data 1 fetched.");
            resolve ([1, 2, 3]);
        }, 1000);
    });
};

const data2 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            //resolve("Data 2 fetched.");
            resolve([4, 5, 6]);
        }, 1000);
    });
};

const data3 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            //resolve("Data 3 fetched.");
            resolve([7, 8, 9]);
        }, 1000);
    });
};  
Promise.all([data1(), data2(), data3()])
    .then(results => {
        console.log("All data fetched:", results)})
    .catch(error => {
        console.error("Error fetching data:", error);
    })

console.log("..............................................");


const getData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data fetched successfully.");
        }, 1000);
    });
};
const getError = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Error fetching data.");
        }, 1000);
    });
};

Promise.allSettled([getData(), getError()])
    .then(a => {
        console.log("All operations completed:", a);
    })
    .catch(error => {
        console.error("Error in one of the operations:", error);
        return getData();
    }).catch(error => {
        console.error("Error in fallback operation:", error);
    })

