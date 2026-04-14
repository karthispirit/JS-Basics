class A{

    email;
    constructor(name, Age){
        this.name = name
        this.Age = Age
        console.log("A class constructor");
    }
    display1(email){
    
        try{
        this.email = email
       console.log("Name:", this.name);
       console.log("Age:", this.Age);
       console.log("Email:", this.email);
        }catch(error){
            console.error("Error:", error.message);
        }
    }
}

class B extends A{   
    constructor(){      
        super(); // Call the parent class constructor
        console.log("B class constructor");
    }
    display(){
       // super.display(); // Call the parent class display method
        let uname = "Alice";
        let age = 25;
        console.log("Name:", uname);
        console.log("Age:", age);
        
    }
}
let b1 = new A("karthik", 35);

console.log(b1)
b1.display1("gmail.com");
 // Name: John
 // Age: 30
