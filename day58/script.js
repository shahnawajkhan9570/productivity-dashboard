
// SECTION 1: Objects and OOPS Thinking (Foundation)
// 	1.	Create a user object that stores name and email and has a login method which prints “User logged in”.

// let user = {
//     name: 'harsh',
//     email: 'har@har',
//     login: function(){
//         console.log("user logged in")
//     },
// }
// user.login()


// 	2.	Imagine you now have 5 users.
// First, think how you would manage them without using a class.
// Then convert the same logic using a class and observe how the code becomes cleaner. Write code for both approaches.

// class user{
//     constructor(name, email){
//         this.name = name;
//         this.email = email
//     }
//     logedIn (){
//         console.log("user logged in")
//     }
// }
// let user1 = new user("hsarsh", "hasr@har")
// let user2 = new user("rahul", "rah@ra12") 
// console.log(user1)
// console.log(user2)

// 	3.	Create a product object that stores name and price and has a method which returns the final price after discount.

// let product = {
//     name: "cap",
//     price: 550,
//     discountedPrice: function(){
//         return this.price - 200
//     },
// }
// console.log(product.discountedPrice())

// The goal of this section is to understand why keeping data and behavior together makes code easier to manage.

// ⸻

// SECTION 2: Classes and Objects
// 	4.	Create a Car class with the following:
// brand
// speed
// a drive method that prints the car brand and speed

// class Car{
//     constructor(brand, speed){
//         this.brand = brand;
//         this. speed = speed;
//     }
//     drive(){
//         return(this.brand + "-" + this.speed)
//     }
// }
// let car1 = new Car("hunda", 250)
// console.log(car1)


// 	5.	Create two different car objects from the same class and verify that their data is different.

// class Car{
//     constructor(brand, speed){
//         this.brand = brand;
//         this. speed = speed;
//     }
//     drive(){
//         return(this.brand + "-" + this.speed)
//     }
// }
// let car1 = new Car("hunda", 250)
// let car2 = new Car("maruti", 200)
// console.log(car1, car2)


// 	6.	Answer this in your own words:
// If classes did not exist, how would you write this logic and what problems might occur when the project becomes large?

// ANSWER-> very difficult
// ⸻

// SECTION 3: Constructor and this keyword
// 	7.	Create a Student class whose constructor accepts name and roll number.
// Add a method introduce that prints both values.

// class Student{
//     constructor(name, roll){
//         this.name = name;
//         this.roll = roll;
//     }
//     introduce(){
//         return (this.name + "-" + this.roll)
//     }
// }
// let std1 = new Student("harsh", 22)
// console.log(std1)


// 	8.	Inside the constructor, set values using this.
// Then try removing this and notice what error occurs and why.

// class Student{
//     constructor(name, roll){
//         name = name;
//         roll = roll;
//     }
//     introduce(){
//         return (this.name + "-" + this.roll)
//     }
// }
// let std1 = new Student("harsh", 22)
// console.log(std1)


// 	9.	Create an object with two methods:
// One method using a normal function
// One method using an arrow function
// Inside both, print this and observe the difference.

// The goal is to clearly understand how this works and when it changes.

// let obj = {
//     sayName: function(){
//         console.log(this)
//     },
//     sayArrowName: ()=>{
//         console.log(this)
//     },
// }
// console.log()
// console.log(obj.sayArrowName())



// ⸻

// SECTION 4: Constructor Functions and Prototypes
// 	10.	Create a User constructor function (do not use class syntax).

// function User(){
//     this.name = 'harsh';
// }
// console.log(new User())


// 	11.	Add a login method in two ways:
// First, inside the constructor
// Then, move the method to the prototype

// function User(){
//     this.name = 'harsh';
// }
// User.prototype.loggedin = function(){
//     console.log("loggedin")
// }
// console.log(new User())

// 	12.	Create two User objects and compare their login methods using equality.
// Explain why the result is true or false.

// The purpose here is to understand how prototypes help share behavior efficiently.

// function User(){
//     this.name = 'harsh';
//     this.loggedin = function(){
//     console.log("loggedin")
// };
// }

// console.log(new User("hars"))
// console.log(new User("aman"))


// ⸻

// SECTION 5: call, apply, bind
// 	13.	Create a function that prints this.name.

// 	14.	Create an object that contains a name property.

// Use call to run the function using the object
// Use apply to run the function using the object
// Use bind to create a new function and then call it
// 	15.	Borrow a method from one object and run it for another object using call.

// ## CALL
// function abcd(){
//     console.log(this.name)
// }
// let obj = {
//     name: "harsh",
// }
// abcd.call(obj)

      // ## APPLY
 // function abcd(a, b, c, d){
//     console.log(this.name)
// }
// let obj = {
//     name: "harsh",
// }
// abcd.apply(obj, [1,2,3,4])

   // ## BIND
// function abcd(){
//     console.log(this.name)
// }
// let obj = {
//     name: "harsh",
// }
// let fnc = abcd.bind(obj)
// fnc()


// The goal is to understand how this can be manually controlled.
// Displaying Day 58 - Question Sheet 1.md.