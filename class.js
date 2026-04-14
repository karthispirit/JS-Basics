class test {

     input1 
     input2
    constructor(a,b) {
        this.a = a
        this.b = b  
        console.log("This is a class in JavaScript")
        console.log("The value of a is:", a)
        console.log("The value of b is:", b)
    }

     add() {

        return this.a + this.b
    }
    setInput1(value) {
        this.input1 = value
    }
    setInput2(value) {
        this.input2 = value
    }

    getInput1() {
        return this.input1
    }
    getInput2() {
        return this.input2
    }


}
test1 = new test(5,6)
console.log(test1.add())

test1.setInput1("Hello")
test1.setInput2("World")
console.log(test1.getInput1()) // Hello
console.log(test1.getInput2()) // World

class test2 {
    constructor(name, age) {
        this.name = name
        this.age = age
    }   
    greet() {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`
    }
}
test2_1 = new test2("Alice", 30)
console.log(test2_1.greet())    
