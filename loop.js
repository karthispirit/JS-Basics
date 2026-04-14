let i = 5
for (let j = 0; j < i; j++) {
    console.log(j)
}

let a =100
let b = 20
let c = 400
if (a < b) {
    console.log("a is less than b")
}else if (a > c) {
    console.log("a is greater than c")
}else {
    console.log("a is between b and c")
}


let day = "Monday"
switch (day) {
    case "Monday":
        console.log("It's Monday!")
        break
    case "Tuesday":
        console.log("It's Tuesday!")
        break
    default:
        console.log("It's not Monday or Tuesday.")
}


let count = 0
while (count < 5) {
    console.log(count)
    count++
}   

let num = 0
do {
    console.log(num)
    num++
} while (num < 5)       



for(let i = 0, j = 10; i < j; i++, j--) {
    console.log("i:", i, "j:", j)
}



let a1 = 11
let b11 = 20
let c1 = 30

result = a1%2===0 ? "a1 is even" : "a1 is odd"
console.log(result)
console.log(`the number ${a1} and ${b11} give the ${result}`)  