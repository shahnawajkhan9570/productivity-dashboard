// ### Syntax Errors

// if (true {
//     console.log("Hello");
// }


// ### Runtime Errors

// function demo() {
//   console.log(a);  // ReferenceError: a is not defined
// }
// demo();


// ### Logical Errors

// function multiply(a, b) {
//   return a + b;   // Wrong logic → logical error
// }

// console.log(multiply(5, 3)); // 8 instead of 15


// ## Understanding the Error Object

// try {
//   let obj = undefined;
//   obj.name; // TypeError
// } catch (err) {
//   console.log("Name:", err.name);
//   console.log("Message:", err.message);
//   console.log("Stack:", err.stack);
// }


// ## Handling Exceptions: try-catch and try-catch-finally

// ### Basic try-catch

// try {
//   let num = 10 / 0;
//   console.log(num);
// } catch (error) {
//   console.log("Something went wrong!");
// }


// ### Using finally

// try {
//   console.log("Opening file...");
//   throw new Error("File corrupted");
// } catch (error) {
//   console.log("Error:", error.message);
// } finally {
//   console.log("Closing file...");
// }


// ## How to Throw Errors in JavaScript

// function divide(a, b) {
//   if (b === 0) {
//     throw new Error("Cannot divide by zero");
//   }
//   return a / b;
// }

// try {
//   console.log(divide(10, 0));
// } catch (error) {
//   console.log(error.message);
// }
