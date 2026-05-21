// ##  Synchronous JavaScript   -> ye step by step chalta hai

// console.log("A");
// console.log("B");
// console.log("C");


// ##  Asynchronous JavaScript  -> ye step by step nhi chalta hai

// setTimeout(()=>{
//    console.log("first")
// },100)
// setTimeout(()=>{
//    console.log("second")
// },200)
// setTimeout(()=>{
//    console.log("third")
// },10)


// ##  Callbacks  -> “Function ke andar diya gaya function” 

// function abcd(fn){
//   fn(function(){
//     fn2(function(){
//       console.log("heyyy")
//     })
//   })
// }
// abcd(function(fn){
//   fn(function(fn3){
//     fn3()
//   })
// })

    //OR
    
// function greet(name, cb) {
//   console.log("Hello " + name);
//   cb();
// }

// greet("Anubhav", function() {
//   console.log("Welcome!");
// });


// ##  Callback Hell  

setTimeout(() => {
    console.log("Step 1")

    setTimeout(() => {
        console.log("Step 2")

        setTimeout(() => {
            console.log("Step 3")
        }, 1000)

    }, 1000)

}, 1000)